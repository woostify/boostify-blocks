import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import { LABELS } from "./constants";
import type { ProductLabelAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-label/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductLabelAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-label.${uniqueId}`;
	const label = `${selector} .wcb-product-label__item`;
	const { styles_text: text, styles_colors: colors, itemGap } = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				getStyleObjectFromResponsiveAttr({
					className: `${selector} .wcb-product-label__list`,
					value: itemGap,
					prefix: "gap",
				}),
				text?.typography &&
					getTypographyStyles({ typography: text.typography, className: label }),
				...LABELS.map(({ type, className }) => ({
					[`${label}.${className}`]: {
						color: colors?.[type]?.color || undefined,
						backgroundColor: colors?.[type]?.background || undefined,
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
