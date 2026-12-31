<?php
/**
 * Render the add to cart form of the current WooCommerce product.
 *
 * The form is WooCommerce's own (`form.cart`, from the templates of the product
 * type), so everything built on it keeps working: the variation script, the
 * theme's ajax add to cart and quantity buttons, fields plugins add to the form
 * (product add-ons, Woostify Pro's Buy Now, pre-order, countdown...), and the
 * Sticky Add to Cart block, which hands its clicks to this form.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Whether the block is rendered for the editor preview (ServerSideRender). */
function boostify_blocks_is_block_renderer_request() {
	$route = $GLOBALS['wp']->query_vars['rest_route'] ?? '';
	return defined( 'REST_REQUEST' ) && REST_REQUEST && is_string( $route ) && 0 === strpos( $route, '/wp/v2/block-renderer/' );
}

/** A main query that looks like the page of the product, without querying. */
function boostify_blocks_get_product_page_query( $product_post ) {
	$query                    = new WP_Query();
	$query->is_single         = true;
	$query->is_singular       = true;
	$query->queried_object    = $product_post;
	$query->queried_object_id = $product_post->ID;
	$query->post              = $product_post;
	$query->posts             = array( $product_post );
	$query->post_count        = 1;
	$query->found_posts       = 1;
	return $query;
}

/** The quantity buttons Woostify's script adds on the site (quantity-button.js). */
function boostify_blocks_quantity_button_preview() {
	if ( function_exists( 'woostify_fetch_svg_icon' ) ) {
		$type = doing_action( 'woocommerce_before_quantity_input_field' ) ? 'minus' : 'plus';
		// phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- Woostify's own icon.
		echo '<span class="product-qty" data-qty="' . esc_attr( $type ) . '">' . woostify_fetch_svg_icon( $type ) . '</span>';
	}
}

/** What Woostify's scripts do to the form when the page loads: they do not run in the editor. */
function boostify_blocks_add_to_cart_preview_html( $html ) {
	// Countdown: hidden until its script starts it, at 00.
	$html = preg_replace_callback(
		'/(<div class="woostify-countdown-urgency)( [^"]*" data-duration="(\d+)".*?)(?=<div class="woostify-countdown-urgency |<form|<button|$)/s',
		static function ( $countdown ) {
			$seconds = intdiv( (int) $countdown[3], 1000 );
			$time    = array(
				'days'    => intdiv( $seconds, DAY_IN_SECONDS ),
				'hours'   => intdiv( $seconds % DAY_IN_SECONDS, HOUR_IN_SECONDS ),
				'minutes' => intdiv( $seconds % HOUR_IN_SECONDS, MINUTE_IN_SECONDS ),
				'seconds' => $seconds % MINUTE_IN_SECONDS,
			);
			$timer = preg_replace_callback(
				'/data-time="(days|hours|minutes|seconds)">00</',
				static function ( $unit ) use ( $time ) {
					return sprintf( 'data-time="%s">%02d<', $unit[1], $time[ $unit[1] ] );
				},
				$countdown[2]
			);
			return $countdown[1] . ' active' . $timer;
		},
		$html
	) ?? $html;

	// Swatches: show the selected state when the product has no default option.
	$html = preg_replace_callback(
		'/<div class="woostify-variation-swatches .*?<\/div>/s',
		static function ( $swatches ) {
			return preg_match( '/class="swatch [^"]*\bselected"/', $swatches[0] )
				? $swatches[0]
				: preg_replace( '/class="swatch /', 'class="swatch selected ', $swatches[0], 1 );
		},
		$html
	) ?? $html;

	// Stock progress bar: its width is set by the script.
	return preg_replace( '/(stock-progress-bar" data-number="(\d+)")/', '$1 style="width:$2%"', $html ) ?? $html;
}

/**
 * The theme's add to cart form styles, for the editor preview: Woostify only loads
 * them on the site. Values come from the Customizer. One class less than the
 * block's own styles (GlobalCss.tsx), so those win.
 */
