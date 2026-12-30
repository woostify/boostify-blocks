import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyLinkColorControlData } from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { MyIcon } from "../components/controls/SelectIcon/SelecIcon";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";
import metadata from "./block.json";

export type BreadcrumbAlignment = "" | "left" | "center" | "right";

export interface BreadcrumbAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	showHome: boolean;
	homeLabel: string;
	showHomeIcon: boolean;
	homeIcon?: MyIcon;
	showShop?: boolean;
	showCategories?: boolean;
	showCurrent: boolean;
	separator: string;
	alignment?: HasResponsive<BreadcrumbAlignment>;
	typography?: MyTypographyControlData;
	itemSpacing?: HasResponsive<string>;
	linkColor?: MyLinkColorControlData;
	currentItemColor?: string;
	separatorColor?: string;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
