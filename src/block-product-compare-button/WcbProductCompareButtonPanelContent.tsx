import {
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import useGetDeviceType from "../hooks/useGetDeviceType";
import { getCompareContext } from "../utils/storeBuilderContext";
import type {
	CompareAlignment,
	CompareAppearance,
	CompareIconPosition,
	ProductCompareButtonAttributes,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductCompareButtonAttributes>,
	"attributes" | "setAttributes"
>;

const APPEARANCE_PLANS: MyRadioItem<CompareAppearance>[] = [
	{ icon: __("Link", "boostify-blocks"), name: "link" },
	{ icon: __("Button", "boostify-blocks"), name: "button" },
];

const ICON_POSITION_PLANS: MyRadioItem<CompareIconPosition>[] = [
	{ icon: __("Before", "boostify-blocks"), name: "before" },
	{ icon: __("After", "boostify-blocks"), name: "after" },
];

const ALIGNMENT_PLANS: MyRadioItem<CompareAlignment>[] = [
	{ icon: __("Left", "boostify-blocks"), name: "left" },
	{ icon: __("Center", "boostify-blocks"), name: "center" },
	{ icon: __("Right", "boostify-blocks"), name: "right" },
	{ icon: __("Full", "boostify-blocks"), name: "justify" },
];

export default function WcbProductCompareButtonPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const { showIcon, showText } = attributes;
	const hasPage = Boolean(getCompareContext()?.hasPage);
	const alignment = attributes.alignment ?? { Desktop: "" };
	const alignmentValue =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;

	return (
		<>
			<PanelBody title={__("Content", "boostify-blocks")}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Appearance", "boostify-blocks")}
						value={attributes.appearance}
						plans={APPEARANCE_PLANS}
						onChange={(appearance) =>
							setAttributes({ appearance: appearance as CompareAppearance })
						}
					/>
					<div>
						<ToggleControl
							label={__("Show icon", "boostify-blocks")}
							checked={showIcon}
							// Icon or text: the button needs one of them.
							disabled={showIcon && !showText}
							onChange={(checked) => setAttributes({ showIcon: checked })}
						/>
						<ToggleControl
							label={__("Show text", "boostify-blocks")}
							help={
								!showText
									? __(
											"The text stays available to screen readers.",
											"boostify-blocks",
										)
									: undefined
							}
							checked={showText}
							disabled={showText && !showIcon}
							onChange={(checked) => setAttributes({ showText: checked })}
						/>
					</div>
					{showIcon && showText && (
						<MyRadioGroup
							hasResponsive={false}
							label={__("Icon position", "boostify-blocks")}
							value={attributes.iconPosition}
							plans={ICON_POSITION_PLANS}
							onChange={(iconPosition) =>
								setAttributes({
									iconPosition: iconPosition as CompareIconPosition,
								})
							}
						/>
					)}
					<TextControl
						label={__("Text", "boostify-blocks")}
						placeholder={__("Compare", "boostify-blocks")}
						value={attributes.text}
						onChange={(text) => setAttributes({ text })}
					/>
					<TextControl
						label={__("Text once added", "boostify-blocks")}
						help={
							hasPage
								? __(
										"A click then opens the compare page.",
										"boostify-blocks",
									)
								: __(
										"A click then removes the product from the list. Choose a compare page in Woostify Pro to open it instead.",
										"boostify-blocks",
									)
						}
						placeholder={
							hasPage
								? __("View compare", "boostify-blocks")
								: __("Remove from compare", "boostify-blocks")
						}
						value={attributes.activeText}
						onChange={(activeText) => setAttributes({ activeText })}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Layout", "boostify-blocks")} initialOpen={false}>
				<MyRadioGroup
					hasResponsive
					label={__("Alignment", "boostify-blocks")}
					value={alignmentValue || ""}
					plans={ALIGNMENT_PLANS}
					onChange={(selected) =>
						setAttributes({
							alignment: {
								...alignment,
								[device]: selected as CompareAlignment,
							},
						})
					}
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
							? __("Use default", "boostify-blocks")
							: __("Inherit alignment", "boostify-blocks")}
					</Button>
				)}
			</PanelBody>
		</>
	);
}
