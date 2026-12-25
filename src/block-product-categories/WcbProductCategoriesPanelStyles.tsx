import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import MyLinkColorControl, {
	MY_LINK_COLOR_CONTROL_DEMO,
} from "../components/controls/MyLinkColorControl/MyLinkColorControl";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import type { ProductCategoriesAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ProductCategoriesAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbProductCategoriesPanelStyles({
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
			<PanelBody title={__("Categories", "boostify-blocks")}>
				<div className="space-y-2.5">
					<MyTypographyControl
						typographyControl={typography}
						setAttrs__typography={(nextTypography) =>
							setAttributes({ typography: nextTypography })
						}
					/>
					<MyColorPicker
						label={__("Text color", "boostify-blocks")}
						color={attributes.textColor ?? ""}
						onChange={(textColor) => setAttributes({ textColor })}
					/>
				</div>
			</PanelBody>
			{attributes.linkCategories && (
				<PanelBody title={__("Links", "boostify-blocks")} initialOpen={false}>
					<MyLinkColorControl
						linkColorControl={linkColor}
						setAttrs__linkColor={(nextLinkColor) =>
							setAttributes({ linkColor: nextLinkColor })
						}
					/>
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
