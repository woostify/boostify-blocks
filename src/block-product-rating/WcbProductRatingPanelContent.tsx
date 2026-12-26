import { Button, PanelBody, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type { ProductRatingAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductRatingAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbProductRatingPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const alignment = attributes.alignment ?? { Desktop: "" };
	const value =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;
	const gap = attributes.itemGap ?? { Desktop: "" };
	const { currentDeviceValue: gapValue } = getValueFromAttrsResponsives(
		gap,
		device,
	);

	return (
		<PanelBody title={__("Content", "boostify-blocks")}>
			<div className="space-y-5">
				<ToggleControl
					label={__("Review count", "boostify-blocks")}
					help={__(
						"Links to the reviews. Hidden when reviews are closed for the product.",
						"boostify-blocks",
					)}
					checked={attributes.showReviewCount}
					onChange={(showReviewCount) => setAttributes({ showReviewCount })}
				/>
				<div>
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
				</div>
				{attributes.showReviewCount && (
					<MySpacingSizesControl
						label={__("Space between stars and count", "boostify-blocks")}
						value={gapValue || ""}
						onChange={(value) =>
							setAttributes({ itemGap: { ...gap, [device]: value } })
						}
						hasResponsive
					/>
				)}
			</div>
		</PanelBody>
	);
}
