import { registerBlockType } from "@wordpress/blocks";
import attributes from "./attributes";
import metadata from "./block.json";
import Edit from "./Edit";
import save from "./Save";
import "./style.scss";

const breadcrumbIcon = (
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
			d="M3.75 12h4m1.5-2.75L11.75 12l-2.5 2.75M13.5 12h1.75m1.5-2.75L19.25 12l-2.5 2.75"
			fill="none"
			stroke="currentColor"
			strokeWidth="1.5"
			strokeLinecap="round"
			strokeLinejoin="round"
		/>
	</svg>
);

registerBlockType(metadata.name, {
	...metadata,
	icon: breadcrumbIcon,
	attributes,
	edit: Edit,
	save,
});
