import type { MyMotionEffectData } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import type { MyResponsiveConditionControlData } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import type { MyZIndexControlData } from "../components/controls/MyZIndexControl/MyZIndexControl";
import metadata from "./block.json";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { TextColorControlData } from "../components/controls/MyTextColorControl/MyTextColorControl";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type PriceAlignment = "" | "left" | "center" | "right";

export interface PriceTextStyle {
	typography: MyTypographyControlData;
	textColor: TextColorControlData;
}

export interface ProductPriceAttributes {
	advance_motionEffect?: MyMotionEffectData;
	advance_responsiveCondition?: MyResponsiveConditionControlData;
	advance_zIndex?: MyZIndexControlData;
	uniqueId?: string;
	anchor?: string;
	alignment?: HasResponsive<PriceAlignment>;
	styles_price?: PriceTextStyle;
	styles_original_price?: PriceTextStyle;
	saleGap?: HasResponsive<string>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}

// WordPress also reads this schema when registering the block in PHP.
export default metadata.attributes;
