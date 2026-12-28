import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { WCB_HEADING_PANEL_HEADING } from "../block-heading/WcbHeadingPanelHeading";
import type { WCB_HEADING_PANEL_BACKGROUND } from "../block-heading/WcbHeadingPanelBackground";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";
import metadata from "./block.json";

export type ArchiveTitleTag =
	| "h1"
	| "h2"
	| "h3"
	| "h4"
	| "h5"
	| "h6"
	| "div"
	| "p"
	| "span";

export type ArchiveTitleAlignment = "" | "left" | "center" | "right";

export interface ArchiveTitleAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	tagName: ArchiveTitleTag;
	showPrefix: boolean;
	alignment?: HasResponsive<ArchiveTitleAlignment>;
	styles_heading?: WCB_HEADING_PANEL_HEADING;
	styles_background?: WCB_HEADING_PANEL_BACKGROUND;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

export default metadata.attributes;
