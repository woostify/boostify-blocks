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
import { STATUSES } from "./constants";
import type {
	ProductStockAttributes,
	StockColors,
	StockMarkerStyle,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductStockAttributes>,
	"attributes" | "setAttributes"
>;
const defaultColors: StockColors = { color: "", markerColor: "" };
const defaultMarker: StockMarkerStyle = {
	size: { Desktop: "" },
	gap: { Desktop: "" },
};

export default function WcbProductStockPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const { styles_colors } = attributes;
	const hasMarker = attributes.marker !== "none";
	const marker = attributes.styles_marker ?? defaultMarker;
	const { currentDeviceValue: size } = getValueFromAttrsResponsives(
		marker.size,
		device,
	);
	const { currentDeviceValue: gap } = getValueFromAttrsResponsives(
		marker.gap,
		device,
	);

	return (
		<>
			<PanelBody title={__("Text", "boostify-blocks")} initialOpen>
				<MyTypographyControl
					typographyControl={
						attributes.styles_text?.typography ?? TYPOGRAPHY_CONTROL_DEMO
					}
					setAttrs__typography={(typography) =>
						setAttributes({ styles_text: { typography } })
					}
				/>
			</PanelBody>
			{hasMarker && (
				<PanelBody title={__("Marker", "boostify-blocks")} initialOpen={false}>
					<div className="space-y-2.5">
						<MySpacingSizesControl
							label={__("Size", "boostify-blocks")}
							value={size || ""}
							onChange={(value) =>
								setAttributes({
									styles_marker: {
										...marker,
										size: { ...marker.size, [device]: value },
									},
								})
							}
							hasResponsive
						/>
						<MySpacingSizesControl
							label={__("Space between marker and text", "boostify-blocks")}
							value={gap || ""}
							onChange={(value) =>
								setAttributes({
									styles_marker: {
										...marker,
										gap: { ...marker.gap, [device]: value },
									},
								})
							}
							hasResponsive
						/>
					</div>
				</PanelBody>
			)}
			{STATUSES.filter(({ toggle }) => attributes[toggle]).map(
				({ status, title }) => {
					const colors = styles_colors?.[status] ?? defaultColors;
					const update = (change: Partial<StockColors>) =>
						setAttributes({
							styles_colors: {
								...styles_colors,
								[status]: { ...colors, ...change },
							},
						});
					return (
						<PanelBody key={status} title={title} initialOpen={false}>
							<div className="space-y-2.5">
								<MyColorPicker
									label={__("Text color", "boostify-blocks")}
									color={colors.color}
									onChange={(color) => update({ color })}
								/>
								{hasMarker && (
									<MyColorPicker
										label={__("Marker color", "boostify-blocks")}
										color={colors.markerColor}
										onChange={(markerColor) => update({ markerColor })}
									/>
								)}
							</div>
						</PanelBody>
					);
				},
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
