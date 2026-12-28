import { PanelBody } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __, sprintf } from "@wordpress/i18n";
import MyTypographyControl from "../components/controls/MyTypographyControl/MyTypographyControl";
import { TYPOGRAPHY_CONTROL_DEMO } from "../components/controls/MyTypographyControl/types";
import MyColorPicker from "../components/controls/MyColorPicker/MyColorPicker";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import { LABELS } from "./constants";
import type { LabelColors, ProductLabelAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductLabelAttributes>,
	"attributes" | "setAttributes"
>;
const defaultColors: LabelColors = { background: "", color: "" };

export default function WcbProductLabelPanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const { styles_colors } = attributes;

	return (
		<>
			<PanelBody title={__("Text", "boostify-blocks")} initialOpen>
				<MyTypographyControl
					typographyControl={
						attributes.styles_text?.typography ?? TYPOGRAPHY_CONTROL_DEMO
					}
					setAttrs__typography={(typography) =>
						setAttributes({ styles_text: { typography } })
					}
				/>
			</PanelBody>
			{LABELS.filter(({ toggle }) => attributes[toggle]).map(
				({ type, title }) => {
					const colors = styles_colors?.[type] ?? defaultColors;
					const update = (change: Partial<LabelColors>) =>
						setAttributes({
							styles_colors: {
								...styles_colors,
								[type]: { ...colors, ...change },
							},
						});
					return (
						<PanelBody
							key={type}
							// translators: %s: label name, such as Sale.
							title={sprintf(__("%s label", "boostify-blocks"), title)}
							initialOpen={false}
						>
							<div className="space-y-2.5">
								<MyColorPicker
									label={__("Background", "boostify-blocks")}
									color={colors.background}
									onChange={(background) => update({ background })}
								/>
								<MyColorPicker
									label={__("Text color", "boostify-blocks")}
									color={colors.color}
									onChange={(color) => update({ color })}
								/>
							</div>
						</PanelBody>
					);
				},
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
