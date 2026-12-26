<?php
/**
 * Boostify Product Stock frontend styles.
 * Mirrors src/block-product-stock/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector   = '.wp-block-boostify-blocks-product-stock.' . $unique_id;
$status     = $selector . ' .wcb-product-stock__status';
$marker     = $attr['styles_marker'] ?? array();
$colors     = $attr['styles_colors'] ?? array();
$dimensions = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_typography_css( $css, $status, $attr['styles_text']['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $status, 'gap', $marker['gap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $status . '::before', 'font-size', $marker['size'] ?? array() );
foreach ( array( 'inStock' => 'is-in-stock', 'lowStock' => 'is-low-stock', 'backorder' => 'is-on-backorder', 'outOfStock' => 'is-out-of-stock' ) as $status_name => $status_class ) {
	WCB_Block_Helper::add_responsive_css( $css, $status . '.' . $status_class, 'color', $colors[ $status_name ]['color'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $status . '.' . $status_class . '::before', 'background-color', $colors[ $status_name ]['markerColor'] ?? '' );
}
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
