import { Global } from "@emotion/react";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { PriceTextStyle, ProductPriceAttributes } from "./types";

function getPriceStyle(style: PriceTextStyle | undefined, className: string) {
	return style
		? [
				getTypographyStyles({ typography: style.typography, className }),
				getColorAndGradientStyles({ textColor: style.textColor, className }),
		  ]
		: [];
}

export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductPriceAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-price.${uniqueId}`;
	const price = `${selector} .wcb-product-price__amount`;
	const dimensions = attributes.styles_dimensions?.dimension;
	const gap = attributes.saleGap;
	const { media_tablet, media_desktop } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
	return (
		<Global
			styles={[
				...getPriceStyle(
					attributes.styles_price,
					`${price} .woocommerce-Price-amount`,
				),
				...getPriceStyle(
					attributes.styles_original_price,
					`${price} del .woocommerce-Price-amount`,
				),
				getPaddingMarginStyles({
					margin: dimensions?.margin,
					padding: dimensions?.padding,
					className: selector,
				}),
				gap && {
					[`${price} del`]: {
						marginInlineEnd: gap.Mobile || gap.Tablet || gap.Desktop,
						[`@media (min-width: ${media_tablet})`]: {
							marginInlineEnd: gap.Tablet || gap.Desktop,
						},
						[`@media (min-width: ${media_desktop})`]: {
							marginInlineEnd: gap.Desktop,
						},
					},
				},
			]}
		/>
	);
}