function boostify_blocks_product_add_to_cart_editor_css() {
	if ( ! is_admin() || ! function_exists( 'woostify_options' ) ) {
		return;
	}
	$block_type = WP_Block_Type_Registry::get_instance()->get_registered( 'boostify-blocks/product-add-to-cart' );
	$handle     = $block_type->editor_style_handles[0] ?? '';
	if ( ! $handle || ! wp_style_is( $handle, 'registered' ) ) {
		return;
	}

	// Woostify Pro's features in the form: their styles are only loaded on the site.
	if ( defined( 'WOOSTIFY_PRO_MODULES_URI' ) && defined( 'WOOSTIFY_PRO_VERSION' ) ) {
		foreach ( array(
			'buy-now-button'    => 'Woostify_Buy_Now_Button',
			'countdown-urgency' => 'Woostify_Countdown_Urgency',
			'size-guide'        => 'Woostify_Size_Guide',
			'variation-swatches' => 'Woostify_Variation_Swatches',
		) as $module => $class ) {
			if ( class_exists( $class ) ) {
				wp_enqueue_style( 'woostify-' . $module, WOOSTIFY_PRO_MODULES_URI . "woocommerce/{$module}/css/style.css", array(), WOOSTIFY_PRO_VERSION );
			}
		}
	}

	$options = woostify_options( false );
	if ( class_exists( 'Woostify_Pro' ) ) {
		// The Buy Now button has its own options.
		$pro_options = Woostify_Pro::get_instance()->woostify_pro_options();
		foreach ( array( 'shop_single_background_buynow', 'shop_single_color_button_buynow', 'shop_single_border_radius_buynow' ) as $key ) {
			$options[ $key ] = $pro_options[ $key ] ?? '';
		}
	}
	// The first option set: the single product button falls back to the general one.
	$color = static function ( ...$keys ) use ( $options ) {
		foreach ( $keys as $key ) {
			$value = trim( (string) ( $options[ $key ] ?? '' ) );
			if ( '' !== $value && preg_match( '/^[#a-z0-9(),.%\s-]+$/iD', $value ) ) {
				return $value;
			}
		}
		return 'inherit';
	};
	$radius        = absint( $options['buttons_border_radius'] ?? 0 );
	$button_radius = is_numeric( $options['shop_single_button_border_radius'] ?? '' ) ? absint( $options['shop_single_button_border_radius'] ) : $radius;
	$buy_now_radius = is_numeric( $options['shop_single_border_radius_buynow'] ?? '' ) ? absint( $options['shop_single_border_radius_buynow'] ) : $radius;
	$label_weight  = absint( $options['heading_font_weight'] ?? 0 );
	$label_weight  = $label_weight ? $label_weight : 600;

	$root = '.wp-block-boostify-blocks-product-add-to-cart';
	$css  = array(
		"$root .single_add_to_cart_button"  => 'min-width:200px;height:50px;padding:0 1.5em;border:0;font-weight:600;text-transform:uppercase;'
			. "border-radius:{$button_radius}px;"
			. 'background-color:' . $color( 'shop_single_button_cart_background', 'button_background_color' ) . ';'
			. 'color:' . $color( 'shop_single_button_cart_color', 'button_text_color' ),
		"$root .woostify-buy-now"           => "display:block;flex:0 0 100%;width:100%;margin-top:30px;border-radius:{$buy_now_radius}px;"
			. 'background-color:' . $color( 'shop_single_background_buynow', 'button_background_color' ) . ';'
			. 'color:' . $color( 'shop_single_color_button_buynow', 'button_text_color' ),
		"$root .woostify-svg-icon"          => 'display:inline-flex;align-self:center',
		"$root .woostify-svg-icon svg"      => 'display:block;width:14px;height:14px;fill:currentColor',
		// The icons' paths have a black fill of their own.
		"$root .woostify-svg-icon svg path" => 'fill:currentColor',
		"$root .quantity .product-qty"      => 'position:absolute;top:0;bottom:0;display:flex;align-items:center;justify-content:center;width:40px',
		"$root .quantity .product-qty svg"  => 'width:15px;height:15px',
		"$root .quantity [data-qty=minus]"  => 'left:0',
		"$root .quantity [data-qty=plus]"   => 'right:0',
		"$root .woostify-single-product-stock-label" => 'display:block;margin-bottom:10px',
		"$root .woostify-product-stock-progress" => 'background-color:#efefef',
		"$root .woostify-single-product-stock-progress-bar" => 'display:block;height:10px;background-color:' . $color( 'theme_color' ),
		"$root .woostify-size-guide-button" => 'color:' . $color( 'heading_color' ),
		// The size guide opens in a popup, by script.
		"$root .woostify-size-guide-table,$root .woostify-size-guide-close-button" => 'display:none',
		"$root .woostify-countdown-urgency .woostify-countdown-urgency-message-text" => 'background-color:' . $color( 'shop_single_content_background' ),
		"$root .woostify-countdown-urgency.default .woostify-countdown-urgency-message-text,$root .woostify-countdown-urgency.default .woostify-cc-timer" => 'color:' . $color( 'heading_color' ),
		"$root .quantity"                   => "position:relative;display:inline-flex;align-items:center;justify-content:center;width:170px;height:50px;overflow:hidden;background:#fff;border:1px solid #e8e8e8;border-radius:{$radius}px",
		"$root .quantity .qty"              => 'flex-grow:1;width:100%;min-width:0;min-height:0;appearance:textfield;text-align:center;font-size:16px;background:transparent;border:0;color:' . $color( 'heading_color' ),
		"$root .variations"                 => 'border-collapse:collapse;border-spacing:0',
		"$root .variations tr"              => 'display:block;margin-bottom:10px',
		"$root .variations th,$root .variations td" => 'line-height:24px',
		"$root .variations .label"          => 'display:block',
		"$root .variations label"           => "text-transform:uppercase;font-weight:{$label_weight};color:" . $color( 'heading_color' ),
		"$root .variations .value"          => 'display:flex;align-items:center',
		"$root .variations select"          => 'display:block;height:36px;padding:0 10px;font-size:14px;background-color:#fff;border:1px solid #ccc;border-radius:0',
		// Shown by WooCommerce's script once an option is chosen.
		"$root .variations .reset_variations" => 'display:none',
	);
	if ( class_exists( 'Woostify_Variation_Swatches' ) ) {
		$swatch_size = absint( get_option( 'woostify_variation_swatches_size', 34 ) );
		// The select these swatches replace, not the one of another swatches plugin.
		$css[ "$root .variation-selector.hidden:has(+ .woostify-variation-swatches)" ] = 'display:none';
		$css[ "$root .woostify-variation-swatches .swatch" ]       = "min-width:{$swatch_size}px;min-height:{$swatch_size}px";
		$css[ "$root .woostify-variation-swatches .swatch-image" ] = "width:{$swatch_size}px;height:{$swatch_size}px";
	}
	$output = '';
	foreach ( $css as $selector => $rules ) {
		$output .= $selector . '{' . $rules . '}';
	}
	$output .= "@media (max-width:600px){{$root} .single_add_to_cart_button{min-width:auto;flex-grow:1}{$root} .quantity{width:90px;min-width:90px}{$root} .quantity .product-qty{width:30px}}";
	wp_add_inline_style( $handle, $output );
}
add_action( 'enqueue_block_assets', 'boostify_blocks_product_add_to_cart_editor_css' );

