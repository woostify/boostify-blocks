<?php
/**
 * Render the dynamic Breadcrumb block for WordPress and WooCommerce pages.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Resolve the Home breadcrumb URL (respecting WooCommerce's filter when active).
 *
 * @return string
 */
function boostify_blocks_breadcrumb_get_home_url() {
	$default_url = home_url( '/' );
	if ( function_exists( 'is_woocommerce' ) ) {
		$filtered = apply_filters( 'woocommerce_breadcrumb_home_url', $default_url );
		if ( is_string( $filtered ) && '' !== $filtered ) {
			return $filtered;
		}
	}
	return $default_url;
}

/**
 * Append ancestor terms for a hierarchical taxonomy (top-down order).
 *
 * @param array  $items    Breadcrumb items array (by reference).
 * @param int    $term_id  Current term ID.
 * @param string $taxonomy Taxonomy slug.
 * @return void
 */
function boostify_blocks_breadcrumb_add_term_ancestors( &$items, $term_id, $taxonomy ) {
	if ( ! is_taxonomy_hierarchical( $taxonomy ) ) {
		return;
	}

	$ancestors = get_ancestors( $term_id, $taxonomy, 'taxonomy' );
	if ( empty( $ancestors ) || ! is_array( $ancestors ) ) {
		return;
	}

	foreach ( array_reverse( $ancestors ) as $ancestor_id ) {
		$ancestor = get_term( (int) $ancestor_id, $taxonomy );
		if ( ! $ancestor || is_wp_error( $ancestor ) ) {
			continue;
		}
		$link    = get_term_link( $ancestor, $taxonomy );
		$items[] = array(
			'label' => $ancestor->name,
			'url'   => is_wp_error( $link ) ? '' : $link,
		);
	}
}

/**
 * Append the WooCommerce Shop page crumb when enabled (avoiding duplicates with Home).
 *
 * @param array $items     Breadcrumb items array (by reference).
 * @param bool  $show_home Whether the Home crumb is enabled.
 * @return void
 */
function boostify_blocks_breadcrumb_add_shop_crumb( &$items, $show_home ) {
	if ( ! function_exists( 'wc_get_page_id' ) ) {
		return;
	}

	$shop_page_id = wc_get_page_id( 'shop' );
	if ( $show_home && $shop_page_id > 0 && (int) get_option( 'page_on_front' ) === (int) $shop_page_id ) {
		return;
	}

	$shop_item = boostify_blocks_breadcrumb_get_shop_item();
	if ( $shop_item ) {
		$items[] = $shop_item;
	}
}

/**
 * Get the WooCommerce Shop page label and archive URL.
 *
 * @return array{label:string,url:string}|null
 */
function boostify_blocks_breadcrumb_get_shop_item() {
	if ( ! function_exists( 'wc_get_page_id' ) ) {
		return null;
	}

	$shop_page_id = wc_get_page_id( 'shop' );
	$label        = $shop_page_id > 0 ? get_the_title( $shop_page_id ) : '';

	if ( '' === $label ) {
		$product_post_type = get_post_type_object( 'product' );
		$label             = $product_post_type ? $product_post_type->labels->name : __( 'Shop', 'boostify-blocks' );
	}

	$url = $shop_page_id > 0 ? get_permalink( $shop_page_id ) : get_post_type_archive_link( 'product' );

	return array(
		'label' => $label,
		'url'   => is_string( $url ) ? $url : '',
	);
}

/**
 * Build single-post / single-product / single-page breadcrumb items for a given WP_Post.
 *
 * @param WP_Post $post              Post object.
 * @param bool    $is_editor_preview Whether rendering inside the block editor REST preview.
 * @param array   $options           Trail options: show_home, show_shop, show_categories.
 * @return array[]
 */
