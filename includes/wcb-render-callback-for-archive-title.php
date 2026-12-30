<?php
/**
 * Render the dynamic Archive Title block for WooCommerce shop/archives and WordPress archives.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Resolve the preview archive title when editing a Store Builder template in the block editor.
 *
 * Mirrors Woostify Pro's Store Builder shop preview logic so a category-scoped shop
 * template previews that category's name, while a general shop template previews the Shop page title.
 *
 * @param WP_Post|null $editor_post Current post in the block editor.
 * @param bool         $show_prefix Whether to prepend the archive type prefix.
 * @return string
 */
function boostify_blocks_archive_title_get_editor_preview( $editor_post, $show_prefix ) {
	if ( $editor_post instanceof WP_Post && 'wst_template' === $editor_post->post_type ) {
		$conditions = get_post_meta( $editor_post->ID, '_wst_conditions', true );
		$include    = is_array( $conditions['include'] ?? null ) ? $conditions['include'] : array();
		$tax_map    = array(
			'shop_category'         => 'product_cat',
			'shop_child_categories' => 'product_cat',
			'shop_tag'              => 'product_tag',
			'shop_brand'            => 'product_brand',
		);

		foreach ( $include as $rule ) {
			$target = is_string( $rule['target'] ?? null ) ? $rule['target'] : '';
			$id     = is_scalar( $rule['id'] ?? null ) ? (int) $rule['id'] : 0;
			if ( ! $id || ! isset( $tax_map[ $target ] ) ) {
				continue;
			}

			$taxonomy = $tax_map[ $target ];
			$term     = get_term( $id, $taxonomy );
			if ( 'shop_child_categories' === $target && $term instanceof WP_Term ) {
				$children = get_terms(
					array(
						'taxonomy'   => 'product_cat',
						'parent'     => $id,
						'number'     => 1,
						'hide_empty' => false,
					)
				);
				$term     = is_array( $children ) ? ( $children[0] ?? null ) : null;
			}

			if ( $term instanceof WP_Term ) {
				if ( $show_prefix ) {
					$tax_obj = get_taxonomy( $term->taxonomy );
					if ( $tax_obj && ! empty( $tax_obj->labels->singular_name ) ) {
						/* translators: 1: Taxonomy singular name, 2: Term name. */
						return sprintf( _x( '%1$s: %2$s', 'archive title prefix', 'boostify-blocks' ), $tax_obj->labels->singular_name, $term->name );
					}
				}
				return $term->name;
			}
		}
	}

	$shop_title = '';
	if ( function_exists( 'wc_get_page_id' ) ) {
		$shop_page_id = wc_get_page_id( 'shop' );
		if ( $shop_page_id > 0 ) {
			$shop_title = get_the_title( $shop_page_id );
		}
	}
	if ( '' === trim( (string) $shop_title ) ) {
		$shop_title = __( 'Shop', 'boostify-blocks' );
	}

	if ( $show_prefix ) {
		/* translators: %s: Post type archive title. */
		return sprintf( __( 'Archives: %s', 'boostify-blocks' ), $shop_title );
	}

	return $shop_title;
}

/**
 * Resolve the dynamic archive title for the current frontend request.
 *
 * @param bool $show_prefix Whether to include the archive type prefix (e.g. "Category: ").
 * @return string
 */
