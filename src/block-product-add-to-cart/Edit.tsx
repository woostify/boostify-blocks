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
import WcbProductAddToCartPanelContent from "./WcbProductAddToCartPanelContent";
import WcbProductAddToCartPanelStyles from "./WcbProductAddToCartPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductAddToCartAttributes } from "./types";

const AddToCartPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductAddToCartAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyAddToCart() {
	return (
		<Placeholder
			label={__("Add to Cart Button", "boostify-blocks")}
			instructions={__(
				"This product cannot be bought: it has no price, or is not published. Select another preview product.",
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
}: BlockEditProps<ProductAddToCartAttributes>) {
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
		fullWidthButton,
		labelBlock,
		showQuantity,
		showStock,
		showCompare,
		buttonText,
	} = attributes;
	const props = useBlockProps({ className: uniqueId });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductAddToCartPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductAddToCartPanelStyles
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
					// The form must not submit from the editor.
					<Disabled>
						<AddToCartPreview
							key={productId}
							block={metadata.name}
							attributes={{
								layout,
								fullWidthButton,
								labelBlock,
								showQuantity,
								showStock,
								showCompare,
								buttonText,
							}}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyAddToCart}
						/>
					</Disabled>
				) : (
					<EmptyAddToCart />
				)}
			</div>
		</MyCacheProvider>
	);
}
