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
import WcbProductStockPanelContent from "./WcbProductStockPanelContent";
import WcbProductStockPanelStyles from "./WcbProductStockPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductStockAttributes } from "./types";

const StockPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductStockAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyStock() {
	return (
		<Placeholder
			label={__("Product Stock", "boostify-blocks")}
			instructions={__(
				"This product has no stock status to show. Select another preview product, or turn on its status in the block settings.",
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
}: BlockEditProps<ProductStockAttributes>) {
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
		showInStock,
		inStockText,
		showLowStock,
		lowStockText,
		showBackorder,
		backorderText,
		showOutOfStock,
		outOfStockText,
		marker,
	} = attributes;
	const classes = [uniqueId, `wcb-product-stock-marker-${marker}`];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-stock-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductStockPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductStockPanelStyles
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
						<StockPreview
							key={productId}
							block={metadata.name}
							attributes={{
								showInStock,
								inStockText,
								showLowStock,
								lowStockText,
								showBackorder,
								backorderText,
								showOutOfStock,
								outOfStockText,
								marker,
							}}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyStock}
						/>
					</Disabled>
				) : (
					<EmptyStock />
				)}
			</div>
		</MyCacheProvider>
	);
}
