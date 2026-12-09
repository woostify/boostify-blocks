import {
	store as blockEditorStore,
	useBlockProps,
} from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import { __ } from "@wordpress/i18n";
import { useEffect } from "@wordpress/element";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import { converClientIdToUniqueClass } from "../utils/converUniqueIdToAnphaKey";
import { getLegacyStyle } from "./styles";
import WcbProductTitlePanelContent from "./WcbProductTitlePanelContent";
import WcbProductTitlePanelStyles from "./WcbProductTitlePanelStyles";
import GlobalCss from "./GlobalCss";
import useProductTitle from "./useProductTitle";
import type { ProductContext, ProductTitleAttributes, TitleTag } from "./types";
import metadata from "./block.json";

const { tagName: tagSchema } = metadata.attributes;
interface ProductTitleBlockEditor {
	getClientIdsWithDescendants(): string[];
	getBlockName(clientId: string): string | null;
	getBlockAttributes(clientId: string): Partial<ProductTitleAttributes> | null;
}

export default function Edit({
	attributes,
	setAttributes,
	context,
	clientId,
}: BlockEditProps<ProductTitleAttributes>) {
	const { tagName, textAlign, tabletAlign, mobileAlign } = attributes;
	const product = useProductTitle(context as ProductContext);

	const savedId = attributes.uniqueId;
	const ownsSavedId = useSelect(
		(select) => {
			if (!savedId || !/^wcb-[a-z0-9-]+$/.test(savedId)) {
				return false;
			}
			const editor = select(blockEditorStore) as ProductTitleBlockEditor;
			return (
				editor
					.getClientIdsWithDescendants()
					.find(
						(id) =>
							editor.getBlockName(id) === metadata.name &&
							editor.getBlockAttributes(id)?.uniqueId === savedId,
					) === clientId
			);
		},
		[clientId, savedId],
	);
	const uniqueId =
		ownsSavedId && savedId ? savedId : converClientIdToUniqueClass(clientId);
	useEffect(() => {
		if (attributes.uniqueId !== uniqueId) {
			setAttributes({ uniqueId });
		}
	}, [attributes.uniqueId, uniqueId, setAttributes]);

	const legacyStyle = getLegacyStyle(attributes);
	const Heading: TitleTag = tagSchema.enum.includes(tagName) ? tagName : "h1";
	const classes = [
		"product_title",
		"entry-title",
		uniqueId,
		textAlign && `wcb-product-title-align-${textAlign}`,
		tabletAlign && `wcb-product-title-tablet-${tabletAlign}`,
		mobileAlign && `wcb-product-title-mobile-${mobileAlign}`,
	]
		.filter(Boolean)
		.join(" ");
	const props = useBlockProps({ className: classes, style: legacyStyle });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductTitlePanelContent
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductTitlePanelStyles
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
			<Heading {...props}>
				<span className="wcb-product-title__text">
					{product.loading ? (
						<Spinner />
					) : (
						product.title || __("Product title", "boostify-blocks")
					)}
				</span>
			</Heading>
		</MyCacheProvider>
	);
}
