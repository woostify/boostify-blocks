import { __ } from "@wordpress/i18n";
import { useBlockProps } from "@wordpress/block-editor";
import { Placeholder, Spinner } from "@wordpress/components";
import { useSelect } from "@wordpress/data";
import React, { useEffect, FC, useRef, useCallback, useMemo } from "react";
import { WcbAttrs } from "./attributes";
import HOCInspectorControls, {
	InspectorControlsTabs,
} from "../components/HOCInspectorControls";
import { EditProps } from "../block-container/Edit";
import GlobalCss from "./GlobalCss";
import useSetBlockPanelInfo from "../hooks/useSetBlockPanelInfo";
import AdvancePanelCommon from "../components/AdvancePanelCommon";
import MyCacheProvider from "../components/MyCacheProvider";
import converUniqueIdToAnphaKey from "../utils/converUniqueIdToAnphaKey";
import { WcbAttrsForSave } from "./Save";
import WcbNavMenuPanelGeneral, {
	WCB_NAV_MENU_PANEL_GENERAL_DEMO,
} from "./WcbNavMenuPanelGeneral";
import WcbNavMenuPanel_StyleItem from "./WcbNavMenuPanel_StyleItem";
import WcbNavMenuPanel_StyleSubmenu from "./WcbNavMenuPanel_StyleSubmenu";
import WcbNavMenuPanel_StyleOffCanvas from "./WcbNavMenuPanel_StyleOffCanvas";
import WcbNavMenuPanel_StyleDimension from "./WcbNavMenuPanel_StyleDimension";
import MenuPreview, { getNavMenuModifierClasses } from "./MenuPreview";
import { buildMenuTree } from "./menuTree";
import { NavMenuItemRecord, NavMenuOption } from "./types";
import "./editor.scss";

/** Theme location used when no menu is picked (Woostify: "primary"). */
const DEFAULT_LOCATION = "primary";

