import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductCompareButtonAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-compare-button/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductCompareButtonAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-compare-button.${uniqueId}`;
	// body and both classes: wins over style.scss and Woostify's compare styles.
	const buttonClass = ".wcb-compare-button__button.woostify-compare-button-single";
	const button = `body ${selector} ${buttonClass}`;
	const { styles_button: style } = attributes;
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
						borderColor: style?.borderColor || undefined,
					},
					[`${button}.active`]: {
						color: style?.colorActive || undefined,
						backgroundColor: style?.backgroundColorActive || undefined,
					},
					// After the added state: hovering an added button still reacts.
					[`${button}:hover, ${button}:focus-visible`]: {
						color: style?.colorHover || undefined,
						backgroundColor: style?.backgroundColorHover || undefined,
						borderColor: style?.borderColorHover || undefined,
					},
				},
				getStyleObjectFromResponsiveAttr({
					className: button,
					value: style?.borderWidth,
					prefix: "borderWidth",
				}),
				getStyleObjectFromResponsiveAttr({
					className: button,
					value: style?.radius,
					prefix: "borderRadius",
				}),
				getStyleObjectFromResponsiveAttr({
					className: button,
					value: style?.gap,
					prefix: "gap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: `${selector} .wcb-compare-button__icon svg`,
					value: style?.iconSize,
					prefix: "width",
					prefix_2: "height",
				}),
				getPaddingMarginStyles({
					padding: style?.padding,
					className: `${selector} ${buttonClass}`,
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