function boostify_blocks_breadcrumb_build_single_post_items( $post, $is_editor_preview = false, $options = array() ) {
	$show_home       = (bool) ( $options['show_home'] ?? true );
	$show_shop       = (bool) ( $options['show_shop'] ?? false );
	$show_categories = (bool) ( $options['show_categories'] ?? true );

	$items     = array();
	$post_type = $post->post_type;

	if ( 'attachment' === $post_type && $post->post_parent ) {
		$parent = get_post( $post->post_parent );
		if ( $parent instanceof WP_Post ) {
			$items = boostify_blocks_breadcrumb_build_single_post_items( $parent, $is_editor_preview, $options );
			if ( ! empty( $items ) ) {
				$last_index = count( $items ) - 1;
				if ( empty( $items[ $last_index ]['url'] ) ) {
					$items[ $last_index ]['url'] = get_permalink( $parent );
				}
				unset( $items[ $last_index ]['is_current'] );
			}
		}
		$items[] = array(
			'label'      => get_the_title( $post ) ?: __( '(no title)', 'boostify-blocks' ),
			'url'        => '',
			'is_current' => true,
		);
		return $items;
	}

	if ( 'product' === $post_type && function_exists( 'wc_get_product_terms' ) ) {
		if ( $show_shop ) {
			boostify_blocks_breadcrumb_add_shop_crumb( $items, $show_home );
		}

		if ( $show_categories ) {
			$terms = wc_get_product_terms(
				$post->ID,
				'product_cat',
				apply_filters(
					'woocommerce_breadcrumb_product_terms_args',
					array(
						'orderby' => 'parent',
						'order'   => 'DESC',
					)
				)
			);

			if ( ! empty( $terms ) && ! is_wp_error( $terms ) ) {
				$main_term = apply_filters( 'woocommerce_breadcrumb_main_term', $terms[0], $terms );
				if ( $main_term instanceof WP_Term ) {
					boostify_blocks_breadcrumb_add_term_ancestors( $items, (int) $main_term->term_id, 'product_cat' );
					$link    = get_term_link( $main_term, 'product_cat' );
					$items[] = array(
						'label' => $main_term->name,
						'url'   => is_wp_error( $link ) ? '' : $link,
					);
				}
			}
		}
	} elseif ( 'page' === $post_type ) {
		$ancestors = get_post_ancestors( $post->ID );
		if ( ! empty( $ancestors ) ) {
			foreach ( array_reverse( $ancestors ) as $ancestor_id ) {
				$items[] = array(
					'label' => get_the_title( $ancestor_id ) ?: __( '(no title)', 'boostify-blocks' ),
					'url'   => get_permalink( $ancestor_id ),
				);
			}
		}

		// WooCommerce Account / Checkout endpoints append the active endpoint after the page title.
		if ( ! $is_editor_preview && function_exists( 'is_wc_endpoint_url' ) && is_wc_endpoint_url() && function_exists( 'WC' ) && WC()->query ) {
			$action         = isset( $_GET['action'] ) ? sanitize_text_field( wp_unslash( $_GET['action'] ) ) : ''; // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Mirrors WC_Breadcrumb::endpoint_trail().
			$endpoint       = WC()->query->get_current_endpoint();
			$endpoint_title = $endpoint ? WC()->query->get_endpoint_title( $endpoint, $action ) : '';

			if ( $endpoint_title ) {
				$items[] = array(
					'label' => $post->post_title ?: __( '(no title)', 'boostify-blocks' ),
					'url'   => get_permalink( $post ) ?: '',
				);
				$items[] = array(
					'label'      => $endpoint_title,
					'url'        => '',
					'is_current' => true,
				);
				return $items;
			}
		}
	} elseif ( 'post' === $post_type ) {
		$page_for_posts = (int) get_option( 'page_for_posts' );
		if ( $page_for_posts > 0 ) {
			$items[] = array(
				'label' => get_the_title( $page_for_posts ),
				'url'   => get_permalink( $page_for_posts ),
			);
		}

		if ( $show_categories ) {
			$categories = get_the_category( $post->ID );
			if ( ! empty( $categories ) && ! is_wp_error( $categories ) ) {
				$primary = reset( $categories );
				if ( $primary instanceof WP_Term ) {
					boostify_blocks_breadcrumb_add_term_ancestors( $items, (int) $primary->term_id, 'category' );
					$link    = get_category_link( $primary->term_id );
					$items[] = array(
						'label' => $primary->name,
						'url'   => is_wp_error( $link ) ? '' : $link,
					);
				}
			}
		}
	} else {
		$post_type_object = get_post_type_object( $post_type );
		if ( $post_type_object && ! empty( $post_type_object->has_archive ) ) {
			$archive_link = get_post_type_archive_link( $post_type );
			if ( $archive_link ) {
				$items[] = array(
					'label' => $post_type_object->labels->name,
					'url'   => $archive_link,
				);
			}
		}

		if ( is_post_type_hierarchical( $post_type ) ) {
			$ancestors = get_post_ancestors( $post->ID );
			foreach ( array_reverse( $ancestors ) as $ancestor_id ) {
				$items[] = array(
					'label' => get_the_title( $ancestor_id ) ?: __( '(no title)', 'boostify-blocks' ),
					'url'   => get_permalink( $ancestor_id ),
				);
			}
		}
	}

	$title    = get_the_title( $post );
	$title    = '' !== trim( (string) $title ) ? $title : __( '(no title)', 'boostify-blocks' );
	$is_paged = ! $is_editor_preview && ( (int) get_query_var( 'page' ) > 1 || (int) get_query_var( 'cpage' ) > 1 );

	if ( $is_paged ) {
		$items[]  = array(
			'label' => $title,
			'url'   => get_permalink( $post ) ?: '',
		);
		$page_num = (int) get_query_var( 'cpage' ) > 1 ? (int) get_query_var( 'cpage' ) : (int) get_query_var( 'page' );
		$items[]  = array(
			/* translators: %s: page number */
			'label'      => sprintf( __( 'Page %s', 'boostify-blocks' ), number_format_i18n( $page_num ) ),
			'url'        => '',
			'is_current' => true,
		);
	} else {
		$items[] = array(
			'label'      => $title,
			'url'        => '',
			'is_current' => true,
		);
	}

	return $items;
}

