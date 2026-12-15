import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import MyTextColorControl, {
	TEXT_COLOR_CONTROL_DEMO,
} from "../components/controls/MyTextColorControl/MyTextColorControl";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type { PriceTextStyle, ProductPriceAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ProductPriceAttributes>,
	"attributes" | "setAttributes"
>;
const defaultStyle: PriceTextStyle = {
	typography: TYPOGRAPHY_CONTROL_DEMO,
	textColor: TEXT_COLOR_CONTROL_DEMO,
};
const defaultDimensions = {
	dimension: { ...WCB_HEADING_PANEL_DIMENSION_DEMO.dimension },
};

export default function WcbProductPricePanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const gap = attributes.saleGap ?? { Desktop: "" };
	const { currentDeviceValue: gapValue } = getValueFromAttrsResponsives(
		gap,
		device,
	);
	const slots = [
		{ key: "styles_price", title: __("Current price", "boostify-blocks") },
		{
			key: "styles_original_price",
			title: __("Original price on sale", "boostify-blocks"),
		},
	] as const;

	return (
		<>
			{slots.map(({ key, title }, index) => {
				const style = attributes[key] ?? defaultStyle;
				return (
					<PanelBody key={key} title={title} initialOpen={index === 0}>
						<div className="space-y-2.5">
							<MyTypographyControl
								typographyControl={style.typography}
								setAttrs__typography={(typography) =>
									setAttributes({ [key]: { ...style, typography } })
								}
							/>
							<MyTextColorControl
								textColorControl={style.textColor}
								setAttrs__textColorControl={(textColor) =>
									setAttributes({ [key]: { ...style, textColor } })
								}
							/>
							{index === 1 && (
								<MySpacingSizesControl
									label={__("Price spacing", "boostify-blocks")}
									value={gapValue || ""}
									onChange={(value) =>
										setAttributes({ saleGap: { ...gap, [device]: value } })
									}
									hasResponsive
								/>
							)}
						</div>
					</PanelBody>
				);
			})}
			<WcbHeadingPanelDimension
				inheritSides
				panelData={attributes.styles_dimensions ?? defaultDimensions}
				setAttr__={(styles_dimensions) => setAttributes({ styles_dimensions })}
				initialOpen={false}
			/>
		</>
	);
}