/** Render callback of boostify-blocks/product-add-to-cart. */
function boostify_blocks_render_product_add_to_cart( $attributes, $content, $block ) {
	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return '';
	}

	$type = $product->get_type();
	// Product types from plugins (subscriptions, bundles...) hook their own template.
	$action   = 'woocommerce_' . $type . '_add_to_cart';
	$function = 'woocommerce_' . $type . '_add_to_cart';
	if ( ! has_action( $action ) && ! function_exists( $function ) ) {
		return '';
	}

	// Filters for this form only, removed once it is rendered.
	$button_text = trim( (string) ( $attributes['buttonText'] ?? '' ) );
	$text_filter = static function ( $text, $filtered_product = null ) use ( $button_text ) {
		if ( $filtered_product instanceof WC_Product && $filtered_product->is_type( array( 'simple', 'variable' ) ) ) {
			return $button_text;
		}
		return $text;
	};
	$hide_stock = ! ( $attributes['showStock'] ?? true );

	// Woostify Pro prints its compare button in the form; the Compare Button block replaces it.
	$compare          = null;
	$compare_priority = false;
	if ( ! ( $attributes['showCompare'] ?? false ) && class_exists( 'Woostify_Compare_Frontend' ) ) {
		$compare          = array( Woostify_Compare_Frontend::get_instance(), 'add_compare_button_to_single' );
		$compare_priority = has_action( 'woocommerce_after_add_to_cart_button', $compare );
	}

	// REST requests (the editor preview) skip WooCommerce's template hooks: the
	// variable template prints its quantity and button through these.
	$variation_hooks = array();
	foreach ( array( 'woocommerce_single_variation' => 10, 'woocommerce_single_variation_add_to_cart_button' => 20 ) as $callback => $priority ) {
		if ( function_exists( $callback ) && false === has_action( 'woocommerce_single_variation', $callback ) ) {
			$variation_hooks[ $callback ] = $priority;
		}
	}

	// The editor preview is a REST request, not a product page: what themes and plugins
	// print in the form depends on the page (Woostify Pro's Buy Now, size guide...).
	$is_preview     = boostify_blocks_is_block_renderer_request();
	$stock_callback = 'woostify_modified_quantity_stock';
	$preview_stock  = $is_preview && function_exists( $stock_callback ) && false === has_filter( 'woocommerce_get_stock_html', $stock_callback );
	$previous_query = $GLOBALS['wp_query'] ?? null;

	$previous_post    = $GLOBALS['post'] ?? null;
	$previous_product = $GLOBALS['product'] ?? null;

	ob_start();
	// The templates read the global post and product.
	// phpcs:disable WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored in finally.
	try {
		if ( $is_preview ) {
			$GLOBALS['wp_query'] = boostify_blocks_get_product_page_query( $product_post );
			add_action( 'woocommerce_before_quantity_input_field', 'boostify_blocks_quantity_button_preview' );
			add_action( 'woocommerce_after_quantity_input_field', 'boostify_blocks_quantity_button_preview' );
		}
		if ( $preview_stock ) {
			add_filter( 'woocommerce_get_stock_html', $stock_callback, 10, 2 );
		}
		$GLOBALS['post'] = $product_post;
		setup_postdata( $product_post );
		$GLOBALS['product'] = $product;

		if ( '' !== $button_text ) {
			// Before pre-order (priority 10), which keeps its own text.
			add_filter( 'woocommerce_product_single_add_to_cart_text', $text_filter, 5, 2 );
		}
		if ( $hide_stock ) {
			add_filter( 'woocommerce_get_stock_html', '__return_empty_string', 999 );
		}
		if ( false !== $compare_priority ) {
			remove_action( 'woocommerce_after_add_to_cart_button', $compare, $compare_priority );
		}
		foreach ( $variation_hooks as $callback => $priority ) {
			add_action( 'woocommerce_single_variation', $callback, $priority );
		}

		// REST requests (the editor preview) skip WooCommerce's template hooks.
		if ( has_action( $action ) ) {
			do_action( $action ); // phpcs:ignore WordPress.NamingConventions.PrefixAllGlobals.DynamicHooknameFound -- WooCommerce's hook.
		} else {
			call_user_func( $function );
		}
	} finally {
		$html = (string) ob_get_clean();
		remove_filter( 'woocommerce_product_single_add_to_cart_text', $text_filter, 5 );
		remove_filter( 'woocommerce_get_stock_html', '__return_empty_string', 999 );
		if ( false !== $compare_priority ) {
			add_action( 'woocommerce_after_add_to_cart_button', $compare, $compare_priority );
		}
		foreach ( $variation_hooks as $callback => $priority ) {
			remove_action( 'woocommerce_single_variation', $callback, $priority );
		}
		if ( $is_preview ) {
			$GLOBALS['wp_query'] = $previous_query;
			remove_action( 'woocommerce_before_quantity_input_field', 'boostify_blocks_quantity_button_preview' );
			remove_action( 'woocommerce_after_quantity_input_field', 'boostify_blocks_quantity_button_preview' );
		}
		if ( $preview_stock ) {
			remove_filter( 'woocommerce_get_stock_html', $stock_callback, 10 );
		}
		$GLOBALS['product'] = $previous_product;
		$GLOBALS['post']    = $previous_post;
		if ( $previous_post instanceof WP_Post ) {
			setup_postdata( $previous_post );
		}
	}
	// phpcs:enable WordPress.WP.GlobalVariablesOverride.Prohibited

	if ( $is_preview ) {
		$html = boostify_blocks_add_to_cart_preview_html( $html );
	}

	// Nothing to buy: no price, or a variable product without variations.
	if ( '' === trim( $html ) ) {
		return '';
	}

	// Plugins can print Elementor content in the form (Woostify Pro's size guide) after
	// Elementor's config was due. Woostify Pro adds it on product pages, but not in the
	// Store Builder preview: "elementorFrontendConfig is not defined".
	$elementor_config = array( 'Woostify_Store_Builder_Blocks', 'ensure_elementor_frontend_config' );
	if ( is_callable( $elementor_config ) ) {
		add_action( 'wp_print_footer_scripts', $elementor_config, 5 );
	}

	$layout  = 'stacked' === ( $attributes['layout'] ?? '' ) ? 'stacked' : 'inline';
	$classes = array( 'wcb-add-to-cart--' . $layout, 'wcb-add-to-cart--type-' . sanitize_html_class( $type ) );
	if ( ! empty( $attributes['fullWidthButton'] ) ) {
		$classes[] = 'wcb-add-to-cart--full-width';
	}
	if ( ! empty( $attributes['labelBlock'] ) ) {
		$classes[] = 'wcb-add-to-cart--label-block';
	}
	if ( ! ( $attributes['showQuantity'] ?? true ) ) {
		$classes[] = 'wcb-add-to-cart--hide-quantity';
	}
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}

	$wrapper = array( 'class' => implode( ' ', $classes ) );
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	return sprintf( '<div %1$s>%2$s</div>', get_block_wrapper_attributes( $wrapper ), $html );
}
