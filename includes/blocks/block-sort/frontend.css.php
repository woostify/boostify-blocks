<?php
/**
 * Sort block frontend styles.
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

$wrapper = '.wp-block-boostify-blocks-sort.' . $unique_id;
$inner   = $wrapper . ' .wcb-sort__inner';
$label   = $wrapper . ' .wcb-sort__label';
$form    = $wrapper . ' .woocommerce-ordering';
$select  = $wrapper . ' select.orderby';

$alignment = array_filter(
	array_intersect_key( (array) ( $attr['alignment'] ?? array() ), array_flip( array( 'Desktop', 'Tablet', 'Mobile' ) ) ),
	static function ( $value ) {
		return in_array( $value, array( 'left', 'center', 'right' ), true );
	}
);
if ( $alignment ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrapper, 'text-align', $alignment );

	$justify_map = array(
		'left'   => 'flex-start',
		'center' => 'center',
		'right'  => 'flex-end',
	);
	$justify     = array();
	foreach ( $alignment as $device_key => $align_val ) {
		$justify[ $device_key ] = $justify_map[ $align_val ];
	}
	WCB_Block_Helper::add_responsive_css( $css, $inner, 'justify-content', $justify );
}

$raw_width = is_array( $attr['selectWidth'] ?? null ) ? $attr['selectWidth'] : array();
$width     = array();
foreach ( array( 'Desktop', 'Tablet', 'Mobile' ) as $device_key ) {
	if ( array_key_exists( $device_key, $raw_width ) ) {
		$clean = $sanitize_length( $raw_width[ $device_key ] );
		if ( '' !== $clean && null !== $clean ) {
			$width[ $device_key ] = $clean;
		}
	}
}
if ( $width ) {
	WCB_Block_Helper::add_responsive_css( $css, $form, 'width', $width, 'px' );
	WCB_Block_Helper::set_css_property( $css['desktop'], $select, 'width', '100%' );
}

$sanitize_typography = static function ( $typo ) use ( $sanitize_length ) {
	$typo = is_array( $typo ) ? $typo : array();
	if ( 'Default' === ( $typo['fontFamily'] ?? '' ) ) {
		unset( $typo['fontFamily'] );
	}
	foreach ( array( 'fontSizes', 'letterSpacing' ) as $length_key ) {
		if ( is_array( $typo[ $length_key ] ?? null ) ) {
			foreach ( $typo[ $length_key ] as $device_key => $val ) {
				$typo[ $length_key ][ $device_key ] = $sanitize_length( $val );
			}
		}
	}
	return $typo;
};

WCB_Block_Helper::add_typography_css( $css, $select, $sanitize_typography( $attr['selectTypography'] ?? null ) );
WCB_Block_Helper::add_typography_css( $css, $label, $sanitize_typography( $attr['labelTypography'] ?? null ) );

WCB_Block_Helper::set_css_property( $css['desktop'], $select, 'color', $attr['selectTextColor'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $select, 'background-color', $attr['selectBackgroundColor'] ?? '' );
WCB_Block_Helper::set_css_property( $css['desktop'], $label, 'color', $attr['labelColor'] ?? '' );

if ( is_array( $attr['selectBorder'] ?? null ) ) {
	WCB_Block_Helper::add_border_css( $css, $select, $attr['selectBorder'], true );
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
