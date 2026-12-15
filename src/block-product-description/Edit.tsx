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
import WcbProductDescriptionPanelContent from "./WcbProductDescriptionPanelContent";
import WcbProductDescriptionPanelStyles from "./WcbProductDescriptionPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductDescriptionAttributes } from "./types";

const DescriptionPreview: ComponentType<{
	block: string;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyDescription() {
	return (
		<Placeholder
			label={__("Product Description", "boostify-blocks")}
			instructions={__(
				"Select a preview product with a description.",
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
}: BlockEditProps<ProductDescriptionAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const alignment = attributes.alignment;
	const classes = [uniqueId];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-description-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductDescriptionPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductDescriptionPanelStyles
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
					// Links, videos and forms in the description must not react in the editor.
					<Disabled>
						<DescriptionPreview
							key={productId}
							block={metadata.name}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyDescription}
						/>
					</Disabled>
				) : (
					<EmptyDescription />
				)}
			</div>
		</MyCacheProvider>
	);
}
