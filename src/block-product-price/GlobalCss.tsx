import { memo } from "react";
import { Global, type CSSObject } from "@emotion/react";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { PriceTextStyle, ProductPriceAttributes } from "./attributes";

type Device = "Desktop" | "Tablet" | "Mobile";

const { media_tablet, media_desktop } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);

function getResponsiveStyles(getRules: (device: Device) => CSSObject): CSSObject {
	return {
		...getRules("Desktop"),
		[`@media (max-width: ${desktop - 1}px)`]: getRules("Tablet"),
		[`@media (max-width: ${tablet - 1}px)`]: getRules("Mobile"),
	};
}

function cssLength(value?: string | number): string | undefined {
	if (value == null || value === "") {
		return undefined;
	}
	const trimmed = String(value).trim();
	if (!trimmed || /^[a-z%]+$/i.test(trimmed)) {
		return undefined;
	}
	return Number.isFinite(Number(trimmed)) ? `${trimmed}px` : trimmed;
}

function cssLineHeight(value?: string | number) {
	if (value == null || value === "") {
		return undefined;
	}
	return value;
}

function cssZIndex(value?: string | number): number | undefined {
	if (value == null || value === "") {
		return undefined;
	}
	const num = Number(value);
	return Number.isFinite(num) ? Math.trunc(num) : undefined;
}

// Gutenberg uses important margin declarations to position blocks in the canvas.
function marginValue(value: string | number | undefined, isEditor: boolean): string | undefined {
	const length = cssLength(value);
	return isEditor && length ? `${length} !important` : length;
}

function getPriceStyle(style: PriceTextStyle | undefined, className: string) {
	const typography = style?.typography;
	const color = style?.textColor;
	return [
		typography &&
			getTypographyStyles({
				typography: {
					...typography,
					fontSizes: { Desktop: undefined },
					lineHeight: { Desktop: undefined },
					letterSpacing: { Desktop: undefined },
				},
				className,
			}),
		{
			[className]: getResponsiveStyles((device) => ({
				fontSize: cssLength(typography?.fontSizes?.[device]),
				lineHeight: cssLineHeight(typography?.lineHeight?.[device]),
				letterSpacing: cssLength(typography?.letterSpacing?.[device]),
			})),
		},
		color &&
			getColorAndGradientStyles({
				textColor: {
					...color,
					colorType:
						color.colorType === "gradient" && color.gradient
							? "gradient"
							: "color",
				},
				className,
			}),
	];
}

function GlobalCss(attributes: ProductPriceAttributes & { isEditor?: boolean }) {
	const { uniqueId, isEditor = false } = attributes;
	if (!uniqueId) return null;
	const selector = `.wp-block-boostify-blocks-product-price.${uniqueId}[data-uniqueid="${uniqueId}"]`;
	const price = `${selector} .wcb-product-price__amount`;
	const dimensions = attributes.styles_dimensions?.dimension;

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
					defaultDisplay: "block",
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
				...getPriceStyle(
					attributes.styles_price,
					`${price} :is(.amount, .amount + span[aria-hidden=true]):not(del *)`,
				),
				...getPriceStyle(
					attributes.styles_original_price,
					`${price} del .woocommerce-Price-amount`,
				),
				{
					[selector]: getResponsiveStyles((device) => {
						const padding = dimensions?.padding?.[device];
						const margin = dimensions?.margin?.[device];
						return {
							textAlign: attributes.alignment?.[device] || undefined,
							paddingTop: cssLength(padding?.top),
							paddingRight: cssLength(padding?.right),
							paddingBottom: cssLength(padding?.bottom),
							paddingLeft: cssLength(padding?.left),
							marginTop: marginValue(margin?.top, isEditor),
							marginRight: marginValue(margin?.right, isEditor),
							marginBottom: marginValue(margin?.bottom, isEditor),
							marginLeft: marginValue(margin?.left, isEditor),
						};
					}),
					[`${price} del`]: getResponsiveStyles((device) => ({
						marginInlineEnd: cssLength(attributes.saleGap?.[device]),
					})),
				},
			]}
		/>
	);
}

export default memo(GlobalCss);
