import {
	AttrsGenericType,
	WcbAttrsCommonFromWp,
} from "../block-container/attributes";
import {
	MY_MOTION_EFFECT_DEMO,
	MyMotionEffectData,
} from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import {
	MyResponsiveConditionControlData,
	RESPONSIVE_CONDITON_DEMO,
} from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import {
	MyZIndexControlData,
	Z_INDEX_DEMO,
} from "../components/controls/MyZIndexControl/MyZIndexControl";
import {
	WCB_PRODUCT_IMAGES_PANEL_GENERAL,
	WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO,
} from "./WcbProductImagesPanelGeneral";
import {
	WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE,
	WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO,
} from "./WcbProductImagesPanel_StyleImage";
import {
	WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL,
	WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO,
} from "./WcbProductImagesPanel_StyleThumbnail";
import {
	WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION,
	WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION_DEMO,
} from "./WcbProductImagesPanel_StyleDimension";

// Keep in sync with includes/blocks/block-product-images/attributes.php.
export interface WcbAttrs extends WcbAttrsCommonFromWp {
	uniqueId: string;
	general_images: WCB_PRODUCT_IMAGES_PANEL_GENERAL;
	style_image: WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE;
	style_thumbnail: WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL;
	style_dimension: WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION;
	//
	advance_responsiveCondition: MyResponsiveConditionControlData;
	advance_zIndex: MyZIndexControlData;
	advance_motionEffect: MyMotionEffectData;
}

const blockAttrs: AttrsGenericType<WcbAttrs> = {
	uniqueId: {
		type: "string",
		default: "",
	},
	general_images: {
		type: "object",
		default: WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO,
	},
	style_image: {
		type: "object",
		default: WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO,
	},
	style_thumbnail: {
		type: "object",
		default: WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO,
	},
	style_dimension: {
		type: "object",
		default: WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION_DEMO,
	},
	// ADVANCE
	advance_responsiveCondition: {
		type: "object",
		default: RESPONSIVE_CONDITON_DEMO,
	},
	advance_zIndex: {
		type: "object",
		default: Z_INDEX_DEMO,
	},
	advance_motionEffect: {
		type: "object",
		default: MY_MOTION_EFFECT_DEMO,
	},
};

export default blockAttrs;
