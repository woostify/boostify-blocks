import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";
import "./editor.scss";

const stickyAddToCartIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<rect x="3.75" y="3.75" width="16.5" height="16.5" rx="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path d="M3.75 15.25h16.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path d="M6.5 17.75h4M14 17.75h3.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: stickyAddToCartIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save: () => null,
});
