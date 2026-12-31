import { PanelBody, TextControl, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import { getCompareContext } from "../utils/storeBuilderContext";
import type { AddToCartLayout, ProductAddToCartAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductAddToCartAttributes>,
	"attributes" | "setAttributes"
>;

const LAYOUT_PLANS: MyRadioItem<AddToCartLayout>[] = [
	{ icon: __("Inline", "boostify-blocks"), name: "inline" },
	{ icon: __("Stacked", "boostify-blocks"), name: "stacked" },
];

export default function WcbProductAddToCartPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const compareEnabled = Boolean(getCompareContext()?.enabled);

	return (
		<>
			<PanelBody title={__("Layout", "boostify-blocks")}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Quantity and button", "boostify-blocks")}
						value={attributes.layout}
						plans={LAYOUT_PLANS}
						onChange={(layout) =>
							setAttributes({ layout: layout as AddToCartLayout })
						}
					/>
					<ToggleControl
						label={__("Full width button", "boostify-blocks")}
						checked={attributes.fullWidthButton}
						onChange={(fullWidthButton) => setAttributes({ fullWidthButton })}
					/>
					<ToggleControl
						label={__("Variation labels on their own line", "boostify-blocks")}
						help={__(
							"Variable products: the label above its options.",
							"boostify-blocks",
						)}
						checked={attributes.labelBlock}
						onChange={(labelBlock) => setAttributes({ labelBlock })}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Content", "boostify-blocks")} initialOpen={false}>
				<ToggleControl
					label={__("Quantity", "boostify-blocks")}
					help={
						attributes.showQuantity
							? undefined
							: __(
									"The minimum quantity is added. Grouped products keep a quantity for each product.",
									"boostify-blocks",
								)
					}
					checked={attributes.showQuantity}
					onChange={(showQuantity) => setAttributes({ showQuantity })}
				/>
				<ToggleControl
					label={__("Stock", "boostify-blocks")}
					help={__(
						"Stock of the product, or of the chosen variation, above the button.",
						"boostify-blocks",
					)}
					checked={attributes.showStock}
					onChange={(showStock) => setAttributes({ showStock })}
				/>
				{compareEnabled && (
					<ToggleControl
						label={__("Woostify compare button", "boostify-blocks")}
						help={__(
							"Woostify Pro adds it after the button. Use the Compare Button block to place and style it yourself.",
							"boostify-blocks",
						)}
						checked={attributes.showCompare}
						onChange={(showCompare) => setAttributes({ showCompare })}
					/>
				)}
				<TextControl
					label={__("Button text", "boostify-blocks")}
					help={__(
						"Simple and variable products. Pre-order products keep their text.",
						"boostify-blocks",
					)}
					placeholder={__("WooCommerce default", "boostify-blocks")}
					value={attributes.buttonText}
					onChange={(buttonText) => setAttributes({ buttonText })}
				/>
			</PanelBody>
		</>
	);
}
