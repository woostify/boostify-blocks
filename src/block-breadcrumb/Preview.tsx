import { Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import type { BreadcrumbAttributes } from "./attributes";
import metadata from "./block.json";

type ContentAttributes = Pick<
	BreadcrumbAttributes,
	| "showHome"
	| "homeLabel"
	| "showHomeIcon"
	| "homeIcon"
	| "showShop"
	| "showCategories"
	| "showCurrent"
	| "separator"
>;

interface PostEditor {
	getCurrentPostId(): number | undefined;
}

const BreadcrumbServerPreview: ComponentType<{
	block: string;
	attributes: ContentAttributes;
	urlQueryArgs: Record<string, number>;
	httpMethod?: "GET" | "POST";
	EmptyResponsePlaceholder: ComponentType;
	ErrorResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function HiddenBreadcrumb() {
	return (
		<p className="wcb-breadcrumb__placeholder">
			{__("Breadcrumb is hidden on this view", "boostify-blocks")}
		</p>
	);
}

function PreviewUnavailable() {
	return (
		<p className="wcb-breadcrumb__placeholder">
			{__("Breadcrumb preview unavailable", "boostify-blocks")}
		</p>
	);
}

export default function Preview({
	context,
	attributes: {
		showHome,
		homeLabel,
		showHomeIcon,
		homeIcon,
		showShop,
		showCategories,
		showCurrent,
		separator,
	},
}: {
	context: ProductContext;
	attributes: BreadcrumbAttributes;
}) {
	const { productId, loading } = useProductEditorContext(context);
	const editorPostId = useSelect((select) => {
		const editor = select("core/editor") as PostEditor | undefined;
		return editor?.getCurrentPostId();
	}, []);

	if (loading) {
		return <Spinner />;
	}

	const targetPostId = productId || context.postId || editorPostId || 0;
	const urlQueryArgs: Record<string, number> = targetPostId
		? { post_id: targetPostId }
		: {};

	return (
		<BreadcrumbServerPreview
			key={targetPostId}
			block={metadata.name}
			httpMethod="POST"
			attributes={{
				showHome,
				homeLabel,
				showHomeIcon,
				...(homeIcon ? { homeIcon } : {}),
				...(showShop ? { showShop: true } : {}),
				...(showCategories === false ? { showCategories: false } : {}),
				showCurrent,
				separator,
			}}
			urlQueryArgs={urlQueryArgs}
			EmptyResponsePlaceholder={HiddenBreadcrumb}
			ErrorResponsePlaceholder={PreviewUnavailable}
		/>
	);
}
