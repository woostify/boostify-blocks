import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductStickyAddToCartAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-sticky-add-to-cart/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductStickyAddToCartAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-sticky-add-to-cart.${uniqueId}`;
	const barEl = `${selector} .wcb-sticky-atc__bar`;
	const inner = `${selector} .wcb-sticky-atc__inner`;
	const imageEl = `${selector} .wcb-sticky-atc__image`;
	const titleEl = `${selector} .wcb-sticky-atc__title`;
	const priceEl = `${selector} .wcb-sticky-atc__price`;
	// body: theme button rules such as `.woocommerce .button.alt` must not win.
	const buttonEl = `body ${selector} .wcb-sticky-atc__button`;
	const {
		styles_bar: bar,
		styles_image: image,
		styles_title: title,
		styles_price: price,
		styles_button: button,
	} = attributes;

	return (
		<Global
			styles={[
				bar?.zIndex && { [selector]: { zIndex: Number(bar.zIndex) } },
				bar?.backgroundColor && {
					[barEl]: { backgroundColor: bar.backgroundColor },
				},
				getPaddingMarginStyles({ padding: bar?.padding, className: barEl }),
				getStyleObjectFromResponsiveAttr({
					className: inner,
					value: bar?.maxWidth,
					prefix: "maxWidth",
				}),
				getStyleObjectFromResponsiveAttr({
					className: inner,
					value: bar?.gap,
					prefix: "gap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: imageEl,
					value: image?.size,
					prefix: "width",
				}),
				getStyleObjectFromResponsiveAttr({
					className: imageEl,
					value: image?.radius,
					prefix: "borderRadius",
				}),
				title?.typography &&
					getTypographyStyles({
						typography: title.typography,
						className: titleEl,
					}),
				title?.color && { [titleEl]: { color: title.color } },
				price?.typography &&
					getTypographyStyles({
						typography: price.typography,
						className: priceEl,
					}),
				price?.color && {
					[priceEl]: { color: price.color },
					[`${priceEl} ins`]: { color: price.color },
				},
				button?.typography &&
					getTypographyStyles({
						typography: button.typography,
						className: buttonEl,
					}),
				{
					[buttonEl]: {
						color: button?.color || undefined,
						backgroundColor: button?.backgroundColor || undefined,
					},
					[`${buttonEl}:hover, ${buttonEl}:focus-visible`]: {
						color: button?.colorHover || undefined,
						backgroundColor: button?.backgroundColorHover || undefined,
					},
				},
				getStyleObjectFromResponsiveAttr({
					className: buttonEl,
					value: button?.radius,
					prefix: "borderRadius",
				}),
				getPaddingMarginStyles({
					padding: button?.padding,
					className: `${selector} .wcb-sticky-atc__button`,
				}),
			]}
		/>
	);
}
