<?php
/**
 * Frontend CSS for the Product Images block.
 *
 * Mirrors src/block-product-images/GlobalCss.tsx so the generated per-post CSS
 * files contain the same rules. Sizes/colors are CSS custom properties consumed
 * by src/block-product-images/style.scss.
 *
 * @package Boostify_Blocks
 */

/**
 * @var mixed[] $attr Block attributes.
 * @var string $unique_id Block unique ID.
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

$css = array(
	'desktop' => array(),
	'tablet'  => array(),
	'mobile'  => array(),
);

$wrap_sel = '.' . $unique_id . '[data-uniqueid="' . $unique_id . '"]';

$image     = $attr['style_image'] ?? array();
$thumbnail = $attr['style_thumbnail'] ?? array();

// 1. CSS custom properties.
$vars = array(
	'--wcb-pi-radius'             => $image['borderRadius'] ?? '',
	'--wcb-pi-thumb-width'        => $thumbnail['width'] ?? '',
	'--wcb-pi-thumb-radius'       => $thumbnail['borderRadius'] ?? '',
	'--wcb-pi-thumb-active-color' => $thumbnail['activeBorderColor'] ?? '',
);
foreach ( $vars as $property => $value ) {
	if ( is_string( $value ) && '' !== $value ) {
		WCB_Block_Helper::add_responsive_css( $css, $wrap_sel, $property, $value );
	}
}

// 2. Dimensions (wrap).
if ( ! empty( $attr['style_dimension']['dimension'] ) ) {
	$dim = $attr['style_dimension']['dimension'];
	if ( ! empty( $dim['margin'] ) ) {
		WCB_Block_Helper::add_dimension_css( $css, $wrap_sel, 'margin', $dim['margin'] );
	}
	if ( ! empty( $dim['padding'] ) ) {
		WCB_Block_Helper::add_dimension_css( $css, $wrap_sel, 'padding', $dim['padding'] );
	}
}

// 3. ADVANCE (responsive condition + z-index + motion effect).
WCB_Block_Helper::add_advance_css( $css, $wrap_sel, $attr );

return WCB_Block_Helper::generate_all_css( $css, '' );
