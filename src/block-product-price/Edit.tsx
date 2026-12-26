import { useState } from "@wordpress/element";
import AdvancePanelCommon from "../components/AdvancePanelCommon";
import { MY_MOTION_EFFECT_DEMO } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import useSetBlockPanelInfo from "../hooks/useSetBlockPanelInfo";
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
	const [previewSale, setPreviewSale] = useState(false);
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const { handleTogglePanel, tabAdvancesIsPanelOpen } = useSetBlockPanelInfo(uniqueId);
	const device = useGetDeviceType() ?? "Desktop";
	const {
		advance_motionEffect = MY_MOTION_EFFECT_DEMO,
		advance_responsiveCondition = RESPONSIVE_CONDITON_DEMO,
		advance_zIndex = Z_INDEX_DEMO,
	} = attributes;
	const alignment = attributes.alignment;
	const classes = ["wcb-product-price__wrap", uniqueId];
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
						previewSale={previewSale}
						onPreviewSale={setPreviewSale}
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Advances":
				return (
					<AdvancePanelCommon
						key={device}
						advance_motionEffect={advance_motionEffect}
						advance_responsiveCondition={advance_responsiveCondition}
						advance_zIndex={advance_zIndex}
						handleTogglePanel={handleTogglePanel}
						tabAdvancesIsPanelOpen={tabAdvancesIsPanelOpen}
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
			<GlobalCss {...attributes} uniqueId={uniqueId} isEditor />
			<div {...props} data-uniqueid={uniqueId}>
				<Preview previewSale={previewSale} context={context as ProductContext} />
			</div>
		</MyCacheProvider>
	);
}
