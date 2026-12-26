<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Default attributes for the Nav Menu block.
 * Mirrors the TypeScript defaults from src/block-nav-menu/attributes.ts
 * (and the *_DEMO constants of its panels).
 */

$typographyDefault = WCB_Block_Helper::get_typography_default();
$emptyDimension    = array(
	'Desktop' => array(
		'top'    => '',
		'left'   => '',
		'right'  => '',
		'bottom' => '',
	),
);

return array_merge(
	array(
		'uniqueId'        => array(
			'type'    => 'string',
			'default' => '',
		),

		// WCB_NAV_MENU_PANEL_GENERAL_DEMO
		'general_menu'    => array(
			'type'    => 'object',
			'default' => array(
				'menuId'          => 0,
				'layout'          => 'horizontal',
				'submenuOpenOn'   => 'hover',
				'overlay'         => 'tablet',
				'showSubmenuIcon' => true,
				'showTitle'       => true,
				'title'           => '',
				'drawerTitle'     => '',
				'itemAlignment'   => array( 'Desktop' => 'left' ),
			),
		),

		// WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO
		'style_item'      => array(
			'type'    => 'object',
			'default' => array(
				'typography'     => $typographyDefault,
				'color'          => '',
				'colorHover'     => '',
				'colorActive'    => '',
				'colorHighlight' => '',
				'gap'            => array( 'Desktop' => '' ),
				'padding'        => $emptyDimension,
			),
		),

		// WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO
		'style_submenu'   => array(
			'type'    => 'object',
			'default' => array(
				'typography'           => $typographyDefault,
				'color'                => '',
				'colorHover'           => '',
				'backgroundColor'      => '',
				'backgroundColorHover' => '',
				'width'                => array( 'Desktop' => '' ),
				'border'               => WCB_Block_Helper::get_border_default(),
			),
		),

		// WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO
		'style_offCanvas' => array(
			'type'    => 'object',
			'default' => array(
				'toggleColor'     => '',
				'toggleSize'      => '',
				'width'           => '',
				'backgroundColor' => '',
				'textColor'       => '',
				'overlayColor'    => '',
			),
		),

		// WCB_NAV_MENU_PANEL_STYLE_DIMENSION_DEMO
		'style_dimension' => array(
			'type'    => 'object',
			'default' => array(
				'dimension' => WCB_Block_Helper::get_dimension_default(
					array( 'padding' => $emptyDimension )
				),
			),
		),
	),
	WCB_Block_Helper::get_advance_attributes()
);
