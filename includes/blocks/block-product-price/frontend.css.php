<?php
/**
 * Boostify Product Price frontend styles.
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

$selector = '.wp-block-boostify-blocks-product-price.' . $unique_id;
$price    = $selector . ' .wcb-product-price__amount';
// WooCommerce renders a range as amount, aria-hidden separator, amount.
$targets  = array(
	'styles_price'          => ' :is(.amount, .amount + span[aria-hidden=true]):not(del *)',
	'styles_original_price' => ' del .woocommerce-Price-amount',
);
foreach ( $targets as $key => $suffix ) {
	$style = $attr[ $key ] ?? array();
	$typography = $style['typography'] ?? array();
	if ( 'Default' === ( $typography['fontFamily'] ?? '' ) ) {
		unset( $typography['fontFamily'] );
	}
	WCB_Block_Helper::add_typography_css( $css, $price . $suffix, $typography );
	WCB_Block_Helper::add_color_gradient_css( $css, $price . $suffix, $style['textColor'] ?? array() );
}

$alignment = array_intersect_key( (array) ( $attr['alignment'] ?? array() ), array_flip( array( 'Desktop', 'Tablet', 'Mobile' ) ) );
$alignment = array_filter( $alignment, static function ( $value ) {
	return in_array( $value, array( 'left', 'center', 'right' ), true );
} );
if ( $alignment ) {
	WCB_Block_Helper::add_responsive_css( $css, $selector, 'text-align', $alignment );
}

$dimensions = $attr['styles_dimensions']['dimension'] ?? array();
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );
$sale_gap = $attr['saleGap'] ?? array();
if ( array() !== $sale_gap ) {
	WCB_Block_Helper::add_responsive_css( $css, $price . ' del', 'margin-inline-end', $sale_gap, 'px' );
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
