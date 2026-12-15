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
	return boostify_blocks_render_product_wrapper( 'div', 'wcb-product-categories__wrap', $attributes, $content, $html );
}
