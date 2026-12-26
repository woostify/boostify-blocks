<?php
/**
 * Render the labels (sale, out of stock, new, featured, custom) of the current WooCommerce product.
 *
 * Woostify and Woostify Pro print their labels on top of the product image, with
 * absolute positions. This block prints its own markup in the page flow, and
 * takes its default texts and colors from them.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Default texts and colors, from Woostify Pro's Product Label module or the theme options. */
function boostify_blocks_get_product_label_defaults() {
	$theme    = function_exists( 'woostify_options' ) ? (array) woostify_options( false ) : array();
	$pro      = class_exists( 'Woostify_Product_Label' ) ? Woostify_Product_Label::get_instance()->get_options() : array();
	$defaults = array(
		'sale'       => array(
			'text'  => $theme['shop_page_sale_text'] ?? '',
			'bg'    => $pro['label_bg'] ?? $theme['shop_page_sale_bg_color'] ?? '',
			'color' => $pro['text_color'] ?? $theme['shop_page_sale_color'] ?? '',
		),
		'outOfStock' => array(
			'text'  => $theme['shop_page_out_of_stock_text'] ?? '',
			'bg'    => $pro['out_of_stock_label_bg'] ?? $theme['shop_page_out_of_stock_bg_color'] ?? '#818486',
			'color' => $pro['out_of_stock_text_color'] ?? $theme['shop_page_out_of_stock_color'] ?? '',
		),
		'new'        => array(
			'text'  => __( 'New', 'boostify-blocks' ),
			'bg'    => $pro['new_label_bg'] ?? '',
			'color' => $pro['new_text_color'] ?? '',
		),
		'featured'   => array(
			'text'  => __( 'Hot', 'boostify-blocks' ),
			'bg'    => $pro['hot_label_bg'] ?? '',
			'color' => $pro['hot_text_color'] ?? '',
		),
		'custom'     => array(
			'text'  => '',
			'bg'    => $pro['attribute_label_bg'] ?? '',
			'color' => $pro['attribute_text_color'] ?? '',
		),
	);

	if ( '' === trim( (string) $defaults['sale']['text'] ) ) {
		$defaults['sale']['text'] = __( 'Sale!', 'boostify-blocks' );
	}
	if ( '' === trim( (string) $defaults['outOfStock']['text'] ) ) {
		$defaults['outOfStock']['text'] = __( 'Out of stock', 'boostify-blocks' );
	}

	return $defaults;
}

/** Highest discount of a product in percent, or 0 when it cannot be calculated. */
function boostify_blocks_get_product_discount_percent( $product ) {
	if ( $product->is_type( 'variable' ) ) {
		$prices  = $product->get_variation_prices();
		$regular = $prices['regular_price'] ?? array();
		$sale    = $prices['sale_price'] ?? array();
	} else {
		$regular = array( $product->get_regular_price() );
		$sale    = array( $product->get_sale_price() );
	}

	$percent = 0;
	foreach ( $regular as $key => $regular_price ) {
		$sale_price = $sale[ $key ] ?? '';
		if ( is_numeric( $regular_price ) && is_numeric( $sale_price ) && $regular_price > 0 && $sale_price < $regular_price ) {
			$percent = max( $percent, round( ( $regular_price - $sale_price ) / $regular_price * 100 ) );
		}
	}

	return (int) $percent;
}

/** Render callback of boostify-blocks/product-label. */
function boostify_blocks_render_product_label( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$defaults = boostify_blocks_get_product_label_defaults();
	$get_text = static function ( $key, $type ) use ( $attributes, $defaults ) {
		$text = trim( (string) ( $attributes[ $key ] ?? '' ) );
		return '' !== $text ? $text : $defaults[ $type ]['text'];
	};
	$labels   = array();
	$in_stock = $product->is_in_stock();

	if ( ( $attributes['showSale'] ?? true ) && $in_stock && $product->is_on_sale() ) {
		$percent  = 'text' === ( $attributes['saleFormat'] ?? '' ) ? 0 : boostify_blocks_get_product_discount_percent( $product );
		$labels[] = array( 'sale', $percent > 0 ? '-' . $percent . '%' : $get_text( 'saleText', 'sale' ) );
	}
	if ( ( $attributes['showOutOfStock'] ?? true ) && ! $in_stock ) {
		$labels[] = array( 'outOfStock', $get_text( 'outOfStockText', 'outOfStock' ) );
	}
	if ( $attributes['showNew'] ?? true ) {
		$created = $product->get_date_created();
		$days    = max( 1, absint( $attributes['newDays'] ?? 7 ) );
		if ( $created && $created->getTimestamp() > time() - $days * DAY_IN_SECONDS ) {
			$labels[] = array( 'new', $get_text( 'newText', 'new' ) );
		}
	}
	if ( ( $attributes['showFeatured'] ?? true ) && $product->is_featured() ) {
		$labels[] = array( 'featured', $get_text( 'featuredText', 'featured' ) );
	}
	if ( $attributes['showCustom'] ?? true ) {
		foreach ( $product->get_attributes() as $attribute ) {
			$taxonomy = $attribute instanceof WC_Product_Attribute && $attribute->get_id() ? wc_get_attribute( $attribute->get_id() ) : null;
			if ( ! $taxonomy || 'custom' !== $taxonomy->type ) {
				continue;
			}
			foreach ( wc_get_product_terms( $product->get_id(), $attribute->get_name(), array( 'fields' => 'names' ) ) as $name ) {
				$labels[] = array( 'custom', $name );
			}
		}
	}

	if ( ! $labels ) {
		return '';
	}

	$label_classes = array(
		'sale'       => 'is-sale',
		'outOfStock' => 'is-out-of-stock',
		'new'        => 'is-new',
		'featured'   => 'is-featured',
		'custom'     => 'is-custom',
	);
	$items         = '';
	foreach ( $labels as list( $type, $text ) ) {
		$style = '';
		foreach ( array( '--wcb-label-bg' => 'bg', '--wcb-label-color' => 'color' ) as $property => $key ) {
			$color = $defaults[ $type ][ $key ];
			if ( is_string( $color ) && preg_match( '/^(#[0-9a-f]{3,8}|rgba?\([0-9.,%\s]+\))$/Di', $color ) ) {
				$style .= $property . ':' . $color . ';';
			}
		}
		$items .= sprintf(
			'<span class="wcb-product-label__item %1$s"%2$s>%3$s</span>',
			esc_attr( $label_classes[ $type ] ),
			$style ? ' style="' . esc_attr( $style ) . '"' : '',
			esc_html( $text )
		);
	}

	$layout    = 'stacked' === ( $attributes['layout'] ?? '' ) ? 'stacked' : 'inline';
	$shape     = $attributes['shape'] ?? '';
	$shape     = in_array( $shape, array( 'circle', 'square', 'pill', 'leaf', 'parallelogram', 'teardrop', 'ribbon', 'tag-left' ), true ) ? $shape : 'rounded';
	$classes   = array( 'wcb-product-label-layout-' . $layout, 'wcb-product-label-shape-' . $shape );
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-label-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s><div class="wcb-product-label__list">%2$s</div></div>', get_block_wrapper_attributes( $wrapper ), $items );
}
