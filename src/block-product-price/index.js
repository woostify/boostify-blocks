import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import save from "./Save";
import deprecated from "./deprecated";
import attributes from "./attributes";
import metadata from "./block.json";
import "./style.scss";

registerBlockType(metadata.name, {
	edit: Edit,
	save,
	deprecated: deprecated,
	attributes,
});
