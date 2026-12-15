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
import WcbProductRatingPanelContent from "./WcbProductRatingPanelContent";
import WcbProductRatingPanelStyles from "./WcbProductRatingPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductRatingAttributes } from "./types";

const RatingPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductRatingAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyRating() {
	return (
		<Placeholder
			label={__("Product Rating", "boostify-blocks")}
			instructions={__(
				"Nothing to show. Select a preview product with reviews, and check that star ratings are enabled in WooCommerce.",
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
}: BlockEditProps<ProductRatingAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const { alignment, showReviewCount } = attributes;
	const classes = [uniqueId];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-rating-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductRatingPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductRatingPanelStyles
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
					// The review link must not react in the editor.
					<Disabled>
						<RatingPreview
							key={productId}
							block={metadata.name}
							attributes={{ showReviewCount }}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyRating}
						/>
					</Disabled>
				) : (
					<EmptyRating />
				)}
			</div>
		</MyCacheProvider>
	);
}
