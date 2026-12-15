<?php
/**
 * Nav Menu block — server render.
 *
 * Built like WooCommerce's interactive blocks: the block is dynamic (Save
 * only stores the wrapper + attributes), the markup is rendered here with
 * Interactivity API directives, and the store lives in
 * public/js/nav-menu/boostify-blocks-nav-menu-view.js (script module).
 *
 * Menu source: a classic menu (Appearance → Menus) picked in the block, or
 * the menu assigned to the "primary" theme location when none is picked.
 *
 * @package Boostify_Blocks
 */

if ( ! defined( 'ABSPATH' ) ) {
	exit;
}

/** Deepest submenu level rendered (top level = 0). */
if ( ! defined( 'BOOSTIFY_BLOCKS_NAV_MENU_MAX_DEPTH' ) ) {
	define( 'BOOSTIFY_BLOCKS_NAV_MENU_MAX_DEPTH', 5 );
}

if ( ! function_exists( 'boostify_blocks_nav_menu_get_general' ) ) :
	/**
	 * General settings merged with their defaults and validated.
	 *
	 * @param array $attributes Block attributes.
	 * @return array
	 */
	function boostify_blocks_nav_menu_get_general( $attributes ) {
		$general = isset( $attributes['general_menu'] ) && is_array( $attributes['general_menu'] ) ? $attributes['general_menu'] : array();
		$general = wp_parse_args(
			$general,
			array(
				'menuId'          => 0,
				'layout'          => 'horizontal',
				'submenuOpenOn'   => 'hover',
				'overlay'         => 'tablet',
				'showSubmenuIcon' => true,
				'showTitle'       => true,
				'title'           => '',
				'drawerTitle'     => '',
			)
		);

		$general['menuId']        = absint( $general['menuId'] );
		$general['layout']        = 'vertical' === $general['layout'] ? 'vertical' : 'horizontal';
		$general['submenuOpenOn'] = 'click' === $general['submenuOpenOn'] ? 'click' : 'hover';
		$general['overlay']       = in_array( $general['overlay'], array( 'tablet', 'mobile', 'always', 'never' ), true ) ? $general['overlay'] : 'tablet';
		$general['title']         = is_string( $general['title'] ) ? $general['title'] : '';
		$general['drawerTitle']   = is_string( $general['drawerTitle'] ) ? $general['drawerTitle'] : '';

		return $general;
	}
endif;

if ( ! function_exists( 'boostify_blocks_nav_menu_get_modifier_classes' ) ) :
	/**
	 * Wrapper modifier classes. Mirrors getNavMenuModifierClasses() in
	 * src/block-nav-menu/MenuPreview.tsx.
	 *
	 * @param array $general Validated general settings.
	 * @return string[]
	 */
	function boostify_blocks_nav_menu_get_modifier_classes( $general ) {
		$classes = array(
			'wcb-nav-menu--' . $general['layout'],
			'wcb-nav-menu--open-on-' . $general['submenuOpenOn'],
			'wcb-nav-menu--overlay-' . $general['overlay'],
		);
		if ( empty( $general['showSubmenuIcon'] ) || 'false' === $general['showSubmenuIcon'] ) {
			$classes[] = 'wcb-nav-menu--no-submenu-icon';
		}
		return $classes;
	}
endif;

if ( ! function_exists( 'boostify_blocks_nav_menu_resolve_menu_id' ) ) :
	/**
	 * Picked menu, or the menu of the "primary" theme location.
	 *
	 * @param int $menu_id Menu (nav_menu term) ID from the block.
	 * @return int 0 when no menu is available.
	 */
	function boostify_blocks_nav_menu_resolve_menu_id( $menu_id ) {
		if ( $menu_id && is_nav_menu( $menu_id ) ) {
			return (int) $menu_id;
		}

		/**
		 * Theme location used when the block has no menu picked.
		 *
		 * @param string $location Theme location slug.
		 */
		$location  = apply_filters( 'boostify_blocks_nav_menu_default_location', 'primary' );
		$locations = get_nav_menu_locations();

		return ! empty( $locations[ $location ] ) ? (int) $locations[ $location ] : 0;
	}
endif;

