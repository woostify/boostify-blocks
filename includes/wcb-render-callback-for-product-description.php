<?php
/**
 * Render the full description of the current WooCommerce product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Run the product content through the_content, like the WooCommerce description tab. */
function boostify_blocks_render_product_description( $attributes, $content, $block ) {
	// A description that embeds this block would otherwise render itself forever.
	static $rendering = array();

	$product_post = boostify_blocks_get_context_product_post( $block );
	if ( ! $product_post || isset( $rendering[ $product_post->ID ] ) || '' === trim( $product_post->post_content ) ) {
		return '';
	}

	// Shortcodes, embeds and page builders read the global post.
	$previous_post                   = $GLOBALS['post'] ?? null;
	$rendering[ $product_post->ID ] = true;
	try {
		$GLOBALS['post'] = $product_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored below.
		/** This filter is documented in wp-includes/post-template.php */
		$description = apply_filters( 'the_content', $product_post->post_content );
		$description = str_replace( ']]>', ']]&gt;', $description );
	} finally {
		$GLOBALS['post'] = $previous_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restores the original post.
		unset( $rendering[ $product_post->ID ] );
	}

	if ( '' === trim( $description ) ) {
		return '';
	}

	$classes   = array();
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-description-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf(
		'<div %1$s><div class="wcb-product-description__content entry-content">%2$s</div></div>',
		get_block_wrapper_attributes( $wrapper ),
		$description
	);
}
