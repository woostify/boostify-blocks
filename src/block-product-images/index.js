/**
 * Product Images block (Store Builder → single product template).
 *
 * Dynamic block: Save only stores the wrapper; the featured image and gallery
 * of the current product are rendered in PHP
 * (includes/wcb-render-callback-for-block-product-images.php) with the Woostify
 * theme's gallery markup, so the theme's slider, zoom, lightbox, video and
 * variation-image scripts run on it.
 */
import { registerBlockType } from "@wordpress/blocks";
import "./style.scss";
import Edit from "./Edit";
import save from "./Save";
import metadata from "./block.json";
import attributes from "./attributes";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";

const productImagesIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<rect x="7.75" y="3.75" width="12.5" height="12.5" rx="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path d="M7.75 13l3-3 3.5 3.5 2-2 4 4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
		<path d="M4.75 7.75v10.5c0 .55.45 1 1 1h10.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: productImagesIcon,
	edit: Edit,
	save,
	attributes,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
});
