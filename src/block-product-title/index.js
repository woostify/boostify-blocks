import { registerBlockType } from "@wordpress/blocks";
import { tag } from "@wordpress/icons";
import Edit from "./Edit";
import metadata from "./block.json";
import "./style.scss";

// WordPress provides the metadata and preserves server-side support for saved styles.
registerBlockType(metadata.name, {
	icon: tag,
	supports: { html: false, anchor: true },
	edit: Edit,
	save: () => null,
});
