import { __ } from "@wordpress/i18n";
import { PanelBody, ExternalLink } from "@wordpress/components";
import React, { FC } from "react";
import MySelect from "../components/controls/MySelect";
import { MySelectOption } from "../types";

/** Layouts of the Woostify product gallery (Customizer → Single Product → Gallery Layout). */
export type ProductImagesLayout = "vertical" | "horizontal" | "column" | "grid";

export interface WCB_PRODUCT_IMAGES_PANEL_GENERAL {
	layout: ProductImagesLayout;
}

export const WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO: WCB_PRODUCT_IMAGES_PANEL_GENERAL = {
	layout: "vertical",
};

export const PRODUCT_IMAGES_LAYOUT_OPTIONS: MySelectOption<ProductImagesLayout>[] = [
	{ label: __("Vertical thumbnails", "boostify-blocks"), value: "vertical" },
	{ label: __("Horizontal thumbnails", "boostify-blocks"), value: "horizontal" },
	{ label: __("Column (images stacked)", "boostify-blocks"), value: "column" },
	{ label: __("Grid", "boostify-blocks"), value: "grid" },
];

interface Props
	extends Pick<PanelBody.Props, "onToggle" | "opened" | "initialOpen"> {
	panelData: WCB_PRODUCT_IMAGES_PANEL_GENERAL;
	setAttr__: (data: WCB_PRODUCT_IMAGES_PANEL_GENERAL) => void;
}

const WcbProductImagesPanelGeneral: FC<Props> = ({
	panelData = WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO,
	setAttr__,
	initialOpen,
	onToggle,
	opened,
}) => {
	const data = { ...WCB_PRODUCT_IMAGES_PANEL_GENERAL_DEMO, ...panelData };

	return (
		<PanelBody
			initialOpen={initialOpen}
			onToggle={onToggle}
			opened={opened}
			title={__("Gallery", "boostify-blocks")}
		>
			<div className="space-y-5">
				<MySelect
					label={__("Layout", "boostify-blocks")}
					options={PRODUCT_IMAGES_LAYOUT_OPTIONS}
					value={data.layout}
					onChange={(value) =>
						setAttr__({ ...data, layout: value as ProductImagesLayout })
					}
				/>
				<p className="components-base-control__help">
					{__(
						"On mobile every layout becomes a slider. Image zoom, lightbox and the loading effect follow the theme settings in Customizer → WooCommerce → Single Product.",
						"boostify-blocks"
					)}
				</p>
				<ExternalLink href="customize.php?autofocus[section]=woostify_shop_single">
					{__("Open Single Product settings", "boostify-blocks")}
				</ExternalLink>
			</div>
		</PanelBody>
	);
};

export default WcbProductImagesPanelGeneral;
