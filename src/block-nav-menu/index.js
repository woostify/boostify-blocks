/**
 * Nav Menu block: renders a classic WordPress menu (Appearance → Menus).
 *
 * Dynamic block (WooCommerce-style): Save only stores the wrapper, the menu
 * markup is rendered in PHP (includes/wcb-render-callback-for-block-nav-menu.php)
 * and made interactive by the Interactivity API store in
 * public/js/nav-menu/boostify-blocks-nav-menu-view.js.
 */
import { registerBlockType } from "@wordpress/blocks";
import "./style.scss";
import Edit from "./Edit";
import save from "./Save";
import metadata from "./block.json";
import attributes from "./attributes";

const navMenuIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		<path
			d="M3.75 6.75h16.5M3.75 12h10.5M3.75 17.25h16.5"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
		/>
		<path
			d="M17.25 10.5L18.75 12l1.5-1.5"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	icon: navMenuIcon,
	edit: Edit,
	save,
	attributes,
});
