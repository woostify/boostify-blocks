import { memo } from "react";
import { Global, type CSSObject } from "@emotion/react";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getBackgroundColorGradientStyles from "../utils/getBackgroundColorGradientStyles";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductTitleAttributes } from "./attributes";

const devices = ["Desktop", "Tablet", "Mobile"] as const;
const sides = ["top", "right", "bottom", "left"] as const;
type ResponsiveValue = Partial<
	Record<(typeof devices)[number], string | number>
>;

function GlobalCss(attributes: ProductTitleAttributes & { isEditor?: boolean }) {
	const { uniqueId, isEditor = false } = attributes;
	if (!uniqueId) return null;
	const {
		styles_heading: heading,
		styles_background: bg,
		styles_dimensions: sizes,
	} = attributes;
	const selector = `.wp-block-boostify-blocks-product-title.product_title.${uniqueId}[data-uniqueid="${uniqueId}"]`;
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

	function cssZIndex(value?: string | number): number | undefined {
		if (value == null || value === "") {
			return undefined;
		}
		const num = Number(value);
		return Number.isFinite(num) ? Math.trunc(num) : undefined;
	}

	// Match PHP's desktop-first cascade. A missing value inherits a wider breakpoint.
	function addResponsive(property: string, values?: ResponsiveValue) {
		for (const device of devices) {
			const value = values?.[device];
			if (value != null && value !== "") {
				const trimmed = String(value).trim();
				if (!trimmed || (property !== "lineHeight" && /^[a-z%]+$/i.test(trimmed))) {
					continue;
				}
				const cssValue =
					property !== "lineHeight" && Number.isFinite(Number(trimmed))
						? `${trimmed}px`
						: trimmed;
				// Respect the block's margins when Gutenberg adds canvas layout margins.
				rules[device][property] = isEditor && property.startsWith("margin-")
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

	const {
		advance_motionEffect,
		advance_responsiveCondition = RESPONSIVE_CONDITON_DEMO,
		advance_zIndex = Z_INDEX_DEMO,
	} = attributes;
	const Desktop = cssZIndex(advance_zIndex.Desktop);
	const Tablet = cssZIndex(advance_zIndex.Tablet);
	const Mobile = cssZIndex(advance_zIndex.Mobile);
	const { isHiddenOnDesktop, isHiddenOnTablet, isHiddenOnMobile } =
		advance_responsiveCondition;

	return (
		<Global
			styles={[
				isEditor && getAdvanveDivWrapStyles({
					advance_motionEffect,
					advance_responsiveCondition,
					advance_zIndex,
					className: selector,
					defaultDisplay: attributes.tagName === "span" ? "inline" : "block",
				}),
				// PHP includes both endpoints in Tablet and preserves explicit zero values.
				{
					[selector]: {
						position: [Desktop, Tablet, Mobile].some((value) => value != null)
							? "relative"
							: undefined,
						zIndex: Desktop,
						[`@media (min-width: ${desktop + 1}px)`]: {
							display: !isEditor && isHiddenOnDesktop ? "none !important" : undefined,
						},
						[`@media (min-width: ${tablet}px) and (max-width: ${desktop}px)`]: {
							zIndex: Tablet ?? Desktop ?? (Mobile != null ? "auto" : undefined),
							display: !isEditor && isHiddenOnTablet ? "none !important" : undefined,
							...(isEditor && !isHiddenOnTablet && (isHiddenOnDesktop || isHiddenOnMobile) && {
								"&::before": { content: "none" },
							}),
						},
						[`@media (max-width: ${tablet - 1}px)`]: {
							zIndex: Mobile ?? Tablet ?? Desktop,
							display: !isEditor && isHiddenOnMobile ? "none !important" : undefined,
						},
					},
				},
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

export default memo(GlobalCss);
