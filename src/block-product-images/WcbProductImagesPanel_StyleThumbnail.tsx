import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import React, { FC } from "react";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";

export interface WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL {
	/** Thumbnail width, e.g. "80px" (theme default). */
	width: string;
	borderRadius: string;
	/** Border color of the selected thumbnail. */
	activeBorderColor: string;
}

export const WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO: WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL = {
	width: "",
	borderRadius: "",
	activeBorderColor: "",
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL;
	setAttr__: (data: WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL) => void;
}

const WcbProductImagesPanel_StyleThumbnail: FC<Props> = ({
	panelData = WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const data = { ...WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL_DEMO, ...panelData };
	const update = (next: Partial<WCB_PRODUCT_IMAGES_PANEL_STYLE_THUMBNAIL>) =>
		setAttr__({ ...data, ...next });

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Thumbnails", "boostify-blocks")}
		>
			<div className="space-y-5">
				<MySpacingSizesControl
					label={__("Width", "boostify-blocks")}
					value={data.width}
					onChange={(width) => update({ width })}
				/>
				<MySpacingSizesControl
					label={__("Border radius", "boostify-blocks")}
					value={data.borderRadius}
					onChange={(borderRadius) => update({ borderRadius })}
				/>
				<MyColorPicker
					label={__("Selected border color", "boostify-blocks")}
					color={data.activeBorderColor}
					onChange={(activeBorderColor) => update({ activeBorderColor })}
				/>
			</div>
		</PanelBody>
	);
};

export default WcbProductImagesPanel_StyleThumbnail;
