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
	WCB_NAV_MENU_PANEL_GENERAL,
	WCB_NAV_MENU_PANEL_GENERAL_DEMO,
} from "./WcbNavMenuPanelGeneral";
import {
	WCB_NAV_MENU_PANEL_STYLE_ITEM,
	WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO,
} from "./WcbNavMenuPanel_StyleItem";
import {
	WCB_NAV_MENU_PANEL_STYLE_SUBMENU,
	WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO,
} from "./WcbNavMenuPanel_StyleSubmenu";
import {
	WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS,
	WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO,
} from "./WcbNavMenuPanel_StyleOffCanvas";
import {
	WCB_NAV_MENU_PANEL_STYLE_DIMENSION,
	WCB_NAV_MENU_PANEL_STYLE_DIMENSION_DEMO,
} from "./WcbNavMenuPanel_StyleDimension";

// Keep in sync with includes/blocks/block-nav-menu/attributes.php.
export interface WcbAttrs extends WcbAttrsCommonFromWp {
	uniqueId: string;
	general_menu: WCB_NAV_MENU_PANEL_GENERAL;
	style_item: WCB_NAV_MENU_PANEL_STYLE_ITEM;
	style_submenu: WCB_NAV_MENU_PANEL_STYLE_SUBMENU;
	style_offCanvas: WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS;
	style_dimension: WCB_NAV_MENU_PANEL_STYLE_DIMENSION;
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
	general_menu: {
		type: "object",
		default: WCB_NAV_MENU_PANEL_GENERAL_DEMO,
	},
	style_item: {
		type: "object",
		default: WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO,
	},
	style_submenu: {
		type: "object",
		default: WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO,
	},
	style_offCanvas: {
		type: "object",
		default: WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO,
	},
	style_dimension: {
		type: "object",
		default: WCB_NAV_MENU_PANEL_STYLE_DIMENSION_DEMO,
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
