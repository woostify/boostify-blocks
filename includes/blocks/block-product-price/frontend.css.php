<?php
/**
 * Boostify Product Price frontend styles.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector = '.wp-block-boostify-blocks-product-price.' . $unique_id;
$price = $selector . ' .wcb-product-price__amount';
foreach ( array( 'styles_price' => ' .woocommerce-Price-amount', 'styles_original_price' => ' del .woocommerce-Price-amount' ) as $key => $suffix ) {
	$style = $attr[ $key ] ?? array();
	WCB_Block_Helper::add_typography_css( $css, $price . $suffix, $style['typography'] ?? array() );
	WCB_Block_Helper::add_color_gradient_css( $css, $price . $suffix, $style['textColor'] ?? array() );
}

$dimensions = $attr['styles_dimensions']['dimension'] ?? array();
WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $price . ' del', 'margin-inline-end', $attr['saleGap'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
