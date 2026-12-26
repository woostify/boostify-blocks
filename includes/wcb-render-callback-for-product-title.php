<?php
/**
 * Render the WooCommerce title in the current product context.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Return the title markup and preserve WordPress block styling. */
function boostify_blocks_render_product_title( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	if ( ! $product_post ) {
		return '';
	}

	$title = get_the_title( $product_post );
	if ( '' === trim( $title ) ) {
		return '';
	}

	// Store Builder templates can supply fonts absent from the product post.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$tag = $attributes['tagName'] ?? 'h1';
	if ( ! in_array( $tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span' ), true ) ) {
		$tag = 'h1';
	}

	$classes = array( 'product_title', 'wcb-product-title__wrap' );
	// Woostify's .product_title overrides native heading sizes. Use the theme's
	// matching preset unless the block already has a WordPress font size.
	if ( 'woostify' === get_template() && 'h' === $tag[0] && empty( $attributes['fontSize'] ) ) {
		$classes[] = 'has-woostify-heading-' . $tag[1] . '-font-size';
	}

	foreach ( array( 'textAlign' => 'align', 'tabletAlign' => 'tablet', 'mobileAlign' => 'mobile' ) as $key => $device ) {
		$alignment = $attributes[ $key ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right', 'justify' ), true ) ) {
			$classes[] = "wcb-product-title-{$device}-{$alignment}";
		}
	}

	$html = '<span class="wcb-product-title__text">' . esc_html( $title ) . '</span>';
	return boostify_blocks_render_product_wrapper( $tag, implode( ' ', $classes ), $attributes, $content, $html );
}
