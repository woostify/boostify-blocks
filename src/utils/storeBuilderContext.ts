/**
 * Store Builder (Woostify Pro) editor context, printed by
 * includes/wcb-enqueue-scripts.php as window.boostifyBlocksEditorContext.
 *
 * Context blocks (single product, shop...) need a product or an archive to
 * render, so they are only offered in the inserter while editing a Store
 * Builder template of the matching type.
 */
export type StoreBuilderTemplateType =
	| "header"
	| "footer"
	| "shop"
	| "single_product"
	| "cart"
	| "checkout"
	| "popup";

interface BoostifyBlocksEditorContext {
	postType: string;
	templateType: string;
}

declare global {
	interface Window {
		boostifyBlocksEditorContext?: BoostifyBlocksEditorContext;
	}
}

export const STORE_BUILDER_POST_TYPE = "wst_template";

export function isStoreBuilderTemplate(type: StoreBuilderTemplateType): boolean {
	const context = window.boostifyBlocksEditorContext;
	return (
		!!context &&
		context.postType === STORE_BUILDER_POST_TYPE &&
		context.templateType === type
	);
}

