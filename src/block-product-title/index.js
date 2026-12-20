import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import attributes from "./attributes";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const productTitleIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
		aria-hidden="true"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<path
			d="M4.75 5.75h6.17a1.5 1.5 0 0 1 1.06.44l7.08 7.08a1.5 1.5 0 0 1 0 2.12l-3.67 3.67a1.5 1.5 0 0 1-2.12 0L6.19 11.98a1.5 1.5 0 0 1-.44-1.06V5.75Z"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinejoin="round"
		/>
		<circle cx="9" cy="9" r="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
	</svg>
);

// Keep WordPress style supports on the server for older Product Title blocks.
registerBlockType(metadata.name, {
	icon: productTitleIcon,
	supports: {
		html: false,
		anchor: true,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save,
	deprecated: deprecated,
	attributes,
});
