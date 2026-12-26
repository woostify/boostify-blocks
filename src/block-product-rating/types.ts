import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type RatingAlignment = "" | "left" | "center" | "right";

export interface RatingStarsStyle {
	size: HasResponsive<string>;
	color: string;
	emptyColor: string;
}

export interface RatingTextStyle {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
}

export interface ProductRatingAttributes {
	uniqueId?: string;
	anchor?: string;
	showReviewCount: boolean;
	alignment?: HasResponsive<RatingAlignment>;
	/** Space between the stars and the review count. */
	itemGap?: HasResponsive<string>;
	styles_stars?: RatingStarsStyle;
	styles_text?: RatingTextStyle;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
