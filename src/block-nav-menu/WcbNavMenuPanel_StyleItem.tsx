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
import MyDimensionsPaddingControl from "../components/controls/MyDimensionsControl/MyDimensionsPaddingControl";
import { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import { ResponsiveDevices } from "../components/controls/MyResponsiveToggle/MyResponsiveToggle";
import useGetDeviceType from "../hooks/useGetDeviceType";

export interface WCB_NAV_MENU_PANEL_STYLE_ITEM {
	typography: MyTypographyControlData;
	color: string;
	colorHover: string;
	/** Color of the current page item (and its ancestors). */
	colorActive: string;
	/** Color of items that have the "wcb-menu-highlight" CSS class. */
	colorHighlight: string;
	/** Space between top-level items. */
	gap: HasResponsive<string>;
	padding: HasResponsive<DimensionSettings>;
}

export const WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO: WCB_NAV_MENU_PANEL_STYLE_ITEM = {
	typography: TYPOGRAPHY_CONTROL_DEMO,
	color: "",
	colorHover: "",
	colorActive: "",
	colorHighlight: "",
	gap: { Desktop: "" },
	padding: {
		Desktop: { top: "", left: "", right: "", bottom: "" },
	},
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_NAV_MENU_PANEL_STYLE_ITEM;
	setAttr__: (data: WCB_NAV_MENU_PANEL_STYLE_ITEM) => void;
}

const WcbNavMenuPanel_StyleItem: FC<Props> = ({
	panelData = WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const deviceType: ResponsiveDevices = useGetDeviceType() || "Desktop";
	const data = { ...WCB_NAV_MENU_PANEL_STYLE_ITEM_DEMO, ...panelData };
	const update = (next: Partial<WCB_NAV_MENU_PANEL_STYLE_ITEM>) =>
		setAttr__({ ...data, ...next });

	const { currentDeviceValue: GAP } = getValueFromAttrsResponsives(
		data.gap,
		deviceType
	);

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Menu items", "boostify-blocks")}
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
					label={__("Active color", "boostify-blocks")}
					color={data.colorActive}
					onChange={(colorActive) => update({ colorActive })}
				/>
				<MyColorPicker
					label={__("Highlight color", "boostify-blocks")}
					color={data.colorHighlight}
					onChange={(colorHighlight) => update({ colorHighlight })}
				/>
				<MySpacingSizesControl
					label={__("Space between items", "boostify-blocks")}
					hasResponsive
					value={GAP || ""}
					onChange={(value) =>
						update({ gap: { ...data.gap, [deviceType]: value } })
					}
				/>
				<MyDimensionsPaddingControl
					paddingLabel={__("Item padding", "boostify-blocks")}
					dimensionControl={{ padding: data.padding }}
					setAttrs__dimensions={({ padding }) => update({ padding })}
				/>
			</div>
		</PanelBody>
	);
};

export default WcbNavMenuPanel_StyleItem;
