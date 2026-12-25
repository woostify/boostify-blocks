import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductMetaAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-meta/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductMetaAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-meta.${uniqueId}`;
	const meta = `${selector} .product_meta`;
	const link = `${meta} a`;
	const { styles_text: text, styles_link: links, itemGap } = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				getStyleObjectFromResponsiveAttr({
					className: meta,
					value: itemGap,
					prefix: "gap",
				}),
				text?.typography &&
					getTypographyStyles({ typography: text.typography, className: meta }),
				text?.color && { [meta]: { color: text.color } },
				links?.color && { [link]: { color: links.color } },
				links?.colorHover && {
					[`${link}:hover`]: { color: links.colorHover },
				},
				// The server preview prints the block wrapper again inside the
				// editor's: spacing goes on the outer one only.
				getPaddingMarginStyles({
					margin: dimensions?.margin,
					padding: dimensions?.padding,
					className: `${selector}:not(.${uniqueId} .${uniqueId})`,
				}),
			]}
		/>
	);
}
