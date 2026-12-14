<?php
/**
 * Product Categories frontend styles.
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

$wrapper = '.wp-block-boostify-blocks-product-categories.' . $unique_id;
$terms   = $wrapper . ' .wcb-product-categories__terms';
$link    = $terms . ' a';

$alignment = array_filter(
	array_intersect_key( (array) ( $attr['alignment'] ?? array() ), array_flip( array( 'Desktop', 'Tablet', 'Mobile' ) ) ),
	static function ( $value ) {
		return in_array( $value, array( 'left', 'center', 'right' ), true );
	}
);
if ( $alignment ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrapper, 'text-align', $alignment );
}

$typography = $attr['typography'] ?? array();
if ( 'Default' === ( $typography['fontFamily'] ?? '' ) ) {
	unset( $typography['fontFamily'] );
}
WCB_Block_Helper::add_typography_css( $css, $terms . ', ' . $link, $typography );
WCB_Block_Helper::set_css_property( $css['desktop'], $terms, 'color', $attr['textColor'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $link, 'color', $attr['linkColor']['Normal']['color'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $link . ':is(:hover, :focus-visible)', 'color', $attr['linkColor']['Hover']['color'] ?? '' );

$dimensions = $attr['styles_dimensions']['dimension'] ?? array();
WCB_Block_Helper::add_dimension_css( $css, $wrapper, 'padding', $dimensions['padding'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $wrapper, 'margin', $dimensions['margin'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
