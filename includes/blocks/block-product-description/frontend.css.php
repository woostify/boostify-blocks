<?php
/**
 * Boostify Product Description frontend styles.
 * Mirrors src/block-product-description/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector   = '.wp-block-boostify-blocks-product-description.' . $unique_id;
$content    = $selector . ' .wcb-product-description__content';
$link       = $content . ' a:not(.button):not(.wp-element-button)';
$text       = $attr['styles_text'] ?? array();
$links      = $attr['styles_link'] ?? array();
$dimensions = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_typography_css( $css, $content, $text['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $content, 'color', $text['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $link, 'color', $links['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $link . ':hover', 'color', $links['colorHover'] ?? '' );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
