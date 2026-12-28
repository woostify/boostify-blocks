import {
	Button,
	PanelBody,
	RangeControl,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import { escape } from "lodash";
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
const shapeIcon = (label: string, shape: string) =>
	`<svg width="40" height="24" viewBox="0 0 40 24" role="img" aria-label="${escape(
		label,
	)}" xmlns="http://www.w3.org/2000/svg">${shape}</svg>`;
/** Same order as the add-on's shape picker. */
const SHAPE_PLANS: MyRadioItem<LabelShape>[] = [
	{
		name: "circle",
		icon: shapeIcon(
			__("Circle", "boostify-blocks"),
			'<circle cx="20" cy="12" r="11" fill="currentColor"/>',
		),
	},
	{
		name: "square",
		icon: shapeIcon(
			__("Square", "boostify-blocks"),
			'<rect x="4" y="4" width="32" height="16" fill="currentColor"/>',
		),
	},
	{
		name: "rounded",
		icon: shapeIcon(
			__("Rounded", "boostify-blocks"),
			'<rect x="4" y="4" width="32" height="16" rx="3" fill="currentColor"/>',
		),
	},
	{
		name: "pill",
		icon: shapeIcon(
			__("Pill", "boostify-blocks"),
			'<rect x="4" y="4" width="32" height="16" rx="8" fill="currentColor"/>',
		),
	},
	{
		name: "leaf",
		icon: shapeIcon(
			__("Leaf", "boostify-blocks"),
			'<path d="M6 4Q20 0 34 4Q38 12 34 20Q20 24 6 20Q2 12 6 4Z" fill="currentColor"/>',
		),
	},
	{
		name: "parallelogram",
		icon: shapeIcon(
			__("Parallelogram", "boostify-blocks"),
			'<path d="M11 4h25l-7 16H4Z" fill="currentColor"/>',
		),
	},
	{
		name: "teardrop",
		icon: shapeIcon(
			__("Teardrop", "boostify-blocks"),
			'<path d="M20 1C26.3 1 31 7.3 31 13.6C31 18.3 26.3 23 20 23C13.7 23 9 18.3 9 13.6C9 7.3 13.7 1 20 1Z" fill="currentColor"/>',
		),
	},
	{
		name: "ribbon",
		icon: shapeIcon(
			__("Ribbon", "boostify-blocks"),
			'<path d="M4 4h32l-5 8 5 8H4Z" fill="currentColor"/>',
		),
	},
	{
		name: "tag-left",
		icon: shapeIcon(
			__("Tag left", "boostify-blocks"),
			'<path d="M11 4h25v16H11l-7-8Z" fill="currentColor"/>',
		),
	},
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
						contentClassName="wcb-product-label-shapes mt-3"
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
