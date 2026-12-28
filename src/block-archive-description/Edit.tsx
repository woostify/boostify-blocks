import { useBlockProps } from "@wordpress/block-editor";
import type { BlockEditProps } from "@wordpress/blocks";
import AdvancePanelCommon from "../components/AdvancePanelCommon";
import { MY_MOTION_EFFECT_DEMO } from "../components/controls/MyMotionEffectControl/MyMotionEffectControl";
import { RESPONSIVE_CONDITON_DEMO } from "../components/controls/MyResponsiveConditionControl/MyResponsiveConditionControl";
import { Z_INDEX_DEMO } from "../components/controls/MyZIndexControl/MyZIndexControl";
import HOCInspectorControls, {
	type InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import MyCacheProvider from "../components/MyCacheProvider";
import useGetDeviceType from "../hooks/useGetDeviceType";
import useProductBlockId from "../hooks/useProductBlockId";
import useSetBlockPanelInfo from "../hooks/useSetBlockPanelInfo";
import type { ArchiveDescriptionAttributes } from "./attributes";
import metadata from "./block.json";
import GlobalCss from "./GlobalCss";
import Preview from "./Preview";
import WcbArchiveDescriptionPanelGeneral from "./WcbArchiveDescriptionPanelGeneral";
import WcbArchiveDescriptionPanelStyles from "./WcbArchiveDescriptionPanelStyles";

export default function Edit({
	attributes,
	setAttributes,
	context,
	clientId,
}: BlockEditProps<ArchiveDescriptionAttributes>) {
	const { showOnPaged = false } = attributes;
	const uniqueId = useProductBlockId(
		metadata.name,
		clientId,
		attributes.uniqueId,
		setAttributes,
	);
	const { handleTogglePanel, tabAdvancesIsPanelOpen } =
		useSetBlockPanelInfo(uniqueId);
	const device = useGetDeviceType() ?? "Desktop";
	const {
		advance_motionEffect = MY_MOTION_EFFECT_DEMO,
		advance_responsiveCondition = RESPONSIVE_CONDITON_DEMO,
		advance_zIndex = Z_INDEX_DEMO,
	} = attributes;

	const props = useBlockProps({
		className: `wcb-archive-description__wrap ${uniqueId}`,
	});
	const contextPostId =
		typeof context?.postId === "number" ? context.postId : undefined;

	function renderTab({ name }: InspectorControlsTabs[number]) {
		switch (name) {
			case "General":
				return (
					<WcbArchiveDescriptionPanelGeneral
						attributes={attributes}
						setAttributes={setAttributes}
					/>
				);
			case "Styles":
				return (
					<WcbArchiveDescriptionPanelStyles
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
				<Preview postId={contextPostId} showOnPaged={showOnPaged} />
			</div>
		</MyCacheProvider>
	);
}
