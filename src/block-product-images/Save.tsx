import React from "react";
import { useBlockProps } from "@wordpress/block-editor";
import { WcbAttrs } from "./attributes";
import SaveCommon from "../components/SaveCommon";
import "./style.scss";

export interface WcbAttrsForSave extends WcbAttrs {}

/**
 * Dynamic block: only the wrapper (unique class + serialized attributes) is
 * saved. The gallery is rendered on the server for the current product by
 * boostify_blocks_block_product_images_render_callback().
 */
export default function save({ attributes }: { attributes: WcbAttrs }) {
	const {
		uniqueId,
		general_images,
		style_image,
		style_thumbnail,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	} = attributes;

	const newAttrForSave: WcbAttrsForSave = {
		uniqueId,
		general_images,
		style_image,
		style_thumbnail,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	};

	const blockProps = useBlockProps.save({ className: "wcb-product-images__wrap" });

	return (
		<SaveCommon attributes={newAttrForSave} uniqueId={uniqueId} {...blockProps}>
			{null}
		</SaveCommon>
	);
}
