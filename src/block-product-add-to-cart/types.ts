import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { BorderRadiusSettings } from "../components/controls/MyBorderControl/types";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

/** inline: quantity and button side by side. stacked: the button under the quantity. */
export type AddToCartLayout = "inline" | "stacked";

export type AddToCartBorderStyle =
	| ""
	| "solid"
	| "dashed"
	| "dotted"
	| "double"
	| "groove"
	| "none";

/** Each part left empty keeps the theme's, or 1px solid when another part is set. */
export interface AddToCartBorder {
	borderStyle: AddToCartBorderStyle;
	borderWidth: HasResponsive<DimensionSettings>;
	borderColor: string;
}

export interface AddToCartButtonStyle extends AddToCartBorder {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	backgroundColor: string;
	backgroundColorHover: string;
	borderColorHover: string;
	/** Not used by a full width button. */
	width: HasResponsive<string>;
	radius: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
	margin: HasResponsive<DimensionSettings>;
	/** Space between the quantity, the button and the buttons plugins add. */
	gap: HasResponsive<string>;
}

export interface AddToCartQuantityStyle extends AddToCartBorder {
	typography: MyTypographyControlData;
	width: HasResponsive<string>;
	height: HasResponsive<string>;
	color: string;
	backgroundColor: string;
	padding: HasResponsive<DimensionSettings>;
	margin: HasResponsive<DimensionSettings>;
	radius: HasResponsive<BorderRadiusSettings>;
	/** The theme's minus and plus buttons. */
	iconColor: string;
	iconSize: HasResponsive<string>;
}

/** Options of a variable product. */
export interface AddToCartVariationsStyle {
	labelTypography: MyTypographyControlData;
	labelColor: string;
	/** With labelBlock only. */
	labelMargin: HasResponsive<DimensionSettings>;
	selectBorderColor: string;
	selectRadius: HasResponsive<string>;
	/** Space between the options, and before the button. */
	gap: HasResponsive<string>;
}

export interface ProductAddToCartAttributes {
	uniqueId?: string;
	anchor?: string;
	layout: AddToCartLayout;
	fullWidthButton: boolean;
	/** Options of a variable product: the label on its own line, above the options. */
	labelBlock: boolean;
	/** Off: the minimum quantity is added. Grouped products keep theirs. */
	showQuantity: boolean;
	/** WooCommerce's stock text above the button, and the variation's. */
	showStock: boolean;
	/** Woostify Pro prints its compare button in the form. Use the Compare Button block instead. */
	showCompare: boolean;
	/** Simple and variable products. An empty text uses WooCommerce's text. */
	buttonText: string;
	styles_button?: Partial<AddToCartButtonStyle>;
	styles_quantity?: Partial<AddToCartQuantityStyle>;
	styles_variations?: Partial<AddToCartVariationsStyle>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
