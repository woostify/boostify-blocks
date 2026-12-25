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
import WcbProductMetaPanelContent from "./WcbProductMetaPanelContent";
import WcbProductMetaPanelStyles from "./WcbProductMetaPanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductMetaAttributes } from "./types";

const MetaPreview: ComponentType<{
	block: string;
	attributes: Partial<ProductMetaAttributes>;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function EmptyMeta() {
	return (
		<Placeholder
			label={__("Product Meta", "boostify-blocks")}
			instructions={__(
				"Nothing to show. Turn on an item, or select a preview product with a SKU, category, tag or brand.",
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
}: BlockEditProps<ProductMetaAttributes>) {
	const { productId, loading } = useProductEditorContext(
		context as ProductContext,
	);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const { alignment, showSku, showCategories, showTags, showBrands, layout } =
		attributes;
	const classes = [uniqueId, `wcb-product-meta-layout-${layout}`];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-meta-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductMetaPanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductMetaPanelStyles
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
					// Links must not react in the editor.
					<Disabled>
						<MetaPreview
							key={productId}
							block={metadata.name}
							attributes={{ showSku, showCategories, showTags, showBrands, layout }}
							urlQueryArgs={{ post_id: productId }}
							EmptyResponsePlaceholder={EmptyMeta}
						/>
					</Disabled>
				) : (
					<EmptyMeta />
				)}
			</div>
		</MyCacheProvider>
	);
}
