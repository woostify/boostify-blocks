<?php
/**
 * Render the WooCommerce categories assigned to the current product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Filter assigned product_cat terms by excluded IDs and hierarchy level.
 *
 * @param WP_Term[] $terms       Assigned product_cat terms.
 * @param int[]     $exclude_ids Category term IDs to exclude.
 * @param string    $level       One of 'all', 'top_level', 'leaf'.
 * @return WP_Term[]
 */
function boostify_blocks_filter_product_categories( $terms, $exclude_ids, $level ) {
	$terms = array_values( $terms );

	if ( ! empty( $exclude_ids ) ) {
		$excluded_map = array_fill_keys( $exclude_ids, true );
		$terms        = array_values(
			array_filter(
				$terms,
				static function ( $term ) use ( $excluded_map ) {
					return ! isset( $excluded_map[ (int) $term->term_id ] );
				}
			)
		);
	}

	if ( empty( $terms ) ) {
		return array();
	}

	if ( 'top_level' === $level ) {
		return array_values(
			array_filter(
				$terms,
				static function ( $term ) {
					return 0 === (int) $term->parent;
				}
			)
		);
	}

	if ( 'leaf' === $level ) {
		$ancestor_ids = array();

		foreach ( $terms as $term ) {
			if ( (int) $term->parent <= 0 ) {
				continue;
			}

			$term_id   = (int) $term->term_id;
			$ancestors = get_ancestors( $term_id, 'product_cat', 'taxonomy' );

			foreach ( (array) $ancestors as $ancestor_id ) {
				$ancestor_id = (int) $ancestor_id;
				if ( $ancestor_id > 0 && $ancestor_id !== $term_id ) {
					$ancestor_ids[ $ancestor_id ] = true;
				}
			}
		}

		if ( ! empty( $ancestor_ids ) ) {
			return array_values(
				array_filter(
					$terms,
					static function ( $term ) use ( $ancestor_ids ) {
						return ! isset( $ancestor_ids[ (int) $term->term_id ] );
					}
				)
			);
		}
	}

	return $terms;
}

/**
 * Sort filtered product_cat terms using WooCommerce's breadcrumb order.
 *
 * @param WP_Term[] $terms Terms to sort.
 * @return WP_Term[]
 */
function boostify_blocks_sort_product_categories_breadcrumb( $terms ) {
	$rendered_terms = array();

	foreach ( $terms as $term ) {
		$rendered_terms[ (int) $term->term_id ] = $term;
	}

	$known_ids = array_fill_keys( array_keys( $rendered_terms ), true );
	$frontier  = array();

	foreach ( $terms as $term ) {
		if ( (int) $term->parent > 0 ) {
			$frontier[ (int) $term->parent ] = true;
		}
	}

	$remaining_levels = 100;

	while ( $frontier && $remaining_levels-- > 0 ) {
		$frontier_ids = array_values( array_diff( array_keys( $frontier ), array_keys( $known_ids ) ) );

		if ( ! $frontier_ids ) {
			break;
		}

		$frontier_parents = get_terms(
			array(
				'taxonomy'               => 'product_cat',
				'include'                => $frontier_ids,
				'hide_empty'             => false,
				'fields'                 => 'id=>parent',
				'orderby'                => 'include',
				'update_term_meta_cache' => false,
			)
		);

		if ( is_wp_error( $frontier_parents ) || ! is_array( $frontier_parents ) ) {
			break;
		}

		$frontier = array();

		foreach ( $frontier_parents as $term_id => $parent_id ) {
			if ( ! is_numeric( $term_id ) || ! is_numeric( $parent_id ) ) {
				continue;
			}

			$known_ids[ (int) $term_id ] = true;

			if ( (int) $parent_id > 0 ) {
				$frontier[ (int) $parent_id ] = true;
			}
		}
	}

	update_termmeta_cache( array_keys( $rendered_terms ) );

	$term_orders = array();
	$term_paths  = array();

	foreach ( $terms as $term ) {
		$term_id    = (int) $term->term_id;
		$term_order = get_term_meta( $term_id, 'order', true );

		$term_orders[ $term_id ] = is_numeric( $term_order ) ? (int) $term_order : 0;

		$ancestor_ids = array_filter( (array) get_ancestors( $term_id, 'product_cat', 'taxonomy' ), 'is_numeric' );
		$ancestor_ids = array_map( 'intval', $ancestor_ids );
		$ancestor_ids = array_diff( array_unique( $ancestor_ids ), array( $term_id ) );

		$path   = array_reverse( array_values( $ancestor_ids ) );
		$path[] = $term_id;

		$term_paths[ $term_id ] = array_values(
			array_filter(
				$path,
				static function ( $step ) use ( $rendered_terms ) {
					return isset( $rendered_terms[ $step ] );
				}
			)
		);
	}

	usort(
		$terms,
		static function ( $a, $b ) use ( $rendered_terms, $term_orders, $term_paths ) {
			$a_path       = $term_paths[ (int) $a->term_id ];
			$b_path       = $term_paths[ (int) $b->term_id ];
			$shared_depth = min( count( $a_path ), count( $b_path ) );

			for ( $index = 0; $index < $shared_depth; $index++ ) {
				$a_term_id = $a_path[ $index ];
				$b_term_id = $b_path[ $index ];

				if ( $a_term_id === $b_term_id ) {
					continue;
				}

				if ( $term_orders[ $a_term_id ] !== $term_orders[ $b_term_id ] ) {
					return $term_orders[ $a_term_id ] <=> $term_orders[ $b_term_id ];
				}

				$path_comparison = strnatcasecmp(
					(string) $rendered_terms[ $a_term_id ]->name,
					(string) $rendered_terms[ $b_term_id ]->name
				);

				return 0 !== $path_comparison ? $path_comparison : $a_term_id <=> $b_term_id;
			}

			return count( $a_path ) <=> count( $b_path );
		}
	);

	return $terms;
}

