import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import save from "./Save";
import attributes from "./attributes";
import metadata from "./block.json";
import { isStoreBuilderTemplate } from "../utils/storeBuilderContext";
import "./style.scss";

const archiveTitleIcon = (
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
			d="M4 6.5h16M4 12h10M4 17.5h13"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.75"
			strokeLinecap="round"
		/>
		<path
			d="M17.5 11.5l2.5 2.5-2.5 2.5"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.75"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	icon: archiveTitleIcon,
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
