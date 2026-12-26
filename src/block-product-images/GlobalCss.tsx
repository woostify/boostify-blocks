import { Global, CSSObject } from "@emotion/react";
import React, { FC } from "react";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import { WcbAttrsForSave } from "./Save";

interface Props extends WcbAttrsForSave {}

/**
 * Per-block styles. Sizes and colors are CSS custom properties on the wrapper,
 * consumed by style.scss. Mirrors
 * includes/blocks/block-product-images/frontend.css.php.
 */
const GlobalCss: FC<Props> = (attrs) => {
	const {
		uniqueId,
		style_image,
		style_thumbnail,
		style_dimension,
		advance_responsiveCondition,
		advance_zIndex,
		advance_motionEffect,
	} = attrs;

	if (!uniqueId) return null;

	const WRAP = `.${uniqueId}[data-uniqueid=${uniqueId}]`;

	const vars: CSSObject = {
		"--wcb-pi-radius": style_image?.borderRadius || undefined,
		"--wcb-pi-thumb-width": style_thumbnail?.width || undefined,
		"--wcb-pi-thumb-radius": style_thumbnail?.borderRadius || undefined,
		"--wcb-pi-thumb-active-color": style_thumbnail?.activeBorderColor || undefined,
	} as CSSObject;

	return (
		<>
			<Global styles={{ [WRAP]: vars }} />
			<Global
				styles={getPaddingMarginStyles({
					className: WRAP,
					padding: style_dimension?.dimension?.padding,
					margin: style_dimension?.dimension?.margin,
				})}
			/>
			<Global
				styles={getAdvanveDivWrapStyles({
					advance_motionEffect,
					advance_responsiveCondition,
					advance_zIndex,
					className: WRAP,
					defaultDisplay: "block",
				})}
			/>
		</>
	);
};

export default React.memo(GlobalCss);
