import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const productMetaIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<circle cx="5.5" cy="6.5" r="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<circle cx="5.5" cy="12" r="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<circle cx="5.5" cy="17.5" r="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path d="M10 6.5h9.25M10 12h9.25M10 17.5h6" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: productMetaIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save: () => null,
});
