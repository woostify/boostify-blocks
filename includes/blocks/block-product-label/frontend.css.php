<?php
/**
 * Boostify Product Label frontend styles.
 * Mirrors src/block-product-label/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector   = '.wp-block-boostify-blocks-product-label.' . $unique_id;
$label      = $selector . ' .wcb-product-label__item';
$colors     = $attr['styles_colors'] ?? array();
$dimensions = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_responsive_css( $css, $selector . ' .wcb-product-label__list', 'gap', $attr['itemGap'] ?? array() );
WCB_Block_Helper::add_typography_css( $css, $label, $attr['styles_text']['typography'] ?? array() );
foreach ( array( 'sale' => 'is-sale', 'outOfStock' => 'is-out-of-stock', 'new' => 'is-new', 'featured' => 'is-featured', 'custom' => 'is-custom' ) as $label_type => $label_class ) {
	WCB_Block_Helper::add_responsive_css( $css, $label . '.' . $label_class, 'color', $colors[ $label_type ]['color'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $label . '.' . $label_class, 'background-color', $colors[ $label_type ]['background'] ?? '' );
}
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
