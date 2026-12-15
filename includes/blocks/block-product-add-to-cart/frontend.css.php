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
// body: wins over the theme's button styles.
$button      = 'body ' . $selector . ' .single_add_to_cart_button';
$rows        = array(
	$selector . ' form.cart:not(.variations_form):not(.grouped_form)',
	$selector . ' .woocommerce-variation-add-to-cart',
);
$quantity_el = $selector . ' .quantity';
$label       = $selector . ' table.variations th.label';
$select      = $selector . ' table.variations select';
$style       = is_array( $attr['styles_button'] ?? null ) ? $attr['styles_button'] : array();
$quantity    = is_array( $attr['styles_quantity'] ?? null ) ? $attr['styles_quantity'] : array();
$variations  = is_array( $attr['styles_variations'] ?? null ) ? $attr['styles_variations'] : array();
$dimensions  = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_typography_css( $css, $button, $style['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button, 'color', $style['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button, 'background-color', $style['backgroundColor'] ?? '' );
foreach ( array( $button . ':hover', $button . ':focus-visible' ) as $hover ) {
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'color', $style['colorHover'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'background-color', $style['backgroundColorHover'] ?? '' );
}
WCB_Block_Helper::add_responsive_css( $css, $button, 'border-radius', $style['radius'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $button, 'padding', $style['padding'] ?? array(), true );
foreach ( $rows as $row ) {
	WCB_Block_Helper::add_responsive_css( $css, $row, 'gap', $style['gap'] ?? array() );
}

WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'width', $quantity['width'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'height', $quantity['height'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'border-radius', $quantity['radius'] ?? array() );
// The input fills the quantity box the width and height size.
if ( ! empty( $quantity['width'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'width', '100%' );
}
if ( ! empty( $quantity['height'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'height', '100%' );
}
WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'color', $quantity['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $quantity_el . ' .qty', 'color', $quantity['color'] ?? '' );
if ( ! empty( $quantity['borderColor'] ) && is_string( $quantity['borderColor'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $quantity_el, 'border', '1px solid ' . $quantity['borderColor'] );
}

WCB_Block_Helper::add_typography_css( $css, $label, $variations['labelTypography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $label, 'color', $variations['labelColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $label . ' label', 'color', $variations['labelColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $select, 'border-color', $variations['selectBorderColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $select, 'border-radius', $variations['selectRadius'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' table.variations th', 'padding-bottom', $variations['gap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' table.variations td', 'padding-bottom', $variations['gap'] ?? array() );

WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
