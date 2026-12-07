import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import React, { FC } from "react";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import {
	MyTypographyControlData,
	TYPOGRAPHY_CONTROL_DEMO,
} from "../components/controls/MyTypographyControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyBorderControl from "../components/controls/MyBorderControl/MyBorderControl";
import {
	MyBorderControlData,
	MY_BORDER_CONTROL_DEMO,
} from "../components/controls/MyBorderControl/types";
import { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import { ResponsiveDevices } from "../components/controls/MyResponsiveToggle/MyResponsiveToggle";
import useGetDeviceType from "../hooks/useGetDeviceType";

export interface WCB_NAV_MENU_PANEL_STYLE_SUBMENU {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	backgroundColor: string;
	backgroundColorHover: string;
	/** Width of the dropdown panel. */
	width: HasResponsive<string>;
	border: MyBorderControlData;
}

export const WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO: WCB_NAV_MENU_PANEL_STYLE_SUBMENU = {
	typography: TYPOGRAPHY_CONTROL_DEMO,
	color: "",
	colorHover: "",
	backgroundColor: "",
	backgroundColorHover: "",
	width: { Desktop: "" },
	border: MY_BORDER_CONTROL_DEMO,
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_NAV_MENU_PANEL_STYLE_SUBMENU;
	setAttr__: (data: WCB_NAV_MENU_PANEL_STYLE_SUBMENU) => void;
}

const WcbNavMenuPanel_StyleSubmenu: FC<Props> = ({
	panelData = WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const deviceType: ResponsiveDevices = useGetDeviceType() || "Desktop";
	const data = { ...WCB_NAV_MENU_PANEL_STYLE_SUBMENU_DEMO, ...panelData };
	const update = (next: Partial<WCB_NAV_MENU_PANEL_STYLE_SUBMENU>) =>
		setAttr__({ ...data, ...next });

	const { currentDeviceValue: WIDTH } = getValueFromAttrsResponsives(
		data.width,
		deviceType
	);

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Submenu (dropdown)", "boostify-blocks")}
		>
			<div className="space-y-5">
				<MyTypographyControl
					typographyControl={data.typography}
					setAttrs__typography={(typography) => update({ typography })}
				/>
				<MyColorPicker
					label={__("Color", "boostify-blocks")}
					color={data.color}
					onChange={(color) => update({ color })}
				/>
				<MyColorPicker
					label={__("Hover color", "boostify-blocks")}
					color={data.colorHover}
					onChange={(colorHover) => update({ colorHover })}
				/>
				<MyColorPicker
					label={__("Background", "boostify-blocks")}
					color={data.backgroundColor}
					onChange={(backgroundColor) => update({ backgroundColor })}
				/>
				<MyColorPicker
					label={__("Item hover background", "boostify-blocks")}
					color={data.backgroundColorHover}
					onChange={(backgroundColorHover) => update({ backgroundColorHover })}
				/>
				<MySpacingSizesControl
					label={__("Width", "boostify-blocks")}
					hasResponsive
					value={WIDTH || ""}
					onChange={(value) =>
						update({ width: { ...data.width, [deviceType]: value } })
					}
				/>
				<MyBorderControl
					borderControl={data.border}
					setAttrs__border={(border) => update({ border })}
				/>
			</div>
		</PanelBody>
	);
};

export default WcbNavMenuPanel_StyleSubmenu;
