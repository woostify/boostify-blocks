<?php
/**
 * Render the star rating and review count of the current WooCommerce product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Print WooCommerce's own rating template, so theme overrides and the rating
 * filters keep working. It prints nothing for a product without ratings.
 */
function boostify_blocks_render_product_rating( $attributes, $content, $block ) {
	$product_post   = boostify_blocks_get_context_product_post( $block );
	$rating_product = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $rating_product ) {
		return '';
	}

	// The template prints the review link only while comments are open.
	$show_count   = (bool) ( $attributes['showReviewCount'] ?? true );
	$filter_count = static function ( $open ) use ( $show_count ) {
		return $show_count && $open;
	};

	$previous_post    = $GLOBALS['post'] ?? null;
	$previous_product = $GLOBALS['product'] ?? null;
	add_filter( 'comments_open', $filter_count, 999 );
	ob_start();
	try {
		$GLOBALS['post']    = $product_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored below.
		$GLOBALS['product'] = $rating_product;
		wc_get_template( 'single-product/rating.php' );
	} finally {
		$rating             = ob_get_clean();
		$GLOBALS['post']    = $previous_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restores the original post.
		$GLOBALS['product'] = $previous_product;
		remove_filter( 'comments_open', $filter_count, 999 );
	}

	if ( '' === trim( $rating ) ) {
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
			$classes[] = "wcb-product-rating-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes( $wrapper ), $rating );
}
