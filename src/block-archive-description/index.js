import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import save from "./Save";
import attributes from "./attributes";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const archiveDescriptionIcon = (
	<svg
		width="24"
		height="24"
		viewBox="0 0 24 24"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		className="wcb-block-editor-block-icon"
		aria-hidden="true"
	>
		<path
			d="M4 6h16M4 10.5h16M4 15h12M4 19.5h8"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.75"
			strokeLinecap="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	icon: archiveDescriptionIcon,
	supports: {
		html: false,
		anchor: true,
		// Needs a shop/archive template: only offered while editing a Store Builder shop template.
		inserter: isStoreBuilderTemplate("shop"),
	},
	edit: Edit,
	save,
	attributes,
});
