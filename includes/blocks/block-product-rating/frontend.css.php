<?php
/**
 * Boostify Product Rating frontend styles.
 * Mirrors src/block-product-rating/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector    = '.wp-block-boostify-blocks-product-rating.' . $unique_id;
$rating      = $selector . ' div.woocommerce-product-rating';
$star_rating = $rating . ' div.star-rating';
$review_link = $rating . ' .woocommerce-review-link';
$stars       = $attr['styles_stars'] ?? array();
$text        = $attr['styles_text'] ?? array();
$dimensions  = $attr['styles_dimensions']['dimension'] ?? array();

WCB_Block_Helper::add_responsive_css( $css, $rating, 'gap', $attr['itemGap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $star_rating, 'font-size', $stars['size'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $star_rating . '::before', 'background-color', $stars['emptyColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $star_rating . ' > span::before', 'background-color', $stars['color'] ?? '' );
WCB_Block_Helper::add_typography_css( $css, $review_link, $text['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $review_link, 'color', $text['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $review_link . ':hover', 'color', $text['colorHover'] ?? '' );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
