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

	// Store Builder templates can supply fonts absent from the product post.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$classes = array( 'wcb-product-price__wrap' );
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-price-{$suffix}-{$alignment}";
		}
	}

	$html = sprintf(
		'<p class="%1$s">%2$s</p>',
		esc_attr( 'wcb-product-price__amount ' . apply_filters( 'woocommerce_product_price_class', 'price' ) ),
		wp_kses_post( $price )
	);

	// ServerSideRender mounts inside Edit.tsx's wrapper; return inner markup only to avoid a nested block wrapper.
	if ( defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ) ) { // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.
		return $html;
	}

	return boostify_blocks_render_product_wrapper( 'div', implode( ' ', $classes ), $attributes, $content, $html );
}
