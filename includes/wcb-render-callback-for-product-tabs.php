<?php
/**
 * Render the WooCommerce product tabs of the current product.
 *
 * The tabs come from the `woocommerce_product_tabs` filter, so tabs added by
 * Woostify (custom tabs in the Customizer) and by plugins are shown too. The
 * markup is the block's own, not WooCommerce's `.woocommerce-tabs`: the scripts
 * of WooCommerce and the theme bound to that would fight this block's script.
 * Panels keep WooCommerce's `tab-{key}` ids, so links such as `#tab-reviews`
 * and `#reviews` still open their tab.
 *
 * @package Boostify_Blocks
 */

defined( 'ABSPATH' ) || exit;

/** Register the view script once, printed in the footer only on pages with the block. */
function boostify_blocks_enqueue_product_tabs_script() {
	$handle = 'boostify-blocks-product-tabs-view';
	if ( ! wp_script_is( $handle, 'registered' ) ) {
		$file = 'public/js/product-tabs/wcb-product-tabs-view.js';
		wp_register_script(
			$handle,
			plugin_dir_url( BOOSTIFY_BLOCKS_FILE ) . $file,
			array(),
			(string) filemtime( BOOSTIFY_BLOCKS_PATH . $file ),
			array(
				'in_footer' => true,
				'strategy'  => 'defer',
			)
		);
	}
	wp_enqueue_script( $handle );
}

/** WooCommerce's reviews template, for requests where WooCommerce does not load it (editor preview). */
function boostify_blocks_product_tabs_reviews_template( $template ) {
	if ( 'product' !== get_post_type() ) {
		return $template;
	}
	$reviews = wc_locate_template( 'single-product-reviews.php' );
	return $reviews && file_exists( $reviews ) ? $reviews : $template;
}

/**
 * Tabs of the product, with the block's titles and visibility applied.
 * Runs with the product as the global post and product.
 *
 * @return array<string, array{title: string, callback: callable|null, key: string|int, tab: array}>
 */
function boostify_blocks_get_product_tabs( $product, $attributes ) {
	// REST requests (the editor preview) skip WooCommerce's template hooks.
	$add_defaults = function_exists( 'woocommerce_default_product_tabs' )
		&& false === has_filter( 'woocommerce_product_tabs', 'woocommerce_default_product_tabs' );
	if ( $add_defaults ) {
		add_filter( 'woocommerce_product_tabs', 'woocommerce_default_product_tabs' );
		add_filter( 'woocommerce_product_tabs', 'woocommerce_sort_product_tabs', 99 );
	}
	$product_tabs = apply_filters( 'woocommerce_product_tabs', array() );
	if ( $add_defaults ) {
		remove_filter( 'woocommerce_product_tabs', 'woocommerce_default_product_tabs' );
		remove_filter( 'woocommerce_product_tabs', 'woocommerce_sort_product_tabs', 99 );
	}
	if ( ! is_array( $product_tabs ) ) {
		return array();
	}

	// Core tab key => attribute names of its visibility and title.
	$core_tabs = array(
		'description'            => array( 'showDescription', 'descriptionTitle' ),
		'additional_information' => array( 'showAdditionalInformation', 'additionalInformationTitle' ),
		'reviews'                => array( 'showReviews', 'reviewsTitle' ),
	);

	// Keys of the other tabs (theme, plugins) turned off in the block.
	$hidden_tabs = array_map( 'strval', array_filter( (array) ( $attributes['hiddenTabs'] ?? array() ), 'is_scalar' ) );

	$tabs = array();
	foreach ( $product_tabs as $tab_key => $product_tab ) {
		// The tab key goes in ids and classes; its callback gets it unchanged.
		$key = sanitize_title( (string) $tab_key );
		if ( '' === $key || ! is_array( $product_tab ) ) {
			continue;
		}
		if ( ! isset( $core_tabs[ $tab_key ] ) && in_array( (string) $tab_key, $hidden_tabs, true ) ) {
			continue;
		}
		$title = (string) ( $product_tab['title'] ?? '' );

		if ( isset( $core_tabs[ $tab_key ] ) ) {
			list( $show_key, $title_key ) = $core_tabs[ $tab_key ];
			if ( ! ( $attributes[ $show_key ] ?? true ) ) {
				continue;
			}
			$custom_title = trim( (string) ( $attributes[ $title_key ] ?? '' ) );
			if ( '' !== $custom_title ) {
				$title = esc_html( str_replace( '{count}', number_format_i18n( $product->get_review_count() ), $custom_title ) );
			}
		}

		/** This filter is documented in woocommerce/templates/single-product/tabs/tabs.php */
		$title = (string) apply_filters( 'woocommerce_product_' . $tab_key . '_tab_title', $title, $tab_key );
		if ( '' === trim( wp_strip_all_tags( $title ) ) ) {
			continue;
		}

		$tabs[ $key ] = array(
			'title'    => $title,
			'callback' => $product_tab['callback'] ?? null,
			'key'      => $tab_key,
			'tab'      => $product_tab,
		);
	}

	return $tabs;
}

