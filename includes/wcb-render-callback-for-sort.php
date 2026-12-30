<?php
/**
 * Render the dynamic WooCommerce Sort (Catalog Ordering) block.
 *
 * Compatible with both standard WooCommerce catalog ordering (`woocommerce.js`)
 * and Woostify Pro's Smart Product Filter (`product-filter.js`):
 * - Uses `<form class="woocommerce-ordering" method="get">` + `<select name="orderby" class="orderby">`.
 * - Places optional `<label>` OUTSIDE `<form class="woocommerce-ordering">` so Smart Product Filter's
 *   `orderingForm.find(':not(.orderby)').remove()` never strips the label during AJAX updates.
 * - Filters options through `woocommerce_catalog_orderby` and `woocommerce_default_catalog_orderby`.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Resolve catalog ordering options and active value matching WooCommerce's `woocommerce_catalog_ordering()`.
 *
 * @param bool $use_label         Whether a visible label is rendered next to the select.
 * @param bool $is_editor_preview Whether rendering inside the editor preview REST endpoint.
 * @return array{options:array<string,string>,current:string}
 */
function boostify_blocks_sort_get_ordering_data( $use_label, $is_editor_preview ) {
	$default_orderby_opt = apply_filters(
		'woocommerce_default_catalog_orderby',
		get_option( 'woocommerce_default_catalog_orderby', 'menu_order' )
	);
	$show_default_orderby = 'menu_order' === $default_orderby_opt;

	if ( $use_label ) {
		$catalog_orderby_options = apply_filters(
			'woocommerce_catalog_orderby',
			array(
				'menu_order' => __( 'Default', 'woocommerce' ),
				'popularity' => __( 'Popularity', 'woocommerce' ),
				'rating'     => __( 'Average rating', 'woocommerce' ),
				'date'       => __( 'Latest', 'woocommerce' ),
				'price'      => __( 'Price: low to high', 'woocommerce' ),
				'price-desc' => __( 'Price: high to low', 'woocommerce' ),
			)
		);
	} else {
		$catalog_orderby_options = apply_filters(
			'woocommerce_catalog_orderby',
			array(
				'menu_order' => __( 'Default sorting', 'woocommerce' ),
				'popularity' => __( 'Sort by popularity', 'woocommerce' ),
				'rating'     => __( 'Sort by average rating', 'woocommerce' ),
				'date'       => __( 'Sort by latest', 'woocommerce' ),
				'price'      => __( 'Sort by price: low to high', 'woocommerce' ),
				'price-desc' => __( 'Sort by price: high to low', 'woocommerce' ),
			)
		);
	}

	if ( ! is_array( $catalog_orderby_options ) ) {
		$catalog_orderby_options = array();
	}

	$is_search       = ! $is_editor_preview && is_search();
	$default_orderby = $is_search ? 'relevance' : (string) $default_orderby_opt;
	// phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Mirrors WooCommerce woocommerce_catalog_ordering().
	$raw_orderby = ( ! $is_editor_preview && isset( $_GET['orderby'] ) && '' !== $_GET['orderby'] ) ? wp_unslash( $_GET['orderby'] ) : $default_orderby;
	$cleaned     = function_exists( 'wc_clean' ) ? wc_clean( $raw_orderby ) : ( is_array( $raw_orderby ) ? array_map( 'sanitize_text_field', $raw_orderby ) : sanitize_text_field( (string) $raw_orderby ) );

	if ( $is_search ) {
		$catalog_orderby_options = array_merge(
			array( 'relevance' => __( 'Relevance', 'woocommerce' ) ),
			$catalog_orderby_options
		);
		unset( $catalog_orderby_options['menu_order'] );
	}

	if ( ! $show_default_orderby ) {
		unset( $catalog_orderby_options['menu_order'] );
	}

	if ( function_exists( 'wc_review_ratings_enabled' ) && ! wc_review_ratings_enabled() ) {
		unset( $catalog_orderby_options['rating'] );
	}

	if ( is_array( $cleaned ) ) {
		$orderby = current( array_intersect( $cleaned, array_keys( $catalog_orderby_options ) ) );
		$orderby = false !== $orderby ? (string) $orderby : '';
	} else {
		$orderby = (string) $cleaned;
	}

	if ( ! array_key_exists( $orderby, $catalog_orderby_options ) ) {
		$orderby = array_key_exists( $default_orderby, $catalog_orderby_options )
			? $default_orderby
			: current( array_keys( $catalog_orderby_options ) );
	}

	return array(
		'options' => $catalog_orderby_options,
		'current' => is_string( $orderby ) ? $orderby : '',
	);
}

