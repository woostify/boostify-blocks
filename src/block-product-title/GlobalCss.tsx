import { Global, type CSSObject } from "@emotion/react";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getBackgroundColorGradientStyles from "../utils/getBackgroundColorGradientStyles";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductTitleAttributes } from "./attributes";

interface Props {
	uniqueId: string;
	attributes: ProductTitleAttributes;
}

const devices = ["Desktop", "Tablet", "Mobile"] as const;
const sides = ["top", "right", "bottom", "left"] as const;
type ResponsiveValue = Partial<
	Record<(typeof devices)[number], string | number>
>;

export default function GlobalCss({ uniqueId, attributes }: Props) {
	const {
		styles_heading: heading,
		styles_background: bg,
		styles_dimensions: sizes,
	} = attributes;
	// Override the theme's editor heading rules without affecting unstyled titles.
	const selector = `.block-editor-block-list__block.wp-block-boostify-blocks-product-title.product_title.${uniqueId}`;
	const text = `${selector} > .wcb-product-title__text`;
	const typography = heading?.typography;
	const color = heading?.textColor;
	const shadow = heading?.textShadow;
	const dim = sizes?.dimension;
	const { media_desktop, media_tablet } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
	const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
	const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);
	const base: CSSObject = {};
	const tabletRules: CSSObject = {};
	const mobileRules: CSSObject = {};
	const rules = { Desktop: base, Tablet: tabletRules, Mobile: mobileRules };

	// Match PHP's desktop-first cascade. A missing value inherits a wider breakpoint.
	function addResponsive(property: string, values?: ResponsiveValue) {
		for (const device of devices) {
			const value = values?.[device];
			if (value != null && value !== "") {
				const cssValue =
					property !== "lineHeight" && Number.isFinite(Number(value))
						? `${value}px`
						: value;
				// Respect the block's margins when Gutenberg adds canvas layout margins.
				rules[device][property] = property.startsWith("margin-")
					? `${cssValue} !important`
					: cssValue;
			}
		}
	}

	addResponsive("fontSize", typography?.fontSizes);
	addResponsive("lineHeight", typography?.lineHeight);
	addResponsive("letterSpacing", typography?.letterSpacing);
	for (const property of ["margin", "padding"] as const) {
		for (const side of sides) {
			const values = Object.fromEntries(
				devices.map((device) => [
					device,
					dim?.[property]?.[device]?.[side] ||
						(property === "margin" && side === "bottom"
							? heading?.marginBottom?.[device]
							: undefined),
				]),
			);
			addResponsive(`${property}-${side}`, values);
		}
	}

	return (
		<Global
			styles={[
				typography &&
					getTypographyStyles({
						typography: {
							...typography,
							fontSizes: { Desktop: undefined },
							lineHeight: { Desktop: undefined },
							letterSpacing: { Desktop: undefined },
						},
						className: selector,
					}),
				color &&
					getColorAndGradientStyles({
						textColor: {
							...color,
							colorType:
								color.colorType === "gradient" && color.gradient
									? "gradient"
									: "color",
						},
						className: text,
					}),
				shadow &&
					(shadow.color ||
						shadow.horizontal ||
						shadow.vertical ||
						shadow.blur) && {
						[text]: {
							textShadow: `${shadow.horizontal || 0}px ${
								shadow.vertical || 0
							}px ${shadow.blur || 0}px ${shadow.color || "rgb(0 0 0 / 0.2)"}`,
						},
					},
				bg?.background &&
					getBackgroundColorGradientStyles({
						background: bg.background,
						className: selector,
					}),
				{
					[selector]: {
						...base,
						[`@media (max-width: ${desktop - 1}px)`]: tabletRules,
						[`@media (max-width: ${tablet - 1}px)`]: mobileRules,
					},
				},
			]}
		/>
	);
}
