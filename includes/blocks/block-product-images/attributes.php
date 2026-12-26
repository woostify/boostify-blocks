<?php
if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/**
 * Default attributes for the Product Images block.
 * Mirrors the TypeScript defaults from src/block-product-images/attributes.ts
 * (and the *_DEMO constants of its panels).
 */

return array_merge(
	array(
		'uniqueId'        => array(
			'type'    => 'string',
			'default' => '',
		),

		// WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO
		'general_images'  => array(
			'type'    => 'object',
			'default' => array(
				'layout' => 'vertical',
			),
		),

		// WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO
		'style_image'     => array(
			'type'    => 'object',
			'default' => array(
				'borderRadius' => '',
			),
		),

		// WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO
		'style_thumbnail' => array(
			'type'    => 'object',
			'default' => array(
				'width'             => '',
				'borderRadius'      => '',
				'activeBorderColor' => '',
			),
		),

		// WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION_DEMO
		'style_dimension' => array(
			'type'    => 'object',
			'default' => array(
				'dimension' => WCB_Block_Helper::get_dimension_default(
					array(
						'padding' => array(
							'Desktop' => array(
								'top'    => '',
								'left'   => '',
								'right'  => '',
								'bottom' => '',
							),
						),
					)
				),
			),
		),
	),
	WCB_Block_Helper::get_advance_attributes()
);
