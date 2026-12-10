import { Global } from "@emotion/react";
import type { DimensionSettings } from "../components/controls/MyDimensionsControl/types";
import type { HasResponsive } from "../components/controls/MyBackgroundControl/types";
import getBackgroundColorGradientStyles from "../utils/getBackgroundColorGradientStyles";
import getColorAndGradientStyles from "../utils/getColorAndGradientStyles";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getTypographyStyles from "../utils/getTypographyStyles";
import type { ProductTitleAttributes } from "./types";

interface Props {
	uniqueId: string;
	attributes: ProductTitleAttributes;
}

export default function GlobalCss({ uniqueId, attributes }: Props) {
	const {
		styles_heading: heading,
		styles_background: bg,
		styles_dimensions: sizes,
	} = attributes;
	const selector = `.wp-block-boostify-blocks-product-title.${uniqueId}`;
	const text = `${selector} > .wcb-product-title__text`;
	const shadow = heading?.textShadow;
	function deviceMargin(
		device: keyof HasResponsive<DimensionSettings>,
	): DimensionSettings {
		const saved = sizes?.dimension?.margin?.[device];
		return {
			top: saved?.top || "",
			right: saved?.right || "",
			bottom: saved?.bottom || heading?.marginBottom?.[device] || "",
			left: saved?.left || "",
		};
	}
	const margin = {
		Desktop: deviceMargin("Desktop"),
		Tablet: deviceMargin("Tablet"),
		Mobile: deviceMargin("Mobile"),
	};

	return (
		<Global
			styles={[
				heading?.typography &&
					getTypographyStyles({
						typography: heading.typography,
						className: selector,
					}),
				heading?.textColor &&
					getColorAndGradientStyles({
						textColor: heading.textColor,
						className: text,
					}),
				shadow?.color && {
					[text]: {
						textShadow: `${shadow.horizontal || 0}px ${
							shadow.vertical || 0
						}px ${shadow.blur || 0}px ${shadow.color}`,
					},
				},
				bg?.background &&
					getBackgroundColorGradientStyles({
						background: bg.background,
						className: selector,
					}),
				getPaddingMarginStyles({
					margin,
					padding: sizes?.dimension?.padding,
					className: selector,
				}),
			]}
		/>
	);
}
