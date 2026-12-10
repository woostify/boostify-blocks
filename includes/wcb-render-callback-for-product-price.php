<?php
/**
 * Render the price of the current WooCommerce product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Use WooCommerce price markup, including sale, range and tax formatting. */
function boostify_blocks_render_product_price( $attributes, $content, $block ) {
	$post = boostify_blocks_get_context_product_post( $block );
	$product = $post ? wc_get_product( $post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$price = $product->get_price_html();
	if ( '' === trim( $price ) ) {
		return '';
	}

	$classes = array();
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-price-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf(
		'<div %1$s><p class="%2$s">%3$s</p></div>',
		get_block_wrapper_attributes( $wrapper ),
		esc_attr( 'wcb-product-price__amount ' . apply_filters( 'woocommerce_product_price_class', 'price' ) ),
		wp_kses_post( $price )
	);
}
