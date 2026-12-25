import { Button, PanelBody, ToggleControl } from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import MySpacingSizesControl from "../components/controls/MySpacingSizesControl/MySpacingSizesControl";
import MyTextAlignControl from "../components/controls/MyTextAlignControl/MyTextAlignControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import getValueFromAttrsResponsives from "../utils/getValueFromAttrsResponsives";
import type { MetaLayout, ProductMetaAttributes } from "./types";

type Props = Pick<
	BlockEditProps<ProductMetaAttributes>,
	"attributes" | "setAttributes"
>;

const LAYOUT_PLANS: MyRadioItem<MetaLayout>[] = [
	{ icon: __("Stacked", "boostify-blocks"), name: "stacked" },
	{ icon: __("Inline", "boostify-blocks"), name: "inline" },
];

const ITEMS = [
	{ key: "showSku", label: __("SKU", "boostify-blocks") },
	{ key: "showCategories", label: __("Categories", "boostify-blocks") },
	{ key: "showTags", label: __("Tags", "boostify-blocks") },
	{ key: "showBrands", label: __("Brands", "boostify-blocks") },
] as const;

export default function WcbProductMetaPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const alignment = attributes.alignment ?? { Desktop: "" };
	const value =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;
	const gap = attributes.itemGap ?? { Desktop: "" };
	const { currentDeviceValue: gapValue } = getValueFromAttrsResponsives(
		gap,
		device,
	);

	return (
		<PanelBody title={__("Content", "boostify-blocks")}>
			<div className="space-y-5">
				<div>
					{ITEMS.map(({ key, label }) => (
						<ToggleControl
							key={key}
							label={label}
							checked={attributes[key]}
							onChange={(checked) => setAttributes({ [key]: checked })}
						/>
					))}
				</div>
				<MyRadioGroup
					hasResponsive={false}
					label={__("Layout", "boostify-blocks")}
					value={attributes.layout}
					plans={LAYOUT_PLANS}
					onChange={(layout) =>
						setAttributes({ layout: layout as MetaLayout })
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
								setAttributes({ alignment: { ...alignment, [device]: selected } });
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
				<MySpacingSizesControl
					label={__("Space between items", "boostify-blocks")}
					value={gapValue || ""}
					onChange={(value) =>
						setAttributes({ itemGap: { ...gap, [device]: value } })
					}
					hasResponsive
				/>
			</div>
		</PanelBody>
	);
}
