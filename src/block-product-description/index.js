import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const productDescriptionIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
	>
		{/* fill="none" on each shape: editor CSS sets `svg { fill: currentColor }`, which overrides the <svg> attribute. */}
		<rect x="4.75" y="3.75" width="14.5" height="16.5" rx="1.25" fill="none" stroke="currentColor" strokeWidth="1.5" />
		<path d="M8 8.25h8M8 12h8M8 15.75h4.5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
	</svg>
);

registerBlockType(metadata.name, {
	icon: productDescriptionIcon,
	supports: {
		...metadata.supports,
		// Needs a product: only offered while editing a single product template.
		inserter: isStoreBuilderTemplate("single_product"),
	},
	edit: Edit,
	save: () => null,
});