function boostify_blocks_archive_title_get_frontend_title( $show_prefix ) {
	$has_wc = function_exists( 'is_woocommerce' );
	$title  = '';

	if ( is_search() ) {
		if ( $has_wc && function_exists( 'woocommerce_page_title' ) && ( is_shop() || 'product' === get_query_var( 'post_type' ) ) ) {
			$title = wp_strip_all_tags( (string) woocommerce_page_title( false ) );
		} else {
			/* translators: %s: search query */
			$title = sprintf( __( 'Search Results for: %s', 'boostify-blocks' ), get_search_query() );
			$paged = (int) get_query_var( 'paged' );
			if ( $paged > 1 ) {
				/* translators: %s: page number */
				$title .= sprintf( __( ' – Page %s', 'boostify-blocks' ), number_format_i18n( $paged ) );
			}
		}
	} elseif ( is_category() ) {
		$title = single_cat_title( '', false );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Category name. */
			$title = sprintf( __( 'Category: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_tag() ) {
		$title = single_tag_title( '', false );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Tag name. */
			$title = sprintf( __( 'Tag: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_tax() ) {
		$title = single_term_title( '', false );
		if ( $show_prefix && '' !== $title ) {
			$term    = get_queried_object();
			$tax_obj = $term instanceof WP_Term ? get_taxonomy( $term->taxonomy ) : null;
			if ( $tax_obj && ! empty( $tax_obj->labels->singular_name ) ) {
				/* translators: 1: Taxonomy singular name, 2: Term name. */
				$title = sprintf( _x( '%1$s: %2$s', 'archive title prefix', 'boostify-blocks' ), $tax_obj->labels->singular_name, $title );
			}
		}
	} elseif ( $has_wc && is_shop() ) {
		$shop_page_id = function_exists( 'wc_get_page_id' ) ? wc_get_page_id( 'shop' ) : 0;
		$title        = $shop_page_id > 0 ? get_the_title( $shop_page_id ) : post_type_archive_title( '', false );
		if ( '' === trim( (string) $title ) ) {
			$title = __( 'Shop', 'boostify-blocks' );
		}
		if ( $show_prefix ) {
			/* translators: %s: Post type archive title. */
			$title = sprintf( __( 'Archives: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_post_type_archive() ) {
		$title = post_type_archive_title( '', false );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Post type archive title. */
			$title = sprintf( __( 'Archives: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_author() ) {
		$author = get_queried_object();
		$title  = $author instanceof WP_User ? $author->display_name : get_the_author();
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Author display name. */
			$title = sprintf( __( 'Author: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_year() ) {
		$title = get_the_date( _x( 'Y', 'yearly archives date format', 'boostify-blocks' ) );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Year. */
			$title = sprintf( __( 'Year: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_month() ) {
		$title = get_the_date( _x( 'F Y', 'monthly archives date format', 'boostify-blocks' ) );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Month and year. */
			$title = sprintf( __( 'Month: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_day() ) {
		$title = get_the_date( _x( 'F j, Y', 'daily archives date format', 'boostify-blocks' ) );
		if ( $show_prefix && '' !== $title ) {
			/* translators: %s: Date. */
			$title = sprintf( __( 'Day: %s', 'boostify-blocks' ), $title );
		}
	} elseif ( is_home() && ! is_front_page() ) {
		$page_for_posts = (int) get_option( 'page_for_posts' );
		$title          = $page_for_posts > 0 ? get_the_title( $page_for_posts ) : __( 'Blog', 'boostify-blocks' );
	} elseif ( is_archive() ) {
		$title = wp_strip_all_tags( (string) get_the_archive_title() );
	} elseif ( $has_wc && function_exists( 'woocommerce_page_title' ) ) {
		$title = wp_strip_all_tags( (string) woocommerce_page_title( false ) );
	}

	/**
	 * Filter the resolved Archive Title block text.
	 *
	 * @param string $title       Resolved archive title text.
	 * @param bool   $show_prefix Whether the archive type prefix was requested.
	 */
	return (string) apply_filters( 'boostify_blocks_archive_title', $title, $show_prefix );
}

/**
 * Render the dynamic Archive Title block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Saved wrapper HTML.
 * @param WP_Block $block      Block instance.
 * @return string
 */
function boostify_blocks_render_archive_title( $attributes, $content, $block ) {
	$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.
	$show_prefix       = (bool) ( $attributes['showPrefix'] ?? false );

	if ( $is_editor_preview ) {
		$context_post_id = absint( $block->context['postId'] ?? 0 );
		$editor_post     = $context_post_id ? get_post( $context_post_id ) : get_post();
		$title           = boostify_blocks_archive_title_get_editor_preview( $editor_post, $show_prefix );
		return esc_html( $title );
	}

	$title = boostify_blocks_archive_title_get_frontend_title( $show_prefix );
	if ( '' === trim( $title ) ) {
		return '';
	}

	// Store Builder templates can supply Google Fonts absent from the active archive query.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$tag = $attributes['tagName'] ?? 'h1';
	if ( ! in_array( $tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span' ), true ) ) {
		$tag = 'h1';
	}

	$html = '<span class="wcb-archive-title__text">' . esc_html( $title ) . '</span>';
	return boostify_blocks_render_product_wrapper( $tag, 'wcb-archive-title__wrap', $attributes, $content, $html );
}