/**
 * Sort filtered product_cat terms using WooCommerce's product meta orderby filter.
 *
 * @param WP_Term[]  $terms   Terms to sort.
 * @param WC_Product $product Current WooCommerce product.
 * @return WP_Term[]
 */
function boostify_blocks_sort_product_categories( $terms, $product ) {
	if ( count( $terms ) <= 1 ) {
		return $terms;
	}

	$wc_orderby = apply_filters( 'woocommerce_product_meta_category_orderby', 'breadcrumb', $product );

	if ( 'name' === $wc_orderby ) {
		usort(
			$terms,
			static function ( $a, $b ) {
				$cmp = strnatcasecmp( (string) $a->name, (string) $b->name );
				return 0 !== $cmp ? $cmp : ( (int) $a->term_id <=> (int) $b->term_id );
			}
		);
	} elseif ( 'breadcrumb' === $wc_orderby ) {
		$terms = boostify_blocks_sort_product_categories_breadcrumb( $terms );
	}

	return $terms;
}

/** Use the same WooCommerce category links and ordering as the product meta. */
function boostify_blocks_render_product_categories( $attributes, $content, $block ) {
	$post    = boostify_blocks_get_context_product_post( $block );
	$product = $post ? wc_get_product( $post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$separator   = is_string( $attributes['separator'] ?? null ) ? $attributes['separator'] : ', ';
	$raw_exclude = $attributes['excludeCategories'] ?? array();
	$exclude_ids = is_array( $raw_exclude )
		? array_values( array_unique( array_filter( array_map( 'absint', $raw_exclude ) ) ) )
		: array();

	$allowed_levels = array( 'all', 'top_level', 'leaf' );
	$level          = isset( $attributes['categoryLevel'] ) && in_array( $attributes['categoryLevel'], $allowed_levels, true )
		? $attributes['categoryLevel']
		: 'all';

	if ( empty( $exclude_ids ) && 'all' === $level ) {
		$orderby = apply_filters( 'woocommerce_product_meta_category_orderby', 'breadcrumb', $product );
		$list    = wc_get_product_category_list( $product->get_id(), esc_html( $separator ), '', '', is_string( $orderby ) ? $orderby : '' );
		if ( ! is_string( $list ) || '' === trim( $list ) ) {
			return '';
		}
		$term_count = count( $product->get_category_ids() );
	} else {
		$terms = get_the_terms( $product->get_id(), 'product_cat' );
		if ( is_wp_error( $terms ) || empty( $terms ) || ! is_array( $terms ) ) {
			return '';
		}

		$terms = boostify_blocks_filter_product_categories( $terms, $exclude_ids, $level );
		if ( empty( $terms ) ) {
			return '';
		}

		$terms = boostify_blocks_sort_product_categories( $terms, $product );

		$links = array();
		foreach ( $terms as $term ) {
			$link = get_term_link( $term, 'product_cat' );
			if ( is_wp_error( $link ) ) {
				continue;
			}
			$links[] = '<a href="' . esc_url( $link ) . '" rel="tag">' . esc_html( $term->name ) . '</a>';
		}

		if ( empty( $links ) ) {
			return '';
		}

		/** This filter is documented in wp-includes/category-template.php */
		$term_links = apply_filters( 'term_links-product_cat', $links ); // phpcs:ignore WordPress.NamingConventions.ValidHookName.UseUnderscores
		if ( is_wp_error( $term_links ) || ! is_array( $term_links ) || empty( $term_links ) ) {
			return '';
		}

		$list       = implode( esc_html( $separator ), $term_links );
		$term_count = count( $term_links );
	}

	$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.

	// Store Builder templates can supply fonts absent from the product post.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	if ( ! ( $attributes['linkCategories'] ?? true ) ) {
		$list = wp_strip_all_tags( $list );
	}

	$label = '';
	if ( $attributes['showLabel'] ?? true ) {
		$custom_label = is_string( $attributes['label'] ?? null ) ? trim( $attributes['label'] ) : '';
		$label        = '' !== $custom_label ? $custom_label : _n( 'Category:', 'Categories:', $term_count, 'woocommerce' );
	}

	$html = sprintf(
		'<p class="wcb-product-categories__terms">%1$s%2$s</p>',
		'' === $label ? '' : '<span class="wcb-product-categories__label">' . esc_html( $label ) . '</span> ',
		wp_kses_post( $list )
	);

	// ServerSideRender mounts inside Edit.tsx's wrapper; return inner markup only to avoid a nested block wrapper.
	if ( $is_editor_preview ) {
		return $html;
	}

	return boostify_blocks_render_product_wrapper( 'div', 'wcb-product-categories__wrap', $attributes, $content, $html );
}
