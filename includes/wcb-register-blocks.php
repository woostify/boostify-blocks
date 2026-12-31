<?php
if ( ! defined( 'ABSPATH' ) ) {
    exit;
}
//============================================================================================================================================
// START REGISTER GUTENBERG BLOCKS
//======================================================================================================================================
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-editor-defaults.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-block-posts-grid.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-block-products.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/woo/wcb-product-context.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-sort.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-archive-title.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-archive-description.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-label.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-tabs.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-stock.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-block-nav-menu.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-description.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-rating.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-block-product-images.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-price.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-categories.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-meta.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-title.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-breadcrumb.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-compare-button.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-render-callback-for-product-sticky-add-to-cart.php';
require BOOSTIFY_BLOCKS_PATH . 'includes/wcb-ajax-for-block-form.php';
// 

add_action('init', 'boostify_blocks_create_blocks_gutenberg_init');
if (!function_exists("boostify_blocks_create_blocks_gutenberg_init")) {
    function boostify_blocks_create_blocks_gutenberg_init()
    {
        $boostify_blocks_enable_disable = get_option('boostify_blocks_enable_disable_options') ?? [];

        register_post_meta(
            '',
            '_boostify_blocks_custom_css',
            [
                'show_in_rest' => true,
                'single'       => true,
                'type'         => 'string',
                'default'      => '',
                'auth_callback'     => function() {
                    return current_user_can( 'edit_posts' );
                },
                'sanitize_callback' => function( $meta_value ) {
                    if ( empty( $meta_value ) || ! is_string( $meta_value ) ) {
                        return '';
                    }
                    return wp_strip_all_tags( $meta_value );
                },
            ]
        );

        // common - not deactive
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-common-css',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/____toolbar-patterns',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-container',
            [
                "render_callback"     => "boostify_blocks_block_container_render_callback",
                "ancestor"     => (($boostify_blocks_enable_disable['boostify-blocks/container'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        // common - not deactive

        if (defined('WC_PLUGIN_FILE')) :
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-sort',
                [
                    'render_callback' => 'boostify_blocks_render_sort',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/sort'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-archive-title',
                [
                    'render_callback' => 'boostify_blocks_render_archive_title',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/archive-title'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-archive-description',
                [
                    'render_callback' => 'boostify_blocks_render_archive_description',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/archive-description'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-label',
                [
                    'render_callback' => 'boostify_blocks_render_product_label',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-label'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-tabs',
                [
                    'render_callback' => 'boostify_blocks_render_product_tabs',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-tabs'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-stock',
                [
                    'render_callback' => 'boostify_blocks_render_product_stock',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-stock'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-description',
                [
                    'render_callback' => 'boostify_blocks_render_product_description',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-description'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-rating',
                [
                    'render_callback' => 'boostify_blocks_render_product_rating',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-rating'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ],
            );
            register_block_type(
                    BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-price',
                [
                    'render_callback' => 'boostify_blocks_render_product_price',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-price'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-categories',
                [
                    'render_callback' => 'boostify_blocks_render_product_categories',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-categories'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-meta',
                [
                    'render_callback' => 'boostify_blocks_render_product_meta',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-meta'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-title',
                [
                    'render_callback' => 'boostify_blocks_render_product_title',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-title'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-compare-button',
                [
                    'render_callback' => 'boostify_blocks_render_product_compare_button',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-compare-button'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-sticky-add-to-cart',
                [
                    'render_callback' => 'boostify_blocks_render_product_sticky_add_to_cart',
                    'ancestor'        => (($boostify_blocks_enable_disable['boostify-blocks/product-sticky-add-to-cart'] ?? '') !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                ]
            );
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-products',
                [
                    'attributes'      => array(
                        'uniqueId'    => array(
                            'type'      => 'string',
                            'default'   => '',
                        ),
                        'general_sortingAndFiltering' => array(
                            'type'      => 'object',
                        ),
                        'general_layout' => array(
                            'type'      => 'object',
                        ),
                        'general_content' => array(
                            'type'      => 'object',
                        ),
                        'general_featuredImage' => array(
                            'type'      => 'object',
                        ),
                        'general_addToCartBtn' => array(
                            'type'      => 'object',
                        ),
                        'general_pagination' => array(
                            'type'      => 'object',
                        ),
                        'style_title' => array(
                            'type'      => 'object',
                        ),
                        'style_featuredImage' => array(
                            'type'      => 'object',
                        ),
                        'style_price' => array(
                            'type'      => 'object',
                        ),
                        'style_layout' => array(
                            'type'      => 'object',
                        ),
                        'style_addToCardBtn' => array(
                            'type'      => 'object',
                        ),
                        'style_pagination' => array(
                            'type'      => 'object',
                        ),
                        'style_saleBadge' => array(
                            'type'      => 'object',
                        ),
                        'style_outOfStock' => array(
                            'type'      => 'object',
                        ),
                        'style_border' => array(
                            'type'      => 'object',
                        ),
                        'style_rating' => array(
                            'type'      => 'object',
                        ),
                        'style_category' => array(
                            'type'      => 'object',
                        ),
                        'style_wishlistBtn' => array(
                            'type'      => 'object',
                        ),
                        'style_quickViewBtn' => array(
                            'type'      => 'object',
                        ),
                        'style_countdownUrgency' => array(
                            'type'      => 'object',
                        ),
                        'style_dimension' => array(
                            'type'      => 'object',
                        ),
                        'style_arrowAndDots' => array(
                            'type'      => 'object',
                        ),
                        'advance_responsiveCondition' => array(
                            'type'      => 'object',
                        ),
                        'advance_zIndex' => array(
                            'type'      => 'object',
                        ),
                        'advance_motionEffect' => array(
                            'type'      => 'object',
                        ),

                    ),
                    "render_callback"     => "boostify_blocks_block_products_render_callback",
                    "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/products'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                    "view_script_handles" => []
                ]
            );

            // PRODUCT IMAGES BLOCK (Store Builder: single product template).
            register_block_type(
                BOOSTIFY_BLOCKS_BUILD_PATH . '/block-product-images',
                [
                    "render_callback"     => "boostify_blocks_block_product_images_render_callback",
                    "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/product-images'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                    "view_script_handles" => []
                ]
            );
        endif;

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-breadcrumb',
            [
                'render_callback' => 'boostify_blocks_render_breadcrumb',
                'ancestor'        => ( ( $boostify_blocks_enable_disable['boostify-blocks/breadcrumb'] ?? '' ) !== 'disabled' ) ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-heading',
            [
                "render_callback"     => "boostify_blocks_block_heading_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/heading'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-posts-grid',
       [
                    'attributes'      => array(
                        'uniqueId'    => array(
                            'type'      => 'string',
                            'default'   => '',
                        ),
                        'general_sortingAndFiltering' => array(
                            'type'      => 'object',
                        ),
                        'general_postContent' => array(
                            'type'      => 'object',
                        ),
                        'general_postMeta' => array(
                            'type'      => 'object',
                        ),
                        'general_postFeaturedImage' => array(
                            'type'      => 'object',
                        ),
                        'general_readmoreLink' => array(
                            'type'      => 'object',
                        ),
                        'general_layout' => array(
                            'type'      => 'object',
                        ),
                        'general_content' => array(
                            'type'      => 'object',
                        ),
                        'general_featuredImage' => array(
                            'type'      => 'object',
                        ),
                        'general_addToCartBtn' => array(
                            'type'      => 'object',
                        ),
                        'general_pagination' => array(
                            'type'      => 'object',
                        ),
                        'style_title' => array(
                            'type'      => 'object',
                        ),
                        'style_featuredImage' => array(
                            'type'      => 'object',
                        ),
                        'style_price' => array(
                            'type'      => 'object',
                        ),
                        'style_layout' => array(
                            'type'      => 'object',
                        ),
                        'style_addToCardBtn' => array(
                            'type'      => 'object',
                        ),
                        'style_pagination' => array(
                            'type'      => 'object',
                        ),
                        'style_saleBadge' => array(
                            'type'      => 'object',
                        ),
                        'style_border' => array(
                            'type'      => 'object',
                        ),
                        'style_rating' => array(
                            'type'      => 'object',
                        ),
                        'style_category' => array(
                            'type'      => 'object',
                        ),
                        'style_wishlistBtn' => array(
                            'type'      => 'object',
                        ),
                        'style_quickViewBtn' => array(
                            'type'      => 'object',
                        ),
                        'advance_responsiveCondition' => array(
                            'type'      => 'object',
                        ),
                        'advance_zIndex' => array(
                            'type'      => 'object',
                        ),
                        'advance_motionEffect' => array(
                            'type'      => 'object',
                        ),

                    ),
                    "render_callback"     => "boostify_blocks_block_posts_grid_render_callback",
                    "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/posts-grid'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                    "view_script_handles" => []
                ]
        );

        // FORM
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-form',
            [
                "render_callback"     => "boostify_blocks_block_form_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/form'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        // FORM CHILD BLOCKS
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-input',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-email',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-phone',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-textarea',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-checkbox',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-radio',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-url',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-select',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-toggle',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-date',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-accept',
            []
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-hidden',
            []
        );
        // END FORM CHILD BLOCKS

        // TESTIMONIALS (SWIPER) BLOCK
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-testimonials-swiper',
            [
                "render_callback"     => "boostify_blocks_block_testimonials_swiper_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/testimonials-swiper'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-buttons',
            [
                "render_callback"     => "boostify_blocks_block_buttons_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/buttons'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        // BUTTON CHILD
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-button',
            [
                "render_callback"     => "boostify_blocks_block_button_render_callback",
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-faq',
            [
                "render_callback"     => "boostify_blocks_block_faq_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/faq'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        // FAQ CHILD
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-faq-child',
            [
                "view_script_handles" => []
            ]
        );

        // ACCORDION
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-accordion',
            [
                "render_callback"     => "boostify_blocks_block_accordion_render_callback",
                "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/accordion'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        // ACCORDION ITEM
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-accordion-item',
            [
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-team',
            [
                "render_callback"     => "boostify_blocks_block_team_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/team'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-icon-box',
            [
                "render_callback"     => "boostify_blocks_block_icon_box_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/icon-box'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-image',
            [
                "render_callback"     => "boostify_blocks_block_image_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/image'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-map',
            [
                "render_callback"     => "boostify_blocks_block_map_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/map'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        // tabs blocks
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-tabs',
            [
                "render_callback"     => "boostify_blocks_block_tabs_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/tabs'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-tab-child',
            [
                "render_callback"     => "boostify_blocks_block_tab_child_render_callback",
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-countdown',
            [
                "render_callback"     => "boostify_blocks_block_countdown_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/countdown'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-counter',
            [
                "render_callback"     => "boostify_blocks_block_counter_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/counter'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-icon-list',
            [
                "render_callback"     => "boostify_blocks_block_icon_list_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/icon-list'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        // ICON CHILD
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-icon-child',
            [
                "render_callback"     => "boostify_blocks_block_icon_child_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/icon'] ?? "") !== 'disabled')  ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        
        // ICON BLOCK
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-icon',
            [
                "render_callback"     => "boostify_blocks_block_icon_render_callback",
                "ancestor"              => (($boostify_blocks_enable_disable['boostify-blocks/boostify-icon'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        // NAV MENU BLOCK (dynamic, Interactivity API)
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-nav-menu',
            [
                "render_callback"     => "boostify_blocks_block_nav_menu_render_callback",
                "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/nav-menu'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );

        // SLIDER (SWIPER) BLOCK
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-slider-swiper',
            [
                "render_callback"     => "boostify_blocks_block_slider_swiper_render_callback",
                "ancestor"            => (($boostify_blocks_enable_disable['boostify-blocks/slider-swiper'] ?? "") !== 'disabled') ? null : BOOSTIFY_BLOCKS_UNIQUE_NAME,
                "view_script_handles" => []
            ]
        );
        // SLIDER (SWIPER) CHILD
        register_block_type(
            BOOSTIFY_BLOCKS_BUILD_PATH . '/block-slider-swiper-child',
            [
                "view_script_handles" => []
            ]
        );
    }
}
