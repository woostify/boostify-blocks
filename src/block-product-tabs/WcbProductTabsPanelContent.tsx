import {
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import type { BlockEditProps } from "@wordpress/blocks";
import { __ } from "@wordpress/i18n";
import MyRadioGroup, {
	type MyRadioItem,
} from "../components/controls/MyRadioGroup";
import useGetDeviceType from "../hooks/useGetDeviceType";
import type {
	ProductTabsAlignment,
	ProductTabsAttributes,
	ProductTabsLayout,
} from "./types";

type Props = Pick<
	BlockEditProps<ProductTabsAttributes>,
	"attributes" | "setAttributes"
>;

const LAYOUT_PLANS: MyRadioItem<ProductTabsLayout>[] = [
	{ icon: __("Horizontal", "boostify-blocks"), name: "horizontal" },
	{ icon: __("Vertical", "boostify-blocks"), name: "vertical" },
	{ icon: __("Accordion", "boostify-blocks"), name: "accordion" },
];

const ALIGNMENT_PLANS: MyRadioItem<ProductTabsAlignment>[] = [
	{ icon: __("Left", "boostify-blocks"), name: "left" },
	{ icon: __("Center", "boostify-blocks"), name: "center" },
	{ icon: __("Right", "boostify-blocks"), name: "right" },
	{ icon: __("Fill", "boostify-blocks"), name: "justify" },
];

const TABS = [
	{
		toggle: "showDescription",
		text: "descriptionTitle",
		label: __("Description", "boostify-blocks"),
		help: undefined,
	},
	{
		toggle: "showAdditionalInformation",
		text: "additionalInformationTitle",
		label: __("Additional information", "boostify-blocks"),
		help: undefined,
	},
	{
		toggle: "showReviews",
		text: "reviewsTitle",
		label: __("Reviews", "boostify-blocks"),
		help: __("{count} is the number of reviews.", "boostify-blocks"),
	},
] as const;

export default function WcbProductTabsPanelContent({
	attributes,
	setAttributes,
}: Props) {
	const device = useGetDeviceType() || "Desktop";
	const { layout } = attributes;
	const alignment = attributes.alignment ?? { Desktop: "" };
	const alignmentValue =
		alignment[device] ||
		(device === "Mobile" ? alignment.Tablet : "") ||
		alignment.Desktop;
	const hasAccordion = layout === "accordion" || attributes.mobileAccordion;

	return (
		<>
			<PanelBody title={__("Layout", "boostify-blocks")}>
				<div className="space-y-5">
					<MyRadioGroup
						hasResponsive={false}
						label={__("Layout", "boostify-blocks")}
						value={layout}
						plans={LAYOUT_PLANS}
						onChange={(selected) =>
							setAttributes({ layout: selected as ProductTabsLayout })
						}
					/>
					{layout !== "accordion" && (
						<ToggleControl
							label={__("Accordion on mobile", "boostify-blocks")}
							checked={attributes.mobileAccordion}
							onChange={(mobileAccordion) => setAttributes({ mobileAccordion })}
						/>
					)}
					{hasAccordion && (
						<ToggleControl
							label={__("Open the first tab of the accordion", "boostify-blocks")}
							checked={attributes.accordionFirstOpen}
							onChange={(accordionFirstOpen) =>
								setAttributes({ accordionFirstOpen })
							}
						/>
					)}
					{layout === "horizontal" && (
						<div>
							<MyRadioGroup
								hasResponsive
								label={__("Tab titles alignment", "boostify-blocks")}
								value={alignmentValue || ""}
								plans={ALIGNMENT_PLANS}
								onChange={(selected) =>
									setAttributes({
										alignment: {
											...alignment,
											[device]: selected as ProductTabsAlignment,
										},
									})
								}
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
										? __("Use default", "boostify-blocks")
										: __("Inherit alignment", "boostify-blocks")}
								</Button>
							)}
						</div>
					)}
				</div>
			</PanelBody>
			<PanelBody title={__("Tabs", "boostify-blocks")} initialOpen={false}>
				{TABS.map(({ toggle, text, label, help }) => (
					<div key={toggle}>
						<ToggleControl
							label={label}
							checked={attributes[toggle]}
							onChange={(checked) => setAttributes({ [toggle]: checked })}
						/>
						{attributes[toggle] && (
							<TextControl
								label={__("Title", "boostify-blocks")}
								help={help}
								placeholder={__("WooCommerce default", "boostify-blocks")}
								value={attributes[text]}
								onChange={(title) => setAttributes({ [text]: title })}
							/>
						)}
					</div>
				))}
				<p className="components-base-control__help">
					{__(
						"Tabs added by the theme or plugins are always shown, in WooCommerce's tab order.",
						"boostify-blocks",
					)}
				</p>
				<ToggleControl
					label={__("Heading inside the content", "boostify-blocks")}
					help={__(
						"WooCommerce's heading above the description and the additional information.",
						"boostify-blocks",
					)}
					checked={attributes.showPanelHeading}
					onChange={(showPanelHeading) => setAttributes({ showPanelHeading })}
				/>
			</PanelBody>
		</>
	);
}