/**
 * Render the dynamic Sort block.
 *
 * @param array    $attributes Block attributes.
 * @param string   $content    Saved wrapper HTML.
 * @param WP_Block $block      Block instance.
 * @return string
 */
function boostify_blocks_render_sort( $attributes, $content, $block ) {
	$is_editor_preview = defined( 'REST_REQUEST' ) && REST_REQUEST && 'edit' === ( $_GET['context'] ?? '' ); // phpcs:ignore WordPress.Security.NonceVerification.Recommended -- Verified by WP_REST_Block_Renderer_Controller.

	$show_label = (bool) ( $attributes['showLabel'] ?? false );
	$label_raw  = is_string( $attributes['label'] ?? null ) ? trim( $attributes['label'] ) : '';
	$label_text = '' !== $label_raw ? $label_raw : __( 'Sort by', 'boostify-blocks' );

	$data    = boostify_blocks_sort_get_ordering_data( $show_label, $is_editor_preview );
	$options = $data['options'];
	$current = $data['current'];

	if ( empty( $options ) ) {
		return '';
	}

	// Store Builder templates can supply Google Fonts absent from the active archive query.
	if ( ! ( defined( 'REST_REQUEST' ) && REST_REQUEST ) && function_exists( 'boostify_blocks_enqueue_font_list' ) ) {
		boostify_blocks_enqueue_font_list( boostify_blocks_find_font_families( $attributes ) );
	}

	$select_id = 'wcb-sort-orderby-' . wp_unique_id();

	$options_html = '';
	foreach ( $options as $opt_value => $opt_label ) {
		$options_html .= sprintf(
			'<option value="%1$s"%2$s>%3$s</option>',
			esc_attr( (string) $opt_value ),
			selected( $current, (string) $opt_value, false ),
			esc_html( (string) $opt_label )
		);
	}

	$query_fields_html = '';
	if ( ! $is_editor_preview && function_exists( 'wc_query_string_form_fields' ) ) {
		$query_fields_html = (string) wc_query_string_form_fields(
			null,
			array( 'orderby', 'submit', 'paged', 'product-page' ),
			'',
			true
		);
	}

	$label_html = '';
	if ( $show_label ) {
		$label_html = sprintf(
			'<label class="wcb-sort__label" for="%1$s">%2$s</label>',
			esc_attr( $select_id ),
			esc_html( $label_text )
		);
	}

	$select_attr = $show_label
		? sprintf( 'id="%s"', esc_attr( $select_id ) )
		: sprintf( 'aria-label="%s"', esc_attr__( 'Shop order', 'woocommerce' ) );

	$form_html = sprintf(
		'<form class="woocommerce-ordering" method="get"><select name="orderby" class="orderby" %1$s>%2$s</select><input type="hidden" name="paged" value="1" />%3$s</form>',
		$select_attr,
		$options_html,
		$query_fields_html
	);

	$inner_html = '<div class="wcb-sort__inner">' . $label_html . $form_html . '</div>';

	if ( $is_editor_preview ) {
		return $inner_html;
	}

	return boostify_blocks_render_product_wrapper( 'div', 'wcb-sort__wrap', $attributes, $content, $inner_html );
}
