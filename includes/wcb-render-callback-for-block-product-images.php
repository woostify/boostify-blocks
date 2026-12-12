<?php
/**
 * Product Images block (boostify-blocks/product-images).
 *
 * Renders the current product's featured image and gallery the same way the
 * Woostify theme does on the single product page, so the theme's gallery
 * scripts (Flickity slider, EasyZoom, PhotoSwipe, product videos, variation
 * image swap) run on it unchanged. Zoom, lightbox and the loading effect follow
 * the Customizer settings (Shop → Single Product), like the theme's own gallery;
 * the block chooses the layout per template.
 *
 * Without the Woostify theme it falls back to WooCommerce's default gallery.
 *
 * @package Boostify_Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

if ( ! function_exists( 'boostify_blocks_product_images_layouts' ) ) :
	/**
	 * Gallery layouts supported by the Woostify gallery script.
	 *
	 * @return string[]
	 */
	function boostify_blocks_product_images_layouts() {
		return array( 'vertical', 'horizontal', 'column', 'grid' );
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_get_product' ) ) :
	/**
	 * Product shown by the block: the global product set by the single product
	 * template, otherwise the queried product.
	 *
	 * @return WC_Product|null
	 */
	function boostify_blocks_product_images_get_product() {
		global $product;

		if ( $product instanceof WC_Product ) {
			return $product;
		}

		if ( is_singular( 'product' ) ) {
			$queried = wc_get_product( get_queried_object_id() );
			if ( $queried instanceof WC_Product ) {
				return $queried;
			}
		}

		return null;
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_get_video' ) ) :
	/**
	 * Video attached to a product image, read the same way as the theme:
	 * product-level data first (woostify_product_video_data), then the legacy
	 * attachment meta.
	 *
	 * @param int        $product_id     Product ID.
	 * @param int        $image_id       Attachment ID.
	 * @param string     $key            'featured' or 'gallery_{attachment ID}'.
	 * @param array|null $product_videos Product-level video data.
	 * @return array{source:string,url:string,autoplay:string,mute:string}
	 */
	function boostify_blocks_product_images_get_video( $product_id, $image_id, $key, $product_videos ) {
		if ( is_array( $product_videos ) && ! empty( $product_videos[ $key ]['url'] ) ) {
			return array(
				'source'   => (string) ( $product_videos[ $key ]['source'] ?? 'youtube' ),
				'url'      => (string) $product_videos[ $key ]['url'],
				'autoplay' => (string) ( $product_videos[ $key ]['autoplay'] ?? '' ),
				'mute'     => (string) ( $product_videos[ $key ]['mute'] ?? '' ),
			);
		}

		if ( ! $image_id ) {
			return array(
				'source'   => '',
				'url'      => '',
				'autoplay' => '',
				'mute'     => '',
			);
		}

		return array(
			'source'   => (string) get_post_meta( $image_id, 'woostify_video_source', true ),
			'url'      => (string) get_post_meta( $image_id, 'woostify_video_url', true ),
			'autoplay' => (string) get_post_meta( $image_id, 'woostify_video_autoplay', true ),
			'mute'     => (string) get_post_meta( $image_id, 'woostify_video_mute', true ),
		);
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_get_items' ) ) :
	/**
	 * Featured image followed by the gallery images, each with its video.
	 *
	 * @param WC_Product $product Product.
	 * @return array<int, array{image_id:int, video:array}>
	 */
	function boostify_blocks_product_images_get_items( $product ) {
		$product_id     = $product->get_id();
		$product_videos = get_post_meta( $product_id, 'woostify_product_video_data', true );
		$image_id       = (int) $product->get_image_id();

		$items = array(
			array(
				'image_id' => $image_id,
				'video'    => boostify_blocks_product_images_get_video( $product_id, $image_id, 'featured', $product_videos ),
			),
		);

		foreach ( $product->get_gallery_image_ids() as $gallery_id ) {
			$gallery_id = (int) $gallery_id;
			if ( ! wp_get_attachment_image_src( $gallery_id, 'full' ) ) {
				continue;
			}
			$items[] = array(
				'image_id' => $gallery_id,
				'video'    => boostify_blocks_product_images_get_video( $product_id, $gallery_id, 'gallery_' . $gallery_id, $product_videos ),
			);
		}

		return $items;
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_video_icon' ) ) :
	/**
	 * Play icon shown on images that open a video.
	 *
	 * @param string $extra_class Extra class.
	 * @return string
	 */
	function boostify_blocks_product_images_video_icon( $extra_class = '' ) {
		$icon = class_exists( 'Woostify_Icon' ) ? Woostify_Icon::fetch_svg_icon( 'control-play', false ) : '';
		return '<div class="woostify-video-icon' . ( $extra_class ? ' ' . esc_attr( $extra_class ) : '' ) . '">' . $icon . '</div>';
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_render_woostify' ) ) :
	/**
	 * Gallery markup of the Woostify theme
	 * (woostify_single_product_gallery_open / _image_slide / _thumb_slide / _dependency),
	 * with the layout taken from the block instead of the Customizer.
	 *
	 * @param WC_Product $product Product.
	 * @param string     $layout  vertical | horizontal | column | grid.
	 * @return string
	 */
	function boostify_blocks_product_images_render_woostify( $product, $layout ) {
		$options    = woostify_options( false );
		$items      = boostify_blocks_product_images_get_items( $product );
		$has_thumbs = count( $items ) > 1;

		$classes = array(
			'product-gallery',
			$layout . '-style',
			$has_thumbs ? 'has-product-thumbnails' : '',
			! empty( $options['shop_single_image_load'] ) ? 'has-loading-effect' : '',
		);

		// Variation gallery data read by product-images.js / product-variation.js.
		if ( function_exists( 'woostify_global_for_vartiation_gallery' ) ) {
			woostify_global_for_vartiation_gallery( $product );
		}

		$html_allowed                  = wp_kses_allowed_html( 'post' );
		$html_allowed['img']['srcset'] = true;
		$html_allowed['img']['sizes']  = true;

		ob_start();
		?>
		<div class="<?php echo esc_attr( implode( ' ', array_filter( $classes ) ) ); ?>" data-pid="<?php echo esc_attr( $product->get_id() ); ?>">
			<div class="product-images">
				<div class="product-images-container">
					<?php
					foreach ( $items as $index => $item ) {
						$image_id  = $item['image_id'];
						$video     = $item['video'];
						$has_video = '' !== $video['url'];

						if ( $image_id ) {
							$full_src = wp_get_attachment_image_src( $image_id, 'full' );
						} else {
							$full_src = array( wc_placeholder_img_src( 'full' ), 800, 800 );
						}
						$image_size = ( $full_src[1] ?? 800 ) . 'x' . ( $full_src[2] ?? 800 );

						$figure_class = 'image-item' . ( $has_video ? ' has-video' : ' ez-zoom' );
						$data_attr    = '';
						if ( $has_video ) {
							$data_attr = sprintf(
								' data-video-source="%1$s" data-video-url="%2$s" data-video-autoplay="%3$s" data-video-mute="%4$s"',
								esc_attr( $video['source'] ),
								esc_url( $video['url'] ),
								esc_attr( $video['autoplay'] ),
								esc_attr( $video['mute'] )
							);
						}

						if ( 0 === $index ) {
							// Featured image: same output as the theme (WC_Product::get_image keeps placeholder + filters).
							$image_html = $product->get_image( 'woocommerce_single', array(), true );
						} else {
							$image_html = wp_get_attachment_image(
								$image_id,
								'woocommerce_single',
								false,
								array(
									'alt'     => function_exists( 'woostify_image_alt' ) ? woostify_image_alt( $image_id, esc_attr__( 'Product image', 'boostify-blocks' ) ) : '',
									'loading' => 'lazy',
								)
							);
						}
						?>
						<figure class="<?php echo esc_attr( $figure_class ); ?>"<?php echo $data_attr; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped above. ?>>
							<a <?php echo $has_video ? '' : 'href="' . esc_url( $full_src[0] ) . '"'; ?> data-size="<?php echo esc_attr( $image_size ); ?>" data-elementor-open-lightbox="no">
								<?php echo wp_kses( $image_html, $html_allowed ); ?>
								<?php echo $has_video ? boostify_blocks_product_images_video_icon( 'woostify-video-icon-main' ) : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG. ?>
							</a>
						</figure>
						<?php
					}
					?>
				</div>

				<?php
				// Sale flash, out of stock label, video/lightbox buttons and Woostify Pro labels.
				do_action( 'woostify_product_images_box_end' );
				?>
			</div>

			<?php if ( in_array( $layout, array( 'vertical', 'horizontal' ), true ) ) : ?>
				<div class="product-thumbnail-images">
					<?php if ( $has_thumbs ) : ?>
						<div class="product-thumbnail-images-container">
							<?php
							foreach ( $items as $item ) {
								$image_id  = $item['image_id'];
								$thumb_src = $image_id ? wp_get_attachment_image_src( $image_id, 'woocommerce_gallery_thumbnail' ) : array( wc_placeholder_img_src( 'woocommerce_gallery_thumbnail' ) );
								if ( empty( $thumb_src[0] ) ) {
									continue;
								}
								$thumb_alt = function_exists( 'woostify_image_alt' ) ? woostify_image_alt( $image_id, esc_attr__( 'Product image', 'boostify-blocks' ) ) : '';
								?>
								<div class="thumbnail-item">
									<img src="<?php echo esc_url( $thumb_src[0] ); ?>" alt="<?php echo esc_attr( $thumb_alt ); ?>"<?php echo ! empty( $thumb_src[1] ) ? ' width="' . esc_attr( $thumb_src[1] ) . '" height="' . esc_attr( $thumb_src[2] ) . '"' : ''; ?>>
									<?php echo '' !== $item['video']['url'] ? boostify_blocks_product_images_video_icon() : ''; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG. ?>
								</div>
								<?php
							}
							?>
						</div>
					<?php endif; ?>
				</div>
			<?php endif; ?>

			<?php
			// PhotoSwipe markup; photoswipe-init.js looks for .pswp inside .product-gallery first.
			if ( ! empty( $options['shop_single_image_lightbox'] ) ) {
				get_template_part( 'template-parts/content', 'photoswipe' );
			}
			?>
		</div>
		<?php
		return (string) ob_get_clean();
	}
endif;

if ( ! function_exists( 'boostify_blocks_product_images_render_woocommerce' ) ) :
	/**
	 * WooCommerce default gallery, used when the Woostify theme is not active.
	 *
	 * @return string
	 */
	function boostify_blocks_product_images_render_woocommerce() {
		foreach ( array( 'zoom', 'flexslider', 'photoswipe-ui-default', 'wc-single-product' ) as $handle ) {
			if ( wp_script_is( $handle, 'registered' ) ) {
				wp_enqueue_script( $handle );
			}
		}
		if ( wp_style_is( 'photoswipe-default-skin', 'registered' ) ) {
			wp_enqueue_style( 'photoswipe-default-skin' );
		}

		ob_start();
		woocommerce_show_product_sale_flash();
		woocommerce_show_product_images();
		return (string) ob_get_clean();
	}
endif;

/**
 * Render callback of boostify-blocks/product-images.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Saved markup (wrapper only).
 * @return string
 */
function boostify_blocks_block_product_images_render_callback( $attributes, $content ) {
	if ( ! function_exists( 'wc_get_product' ) ) {
		return '';
	}

	$product = boostify_blocks_product_images_get_product();
	if ( ! $product ) {
		return '';
	}

	$general = isset( $attributes['general_images'] ) && is_array( $attributes['general_images'] ) ? $attributes['general_images'] : array();
	$layout  = isset( $general['layout'] ) && in_array( $general['layout'], boostify_blocks_product_images_layouts(), true ) ? $general['layout'] : 'vertical';

	// Render with the product as the global one, like the theme's hooks expect.
	$previous_product   = $GLOBALS['product'] ?? null;
	$GLOBALS['product'] = $product;
	try {
		$gallery = function_exists( 'woostify_options' )
			? boostify_blocks_product_images_render_woostify( $product, $layout )
			: boostify_blocks_product_images_render_woocommerce();
	} finally {
		$GLOBALS['product'] = $previous_product;
	}

	if ( '' === trim( $gallery ) ) {
		return '';
	}

	boostify_blocks_enqueue_script_block_commoncss_frontend_styles();

	$unique_id = isset( $attributes['uniqueId'] ) ? sanitize_html_class( $attributes['uniqueId'] ) : '';

	// Keep classes / anchor that Gutenberg saved on the wrapper (same approach as the nav menu block).
	$saved_classes = '';
	$saved_id      = '';
	if ( ! empty( $content ) ) {
		if ( preg_match( '/<div\b[^>]*\bclass=["\']([^"\']*)["\']/i', $content, $class_matches ) ) {
			$saved_classes = $class_matches[1];
		}
		if ( preg_match( '/<div\b[^>]*\bid=["\']([^"\']*)["\']/i', $content, $id_matches ) ) {
			$saved_id = $id_matches[1];
		}
	}

	$rc                 = isset( $attributes['advance_responsiveCondition'] ) && is_array( $attributes['advance_responsiveCondition'] ) ? $attributes['advance_responsiveCondition'] : array();
	$responsive_classes = array();
	if ( ! empty( $rc['isHiddenOnDesktop'] ) ) {
		$responsive_classes[] = 'wcb-hide-desktop';
	}
	if ( ! empty( $rc['isHiddenOnTablet'] ) ) {
		$responsive_classes[] = 'wcb-hide-tab';
	}
	if ( ! empty( $rc['isHiddenOnMobile'] ) ) {
		$responsive_classes[] = 'wcb-hide-mob';
	}

	$class_list = array_merge(
		array( 'wcb-cm', 'wcb-update-div', 'wp-block-boostify-blocks-product-images', 'wcb-product-images__wrap', $unique_id ),
		$responsive_classes,
		explode( ' ', (string) ( $attributes['className'] ?? '' ) ),
		explode( ' ', $saved_classes ),
		! empty( $attributes['align'] ) ? array( 'align' . $attributes['align'] ) : array()
	);
	$class_list = array_unique( array_filter( array_map( 'trim', $class_list ) ) );
	$anchor_id  = ! empty( $saved_id ) ? $saved_id : ( $attributes['anchor'] ?? '' );
	$json       = ! empty( $unique_id ) ? wp_json_encode( $attributes ) : '';

	ob_start();
	?>
	<div
		class="<?php echo esc_attr( implode( ' ', $class_list ) ); ?>"
		data-uniqueid="<?php echo esc_attr( $unique_id ); ?>"
		<?php echo ! empty( $anchor_id ) ? 'id="' . esc_attr( $anchor_id ) . '"' : ''; ?>
	>
		<div data-wcb-global-styles="<?php echo esc_attr( $unique_id ); ?>"></div>
		<pre data-wcb-block-attrs="<?php echo esc_attr( $unique_id ); ?>" style="display: none;"><?php echo esc_html( $json ); ?></pre>
		<?php echo $gallery; // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped while building. ?>
	</div>
	<?php
	return (string) ob_get_clean();
}

/**
 * Editor preview data: the images of the preview product of a Store Builder
 * template (or the latest product), with the flags the preview needs.
 */
add_action(
	'rest_api_init',
	function () {
		register_rest_route(
			'boostify-blocks/v1',
			'/product-images',
			array(
				'methods'             => WP_REST_Server::READABLE,
				'permission_callback' => function () {
					return current_user_can( 'edit_posts' );
				},
				'args'                => array(
					'product_id' => array(
						'type'              => 'integer',
						'default'           => 0,
						'sanitize_callback' => 'absint',
					),
				),
				'callback'            => 'boostify_blocks_product_images_rest_preview',
			)
		);
	}
);

if ( ! function_exists( 'boostify_blocks_product_images_rest_preview' ) ) :
	/**
	 * REST callback for the editor preview.
	 *
	 * @param WP_REST_Request $request Request.
	 * @return WP_REST_Response
	 */
	function boostify_blocks_product_images_rest_preview( $request ) {
		if ( ! function_exists( 'wc_get_product' ) ) {
			return rest_ensure_response( array( 'product' => null ) );
		}

		$product_id = (int) $request['product_id'];
		$product    = $product_id ? wc_get_product( $product_id ) : null;
		if ( ! $product || 'publish' !== $product->get_status() ) {
			$latest  = wc_get_products(
				array(
					'status' => 'publish',
					'limit'  => 1,
					'return' => 'ids',
				)
			);
			$product = ! empty( $latest ) ? wc_get_product( $latest[0] ) : null;
		}
		if ( ! $product ) {
			return rest_ensure_response( array( 'product' => null ) );
		}

		$images = array();
		foreach ( boostify_blocks_product_images_get_items( $product ) as $item ) {
			$image_id = $item['image_id'];
			$src      = $image_id ? wp_get_attachment_image_src( $image_id, 'woocommerce_single' ) : false;
			$thumb    = $image_id ? wp_get_attachment_image_src( $image_id, 'woocommerce_gallery_thumbnail' ) : false;
			$images[] = array(
				'id'       => $image_id,
				'src'      => $src ? $src[0] : wc_placeholder_img_src( 'woocommerce_single' ),
				'thumb'    => $thumb ? $thumb[0] : wc_placeholder_img_src( 'woocommerce_gallery_thumbnail' ),
				'alt'      => $image_id ? (string) get_post_meta( $image_id, '_wp_attachment_image_alt', true ) : '',
				'hasVideo' => '' !== $item['video']['url'],
			);
		}

		return rest_ensure_response(
			array(
				'product' => array(
					'id'      => $product->get_id(),
					'name'    => $product->get_name(),
					'onSale'  => $product->is_on_sale(),
					'inStock' => $product->is_in_stock(),
					'images'  => $images,
				),
			)
		);
	}
endif;
