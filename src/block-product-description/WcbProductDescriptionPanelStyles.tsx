import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import type {
	DescriptionLinkStyle,
	DescriptionTextStyle,
	ProductDescriptionAttributes,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductDescriptionAttributes>,
	"attributes" | "setAttributes"
>;
const defaultText: DescriptionTextStyle = {
	typography: TYPOGRAPHY_CONTROL_DEMO,
	color: "",
};
const defaultLink: DescriptionLinkStyle = { color: "", colorHover: "" };

export default function WcbProductDescriptionPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const text = attributes.styles_text ?? defaultText;
	const link = attributes.styles_link ?? defaultLink;

	return (
		<>
			<PanelBody title={__("Text", "boostify-blocks")} initialOpen>
				<div className="space-y-2.5">
					<MyTypographyControl
						typographyControl={text.typography}
						setAttrs__typography={(typography) =>
							setAttributes({ styles_text: { ...text, typography } })
						}
					/>
					<MyColorPicker
						label={__("Color", "boostify-blocks")}
						color={text.color}
						onChange={(color) =>
							setAttributes({ styles_text: { ...text, color } })
						}
					/>
				</div>
			</PanelBody>
			<PanelBody title={__("Links", "boostify-blocks")} initialOpen={false}>
				<div className="space-y-2.5">
					<MyColorPicker
						label={__("Color", "boostify-blocks")}
						color={link.color}
						onChange={(color) =>
							setAttributes({ styles_link: { ...link, color } })
						}
					/>
					<MyColorPicker
						label={__("Hover color", "boostify-blocks")}
						color={link.colorHover}
						onChange={(colorHover) =>
							setAttributes({ styles_link: { ...link, colorHover } })
						}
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
