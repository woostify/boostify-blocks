import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import React, { FC } from "react";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";

export interface WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE {
	/** Corner radius of the main images, e.g. "8px". */
	borderRadius: string;
}

export const WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO: WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE = {
	borderRadius: "",
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE;
	setAttr__: (data: WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE) => void;
}

const WcbProductImagesPanel_StyleImage: FC<Props> = ({
	panelData = WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const data = { ...WCB_PRODUCT_IMAGES_PANEL_STYLE_IMAGE_DEMO, ...panelData };

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Image", "boostify-blocks")}
		>
			<MySpacingSizesControl
				label={__("Border radius", "boostify-blocks")}
				value={data.borderRadius}
				onChange={(borderRadius) => setAttr__({ ...data, borderRadius })}
			/>
		</PanelBody>
	);
};

export default WcbProductImagesPanel_StyleImage;
