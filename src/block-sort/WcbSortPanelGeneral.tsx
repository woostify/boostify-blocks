import { PanelBody, TextControl, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { SortAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<SortAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbSortPanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const {
		showLabel = false,
		label = "Sort by",
		alignment = { Desktop: "" },
	} = attributes;
	const device = useGetDeviceType() || "Desktop";
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;

	return (
		<PanelBody className="space-y-4" title={__("Content", "boostify-blocks")}>
			<ToggleControl
				label={__("Show label", "boostify-blocks")}
				checked={showLabel}
				onChange={(nextShowLabel) =>
					setAttributes({ showLabel: nextShowLabel })
				}
			/>
			{showLabel && (
				<TextControl
					label={__("Label", "boostify-blocks")}
					value={label}
					placeholder={__("Sort by", "boostify-blocks")}
					onChange={(nextLabel) => setAttributes({ label: nextLabel })}
				/>
			)}
			<MyTextAlignControl
				hasResponsive
				textAlignment={currentAlignment || undefined}
				onChange={(value) => {
					if (value === "left" || value === "center" || value === "right") {
						setAttributes({ alignment: { ...alignment, [device]: value } });
					}
				}}
			/>
		</PanelBody>
	);
}
