import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import WcbHeadingPanelBackground, {
	WCB_HEADING_PANEL_BACKGROUND_DEMO,
} from "../block-heading/WcbHeadingPanelBackground";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyLinkColorControl, {
	MY_LINK_COLOR_CONTROL_DEMO,
} from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import type { ArchiveDescriptionAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ArchiveDescriptionAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbArchiveDescriptionPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const typography = {
		...TYPOGRAPHY_CONTROL_DEMO,
		...(attributes.typography || {}),
	};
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
			<PanelBody title={__("Text", "boostify-blocks")} initialOpen>
				<div className="space-y-3">
					<MyTypographyControl
						typographyControl={typography}
						setAttrs__typography={(nextTypography) =>
							setAttributes({ typography: nextTypography })
						}
					/>
					<MyColorPicker
						label={__("Color", "boostify-blocks")}
						color={attributes.textColor ?? ""}
						onChange={(textColor) => setAttributes({ textColor })}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Links", "boostify-blocks")} initialOpen={false}>
				<MyLinkColorControl
					linkColorControl={linkColor}
					setAttrs__linkColor={(nextLinkColor) =>
						setAttributes({ linkColor: nextLinkColor })
					}
				/>
			</PanelBody>
			<WcbHeadingPanelBackground
				panelData={
					attributes.styles_background ?? WCB_HEADING_PANEL_BACKGROUND_DEMO
				}
				setAttr__={(styles_background) =>
					setAttributes({ styles_background })
				}
				initialOpen={false}
			/>
			<WcbHeadingPanelDimension
				inheritSides
				panelData={
					attributes.styles_dimensions ?? WCB_HEADING_PANEL_DIMENSION_DEMO
				}
				setAttr__={(styles_dimensions) =>
					setAttributes({ styles_dimensions })
				}
				initialOpen={false}
			/>
		</>
	);
}
