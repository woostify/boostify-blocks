<?php
/**
 * Archive Description frontend styles.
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

$sanitize_length = static function ( $value ) {
	if ( is_int( $value ) || is_float( $value ) ) {
		return $value;
	}
	if ( ! is_string( $value ) ) {
		return '';
	}
	$trimmed = trim( $value );
	if ( '' === $trimmed || preg_match( '/^[a-z%]+$/i', $trimmed ) ) {
		return '';
	}
	return $trimmed;
};

$wrapper = '.wp-block-boostify-blocks-archive-description.' . $unique_id;
$content = $wrapper . ' .wcb-archive-description__content';
$text    = $content . ', ' . $content . ' p';
$link    = $content . ' a';

$alignment = array_filter(
	array_intersect_key( (array) ( $attr['alignment'] ?? array() ), array_flip( array( 'Desktop', 'Tablet', 'Mobile' ) ) ),
	static function ( $value ) {
		return in_array( $value, array( 'left', 'center', 'right' ), true );
	}
);
if ( $alignment ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrapper, 'text-align', $alignment );
}

$typography = is_array( $attr['typography'] ?? null ) ? $attr['typography'] : array();
if ( 'Default' === ( $typography['fontFamily'] ?? '' ) ) {
	unset( $typography['fontFamily'] );
}
foreach ( array( 'fontSizes', 'letterSpacing' ) as $length_key ) {
	if ( is_array( $typography[ $length_key ] ?? null ) ) {
		foreach ( $typography[ $length_key ] as $device_key => $val ) {
			$typography[ $length_key ][ $device_key ] = $sanitize_length( $val );
		}
	}
}
WCB_Block_Helper::add_typography_css( $css, $text, $typography );

WCB_Block_Helper::set_css_property( $css['desktop'], $content, 'color', $attr['textColor'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $link, 'color', $attr['linkColor']['Normal']['color'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $link . ':is(:hover, :focus-visible)', 'color', $attr['linkColor']['Hover']['color'] ?? '' );

$bg = $attr['styles_background']['background'] ?? array();
if ( 'gradient' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrapper, 'background-image', $bg['gradient'] ?? '' );
} elseif ( 'color' === ( $bg['bgType'] ?? '' ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrapper, 'background-color', $bg['color'] ?? '' );
}

$dimensions = is_array( $attr['styles_dimensions']['dimension'] ?? null ) ? $attr['styles_dimensions']['dimension'] : array();
foreach ( array( 'padding', 'margin' ) as $dim_key ) {
	$dim_group = is_array( $dimensions[ $dim_key ] ?? null ) ? $dimensions[ $dim_key ] : array();
	foreach ( $dim_group as $device_key => $sides ) {
		if ( ! is_array( $sides ) ) {
			continue;
		}
		foreach ( $sides as $side_key => $val ) {
			$dim_group[ $device_key ][ $side_key ] = $sanitize_length( $val );
		}
	}
	WCB_Block_Helper::add_dimension_css( $css, $wrapper, $dim_key, $dim_group );
}

$z_index                = array_map( 'intval', array_filter( (array) ( $attr['advance_zIndex'] ?? array() ), 'is_numeric' ) );
$attr['advance_zIndex'] = $z_index;
WCB_Block_Helper::add_advance_css( $css, $wrapper, $attr );

if ( $z_index ) {
	$css['desktop'][ $wrapper ]['position'] = 'relative';

	// The shared helper skips equal values, but its tablet query excludes mobile.
	$desktop = $z_index['Desktop'] ?? $z_index['desktop'] ?? null;
	$tablet  = $z_index['Tablet'] ?? $z_index['tablet'] ?? $desktop;
	$mobile  = $z_index['Mobile'] ?? $z_index['mobile'] ?? $tablet;
	if ( $tablet !== $desktop && $mobile === $tablet ) {
		$css['mobile'][ $wrapper ]['z-index'] = $mobile;
	}
}

return WCB_Block_Helper::generate_all_css( $css, '' );
