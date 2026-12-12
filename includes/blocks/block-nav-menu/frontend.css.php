<?php
/**
 * Frontend CSS for the Nav Menu block.
 *
 * Mirrors src/block-nav-menu/GlobalCss.tsx so every style rendered by the
 * emotion <Global> component is also present in the generated per-post CSS
 * files (asset generation). Colors/sizes are CSS custom properties consumed
 * by src/block-nav-menu/style.scss.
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

$wrap_sel     = '.' . $unique_id . '[data-uniqueid="' . $unique_id . '"]';
$link_sel     = $wrap_sel . ' .wcb-nav-menu__list > .wcb-nav-menu__item > .wcb-nav-menu__row > .wcb-nav-menu__link';
$sub_link_sel = $wrap_sel . ' .wcb-nav-menu__submenu .wcb-nav-menu__link';
$submenu_sel  = $wrap_sel . ' .wcb-nav-menu__submenu';

$item      = $attr['style_item'] ?? array();
$submenu   = $attr['style_submenu'] ?? array();
$offcanvas = $attr['style_offCanvas'] ?? array();
$general   = $attr['general_menu'] ?? array();

// =====================================================================
// 1. CSS custom properties (simple values)
// =====================================================================
$vars = array(
	'--wcb-nav-color'           => $item['color'] ?? '',
	'--wcb-nav-color-hover'     => $item['colorHover'] ?? '',
	'--wcb-nav-color-active'    => $item['colorActive'] ?? '',
	'--wcb-nav-color-highlight' => $item['colorHighlight'] ?? '',
	'--wcb-nav-sub-color'       => $submenu['color'] ?? '',
	'--wcb-nav-sub-color-hover' => $submenu['colorHover'] ?? '',
	'--wcb-nav-sub-bg'          => $submenu['backgroundColor'] ?? '',
	'--wcb-nav-sub-bg-hover'    => $submenu['backgroundColorHover'] ?? '',
	'--wcb-nav-toggle-color'    => $offcanvas['toggleColor'] ?? '',
	'--wcb-nav-toggle-size'     => $offcanvas['toggleSize'] ?? '',
	'--wcb-nav-drawer-width'    => $offcanvas['width'] ?? '',
	'--wcb-nav-drawer-bg'       => $offcanvas['backgroundColor'] ?? '',
	'--wcb-nav-drawer-color'    => $offcanvas['textColor'] ?? '',
	'--wcb-nav-overlay'         => $offcanvas['overlayColor'] ?? '',
);
foreach ( $vars as $property => $value ) {
	if ( is_string( $value ) && '' !== $value ) {
		WCB_Block_Helper::add_responsive_css( $css, $wrap_sel, $property, $value );
	}
}

// =====================================================================
// 2. Responsive custom properties
// =====================================================================
if ( ! empty( $item['gap'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrap_sel, '--wcb-nav-gap', $item['gap'] );
}
if ( ! empty( $submenu['width'] ) ) {
	WCB_Block_Helper::add_responsive_css( $css, $wrap_sel, '--wcb-nav-sub-width', $submenu['width'] );
}
if ( ! empty( $general['itemAlignment'] ) && is_string( $general['itemAlignment'] ) ) {
	// Older saves may hold a plain string; treat it as the Desktop value.
	$general['itemAlignment'] = array( 'Desktop' => $general['itemAlignment'] );
}
if ( ! empty( $general['itemAlignment'] ) && is_array( $general['itemAlignment'] ) ) {
	$justify_map = array(
		'left'    => 'flex-start',
		'center'  => 'center',
		'right'   => 'flex-end',
		'justify' => 'space-between',
	);
	$justify     = array();
	foreach ( $general['itemAlignment'] as $device => $align ) {
		if ( is_string( $align ) && isset( $justify_map[ $align ] ) ) {
			$justify[ $device ] = $justify_map[ $align ];
		}
	}
	if ( ! empty( $justify ) ) {
		WCB_Block_Helper::add_responsive_css( $css, $wrap_sel, '--wcb-nav-justify', $justify );
	}
}

// =====================================================================
// 3. Typography, padding, border
// =====================================================================
if ( ! empty( $item['typography'] ) ) {
	WCB_Block_Helper::add_typography_css( $css, $link_sel, $item['typography'] );
}
if ( ! empty( $item['padding'] ) ) {
	WCB_Block_Helper::add_dimension_css( $css, $link_sel, 'padding', $item['padding'] );
}
if ( ! empty( $submenu['typography'] ) ) {
	WCB_Block_Helper::add_typography_css( $css, $sub_link_sel, $submenu['typography'] );
}
if ( ! empty( $submenu['border'] ) ) {
	WCB_Block_Helper::add_border_css( $css, $submenu_sel, $submenu['border'], true, true, false );
}

// =====================================================================
// 4. Dimensions (wrap)
// =====================================================================
if ( ! empty( $attr['style_dimension']['dimension'] ) ) {
	$dim = $attr['style_dimension']['dimension'];
	if ( ! empty( $dim['margin'] ) ) {
		WCB_Block_Helper::add_dimension_css( $css, $wrap_sel, 'margin', $dim['margin'] );
	}
	if ( ! empty( $dim['padding'] ) ) {
		WCB_Block_Helper::add_dimension_css( $css, $wrap_sel, 'padding', $dim['padding'] );
	}
}

// =====================================================================
// 5. ADVANCE (responsive condition + z-index + motion effect)
// =====================================================================
WCB_Block_Helper::add_advance_css( $css, $wrap_sel, $attr );

return WCB_Block_Helper::generate_all_css( $css, '' );
