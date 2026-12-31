<?php
/**
 * Render a bar fixed to the screen with the current WooCommerce product and
 * its add to cart button.
 *
 * The bar starts hidden; public/js/sticky-add-to-cart/wcb-sticky-add-to-cart-view.js
 * shows it once the product form is scrolled past. Its button hands the click to
 * the product form when the page has one, so ajax add to cart, product add-ons
 * and validation keep working. Variable and grouped products need their options:
 * the button scrolls to the form.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Register the view script once, printed in the footer only on pages with the block. */
function boostify_blocks_enqueue_sticky_add_to_cart_script() {
	$handle = 'boostify-blocks-sticky-add-to-cart-view';
	if ( ! wp_script_is( $handle, 'registered' ) ) {
		$file = 'public/js/sticky-add-to-cart/wcb-sticky-add-to-cart-view.js';
		wp_register_script(
			$handle,
			plugin_dir_url( BOOSTIFY_BLOCKS_FILE ) . $file,
			array(),
			(string) filemtime( BOOSTIFY_BLOCKS_PATH . $file ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}
	wp_enqueue_script( $handle );
}

/** Markup of the bar's button, or of its add to cart form for a simple product. */
function boostify_blocks_get_sticky_add_to_cart_action( $product, $attributes ) {
	$button_class = 'button alt wp-element-button wcb-sticky-atc__button';

	if ( ! $product->is_in_stock() ) {
		return sprintf(
			'<span class="%1$s disabled" aria-disabled="true">%2$s</span>',
			esc_attr( $button_class ),
			esc_html__( 'Out of stock', 'boostify-blocks' )
		);
	}

	$custom_text = trim( (string) ( $attributes['buttonText'] ?? '' ) );

	if ( $product->is_type( 'external' ) ) {
		$url = $product->add_to_cart_url();
		if ( ! $url ) {
			return '';
		}
		return sprintf(
			'<a href="%1$s" class="%2$s" rel="nofollow">%3$s</a>',
			esc_url( $url ),
			esc_attr( $button_class ),
			esc_html( '' !== $custom_text ? $custom_text : $product->single_add_to_cart_text() )
		);
	}

	if ( $product->is_type( 'simple' ) ) {
		$min      = $product->get_min_purchase_quantity();
		$quantity = '';
		if ( ( $attributes['showQuantity'] ?? true ) && ! $product->is_sold_individually() ) {
			$quantity = woocommerce_quantity_input(
				array(
					'min_value'   => $min,
					'max_value'   => $product->get_max_purchase_quantity(),
					'input_value' => $min,
					'classes'     => array( 'input-text', 'qty', 'text', 'wcb-sticky-atc__qty' ),
				),
				$product,
				false
			);
		}
		if ( '' === $quantity ) {
			$quantity = sprintf( '<input type="hidden" name="quantity" value="%d" />', $min );
		}

		// Not `form.cart` nor `.single_add_to_cart_button`: theme and plugin scripts
		// bound to those would add the product a second time. The view script hands
		// the submit to the product form, this form only posts when there is none.
		return sprintf(
			'<form class="wcb-sticky-atc__form" action="%1$s" method="post" enctype="multipart/form-data">%2$s<button type="submit" name="add-to-cart" value="%3$d" class="%4$s">%5$s</button></form>',
			esc_url( apply_filters( 'woocommerce_add_to_cart_form_action', $product->get_permalink() ) ),
			$quantity,
			$product->get_id(),
			esc_attr( $button_class ),
			esc_html( '' !== $custom_text ? $custom_text : $product->single_add_to_cart_text() )
		);
	}

	// Variable, grouped and other types: the visitor chooses in the product form.
	$options_text = trim( (string) ( $attributes['optionsButtonText'] ?? '' ) );
	return sprintf(
		'<a href="%1$s" class="%2$s" data-wcb-sticky-atc-options>%3$s</a>',
		esc_url( $product->get_permalink() ),
		esc_attr( $button_class ),
		esc_html( '' !== $options_text ? $options_text : $product->add_to_cart_text() )
	);
}

/** Render callback of boostify-blocks/product-sticky-add-to-cart. */
function boostify_blocks_render_product_sticky_add_to_cart( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	// Nothing to buy: a product without a price, or out of stock when hidden.
	$is_external = $product->is_type( 'external' );
	if ( ! $is_external && ! $product->is_purchasable() && ! $product->is_type( array( 'variable', 'grouped' ) ) ) {
		return '';
	}
	if ( ! $product->is_in_stock() && ( $attributes['hideOutOfStock'] ?? true ) ) {
		return '';
	}

	$action = boostify_blocks_get_sticky_add_to_cart_action( $product, $attributes );
	if ( '' === $action ) {
		return '';
	}

	$info = '';
	if ( $attributes['showTitle'] ?? true ) {
		$info .= sprintf( '<p class="wcb-sticky-atc__title">%s</p>', esc_html( $product->get_name() ) );
	}
	if ( $attributes['showRating'] ?? false ) {
		$rating = wc_get_rating_html( $product->get_average_rating(), $product->get_rating_count() );
		if ( '' !== $rating ) {
			$info .= '<div class="wcb-sticky-atc__rating">' . $rating . '</div>';
		}
	}
	if ( $attributes['showPrice'] ?? true ) {
		$price = $product->get_price_html();
		if ( '' !== $price ) {
			$info .= '<p class="price wcb-sticky-atc__price">' . wp_kses_post( $price ) . '</p>';
		}
	}

	$image = '';
	if ( $attributes['showImage'] ?? true ) {
		$image = sprintf(
			'<div class="wcb-sticky-atc__image">%s</div>',
			$product->get_image( 'woocommerce_gallery_thumbnail', array( 'loading' => 'lazy' ) )
		);
	}

	$position  = 'top' === ( $attributes['position'] ?? '' ) ? 'top' : 'bottom';
	$trigger   = 'scroll' === ( $attributes['trigger'] ?? '' ) ? 'scroll' : 'form';
	$classes   = array( 'wcb-sticky-atc--' . $position );
	// Woostify's script adds minus and plus buttons to the quantity. The styles need
	// to know in the editor too, where that script does not run.
	if ( 'woostify' === get_template() ) {
		$classes[] = 'wcb-sticky-atc--qty-buttons';
	}
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'hideOnDesktop' => 'desktop', 'hideOnTablet' => 'tablet', 'hideOnMobile' => 'mobile' ) as $key => $device ) {
		if ( ! empty( $attributes[ $key ] ) ) {
			$classes[] = 'wcb-sticky-atc--hide-' . $device;
		}
	}

	$wrapper = array(
		'class'           => implode( ' ', $classes ),
		'role'            => 'region',
		'aria-label'      => __( 'Add to cart', 'boostify-blocks' ),
		'aria-hidden'     => 'true',
		'data-trigger'    => $trigger,
		'data-offset'     => (string) max( 0, (int) ( $attributes['scrollOffset'] ?? 300 ) ),
		'data-product-id' => (string) $product->get_id(),
	);
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	boostify_blocks_enqueue_sticky_add_to_cart_script();

	// `inert` until the view script shows the bar: hidden controls take no focus.
	return sprintf(
		'<div %1$s inert><div class="wcb-sticky-atc__bar"><div class="wcb-sticky-atc__inner"><div class="wcb-sticky-atc__product">%2$s%3$s</div><div class="wcb-sticky-atc__actions">%4$s</div></div></div></div>',
		get_block_wrapper_attributes( $wrapper ),
		$image,
		'' !== $info ? '<div class="wcb-sticky-atc__info">' . $info . '</div>' : '',
		$action
	);
}
