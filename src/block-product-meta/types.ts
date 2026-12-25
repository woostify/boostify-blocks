import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type MetaAlignment = "" | "left" | "center" | "right";
export type MetaLayout = "stacked" | "inline";

export interface MetaTextStyle {
	typography: MyTypographyControlData;
	color: string;
}

export interface MetaLinkStyle {
	color: string;
	colorHover: string;
}

export interface ProductMetaAttributes {
	uniqueId?: string;
	anchor?: string;
	showSku: boolean;
	showCategories: boolean;
	showTags: boolean;
	showBrands: boolean;
	layout: MetaLayout;
	alignment?: HasResponsive<MetaAlignment>;
	/** Space between the meta items. */
	itemGap?: HasResponsive<string>;
	styles_text?: MetaTextStyle;
	styles_link?: MetaLinkStyle;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