/**
 * REST: every tab of a product, with WooCommerce's titles, for the block's settings.
 *
 * @return WP_REST_Response|WP_Error
 */
function boostify_blocks_rest_product_tabs( WP_REST_Request $request ) {
	$product_post = get_post( (int) $request['id'] );
	$product      = $product_post && 'product' === $product_post->post_type ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product ) {
		return new WP_Error( 'boostify_blocks_no_product', __( 'Product not found.', 'boostify-blocks' ), array( 'status' => 404 ) );
	}

	$previous_post    = $GLOBALS['post'] ?? null;
	$previous_product = $GLOBALS['product'] ?? null;
	// phpcs:disable WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored in finally.
	try {
		$GLOBALS['post'] = $product_post;
		setup_postdata( $product_post );
		$GLOBALS['product'] = $product;
		$tabs               = boostify_blocks_get_product_tabs( $product, array() );
	} finally {
		$GLOBALS['product'] = $previous_product;
		$GLOBALS['post']    = $previous_post;
		if ( $previous_post instanceof WP_Post ) {
			setup_postdata( $previous_post );
		}
	}
	// phpcs:enable WordPress.WP.GlobalVariablesOverride.Prohibited

	$list = array();
	foreach ( $tabs as $tab ) {
		$list[] = array(
			'key'   => (string) $tab['key'],
			'title' => trim( wp_strip_all_tags( $tab['title'] ) ),
		);
	}
	return rest_ensure_response( $list );
}

add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'boostify-blocks/v1',
			'/product-tabs/(?P<id>\d+)',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'callback'            => 'boostify_blocks_rest_product_tabs',
				'permission_callback' => function () {
					return current_user_can( 'edit_posts' );
				},
			)
		);
	}
);

/** The theme's button colors for the reviews form in the editor preview (editor.scss). */
function boostify_blocks_product_tabs_editor_vars() {
	if ( ! is_admin() || ! function_exists( 'woostify_options' ) ) {
		return;
	}
	$block_type = WP_Block_Type_Registry::get_instance()->get_registered( 'boostify-blocks/product-tabs' );
	$handle     = $block_type->editor_style_handles[0] ?? '';
	if ( ! $handle || ! wp_style_is( $handle, 'registered' ) ) {
		return;
	}
	$options = woostify_options( false );
	$vars    = array(
		'--wcb-editor-button-bg'     => sanitize_hex_color( $options['button_background_color'] ?? '' ),
		'--wcb-editor-button-color'  => sanitize_hex_color( $options['button_text_color'] ?? '' ),
		'--wcb-editor-button-radius' => isset( $options['buttons_border_radius'] ) ? absint( $options['buttons_border_radius'] ) . 'px' : '',
	);
	$css = '';
	foreach ( array_filter( $vars ) as $name => $value ) {
		$css .= $name . ':' . $value . ';';
	}
	if ( '' !== $css ) {
		wp_add_inline_style( $handle, '.wcb-product-tabs-editor-preview{' . $css . '}' );
	}
}
add_action( 'enqueue_block_assets', 'boostify_blocks_product_tabs_editor_vars' );

