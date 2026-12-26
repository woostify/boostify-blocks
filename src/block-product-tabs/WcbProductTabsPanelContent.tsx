import {
	Button,
	PanelBody,
	TextControl,
	ToggleControl,
} from "@wordpress/components";
import apiFetch from "@wordpress/api-fetch";
import type { BlockEditProps } from "@wordpress/blocks";
import { useEffect, useState } from "@wordpress/element";
import { decodeEntities } from "@wordpress/html-entities";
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
> & { productId?: number };

interface ProductTab {
	key: string;
	title: string;
}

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
		key: "description",
		toggle: "showDescription",
		text: "descriptionTitle",
		label: __("Description", "boostify-blocks"),
		help: undefined,
	},
	{
		key: "additional_information",
		toggle: "showAdditionalInformation",
		text: "additionalInformationTitle",
		label: __("Additional information", "boostify-blocks"),
		help: undefined,
	},
	{
		key: "reviews",
		toggle: "showReviews",
		text: "reviewsTitle",
		label: __("Reviews", "boostify-blocks"),
		help: __("{count} is the number of reviews.", "boostify-blocks"),
	},
] as const;

const CORE_TAB_KEYS = ["description", "additional_information", "reviews"];

/** Every tab of the preview product; null until known (no product, loading or error). */
function usePreviewProductTabs(productId?: number) {
	const [tabs, setTabs] = useState<ProductTab[] | null>(null);
	useEffect(() => {
		setTabs(null);
		if (!productId) {
			return;
		}
		let active = true;
		apiFetch<ProductTab[]>({
			path: `/boostify-blocks/v1/product-tabs/${productId}`,
		})
			.then((list) => active && setTabs(list))
			.catch(() => active && setTabs(null));
		return () => {
			active = false;
		};
	}, [productId]);
	return tabs;
}

export default function WcbProductTabsPanelContent({
	attributes,
	setAttributes,
	productId,
}: Props) {
	const hiddenTabs = attributes.hiddenTabs ?? [];
	const previewTabs = usePreviewProductTabs(productId);
	const productTabs = (previewTabs ?? []).filter(
		({ key }) => !CORE_TAB_KEYS.includes(key),
	);
	// A core tab the preview product lacks is hidden, unless it was changed:
	// it then stays listed, so the change can be undone.
	const coreTabs = TABS.filter(
		({ key, toggle, text }) =>
			previewTabs === null ||
			previewTabs.some((tab) => tab.key === key) ||
			!attributes[toggle] ||
			attributes[text] !== "",
	);
	// Tabs turned off but missing from the preview product stay listed, so they can be turned on again.
	const otherTabs: ProductTab[] = [
		...productTabs,
		...hiddenTabs
			.filter((key) => !productTabs.some((tab) => tab.key === key))
			.map((key) => ({ key, title: key })),
	];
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
				<div className="space-y-5">
					{coreTabs.map(({ toggle, text, label, help }) => (
						<div key={toggle} className="space-y-3">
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
						{otherTabs.length
							? __(
									"Tabs are shown in WooCommerce's tab order. The tabs added by the theme or plugins to the preview product are listed below.",
									"boostify-blocks",
								)
							: __("Tabs are shown in WooCommerce's tab order.", "boostify-blocks")}
					</p>
					{otherTabs.map(({ key, title }) => (
						<ToggleControl
							key={key}
							label={decodeEntities(title) || key}
							checked={!hiddenTabs.includes(key)}
							onChange={(checked) =>
								setAttributes({
									hiddenTabs: checked
										? hiddenTabs.filter((hidden) => hidden !== key)
										: [...hiddenTabs, key],
								})
							}
						/>
					))}
					<ToggleControl
						label={__("Heading inside the content", "boostify-blocks")}
						help={__(
							"WooCommerce's heading above the description and the additional information.",
							"boostify-blocks",
						)}
						checked={attributes.showPanelHeading}
						onChange={(showPanelHeading) => setAttributes({ showPanelHeading })}
					/>
				</div>
			</PanelBody>
		</>
	);
}