if ( ! function_exists( 'boostify_blocks_nav_menu_build_tree' ) ) :
	/**
	 * Groups menu items by parent. Mirrors buildMenuTree() in
	 * src/block-nav-menu/menuTree.ts: items whose parent is missing are
	 * placed at the top level.
	 *
	 * @param WP_Post[] $items Menu items (already sorted by menu_order).
	 * @return array<int, WP_Post[]> Items keyed by parent item ID (0 = top level).
	 */
	function boostify_blocks_nav_menu_build_tree( $items ) {
		$ids = array();
		foreach ( $items as $item ) {
			$ids[ (int) $item->ID ] = true;
		}

		$by_parent = array();
		foreach ( $items as $item ) {
			$parent = (int) $item->menu_item_parent;
			if ( ! isset( $ids[ $parent ] ) ) {
				$parent = 0;
			}
			$by_parent[ $parent ][] = $item;
		}

		return $by_parent;
	}
endif;

if ( ! function_exists( 'boostify_blocks_nav_menu_icon' ) ) :
	/**
	 * Inline SVG icons. Keep in sync with src/block-nav-menu/icons.tsx.
	 *
	 * @param string $name hamburger | close | chevron.
	 * @return string Trusted SVG markup.
	 */
	function boostify_blocks_nav_menu_icon( $name ) {
		switch ( $name ) {
			case 'hamburger':
				return '<svg class="wcb-nav-menu__svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>';
			case 'close':
				return '<svg class="wcb-nav-menu__svg" width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>';
			case 'chevron':
				return '<svg class="wcb-nav-menu__svg wcb-nav-menu__chevron" width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M2.5 4.5L6 8l3.5-3.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>';
		}
		return '';
	}
endif;

if ( ! function_exists( 'boostify_blocks_nav_menu_render_items' ) ) :
	/**
	 * Renders one level of the menu (recursive).
	 *
	 * @param array<int, WP_Post[]> $by_parent Items keyed by parent ID.
	 * @param int                   $parent_id Parent item ID (0 = top level).
	 * @param int                   $depth     Current depth.
	 * @return string HTML.
	 */
	function boostify_blocks_nav_menu_render_items( $by_parent, $parent_id = 0, $depth = 0 ) {
		if ( empty( $by_parent[ $parent_id ] ) ) {
			return '';
		}

		$list_class = 0 === $depth ? 'wcb-nav-menu__list' : 'wcb-nav-menu__submenu';
		$html       = '<ul class="' . esc_attr( $list_class ) . '">';

		foreach ( $by_parent[ $parent_id ] as $item ) {
			$item_id      = (int) $item->ID;
			$has_children = ! empty( $by_parent[ $item_id ] ) && $depth < BOOSTIFY_BLOCKS_NAV_MENU_MAX_DEPTH;
			$item_classes = array( 'wcb-nav-menu__item' );

			foreach ( (array) $item->classes as $class ) {
				$class = sanitize_html_class( $class );
				if ( '' !== $class ) {
					$item_classes[] = $class;
				}
			}
			if ( $has_children ) {
				$item_classes[] = 'has-children';
			}

			$is_current = in_array( 'current-menu-item', (array) $item->classes, true );
			$title      = wp_kses_post( $item->title );
			$plain      = wp_strip_all_tags( $item->title );

			$li_attrs = ' class="' . esc_attr( implode( ' ', array_unique( $item_classes ) ) ) . '"';
			if ( $has_children ) {
				$li_attrs .= ' data-wcb-item-id="' . esc_attr( $item_id ) . '"';
				$li_attrs .= ' ' . wp_interactivity_data_wp_context( array( 'itemId' => $item_id ) );
				$li_attrs .= ' data-wp-class--is-submenu-open="state.isSubmenuOpen"';
			}

			// Link attributes.
			$link_attrs = ' class="wcb-nav-menu__link" href="' . esc_url( $item->url ? $item->url : '#' ) . '"';
			if ( ! empty( $item->target ) ) {
				$link_attrs .= ' target="' . esc_attr( $item->target ) . '"';
			}
			$rel = trim( (string) $item->xfn );
			if ( '_blank' === $item->target && false === strpos( $rel, 'noopener' ) ) {
				$rel = trim( $rel . ' noopener' );
			}
			if ( '' !== $rel ) {
				$link_attrs .= ' rel="' . esc_attr( $rel ) . '"';
			}
			if ( ! empty( $item->attr_title ) ) {
				$link_attrs .= ' title="' . esc_attr( $item->attr_title ) . '"';
			}
			if ( $is_current ) {
				$link_attrs .= ' aria-current="page"';
			}
			$link_attrs .= ' data-wp-on--click="actions.handleLinkClick"';

			$html .= '<li' . $li_attrs . '>';
			$html .= '<div class="wcb-nav-menu__row">';
			$html .= '<a' . $link_attrs . '>' . $title . '</a>';

			if ( $has_children ) {
				$html .= sprintf(
					'<button type="button" class="wcb-nav-menu__submenu-toggle" aria-expanded="false" aria-label="%1$s" data-wp-bind--aria-expanded="state.isSubmenuOpen" data-wp-on--click="actions.toggleSubmenu">%2$s</button>',
					/* translators: %s: menu item title. */
					esc_attr( sprintf( __( '%s submenu', 'boostify-blocks' ), $plain ) ),
					boostify_blocks_nav_menu_icon( 'chevron' ) // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG.
				);
			}

			$html .= '</div>';

			if ( $has_children ) {
				$html .= boostify_blocks_nav_menu_render_items( $by_parent, $item_id, $depth + 1 );
			}

			$html .= '</li>';
		}

		return $html . '</ul>';
	}
