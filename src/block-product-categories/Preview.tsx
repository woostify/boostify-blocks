import { Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import type { ProductCategoriesAttributes } from "./attributes";
import metadata from "./block.json";

type ContentAttributes = Pick<
	ProductCategoriesAttributes,
	| "showLabel"
	| "label"
	| "separator"
	| "linkCategories"
	| "excludeCategories"
	| "categoryLevel"
>;

const CategoriesPreview: ComponentType<{
	block: string;
	attributes: ContentAttributes;
	urlQueryArgs: { post_id: number };
	EmptyResponsePlaceholder: ComponentType;
	ErrorResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function NoCategories() {
	return (
		<p className="wcb-product-categories__terms">
			{__("No product categories", "boostify-blocks")}
		</p>
	);
}

function PreviewUnavailable() {
	return (
		<p className="wcb-product-categories__terms">
			{__("Category preview unavailable", "boostify-blocks")}
		</p>
	);
}

export default function Preview({
	context,
	attributes: {
		showLabel,
		label,
		separator,
		linkCategories,
		excludeCategories,
		categoryLevel,
	},
}: {
	context: ProductContext;
	attributes: ProductCategoriesAttributes;
}) {
	const { productId, loading } = useProductEditorContext(context);

	if (loading) {
		return <Spinner />;
	}
	if (!productId) {
		return (
			<p className="wcb-product-categories__terms">
				{__("Product categories", "boostify-blocks")}
			</p>
		);
	}

	const cleanExclude = Array.isArray(excludeCategories)
		? excludeCategories.filter((id) => Number.isInteger(id) && id > 0)
		: [];
	const previewAttributes: ContentAttributes = {
		showLabel,
		label,
		separator,
		linkCategories,
		...(cleanExclude.length ? { excludeCategories: cleanExclude } : {}),
		...(categoryLevel && categoryLevel !== "all" ? { categoryLevel } : {}),
	};

	return (
		<CategoriesPreview
			key={productId}
			block={metadata.name}
			attributes={previewAttributes}
			urlQueryArgs={{ post_id: productId }}
			EmptyResponsePlaceholder={NoCategories}
			ErrorResponsePlaceholder={PreviewUnavailable}
		/>
	);
}
