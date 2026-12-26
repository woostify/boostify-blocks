<?php
/**
 * Boostify Product Tabs frontend styles.
 * Mirrors src/block-product-tabs/GlobalCss.tsx.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

if ( ! is_string( $unique_id ) || ! preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
	return array();
}

$css = array();
WCB_Block_Helper::init_css_accumulator( $css );
$selector        = '.wp-block-boostify-blocks-product-tabs.' . $unique_id;
$tab             = $selector . ' .wcb-product-tabs__tab';
$accordion_title = $selector . ' .wcb-product-tabs__accordion-title';
$panel           = $selector . ' .wcb-product-tabs__panel';
$nav             = is_array( $attr['styles_nav'] ?? null ) ? $attr['styles_nav'] : array();
$content         = is_array( $attr['styles_panel'] ?? null ) ? $attr['styles_panel'] : array();
$dimensions      = $attr['styles_dimensions']['dimension'] ?? array();

// Tab titles and accordion titles share the same styles.
foreach ( array( $tab, $accordion_title ) as $title ) {
	WCB_Block_Helper::add_typography_css( $css, $title, $nav['typography'] ?? array() );
	WCB_Block_Helper::add_responsive_css( $css, $title, 'color', $nav['color'] ?? '' );
	// Inactive tabs are faded by default; a chosen color is shown as is.
	if ( ! empty( $nav['color'] ) ) {
		WCB_Block_Helper::add_responsive_css( $css, $title, 'opacity', '1' );
	}
	WCB_Block_Helper::add_responsive_css( $css, $title, 'background-color', $nav['backgroundColor'] ?? '' );
	WCB_Block_Helper::add_dimension_css( $css, 'body ' . $title, 'padding', $nav['padding'] ?? array(), true );
}
WCB_Block_Helper::add_responsive_css( $css, $tab . ':not(.is-active):hover', 'color', $nav['colorHover'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $accordion_title . '[aria-expanded="false"]:hover', 'color', $nav['colorHover'] ?? '' );
foreach ( array( $tab . '.is-active', $accordion_title . '[aria-expanded="true"]' ) as $active ) {
	WCB_Block_Helper::add_responsive_css( $css, $active, 'color', $nav['colorActive'] ?? '' );
	WCB_Block_Helper::add_responsive_css( $css, $active, 'background-color', $nav['backgroundColorActive'] ?? '' );
}
// body: wins over the layout's own border colors.
WCB_Block_Helper::add_responsive_css( $css, 'body ' . $tab . '.is-active', 'border-color', $nav['indicatorColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $selector . ' .wcb-product-tabs__nav', 'gap', $nav['gap'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . '.wcb-product-tabs--horizontal .wcb-product-tabs__nav', 'margin-bottom', $nav['spacing'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . '.wcb-product-tabs--vertical', 'column-gap', $nav['spacing'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $selector . '.wcb-product-tabs--vertical .wcb-product-tabs__nav', 'width', $nav['width'] ?? array() );

WCB_Block_Helper::add_typography_css( $css, $panel, $content['typography'] ?? array() );
WCB_Block_Helper::add_responsive_css( $css, $panel, 'color', $content['color'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, $panel, 'background-color', $content['backgroundColor'] ?? '' );
WCB_Block_Helper::add_dimension_css( $css, 'body ' . $panel, 'padding', $content['padding'] ?? array(), true );
WCB_Block_Helper::add_responsive_css( $css, 'body ' . $selector . ' .wcb-product-tabs__nav', 'border-color', $content['borderColor'] ?? '' );
WCB_Block_Helper::add_responsive_css( $css, 'body ' . $selector . ' .wcb-product-tabs__item', 'border-color', $content['borderColor'] ?? '' );

WCB_Block_Helper::add_dimension_css( $css, $selector, 'margin', $dimensions['margin'] ?? array() );
WCB_Block_Helper::add_dimension_css( $css, $selector, 'padding', $dimensions['padding'] ?? array() );

return WCB_Block_Helper::generate_all_css( $css, '' );
