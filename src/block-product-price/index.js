import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import attributes from "./attributes";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const productPriceIcon = (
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
		<circle cx="12" cy="12" r="8.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path
			d="M12 7v10M14.75 9.5c0-1.1-1.23-1.75-2.75-1.75S9.25 8.4 9.25 9.5s1.23 1.75 2.75 2 2.75.9 2.75 2-1.23 1.75-2.75 1.75-2.75-.65-2.75-1.75"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	icon: productPriceIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save,
	deprecated: deprecated,
	attributes,
});
