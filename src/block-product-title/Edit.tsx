import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import { Spinner } from "@wordpress/components";
import { __ } from "@wordpress/i18n";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useProductBlockId from "../hooks/useProductBlockId";
import { getLegacyStyle } from "./styles";
import WcbProductTitlePanelContent from "./WcbProductTitlePanelContent";
import WcbProductTitlePanelStyles from "./WcbProductTitlePanelStyles";
import GlobalCss from "./GlobalCss";
import useProductEditorContext, {
	type ProductContext,
} from "../hooks/useProductEditorContext";
import type { ProductTitleAttributes, TitleTag } from "./types";
import metadata from "./block.json";

const { tagName: tagSchema } = metadata.attributes;
export default function Edit({
	attributes,
	setAttributes,
	context,
	clientId,
}: BlockEditProps<ProductTitleAttributes>) {
	const { tagName, textAlign, tabletAlign, mobileAlign } = attributes;
	const product = useProductEditorContext(context as ProductContext);

	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);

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
