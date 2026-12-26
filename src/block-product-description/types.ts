import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type DescriptionAlignment = "" | "left" | "center" | "right";

export interface DescriptionTextStyle {
	typography: MyTypographyControlData;
	color: string;
}

export interface DescriptionLinkStyle {
	color: string;
	colorHover: string;
}

export interface ProductDescriptionAttributes {
	uniqueId?: string;
	anchor?: string;
	alignment?: HasResponsive<DescriptionAlignment>;
	styles_text?: DescriptionTextStyle;
	styles_link?: DescriptionLinkStyle;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
