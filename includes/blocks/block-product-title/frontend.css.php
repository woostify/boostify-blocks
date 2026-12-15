<?php
/**
 * Boostify Product Title frontend styles.
 *
 * @package Boostify_Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array(
	'desktop' => array(),
	'tablet'  => array(),
	'mobile'  => array(),
);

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
$margin = (array) ( $dim['margin'] ?? array() );
$legacy_margin = $heading['marginBottom'] ?? array();
if ( is_array( $legacy_margin ) ) {
	foreach ( array( 'Desktop', 'Tablet', 'Mobile' ) as $device ) {
		$bottom = $legacy_margin[ $device ] ?? '';
		$device_key = array_key_exists( $device, $margin ) ? $device : strtolower( $device );
		$device_margin = (array) ( $margin[ $device_key ] ?? array() );
		if ( '' !== $bottom && '' === ( $device_margin['bottom'] ?? '' ) ) {
			$device_margin['bottom'] = $bottom;
			$margin[ $device_key ] = $device_margin;
		}
	}
} else {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'margin-bottom', $legacy_margin );
}
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $margin );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dim['padding'] ?? array() );

if ( 'gradient' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'background-image', $bg['gradient'] ?? '' );
} elseif ( 'color' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'background-color', $bg['color'] ?? '' );
}

$z_index = array_map( 'intval', array_filter( (array) ( $attr['advance_zIndex'] ?? array() ), 'is_numeric' ) );
$attr['advance_zIndex'] = $z_index;
WCB_Block_Helper::add_advance_css( $css, $selector, $attr );

if ( $z_index ) {
	$css['desktop'][ $selector ]['position'] = 'relative';

	// The shared helper skips equal values, but its tablet query excludes mobile.
	$desktop = $z_index['Desktop'] ?? $z_index['desktop'] ?? null;
	$tablet  = $z_index['Tablet'] ?? $z_index['tablet'] ?? $desktop;
	$mobile  = $z_index['Mobile'] ?? $z_index['mobile'] ?? $tablet;
	if ( $tablet !== $desktop && $mobile === $tablet ) {
		$css['mobile'][ $selector ]['z-index'] = $mobile;
	}
}

return WCB_Block_Helper::generate_all_css( $css, '' );
