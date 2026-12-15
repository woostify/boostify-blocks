import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductAddToCartAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-add-to-cart/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductAddToCartAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-add-to-cart.${uniqueId}`;
	// body: wins over the theme's button styles.
	const button = `body ${selector} .single_add_to_cart_button`;
	const rows = [
		`${selector} form.cart:not(.variations_form):not(.grouped_form)`,
		`${selector} .woocommerce-variation-add-to-cart`,
	];
	const quantityEl = `${selector} .quantity`;
	const label = `${selector} table.variations th.label`;
	const select = `${selector} table.variations select`;
	const {
		styles_button: style,
		styles_quantity: quantity,
		styles_variations: variations,
	} = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				style?.typography &&
					getTypographyStyles({ typography: style.typography, className: button }),
				{
					[button]: {
						color: style?.color || undefined,
						backgroundColor: style?.backgroundColor || undefined,
					},
					[`${button}:hover, ${button}:focus-visible`]: {
						color: style?.colorHover || undefined,
						backgroundColor: style?.backgroundColorHover || undefined,
					},
				},
				getStyleObjectFromResponsiveAttr({
					className: button,
					value: style?.radius,
					prefix: "borderRadius",
				}),
				getPaddingMarginStyles({
					padding: style?.padding,
					className: `${selector} .single_add_to_cart_button`,
				}),
				...rows.map((row) =>
					getStyleObjectFromResponsiveAttr({
						className: row,
						value: style?.gap,
						prefix: "gap",
					}),
				),
				getStyleObjectFromResponsiveAttr({
					className: quantityEl,
					value: quantity?.width,
					prefix: "width",
				}),
				getStyleObjectFromResponsiveAttr({
					className: quantityEl,
					value: quantity?.height,
					prefix: "height",
				}),
				getStyleObjectFromResponsiveAttr({
					className: quantityEl,
					value: quantity?.radius,
					prefix: "borderRadius",
				}),
				{
					// The input fills the quantity box the width and height size.
					[`${quantityEl} .qty`]: {
						width: quantity?.width ? "100%" : undefined,
						height: quantity?.height ? "100%" : undefined,
						color: quantity?.color || undefined,
					},
					[quantityEl]: {
						color: quantity?.color || undefined,
						border: quantity?.borderColor
							? `1px solid ${quantity.borderColor}`
							: undefined,
					},
				},
				variations?.labelTypography &&
					getTypographyStyles({
						typography: variations.labelTypography,
						className: label,
					}),
				{
					[`${label}, ${label} label`]: {
						color: variations?.labelColor || undefined,
					},
					[select]: {
						borderColor: variations?.selectBorderColor || undefined,
					},
				},
				getStyleObjectFromResponsiveAttr({
					className: select,
					value: variations?.selectRadius,
					prefix: "borderRadius",
				}),
				getStyleObjectFromResponsiveAttr({
					className: `${selector} table.variations th, ${selector} table.variations td`,
					value: variations?.gap,
					prefix: "paddingBottom",
				}),
				// Not the server rendered copy inside the editor wrapper: both carry the class.
				getPaddingMarginStyles({
					margin: dimensions?.margin,
					padding: dimensions?.padding,
					className: `${selector}:not(.${uniqueId} .${uniqueId})`,
				}),
			]}
		/>
	);
}
