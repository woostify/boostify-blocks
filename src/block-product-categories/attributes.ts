import metadata from "./block.json";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyLinkColorControlData } from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type CategoryAlignment = "" | "left" | "center" | "right";

export interface ProductCategoriesAttributes {
	uniqueId?: string;
	showLabel: boolean;
	label: string;
	separator: string;
	linkCategories: boolean;
	alignment?: HasResponsive<CategoryAlignment>;
	typography?: MyTypographyControlData;
	textColor?: string;
	linkColor?: MyLinkColorControlData;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
