import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";

export type StickyPosition = "bottom" | "top";
/** form: once the add to cart form is scrolled past. scroll: after scrollOffset pixels. */
export type StickyTrigger = "form" | "scroll";

export interface StickyBarStyle {
	backgroundColor: string;
	/** Width of the content inside the full width bar. */
	maxWidth: HasResponsive<string>;
	/** Space between the bar's items. */
	gap: HasResponsive<string>;
	zIndex: string;
	padding: HasResponsive<DimensionSettings>;
}

export interface StickyImageStyle {
	size: HasResponsive<string>;
	radius: HasResponsive<string>;
}

export interface StickyTextStyle {
	typography: MyTypographyControlData;
	color: string;
}

export interface StickyButtonStyle {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	backgroundColor: string;
	backgroundColorHover: string;
	radius: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
}

export interface ProductStickyAddToCartAttributes {
	uniqueId?: string;
	anchor?: string;
	position: StickyPosition;
	trigger: StickyTrigger;
	scrollOffset: number;
	hideOnDesktop: boolean;
	hideOnTablet: boolean;
	hideOnMobile: boolean;
	showImage: boolean;
	showTitle: boolean;
	showRating: boolean;
	showPrice: boolean;
	showQuantity: boolean;
	/** Simple and external products. An empty text uses WooCommerce's text. */
	buttonText: string;
	/** Variable and grouped products: the button scrolls to the product form. */
	optionsButtonText: string;
	hideOutOfStock: boolean;
	styles_bar?: Partial<StickyBarStyle>;
	styles_image?: Partial<StickyImageStyle>;
	styles_title?: Partial<StickyTextStyle>;
	styles_price?: Partial<StickyTextStyle>;
	styles_button?: Partial<StickyButtonStyle>;
}
