import { PanelBody, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { ArchiveDescriptionAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ArchiveDescriptionAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbArchiveDescriptionPanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const { showOnPaged = false, alignment = { Desktop: "" } } = attributes;
	const device = useGetDeviceType() || "Desktop";
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;

	return (
		<PanelBody className="space-y-5" title={__("Content", "boostify-blocks")}>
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
				label={__("Show on paginated pages", "boostify-blocks")}
				checked={showOnPaged}
				help={__(
					"Display the archive description on page 2 and subsequent archive pages.",
					"boostify-blocks",
				)}
				onChange={(nextShowOnPaged) =>
					setAttributes({ showOnPaged: nextShowOnPaged })
				}
			/>
		</PanelBody>
	);
}
