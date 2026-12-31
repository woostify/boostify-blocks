import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyBorderControlData } from "../components/controls/MyBorderControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";
import metadata from "./block.json";

export type SortAlignment = "" | "left" | "center" | "right";

export interface SortAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	showLabel: boolean;
	label: string;
	alignment?: HasResponsive<SortAlignment>;
	selectWidth?: HasResponsive<string>;
	selectTypography?: MyTypographyControlData;
	selectTextColor?: string;
	selectBackgroundColor?: string;
	selectBorder?: MyBorderControlData;
	labelTypography?: MyTypographyControlData;
	labelColor?: string;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
