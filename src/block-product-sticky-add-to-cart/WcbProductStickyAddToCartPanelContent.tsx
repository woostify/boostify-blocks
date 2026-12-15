import {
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
import type {
	ProductStickyAddToCartAttributes,
	StickyPosition,
	StickyTrigger,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductStickyAddToCartAttributes>,
	"attributes" | "setAttributes"
>;
type BooleanAttribute = {
	[K in keyof ProductStickyAddToCartAttributes]-?: ProductStickyAddToCartAttributes[K] extends boolean
		? K
		: never;
}[keyof ProductStickyAddToCartAttributes];

const POSITION_PLANS: MyRadioItem<StickyPosition>[] = [
	{ icon: __("Bottom", "boostify-blocks"), name: "bottom" },
	{ icon: __("Top", "boostify-blocks"), name: "top" },
];

const TRIGGER_PLANS: MyRadioItem<StickyTrigger>[] = [
	{ icon: __("Past the form", "boostify-blocks"), name: "form" },
	{ icon: __("On scroll", "boostify-blocks"), name: "scroll" },
];

const DEVICES: { attribute: BooleanAttribute; label: string }[] = [
	{ attribute: "hideOnDesktop", label: __("Show on desktop", "boostify-blocks") },
	{ attribute: "hideOnTablet", label: __("Show on tablet", "boostify-blocks") },
	{ attribute: "hideOnMobile", label: __("Show on mobile", "boostify-blocks") },
];

const ELEMENTS: { attribute: BooleanAttribute; label: string; help?: string }[] = [
	{ attribute: "showImage", label: __("Image", "boostify-blocks") },
	{ attribute: "showTitle", label: __("Title", "boostify-blocks") },
	{ attribute: "showRating", label: __("Rating", "boostify-blocks") },
	{ attribute: "showPrice", label: __("Price", "boostify-blocks") },
	{
		attribute: "showQuantity",
		label: __("Quantity", "boostify-blocks"),
		help: __("Simple products only.", "boostify-blocks"),
	},
];

export default function WcbProductStickyAddToCartPanelContent({
	attributes,
	setAttributes,
}: Props) {
	return (
		<>
			<PanelBody title={__("Display", "boostify-blocks")}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Position", "boostify-blocks")}
						value={attributes.position}
						plans={POSITION_PLANS}
						onChange={(position) =>
							setAttributes({ position: position as StickyPosition })
						}
					/>
					<div>
						<MyRadioGroup
							hasResponsive={false}
							label={__("Show the bar", "boostify-blocks")}
							value={attributes.trigger}
							plans={TRIGGER_PLANS}
							onChange={(trigger) =>
								setAttributes({ trigger: trigger as StickyTrigger })
							}
						/>
						<p className="components-base-control__help mt-2">
							{attributes.trigger === "form"
								? __(
										"Once the product's add to cart form is scrolled out of view. Without a form on the page, after the scroll distance below.",
										"boostify-blocks",
									)
								: __(
										"Once the page is scrolled down by the distance below.",
										"boostify-blocks",
									)}
						</p>
					</div>
					<RangeControl
						label={__("Scroll distance (px)", "boostify-blocks")}
						value={attributes.scrollOffset}
						min={0}
						max={2000}
						step={10}
						onChange={(scrollOffset) =>
							setAttributes({ scrollOffset: scrollOffset ?? 300 })
						}
					/>
					<div>
						{DEVICES.map(({ attribute, label }) => (
							<ToggleControl
								key={attribute}
								label={label}
								checked={!attributes[attribute]}
								onChange={(checked) => setAttributes({ [attribute]: !checked })}
							/>
						))}
					</div>
				</div>
			</PanelBody>
			<PanelBody title={__("Content", "boostify-blocks")} initialOpen={false}>
				{ELEMENTS.map(({ attribute, label, help }) => (
					<ToggleControl
						key={attribute}
						label={label}
						help={help}
						checked={attributes[attribute]}
						onChange={(checked) => setAttributes({ [attribute]: checked })}
					/>
				))}
				<TextControl
					label={__("Button text", "boostify-blocks")}
					help={__("Simple and external products.", "boostify-blocks")}
					placeholder={__("WooCommerce default", "boostify-blocks")}
					value={attributes.buttonText}
					onChange={(buttonText) => setAttributes({ buttonText })}
				/>
				<TextControl
					label={__("Options button text", "boostify-blocks")}
					help={__(
						"Variable and grouped products: the button scrolls to the product's options.",
						"boostify-blocks",
					)}
					placeholder={__("WooCommerce default", "boostify-blocks")}
					value={attributes.optionsButtonText}
					onChange={(optionsButtonText) => setAttributes({ optionsButtonText })}
				/>
				<ToggleControl
					label={__("Hide when out of stock", "boostify-blocks")}
					checked={attributes.hideOutOfStock}
					onChange={(hideOutOfStock) => setAttributes({ hideOutOfStock })}
				/>
			</PanelBody>
		</>
	);
}
