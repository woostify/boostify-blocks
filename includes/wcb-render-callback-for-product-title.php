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

	$tag = $attributes['tagName'] ?? 'h1';
	if ( ! in_array( $tag, array( 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'div', 'p', 'span' ), true ) ) {
		$tag = 'h1';
	}

	$classes = array( 'product_title', 'entry-title' );
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'textAlign' => 'align', 'tabletAlign' => 'tablet', 'mobileAlign' => 'mobile' ) as $key => $device ) {
		$alignment = $attributes[ $key ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right', 'justify' ), true ) ) {
			$classes[] = "wcb-product-title-{$device}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<%1$s %2$s><span class="wcb-product-title__text">%3$s</span></%1$s>', $tag, get_block_wrapper_attributes( $wrapper ), esc_html( $title ) );
}
