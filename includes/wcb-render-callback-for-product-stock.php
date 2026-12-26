<?php
/**
 * Render the stock status of the current WooCommerce product.
 *
 * Woostify replaces WooCommerce's stock HTML with its own, which shows a random
 * quantity in its progress bar. This block prints its own markup from the
 * product's availability instead, so the availability filters keep working.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Stock status of a product, its default text, and its quantity when known.
 * The text is empty when WooCommerce means to show no availability.
 */
function boostify_blocks_get_product_stock( $product ) {
	$availability = $product->get_availability();
	$class        = $availability['class'] ?? '';
	$text         = trim( (string) ( $availability['availability'] ?? '' ) );
	$quantity     = $product->managing_stock() ? (int) $product->get_stock_quantity() : 0;

	if ( 'out-of-stock' === $class ) {
		return array( 'outOfStock', $text, 0 );
	}
	if ( 'available-on-backorder' === $class ) {
		return array( 'backorder', $text, 0 );
	}

	// WooCommerce has no text for a product without stock management. The stock
	// of an external product is not the store's to tell.
	if ( '' === $text && ! $product->is_type( 'external' ) ) {
		$text = __( 'In stock', 'boostify-blocks' );
	}

	$is_low = $quantity > 0 && $quantity <= wc_get_low_stock_amount( $product );
	return array( $is_low ? 'lowStock' : 'inStock', $text, max( 0, $quantity ) );
}

/** Render callback of boostify-blocks/product-stock. */
function boostify_blocks_render_product_stock( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	list( $status, $text, $quantity ) = boostify_blocks_get_product_stock( $product );
	if ( 'lowStock' === $status && ! ( $attributes['showLowStock'] ?? true ) ) {
		$status = 'inStock';
	}

	// Attribute names and class of each status.
	$statuses = array(
		'inStock'    => array( 'showInStock', 'inStockText', 'is-in-stock' ),
		'lowStock'   => array( 'showLowStock', 'lowStockText', 'is-low-stock' ),
		'backorder'  => array( 'showBackorder', 'backorderText', 'is-on-backorder' ),
		'outOfStock' => array( 'showOutOfStock', 'outOfStockText', 'is-out-of-stock' ),
	);
	list( $show_key, $text_key, $status_class ) = $statuses[ $status ];
	if ( '' === $text || ! ( $attributes[ $show_key ] ?? true ) ) {
		return '';
	}

	$custom_text = trim( (string) ( $attributes[ $text_key ] ?? '' ) );
	$has_stock   = false !== strpos( $custom_text, '{stock}' );
	if ( '' !== $custom_text && ( ! $has_stock || $quantity > 0 ) ) {
		$text = esc_html( str_replace( '{stock}', number_format_i18n( $quantity ), $custom_text ) );
	}

	$marker    = $attributes['marker'] ?? '';
	$marker    = in_array( $marker, array( 'none', 'dot' ), true ) ? $marker : 'icon';
	$classes   = array( 'wcb-product-stock-marker-' . $marker );
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-stock-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	// The text is in one element: the status is a flex container.
	return sprintf(
		'<div %1$s><p class="wcb-product-stock__status %2$s"><span>%3$s</span></p></div>',
		get_block_wrapper_attributes( $wrapper ),
		esc_attr( $status_class ),
		wp_kses_post( $text )
	);
}
