import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

/** inline: quantity and button side by side. stacked: the button under the quantity. */
export type AddToCartLayout = "inline" | "stacked";

export interface AddToCartButtonStyle {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	backgroundColor: string;
	backgroundColorHover: string;
	radius: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
	/** Space between the quantity, the button and the buttons plugins add. */
	gap: HasResponsive<string>;
}

export interface AddToCartQuantityStyle {
	width: HasResponsive<string>;
	height: HasResponsive<string>;
	color: string;
	borderColor: string;
	radius: HasResponsive<string>;
}

/** Options of a variable product. */
export interface AddToCartVariationsStyle {
	labelTypography: MyTypographyControlData;
	labelColor: string;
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
