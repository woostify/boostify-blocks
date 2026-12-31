import { Button, PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import MyBorderControl from "../components/controls/MyBorderControl/MyBorderControl";
import { MY_BORDER_CONTROL_DEMO } from "../components/controls/MyBorderControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyLabelControl from "../components/controls/MyLabelControl/MyLabelControl";
import SpacingInputControl, {
	MY_CUSTOM_UNITS_VALUE_SETTINGS,
} from "../components/controls/MySpacingSizesControl/SpacingInputControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { SortAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<SortAttributes>,
	"attributes" | "setAttributes"
>;

const WIDTH_UNITS = [
	{ value: "px", label: "px", default: 220 },
	{ value: "%", label: "%", default: 100 },
];

const WIDTH_UNIT_SETTINGS = {
	...MY_CUSTOM_UNITS_VALUE_SETTINGS,
	px: { max: 600, steps: 1 },
	"%": { max: 100, steps: 1 },
};

export default function WcbSortPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const selectTypography = {
		...TYPOGRAPHY_CONTROL_DEMO,
		...(attributes.selectTypography || {}),
	};
	const labelTypography = {
		...TYPOGRAPHY_CONTROL_DEMO,
		...(attributes.labelTypography || {}),
	};
	const selectBorder = {
		...MY_BORDER_CONTROL_DEMO,
		...(attributes.selectBorder || {}),
	};
	const selectWidth = attributes.selectWidth || { Desktop: "" };
	const currentWidth =
		selectWidth[device] ||
		(device === "Mobile" ? selectWidth.Tablet : undefined) ||
		selectWidth.Desktop ||
		"";
	const hasOwnWidth = Boolean(selectWidth[device]);

	return (
		<>
			<PanelBody title={__("Select", "boostify-blocks")} initialOpen>
				<div className="space-y-4">
					<MyTypographyControl
						typographyControl={selectTypography}
						setAttrs__typography={(nextTypography) =>
							setAttributes({ selectTypography: nextTypography })
						}
					/>
					<MyColorPicker
						label={__("Text color", "boostify-blocks")}
						color={attributes.selectTextColor ?? ""}
						onChange={(selectTextColor) => setAttributes({ selectTextColor })}
					/>
					<MyColorPicker
						label={__("Background color", "boostify-blocks")}
						color={attributes.selectBackgroundColor ?? ""}
						onChange={(selectBackgroundColor) =>
							setAttributes({ selectBackgroundColor })
						}
					/>
					<div className="space-y-2">
						<div className="flex items-center justify-between gap-2">
							<MyLabelControl hasResponsive className="mb-0">
								{__("Width", "boostify-blocks")}
							</MyLabelControl>
							<Button
								className="component-box-control__reset-button"
								variant="secondary"
								isSmall
								disabled={!hasOwnWidth}
								onClick={() =>
									setAttributes({
										selectWidth: { ...selectWidth, [device]: "" },
									})
								}
							>
								{__("Reset", "boostify-blocks")}
							</Button>
						</div>
						<SpacingInputControl
							value={currentWidth}
							units={WIDTH_UNITS}
							customUnitsValueSettings={WIDTH_UNIT_SETTINGS}
							minCustomValue={0}
							onChange={(value) =>
								setAttributes({
									selectWidth: { ...selectWidth, [device]: value || "" },
								})
							}
						/>
					</div>
					<MyBorderControl
						borderControl={selectBorder}
						setAttrs__border={(nextBorder) =>
							setAttributes({ selectBorder: nextBorder })
						}
					/>
				</div>
			</PanelBody>
			{attributes.showLabel && (
				<PanelBody title={__("Label", "boostify-blocks")} initialOpen={false}>
					<div className="space-y-3">
						<MyTypographyControl
							typographyControl={labelTypography}
							setAttrs__typography={(nextTypography) =>
								setAttributes({ labelTypography: nextTypography })
							}
						/>
						<MyColorPicker
							label={__("Color", "boostify-blocks")}
							color={attributes.labelColor ?? ""}
							onChange={(labelColor) => setAttributes({ labelColor })}
						/>
					</div>
				</PanelBody>
			)}
			<WcbHeadingPanelDimension
				inheritSides
				panelData={
					attributes.styles_dimensions ?? WCB_HEADING_PANEL_DIMENSION_DEMO
				}
				setAttr__={(styles_dimensions) => setAttributes({ styles_dimensions })}
				initialOpen={false}
			/>
		</>
	);
}
