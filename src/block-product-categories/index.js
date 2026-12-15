import { registerBlockType } from "@wordpress/blocks";
import attributes from "./attributes";
import metadata from "./block.json";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import "./style.scss";

const productCategoriesIcon = (
	<svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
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
	edit: Edit,
	save,
	deprecated: deprecated,
});
