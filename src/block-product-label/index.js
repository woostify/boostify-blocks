import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";
import "./editor.scss";

const productLabelIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<path d="M12.00 3.00L14.26 5.06L17.29 4.72L17.91 7.71L20.56 9.22L19.30 12.00L20.56 14.78L17.91 16.29L17.29 19.28L14.26 18.94L12.00 21.00L9.74 18.94L6.71 19.28L6.09 16.29L3.44 14.78L4.70 12.00L3.44 9.22L6.09 7.71L6.71 4.72L9.74 5.06z" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
		<path d="M14.5 9.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
		<circle cx="9.6" cy="9.8" r="0.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<circle cx="14.4" cy="14.2" r="0.6" fill="none" stroke="currentColor" strokeWidth="1.5" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: productLabelIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save: () => null,
});
