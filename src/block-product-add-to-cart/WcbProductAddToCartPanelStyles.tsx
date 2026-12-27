import { PanelBody, SelectControl } from "@wordpress/components";
// @ts-ignore
import { __experimentalBorderRadiusControl as BorderRadiusControl } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import type { BorderRadiusSettings } from "../components/controls/MyBorderControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyDimensionsUnitControl from "../components/controls/MyDimensionsControl/MyDimensionsUnitControl";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import MyLabelControl from "../components/controls/MyLabelControl/MyLabelControl";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type {
	AddToCartBorder,
	AddToCartBorderStyle,
	ProductAddToCartAttributes,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductAddToCartAttributes>,
	"attributes" | "setAttributes"
>;
type Device = "Desktop" | "Tablet" | "Mobile";

const EMPTY_SIDES: DimensionSettings = {
	top: "",
	right: "",
	bottom: "",
	left: "",
};

const BORDER_STYLES: { label: string; value: AddToCartBorderStyle }[] = [
	{ label: __("Default", "boostify-blocks"), value: "" },
	{ label: __("Solid", "boostify-blocks"), value: "solid" },
	{ label: __("Dashed", "boostify-blocks"), value: "dashed" },
	{ label: __("Dotted", "boostify-blocks"), value: "dotted" },
	{ label: __("Double", "boostify-blocks"), value: "double" },
	{ label: __("Groove", "boostify-blocks"), value: "groove" },
	{ label: __("None", "boostify-blocks"), value: "none" },
];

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

function ResponsiveSides({
	label,
	value,
	device,
	min = 0,
	onChange,
}: {
	label: string;
	value?: HasResponsive<DimensionSettings>;
	device: Device;
	min?: number;
	onChange: (value: HasResponsive<DimensionSettings>) => void;
}) {
	const { currentDeviceValue } = getValueFromAttrsResponsives(value, device);
	return (
		<MyDimensionsUnitControl
			label={<MyLabelControl hasResponsive>{label}</MyLabelControl>}
			values={currentDeviceValue || {}}
			min={min}
			onChange={(sides) =>
				onChange({ ...(value ?? { Desktop: EMPTY_SIDES }), [device]: sides })
			}
		/>
	);
}

function ResponsiveCorners({
	value,
	device,
	onChange,
}: {
	value?: HasResponsive<BorderRadiusSettings>;
	device: Device;
	onChange: (value: HasResponsive<BorderRadiusSettings>) => void;
}) {
	const { currentDeviceValue } = getValueFromAttrsResponsives(value, device);
	return (
		<div className="MyBorderControl__BorderRadiusControl">
			<MyLabelControl className="mb-2" hasResponsive>
				{__("Border radius", "boostify-blocks")}
			</MyLabelControl>
			<BorderRadiusControl
				key={device}
				values={currentDeviceValue || ""}
				onChange={(radius?: BorderRadiusSettings) =>
					onChange({ ...(value ?? { Desktop: "" }), [device]: radius ?? "" })
				}
				label=""
			/>
		</div>
	);
}

function BorderFields({
	value,
	device,
	onChange,
}: {
	value: Partial<AddToCartBorder>;
	device: Device;
	onChange: (change: Partial<AddToCartBorder>) => void;
}) {
	return (
		<>
			<SelectControl
				label={__("Border style", "boostify-blocks")}
				value={value.borderStyle ?? ""}
				options={BORDER_STYLES}
				onChange={(borderStyle) =>
					onChange({ borderStyle: borderStyle as AddToCartBorderStyle })
				}
			/>
			{value.borderStyle !== "none" && (
				<>
					<ResponsiveSides
						label={__("Border width", "boostify-blocks")}
						value={value.borderWidth}
						device={device}
						onChange={(borderWidth) => onChange({ borderWidth })}
					/>
					<MyColorPicker
						label={__("Border color", "boostify-blocks")}
						color={value.borderColor ?? ""}
						onChange={(borderColor) => onChange({ borderColor })}
					/>
				</>
			)}
		</>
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
					{!attributes.fullWidthButton && (
						<ResponsiveSize
							label={__("Width", "boostify-blocks")}
							value={button.width}
							device={device}
							onChange={(width) => setButton({ width })}
						/>
					)}
					<BorderFields value={button} device={device} onChange={setButton} />
					{button.borderStyle !== "none" && (
						<MyColorPicker
							label={__("Hover border color", "boostify-blocks")}
							color={button.borderColorHover ?? ""}
							onChange={(borderColorHover) => setButton({ borderColorHover })}
						/>
					)}
					<ResponsiveSize
						label={__("Border radius", "boostify-blocks")}
						value={button.radius}
						device={device}
						onChange={(radius) => setButton({ radius })}
					/>
					<ResponsiveSides
						label={__("Padding", "boostify-blocks")}
						value={button.padding}
						device={device}
						onChange={(padding) => setButton({ padding })}
					/>
					<ResponsiveSides
						label={__("Margin", "boostify-blocks")}
						value={button.margin}
						device={device}
						min={-99999}
						onChange={(margin) => setButton({ margin })}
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
						<MyTypographyControl
							typographyControl={quantity.typography ?? TYPOGRAPHY_CONTROL_DEMO}
							setAttrs__typography={(typography) => setQuantity({ typography })}
						/>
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
							label={__("Background", "boostify-blocks")}
							color={quantity.backgroundColor ?? ""}
							onChange={(backgroundColor) => setQuantity({ backgroundColor })}
						/>
						<BorderFields
							value={quantity}
							device={device}
							onChange={setQuantity}
						/>
						<ResponsiveCorners
							value={quantity.radius}
							device={device}
							onChange={(radius) => setQuantity({ radius })}
						/>
						<ResponsiveSides
							label={__("Padding", "boostify-blocks")}
							value={quantity.padding}
							device={device}
							onChange={(padding) => setQuantity({ padding })}
						/>
						<ResponsiveSides
							label={__("Margin", "boostify-blocks")}
							value={quantity.margin}
							device={device}
							min={-99999}
							onChange={(margin) => setQuantity({ margin })}
						/>
						<MyColorPicker
							label={__("Minus and plus color", "boostify-blocks")}
							color={quantity.iconColor ?? ""}
							onChange={(iconColor) => setQuantity({ iconColor })}
						/>
						<ResponsiveSize
							label={__("Minus and plus size", "boostify-blocks")}
							value={quantity.iconSize}
							device={device}
							onChange={(iconSize) => setQuantity({ iconSize })}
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
					{attributes.labelBlock && (
						<ResponsiveSides
							label={__("Label margin", "boostify-blocks")}
							value={variations.labelMargin}
							device={device}
							min={-99999}
							onChange={(labelMargin) => setVariations({ labelMargin })}
						/>
					)}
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
