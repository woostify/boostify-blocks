import { useEffect } from "@wordpress/element";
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
> & {
	previewSale: boolean;
	onPreviewSale: (open: boolean) => void;
};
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
	previewSale,
	onPreviewSale,
}: Props) {
	// Switching tabs or deselecting the block also closes the preview.
	useEffect(() => () => onPreviewSale(false), [onPreviewSale]);
	const device = useGetDeviceType() || "Desktop";
	const gap = attributes.saleGap ?? { Desktop: "" };
	const { currentDeviceValue: gapValue } = getValueFromAttrsResponsives(
		gap,
		device,
	);
	const slots = [
		{
			key: "styles_price",
			title: __("Price", "boostify-blocks"),
			help: __("Applies to the selling price or the entire variation price range.", "boostify-blocks"),
		},
		{
			key: "styles_original_price",
			title: __("Original Price", "boostify-blocks"),
			help: __("Applies to the original price shown alongside a sale price.", "boostify-blocks"),
		},
	] as const;

	return (
		<>
			{slots.map(({ key, title, help }) => {
				const style = attributes[key] ?? defaultStyle;
				const isOriginal = key === "styles_original_price";
				const typography = style.typography ?? defaultStyle.typography;
				const showDefaultStrike = isOriginal && !typography.textDecoration;
				return (
					<PanelBody
						key={key}
						title={title}
						opened={isOriginal ? previewSale : undefined}
						onToggle={isOriginal ? () => onPreviewSale(!previewSale) : undefined}
					>
						<div className="space-y-2.5">
							<p className="components-base-control__help">{help}</p>
							<MyTypographyControl
								typographyControl={
									showDefaultStrike
										? { ...typography, textDecoration: "line-through" }
										: typography
								}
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
							{isOriginal && (
								<MySpacingSizesControl
									label={__("Price Spacing", "boostify-blocks")}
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
