import {
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __, sprintf } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import { STATUSES } from "./constants";
import type { ProductStockAttributes, StockMarker } from "./types";

type Props = Pick<
	BlockEditProps<ProductStockAttributes>,
	"attributes" | "setAttributes"
>;

const MARKER_PLANS: MyRadioItem<StockMarker>[] = [
	{ icon: __("Icon", "boostify-blocks"), name: "icon" },
	{ icon: __("Dot", "boostify-blocks"), name: "dot" },
	{ icon: __("None", "boostify-blocks"), name: "none" },
];

export default function WcbProductStockPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const alignment = attributes.alignment ?? { Desktop: "" };
	const value =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;

	return (
		<>
			<PanelBody title={__("Stock status", "boostify-blocks")}>
				<div className="space-y-5">
				{STATUSES.map(
					({ status, toggle, text, title, toggleHelp, textHelp }) => (
						<div key={status} className="space-y-3">
							<ToggleControl
								label={title}
								help={toggleHelp}
								checked={attributes[toggle]}
								onChange={(checked) => setAttributes({ [toggle]: checked })}
							/>
							{attributes[toggle] && (
								<TextControl
									// translators: %s: stock status, such as In stock.
									label={sprintf(__("%s text", "boostify-blocks"), title)}
									help={textHelp}
									placeholder={__("WooCommerce default", "boostify-blocks")}
									value={attributes[text]}
									onChange={(newText) => setAttributes({ [text]: newText })}
								/>
							)}
						</div>
					),
				)}
				</div>
			</PanelBody>
			<PanelBody title={__("Layout", "boostify-blocks")} initialOpen={false}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Marker", "boostify-blocks")}
						value={attributes.marker}
						plans={MARKER_PLANS}
						onChange={(marker) =>
							setAttributes({ marker: marker as StockMarker })
						}
					/>
					<div>
						<MyTextAlignControl
							textAlignment={value || undefined}
							onChange={(selected) => {
								if (
									selected === "left" ||
									selected === "center" ||
									selected === "right"
								) {
									setAttributes({
										alignment: { ...alignment, [device]: selected },
									});
								}
							}}
						/>
						{alignment[device] && (
							<Button
								variant="link"
								className="mt-2"
								onClick={() =>
									setAttributes({ alignment: { ...alignment, [device]: "" } })
								}
							>
								{device === "Desktop"
									? __("Use theme default", "boostify-blocks")
									: __("Inherit alignment", "boostify-blocks")}
							</Button>
						)}
					</div>
				</div>
			</PanelBody>
		</>
	);
}
