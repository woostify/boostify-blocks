import { Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import metadata from "./block.json";

const PricePreview: ComponentType<{
	block: string;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
	ErrorResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function PricePlaceholder({ text }: { text: string }) {
	return (
		<p className="wcb-product-price__amount price">{text}</p>
	);
}

function UnsetPrice() {
	return <PricePlaceholder text={__("Price not set", "boostify-blocks")} />;
}

function UnavailablePrice() {
	return (
		<PricePlaceholder text={__("Price preview unavailable", "boostify-blocks")} />
	);
}

export default function Preview({ context }: { context: ProductContext }) {
	const { productId, loading } = useProductEditorContext(context);

	if (loading) {
		return <Spinner />;
	}
	if (!productId) {
		return <PricePlaceholder text={__("Product price", "boostify-blocks")} />;
	}

	return (
		<PricePreview
			key={productId}
			block={metadata.name}
			urlQueryArgs={{ post_id: productId }}
			EmptyResponsePlaceholder={UnsetPrice}
			ErrorResponsePlaceholder={UnavailablePrice}
		/>
	);
}
