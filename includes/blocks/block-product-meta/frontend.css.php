<?php
/**
 * Boostify Product Meta frontend styles.
 * Mirrors src/block-product-meta/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector   = '.wp-block-boostify-blocks-product-meta.' . $unique_id;
$meta       = $selector . ' .product_meta';
$text       = $attr['styles_text'] ?? array();
$links      = $attr['styles_link'] ?? array();
$dimensions = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_responsive_css( $css, $meta, 'gap', $attr['itemGap'] ?? array() );
WCB_Block_Helper::add_typography_css( $css, $meta, $text['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $meta, 'color', $text['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $meta . ' a', 'color', $links['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $meta . ' a:hover', 'color', $links['colorHover'] ?? '' );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
