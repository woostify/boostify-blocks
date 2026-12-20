<?php
/**
 * Render the WooCommerce categories assigned to the current product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Use the same WooCommerce category links and ordering as the product meta. */
function boostify_blocks_render_product_categories( $attributes, $content, $block ) {
	$post    = boostify_blocks_get_context_product_post( $block );
	$product = $post ? wc_get_product( $post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$separator = $attributes['separator'] ?? ', ';
	$orderby   = apply_filters( 'woocommerce_product_meta_category_orderby', 'breadcrumb', $product );
	$list      = wc_get_product_category_list( $product->get_id(), esc_html( $separator ), '', '', is_string( $orderby ) ? $orderby : '' );
	if ( ! is_string( $list ) || '' === trim( $list ) ) {
		return '';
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
		$custom_label = trim( $attributes['label'] ?? '' );
		$label = '' !== $custom_label ? $custom_label : _n( 'Category:', 'Categories:', count( $product->get_category_ids() ), 'woocommerce' );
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
