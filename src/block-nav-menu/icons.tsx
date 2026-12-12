import React from "react";

// Keep the SVG markup in sync with boostify_blocks_nav_menu_icon() in
// includes/wcb-render-callback-for-block-nav-menu.php.

export const IconHamburger = () => (
	<svg
		className="wcb-nav-menu__svg"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d="M4 6h16M4 12h16M4 18h16"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			fill="none"
		/>
	</svg>
);

export const IconClose = () => (
	<svg
		className="wcb-nav-menu__svg"
		width="24"
		height="24"
		viewBox="0 0 24 24"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d="M6 6l12 12M18 6L6 18"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			fill="none"
		/>
	</svg>
);

export const IconChevron = () => (
	<svg
		className="wcb-nav-menu__svg wcb-nav-menu__chevron"
		width="12"
		height="12"
		viewBox="0 0 12 12"
		aria-hidden="true"
		focusable="false"
	>
		<path
			d="M2.5 4.5L6 8l3.5-3.5"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
			fill="none"
		/>
	</svg>
);
