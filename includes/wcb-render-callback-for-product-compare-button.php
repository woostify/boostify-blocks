<?php
/**
 * Render the compare button of the current WooCommerce product.
 *
 * The compare list belongs to Woostify Pro's Compare module: it keeps the list in
 * the `woostify_compare_list` cookie, and its script (loaded on every page while
 * the module is on) adds and removes products on click for any element with the
 * `woostify-compare-button-single` class and a `data-pid`. It also toggles the
 * `active` class, which switches this button's icon and text in CSS. So this
 * block needs no script of its own, and its state is right on cached pages.
 *
 * Without the module turned on there is no list to add to: nothing is rendered.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Whether Woostify Pro's Compare module is installed and turned on. */
function boostify_blocks_is_compare_enabled() {
	if ( ! class_exists( 'Woostify_Compare' ) ) {
		return false;
	}
	$options = Woostify_Compare::get_instance()->get_options();
	return ! empty( $options['enable'] );
}

/** URL of the compare page chosen in Woostify Pro, or an empty string. */
function boostify_blocks_get_compare_page_url() {
	if ( ! class_exists( 'Woostify_Compare' ) ) {
		return '';
	}
	$options = Woostify_Compare::get_instance()->get_options();
	$page_id = absint( $options['select_page'] ?? 0 );
	if ( ! $page_id || 'publish' !== get_post_status( $page_id ) ) {
		return '';
	}
	return (string) get_permalink( $page_id );
}

/** Whether a product is in the visitor's compare list. */
function boostify_blocks_is_in_compare_list( $product_id ) {
	// phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- Sanitized below.
	$cookie = isset( $_COOKIE['woostify_compare_list'] ) ? sanitize_text_field( wp_unslash( $_COOKIE['woostify_compare_list'] ) ) : '';
	if ( '' === $cookie ) {
		return false;
	}
	return in_array( (int) $product_id, array_map( 'absint', explode( ',', $cookie ) ), true );
}

/** The compare icon: Woostify's own, the same as its other compare buttons. */
function boostify_blocks_get_compare_icon( $name ) {
	if ( function_exists( 'woostify_fetch_svg_icon' ) ) {
		$svg = woostify_fetch_svg_icon( $name );
		if ( is_string( $svg ) && '' !== $svg ) {
			return $svg;
		}
	}
	$paths = array(
		'loop'  => '<path d="M4 8.5h13.5M14.5 5l3.5 3.5-3.5 3.5M20 15.5H6.5M9.5 12 6 15.5 9.5 19"/>',
		'check' => '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
	);
	// Stroke icons: style.scss undoes Woostify's `fill: currentColor` on them.
	return '<svg class="wcb-compare-button__fallback-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' . ( $paths[ $name ] ?? '' ) . '</svg>';
}

/** Render callback of boostify-blocks/product-compare-button. */
function boostify_blocks_render_product_compare_button( $attributes, $content, $block ) {
	if ( ! boostify_blocks_is_compare_enabled() ) {
		return '';
	}

	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$product_id = $product->get_id();
	$page_url   = boostify_blocks_get_compare_page_url();
	$is_active  = boostify_blocks_is_in_compare_list( $product_id );
	$show_icon  = $attributes['showIcon'] ?? true;
	$show_text  = ( $attributes['showText'] ?? true ) || ! $show_icon;

	$text = trim( (string) ( $attributes['text'] ?? '' ) );
	if ( '' === $text ) {
		$text = __( 'Compare', 'boostify-blocks' );
	}
	$active_text = trim( (string) ( $attributes['activeText'] ?? '' ) );
	if ( '' === $active_text ) {
		// Woostify opens the compare page from an added product, or removes it when there is none.
		$active_text = '' !== $page_url ? __( 'View compare', 'boostify-blocks' ) : __( 'Remove from compare', 'boostify-blocks' );
	}

	$icon = '';
	if ( $show_icon ) {
		// Icon only: the tooltip is on the icon of each state, not on the button.
		// The script changes the state on click, and CSS shows the right icon.
		$icon = sprintf(
			'<span class="wcb-compare-button__icon" aria-hidden="true"><span class="compare-icon compare-icon-loop"%3$s>%1$s</span><span class="compare-icon compare-icon-check"%4$s>%2$s</span></span>',
			boostify_blocks_get_compare_icon( 'loop' ),
			boostify_blocks_get_compare_icon( 'check' ),
			$show_text ? '' : ' title="' . esc_attr( $text ) . '"',
			$show_text ? '' : ' title="' . esc_attr( $active_text ) . '"'
		);
	}
	// Both texts are printed; CSS shows the one of the button's state. A hidden
	// text stays for screen readers, as the button's name.
	$label = sprintf(
		'<span class="wcb-compare-button__text%1$s"><span class="wcb-compare-button__label">%2$s</span><span class="wcb-compare-button__label-active">%3$s</span></span>',
		$show_text ? '' : ' screen-reader-text',
		esc_html( $text ),
		esc_html( $active_text )
	);
	$inner = 'after' === ( $attributes['iconPosition'] ?? '' ) ? $label . $icon : $icon . $label;

	$button_class = 'woostify-compare-button-single wcb-compare-button__button' . ( $is_active ? ' active' : '' );
	// With a compare page, an added product's button is a link to it. Without
	// one, every click adds or removes: a button.
	if ( '' !== $page_url ) {
		$button = sprintf(
			'<a href="%1$s" class="%2$s" data-pid="%3$d" rel="nofollow">%4$s</a>',
			esc_url( $page_url ),
			esc_attr( $button_class ),
			$product_id,
			$inner
		);
	} else {
		$button = sprintf(
			'<button type="button" class="%1$s" data-pid="%2$d">%3$s</button>',
			esc_attr( $button_class ),
			$product_id,
			$inner
		);
	}

	$appearance = 'button' === ( $attributes['appearance'] ?? '' ) ? 'button' : 'link';
	$classes    = array( 'wcb-compare-button--' . $appearance );
	if ( ! $show_text ) {
		$classes[] = 'wcb-compare-button--icon-only';
	}
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right', 'justify' ), true ) ) {
			$classes[] = "wcb-compare-button-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes( $wrapper ), $button );
}
