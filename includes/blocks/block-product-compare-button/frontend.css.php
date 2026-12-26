<?php
/**
 * Boostify Compare Button frontend styles.
 * Mirrors src/block-product-compare-button/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector     = '.wp-block-boostify-blocks-product-compare-button.' . $unique_id;
$button_class = '.wcb-compare-button__button.woostify-compare-button-single';
// body and both classes: wins over style.scss and Woostify's compare styles.
$button     = 'body ' . $selector . ' ' . $button_class;
$style      = is_array( $attr['styles_button'] ?? null ) ? $attr['styles_button'] : array();
$dimensions = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_typography_css( $css, $button, $style['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button, 'color', $style['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button, 'background-color', $style['backgroundColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button, 'border-color', $style['borderColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button . '.active', 'color', $style['colorActive'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button . '.active', 'background-color', $style['backgroundColorActive'] ?? '' );
// After the added state: hovering an added button still reacts.
foreach ( array( $button . ':hover', $button . ':focus-visible' ) as $hover ) {
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'color', $style['colorHover'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'background-color', $style['backgroundColorHover'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $hover, 'border-color', $style['borderColorHover'] ?? '' );
}
WCB_Block_Helper::add_responsive_css( $css, $button, 'border-width', $style['borderWidth'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button, 'border-radius', $style['radius'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button, 'gap', $style['gap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' .wcb-compare-button__icon svg', 'width', $style['iconSize'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' .wcb-compare-button__icon svg', 'height', $style['iconSize'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $button, 'padding', $style['padding'] ?? array(), true );

WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
