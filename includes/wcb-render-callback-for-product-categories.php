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

	$wrapper   = array();
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$wrapper['class'] = $unique_id;
	}
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf(
		'<div %1$s><p class="wcb-product-categories__terms">%2$s%3$s</p></div>',
		get_block_wrapper_attributes( $wrapper ),
		'' === $label ? '' : '<span class="wcb-product-categories__label">' . esc_html( $label ) . '</span> ',
		wp_kses_post( $list )
	);
}
