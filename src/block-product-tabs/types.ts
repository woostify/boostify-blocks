import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { MyTypographyControlData } from "../components/controls/MyTypographyControl/types";
import type { WCB_HEADING_PANEL_DIMENSION } from "../block-heading/WcbHeadingPanelDimension";

export type ProductTabsLayout = "horizontal" | "vertical" | "accordion";
/** Position of the tab titles of the horizontal layout. */
export type ProductTabsAlignment = "" | "left" | "center" | "right" | "justify";

/** Tab titles, and the accordion titles. */
export interface ProductTabsNavStyle {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	colorActive: string;
	backgroundColor: string;
	backgroundColorActive: string;
	/** Line under (or beside) the active tab. */
	indicatorColor: string;
	/** Space between the tab titles. */
	gap: HasResponsive<string>;
	/** Space between the tab titles and the content. */
	spacing: HasResponsive<string>;
	/** Width of the tab titles column in the vertical layout. */
	width: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
}

export interface ProductTabsPanelStyle {
	typography: MyTypographyControlData;
	color: string;
	backgroundColor: string;
	/** Lines under the tab titles and between the accordion items. */
	borderColor: string;
	padding: HasResponsive<DimensionSettings>;
}

export interface ProductTabsAttributes {
	uniqueId?: string;
	anchor?: string;
	layout: ProductTabsLayout;
	/** Show the tabs as an accordion on mobile, whatever the layout. */
	mobileAccordion: boolean;
	/** Accordion: open the first tab on load. */
	accordionFirstOpen: boolean;
	showDescription: boolean;
	/** An empty title uses WooCommerce's title. */
	descriptionTitle: string;
	showAdditionalInformation: boolean;
	additionalInformationTitle: string;
	showReviews: boolean;
	/** {count} is the number of reviews. */
	reviewsTitle: string;
	/** Keys of the tabs added by the theme or plugins that are turned off. */
	hiddenTabs: string[];
	/** WooCommerce's heading at the top of the description and additional information. */
	showPanelHeading: boolean;
	alignment?: HasResponsive<ProductTabsAlignment>;
	styles_nav?: Partial<ProductTabsNavStyle>;
	styles_panel?: Partial<ProductTabsPanelStyle>;
	styles_dimensions?: WCB_HEADING_PANEL_DIMENSION;
}
