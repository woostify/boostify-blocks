import {
	Button,
	PanelBody,
	RangeControl,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type {
	LabelLayout,
	LabelShape,
	ProductLabelAttributes,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductLabelAttributes>,
	"attributes" | "setAttributes"
>;

const SALE_PLANS: MyRadioItem<ProductLabelAttributes["saleFormat"]>[] = [
	{ icon: __("Percentage", "boostify-blocks"), name: "percent" },
	{ icon: __("Text", "boostify-blocks"), name: "text" },
];
const LAYOUT_PLANS: MyRadioItem<LabelLayout>[] = [
	{ icon: __("Inline", "boostify-blocks"), name: "inline" },
	{ icon: __("Stacked", "boostify-blocks"), name: "stacked" },
];
const SHAPE_PLANS: MyRadioItem<LabelShape>[] = [
	{ icon: __("Square", "boostify-blocks"), name: "square" },
	{ icon: __("Rounded", "boostify-blocks"), name: "rounded" },
	{ icon: __("Pill", "boostify-blocks"), name: "pill" },
	{ icon: __("Circle", "boostify-blocks"), name: "circle" },
];

export default function WcbProductLabelPanelContent({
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
		<>
			<PanelBody title={__("Labels", "boostify-blocks")}>
				<div className="space-y-5">
					<ToggleControl
						label={__("Sale", "boostify-blocks")}
						help={__("Hidden when the product is out of stock.", "boostify-blocks")}
						checked={attributes.showSale}
						onChange={(showSale) => setAttributes({ showSale })}
					/>
					{attributes.showSale && (
						<div className="space-y-5">
							<MyRadioGroup
								hasResponsive={false}
								label={__("Sale label", "boostify-blocks")}
								value={attributes.saleFormat}
								plans={SALE_PLANS}
								onChange={(saleFormat) =>
									setAttributes({
										saleFormat:
											saleFormat as ProductLabelAttributes["saleFormat"],
									})
								}
							/>
							<TextControl
								label={__("Sale text", "boostify-blocks")}
								help={
									attributes.saleFormat === "percent"
										? __(
												"Used when the discount cannot be calculated.",
												"boostify-blocks",
										  )
										: undefined
								}
								placeholder={__("Theme default", "boostify-blocks")}
								value={attributes.saleText}
								onChange={(saleText) => setAttributes({ saleText })}
							/>
						</div>
					)}
					<ToggleControl
						label={__("Out of stock", "boostify-blocks")}
						checked={attributes.showOutOfStock}
						onChange={(showOutOfStock) => setAttributes({ showOutOfStock })}
					/>
					{attributes.showOutOfStock && (
						<TextControl
							label={__("Out of stock text", "boostify-blocks")}
							placeholder={__("Theme default", "boostify-blocks")}
							value={attributes.outOfStockText}
							onChange={(outOfStockText) => setAttributes({ outOfStockText })}
						/>
					)}
					<ToggleControl
						label={__("New", "boostify-blocks")}
						checked={attributes.showNew}
						onChange={(showNew) => setAttributes({ showNew })}
					/>
					{attributes.showNew && (
						<>
							<TextControl
								label={__("New text", "boostify-blocks")}
								placeholder={__("New", "boostify-blocks")}
								value={attributes.newText}
								onChange={(newText) => setAttributes({ newText })}
							/>
							<RangeControl
								label={__("Days a product stays new", "boostify-blocks")}
								min={1}
								max={90}
								value={attributes.newDays}
								onChange={(newDays) => setAttributes({ newDays: newDays ?? 7 })}
							/>
						</>
					)}
					<ToggleControl
						label={__("Featured", "boostify-blocks")}
						checked={attributes.showFeatured}
						onChange={(showFeatured) => setAttributes({ showFeatured })}
					/>
					{attributes.showFeatured && (
						<TextControl
							label={__("Featured text", "boostify-blocks")}
							placeholder={__("Hot", "boostify-blocks")}
							value={attributes.featuredText}
							onChange={(featuredText) => setAttributes({ featuredText })}
						/>
					)}
					<ToggleControl
						label={__("Custom", "boostify-blocks")}
						help={__(
							"The values of the product's attributes of type Custom (Woostify Pro).",
							"boostify-blocks",
						)}
						checked={attributes.showCustom}
						onChange={(showCustom) => setAttributes({ showCustom })}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Layout", "boostify-blocks")} initialOpen={false}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Direction", "boostify-blocks")}
						value={attributes.layout}
						plans={LAYOUT_PLANS}
						onChange={(layout) =>
							setAttributes({ layout: layout as LabelLayout })
						}
					/>
					<MyRadioGroup
						hasResponsive={false}
						isWrap
						label={__("Shape", "boostify-blocks")}
						value={attributes.shape}
						plans={SHAPE_PLANS}
						onChange={(shape) => setAttributes({ shape: shape as LabelShape })}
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
									setAttributes({
										alignment: { ...alignment, [device]: selected },
									});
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
					<MySpacingSizesControl
						label={__("Space between labels", "boostify-blocks")}
						value={gapValue || ""}
						onChange={(value) =>
							setAttributes({ itemGap: { ...gap, [device]: value } })
						}
						hasResponsive
					/>
				</div>
			</PanelBody>
		</>
	);
}
