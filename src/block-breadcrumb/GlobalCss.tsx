import { memo } from "react";
import { Global, type CSSObject } from "@emotion/react";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getTypographyStyles, {
	type TypographyDeviceType,
} from "../utils/getTypographyStyles";
import type { BreadcrumbAlignment, BreadcrumbAttributes } from "./attributes";

const { media_desktop, media_tablet } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);
const sides = ["top", "right", "bottom", "left"] as const;

const JUSTIFY_MAP: Record<Exclude<BreadcrumbAlignment, "">, string> = {
	left: "flex-start",
	center: "center",
	right: "flex-end",
};

// Use the same desktop-first cascade as the PHP style generator.
function responsive(
	rules: (device: TypographyDeviceType) => CSSObject,
): CSSObject {
	return {
		...rules("Desktop"),
		[`@media (max-width: ${desktop - 1}px)`]: rules("Tablet"),
		[`@media (max-width: ${tablet - 1}px)`]: rules("Mobile"),
	};
}

function cssLength(value?: string | number) {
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

function cssZIndex(value?: string | number) {
	if (value == null || value === "") {
		return undefined;
	}
	const num = Number(value);
	return Number.isFinite(num) ? Math.trunc(num) : undefined;
}

function GlobalCss(
	attributes: BreadcrumbAttributes & { isEditor?: boolean },
) {
	const { uniqueId, isEditor = false } = attributes;
	if (!uniqueId) return null;

	const wrapper = `.wp-block-boostify-blocks-breadcrumb.${uniqueId}[data-uniqueid="${uniqueId}"]`;
	const list = `${wrapper} .wcb-breadcrumb__list`;
	const link = `${wrapper} .wcb-breadcrumb__link`;
	const current = `${wrapper} .wcb-breadcrumb__current`;
	const separator = `${wrapper} .wcb-breadcrumb__separator`;
	const text = `${list}, ${link}, ${current}`;

	const {
		alignment,
		typography,
		itemSpacing,
		linkColor,
		currentItemColor,
		separatorColor,
		styles_dimensions,
	} = attributes;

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
				isEditor &&
					getAdvanveDivWrapStyles({
						advance_motionEffect,
						advance_responsiveCondition,
						advance_zIndex,
						className: wrapper,
						defaultDisplay: "block",
					}),
				// PHP includes both endpoints in Tablet and preserves explicit zero values.
				{
					[wrapper]: {
						position: [Desktop, Tablet, Mobile].some((value) => value != null)
							? "relative"
							: undefined,
						zIndex: Desktop,
						[`@media (min-width: ${desktop + 1}px)`]: {
							display:
								!isEditor && isHiddenOnDesktop ? "none !important" : undefined,
						},
						[`@media (min-width: ${tablet}px) and (max-width: ${desktop}px)`]: {
							zIndex:
								Tablet ?? Desktop ?? (Mobile != null ? "auto" : undefined),
							display:
								!isEditor && isHiddenOnTablet ? "none !important" : undefined,
							...(isEditor &&
								!isHiddenOnTablet &&
								(isHiddenOnDesktop || isHiddenOnMobile) && {
									"&::before": { content: "none" },
								}),
						},
						[`@media (max-width: ${tablet - 1}px)`]: {
							zIndex: Mobile ?? Tablet ?? Desktop,
							display:
								!isEditor && isHiddenOnMobile ? "none !important" : undefined,
						},
					},
				},
				typography &&
					getTypographyStyles({
						className: text,
						typography: {
							...typography,
							textDecoration: undefined,
							fontSizes: { Desktop: undefined },
							lineHeight: { Desktop: undefined },
							letterSpacing: { Desktop: undefined },
						},
					}),
				{
					[wrapper]: responsive((device) => {
						const rules: CSSObject = {
							textAlign: alignment?.[device] || undefined,
						};
						const dimensions = styles_dimensions?.dimension;
						for (const side of sides) {
							const margin = cssLength(dimensions?.margin?.[device]?.[side]);
							rules[`padding-${side}`] = cssLength(
								dimensions?.padding?.[device]?.[side],
							);
							// Gutenberg gives layout margins priority in the canvas.
							rules[`margin-${side}`] =
								isEditor && margin ? `${margin} !important` : margin;
						}
						return rules;
					}),
					[list]: responsive((device) => {
						const align = alignment?.[device];
						return {
							justifyContent:
								align && align in JUSTIFY_MAP
									? JUSTIFY_MAP[align as Exclude<BreadcrumbAlignment, "">]
									: undefined,
							columnGap: cssLength(itemSpacing?.[device]),
						};
					}),
					[text]: responsive((device) => ({
						fontSize: cssLength(typography?.fontSizes?.[device]),
						letterSpacing: cssLength(typography?.letterSpacing?.[device]),
						lineHeight: cssLineHeight(typography?.lineHeight?.[device]),
					})),
					[`${link}, ${current}`]: {
						textDecoration:
							typography?.textDecoration &&
							typography.textDecoration !== "undefined"
								? typography.textDecoration
								: undefined,
					},
					[link]: { color: linkColor?.Normal?.color || undefined },
					[`${link}:is(:hover, :focus-visible)`]: {
						color: linkColor?.Hover?.color || undefined,
					},
					[current]: { color: currentItemColor || undefined },
					[separator]: { color: separatorColor || undefined },
				},
			]}
		/>
	);
}

export default memo(GlobalCss);
