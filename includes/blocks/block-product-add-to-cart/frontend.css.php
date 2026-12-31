<?php
/**
 * Boostify Add to Cart Button frontend styles.
 * Mirrors src/block-product-add-to-cart/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector = '.wp-block-boostify-blocks-product-add-to-cart.' . $unique_id;
// body: wins over the theme's button and quantity styles.
$button      = 'body ' . $selector . ' .single_add_to_cart_button';
$rows        = array(
	$selector . ' form.cart:not(.variations_form):not(.grouped_form)',
	$selector . ' .woocommerce-variation-add-to-cart',
);
$quantity_el = 'body ' . $selector . ' .quantity';
$label       = $selector . ' table.variations th.label';
$select      = $selector . ' table.variations select';
$style       = is_array( $attr['styles_button'] ?? null ) ? $attr['styles_button'] : array();
$quantity    = is_array( $attr['styles_quantity'] ?? null ) ? $attr['styles_quantity'] : array();
$variations  = is_array( $attr['styles_variations'] ?? null ) ? $attr['styles_variations'] : array();
$dimensions  = $attr['styles_dimensions']['dimension'] ?? array();

/** Whether a responsive value is set on a device. Sides: whether one of them is. */
$has_value = static function ( $value ) use ( &$has_value ) {
	if ( is_array( $value ) ) {
		return (bool) array_filter( $value, $has_value );
	}
	return null !== $value && '' !== $value;
};

/** Each part left empty keeps the theme's, or 1px solid when another part is set. */
$add_border = static function ( $target, $border ) use ( &$css, $has_value ) {
	$border_style = $border['borderStyle'] ?? '';
	$border_style = in_array( $border_style, array( 'solid', 'dashed', 'dotted', 'double', 'groove', 'none' ), true ) ? $border_style : '';
	$width        = is_array( $border['borderWidth'] ?? null ) ? $border['borderWidth'] : array();
	$color        = is_string( $border['borderColor'] ?? null ) ? $border['borderColor'] : '';
	if ( 'none' === $border_style ) {
		WCB_Block_Helper::add_responsive_css( $css, $target, 'border-style', 'none' );
		return;
	}
	if ( ! $border_style && ! $color && ! $has_value( $width ) ) {
		return;
	}
	WCB_Block_Helper::add_responsive_css( $css, $target, 'border-style', $border_style ? $border_style : 'solid' );
	WCB_Block_Helper::add_responsive_css( $css, $target, 'border-color', $color );
	if ( ! $has_value( $width ) ) {
		WCB_Block_Helper::add_responsive_css( $css, $target, 'border-width', '1px' );
		return;
	}
	foreach ( array( 'top', 'right', 'bottom', 'left' ) as $side ) {
		$side_width = array();
		foreach ( array( 'Desktop', 'Tablet', 'Mobile' ) as $device ) {
			// A cleared side inherits from the larger device.
			if ( $has_value( $width[ $device ][ $side ] ?? '' ) ) {
				$side_width[ $device ] = $width[ $device ][ $side ];
			}
		}
		WCB_Block_Helper::add_responsive_css( $css, $target, "border-{$side}-width", $side_width );
	}
};

WCB_Block_Helper::add_typography_css( $css, $button, $style['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button, 'color', $style['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button, 'background-color', $style['backgroundColor'] ?? '' );
foreach ( array( $button . ':hover', $button . ':focus-visible' ) as $hover ) {
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'color', $style['colorHover'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'background-color', $style['backgroundColorHover'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'border-color', $style['borderColorHover'] ?? '' );
}
$add_border( $button, $style );
if ( empty( $attr['fullWidthButton'] ) && $has_value( $style['width'] ?? '' ) ) {
	// Woostify sets a min-width, and lets the button grow on mobile.
	WCB_Block_Helper::add_responsive_css( $css, $button, 'min-width', '0' );
	WCB_Block_Helper::add_responsive_css( $css, $button, 'flex', 'none' );
	WCB_Block_Helper::add_responsive_css( $css, $button, 'width', $style['width'] );
}
WCB_Block_Helper::add_responsive_css( $css, $button, 'border-radius', $style['radius'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $button, 'padding', $style['padding'] ?? array(), true );
WCB_Block_Helper::add_dimension_css( $css, $button, 'margin', $style['margin'] ?? array(), true );
foreach ( $rows as $row ) {
	WCB_Block_Helper::add_responsive_css( $css, $row, 'gap', $style['gap'] ?? array() );
}

WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'width', $quantity['width'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'height', $quantity['height'] ?? array() );
// One radius, or one for each corner.
WCB_Block_Helper::add_border_css( $css, $quantity_el, array( 'radius' => $quantity['radius'] ?? array() ) );
$add_border( $quantity_el, $quantity );
WCB_Block_Helper::add_dimension_css( $css, $quantity_el, 'padding', $quantity['padding'] ?? array(), true );
WCB_Block_Helper::add_dimension_css( $css, $quantity_el, 'margin', $quantity['margin'] ?? array(), true );
WCB_Block_Helper::add_typography_css( $css, $quantity_el . ' .qty', $quantity['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'background-color', $quantity['backgroundColor'] ?? '' );
// The theme's minus and plus buttons: svg icons in the text color.
WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .product-qty', 'color', $quantity['iconColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .product-qty svg', 'width', $quantity['iconSize'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .product-qty svg', 'height', $quantity['iconSize'] ?? array() );
// The input fills the quantity box the width and height size.
if ( ! empty( $quantity['width'] ) ) {
	// Woostify sets a min-width on mobile.
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'min-width', '0' );
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'width', '100%' );
}
if ( ! empty( $quantity['height'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'height', '100%' );
}
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'color', $quantity['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'color', $quantity['color'] ?? '' );

// On the <label> itself: the theme sets its weight and case.
WCB_Block_Helper::add_typography_css( $css, $label . ' label', $variations['labelTypography'] ?? array() );
if ( ! empty( $attr['labelBlock'] ) ) {
	WCB_Block_Helper::add_dimension_css( $css, 'body ' . $label . ' label', 'margin', $variations['labelMargin'] ?? array(), true );
}
WCB_Block_Helper::add_responsive_css( $css, $label, 'color', $variations['labelColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $label . ' label', 'color', $variations['labelColor'] ?? '' );
// Swatches replace the select: Woostify Pro's, and the outline of the Variation
// Swatches for WooCommerce plugin (form: wins over the plugin's own color).
foreach ( array(
	$select,
	$selector . ' table.variations .woostify-variation-swatches .swatch.selected',
	'body ' . $selector . ' form.cart.variations_form table.variations .tawcvs-swatches .swatch.selected::before',
) as $option ) {
	WCB_Block_Helper::add_responsive_css( $css, $option, 'border-color', $variations['selectBorderColor'] ?? '' );
}
WCB_Block_Helper::add_responsive_css( $css, $select, 'border-radius', $variations['selectRadius'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' table.variations th', 'padding-bottom', $variations['gap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' table.variations td', 'padding-bottom', $variations['gap'] ?? array() );

WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
