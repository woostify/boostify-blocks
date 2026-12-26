import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import React, { FC } from "react";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";

export interface WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS {
	/** Color of the hamburger button. */
	toggleColor: string;
	/** Size of the hamburger icon, e.g. "24px". */
	toggleSize: string;
	/** Width of the drawer panel, e.g. "320px" or "85vw". */
	width: string;
	backgroundColor: string;
	textColor: string;
	overlayColor: string;
}

export const WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO: WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS = {
	toggleColor: "",
	toggleSize: "",
	width: "",
	backgroundColor: "",
	textColor: "",
	overlayColor: "",
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS;
	setAttr__: (data: WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS) => void;
}

const WcbNavMenuPanel_StyleOffCanvas: FC<Props> = ({
	panelData = WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const data = { ...WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS_DEMO, ...panelData };
	const update = (next: Partial<WCB_NAV_MENU_PANEL_STYLE_OFFCANVAS>) =>
		setAttr__({ ...data, ...next });

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Off-canvas (mobile)", "boostify-blocks")}
		>
			<div className="space-y-5">
				<MyColorPicker
					label={__("Menu button color", "boostify-blocks")}
					color={data.toggleColor}
					onChange={(toggleColor) => update({ toggleColor })}
				/>
				<MySpacingSizesControl
					label={__("Menu button size", "boostify-blocks")}
					value={data.toggleSize}
					onChange={(toggleSize) => update({ toggleSize })}
				/>
				<MySpacingSizesControl
					label={__("Drawer width", "boostify-blocks")}
					value={data.width}
					onChange={(width) => update({ width })}
				/>
				<MyColorPicker
					label={__("Drawer background", "boostify-blocks")}
					color={data.backgroundColor}
					onChange={(backgroundColor) => update({ backgroundColor })}
				/>
				<MyColorPicker
					label={__("Drawer text color", "boostify-blocks")}
					color={data.textColor}
					onChange={(textColor) => update({ textColor })}
				/>
				<MyColorPicker
					label={__("Overlay color", "boostify-blocks")}
					color={data.overlayColor}
					onChange={(overlayColor) => update({ overlayColor })}
				/>
			</div>
		</PanelBody>
	);
};

export default WcbNavMenuPanel_StyleOffCanvas;
