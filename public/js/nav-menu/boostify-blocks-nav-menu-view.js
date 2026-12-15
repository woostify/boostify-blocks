/**
 * Nav Menu block — WordPress Interactivity API store (front end).
 *
 * Markup: includes/wcb-render-callback-for-block-nav-menu.php.
 *
 * Context:
 *   Root <nav>:          { menu: { isOpen }, submenus: { [itemId]: bool } }
 *   <li> with children:  { itemId }
 *
 * All shared state lives in objects of the root context, so nested elements
 * only mutate inherited objects (never re-assign inherited keys).
 *
 * - Desktop: dropdowns open on hover (CSS) or with the chevron button
 *   (click mode / keyboard / touch). Clicking outside or pressing Escape
 *   closes them.
 * - Off-canvas (below the breakpoint set on the block): the hamburger opens a
 *   drawer from the left, submenus become an accordion, focus is trapped in
 *   the drawer and page scroll is locked.
 *
 * @package Boostify Blocks
 */

import { store, getContext, getElement } from '@wordpress/interactivity';

const NAMESPACE = 'boostify-blocks/nav-menu';
const FOCUSABLE =
	'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])';

const getWrap = ( el ) => el?.closest?.( '.wcb-nav-menu__wrap' ) || null;

/** True when the element is rendered (not display:none, not in a hidden drawer). */
const isShown = ( el ) =>
	!! el && !! ( el.offsetWidth || el.offsetHeight || el.getClientRects().length );

/** IDs of the open-able <li> that contain the element (closest first). */
const getAncestorItemIds = ( el, wrap ) => {
	const ids = [];
	let li = el?.closest?.( 'li[data-wcb-item-id]' );
	while ( li && wrap?.contains( li ) ) {
		ids.push( String( li.dataset.wcbItemId ) );
		li = li.parentElement?.closest( 'li[data-wcb-item-id]' );
	}
	return ids;
};

/** Closes every open submenu except the given item IDs. */
const closeSubmenusExcept = ( submenus, keepIds = [] ) => {
	Object.keys( submenus ).forEach( ( id ) => {
		if ( submenus[ id ] && ! keepIds.includes( String( id ) ) ) {
			submenus[ id ] = false;
		}
	} );
};

const hasOpenSubmenu = ( submenus ) =>
	Object.keys( submenus ).some( ( id ) => submenus[ id ] );

store( NAMESPACE, {
	state: {
		get isSubmenuOpen() {
			const ctx = getContext();
			return !! ctx.submenus?.[ ctx.itemId ];
		},
		get dialogRole() {
			return getContext().menu.isOpen ? 'dialog' : null;
		},
		get ariaModal() {
			return getContext().menu.isOpen ? 'true' : null;
		},
	},

	actions: {
		openMenu() {
			const ctx = getContext();
			const { ref } = getElement();
			ctx.menu.isOpen = true;

			const wrap = getWrap( ref );
			window.requestAnimationFrame( () => {
				wrap?.querySelector( '.wcb-nav-menu__close' )?.focus();
			} );
		},

		closeMenu() {
			const ctx = getContext();
			if ( ! ctx.menu.isOpen ) {
				return;
			}
			ctx.menu.isOpen = false;
			getWrap( getElement().ref )
				?.querySelector( '.wcb-nav-menu__toggle' )
				?.focus();
		},

		toggleSubmenu() {
			const ctx = getContext();
			const id = String( ctx.itemId );
			const willOpen = ! ctx.submenus[ id ];

			// Desktop dropdowns: only one branch open at a time.
			if ( willOpen && ! ctx.menu.isOpen ) {
				const { ref } = getElement();
				closeSubmenusExcept(
					ctx.submenus,
					getAncestorItemIds( ref, getWrap( ref ) )
				);
			}
			ctx.submenus[ id ] = willOpen;
		},

		handleLinkClick() {
			// Same-page anchors (#section) would leave the drawer open.
			const ctx = getContext();
			if ( ctx.menu.isOpen ) {
				ctx.menu.isOpen = false;
			}
		},

		handleDocumentClick( event ) {
			const ctx = getContext();
			if ( ctx.menu.isOpen || ! hasOpenSubmenu( ctx.submenus ) ) {
				return;
			}
			const wrap = getElement().ref;
			const keep = wrap.contains( event.target )
				? getAncestorItemIds( event.target, wrap )
				: [];
			closeSubmenusExcept( ctx.submenus, keep );
		},

		handleFocusout( event ) {
			// Keyboard users tabbing out of the menu close its dropdowns.
			const ctx = getContext();
			const wrap = getElement().ref;
			if ( ctx.menu.isOpen || ! event.relatedTarget ) {
				return;
			}
			if ( ! wrap.contains( event.relatedTarget ) ) {
				closeSubmenusExcept( ctx.submenus );
			}
		},

		handleKeydown( event ) {
			const ctx = getContext();
			const wrap = getElement().ref;

			if ( event.key === 'Escape' ) {
				if ( ctx.menu.isOpen ) {
					ctx.menu.isOpen = false;
					closeSubmenusExcept( ctx.submenus );
					wrap.querySelector( '.wcb-nav-menu__toggle' )?.focus();
					return;
				}
				if ( wrap.contains( event.target ) ) {
					// Close the closest open submenu and return focus to its button.
					const [ closestId, ...ancestors ] = getAncestorItemIds(
						event.target,
						wrap
					).filter( ( id ) => ctx.submenus[ id ] );
					if ( closestId ) {
						ctx.submenus[ closestId ] = false;
						wrap.querySelector(
							`li[data-wcb-item-id="${ closestId }"] > .wcb-nav-menu__row > .wcb-nav-menu__submenu-toggle`
						)?.focus();
					}
					if ( ! closestId && ancestors.length === 0 ) {
						closeSubmenusExcept( ctx.submenus );
					}
				}
				return;
			}

			// Focus trap inside the open drawer.
			if ( event.key === 'Tab' && ctx.menu.isOpen ) {
				const panel = wrap.querySelector( '.wcb-nav-menu__panel' );
				const focusables = Array.from(
					panel?.querySelectorAll( FOCUSABLE ) || []
				).filter( isShown );
				if ( ! focusables.length ) {
					return;
				}
				const first = focusables[ 0 ];
				const last = focusables[ focusables.length - 1 ];
				const active = wrap.ownerDocument.activeElement;

				if ( event.shiftKey && ( active === first || ! panel.contains( active ) ) ) {
					event.preventDefault();
					last.focus();
				} else if ( ! event.shiftKey && ( active === last || ! panel.contains( active ) ) ) {
					event.preventDefault();
					first.focus();
				}
			}
		},

		handleResize() {
			// Growing past the breakpoint hides the hamburger: close the drawer.
			const ctx = getContext();
			if ( ! ctx.menu.isOpen ) {
				return;
			}
			const toggle = getElement().ref.querySelector( '.wcb-nav-menu__toggle' );
			if ( ! isShown( toggle ) ) {
				ctx.menu.isOpen = false;
			}
		},
	},

	callbacks: {
		syncScrollLock() {
			const ctx = getContext();
			document.documentElement.classList.toggle(
				'wcb-nav-menu-is-open',
				!! ctx.menu.isOpen
			);
		},
	},
} );

