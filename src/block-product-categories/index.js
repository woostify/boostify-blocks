import { registerBlockType } from "@wordpress/blocks";
import attributes from "./attributes";
import metadata from "./block.json";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const productCategoriesIcon = (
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
			d="M4.75 5.75h4.5l2 2h8a1 1 0 0 1 1 1v9.5a1 1 0 0 1-1 1H4.75a1 1 0 0 1-1-1V6.75a1 1 0 0 1 1-1Z"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	...metadata,
	icon: productCategoriesIcon,
	attributes,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save,
	deprecated: deprecated,
});
