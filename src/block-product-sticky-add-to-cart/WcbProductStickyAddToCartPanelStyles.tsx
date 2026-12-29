import { PanelBody, TextControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyDimensionsPaddingControl from "../components/controls/MyDimensionsControl/MyDimensionsPaddingControl";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type {
	ProductStickyAddToCartAttributes,
	StickyTextStyle,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductStickyAddToCartAttributes>,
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

function TextStylePanel({
	title,
	style,
	onChange,
}: {
	title: string;
	style?: Partial<StickyTextStyle>;
	onChange: (style: Partial<StickyTextStyle>) => void;
}) {
	return (
		<PanelBody title={title} initialOpen={false}>
			<div className="space-y-2.5">
				<MyTypographyControl
					typographyControl={style?.typography ?? TYPOGRAPHY_CONTROL_DEMO}
					setAttrs__typography={(typography) =>
						onChange({ ...style, typography })
					}
				/>
				<MyColorPicker
					label={__("Color", "boostify-blocks")}
					color={style?.color ?? ""}
					onChange={(color) => onChange({ ...style, color })}
				/>
			</div>
		</PanelBody>
	);
}

export default function WcbProductStickyAddToCartPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device: Device = useGetDeviceType() || "Desktop";
	const bar = attributes.styles_bar ?? {};
	const image = attributes.styles_image ?? {};
	const button = attributes.styles_button ?? {};
	const setBar = (change: Partial<typeof bar>) =>
		setAttributes({ styles_bar: { ...bar, ...change } });
	const setImage = (change: Partial<typeof image>) =>
		setAttributes({ styles_image: { ...image, ...change } });
	const setButton = (change: Partial<typeof button>) =>
		setAttributes({ styles_button: { ...button, ...change } });

	return (
		<>
			<PanelBody title={__("Bar", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					<MyColorPicker
						label={__("Background", "boostify-blocks")}
						color={bar.backgroundColor ?? ""}
						onChange={(backgroundColor) => setBar({ backgroundColor })}
					/>
					<ResponsiveSize
						label={__("Content width", "boostify-blocks")}
						value={bar.maxWidth}
						device={device}
						onChange={(maxWidth) => setBar({ maxWidth })}
					/>
					<ResponsiveSize
						label={__("Space between items", "boostify-blocks")}
						value={bar.gap}
						device={device}
						onChange={(gap) => setBar({ gap })}
					/>
					<MyDimensionsPaddingControl
						dimensionControl={{ padding: bar.padding ?? EMPTY_PADDING }}
						setAttrs__dimensions={({ padding }) => setBar({ padding })}
					/>
					<TextControl
						type="number"
						label={__("Z-index", "boostify-blocks")}
						help={__(
							"Raise it if the bar shows behind a sticky header or chat button.",
							"boostify-blocks",
						)}
						value={bar.zIndex ?? ""}
						onChange={(zIndex) => setBar({ zIndex })}
					/>
				</div>
			</PanelBody>
			{attributes.showImage && (
				<PanelBody title={__("Image", "boostify-blocks")} initialOpen={false}>
					<div className="space-y-2.5">
						<ResponsiveSize
							label={__("Size", "boostify-blocks")}
							value={image.size}
							device={device}
							onChange={(size) => setImage({ size })}
						/>
						<ResponsiveSize
							label={__("Border radius", "boostify-blocks")}
							value={image.radius}
							device={device}
							onChange={(radius) => setImage({ radius })}
						/>
					</div>
				</PanelBody>
			)}
			{attributes.showTitle && (
				<TextStylePanel
					title={__("Title", "boostify-blocks")}
					style={attributes.styles_title}
					onChange={(styles_title) => setAttributes({ styles_title })}
				/>
			)}
			{attributes.showPrice && (
				<TextStylePanel
					title={__("Price", "boostify-blocks")}
					style={attributes.styles_price}
					onChange={(styles_price) => setAttributes({ styles_price })}
				/>
			)}
			<PanelBody title={__("Button", "boostify-blocks")} initialOpen={false}>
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
				</div>
			</PanelBody>
		</>
	);
}
