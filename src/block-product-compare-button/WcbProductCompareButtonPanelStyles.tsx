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
import type { ProductCompareButtonAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductCompareButtonAttributes>,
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

export default function WcbProductCompareButtonPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device: Device = useGetDeviceType() || "Desktop";
	const button = attributes.styles_button ?? {};
	const isButton = attributes.appearance === "button";
	const setButton = (change: Partial<typeof button>) =>
		setAttributes({ styles_button: { ...button, ...change } });

	return (
		<>
			<PanelBody title={__("Button", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					{attributes.showText && (
						<MyTypographyControl
							typographyControl={button.typography ?? TYPOGRAPHY_CONTROL_DEMO}
							setAttrs__typography={(typography) => setButton({ typography })}
						/>
					)}
					<MyColorPicker
						label={__("Color", "boostify-blocks")}
						color={button.color ?? ""}
						onChange={(color) => setButton({ color })}
					/>
					<MyColorPicker
						label={__("Hover color", "boostify-blocks")}
						color={button.colorHover ?? ""}
						onChange={(colorHover) => setButton({ colorHover })}
					/>
					<MyColorPicker
						label={__("Added color", "boostify-blocks")}
						color={button.colorActive ?? ""}
						onChange={(colorActive) => setButton({ colorActive })}
					/>
					{isButton && (
						<>
							<MyColorPicker
								label={__("Background", "boostify-blocks")}
								color={button.backgroundColor ?? ""}
								onChange={(backgroundColor) => setButton({ backgroundColor })}
							/>
							<MyColorPicker
								label={__("Hover background", "boostify-blocks")}
								color={button.backgroundColorHover ?? ""}
								onChange={(backgroundColorHover) =>
									setButton({ backgroundColorHover })
								}
							/>
							<MyColorPicker
								label={__("Added background", "boostify-blocks")}
								color={button.backgroundColorActive ?? ""}
								onChange={(backgroundColorActive) =>
									setButton({ backgroundColorActive })
								}
							/>
							<MyColorPicker
								label={__("Border color", "boostify-blocks")}
								color={button.borderColor ?? ""}
								onChange={(borderColor) => setButton({ borderColor })}
							/>
							<MyColorPicker
								label={__("Hover border color", "boostify-blocks")}
								color={button.borderColorHover ?? ""}
								onChange={(borderColorHover) => setButton({ borderColorHover })}
							/>
							<ResponsiveSize
								label={__("Border width", "boostify-blocks")}
								value={button.borderWidth}
								device={device}
								onChange={(borderWidth) => setButton({ borderWidth })}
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
						</>
					)}
				</div>
			</PanelBody>
			{attributes.showIcon && (
				<PanelBody title={__("Icon", "boostify-blocks")} initialOpen={false}>
					<div className="space-y-2.5">
						<ResponsiveSize
							label={__("Size", "boostify-blocks")}
							value={button.iconSize}
							device={device}
							onChange={(iconSize) => setButton({ iconSize })}
						/>
						{attributes.showText && (
							<ResponsiveSize
								label={__("Space between icon and text", "boostify-blocks")}
								value={button.gap}
								device={device}
								onChange={(gap) => setButton({ gap })}
							/>
						)}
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
