import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import { STATUSES } from "./constants";
import type { ProductStockAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-stock/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductStockAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-stock.${uniqueId}`;
	const status = `${selector} .wcb-product-stock__status`;
	const {
		styles_text: text,
		styles_marker: marker,
		styles_colors: colors,
	} = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				text?.typography &&
					getTypographyStyles({
						typography: text.typography,
						className: status,
					}),
				getStyleObjectFromResponsiveAttr({
					className: status,
					value: marker?.gap,
					prefix: "gap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: `${status}::before`,
					value: marker?.size,
					prefix: "fontSize",
				}),
				...STATUSES.map(({ status: name, className }) => ({
					[`${status}.${className}`]: {
						color: colors?.[name]?.color || undefined,
					},
					[`${status}.${className}::before`]: {
						backgroundColor: colors?.[name]?.markerColor || undefined,
					},
				})),
				getPaddingMarginStyles({
					margin: dimensions?.margin,
					padding: dimensions?.padding,
					className: selector,
				}),
			]}
		/>
	);
}
