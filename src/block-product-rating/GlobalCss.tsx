import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductRatingAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-rating/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductRatingAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-rating.${uniqueId}`;
	const rating = `${selector} div.woocommerce-product-rating`;
	const starRating = `${rating} div.star-rating`;
	const link = `${rating} .woocommerce-review-link`;
	const { styles_stars: stars, styles_text: text, itemGap } = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				getStyleObjectFromResponsiveAttr({
					className: rating,
					value: itemGap,
					prefix: "gap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: starRating,
					value: stars?.size,
					prefix: "fontSize",
				}),
				stars?.emptyColor && {
					[`${starRating}::before`]: { backgroundColor: stars.emptyColor },
				},
				stars?.color && {
					[`${starRating} > span::before`]: { backgroundColor: stars.color },
				},
				text?.typography &&
					getTypographyStyles({ typography: text.typography, className: link }),
				text?.color && { [link]: { color: text.color } },
				text?.colorHover && {
					[`${link}:hover`]: { color: text.colorHover },
				},
				getPaddingMarginStyles({
					margin: dimensions?.margin,
					padding: dimensions?.padding,
					className: selector,
				}),
			]}
		/>
	);
}
