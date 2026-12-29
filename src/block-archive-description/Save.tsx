import { useBlockProps } from "@wordpress/block-editor";
import { getBlockType } from "@wordpress/blocks";
import metadata from "./block.json";
import SaveCommon from "../components/SaveCommon";
import type { ArchiveDescriptionAttributes } from "./attributes";

// Save the style metadata only. PHP resolves the active archive description.
export default function save({
	attributes,
}: {
	attributes: ArchiveDescriptionAttributes;
}) {
	const blockProps = useBlockProps.save({
		className: "wcb-archive-description__wrap",
	});
	// SaveCommon serializes JSON as text. Match Gutenberg's key order on reparse.
	const schema = getBlockType(metadata.name)?.attributes ?? metadata.attributes;
	const ordered = Object.fromEntries(
		Object.keys(schema).map((key) => [
			key,
			attributes[key as keyof typeof attributes],
		]),
	);
	return (
		<SaveCommon
			attributes={ordered}
			uniqueId={attributes.uniqueId || ""}
			{...blockProps}
		>
			{null}
		</SaveCommon>
	);
}
