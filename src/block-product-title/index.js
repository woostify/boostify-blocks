import { registerBlockType } from "@wordpress/blocks";
import { tag } from "@wordpress/icons";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import attributes from "./attributes";
import metadata from "./block.json";
import "./style.scss";

// Keep WordPress style supports on the server for older Product Title blocks.
registerBlockType(metadata.name, {
	icon: tag,
	supports: { html: false, anchor: true },
	edit: Edit,
	save,
	deprecated: deprecated,
	attributes,
});
