<?php
/**
 * Render the add to cart form of the current WooCommerce product.
 *
 * The form is WooCommerce's own (`form.cart`, from the templates of the product
 * type), so everything built on it keeps working: the variation script, the
 * theme's ajax add to cart and quantity buttons, fields plugins add to the form
 * (product add-ons, Woostify Pro's Buy Now, pre-order, countdown...), and the
 * Sticky Add to Cart block, which hands its clicks to this form.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Render callback of boostify-blocks/product-add-to-cart. */
function boostify_blocks_render_product_add_to_cart( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$type = $product->get_type();
	// Product types from plugins (subscriptions, bundles...) hook their own template.
	$action   = 'woocommerce_' . $type . '_add_to_cart';
	$function = 'woocommerce_' . $type . '_add_to_cart';
	if ( ! has_action( $action ) && ! function_exists( $function ) ) {
		return '';
	}

	// Filters for this form only, removed once it is rendered.
	$button_text = trim( (string) ( $attributes['buttonText'] ?? '' ) );
	$text_filter = static function ( $text, $filtered_product = null ) use ( $button_text ) {
		if ( $filtered_product instanceof WC_Product && $filtered_product->is_type( array( 'simple', 'variable' ) ) ) {
			return $button_text;
		}
		return $text;
	};
	$hide_stock = ! ( $attributes['showStock'] ?? true );

	// Woostify Pro prints its compare button in the form; the Compare Button block replaces it.
	$compare          = null;
	$compare_priority = false;
	if ( ! ( $attributes['showCompare'] ?? false ) && class_exists( 'Woostify_Compare_Frontend' ) ) {
		$compare          = array( Woostify_Compare_Frontend::get_instance(), 'add_compare_button_to_single' );
		$compare_priority = has_action( 'woocommerce_after_add_to_cart_button', $compare );
	}

	// REST requests (the editor preview) skip WooCommerce's template hooks: the
	// variable template prints its quantity and button through these.
	$variation_hooks = array();
	foreach ( array( 'woocommerce_single_variation' => 10, 'woocommerce_single_variation_add_to_cart_button' => 20 ) as $callback => $priority ) {
		if ( function_exists( $callback ) && false === has_action( 'woocommerce_single_variation', $callback ) ) {
			$variation_hooks[ $callback ] = $priority;
		}
	}

	$previous_post    = $GLOBALS['post'] ?? null;
	$previous_product = $GLOBALS['product'] ?? null;

	ob_start();
	// The templates read the global post and product.
	// phpcs:disable WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored in finally.
	try {
		$GLOBALS['post'] = $product_post;
		setup_postdata( $product_post );
		$GLOBALS['product'] = $product;

		if ( '' !== $button_text ) {
			// Before pre-order (priority 10), which keeps its own text.
			add_filter( 'woocommerce_product_single_add_to_cart_text', $text_filter, 5, 2 );
		}
		if ( $hide_stock ) {
			add_filter( 'woocommerce_get_stock_html', '__return_empty_string', 999 );
		}
		if ( false !== $compare_priority ) {
			remove_action( 'woocommerce_after_add_to_cart_button', $compare, $compare_priority );
		}
		foreach ( $variation_hooks as $callback => $priority ) {
			add_action( 'woocommerce_single_variation', $callback, $priority );
		}

		// REST requests (the editor preview) skip WooCommerce's template hooks.
		if ( has_action( $action ) ) {
			do_action( $action ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.DynamicHooknameFound -- WooCommerce's hook.
		} else {
			call_user_func( $function );
		}
	} finally {
		$html = (string) ob_get_clean();
		remove_filter( 'woocommerce_product_single_add_to_cart_text', $text_filter, 5 );
		remove_filter( 'woocommerce_get_stock_html', '__return_empty_string', 999 );
		if ( false !== $compare_priority ) {
			add_action( 'woocommerce_after_add_to_cart_button', $compare, $compare_priority );
		}
		foreach ( $variation_hooks as $callback => $priority ) {
			remove_action( 'woocommerce_single_variation', $callback, $priority );
		}
		$GLOBALS['product'] = $previous_product;
		$GLOBALS['post']    = $previous_post;
		if ( $previous_post instanceof WP_Post ) {
			setup_postdata( $previous_post );
		}
	}
	// phpcs:enable WordPress.WP.GlobalVariablesOverride.Prohibited

	// Nothing to buy: no price, or a variable product without variations.
	if ( '' === trim( $html ) ) {
		return '';
	}

	$layout  = 'stacked' === ( $attributes['layout'] ?? '' ) ? 'stacked' : 'inline';
	$classes = array( 'wcb-add-to-cart--' . $layout, 'wcb-add-to-cart--type-' . sanitize_html_class( $type ) );
	if ( ! empty( $attributes['fullWidthButton'] ) ) {
		$classes[] = 'wcb-add-to-cart--full-width';
	}
	if ( ! ( $attributes['showQuantity'] ?? true ) ) {
		$classes[] = 'wcb-add-to-cart--hide-quantity';
	}
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes( $wrapper ), $html );
}
