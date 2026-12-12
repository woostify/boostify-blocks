<?php
/**
 * Boostify Product Title frontend styles.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css      = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector = '.wp-block-boostify-blocks-product-title.product_title.' . $unique_id;
$heading  = $attr['styles_heading'] ?? array();
$typography = $heading['typography'] ?? array();
$color    = $heading['textColor'] ?? array();
$shadow   = $heading['textShadow'] ?? array();
$dim      = $attr['styles_dimensions']['dimension'] ?? array();
$bg       = $attr['styles_background']['background'] ?? array();

if ( 'Default' === ( $typography['fontFamily'] ?? '' ) ) {
	unset( $typography['fontFamily'] );
}
WCB_Block_Helper::add_typography_css( $css, $selector, $typography );
WCB_Block_Helper::add_color_gradient_css( $css, $selector . ' > .wcb-product-title__text', $color );
WCB_Block_Helper::add_text_shadow_css( $css, $selector . ' > .wcb-product-title__text', $shadow );
WCB_Block_Helper::add_responsive_css( $css, $selector, 'margin-bottom', $heading['marginBottom'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dim['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dim['padding'] ?? array() );

if ( 'gradient' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'background-image', $bg['gradient'] ?? '' );
} elseif ( 'color' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'background-color', $bg['color'] ?? '' );
}

return WCB_Block_Helper::generate_all_css( $css, '' );
