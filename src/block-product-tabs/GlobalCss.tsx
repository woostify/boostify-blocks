import { Global } from "@emotion/react";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductTabsAttributes } from "./types";

/** Editor styles. Mirrors includes/blocks/block-product-tabs/frontend.css.php. */
export default function GlobalCss({
	uniqueId,
	attributes,
}: {
	uniqueId: string;
	attributes: ProductTabsAttributes;
}) {
	const selector = `.wp-block-boostify-blocks-product-tabs.${uniqueId}`;
	const tab = `${selector} .wcb-product-tabs__tab`;
	const accordionTitle = `${selector} .wcb-product-tabs__accordion-title`;
	const titles = `${tab}, ${accordionTitle}`;
	const hover = `${tab}:not(.is-active):hover, ${accordionTitle}[aria-expanded="false"]:hover`;
	const active = `${tab}.is-active, ${accordionTitle}[aria-expanded="true"]`;
	const panel = `${selector} .wcb-product-tabs__panel`;
	// The layout class is on the server rendered copy inside the editor wrapper
	// that has the uniqueId, and on the uniqueId element itself on the frontend.
	const inLayout = (layout: string, rest = "") =>
		`${selector}.wcb-product-tabs--${layout}${rest}, ${selector} .wcb-product-tabs--${layout}${rest}`;
	const { styles_nav: nav, styles_panel: content } = attributes;
	const dimensions = attributes.styles_dimensions?.dimension;

	return (
		<Global
			styles={[
				nav?.typography &&
					getTypographyStyles({ typography: nav.typography, className: titles }),
				{
					[titles]: {
						color: nav?.color || undefined,
						// Inactive tabs are faded by default; a chosen color is shown as is.
						opacity: nav?.color ? 1 : undefined,
						backgroundColor: nav?.backgroundColor || undefined,
					},
					[hover]: { color: nav?.colorHover || undefined },
					[active]: {
						color: nav?.colorActive || undefined,
						backgroundColor: nav?.backgroundColorActive || undefined,
					},
					// body: wins over the layout's own border colors.
					[`body ${tab}.is-active`]: {
						borderColor: nav?.indicatorColor || undefined,
					},
				},
				getPaddingMarginStyles({ padding: nav?.padding, className: tab }),
				getPaddingMarginStyles({
					padding: nav?.padding,
					className: accordionTitle,
				}),
				getStyleObjectFromResponsiveAttr({
					className: `${selector} .wcb-product-tabs__nav`,
					value: nav?.gap,
					prefix: "gap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: inLayout("horizontal", " .wcb-product-tabs__nav"),
					value: nav?.spacing,
					prefix: "marginBottom",
				}),
				getStyleObjectFromResponsiveAttr({
					className: inLayout("vertical"),
					value: nav?.spacing,
					prefix: "columnGap",
				}),
				getStyleObjectFromResponsiveAttr({
					className: inLayout("vertical", " .wcb-product-tabs__nav"),
					value: nav?.width,
					prefix: "width",
				}),
				content?.typography &&
					getTypographyStyles({
						typography: content.typography,
						className: panel,
					}),
				{
					[panel]: {
						color: content?.color || undefined,
						backgroundColor: content?.backgroundColor || undefined,
					},
					[`body ${selector} .wcb-product-tabs__nav, body ${selector} .wcb-product-tabs__item`]:
						{ borderColor: content?.borderColor || undefined },
				},
				getPaddingMarginStyles({ padding: content?.padding, className: panel }),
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
