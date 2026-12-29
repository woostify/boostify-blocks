import { memo } from "react";
import { Global, type CSSObject } from "@emotion/react";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import { DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES } from "../________";
import getBackgroundColorGradientStyles from "../utils/getBackgroundColorGradientStyles";
import getTypographyStyles, {
	type TypographyDeviceType,
} from "../utils/getTypographyStyles";
import type { ArchiveDescriptionAttributes } from "./attributes";

const { media_desktop, media_tablet } = DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const tablet = Math.max(0, parseInt(media_tablet, 10)) || 768;
const desktop = Math.max(tablet + 1, parseInt(media_desktop, 10) || 1024);
const sides = ["top", "right", "bottom", "left"] as const;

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

function cssZIndex(value?: string | number): number | undefined {
	if (value == null || value === "") {
		return undefined;
	}
	const num = Number(value);
	return Number.isFinite(num) ? Math.trunc(num) : undefined;
}

function GlobalCss(
	attributes: ArchiveDescriptionAttributes & { isEditor?: boolean },
) {
	const { uniqueId, isEditor = false } = attributes;
	if (!uniqueId) return null;

	const {
		alignment,
		typography,
		textColor,
		linkColor,
		styles_background: bg,
		styles_dimensions: sizes,
	} = attributes;
	const wrapper = `.wp-block-boostify-blocks-archive-description.${uniqueId}[data-uniqueid="${uniqueId}"]`;
	const content = `${wrapper} .wcb-archive-description__content`;
	const text = `${content}, ${content} p`;
	const link = `${content} a`;
	const dim = sizes?.dimension;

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
						typography: {
							...typography,
							fontSizes: { Desktop: undefined },
							lineHeight: { Desktop: undefined },
							letterSpacing: { Desktop: undefined },
						},
						className: text,
					}),
				bg?.background &&
					getBackgroundColorGradientStyles({
						background: bg.background,
						className: wrapper,
					}),
				{
					[wrapper]: responsive((device) => {
						const rules: CSSObject = {
							textAlign: alignment?.[device] || undefined,
						};
						for (const side of sides) {
							const margin = cssLength(dim?.margin?.[device]?.[side]);
							rules[`padding-${side}`] = cssLength(
								dim?.padding?.[device]?.[side],
							);
							// Respect the block's margins when Gutenberg adds canvas layout margins.
							rules[`margin-${side}`] =
								isEditor && margin ? `${margin} !important` : margin;
						}
						return rules;
					}),
					[text]: responsive((device) => ({
						fontSize: cssLength(typography?.fontSizes?.[device]),
						lineHeight: cssLineHeight(typography?.lineHeight?.[device]),
						letterSpacing: cssLength(typography?.letterSpacing?.[device]),
					})),
					[content]: { color: textColor || undefined },
					[link]: { color: linkColor?.Normal?.color || undefined },
					[`${link}:is(:hover, :focus-visible)`]: {
						color: linkColor?.Hover?.color || undefined,
					},
				},
			]}
		/>
	);
}

export default memo(GlobalCss);