/**
 * Build realistic preview breadcrumb items when editing templates in the block editor.
 *
 * @param WP_Post|null $post    Resolved editor post.
 * @param array        $options Trail options: show_shop, show_categories.
 * @return array[]
 */
function boostify_blocks_breadcrumb_build_editor_template_items( $post, $options = array() ) {
	$show_shop       = (bool) ( $options['show_shop'] ?? false );
	$show_categories = (bool) ( $options['show_categories'] ?? true );

	$template_type = ( $post && 'wst_template' === $post->post_type )
		? (string) get_post_meta( $post->ID, '_wst_type', true )
		: '';

	$shop_item = boostify_blocks_breadcrumb_get_shop_item();
	$shop_url  = $shop_item ? $shop_item['url'] : '#';
	$shop_name = $shop_item ? $shop_item['label'] : __( 'Shop', 'boostify-blocks' );

	if ( 'shop' === $template_type ) {
		return array(
			array(
				'label'      => $shop_name,
				'url'        => '',
				'is_current' => true,
			),
		);
	}

	if ( 'cart' === $template_type ) {
		$cart_id = function_exists( 'wc_get_page_id' ) ? wc_get_page_id( 'cart' ) : 0;
		return array(
			array(
				'label'      => $cart_id > 0 ? get_the_title( $cart_id ) : __( 'Cart', 'boostify-blocks' ),
				'url'        => '',
				'is_current' => true,
			),
		);
	}

	if ( 'checkout' === $template_type ) {
		$checkout_id = function_exists( 'wc_get_page_id' ) ? wc_get_page_id( 'checkout' ) : 0;
		return array(
			array(
				'label'      => $checkout_id > 0 ? get_the_title( $checkout_id ) : __( 'Checkout', 'boostify-blocks' ),
				'url'        => '',
				'is_current' => true,
			),
		);
	}

	if ( 'single_product' === $template_type ) {
		$items = array();
		if ( $show_shop ) {
			$items[] = array(
				'label' => $shop_name,
				'url'   => $shop_url ?: '#',
			);
		}
		if ( $show_categories ) {
			$items[] = array(
				'label' => __( 'Category', 'boostify-blocks' ),
				'url'   => '#',
			);
		}
		$items[] = array(
			'label'      => __( 'Sample Product', 'boostify-blocks' ),
			'url'        => '',
			'is_current' => true,
		);
		return $items;
	}

	$items = array();
	if ( $show_shop && $shop_item ) {
		$items[] = array(
			'label' => $shop_name,
			'url'   => $shop_url ?: '#',
		);
	}
	if ( $show_categories ) {
		$items[] = array(
			'label' => __( 'Category', 'boostify-blocks' ),
			'url'   => '#',
		);
	}
	$items[] = array(
		'label'      => __( 'Current Page', 'boostify-blocks' ),
		'url'        => '',
		'is_current' => true,
	);
	return $items;
}

