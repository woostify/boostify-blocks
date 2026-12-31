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
import WcbProductStickyAddToCartPanelContent from "./WcbProductStickyAddToCartPanelContent";
import WcbProductStickyAddToCartPanelStyles from "./WcbProductStickyAddToCartPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductStickyAddToCartAttributes } from "./types";

const StickyPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductStickyAddToCartAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptySticky() {
	return (
		<Placeholder
			label={__("Sticky Add to Cart", "boostify-blocks")}
			instructions={__(
				"This product cannot be added to the cart. Select another preview product, or turn off “Hide when out of stock”.",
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
}: BlockEditProps<ProductStickyAddToCartAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	// Styles are applied in the editor; the server only needs the markup settings.
	const {
		position,
		showImage,
		showTitle,
		showRating,
		showPrice,
		showQuantity,
		buttonText,
		optionsButtonText,
		hideOutOfStock,
	} = attributes;
	const props = useBlockProps({ className: uniqueId });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductStickyAddToCartPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductStickyAddToCartPanelStyles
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
				<p className="wcb-sticky-atc-editor-note">
					{position === "top"
						? __(
								"On the site, this bar is fixed to the top of the screen.",
								"boostify-blocks",
							)
						: __(
								"On the site, this bar is fixed to the bottom of the screen.",
								"boostify-blocks",
							)}
				</p>
				{loading ? (
					<Spinner />
				) : productId ? (
					<Disabled>
						<StickyPreview
							key={productId}
							block={metadata.name}
							attributes={{
								position,
								showImage,
								showTitle,
								showRating,
								showPrice,
								showQuantity,
								buttonText,
								optionsButtonText,
								hideOutOfStock,
							}}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptySticky}
						/>
					</Disabled>
				) : (
					<EmptySticky />
				)}
			</div>
		</MyCacheProvider>
	);
}
