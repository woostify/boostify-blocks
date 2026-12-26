import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { Placeholder, Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import type { ComponentType, MouseEvent, SyntheticEvent } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useProductBlockId from "../hooks/useProductBlockId";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import WcbProductTabsPanelContent from "./WcbProductTabsPanelContent";
import WcbProductTabsPanelStyles from "./WcbProductTabsPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductTabsAttributes } from "./types";

const TabsPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductTabsAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyTabs() {
	return (
		<Placeholder
			label={__("Product Tabs", "boostify-blocks")}
			instructions={__(
				"This product has no tabs to show. Select another preview product, or turn on its tabs in the block settings.",
				"boostify-blocks",
			)}
		/>
	);
}

/**
 * Switch tabs in the preview. The view script does not run in the editor, and
 * links and forms in the tabs must not react.
 */
function onPreviewClick(event: MouseEvent<HTMLDivElement>) {
	const target = event.target as HTMLElement;
	const control = target.closest<HTMLElement>(
		".wcb-product-tabs__tab, .wcb-product-tabs__accordion-title",
	);
	if (target.closest("a, button, input[type='submit']")) {
		event.preventDefault();
	}
	const root = control?.closest<HTMLElement>(".wcb-product-tabs");
	if (!control || !root) {
		return;
	}
	const key = control.dataset.tab;
	const isAccordion = control.classList.contains(
		"wcb-product-tabs__accordion-title",
	);
	const closing =
		isAccordion && control.getAttribute("aria-expanded") === "true";
	root
		.querySelectorAll<HTMLElement>(
			".wcb-product-tabs__tab, .wcb-product-tabs__item",
		)
		.forEach((element) => {
			const active = !closing && element.dataset.tab === key;
			element.classList.toggle("is-active", active);
			if (element.classList.contains("wcb-product-tabs__tab")) {
				element.setAttribute("aria-selected", String(active));
				return;
			}
			element
				.querySelector(".wcb-product-tabs__accordion-title")
				?.setAttribute("aria-expanded", String(active));
			const panel = element.querySelector<HTMLElement>(
				".wcb-product-tabs__panel",
			);
			if (panel) {
				panel.hidden = !active;
			}
		});
}

function preventSubmit(event: SyntheticEvent) {
	event.preventDefault();
}

export default function Edit({
	attributes,
	setAttributes,
	clientId,
	context,
}: BlockEditProps<ProductTabsAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	// Styles are applied in the editor; the server only needs the content settings.
	const {
		layout,
		mobileAccordion,
		accordionFirstOpen,
		showDescription,
		descriptionTitle,
		showAdditionalInformation,
		additionalInformationTitle,
		showReviews,
		reviewsTitle,
		hiddenTabs,
		showPanelHeading,
		alignment,
	} = attributes;
	const props = useBlockProps({ className: uniqueId });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductTabsPanelContent
						productId={productId}
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductTabsPanelStyles
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			default:
				return <></>;
		}
	}

	return (
		<MyCacheProvider uniqueKey={clientId}>
			<HOCInspectorControls uniqueId={uniqueId} renderTabPanels={renderTab} />
			<GlobalCss uniqueId={uniqueId} attributes={attributes} />
			<div {...props}>
				{loading ? (
					<Spinner />
				) : productId ? (
					<div
						className="wcb-product-tabs-editor-preview"
						onClickCapture={onPreviewClick}
						onSubmitCapture={preventSubmit}
					>
						<TabsPreview
							key={productId}
							block={metadata.name}
							attributes={{
								layout,
								mobileAccordion,
								accordionFirstOpen,
								showDescription,
								descriptionTitle,
								showAdditionalInformation,
								additionalInformationTitle,
								showReviews,
								reviewsTitle,
								hiddenTabs,
								showPanelHeading,
								alignment,
							}}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyTabs}
						/>
					</div>
				) : (
					<EmptyTabs />
				)}
			</div>
		</MyCacheProvider>
	);
}
