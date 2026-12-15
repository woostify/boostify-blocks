import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyDimensionsPaddingControl from "../components/controls/MyDimensionsControl/MyDimensionsPaddingControl";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type { ProductAddToCartAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductAddToCartAttributes>,
	"attributes" | "setAttributes"
>;
type Device = "Desktop" | "Tablet" | "Mobile";

const EMPTY_PADDING: HasResponsive<DimensionSettings> = {
	Desktop: { top: "", right: "", bottom: "", left: "" },
};

function ResponsiveSize({
	label,
	value,
	device,
	onChange,
}: {
	label: string;
	value?: HasResponsive<string>;
	device: Device;
	onChange: (value: HasResponsive<string>) => void;
}) {
	const { currentDeviceValue } = getValueFromAttrsResponsives(value, device);
	return (
		<MySpacingSizesControl
			label={label}
			value={currentDeviceValue || ""}
			onChange={(size) =>
				onChange({ ...(value ?? { Desktop: "" }), [device]: size })
			}
			hasResponsive
		/>
	);
}

export default function WcbProductAddToCartPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device: Device = useGetDeviceType() || "Desktop";
	const button = attributes.styles_button ?? {};
	const quantity = attributes.styles_quantity ?? {};
	const variations = attributes.styles_variations ?? {};
	const setButton = (change: Partial<typeof button>) =>
		setAttributes({ styles_button: { ...button, ...change } });
	const setQuantity = (change: Partial<typeof quantity>) =>
		setAttributes({ styles_quantity: { ...quantity, ...change } });
	const setVariations = (change: Partial<typeof variations>) =>
		setAttributes({ styles_variations: { ...variations, ...change } });

	return (
		<>
			<PanelBody title={__("Button", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					<MyTypographyControl
						typographyControl={button.typography ?? TYPOGRAPHY_CONTROL_DEMO}
						setAttrs__typography={(typography) => setButton({ typography })}
					/>
					<MyColorPicker
						label={__("Text color", "boostify-blocks")}
						color={button.color ?? ""}
						onChange={(color) => setButton({ color })}
					/>
					<MyColorPicker
						label={__("Background", "boostify-blocks")}
						color={button.backgroundColor ?? ""}
						onChange={(backgroundColor) => setButton({ backgroundColor })}
					/>
					<MyColorPicker
						label={__("Hover text color", "boostify-blocks")}
						color={button.colorHover ?? ""}
						onChange={(colorHover) => setButton({ colorHover })}
					/>
					<MyColorPicker
						label={__("Hover background", "boostify-blocks")}
						color={button.backgroundColorHover ?? ""}
						onChange={(backgroundColorHover) =>
							setButton({ backgroundColorHover })
						}
					/>
					<ResponsiveSize
						label={__("Border radius", "boostify-blocks")}
						value={button.radius}
						device={device}
						onChange={(radius) => setButton({ radius })}
					/>
					<MyDimensionsPaddingControl
						dimensionControl={{ padding: button.padding ?? EMPTY_PADDING }}
						setAttrs__dimensions={({ padding }) => setButton({ padding })}
					/>
					<ResponsiveSize
						label={__("Space between quantity and buttons", "boostify-blocks")}
						value={button.gap}
						device={device}
						onChange={(gap) => setButton({ gap })}
					/>
				</div>
			</PanelBody>
			{attributes.showQuantity && (
				<PanelBody title={__("Quantity", "boostify-blocks")} initialOpen={false}>
					<div className="space-y-2.5">
						<ResponsiveSize
							label={__("Width", "boostify-blocks")}
							value={quantity.width}
							device={device}
							onChange={(width) => setQuantity({ width })}
						/>
						<ResponsiveSize
							label={__("Height", "boostify-blocks")}
							value={quantity.height}
							device={device}
							onChange={(height) => setQuantity({ height })}
						/>
						<MyColorPicker
							label={__("Text color", "boostify-blocks")}
							color={quantity.color ?? ""}
							onChange={(color) => setQuantity({ color })}
						/>
						<MyColorPicker
							label={__("Border color", "boostify-blocks")}
							color={quantity.borderColor ?? ""}
							onChange={(borderColor) => setQuantity({ borderColor })}
						/>
						<ResponsiveSize
							label={__("Border radius", "boostify-blocks")}
							value={quantity.radius}
							device={device}
							onChange={(radius) => setQuantity({ radius })}
						/>
					</div>
				</PanelBody>
			)}
			<PanelBody
				title={__("Variations", "boostify-blocks")}
				initialOpen={false}
			>
				<div className="space-y-2.5">
					<p className="components-base-control__help">
						{__("Options of variable products.", "boostify-blocks")}
					</p>
					<MyTypographyControl
						typographyControl={
							variations.labelTypography ?? TYPOGRAPHY_CONTROL_DEMO
						}
						setAttrs__typography={(labelTypography) =>
							setVariations({ labelTypography })
						}
					/>
					<MyColorPicker
						label={__("Label color", "boostify-blocks")}
						color={variations.labelColor ?? ""}
						onChange={(labelColor) => setVariations({ labelColor })}
					/>
					<MyColorPicker
						label={__("Select border color", "boostify-blocks")}
						color={variations.selectBorderColor ?? ""}
						onChange={(selectBorderColor) =>
							setVariations({ selectBorderColor })
						}
					/>
					<ResponsiveSize
						label={__("Select border radius", "boostify-blocks")}
						value={variations.selectRadius}
						device={device}
						onChange={(selectRadius) => setVariations({ selectRadius })}
					/>
					<ResponsiveSize
						label={__("Space between options", "boostify-blocks")}
						value={variations.gap}
						device={device}
						onChange={(gap) => setVariations({ gap })}
					/>
				</div>
			</PanelBody>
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
