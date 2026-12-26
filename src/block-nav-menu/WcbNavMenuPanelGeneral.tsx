import { __ } from "@wordpress/i18n";
import {
	PanelBody,
	TextControl,
	ToggleControl,
	ExternalLink,
} from "@wordpress/components";
import React, { FC } from "react";
import MySelect from "../components/controls/MySelect";
import MyRadioGroup, { MyRadioItem } from "../components/controls/MyRadioGroup";
import MyTextAlignControl, {
	TextAlignment,
} from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import { MySelectOption } from "../types";
import { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import { ResponsiveDevices } from "../components/controls/MyResponsiveToggle/MyResponsiveToggle";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import { NavMenuOption } from "./types";

export type NavMenuLayout = "horizontal" | "vertical";
export type NavMenuSubmenuOpenOn = "hover" | "click";
/**
 * Viewport below which the menu turns into the off-canvas drawer:
 * - tablet: below the desktop breakpoint (tablet + mobile)
 * - mobile: below the tablet breakpoint (mobile only)
 * - always: drawer on every device
 * - never: never use the drawer
 */
export type NavMenuOverlay = "tablet" | "mobile" | "always" | "never";

export interface WCB_NAV_MENU_PANEL_GENERAL {
	/** Classic menu (nav_menu term) ID. 0 = menu assigned to the "primary" theme location. */
	menuId: number;
	layout: NavMenuLayout;
	submenuOpenOn: NavMenuSubmenuOpenOn;
	overlay: NavMenuOverlay;
	showSubmenuIcon: boolean;
	/** Heading row shown above a vertical menu, e.g. "Categories". */
	showTitle: boolean;
	title: string;
	/** Title of the off-canvas drawer. */
	drawerTitle: string;
	itemAlignment: HasResponsive<TextAlignment>;
}

export const WCB_NAV_MENU_PANEL_GENERAL_DEMO: WCB_NAV_MENU_PANEL_GENERAL = {
	menuId: 0,
	layout: "horizontal",
	submenuOpenOn: "hover",
	overlay: "tablet",
	showSubmenuIcon: true,
	showTitle: true,
	title: "",
	drawerTitle: "",
	itemAlignment: { Desktop: "left" },
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_NAV_MENU_PANEL_GENERAL;
	setAttr__: (data: WCB_NAV_MENU_PANEL_GENERAL) => void;
	menus: NavMenuOption[];
	isLoadingMenus: boolean;
}

const LAYOUT_PLANS: MyRadioItem<NavMenuLayout>[] = [
	{ icon: __("Horizontal", "boostify-blocks"), name: "horizontal" },
	{ icon: __("Vertical", "boostify-blocks"), name: "vertical" },
];

const OPEN_ON_PLANS: MyRadioItem<NavMenuSubmenuOpenOn>[] = [
	{ icon: __("Hover", "boostify-blocks"), name: "hover" },
	{ icon: __("Click", "boostify-blocks"), name: "click" },
];

const OVERLAY_OPTIONS: MySelectOption<NavMenuOverlay>[] = [
	{ label: __("Tablet & mobile", "boostify-blocks"), value: "tablet" },
	{ label: __("Mobile only", "boostify-blocks"), value: "mobile" },
	{ label: __("Always", "boostify-blocks"), value: "always" },
	{ label: __("Never", "boostify-blocks"), value: "never" },
];

const WcbNavMenuPanelGeneral: FC<Props> = ({
	panelData = WCB_NAV_MENU_PANEL_GENERAL_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
	menus,
	isLoadingMenus,
}) => {
	const {
		menuId,
		layout,
		submenuOpenOn,
		overlay,
		showSubmenuIcon,
		showTitle,
		title,
		drawerTitle,
		itemAlignment,
	} = { ...WCB_NAV_MENU_PANEL_GENERAL_DEMO, ...panelData };

	const update = (data: Partial<WCB_NAV_MENU_PANEL_GENERAL>) =>
		setAttr__({ ...WCB_NAV_MENU_PANEL_GENERAL_DEMO, ...panelData, ...data });

	const deviceType: ResponsiveDevices = useGetDeviceType() || "Desktop";
	// Older saves may hold a plain string; treat it as the Desktop value.
	const itemAlignmentResponsive: HasResponsive<TextAlignment> =
		typeof itemAlignment === "string"
			? { Desktop: itemAlignment }
			: itemAlignment || {};
	const { currentDeviceValue: ITEM_ALIGNMENT } = getValueFromAttrsResponsives(
		itemAlignmentResponsive,
		deviceType
	);

	const menuOptions: MySelectOption<string>[] = [
		{
			label: __("Primary location (default)", "boostify-blocks"),
			value: "0",
		},
		...menus.map((menu) => ({
			label: menu.name || __("(no title)", "boostify-blocks"),
			value: String(menu.id),
		})),
	];

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Menu", "boostify-blocks")}
		>
			<div className="space-y-5">
				<div className="space-y-2">
					<MySelect
						label={__("Menu", "boostify-blocks")}
						options={menuOptions}
						value={String(menuId || 0)}
						disabled={isLoadingMenus}
						onChange={(value) => update({ menuId: parseInt(value, 10) || 0 })}
					/>
					<ExternalLink href="nav-menus.php">
						{__("Manage menus", "boostify-blocks")}
					</ExternalLink>
				</div>

				<MyRadioGroup
					hasResponsive={false}
					label={__("Layout", "boostify-blocks")}
					value={layout}
					plans={LAYOUT_PLANS}
					onChange={(value) => update({ layout: value as NavMenuLayout })}
				/>

				{layout === "horizontal" && (
					<MyTextAlignControl
						label={__("Item alignment", "boostify-blocks")}
						textAlignment={ITEM_ALIGNMENT}
						onChange={(selected) =>
							update({
								itemAlignment: {
									...itemAlignmentResponsive,
									[deviceType]: selected,
								},
							})
						}
					/>
				)}

				<MyRadioGroup
					hasResponsive={false}
					label={__("Open submenu on", "boostify-blocks")}
					value={submenuOpenOn}
					plans={OPEN_ON_PLANS}
					onChange={(value) =>
						update({ submenuOpenOn: value as NavMenuSubmenuOpenOn })
					}
				/>

				<ToggleControl
					label={__("Show submenu icon", "boostify-blocks")}
					checked={!!showSubmenuIcon}
					onChange={(checked) => update({ showSubmenuIcon: checked })}
				/>

				{layout === "vertical" && (
					<>
						<ToggleControl
							label={__("Show title", "boostify-blocks")}
							checked={!!showTitle}
							onChange={(checked) => update({ showTitle: checked })}
						/>
						{showTitle && (
							<TextControl
								label={__("Title", "boostify-blocks")}
								value={title}
								placeholder={__("Categories", "boostify-blocks")}
								onChange={(value) => update({ title: value })}
							/>
						)}
					</>
				)}

				<MySelect
					label={__("Off-canvas on", "boostify-blocks")}
					options={OVERLAY_OPTIONS}
					value={overlay}
					onChange={(value) => update({ overlay: value as NavMenuOverlay })}
				/>

				{overlay !== "never" && (
					<TextControl
						label={__("Drawer title", "boostify-blocks")}
						value={drawerTitle}
						placeholder={__("Menu", "boostify-blocks")}
						onChange={(value) => update({ drawerTitle: value })}
					/>
				)}

				<p className="components-base-control__help">
					{__(
						'Tip: add the CSS class "wcb-menu-highlight" to a menu item (Appearance → Menus → Screen Options → CSS Classes) to show it in the highlight color.',
						"boostify-blocks"
					)}
				</p>
			</div>
		</PanelBody>
	);
};

export default WcbNavMenuPanelGeneral;
