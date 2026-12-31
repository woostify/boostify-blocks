<?php
/**
 * Boostify Sticky Add to Cart frontend styles.
 * Mirrors src/block-product-sticky-add-to-cart/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector = '.wp-block-boostify-blocks-product-sticky-add-to-cart.' . $unique_id;
$bar_el   = $selector . ' .wcb-sticky-atc__bar';
$inner    = $selector . ' .wcb-sticky-atc__inner';
$image_el = $selector . ' .wcb-sticky-atc__image';
$title_el = $selector . ' .wcb-sticky-atc__title';
$price_el = $selector . ' .wcb-sticky-atc__price';
// body: theme button rules such as `.woocommerce .button.alt` must not win.
$button_el = 'body ' . $selector . ' .wcb-sticky-atc__button';

$bar    = is_array( $attr['styles_bar'] ?? null ) ? $attr['styles_bar'] : array();
$image  = is_array( $attr['styles_image'] ?? null ) ? $attr['styles_image'] : array();
$title  = is_array( $attr['styles_title'] ?? null ) ? $attr['styles_title'] : array();
$price  = is_array( $attr['styles_price'] ?? null ) ? $attr['styles_price'] : array();
$button = is_array( $attr['styles_button'] ?? null ) ? $attr['styles_button'] : array();

$z_index = $bar['zIndex'] ?? '';
if ( is_numeric( $z_index ) ) {
	// An integer, set directly: generate_css() drops the string '0'.
	$css['desktop'][ $selector ]['z-index'] = (int) $z_index;
}
WCB_Block_Helper::add_responsive_css( $css, $bar_el, 'background-color', $bar['backgroundColor'] ?? '' );
WCB_Block_Helper::add_dimension_css( $css, 'body ' . $bar_el, 'padding', $bar['padding'] ?? array(), true );
WCB_Block_Helper::add_responsive_css( $css, $inner, 'max-width', $bar['maxWidth'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $inner, 'gap', $bar['gap'] ?? array() );

WCB_Block_Helper::add_responsive_css( $css, $image_el, 'width', $image['size'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $image_el, 'border-radius', $image['radius'] ?? array() );

WCB_Block_Helper::add_typography_css( $css, $title_el, $title['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $title_el, 'color', $title['color'] ?? '' );

WCB_Block_Helper::add_typography_css( $css, $price_el, $price['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $price_el, 'color', $price['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $price_el . ' ins', 'color', $price['color'] ?? '' );

WCB_Block_Helper::add_typography_css( $css, $button_el, $button['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $button_el, 'color', $button['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el, 'background-color', $button['backgroundColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el . ':hover', 'color', $button['colorHover'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el . ':focus-visible', 'color', $button['colorHover'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el . ':hover', 'background-color', $button['backgroundColorHover'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el . ':focus-visible', 'background-color', $button['backgroundColorHover'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $button_el, 'border-radius', $button['radius'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $button_el, 'padding', $button['padding'] ?? array(), true );

return WCB_Block_Helper::generate_all_css( $css, '' );
