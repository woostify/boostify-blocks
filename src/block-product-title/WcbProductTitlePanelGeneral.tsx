import { Button, PanelBody } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import MyHeadingTagControl from "../components/controls/MyHeadingTagControl/MyHeadingTagControl";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type { TitleTag } from "./attributes";
import metadata from "./block.json";
import type { BlockEditProps } from "@wordpress/blocks";
import type { ProductTitleAttributes } from "./attributes";

type Props = Pick<
	BlockEditProps<ProductTitleAttributes>,
	"attributes" | "setAttributes"
>;

const alignmentFields = {
	Desktop: "textAlign",
	Tablet: "tabletAlign",
	Mobile: "mobileAlign",
} as const;

export default function WcbProductTitlePanelGeneral({
	attributes,
	setAttributes,
}: Props) {
	const { tagName, textAlign, tabletAlign } = attributes;
	const tagSchema = metadata.attributes.tagName;
	const device = useGetDeviceType() || "Desktop";
	const alignmentField = alignmentFields[device];
	const alignment =
		attributes[alignmentField] ||
		(device === "Mobile" ? tabletAlign : "") ||
		textAlign;

	return (
		<PanelBody className="space-y-5" title={__("Content", "boostify-blocks")}>
			<div>
				<MyTextAlignControl
					textAlignment={alignment || undefined}
					onChange={(value) => {
						if (value === "left" || value === "center" || value === "right") {
							setAttributes({ [alignmentField]: value });
						}
					}}
				/>
				{attributes[alignmentField] && (
					<Button
						variant="link"
						className="mt-2"
						onClick={() => setAttributes({ [alignmentField]: "" })}
					>
						{device === "Desktop"
							? __("Use theme default", "boostify-blocks")
							: __("Inherit alignment", "boostify-blocks")}
					</Button>
				)}
			</div>
			<MyHeadingTagControl
				tag={tagName}
				onChange={(value) => {
					if (tagSchema.enum.includes(value)) {
						setAttributes({ tagName: value as TitleTag });
					}
				}}
			/>
		</PanelBody>
	);
}
