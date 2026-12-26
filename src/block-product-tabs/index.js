import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";
import "./editor.scss";

const productTabsIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<path d="M3.75 8.75V5a1.25 1.25 0 0 1 1.25-1.25h4.5A1.25 1.25 0 0 1 10.75 5v3.75" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
		<path d="M10.75 8.75h9.5v10a1.25 1.25 0 0 1-1.25 1.25H5a1.25 1.25 0 0 1-1.25-1.25v-10h7" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
		<path d="M13.25 6.25h4" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
		<path d="M7.5 13h9M7.5 16.25h6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: productTabsIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save: () => null,
});
