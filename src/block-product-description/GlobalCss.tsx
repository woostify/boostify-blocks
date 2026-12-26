import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductDescriptionAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-description/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductDescriptionAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-description.${uniqueId}`;
	const content = `${selector} .wcb-product-description__content`;
	// Buttons keep their own colors.
	const link = `${content} a:not(.button):not(.wp-element-button)`;
	const { styles_text: text, styles_link: links } = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				text?.typography &&
					getTypographyStyles({
						typography: text.typography,
						className: content,
					}),
				text?.color && { [content]: { color: text.color } },
				links?.color && { [link]: { color: links.color } },
				links?.colorHover && {
					[`${link}:hover`]: { color: links.colorHover },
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
