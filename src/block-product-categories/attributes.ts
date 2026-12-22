import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import metadata from "./block.json";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyLinkColorControlData } from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type CategoryAlignment = "" | "left" | "center" | "right";
export type CategoryLevel = "all" | "top_level" | "leaf";

export interface ProductCategoriesAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	showLabel: boolean;
	label: string;
	separator: string;
	linkCategories: boolean;
	excludeCategories?: number[];
	categoryLevel?: CategoryLevel;
	alignment?: HasResponsive<CategoryAlignment>;
	typography?: MyTypographyControlData;
	textColor?: string;
	linkColor?: MyLinkColorControlData;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
