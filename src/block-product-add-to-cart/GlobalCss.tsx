import { Global, type CSSObject } from "@emotion/react";
import getBorderRadiusStyles from "../utils/getBorderRadiusStyles";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getResponsiveStyleObject, {
	hasCssValue,
} from "../utils/getResponsiveStyleObject";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { AddToCartBorder, ProductAddToCartAttributes } from "./types";

/** Mirrors $add_border in frontend.css.php. */
function getBorderCss(
	className: string,
	border?: Partial<AddToCartBorder> | null,
): CSSObject {
	// A reset attribute is null.
	const { borderStyle, borderWidth, borderColor } = border ?? {};
	if (borderStyle === "none") {
		return { [className]: { borderStyle } };
	}
	const { Desktop, Tablet, Mobile } = borderWidth ?? {};
	const hasWidth = [Desktop, Tablet, Mobile].some(
		(sides) => sides && Object.values(sides).some(hasCssValue),
	);
	if (!borderStyle && !borderColor && !hasWidth) {
		return {};
	}
	const side = (name: "top" | "right" | "bottom" | "left") => ({
		Desktop: Desktop?.[name],
		Tablet: Tablet?.[name],
		Mobile: Mobile?.[name],
	});
	return {
		[className]: {
			borderStyle: borderStyle || "solid",
			borderColor: borderColor || undefined,
			...(hasWidth
				? getResponsiveStyleObject({
						borderTopWidth: side("top"),
						borderRightWidth: side("right"),
						borderBottomWidth: side("bottom"),
						borderLeftWidth: side("left"),
					})
				: { borderWidth: "1px" }),
		},
	} as CSSObject;
}

/** Editor styles. Mirrors includes/blocks/block-product-add-to-cart/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductAddToCartAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-add-to-cart.${uniqueId}`;
	// body: wins over the theme's button and quantity styles.
	const button = `body ${selector} .single_add_to_cart_button`;
	const rows = [
		`${selector} form.cart:not(.variations_form):not(.grouped_form)`,
		`${selector} .woocommerce-variation-add-to-cart`,
	];
	const quantityEl = `body ${selector} .quantity`;
	const label = `${selector} table.variations th.label`;
	const select = `${selector} table.variations select`;
	// Swatches replace the select: Woostify Pro's, and the outline of the Variation
	// Swatches for WooCommerce plugin (form: wins over the plugin's own color).
	const selectedSwatch = [
		`${selector} table.variations .woostify-variation-swatches .swatch.selected`,
		`body ${selector} form.cart.variations_form table.variations .tawcvs-swatches .swatch.selected::before`,
	].join(", ");
	const {
		styles_button: style,
		styles_quantity: quantity,
		styles_variations: variations,
	} = attributes;
	const hasButtonWidth =
		!attributes.fullWidthButton &&
		Object.values(style?.width ?? {}).some(hasCssValue);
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
				getBorderCss(button, style),
				{
					// After the border: it sets the color of the normal state.
					[`${button}:hover, ${button}:focus-visible`]: {
						borderColor: style?.borderColorHover || undefined,
					},
				},
				hasButtonWidth && {
					// Woostify sets a min-width, and lets the button grow on mobile.
					[button]: { minWidth: 0, flex: "none" },
				},
				hasButtonWidth &&
					getStyleObjectFromResponsiveAttr({
						className: button,
						value: style?.width,
						prefix: "width",
					}),
				getStyleObjectFromResponsiveAttr({
					className: button,
					value: style?.radius,
					prefix: "borderRadius",
				}),
				getPaddingMarginStyles({
					padding: style?.padding,
					margin: style?.margin,
					importantHorizontalMargin: true,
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
				quantity?.radius &&
					getBorderRadiusStyles({
						className: quantityEl,
						radius: quantity.radius,
					}),
				getBorderCss(quantityEl, quantity),
				getPaddingMarginStyles({
					padding: quantity?.padding,
					margin: quantity?.margin,
					importantHorizontalMargin: true,
					className: `${selector} .quantity`,
				}),
				quantity?.typography &&
					getTypographyStyles({
						typography: quantity.typography,
						className: `${quantityEl} .qty`,
					}),
				...(["width", "height"] as const).map((prefix) =>
					getStyleObjectFromResponsiveAttr({
						className: `${quantityEl} .product-qty svg`,
						value: quantity?.iconSize,
						prefix,
					}),
				),
				{
					// The input fills the quantity box the width and height size.
					[`${quantityEl} .qty`]: {
						width: quantity?.width ? "100%" : undefined,
						height: quantity?.height ? "100%" : undefined,
						color: quantity?.color || undefined,
					},
					[quantityEl]: {
						// Woostify sets a min-width on mobile.
						minWidth: quantity?.width ? 0 : undefined,
						color: quantity?.color || undefined,
						backgroundColor: quantity?.backgroundColor || undefined,
					},
					[`${quantityEl} .product-qty`]: {
						color: quantity?.iconColor || undefined,
					},
				},
				variations?.labelTypography &&
					getTypographyStyles({
						typography: variations.labelTypography,
						// On the <label> itself: the theme sets its weight and case.
						className: `${label} label`,
					}),
				attributes.labelBlock &&
					getPaddingMarginStyles({
						margin: variations?.labelMargin,
						importantHorizontalMargin: true,
						className: `${label} label`,
					}),
				{
					[`${label}, ${label} label`]: {
						color: variations?.labelColor || undefined,
					},
					[`${select}, ${selectedSwatch}`]: {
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
