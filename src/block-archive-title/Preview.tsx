import apiFetch from "@wordpress/api-fetch";
import { Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { useEffect, useState } from "@wordpress/element";
import { __ } from "@wordpress/i18n";
import { addQueryArgs } from "@wordpress/url";
import metadata from "./block.json";

interface PostEditor {
	getCurrentPostId(): number | undefined;
}

interface PreviewProps {
	postId?: number;
	showPrefix: boolean;
}

function decodeHtml(html: string): string {
	if (typeof document === "undefined") {
		return html;
	}
	const textarea = document.createElement("textarea");
	textarea.innerHTML = html;
	return textarea.value;
}

export default function Preview({ postId, showPrefix }: PreviewProps) {
	const editorPostId = useSelect((select) => {
		const editor = select("core/editor") as PostEditor | undefined;
		return editor?.getCurrentPostId();
	}, []);
	const targetPostId = postId || editorPostId || 0;

	const [title, setTitle] = useState<string>("");
	const [loading, setLoading] = useState<boolean>(true);

	useEffect(() => {
		let cancelled = false;
		setLoading(true);

		const path = addQueryArgs(`/wp/v2/block-renderer/${metadata.name}`, {
			context: "edit",
			...(targetPostId ? { post_id: targetPostId } : {}),
		});

		apiFetch<{ rendered?: string }>({
			path,
			method: "POST",
			data: {
				attributes: {
					showPrefix,
				},
			},
		})
			.then((res) => {
				if (cancelled) {
					return;
				}
				const rendered = typeof res?.rendered === "string" ? res.rendered.trim() : "";
				setTitle(rendered ? decodeHtml(rendered) : "");
			})
			.catch(() => {
				if (!cancelled) {
					setTitle("");
				}
			})
			.finally(() => {
				if (!cancelled) {
					setLoading(false);
				}
			});

		return () => {
			cancelled = true;
		};
	}, [targetPostId, showPrefix]);

	return (
		<span className="wcb-archive-title__text">
			{loading ? (
				<Spinner />
			) : (
				title || __("Archive Title", "boostify-blocks")
			)}
		</span>
	);
}
