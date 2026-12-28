import { Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import type { ComponentType } from "react";
// @ts-expect-error The installed WordPress ServerSideRender package ships without types.
import ServerSideRender from "@wordpress/server-side-render";
import type { ArchiveDescriptionAttributes } from "./attributes";
import metadata from "./block.json";

type ContentAttributes = Pick<ArchiveDescriptionAttributes, "showOnPaged">;

interface PostEditor {
	getCurrentPostId(): number | undefined;
}

const ArchiveDescriptionServerPreview: ComponentType<{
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

function EmptyDescription() {
	return (
		<p className="wcb-archive-description__placeholder">
			{__("No archive description available.", "boostify-blocks")}
		</p>
	);
}

function PreviewUnavailable() {
	return (
		<p className="wcb-archive-description__placeholder">
			{__("Archive description preview unavailable.", "boostify-blocks")}
		</p>
	);
}

export default function Preview({
	postId,
	showOnPaged,
}: {
	postId?: number;
	showOnPaged: boolean;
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
		<ArchiveDescriptionServerPreview
			key={targetPostId}
			block={metadata.name}
			httpMethod="POST"
			attributes={{ showOnPaged }}
			urlQueryArgs={urlQueryArgs}
			LoadingResponsePlaceholder={LoadingPlaceholder}
			EmptyResponsePlaceholder={EmptyDescription}
			ErrorResponsePlaceholder={PreviewUnavailable}
		/>
	);
}
