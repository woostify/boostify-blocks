import type { BlockEditProps } from "@wordpress/blocks";
import WcbHeadingPanelHeading, {
	WCB_HEADING_PANEL_HEADING_DEMO,
} from "../block-heading/WcbHeadingPanelHeading";
import WcbHeadingPanelBackground, {
	WCB_HEADING_PANEL_BACKGROUND_DEMO,
} from "../block-heading/WcbHeadingPanelBackground";
import WcbHeadingPanelDimension, {
	WCB_HEADING_PANEL_DIMENSION_DEMO,
} from "../block-heading/WcbHeadingPanelDimension";
import type { ArchiveTitleAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ArchiveTitleAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbArchiveTitlePanelStyles({
	attributes,
	setAttributes,
}: Props) {
	return (
		<>
			<WcbHeadingPanelHeading
				panelHeading={
					attributes.styles_heading ?? WCB_HEADING_PANEL_HEADING_DEMO
				}
				setAttr__panelHeading={(styles_heading) =>
					setAttributes({ styles_heading })
				}
				showMarginBottom={false}
				initialOpen
			/>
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
