import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import metadata from "./block.json";
import type { CSSProperties } from "react";
import type { WCB_HEADING_PANEL_HEADING } from "../block-heading/WcbHeadingPanelHeading";
import type { WCB_HEADING_PANEL_BACKGROUND } from "../block-heading/WcbHeadingPanelBackground";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";

export type TitleTag =
	| "h1"
	| "h2"
	| "h3"
	| "h4"
	| "h5"
	| "h6"
	| "div"
	| "p"
	| "span";
export type TitleAlignment = "" | "left" | "center" | "right" | "justify";

type LegacyTypography = Pick<
	CSSProperties,
	| "fontFamily"
	| "fontSize"
	| "fontWeight"
	| "fontStyle"
	| "lineHeight"
	| "letterSpacing"
	| "textDecoration"
	| "textTransform"
>;

export interface LegacyBlockStyle {
	typography?: LegacyTypography;
	spacing?: {
		margin?: Partial<DimensionSettings>;
		padding?: Partial<DimensionSettings>;
	};
	color?: {
		text?: string;
		background?: string;
		gradient?: string;
	};
}

export interface ProductTitleAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	tagName: TitleTag;
	textAlign: TitleAlignment;
	tabletAlign: TitleAlignment;
	mobileAlign: TitleAlignment;
	uniqueId?: string;
	anchor?: string;
	styles_heading?: WCB_HEADING_PANEL_HEADING;
	styles_background?: WCB_HEADING_PANEL_BACKGROUND;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
	style?: LegacyBlockStyle;
	textColor?: string;
	backgroundColor?: string;
	gradient?: string;
	fontSize?: string;
	fontFamily?: string;
}

// WordPress also reads this schema when registering the block in PHP.
export default metadata.attributes;
