import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useProductBlockId from "../hooks/useProductBlockId";
import Preview from "./Preview";
import type { ProductContext } from "../hooks/useProductEditorContext";
import WcbProductPricePanelGeneral from "./WcbProductPricePanelGeneral";
import WcbProductPricePanelStyles from "./WcbProductPricePanelStyles";
import GlobalCss from "./GlobalCss";
import metadata from "./block.json";
import type { ProductPriceAttributes } from "./attributes";

export default function Edit({
	attributes,
	setAttributes,
	clientId,
	context,
}: BlockEditProps<ProductPriceAttributes>) {
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const alignment = attributes.alignment;
	const classes = [uniqueId];
	for (const device of ["Desktop", "Tablet", "Mobile"] as const) {
		if (alignment?.[device]) {
			classes.push(
				`wcb-product-price-${device.toLowerCase()}-${alignment[device]}`,
			);
		}
	}
	const props = useBlockProps({ className: classes.join(" ") });

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbProductPricePanelGeneral
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbProductPricePanelStyles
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
			<div {...props}>
				<Preview context={context as ProductContext} />
			</div>
		</MyCacheProvider>
	);
}
