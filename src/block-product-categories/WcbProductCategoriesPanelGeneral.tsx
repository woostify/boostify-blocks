import {
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { ProductCategoriesAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ProductCategoriesAttributes>,
	"attributes" | "setAttributes"
>;

export default function WcbProductCategoriesPanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const {
		showLabel,
		label,
		separator,
		linkCategories,
		alignment = { Desktop: "" },
	} = attributes;
	const currentAlignment =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : undefined) ||
		alignment.Desktop;

	return (
		<PanelBody title={__("Content", "boostify-blocks")}>
			<ToggleControl
				label={__("Show label", "boostify-blocks")}
				checked={showLabel}
				onChange={(showLabel) => setAttributes({ showLabel })}
			/>
			{showLabel && (
				<TextControl
					label={__("Custom label", "boostify-blocks")}
					value={label}
					onChange={(label) => setAttributes({ label })}
					help={__(
						"Leave blank to use Category or Categories automatically.",
						"boostify-blocks",
					)}
				/>
			)}
			<TextControl
				label={__("Separator", "boostify-blocks")}
				value={separator}
				onChange={(separator) => setAttributes({ separator })}
			/>
			<ToggleControl
				label={__("Link to category pages", "boostify-blocks")}
				checked={linkCategories}
				onChange={(linkCategories) => setAttributes({ linkCategories })}
			/>
			<MyTextAlignControl
				hasResponsive
				textAlignment={currentAlignment || undefined}
				onChange={(value) => {
					if (value === "left" || value === "center" || value === "right") {
						setAttributes({ alignment: { ...alignment, [device]: value } });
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
		</PanelBody>
	);
}
