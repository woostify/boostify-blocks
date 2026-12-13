import WcbHeadingPanelHeading from "../block-heading/WcbHeadingPanelHeading";
import WcbHeadingPanelBackground from "../block-heading/WcbHeadingPanelBackground";
import WcbHeadingPanelDimension from "../block-heading/WcbHeadingPanelDimension";
import { getLegacyStyle, getPanelValues } from "./styles";
import type { LegacyBlockStyle } from "./attributes";
import type { BlockEditProps } from "@wordpress/blocks";
import type { ProductTitleAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ProductTitleAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbProductTitlePanelStyles({
	attributes,
	setAttributes,
}: Props) {
	const panels = getPanelValues(attributes, getLegacyStyle(attributes));

	function updateHeading(value: typeof panels.heading) {
		const style: LegacyBlockStyle = { ...attributes.style };
		const changes: Partial<ProductTitleAttributes> = {
			styles_heading: value,
			style,
		};
		if (value.typography !== panels.heading.typography) {
			delete style.typography;
			changes.fontSize = undefined;
			changes.fontFamily = undefined;
		}
		if (value.textColor !== panels.heading.textColor) {
			const { text, ...rest } = style.color || {};
			style.color = rest;
			changes.textColor = undefined;
		}
		setAttributes(changes);
	}

	function updateBackground(value: typeof panels.background) {
		const { background, gradient, ...rest } = attributes.style?.color || {};
		setAttributes({
			styles_background: value,
			backgroundColor: undefined,
			gradient: undefined,
			style: { ...attributes.style, color: rest },
		});
	}

	function updateDimensions(value: typeof panels.dimensions) {
		const { margin, padding, ...rest } = attributes.style?.spacing || {};
		setAttributes({
			styles_dimensions: value,
			// The Dimension panel now owns the old Heading margin when edited.
			...(attributes.styles_heading && {
				styles_heading: {
					...attributes.styles_heading,
					marginBottom: { Desktop: "" },
				},
			}),
			style: { ...attributes.style, spacing: rest },
		});
	}

	return (
		<>
			<WcbHeadingPanelHeading
				panelHeading={panels.heading}
				setAttr__panelHeading={updateHeading}
				showMarginBottom={false}
				initialOpen
			/>
			<WcbHeadingPanelBackground
				panelData={panels.background}
				setAttr__={updateBackground}
			/>
			<WcbHeadingPanelDimension
				inheritSides
				panelData={panels.dimensions}
				setAttr__={updateDimensions}
			/>
		</>
	);
}
