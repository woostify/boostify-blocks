import AdvancePanelCommon from "../components/AdvancePanelCommon";
import { MY_MOTION_EFFECT_DEMO } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import useGetDeviceType from "../hooks/useGetDeviceType";
import useSetBlockPanelInfo from "../hooks/useSetBlockPanelInfo";
import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import type { KeyboardEvent, MouseEvent } from "react";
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
	const { handleTogglePanel, tabAdvancesIsPanelOpen } = useSetBlockPanelInfo(uniqueId);
	const device = useGetDeviceType() ?? "Desktop";
	const {
		advance_motionEffect = MY_MOTION_EFFECT_DEMO,
		advance_responsiveCondition = RESPONSIVE_CONDITON_DEMO,
		advance_zIndex = Z_INDEX_DEMO,
	} = attributes;

	function preventPreviewNavigation(event: MouseEvent<HTMLDivElement>) {
		if ((event.target as Element).closest?.("a")) {
			event.preventDefault();
		}
	}

	function preventPreviewKeyNavigation(event: KeyboardEvent<HTMLDivElement>) {
		if (event.key === "Enter" && (event.target as Element).closest?.("a")) {
			event.preventDefault();
		}
	}

	const props = useBlockProps({
		className: `wcb-product-categories__wrap ${uniqueId}`,
		onClick: preventPreviewNavigation,
		onAuxClick: preventPreviewNavigation,
		onKeyDown: preventPreviewKeyNavigation,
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
				}}
			/>
			<GlobalCss {...attributes} uniqueId={uniqueId} isEditor />
			<div {...props} data-uniqueid={uniqueId}>
				<Preview context={context as ProductContext} attributes={attributes} />
			</div>
		</MyCacheProvider>
	);
}