endif;

/**
 * Render callback of boostify-blocks/nav-menu.
 *
 * @param array  $attributes Block attributes.
 * @param string $content    Saved markup (wrapper only).
 * @return string
 */
function boostify_blocks_block_nav_menu_render_callback( $attributes, $content ) {
	$general = boostify_blocks_nav_menu_get_general( $attributes );
	$menu_id = boostify_blocks_nav_menu_resolve_menu_id( $general['menuId'] );
	$items   = $menu_id ? wp_get_nav_menu_items( $menu_id, array( 'update_post_term_cache' => false ) ) : array();

	if ( empty( $items ) || ! is_array( $items ) ) {
		return '';
	}

	// Drop items whose object was deleted, then add current-menu-* classes.
	$items = array_values(
		array_filter(
			$items,
			static function ( $item ) {
				return empty( $item->_invalid );
			}
		)
	);
	if ( function_exists( '_wp_menu_item_classes_by_context' ) ) {
		_wp_menu_item_classes_by_context( $items );
	}

	/**
	 * Filters the menu items rendered by the Nav Menu block.
	 *
	 * @param WP_Post[] $items      Menu items.
	 * @param int       $menu_id    Menu ID.
	 * @param array     $attributes Block attributes.
	 */
	$items = apply_filters( 'boostify_blocks_nav_menu_items', $items, $menu_id, $attributes );
	if ( empty( $items ) ) {
		return '';
	}

	boostify_blocks_enqueue_script_block_commoncss_frontend_styles();
	if ( function_exists( 'wp_enqueue_script_module' ) ) {
		wp_enqueue_script_module(
			'boostify-blocks-nav-menu-view',
			plugin_dir_url( BOOSTIFY_BLOCKS_FILE ) . 'public/js/nav-menu/boostify-blocks-nav-menu-view.js',
			array( '@wordpress/interactivity' ),
			BOOSTIFY_BLOCKS_VERSION
		);
	}

	$unique_id = isset( $attributes['uniqueId'] ) ? sanitize_html_class( $attributes['uniqueId'] ) : '';

	// Keep classes / anchor that Gutenberg saved on the wrapper (same approach as the products block).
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
		array( 'wcb-cm', 'wcb-update-div', 'wp-block-boostify-blocks-nav-menu', 'wcb-nav-menu__wrap', $unique_id ),
		boostify_blocks_nav_menu_get_modifier_classes( $general ),
		$responsive_classes,
		explode( ' ', (string) ( $attributes['className'] ?? '' ) ),
		explode( ' ', $saved_classes ),
		! empty( $attributes['align'] ) ? array( 'align' . $attributes['align'] ) : array()
	);
	$class_list = array_unique( array_filter( array_map( 'trim', $class_list ) ) );

	$anchor_id    = ! empty( $saved_id ) ? $saved_id : ( $attributes['anchor'] ?? '' );
	$drawer_id    = wp_unique_id( 'wcb-nav-menu-drawer-' );
	$menu_object  = wp_get_nav_menu_object( $menu_id );
	$nav_label    = $menu_object && ! empty( $menu_object->name ) ? $menu_object->name : __( 'Menu', 'boostify-blocks' );
	$drawer_title = '' !== $general['drawerTitle'] ? $general['drawerTitle'] : __( 'Menu', 'boostify-blocks' );
	$by_parent    = boostify_blocks_nav_menu_build_tree( $items );

	$json = ! empty( $unique_id ) ? wp_json_encode( $attributes ) : '';

	ob_start();
	?>
	<nav
		class="<?php echo esc_attr( implode( ' ', $class_list ) ); ?>"
		data-uniqueid="<?php echo esc_attr( $unique_id ); ?>"
		<?php echo ! empty( $anchor_id ) ? 'id="' . esc_attr( $anchor_id ) . '"' : ''; ?>
		aria-label="<?php echo esc_attr( $nav_label ); ?>"
		data-wp-interactive="boostify-blocks/nav-menu"
		<?php
		echo wp_interactivity_data_wp_context( // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped by core.
			array(
				'menu'     => array( 'isOpen' => false ),
				'submenus' => (object) array(),
			)
		);
		?>
		data-wp-class--is-menu-open="context.menu.isOpen"
		data-wp-watch="callbacks.syncScrollLock"
		data-wp-on-document--keydown="actions.handleKeydown"
		data-wp-on-document--click="actions.handleDocumentClick"
		data-wp-on-window--resize="actions.handleResize"
		data-wp-on--focusout="actions.handleFocusout"
	>
		<div data-wcb-global-styles="<?php echo esc_attr( $unique_id ); ?>"></div>
		<pre data-wcb-block-attrs="<?php echo esc_attr( $unique_id ); ?>" style="display: none;"><?php echo esc_html( $json ); ?></pre>

		<div class="wcb-nav-menu__inner">
			<?php if ( 'never' !== $general['overlay'] ) : ?>
				<button
					type="button"
					class="wcb-nav-menu__toggle"
					aria-controls="<?php echo esc_attr( $drawer_id ); ?>"
					aria-expanded="false"
					data-wp-bind--aria-expanded="context.menu.isOpen"
					data-wp-on--click="actions.openMenu"
				>
					<?php echo boostify_blocks_nav_menu_icon( 'hamburger' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG. ?>
					<span class="screen-reader-text"><?php esc_html_e( 'Open menu', 'boostify-blocks' ); ?></span>
				</button>
			<?php endif; ?>

			<div class="wcb-nav-menu__drawer" id="<?php echo esc_attr( $drawer_id ); ?>">
				<div class="wcb-nav-menu__backdrop" data-wp-on--click="actions.closeMenu"></div>
				<div
					class="wcb-nav-menu__panel"
					aria-label="<?php echo esc_attr( $drawer_title ); ?>"
					data-wp-bind--role="state.dialogRole"
					data-wp-bind--aria-modal="state.ariaModal"
				>
					<div class="wcb-nav-menu__panel-header">
						<span class="wcb-nav-menu__panel-title"><?php echo esc_html( $drawer_title ); ?></span>
						<button
							type="button"
							class="wcb-nav-menu__close"
							aria-label="<?php esc_attr_e( 'Close menu', 'boostify-blocks' ); ?>"
							data-wp-on--click="actions.closeMenu"
						>
							<?php echo boostify_blocks_nav_menu_icon( 'close' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG. ?>
						</button>
					</div>

					<?php if ( 'vertical' === $general['layout'] && ! empty( $general['showTitle'] ) ) : ?>
						<div class="wcb-nav-menu__title">
							<?php echo boostify_blocks_nav_menu_icon( 'hamburger' ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- static SVG. ?>
							<span><?php echo esc_html( '' !== $general['title'] ? $general['title'] : __( 'Categories', 'boostify-blocks' ) ); ?></span>
						</div>
					<?php endif; ?>

					<?php echo boostify_blocks_nav_menu_render_items( $by_parent ); // phpcs:ignore WordPress.Security.EscapeOutput.OutputNotEscaped -- escaped while building. ?>
				</div>
			</div>
		</div>
	</nav>
	<?php
	return ob_get_clean();
}
