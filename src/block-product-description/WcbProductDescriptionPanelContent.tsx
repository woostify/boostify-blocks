import { Button, PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { ProductDescriptionAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductDescriptionAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbProductDescriptionPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const alignment = attributes.alignment ?? { Desktop: "" };
	const value =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;

	return (
		<PanelBody title={__("Content", "boostify-blocks")}>
			<MyTextAlignControl
				textAlignment={value || undefined}
				onChange={(selected) => {
					if (
						selected === "left" ||
						selected === "center" ||
						selected === "right"
					) {
						setAttributes({ alignment: { ...alignment, [device]: selected } });
					}
				}}
			/>
			{alignment[device] && (
				<Button
					variant="link"
					className="mt-2"
					onClick={() =>
						setAttributes({ alignment: { ...alignment, [device]: "" } })
					}
				>
					{device === "Desktop"
						? __("Use theme default", "boostify-blocks")
						: __("Inherit alignment", "boostify-blocks")}
				</Button>
			)}
		</PanelBody>
	);
}
