import React from "react";
import { useBlockProps } from "@wordpress/block-editor";
import { WcbAttrs } from "./attributes";
import SaveCommon from "../components/SaveCommon";
import "./style.scss";

export interface WcbAttrsForSave extends WcbAttrs {}

/**
 * Dynamic block: only the wrapper (unique class + serialized attributes) is
 * saved. The menu itself is rendered on the server by
 * boostify_blocks_block_nav_menu_render_callback(), so menu changes made in
 * Appearance → Menus show up without re-saving the post.
 */
export default function save({ attributes }: { attributes: WcbAttrs }) {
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

	const newAttrForSave: WcbAttrsForSave = {
		uniqueId,
		general_menu,
		style_item,
		style_submenu,
		style_offCanvas,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	};

	const blockProps = useBlockProps.save({ className: "wcb-nav-menu__wrap" });

	return (
		<SaveCommon attributes={newAttrForSave} uniqueId={uniqueId} {...blockProps}>
			{null}
		</SaveCommon>
	);
}
