import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyLinkColorControlData } from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_BACKGROUND } from "../block-heading/WcbHeadingPanelBackground";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";
import metadata from "./block.json";

export type ArchiveDescriptionAlignment = "" | "left" | "center" | "right";

export interface ArchiveDescriptionAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	showOnPaged: boolean;
	alignment?: HasResponsive<ArchiveDescriptionAlignment>;
	typography?: MyTypographyControlData;
	textColor?: string;
	linkColor?: MyLinkColorControlData;
	styles_background?: WCB_HEADING_PANEL_BACKGROUND;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
