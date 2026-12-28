import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

/** link: text with an icon. button: boxed, with a background and a border. */
export type CompareAppearance = "link" | "button";
export type CompareIconPosition = "before" | "after";
/** justify: the button takes the full width. */
export type CompareAlignment = "" | "left" | "center" | "right" | "justify";

export interface CompareButtonStyle {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	/** The product is in the compare list. */
	colorActive: string;
	backgroundColor: string;
	backgroundColorHover: string;
	backgroundColorActive: string;
	borderColor: string;
	borderColorHover: string;
	borderWidth: HasResponsive<string>;
	radius: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
	iconSize: HasResponsive<string>;
	/** Space between the icon and the text. */
	gap: HasResponsive<string>;
}

export interface ProductCompareButtonAttributes {
	uniqueId?: string;
	anchor?: string;
	appearance: CompareAppearance;
	showIcon: boolean;
	showText: boolean;
	iconPosition: CompareIconPosition;
	/** An empty text uses "Compare". */
	text: string;
	/** Shown once the product is in the compare list. An empty text uses a default. */
	activeText: string;
	alignment?: HasResponsive<CompareAlignment>;
	styles_button?: Partial<CompareButtonStyle>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
