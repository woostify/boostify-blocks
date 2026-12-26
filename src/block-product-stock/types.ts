import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type StockAlignment = "" | "left" | "center" | "right";
export type StockMarker = "none" | "dot" | "icon";
export type StockStatus = "inStock" | "lowStock" | "backorder" | "outOfStock";

export interface StockColors {
	color: string;
	/** An empty color uses the text color. */
	markerColor: string;
}

export interface StockMarkerStyle {
	size: HasResponsive<string>;
	/** Space between the marker and the text. */
	gap: HasResponsive<string>;
}

export interface ProductStockAttributes {
	uniqueId?: string;
	anchor?: string;
	showInStock: boolean;
	/** An empty text uses WooCommerce's text. {stock} is the quantity. */
	inStockText: string;
	/** When off, a low stock product shows the in stock status. */
	showLowStock: boolean;
	lowStockText: string;
	showBackorder: boolean;
	backorderText: string;
	showOutOfStock: boolean;
	outOfStockText: string;
	marker: StockMarker;
	alignment?: HasResponsive<StockAlignment>;
	styles_text?: { typography: MyTypographyControlData };
	styles_marker?: StockMarkerStyle;
	styles_colors?: Partial<Record<StockStatus, StockColors>>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