/**
 * Append pagination crumb for paged archive/search/blog requests.
 *
 * @param array $items Breadcrumb items array (by reference).
 * @return void
 */
function boostify_blocks_breadcrumb_maybe_append_paged( &$items ) {
	$paged = (int) get_query_var( 'paged' );
	if ( $paged <= 1 ) {
		return;
	}

	if ( function_exists( 'woocommerce_get_loop_display_mode' ) && 'subcategories' === woocommerce_get_loop_display_mode() ) {
		return;
	}

	if ( ! empty( $items ) ) {
		$last_index = count( $items ) - 1;
		if ( ! empty( $items[ $last_index ]['is_current'] ) ) {
			unset( $items[ $last_index ]['is_current'] );
			if ( empty( $items[ $last_index ]['url'] ) ) {
				$items[ $last_index ]['url'] = get_pagenum_link( 1 );
			}
		}
	}

	$items[] = array(
		/* translators: %s: page number */
		'label'      => sprintf( __( 'Page %s', 'boostify-blocks' ), number_format_i18n( $paged ) ),
		'url'        => '',
		'is_current' => true,
	);
}

/**
 * Build the breadcrumb items array for the active request or editor preview.
 *
 * @param array    $attributes        Block attributes.
 * @param WP_Block $block             Block instance.
 * @param bool     $is_editor_preview Whether rendering inside the editor preview REST endpoint.
 * @return array[]
 */
