import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import type { MouseEvent } from "react";
import HOCInspectorControls from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useProductBlockId from "../hooks/useProductBlockId";
import type { ProductContext } from "../hooks/useProductEditorContext";
import type { ProductCategoriesAttributes } from "./attributes";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import Preview from "./Preview";
import WcbProductCategoriesPanelGeneral from "./WcbProductCategoriesPanelGeneral";
import WcbProductCategoriesPanelStyles from "./WcbProductCategoriesPanelStyles";

export default function Edit({
	attributes,
	setAttributes,
	clientId,
	context,
}: BlockEditProps<ProductCategoriesAttributes>) {
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);

	function preventPreviewNavigation(event: MouseEvent<HTMLDivElement>) {
		if ((event.target as Element).closest?.("a")) {
			event.preventDefault();
		}
	}

	const props = useBlockProps({
		className: uniqueId,
		onClick: preventPreviewNavigation,
		onAuxClick: preventPreviewNavigation,
	});
	const panelProps = { attributes, setAttributes };

	return (
		<MyCacheProvider uniqueKey={clientId}>
			<HOCInspectorControls
				uniqueId={uniqueId}
				renderTabPanels={({ name }) => {
					switch (name) {
						case "General":
							return <WcbProductCategoriesPanelGeneral {...panelProps} />;
						case "Styles":
							return <WcbProductCategoriesPanelStyles {...panelProps} />;
						default:
							return <></>;
					}
				}}
			/>
			<GlobalCss uniqueId={uniqueId} attributes={attributes} />
			<div {...props}>
				<Preview context={context as ProductContext} attributes={attributes} />
			</div>
		</MyCacheProvider>
	);
}
