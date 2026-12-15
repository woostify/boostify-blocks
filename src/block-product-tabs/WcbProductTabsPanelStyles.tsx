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
import type { ProductTabsAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductTabsAttributes>,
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

export default function WcbProductTabsPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device: Device = useGetDeviceType() || "Desktop";
	const nav = attributes.styles_nav ?? {};
	const panel = attributes.styles_panel ?? {};
	const setNav = (change: Partial<typeof nav>) =>
		setAttributes({ styles_nav: { ...nav, ...change } });
	const setPanel = (change: Partial<typeof panel>) =>
		setAttributes({ styles_panel: { ...panel, ...change } });
	const { layout } = attributes;

	return (
		<>
			<PanelBody title={__("Tab titles", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					<MyTypographyControl
						typographyControl={nav.typography ?? TYPOGRAPHY_CONTROL_DEMO}
						setAttrs__typography={(typography) => setNav({ typography })}
					/>
					<MyColorPicker
						label={__("Text color", "boostify-blocks")}
						color={nav.color ?? ""}
						onChange={(color) => setNav({ color })}
					/>
					<MyColorPicker
						label={__("Hover text color", "boostify-blocks")}
						color={nav.colorHover ?? ""}
						onChange={(colorHover) => setNav({ colorHover })}
					/>
					<MyColorPicker
						label={__("Active text color", "boostify-blocks")}
						color={nav.colorActive ?? ""}
						onChange={(colorActive) => setNav({ colorActive })}
					/>
					<MyColorPicker
						label={__("Background", "boostify-blocks")}
						color={nav.backgroundColor ?? ""}
						onChange={(backgroundColor) => setNav({ backgroundColor })}
					/>
					<MyColorPicker
						label={__("Active background", "boostify-blocks")}
						color={nav.backgroundColorActive ?? ""}
						onChange={(backgroundColorActive) =>
							setNav({ backgroundColorActive })
						}
					/>
					<MyColorPicker
						label={__("Active line color", "boostify-blocks")}
						color={nav.indicatorColor ?? ""}
						onChange={(indicatorColor) => setNav({ indicatorColor })}
					/>
					{layout !== "accordion" && (
						<ResponsiveSize
							label={__("Space between titles", "boostify-blocks")}
							value={nav.gap}
							device={device}
							onChange={(gap) => setNav({ gap })}
						/>
					)}
					{layout !== "accordion" && (
						<ResponsiveSize
							label={__("Space before the content", "boostify-blocks")}
							value={nav.spacing}
							device={device}
							onChange={(spacing) => setNav({ spacing })}
						/>
					)}
					{layout === "vertical" && (
						<ResponsiveSize
							label={__("Titles column width", "boostify-blocks")}
							value={nav.width}
							device={device}
							onChange={(width) => setNav({ width })}
						/>
					)}
					<MyDimensionsPaddingControl
						dimensionControl={{ padding: nav.padding ?? EMPTY_PADDING }}
						setAttrs__dimensions={({ padding }) => setNav({ padding })}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Content", "boostify-blocks")} initialOpen={false}>
				<div className="space-y-2.5">
					<MyTypographyControl
						typographyControl={panel.typography ?? TYPOGRAPHY_CONTROL_DEMO}
						setAttrs__typography={(typography) => setPanel({ typography })}
					/>
					<MyColorPicker
						label={__("Text color", "boostify-blocks")}
						color={panel.color ?? ""}
						onChange={(color) => setPanel({ color })}
					/>
					<MyColorPicker
						label={__("Background", "boostify-blocks")}
						color={panel.backgroundColor ?? ""}
						onChange={(backgroundColor) => setPanel({ backgroundColor })}
					/>
					<MyColorPicker
						label={__("Divider color", "boostify-blocks")}
						color={panel.borderColor ?? ""}
						onChange={(borderColor) => setPanel({ borderColor })}
					/>
					<MyDimensionsPaddingControl
						dimensionControl={{ padding: panel.padding ?? EMPTY_PADDING }}
						setAttrs__dimensions={({ padding }) => setPanel({ padding })}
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
