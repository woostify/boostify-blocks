<?php
/**
 * Render the meta (SKU, categories, tags, brands) of the current WooCommerce product.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/**
 * Print WooCommerce's own meta template, so theme overrides, the product_meta
 * hooks and the variation script (which updates ".product_meta .sku") keep working.
 */
function boostify_blocks_render_product_meta( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$meta_product = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $meta_product ) {
		return '';
	}

	$hidden_taxonomies = array();
	foreach ( array( 'showCategories' => 'product_cat', 'showTags' => 'product_tag', 'showBrands' => 'product_brand' ) as $key => $taxonomy ) {
		if ( ! ( $attributes[ $key ] ?? true ) ) {
			$hidden_taxonomies[] = $taxonomy;
		}
	}
	$show_sku = (bool) ( $attributes['showSku'] ?? true );

	$filter_sku = static function ( $enabled ) use ( $show_sku ) {
		return $show_sku && $enabled;
	};
	// The template prints nothing for a taxonomy without terms.
	$filter_terms = static function ( $terms, $post_id, $taxonomy ) use ( $hidden_taxonomies ) {
		return in_array( $taxonomy, $hidden_taxonomies, true ) ? false : $terms;
	};
	// WooCommerce prints brands on single product requests only; cover the editor preview.
	$print_brands = static function () use ( $product_post ) {
		if ( is_singular( 'product' ) || ! function_exists( 'wc_get_brands' ) || ! taxonomy_exists( 'product_brand' ) ) {
			return;
		}
		$terms  = get_the_terms( $product_post->ID, 'product_brand' );
		$labels = get_taxonomy( 'product_brand' )->labels;
		$label  = is_array( $terms ) && count( $terms ) > 1 ? $labels->name : $labels->singular_name;
		echo wp_kses_post( (string) wc_get_brands( $product_post->ID, ', ', '<span class="posted_in">' . esc_html( $label ) . ': ', '</span>' ) );
	};

	$previous_post    = $GLOBALS['post'] ?? null;
	$previous_product = $GLOBALS['product'] ?? null;
	add_filter( 'wc_product_sku_enabled', $filter_sku, 999 );
	add_filter( 'get_the_terms', $filter_terms, 999, 3 );
	add_action( 'woocommerce_product_meta_end', $print_brands );
	ob_start();
	try {
		$GLOBALS['post']    = $product_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored below.
		$GLOBALS['product'] = $meta_product;
		wc_get_template( 'single-product/meta.php' );
	} finally {
		$meta               = ob_get_clean();
		$GLOBALS['post']    = $previous_post; // phpcs:ignore WordPress.WP.GlobalVariablesOverride.Prohibited -- Restores the original post.
		$GLOBALS['product'] = $previous_product;
		remove_filter( 'wc_product_sku_enabled', $filter_sku, 999 );
		remove_filter( 'get_the_terms', $filter_terms, 999 );
		remove_action( 'woocommerce_product_meta_end', $print_brands );
	}

	if ( '' === trim( wp_strip_all_tags( $meta ) ) ) {
		return '';
	}

	$layout    = 'inline' === ( $attributes['layout'] ?? '' ) ? 'inline' : 'stacked';
	$classes   = array( 'wcb-product-meta-layout-' . $layout );
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
		$alignment = $attributes['alignment'][ $device ] ?? '';
		if ( in_array( $alignment, array( 'left', 'center', 'right' ), true ) ) {
			$classes[] = "wcb-product-meta-{$suffix}-{$alignment}";
		}
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes( $wrapper ), $meta );
}
