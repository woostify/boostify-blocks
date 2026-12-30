import { PanelBody, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyHeadingTagControl from "../components/controls/MyHeadingTagControl/MyHeadingTagControl";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { ArchiveTitleAttributes, ArchiveTitleTag } from "./attributes";
import metadata from "./block.json";

type Props = Pick<
	BlockEditProps<ArchiveTitleAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbArchiveTitlePanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const {
		tagName,
		showPrefix = false,
		alignment = { Desktop: "" },
	} = attributes;
	const tagSchema = metadata.attributes.tagName;
	const device = useGetDeviceType() || "Desktop";
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;

	return (
		<PanelBody className="space-y-5" title={__("Content", "boostify-blocks")}>
			<MyHeadingTagControl
				tag={tagName}
				onChange={(value) => {
					if (tagSchema.enum.includes(value)) {
						setAttributes({ tagName: value as ArchiveTitleTag });
					}
				}}
			/>
			<MyTextAlignControl
				hasResponsive
				textAlignment={currentAlignment || undefined}
				onChange={(value) => {
					if (value === "left" || value === "center" || value === "right") {
						setAttributes({ alignment: { ...alignment, [device]: value } });
					}
				}}
			/>
			<ToggleControl
				label={__("Show prefix", "boostify-blocks")}
				checked={showPrefix}
				help={__(
					"Include the archive type prefix (e.g. Category:, Tag:, Archives:).",
					"boostify-blocks",
				)}
				onChange={(nextShowPrefix) =>
					setAttributes({ showPrefix: nextShowPrefix })
				}
			/>
		</PanelBody>
	);
}
