import type { CSSProperties } from "react";
import { WCB_HEADING_PANEL_HEADING_DEMO } from "../block-heading/WcbHeadingPanelHeading";
import { WCB_HEADING_PANEL_BACKGROUND_DEMO } from "../block-heading/WcbHeadingPanelBackground";
import { WCB_HEADING_PANEL_DIMENSION_DEMO } from "../block-heading/WcbHeadingPanelDimension";
import { FONT_APPEARANCE_OPTIONS } from "../components/controls/SelectFontAppearance";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { LegacyBlockStyle, ProductTitleAttributes } from "./attributes";

const sides = ["top", "right", "bottom", "left"] as const;
type Side = (typeof sides)[number];
type Spacing = "margin" | "padding";

const preset = (type: string, slug?: string) =>
	slug ? `var(--wp--preset--${type}--${slug})` : "";
function cssValue<T extends string | number | undefined>(value: T): T | string {
	return typeof value === "string" && value.startsWith("var:preset|")
		? `var(--wp--${value.slice(4).replace(/\|/g, "--")})`
		: value;
}

function spacingProperty(
	property: Spacing,
	side: Side,
): `${Spacing}${Capitalize<Side>}` {
	return `${property}${side[0].toUpperCase()}${side.slice(
		1,
	)}` as `${Spacing}${Capitalize<Side>}`;
}

function legacySpacing(spacing: LegacyBlockStyle["spacing"]): CSSProperties {
	const result: CSSProperties = {};
	for (const property of ["margin", "padding"] as const) {
		for (const side of sides) {
			result[spacingProperty(property, side)] = cssValue(
				spacing?.[property]?.[side],
			);
		}
	}
	return result;
}

// Preserve core styles saved before Product Title adopted Boostify's inspector.
export function getLegacyStyle(
	attributes: ProductTitleAttributes,
): CSSProperties {
	const {
		style = {},
		fontSize,
		fontFamily,
		textColor,
		backgroundColor,
		gradient,
	} = attributes;
	const typography = style.typography;
	return {
		...typography,
		...legacySpacing(style.spacing),
		fontSize: preset("font-size", fontSize) || cssValue(typography?.fontSize),
		fontFamily:
			preset("font-family", fontFamily) || cssValue(typography?.fontFamily),
		lineHeight: cssValue(typography?.lineHeight),
		letterSpacing: cssValue(typography?.letterSpacing),
		color: preset("color", textColor) || cssValue(style.color?.text),
		backgroundColor:
			preset("color", backgroundColor) || cssValue(style.color?.background),
		backgroundImage:
			preset("gradient", gradient) || cssValue(style.color?.gradient),
	};
}

interface PanelValues {
	heading: NonNullable<ProductTitleAttributes["styles_heading"]>;
	background: NonNullable<ProductTitleAttributes["styles_background"]>;
	dimensions: NonNullable<ProductTitleAttributes["styles_dimensions"]>;
}

export function getPanelValues(
	attributes: ProductTitleAttributes,
	legacy: CSSProperties,
): PanelValues {
	const heading = WCB_HEADING_PANEL_HEADING_DEMO;
	const background = WCB_HEADING_PANEL_BACKGROUND_DEMO;
	const dimensions = WCB_HEADING_PANEL_DIMENSION_DEMO;
	const savedAppearance =
		legacy.fontWeight || legacy.fontStyle
			? FONT_APPEARANCE_OPTIONS.find(
					({ style }) =>
						style?.fontWeight === String(legacy.fontWeight || "400") &&
						style?.fontStyle === (legacy.fontStyle || "normal"),
			  )
			: undefined;
	const spacing = (key: Spacing) => ({
		Desktop: {
			top: String(legacy[spacingProperty(key, "top")] ?? ""),
			right: String(legacy[spacingProperty(key, "right")] ?? ""),
			bottom: String(legacy[spacingProperty(key, "bottom")] ?? ""),
			left: String(legacy[spacingProperty(key, "left")] ?? ""),
		} satisfies DimensionSettings,
	});
	const dimension = attributes.styles_dimensions?.dimension ?? {
		...dimensions.dimension,
		margin: spacing("margin"),
		padding: spacing("padding"),
	};
	const margin: PanelValues["dimensions"]["dimension"]["margin"] = {
		...dimension.margin,
	};
	const oldMargin = attributes.styles_heading?.marginBottom;
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		const bottom = oldMargin?.[device];
		if (bottom && !margin[device]?.bottom) {
			margin[device] = {
				top: "",
				right: "",
				left: "",
				...margin[device],
				bottom,
			};
		}
	}

	return {
		heading: attributes.styles_heading ?? {
			...heading,
			typography: {
				...heading.typography,
				fontSizes: { Desktop: String(legacy.fontSize ?? "") },
				lineHeight: { Desktop: legacy.lineHeight },
				letterSpacing: { Desktop: legacy.letterSpacing },
				textDecoration: legacy.textDecoration,
				textTransform: legacy.textTransform,
				fontFamily: legacy.fontFamily,
				appearance: savedAppearance ?? heading.typography.appearance,
			},
			textColor: { ...heading.textColor, color: legacy.color || "" },
			marginBottom: { Desktop: String(legacy.marginBottom ?? "") },
		},
		background: attributes.styles_background ?? {
			background: {
				...background.background,
				bgType: legacy.backgroundImage ? "gradient" : "color",
				color: legacy.backgroundColor || "",
				gradient: legacy.backgroundImage || "",
			},
		},
		dimensions: { dimension: { ...dimension, margin } },
	};
}
