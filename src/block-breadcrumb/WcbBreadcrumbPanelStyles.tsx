import { Button, PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyLabelControl from "../components/controls/MyLabelControl/MyLabelControl";
import MyLinkColorControl, {
	MY_LINK_COLOR_CONTROL_DEMO,
} from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import SpacingInputControl, {
	MY_CUSTOM_UNITS_VALUE_SETTINGS,
} from "../components/controls/MySpacingSizesControl/SpacingInputControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { BreadcrumbAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<BreadcrumbAttributes>,
	"attributes" | "setAttributes"
>;

const SPACING_UNITS = [
	{ value: "px", label: "px", default: 8 },
	{ value: "em", label: "em", default: 0.5 },
	{ value: "rem", label: "rem", default: 0.5 },
];

const SPACING_UNIT_SETTINGS = {
	...MY_CUSTOM_UNITS_VALUE_SETTINGS,
	px: { max: 60, steps: 1 },
	em: { max: 5, steps: 0.1 },
	rem: { max: 5, steps: 0.1 },
};

export default function WcbBreadcrumbPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const typography = {
		...TYPOGRAPHY_CONTROL_DEMO,
		...(attributes.typography || {}),
	};
	const itemSpacing = attributes.itemSpacing || { Desktop: "" };
	const currentSpacing =
		itemSpacing[device] ||
		(device === "Mobile" ? itemSpacing.Tablet : undefined) ||
		itemSpacing.Desktop ||
		"";
	const hasOwnSpacing = Boolean(itemSpacing[device]);
	const linkColor = {
		Normal: {
			color:
				attributes.linkColor?.Normal?.color ??
				MY_LINK_COLOR_CONTROL_DEMO.Normal.color,
		},
		Hover: {
			color:
				attributes.linkColor?.Hover?.color ??
				MY_LINK_COLOR_CONTROL_DEMO.Hover.color,
		},
	};

	return (
		<>
			<PanelBody title={__("Breadcrumb", "boostify-blocks")}>
				<div className="space-y-4">
					<MyTypographyControl
						typographyControl={typography}
						setAttrs__typography={(nextTypography) =>
							setAttributes({ typography: nextTypography })
						}
					/>
					<div className="space-y-2">
						<div className="flex items-center justify-between gap-2">
							<MyLabelControl hasResponsive className="mb-0">
								{__("Item spacing", "boostify-blocks")}
							</MyLabelControl>
							<Button
								className="component-box-control__reset-button"
								variant="secondary"
								isSmall
								disabled={!hasOwnSpacing}
								onClick={() =>
									setAttributes({
										itemSpacing: { ...itemSpacing, [device]: "" },
									})
								}
							>
								{__("Reset", "boostify-blocks")}
							</Button>
						</div>
						<SpacingInputControl
							value={currentSpacing}
							units={SPACING_UNITS}
							customUnitsValueSettings={SPACING_UNIT_SETTINGS}
							minCustomValue={0}
							onChange={(value) =>
								setAttributes({
									itemSpacing: { ...itemSpacing, [device]: value || "" },
								})
							}
						/>
					</div>
				</div>
			</PanelBody>
			<PanelBody title={__("Colors", "boostify-blocks")} initialOpen={false}>
				<div className="space-y-3">
					<MyLinkColorControl
						linkColorControl={linkColor}
						setAttrs__linkColor={(nextLinkColor) =>
							setAttributes({ linkColor: nextLinkColor })
						}
					/>
					<MyColorPicker
						label={__("Current item color", "boostify-blocks")}
						color={attributes.currentItemColor ?? ""}
						onChange={(currentItemColor) =>
							setAttributes({ currentItemColor })
						}
					/>
					<MyColorPicker
						label={__("Separator color", "boostify-blocks")}
						color={attributes.separatorColor ?? ""}
						onChange={(separatorColor) => setAttributes({ separatorColor })}
					/>
				</div>
			</PanelBody>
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
