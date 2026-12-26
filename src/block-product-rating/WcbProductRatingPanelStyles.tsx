import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type {
	ProductRatingAttributes,
	RatingStarsStyle,
	RatingTextStyle,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductRatingAttributes>,
	"attributes" | "setAttributes"
>;
const defaultStars: RatingStarsStyle = {
	size: { Desktop: "" },
	color: "",
	emptyColor: "",
};
const defaultText: RatingTextStyle = {
	typography: TYPOGRAPHY_CONTROL_DEMO,
	color: "",
	colorHover: "",
};

export default function WcbProductRatingPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const stars = attributes.styles_stars ?? defaultStars;
	const text = attributes.styles_text ?? defaultText;
	const { currentDeviceValue: size } = getValueFromAttrsResponsives(
		stars.size,
		device,
	);

	return (
		<>
			<PanelBody title={__("Stars", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					<MySpacingSizesControl
						label={__("Size", "boostify-blocks")}
						value={size || ""}
						onChange={(value) =>
							setAttributes({
								styles_stars: {
									...stars,
									size: { ...stars.size, [device]: value },
								},
							})
						}
						hasResponsive
					/>
					<MyColorPicker
						label={__("Color", "boostify-blocks")}
						color={stars.color}
						onChange={(color) =>
							setAttributes({ styles_stars: { ...stars, color } })
						}
					/>
					<MyColorPicker
						label={__("Empty star color", "boostify-blocks")}
						color={stars.emptyColor}
						onChange={(emptyColor) =>
							setAttributes({ styles_stars: { ...stars, emptyColor } })
						}
					/>
				</div>
			</PanelBody>
			{attributes.showReviewCount && (
				<PanelBody
					title={__("Review count", "boostify-blocks")}
					initialOpen={false}
				>
					<div className="space-y-2.5">
						<MyTypographyControl
							typographyControl={text.typography}
							setAttrs__typography={(typography) =>
								setAttributes({ styles_text: { ...text, typography } })
							}
						/>
						<MyColorPicker
							label={__("Color", "boostify-blocks")}
							color={text.color}
							onChange={(color) =>
								setAttributes({ styles_text: { ...text, color } })
							}
						/>
						<MyColorPicker
							label={__("Hover color", "boostify-blocks")}
							color={text.colorHover}
							onChange={(colorHover) =>
								setAttributes({ styles_text: { ...text, colorHover } })
							}
						/>
					</div>
				</PanelBody>
			)}
			<WcbHeadingPanelDimension
				panelData={
					attributes.styles_dimensions ?? WCB_HEADING_PANEL_DIMENSION_DEMO
				}
				setAttr__={(styles_dimensions) => setAttributes({ styles_dimensions })}
				initialOpen={false}
			/>
		</>
	);
}
