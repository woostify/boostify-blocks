import { __ } from "@wordpress/i18n";
import { PanelBody } from "@wordpress/components";
import React, { FC } from "react";
import MyDimensionsNoGapControl from "../components/controls/MyDimensionsControl/MyDimensionsNoGapControl";
import {
	MyDimensionsNoGapControlData,
	MY_DIMENSIONS_NO_GAP_CONTROL_DEMO,
} from "../components/controls/MyDimensionsControl/types";

export interface WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION {
	dimension: MyDimensionsNoGapControlData;
}

export const WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION_DEMO: WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION = {
	dimension: {
		...MY_DIMENSIONS_NO_GAP_CONTROL_DEMO,
		padding: {
			Desktop: { top: "", left: "", right: "", bottom: "" },
		},
	},
};

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION;
	setAttr__: (data: WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION) => void;
}

const WcbProductImagesPanel_StyleDimension: FC<Props> = ({
	panelData = WCB_PRODUCT_IMAGES_PANEL_STYLE_DIMENSION_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => (
	<PanelBody
		initialOpen={initialOpen}
		onToggle={onToggle}
		opened={opened}
		title={__("Dimension", "boostify-blocks")}
	>
		<MyDimensionsNoGapControl
			dimensionControl={panelData.dimension}
			setAttrs__dimensions={(dimension) => setAttr__({ dimension })}
		/>
	</PanelBody>
);

export default WcbProductImagesPanel_StyleDimension;