function boostify_blocks_breadcrumb_get_items( $attributes, $block, $is_editor_preview ) {
	$show_home       = (bool) ( $attributes['showHome'] ?? true );
	$show_shop       = (bool) ( $attributes['showShop'] ?? false );
	$show_categories = (bool) ( $attributes['showCategories'] ?? true );
	$show_current    = (bool) ( $attributes['showCurrent'] ?? true );
	$home_label_raw  = is_string( $attributes['homeLabel'] ?? null ) ? trim( $attributes['homeLabel'] ) : '';
	$show_home_icon  = (bool) ( $attributes['showHomeIcon'] ?? false );
	$home_label      = '' !== $home_label_raw
		? $home_label_raw
		: ( $show_home_icon ? '' : _x( 'Home', 'breadcrumb', 'boostify-blocks' ) );

	$trail_options = array(
		'show_home'       => $show_home,
		'show_shop'       => $show_shop,
		'show_categories' => $show_categories,
	);

	$items       = array();
	$trail_items = array();
	$is_front    = false;

	if ( $is_editor_preview ) {
		$context_post_id = absint( $block->context['postId'] ?? 0 );
		$editor_post     = $context_post_id ? get_post( $context_post_id ) : get_post();

		if (
			$editor_post instanceof WP_Post &&
			'page' === $editor_post->post_type &&
			'page' === get_option( 'show_on_front' ) &&
			(int) get_option( 'page_on_front' ) === (int) $editor_post->ID
		) {
			$is_front = true;
		} elseif ( $editor_post instanceof WP_Post && 'wst_template' !== $editor_post->post_type ) {
			$trail_items = boostify_blocks_breadcrumb_build_single_post_items( $editor_post, true, $trail_options );
		} else {
			$trail_items = boostify_blocks_breadcrumb_build_editor_template_items( $editor_post, $trail_options );
		}
	} else {
		$has_wc   = function_exists( 'is_woocommerce' );
		$is_front = is_front_page();

		if ( $is_front && ! is_paged() && (int) get_query_var( 'page' ) <= 1 ) {
			// Home crumb below renders as the current item on the front page.
		} elseif ( is_home() ) {
			$page_for_posts = (int) get_option( 'page_for_posts' );
			if ( $page_for_posts > 0 ) {
				$trail_items[] = array(
					'label'      => get_the_title( $page_for_posts ),
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_404() ) {
			$trail_items[] = array(
				'label'      => __( 'Error 404', 'boostify-blocks' ),
				'url'        => '',
				'is_current' => true,
			);
		} elseif ( is_search() ) {
			$post_type_q = get_query_var( 'post_type' );
			$is_prod_s   = $has_wc && ( 'product' === $post_type_q || ( is_array( $post_type_q ) && in_array( 'product', $post_type_q, true ) ) || is_shop() );
			if ( $is_prod_s && $show_shop ) {
				boostify_blocks_breadcrumb_add_shop_crumb( $trail_items, $show_home );
			}
			$trail_items[] = array(
				/* translators: %s: search query */
				'label'      => sprintf( __( 'Search results for "%s"', 'boostify-blocks' ), get_search_query() ),
				'url'        => '',
				'is_current' => true,
			);
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( $has_wc && is_shop() ) {
			if ( (int) get_option( 'page_on_front' ) !== wc_get_page_id( 'shop' ) ) {
				$shop_item = boostify_blocks_breadcrumb_get_shop_item();
				if ( $shop_item ) {
					$trail_items[] = array(
						'label'      => $shop_item['label'],
						'url'        => '',
						'is_current' => true,
					);
				}
			} else {
				$is_front = true;
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( $has_wc && is_product_category() ) {
			$term = get_queried_object();
			if ( $term instanceof WP_Term ) {
				if ( $show_shop ) {
					boostify_blocks_breadcrumb_add_shop_crumb( $trail_items, $show_home );
				}
				boostify_blocks_breadcrumb_add_term_ancestors( $trail_items, (int) $term->term_id, 'product_cat' );
				$trail_items[] = array(
					'label'      => $term->name,
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( $has_wc && is_product_tag() ) {
			$term = get_queried_object();
			if ( $term instanceof WP_Term ) {
				if ( $show_shop ) {
					boostify_blocks_breadcrumb_add_shop_crumb( $trail_items, $show_home );
				}
				$trail_items[] = array(
					/* translators: %s: product tag name */
					'label'      => sprintf( __( 'Products tagged "%s"', 'boostify-blocks' ), $term->name ),
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_singular() ) {
			$post = get_queried_object();
			if ( ! ( $post instanceof WP_Post ) ) {
				$post = get_post( absint( $block->context['postId'] ?? 0 ) );
			}
			if ( $post instanceof WP_Post ) {
				$trail_items = boostify_blocks_breadcrumb_build_single_post_items( $post, false, $trail_options );
			}
		} elseif ( is_category() ) {
			$term = get_queried_object();
			if ( $term instanceof WP_Term ) {
				boostify_blocks_breadcrumb_add_term_ancestors( $trail_items, (int) $term->term_id, 'category' );
				$trail_items[] = array(
					'label'      => single_cat_title( '', false ),
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_tag() ) {
			$trail_items[] = array(
				/* translators: %s: tag name */
				'label'      => sprintf( __( 'Posts tagged "%s"', 'boostify-blocks' ), single_tag_title( '', false ) ),
				'url'        => '',
				'is_current' => true,
			);
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_tax() ) {
			$term = get_queried_object();
			if ( $term instanceof WP_Term ) {
				$taxonomy = get_taxonomy( $term->taxonomy );
				if ( $taxonomy && 'product_brand' !== $term->taxonomy ) {
					$trail_items[] = array(
						'label' => $taxonomy->labels->name,
						'url'   => '',
					);
				}
				boostify_blocks_breadcrumb_add_term_ancestors( $trail_items, (int) $term->term_id, $term->taxonomy );
				$trail_items[] = array(
					'label'      => single_term_title( '', false ),
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_post_type_archive() ) {
			$post_type = get_query_var( 'post_type' );
			if ( is_array( $post_type ) ) {
				$post_type = reset( $post_type );
			}
			$post_type_obj = $post_type ? get_post_type_object( $post_type ) : null;
			if ( $post_type_obj ) {
				$trail_items[] = array(
					'label'      => post_type_archive_title( '', false ) ?: $post_type_obj->labels->name,
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_author() ) {
			$author_obj = get_queried_object();
			if ( $author_obj instanceof WP_User ) {
				$trail_items[] = array(
					/* translators: %s: author display name */
					'label'      => sprintf( __( 'Author: %s', 'boostify-blocks' ), $author_obj->display_name ),
					'url'        => '',
					'is_current' => true,
				);
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( is_date() ) {
			$year  = get_query_var( 'year' );
			$month = get_query_var( 'monthnum' );
			$day   = get_query_var( 'day' );

			if ( $year ) {
				if ( $month ) {
					$trail_items[] = array(
						'label' => (string) $year,
						'url'   => get_year_link( $year ),
					);
					$month_label = date_i18n( 'F', mktime( 0, 0, 0, (int) $month, 1, (int) $year ) );
					if ( $day ) {
						$trail_items[] = array(
							'label' => $month_label,
							'url'   => get_month_link( $year, $month ),
						);
						$trail_items[] = array(
							'label'      => (string) $day,
							'url'        => '',
							'is_current' => true,
						);
					} else {
						$trail_items[] = array(
							'label'      => $month_label,
							'url'        => '',
							'is_current' => true,
						);
					}
				} else {
					$trail_items[] = array(
						'label'      => (string) $year,
						'url'        => '',
						'is_current' => true,
					);
				}
			}
			boostify_blocks_breadcrumb_maybe_append_paged( $trail_items );
		} elseif ( $is_front ) {
			$page_num = max( (int) get_query_var( 'paged' ), (int) get_query_var( 'page' ) );
			if ( $page_num > 1 ) {
				$trail_items[] = array(
					/* translators: %s: page number */
					'label'      => sprintf( __( 'Page %s', 'boostify-blocks' ), number_format_i18n( $page_num ) ),
					'url'        => '',
					'is_current' => true,
				);
			}
		} else {
			$context_post_id = absint( $block->context['postId'] ?? 0 );
			if ( $context_post_id > 0 ) {
				$context_post = get_post( $context_post_id );
				if ( $context_post instanceof WP_Post && ( 'publish' === $context_post->post_status || current_user_can( 'read_post', $context_post_id ) ) ) {
					$trail_items = boostify_blocks_breadcrumb_build_single_post_items( $context_post, false, $trail_options );
				}
			}
		}
	}

	if ( $show_home ) {
		$home_is_current = $is_front && empty( $trail_items );
		$items[]         = array(
			'label'      => $home_label,
			'url'        => $home_is_current ? '' : boostify_blocks_breadcrumb_get_home_url(),
			'is_home'    => true,
			'is_current' => $home_is_current,
		);
	}

	$items = array_merge( $items, $trail_items );

	if ( ! $show_current && ! empty( $items ) ) {
		$last_index = count( $items ) - 1;
		if ( ! empty( $items[ $last_index ]['is_current'] ) ) {
			array_pop( $items );
		}
	}

	/**
	 * Filter the breadcrumb trail items before rendering.
	 *
	 * @param array[]  $items      List of breadcrumb item arrays.
	 * @param array    $attributes Block attributes.
	 * @param WP_Block $block      Block instance.
	 */
	$items = apply_filters( 'boostify_blocks_breadcrumb_items', $items, $attributes, $block );

	return is_array( $items ) ? array_values( $items ) : array();
}

/**
 * Render the Home breadcrumb icon (LineIcon, Media image, or sanitized inline SVG).
 *
 * @param mixed $home_icon Optional homeIcon attribute from SelecIcon.
 * @return string
 */
function boostify_blocks_breadcrumb_render_home_icon( $home_icon ) {
	$default_html = '<i class="wcb-breadcrumb__home-icon lni lni-home" aria-hidden="true"></i>';

	if ( ! is_array( $home_icon ) ) {
		return $default_html;
	}

	$type = is_string( $home_icon['type'] ?? null ) ? $home_icon['type'] : 'icon';

	if ( 'image' === $type ) {
		$media_url = is_string( $home_icon['imageData']['mediaUrl'] ?? null )
			? trim( $home_icon['imageData']['mediaUrl'] )
			: '';
		if ( '' !== $media_url ) {
			return sprintf(
				'<img class="wcb-breadcrumb__home-icon wcb-breadcrumb__home-icon--image" src="%s" alt="" aria-hidden="true" />',
				esc_url( $media_url )
			);
		}
		return $default_html;
	}

	if ( 'svg' === $type ) {
		$svg_code = is_string( $home_icon['svgCode'] ?? null ) ? trim( $home_icon['svgCode'] ) : '';
		if ( '' !== $svg_code && false !== stripos( $svg_code, '<svg' ) ) {
			$allowed_svg = array(
				'svg'      => array(
					'xmlns'           => true,
					'viewbox'         => true,
					'width'           => true,
					'height'          => true,
					'fill'            => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
					'class'           => true,
					'aria-hidden'     => true,
					'focusable'       => true,
				),
				'g'        => array(
					'fill'            => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
					'transform'       => true,
					'clip-path'       => true,
				),
				'path'     => array(
					'd'               => true,
					'fill'            => true,
					'fill-rule'       => true,
					'clip-rule'       => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
					'transform'       => true,
				),
				'circle'   => array(
					'cx'           => true,
					'cy'           => true,
					'r'            => true,
					'fill'         => true,
					'stroke'       => true,
					'stroke-width' => true,
				),
				'ellipse'  => array(
					'cx'           => true,
					'cy'           => true,
					'rx'           => true,
					'ry'           => true,
					'fill'         => true,
					'stroke'       => true,
					'stroke-width' => true,
				),
				'rect'     => array(
					'x'            => true,
					'y'            => true,
					'rx'           => true,
					'ry'           => true,
					'width'        => true,
					'height'       => true,
					'fill'         => true,
					'stroke'       => true,
					'stroke-width' => true,
				),
				'line'     => array(
					'x1'              => true,
					'y1'              => true,
					'x2'              => true,
					'y2'              => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
				),
				'polyline' => array(
					'points'          => true,
					'fill'            => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
				),
				'polygon'  => array(
					'points'          => true,
					'fill'            => true,
					'stroke'          => true,
					'stroke-width'    => true,
					'stroke-linecap'  => true,
					'stroke-linejoin' => true,
				),
				'defs'     => array(),
				'clippath' => array( 'id' => true ),
			);
			$stripped_svg = (string) preg_replace( '#<(script|style|foreignObject)\b[^>]*>.*?</\1>#is', '', $svg_code );
			$safe_svg     = trim( wp_kses( $stripped_svg, $allowed_svg ) );
			if ( '' !== $safe_svg && false !== stripos( $safe_svg, '<svg' ) ) {
				return '<span class="wcb-breadcrumb__home-icon wcb-breadcrumb__home-icon--svg" aria-hidden="true">' . $safe_svg . '</span>';
			}
		}
		return $default_html;
	}

	$icon_name = is_string( $home_icon['iconName'] ?? null ) ? trim( $home_icon['iconName'] ) : '';
	if ( '' !== $icon_name && preg_match( '/^lni-[a-z0-9-]+$/i', $icon_name ) ) {
		return sprintf(
			'<i class="wcb-breadcrumb__home-icon lni %s" aria-hidden="true"></i>',
			esc_attr( $icon_name )
		);
	}

	return $default_html;
}

/**
 * Render the dynamic Breadcrumb block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Saved wrapper HTML.
 * @param WP_Block $block      Block instance.
 * @return string
 */
function boostify_blocks_render_breadcrumb( $attributes, $content, $block ) {
	$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.

	$items = boostify_blocks_breadcrumb_get_items( $attributes, $block, $is_editor_preview );
	if ( empty( $items ) ) {
		return '';
	}

	// Store Builder templates can supply Google Fonts absent from the active product/page post.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$separator      = is_string( $attributes['separator'] ?? null ) ? $attributes['separator'] : '/';
	$show_home_icon = (bool) ( $attributes['showHomeIcon'] ?? false );
	$home_icon_html = $show_home_icon
		? boostify_blocks_breadcrumb_render_home_icon( $attributes['homeIcon'] ?? null )
		: '';

	$list_parts = array();
	$position   = 0;
	$total      = count( $items );

	foreach ( $items as $index => $item ) {
		if ( ! is_array( $item ) ) {
			continue;
		}

		++$position;
		$is_home    = ! empty( $item['is_home'] );
		$is_current = ! empty( $item['is_current'] );
		$label      = isset( $item['label'] ) ? (string) $item['label'] : '';
		$url        = isset( $item['url'] ) ? (string) $item['url'] : '';

		$inner_html = '';
		if ( $is_home && $show_home_icon ) {
			$inner_html .= $home_icon_html;
		}

		if ( '' !== $label ) {
			$inner_html .= '<span itemprop="name">' . esc_html( $label ) . '</span>';
		} elseif ( $is_home && $show_home_icon ) {
			$inner_html .= '<span class="screen-reader-text" itemprop="name">' . esc_html_x( 'Home', 'breadcrumb', 'boostify-blocks' ) . '</span>';
		} else {
			continue;
		}

		$item_classes = array( 'wcb-breadcrumb__item' );
		if ( $is_home ) {
			$item_classes[] = 'wcb-breadcrumb__item--home';
		}
		if ( $is_current ) {
			$item_classes[] = 'wcb-breadcrumb__item--current';
		}

		if ( ! $is_current && '' !== $url ) {
			$crumb_html = sprintf(
				'<a class="wcb-breadcrumb__link" href="%1$s" itemprop="item">%2$s</a>',
				esc_url( $url ),
				$inner_html
			);
		} elseif ( $is_current ) {
			$crumb_html = sprintf(
				'<span class="wcb-breadcrumb__current" aria-current="page">%s</span>',
				$inner_html
			);
		} else {
			$crumb_html = sprintf(
				'<span class="wcb-breadcrumb__text">%s</span>',
				$inner_html
			);
		}

		$list_parts[] = sprintf(
			'<li class="%1$s" itemprop="itemListElement" itemscope itemtype="https://schema.org/ListItem">%2$s<meta itemprop="position" content="%3$d" /></li>',
			esc_attr( implode( ' ', $item_classes ) ),
			$crumb_html,
			$position
		);

		if ( $index < $total - 1 && '' !== trim( $separator ) ) {
			$list_parts[] = sprintf(
				'<li class="wcb-breadcrumb__separator" aria-hidden="true">%s</li>',
				esc_html( $separator )
			);
		}
	}

	if ( empty( $list_parts ) ) {
		return '';
	}

	$html = sprintf(
		'<nav class="wcb-breadcrumb__nav" aria-label="%1$s"><ol class="wcb-breadcrumb__list" itemscope itemtype="https://schema.org/BreadcrumbList">%2$s</ol></nav>',
		esc_attr_x( 'Breadcrumb', 'aria label', 'boostify-blocks' ),
		implode( '', $list_parts )
	);

	// ServerSideRender mounts inside Edit.tsx's wrapper; return inner markup only to avoid a nested block wrapper.
	if ( $is_editor_preview ) {
		return $html;
	}

	return boostify_blocks_render_product_wrapper( 'div', 'wcb-breadcrumb__wrap', $attributes, $content, $html );
}
