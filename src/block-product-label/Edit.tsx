import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { Disabled, Placeholder, Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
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
import WcbProductLabelPanelContent from "./WcbProductLabelPanelContent";
import WcbProductLabelPanelStyles from "./WcbProductLabelPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductLabelAttributes } from "./types";

const LabelPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductLabelAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyLabel() {
	return (
		<Placeholder
			label={__("Product Label", "boostify-blocks")}
			instructions={__(
				"This product has no label to show. Select a preview product that is on sale, out of stock, new or featured.",
				"boostify-blocks",
			)}
		/>
	);
}

export default function Edit({
	attributes,
	setAttributes,
	clientId,
	context,
}: BlockEditProps<ProductLabelAttributes>) {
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
		alignment,
		layout,
		shape,
		showSale,
		saleFormat,
		saleText,
		showOutOfStock,
		outOfStockText,
		showNew,
		newText,
		newDays,
		showFeatured,
		featuredText,
		showCustom,
	} = attributes;
	const classes = [
		uniqueId,
		`wcb-product-label-layout-${layout}`,
		`wcb-product-label-shape-${shape}`,
	];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-label-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductLabelPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductLabelPanelStyles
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
					<Disabled>
						<LabelPreview
							key={productId}
							block={metadata.name}
							attributes={{
								layout,
								shape,
								showSale,
								saleFormat,
								saleText,
								showOutOfStock,
								outOfStockText,
								showNew,
								newText,
								newDays,
								showFeatured,
								featuredText,
								showCustom,
							}}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyLabel}
						/>
					</Disabled>
				) : (
					<EmptyLabel />
				)}
			</div>
		</MyCacheProvider>
	);
}
