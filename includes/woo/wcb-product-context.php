<?php
/**
 * Resolve the product for a Boostify dynamic block.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Get the product post from the block context or the main single product query. */
function boostify_blocks_get_context_product_post( $block ) {
	$product_id = absint( $block->context['postId'] ?? 0 );
	if ( ! $product_id || 'product' !== get_post_type( $product_id ) ) {
		$product_id = is_singular( 'product' ) ? get_queried_object_id() : 0;
	}

	if ( ! $product_id || post_password_required( $product_id ) ) {
		return null;
	}

	$post = get_post( $product_id );
	if ( ! $post || ( 'publish' !== $post->post_status && ! current_user_can( 'read_post', $product_id ) ) ) {
		return null;
	}

	return $post;
}
