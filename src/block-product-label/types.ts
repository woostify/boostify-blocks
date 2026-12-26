import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type LabelAlignment = "" | "left" | "center" | "right";
export type LabelLayout = "inline" | "stacked";
/** The label styles of Woostify Pro's Product Label add-on. */
export type LabelShape =
	| "circle"
	| "square"
	| "rounded"
	| "pill"
	| "leaf"
	| "parallelogram"
	| "teardrop"
	| "ribbon"
	| "tag-left";
export type LabelType = "sale" | "outOfStock" | "new" | "featured" | "custom";

export interface LabelColors {
	background: string;
	color: string;
}

export interface ProductLabelAttributes {
	uniqueId?: string;
	anchor?: string;
	showSale: boolean;
	saleFormat: "percent" | "text";
	/** An empty text uses the theme's text. */
	saleText: string;
	showOutOfStock: boolean;
	outOfStockText: string;
	showNew: boolean;
	newText: string;
	newDays: number;
	showFeatured: boolean;
	featuredText: string;
	showCustom: boolean;
	layout: LabelLayout;
	shape: LabelShape;
	alignment?: HasResponsive<LabelAlignment>;
	/** Space between the labels. */
	itemGap?: HasResponsive<string>;
	styles_text?: { typography: MyTypographyControlData };
	styles_colors?: Partial<Record<LabelType, LabelColors>>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