const Edit: FC<EditProps<WcbAttrs>> = (props) => {
	const { attributes, setAttributes, clientId } = props;
	const ref = useRef<HTMLDivElement>(null);
	const {
		uniqueId,
		general_menu,
		style_item,
		style_submenu,
		style_offCanvas,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	} = attributes;

	const general = { ...WCB_NAV_MENU_PANEL_GENERAL_DEMO, ...general_menu };

	const {
		tabIsOpen,
		tabAdvancesIsPanelOpen,
		tabGeneralIsPanelOpen,
		tabStylesIsPanelOpen,
		handleTogglePanel,
	} = useSetBlockPanelInfo(uniqueId);

	const wrapBlockProps = useBlockProps({ ref });
	const UNIQUE_ID = wrapBlockProps.id;
	useEffect(() => {
		setAttributes({ uniqueId: converUniqueIdToAnphaKey(UNIQUE_ID) });
	}, [UNIQUE_ID]);

	// ---------------- Menu data (classic menus, /wp/v2/menus + /wp/v2/menu-items).
	const { menus, isLoadingMenus, resolvedMenuId } = useSelect(
		(select: any) => {
			const core = select("core");
			const menuQuery = { per_page: -1, context: "view" };
			const menuRecords: NavMenuOption[] | null = core.getEntityRecords(
				"root",
				"menu",
				menuQuery
			);
			let menuId = general.menuId || 0;
			if (!menuId) {
				const locations: { name: string; menu: number }[] | null =
					core.getEntityRecords("root", "menuLocation");
				menuId =
					locations?.find((location) => location.name === DEFAULT_LOCATION)
						?.menu || 0;
			}
			return {
				menus: menuRecords || [],
				isLoadingMenus: !core.hasFinishedResolution("getEntityRecords", [
					"root",
					"menu",
					menuQuery,
				]),
				resolvedMenuId: menuId,
			};
		},
		[general.menuId]
	);

	const { menuItems, isLoadingItems } = useSelect(
		(select: any) => {
			if (!resolvedMenuId) {
				return { menuItems: [], isLoadingItems: false };
			}
			const core = select("core");
			const query = { menus: resolvedMenuId, per_page: -1, context: "view" };
			return {
				menuItems:
					(core.getEntityRecords("root", "menuItem", query) as
						| NavMenuItemRecord[]
						| null) || [],
				isLoadingItems: !core.hasFinishedResolution("getEntityRecords", [
					"root",
					"menuItem",
					query,
				]),
			};
		},
		[resolvedMenuId]
	);

	const tree = useMemo(() => buildMenuTree(menuItems), [menuItems]);

	// ---------------- Inspector panels.
	const renderTabBodyPanels = (tab: InspectorControlsTabs[number]) => {
		switch (tab.name) {
			case "General":
				return (
					<WcbNavMenuPanelGeneral
						panelData={general}
						setAttr__={(data) => setAttributes({ general_menu: data })}
						menus={menus}
						isLoadingMenus={isLoadingMenus}
						onToggle={() => handleTogglePanel("General", "Menu", true)}
						initialOpen={
							tabGeneralIsPanelOpen === "Menu" ||
							tabGeneralIsPanelOpen === "first"
						}
						opened={tabGeneralIsPanelOpen === "Menu" || undefined}
					/>
				);
			case "Styles":
				return (
					<>
						<WcbNavMenuPanel_StyleItem
							panelData={style_item}
							setAttr__={(data) => setAttributes({ style_item: data })}
							onToggle={() => handleTogglePanel("Styles", "_StyleItem", true)}
							initialOpen={
								tabStylesIsPanelOpen === "_StyleItem" ||
								tabStylesIsPanelOpen === "first"
							}
							opened={tabStylesIsPanelOpen === "_StyleItem" || undefined}
						/>
						<WcbNavMenuPanel_StyleSubmenu
							panelData={style_submenu}
							setAttr__={(data) => setAttributes({ style_submenu: data })}
							onToggle={() => handleTogglePanel("Styles", "_StyleSubmenu")}
							initialOpen={tabStylesIsPanelOpen === "_StyleSubmenu"}
							opened={tabStylesIsPanelOpen === "_StyleSubmenu" || undefined}
						/>
						{general.overlay !== "never" && (
							<WcbNavMenuPanel_StyleOffCanvas
								panelData={style_offCanvas}
								setAttr__={(data) => setAttributes({ style_offCanvas: data })}
								onToggle={() => handleTogglePanel("Styles", "_StyleOffCanvas")}
								initialOpen={tabStylesIsPanelOpen === "_StyleOffCanvas"}
								opened={tabStylesIsPanelOpen === "_StyleOffCanvas" || undefined}
							/>
						)}
						<WcbNavMenuPanel_StyleDimension
							panelData={style_dimension}
							setAttr__={(data) => setAttributes({ style_dimension: data })}
							onToggle={() => handleTogglePanel("Styles", "_StyleDimension")}
							initialOpen={tabStylesIsPanelOpen === "_StyleDimension"}
							opened={tabStylesIsPanelOpen === "_StyleDimension" || undefined}
						/>
					</>
				);
			case "Advances":
				return (
					<AdvancePanelCommon
						advance_motionEffect={advance_motionEffect}
						advance_responsiveCondition={advance_responsiveCondition}
						advance_zIndex={advance_zIndex}
						handleTogglePanel={handleTogglePanel}
						setAttributes={setAttributes}
						tabAdvancesIsPanelOpen={tabAdvancesIsPanelOpen}
					/>
				);
			default:
				return <div></div>;
		}
	};

	const getAttrsForSave = useCallback(
		(): WcbAttrsForSave => ({
			uniqueId,
			general_menu,
			style_item,
			style_submenu,
			style_offCanvas,
			style_dimension,
			advance_responsiveCondition,
			advance_zIndex,
			advance_motionEffect,
		}),
		[
			uniqueId,
			general_menu,
			style_item,
			style_submenu,
			style_offCanvas,
			style_dimension,
			advance_responsiveCondition,
			advance_zIndex,
			advance_motionEffect,
		]
	);

	const renderContent = () => {
		if (isLoadingMenus || isLoadingItems) {
			return (
				<Placeholder label={__("Nav Menu", "boostify-blocks")}>
					<Spinner />
				</Placeholder>
			);
		}
		if (!tree.length) {
			return (
				<Placeholder
					icon="menu"
					label={__("Nav Menu", "boostify-blocks")}
					instructions={
						resolvedMenuId
							? __("This menu has no items yet.", "boostify-blocks")
							: __(
									"Choose a menu in the block settings, or assign one to the Primary location in Appearance → Menus.",
									"boostify-blocks"
							  )
					}
				/>
			);
		}
		return <MenuPreview general={general} items={tree} />;
	};

	return (
		<MyCacheProvider uniqueKey={clientId}>
			<div
				{...wrapBlockProps}
				className={`${wrapBlockProps?.className} wcb-nav-menu__wrap ${getNavMenuModifierClasses(
					general
				)} ${uniqueId}`}
				data-uniqueid={uniqueId}
			>
				<HOCInspectorControls
					uniqueId={uniqueId}
					tabDefaultActive={tabIsOpen}
					renderTabPanels={renderTabBodyPanels}
				/>
				<GlobalCss {...getAttrsForSave()} />
				{renderContent()}
			</div>
		</MyCacheProvider>
	);
};

export default Edit;
