import { store as coreDataStore } from "@wordpress/core-data";
import { useSelect } from "@wordpress/data";
import { decodeEntities } from "@wordpress/html-entities";
export interface ProductContext {
	postId?: number;
	postType?: string;
}

interface ProductEditorContext {
	productId?: number;
	title?: string;
	loading?: boolean;
}

interface StoreBuilderSettings {
	postId: number | string;
	automaticPreviewProductId?: number;
	features?: { previewProduct?: boolean };
}

interface ProductRecord {
	title?: { rendered?: string };
	status?: string;
	content?: { protected?: boolean };
}

interface PostEditor {
	getCurrentPostId(): number | undefined;
	getCurrentPostType(): string | undefined;
	getEditedPostAttribute(name: "title"): string | undefined;
	getEditedPostAttribute(name: "meta"):
		| {
				_wst_settings?: { preview_product_id?: number | string };
		  }
		| undefined;
}

const titleQuery = { _fields: "id,title,status,content.protected" };
type ProductQuery = [
	kind: "postType",
	name: "product",
	id: number,
	query: typeof titleQuery,
];

interface ProductDataStore {
	getEntityRecord(...args: ProductQuery): ProductRecord | undefined;
	hasFinishedResolution(
		selector: "getEntityRecord",
		args: ProductQuery,
	): boolean;
}

function isPreviewProduct(record?: ProductRecord | null) {
	return record?.status === "publish" && !record.content?.protected;
}

export default function useProductEditorContext({
	postId,
	postType,
}: ProductContext): ProductEditorContext {
	return useSelect(
		(select): ProductEditorContext => {
			const editor = select("core/editor") as PostEditor | undefined;
			const editorId = editor?.getCurrentPostId();
			const editorType = editor?.getCurrentPostType();
			const config = (
				window as Window & { wstEditorSettings?: StoreBuilderSettings }
			).wstEditorSettings;

			if (editorType === "product" && (!postId || editorId === postId)) {
				return {
					productId: editorId,
					title: editor?.getEditedPostAttribute("title"),
				};
			}

			let productId = postType === "product" ? postId : undefined;
			const isTemplatePreview =
				!productId &&
				editorType === "wst_template" &&
				Boolean(
					config?.features?.previewProduct &&
						Number(config.postId) === editorId,
				);
			if (isTemplatePreview) {
				const settings = editor?.getEditedPostAttribute("meta")?._wst_settings;
				productId =
					Number(settings?.preview_product_id) ||
					config?.automaticPreviewProductId;
			}
			if (!productId) {
				return {};
			}

			// WooCommerce entity types and resolver metadata are registered at runtime.
			const core = select(coreDataStore) as unknown as ProductDataStore;
			const args: ProductQuery = ["postType", "product", productId, titleQuery];
			const record: ProductRecord | null | undefined = core.getEntityRecord(
				...args,
			);
			if (record && (!isTemplatePreview || isPreviewProduct(record))) {
				return {
					productId,
					title: decodeEntities(record.title?.rendered || ""),
				};
			}
			if (!core.hasFinishedResolution("getEntityRecord", args)) {
				return { loading: true };
			}

			const fallbackId = isTemplatePreview && config?.automaticPreviewProductId;
			if (!fallbackId || fallbackId === productId) {
				return {};
			}
			const fallbackArgs: ProductQuery = [
				"postType",
				"product",
				fallbackId,
				titleQuery,
			];
			const fallback: ProductRecord | null | undefined = core.getEntityRecord(
				...fallbackArgs,
			);
			const canPreview = isPreviewProduct(fallback);
			return {
				productId: canPreview ? fallbackId : undefined,
				title: canPreview ? decodeEntities(fallback?.title?.rendered || "") : "",
				loading: !core.hasFinishedResolution("getEntityRecord", fallbackArgs),
			};
		},
		[postId, postType],
	);
}
