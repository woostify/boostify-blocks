import { Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import type { SortAttributes } from "./attributes";
import metadata from "./block.json";

type ContentAttributes = Pick<SortAttributes, "showLabel" | "label">;

interface PostEditor {
	getCurrentPostId(): number | undefined;
}

const SortServerPreview: ComponentType<{
	block: string;
	attributes: ContentAttributes;
	urlQueryArgs: Record<string, number>;
	httpMethod?: "GET" | "POST";
	LoadingResponsePlaceholder?: ComponentType;
	EmptyResponsePlaceholder: ComponentType;
	ErrorResponsePlaceholder: ComponentType;
}> = ServerSideRender;

function LoadingPlaceholder() {
	return <Spinner />;
}

function EmptySort() {
	return (
		<p className="wcb-sort__placeholder">
			{__("Sort dropdown is hidden on this view.", "boostify-blocks")}
		</p>
	);
}

function PreviewUnavailable() {
	return (
		<p className="wcb-sort__placeholder">
			{__("Sort preview unavailable.", "boostify-blocks")}
		</p>
	);
}

export default function Preview({
	postId,
	showLabel,
	label,
}: {
	postId?: number;
	showLabel: boolean;
	label: string;
}) {
	const editorPostId = useSelect((select) => {
		const editor = select("core/editor") as PostEditor | undefined;
		return editor?.getCurrentPostId();
	}, []);
	const targetPostId = postId || editorPostId || 0;
	const urlQueryArgs: Record<string, number> = targetPostId
		? { post_id: targetPostId }
		: {};

	return (
		<SortServerPreview
			key={targetPostId}
			block={metadata.name}
			httpMethod="POST"
			attributes={{ showLabel, label }}
			urlQueryArgs={urlQueryArgs}
			LoadingResponsePlaceholder={LoadingPlaceholder}
			EmptyResponsePlaceholder={EmptySort}
			ErrorResponsePlaceholder={PreviewUnavailable}
		/>
	);
}
