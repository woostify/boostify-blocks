<?php
/**
 * Render the dynamic Archive Description block for WooCommerce shop/archives and WordPress archives.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Format raw archive description text cleanly using WooCommerce's formatter when available.
 *
 * @param string $raw_description Raw description HTML/text.
 * @return string
 */
function boostify_blocks_archive_description_format( $raw_description ) {
	$raw_description = trim( (string) $raw_description );
	if ( '' === $raw_description ) {
		return '';
	}

	$safe = wp_kses_post( $raw_description );
	if ( function_exists( 'wc_format_content' ) ) {
		return (string) wc_format_content( $safe );
	}

	return wpautop( $safe );
}

/**
 * Resolve the preview archive description when editing a Store Builder template in the block editor.
 *
 * Mirrors Woostify Pro's Store Builder shop preview logic: uses the targeted term's real
 * description when available, falls back to the Shop page content, and finally renders a
 * realistic sample paragraph so users can style the block live in the editor.
 *
 * @param WP_Post|null $editor_post Current post in the block editor.
 * @return string
 */
function boostify_blocks_archive_description_get_editor_preview( $editor_post ) {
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

			if ( $term instanceof WP_Term && '' !== trim( (string) $term->description ) ) {
				return boostify_blocks_archive_description_format( $term->description );
			}
		}
	}

	if ( function_exists( 'wc_get_page_id' ) ) {
		$shop_page_id = wc_get_page_id( 'shop' );
		if ( $shop_page_id > 0 ) {
			$shop_page = get_post( $shop_page_id );
			if (
				$shop_page instanceof WP_Post &&
				'' !== trim( (string) $shop_page->post_content ) &&
				false === strpos( $shop_page->post_content, 'boostify-blocks/archive-description' )
			) {
				return boostify_blocks_archive_description_format( $shop_page->post_content );
			}
		}
	}

	return '<p>' . esc_html__(
		'This is a sample archive description. On the storefront, it displays the description of the active shop page, product category, tag, or archive.',
		'boostify-blocks'
	) . '</p>';
}

/**
 * Resolve the dynamic archive description for the current frontend request.
 *
 * @param bool     $show_on_paged Whether to render on page 2+ of paginated archives.
 * @param array    $attributes    Block attributes.
 * @param WP_Block $block         Block instance.
 * @return string
 */
function boostify_blocks_archive_description_get_frontend_html( $show_on_paged, $attributes, $block ) {
	if ( is_search() ) {
		return '';
	}

	$paged = max( absint( get_query_var( 'paged' ) ), absint( get_query_var( 'page' ) ) );
	if ( ! $show_on_paged && $paged > 1 ) {
		return '';
	}

	$has_wc      = function_exists( 'is_woocommerce' );
	$description = '';

	if ( is_category() || is_tag() || is_tax() ) {
		$term = get_queried_object();
		if ( $term instanceof WP_Term ) {
			$raw = (string) $term->description;
			if ( $has_wc && function_exists( 'is_product_taxonomy' ) && is_product_taxonomy() ) {
				$raw = (string) apply_filters( 'woocommerce_taxonomy_archive_description_raw', $raw, $term );
			}
			$description = boostify_blocks_archive_description_format( $raw );
		}
	} elseif ( $has_wc && is_shop() ) {
		$shop_page_id = function_exists( 'wc_get_page_id' ) ? wc_get_page_id( 'shop' ) : 0;
		if ( $shop_page_id > 0 ) {
			$shop_page = get_post( $shop_page_id );
			if (
				$shop_page instanceof WP_Post &&
				'' !== trim( (string) $shop_page->post_content ) &&
				false === strpos( $shop_page->post_content, 'boostify-blocks/archive-description' )
			) {
				$description = boostify_blocks_archive_description_format( $shop_page->post_content );
			}
		}
	} elseif ( is_author() || is_post_type_archive() || is_archive() ) {
		$raw = (string) get_the_archive_description();
		if ( '' !== trim( $raw ) ) {
			$description = wp_kses_post( $raw );
		}
	}

	/**
	 * Filter the resolved Archive Description block HTML.
	 *
	 * @param string   $description Formatted archive description HTML.
	 * @param array    $attributes  Block attributes.
	 * @param WP_Block $block       Block instance.
	 */
	return (string) apply_filters( 'boostify_blocks_archive_description', $description, $attributes, $block );
}

/**
 * Render the dynamic Archive Description block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Saved wrapper HTML.
 * @param WP_Block $block      Block instance.
 * @return string
 */
function boostify_blocks_render_archive_description( $attributes, $content, $block ) {
	$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.
	$show_on_paged     = (bool) ( $attributes['showOnPaged'] ?? false );

	if ( $is_editor_preview ) {
		$context_post_id = absint( $block->context['postId'] ?? 0 );
		$editor_post     = $context_post_id ? get_post( $context_post_id ) : get_post();
		$description     = boostify_blocks_archive_description_get_editor_preview( $editor_post );
		return '<div class="wcb-archive-description__content">' . $description . '</div>';
	}

	$description = boostify_blocks_archive_description_get_frontend_html( $show_on_paged, $attributes, $block );
	if ( '' === trim( $description ) ) {
		return '';
	}

	// Store Builder templates can supply Google Fonts absent from the active archive query.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$html = '<div class="wcb-archive-description__content">' . $description . '</div>';
	return boostify_blocks_render_product_wrapper( 'div', 'wcb-archive-description__wrap', $attributes, $content, $html );
}