/** Render callback of boostify-blocks/product-tabs. */
function boostify_blocks_render_product_tabs( $attributes, $content, $block ) {
	// A description that embeds this block would otherwise render itself forever.
	static $rendering = array();

	$product_post = boostify_blocks_get_context_product_post( $block );
	$product      = $product_post ? wc_get_product( $product_post->ID ) : false;
	if ( ! $product || isset( $rendering[ $product_post->ID ] ) ) {
		return '';
	}

	$show_heading      = ! empty( $attributes['showPanelHeading'] );
	$add_reviews_file  = ! class_exists( 'WC_Template_Loader' );
	$previous_post     = $GLOBALS['post'] ?? null;
	$previous_product  = $GLOBALS['product'] ?? null;
	$previous_comments = $GLOBALS['withcomments'] ?? null;
	$panels            = array();
	$tabs              = array();

	$rendering[ $product_post->ID ] = true;
	// The tab callbacks (the_content, comments_template...) read the global post and product.
	// phpcs:disable WordPress.WP.GlobalVariablesOverride.Prohibited -- Restored in finally.
	try {
		$GLOBALS['post'] = $product_post;
		setup_postdata( $product_post );
		$GLOBALS['product'] = $product;

		$tabs = boostify_blocks_get_product_tabs( $product, $attributes );

		if ( ! $show_heading ) {
			add_filter( 'woocommerce_product_description_heading', '__return_empty_string', 999 );
			add_filter( 'woocommerce_product_additional_information_heading', '__return_empty_string', 999 );
		}
		if ( $add_reviews_file ) {
			add_filter( 'comments_template', 'boostify_blocks_product_tabs_reviews_template', 999 );
		}
		// comments_template() prints nothing outside a single view, such as the editor preview.
		$GLOBALS['withcomments'] = true;

		foreach ( $tabs as $key => $tab ) {
			ob_start();
			if ( is_callable( $tab['callback'] ) ) {
				call_user_func( $tab['callback'], $tab['key'], $tab['tab'] );
			}
			$panels[ $key ] = (string) ob_get_clean();
		}
	} finally {
		remove_filter( 'woocommerce_product_description_heading', '__return_empty_string', 999 );
		remove_filter( 'woocommerce_product_additional_information_heading', '__return_empty_string', 999 );
		remove_filter( 'comments_template', 'boostify_blocks_product_tabs_reviews_template', 999 );
		$GLOBALS['withcomments'] = $previous_comments;
		$GLOBALS['product']      = $previous_product;
		$GLOBALS['post']         = $previous_post;
		if ( $previous_post instanceof WP_Post ) {
			setup_postdata( $previous_post );
		}
		unset( $rendering[ $product_post->ID ] );
	}
	// phpcs:enable WordPress.WP.GlobalVariablesOverride.Prohibited

	if ( empty( $tabs ) ) {
		return '';
	}

	$layout = $attributes['layout'] ?? '';
	$layout = in_array( $layout, array( 'vertical', 'accordion' ), true ) ? $layout : 'horizontal';
	// Tabs always have an open tab; an accordion may start closed.
	$first_open = 'accordion' !== $layout || ( $attributes['accordionFirstOpen'] ?? true );

	$classes = array( 'wcb-product-tabs', 'wcb-product-tabs--' . $layout );
	if ( 'accordion' !== $layout && ( $attributes['mobileAccordion'] ?? true ) ) {
		$classes[] = 'wcb-product-tabs--mobile-accordion';
	}
	// WooCommerce prints the reviews title without a filter: CSS hides it.
	if ( empty( $attributes['showPanelHeading'] ) ) {
		$classes[] = 'wcb-product-tabs--hide-panel-heading';
	}
	$unique_id = $attributes['uniqueId'] ?? '';
	if ( is_string( $unique_id ) && preg_match( '/^wcb-[a-z0-9-]+$/D', $unique_id ) ) {
		$classes[] = $unique_id;
	}
	if ( 'horizontal' === $layout ) {
		foreach ( array( 'Desktop' => 'desktop', 'Tablet' => 'tablet', 'Mobile' => 'mobile' ) as $device => $suffix ) {
			$alignment = $attributes['alignment'][ $device ] ?? '';
			if ( in_array( $alignment, array( 'left', 'center', 'right', 'justify' ), true ) ) {
				$classes[] = "wcb-product-tabs-{$suffix}-{$alignment}";
			}
		}
	}

	$wrapper = array(
		'class'                     => implode( ' ', $classes ),
		'data-accordion-first-open' => ( $attributes['accordionFirstOpen'] ?? true ) ? '1' : '0',
	);
	if ( ! empty( $attributes['anchor'] ) && is_string( $attributes['anchor'] ) ) {
		$wrapper['id'] = $attributes['anchor'];
	}

	$nav   = '';
	$items = '';
	$index = 0;
	foreach ( $tabs as $key => $tab ) {
		$is_open = $first_open && 0 === $index;
		$title   = wp_kses_post( $tab['title'] );

		$nav .= sprintf(
			'<button type="button" role="tab" class="wcb-product-tabs__tab %1$s_tab%2$s" id="tab-title-%1$s" data-tab="%1$s" aria-controls="tab-%1$s" aria-selected="%3$s" tabindex="%4$s">%5$s</button>',
			esc_attr( $key ),
			0 === $index ? ' is-active' : '',
			0 === $index ? 'true' : 'false',
			0 === $index ? '0' : '-1',
			$title
		);

		$items .= sprintf(
			'<div class="wcb-product-tabs__item%2$s" data-tab="%1$s"><div class="wcb-product-tabs__heading" role="heading" aria-level="3"><button type="button" class="wcb-product-tabs__accordion-title" id="tab-accordion-%1$s" data-tab="%1$s" aria-controls="tab-%1$s" aria-expanded="%3$s">%4$s<span class="wcb-product-tabs__icon" aria-hidden="true"></span></button></div><div class="wcb-product-tabs__panel woocommerce-Tabs-panel woocommerce-Tabs-panel--%1$s entry-content" id="tab-%1$s" role="tabpanel" aria-labelledby="%5$s" tabindex="0"%6$s>%7$s</div></div>',
			esc_attr( $key ),
			$is_open ? ' is-active' : '',
			$is_open ? 'true' : 'false',
			$title,
			esc_attr( 'accordion' === $layout ? 'tab-accordion-' . $key : 'tab-title-' . $key ),
			$is_open ? '' : ' hidden',
			$panels[ $key ] ?? ''
		);
		++$index;
	}

	boostify_blocks_enqueue_product_tabs_script();

	return sprintf(
		'<div %1$s><div class="wcb-product-tabs__nav" role="tablist" aria-orientation="%2$s">%3$s</div><div class="wcb-product-tabs__items">%4$s</div></div>',
		get_block_wrapper_attributes( $wrapper ),
		'vertical' === $layout ? 'vertical' : 'horizontal',
		$nav,
		$items
	);
}
