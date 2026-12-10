import { registerBlockType } from "@wordpress/blocks";
import Edit from "./Edit";
import metadata from "./block.json";
import "./style.scss";

registerBlockType(metadata.name, {
	edit: Edit,
	save: () => null,
});
