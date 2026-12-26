import { Global, CSSObject } from "@emotion/react";
import React, { FC } from "react";
import { getAdvanveDivWrapStyles } from "../block-container/getAdvanveStyles";
import getBorderStyles from "../utils/getBorderStyles";
import getPaddingMarginStyles from "../utils/getPaddingMarginStyles";
import getStyleObjectFromResponsiveAttr from "../utils/getStyleObjectFromResponsiveAttr";
import getTypographyStyles from "../utils/getTypographyStyles";
import { WcbAttrsForSave } from "./Save";

interface Props extends WcbAttrsForSave {}

const JUSTIFY: Record<string, string> = {
	left: "flex-start",
	center: "center",
	right: "flex-end",
	justify: "space-between",
};

/**
 * Per-block styles. Colors and sizes are set as CSS custom properties on the
 * wrapper and consumed by style.scss. Mirrors
 * includes/blocks/block-nav-menu/frontend.css.php.
 */
const GlobalCss: FC<Props> = (attrs) => {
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
	} = attrs;

	if (!uniqueId) return null;

	const WRAP = `.${uniqueId}[data-uniqueid=${uniqueId}]`;
	const LINK = `${WRAP} .wcb-nav-menu__list > .wcb-nav-menu__item > .wcb-nav-menu__row > .wcb-nav-menu__link`;
	const SUB_LINK = `${WRAP} .wcb-nav-menu__submenu .wcb-nav-menu__link`;
	const SUBMENU = `${WRAP} .wcb-nav-menu__submenu`;

	const vars: CSSObject = {
		"--wcb-nav-color": style_item?.color || undefined,
		"--wcb-nav-color-hover": style_item?.colorHover || undefined,
		"--wcb-nav-color-active": style_item?.colorActive || undefined,
		"--wcb-nav-color-highlight": style_item?.colorHighlight || undefined,
		"--wcb-nav-sub-color": style_submenu?.color || undefined,
		"--wcb-nav-sub-color-hover": style_submenu?.colorHover || undefined,
		"--wcb-nav-sub-bg": style_submenu?.backgroundColor || undefined,
		"--wcb-nav-sub-bg-hover": style_submenu?.backgroundColorHover || undefined,
		"--wcb-nav-toggle-color": style_offCanvas?.toggleColor || undefined,
		"--wcb-nav-toggle-size": style_offCanvas?.toggleSize || undefined,
		"--wcb-nav-drawer-width": style_offCanvas?.width || undefined,
		"--wcb-nav-drawer-bg": style_offCanvas?.backgroundColor || undefined,
		"--wcb-nav-drawer-color": style_offCanvas?.textColor || undefined,
		"--wcb-nav-overlay": style_offCanvas?.overlayColor || undefined,
	} as CSSObject;

	const rawAlignment = general_menu?.itemAlignment as unknown;
	// Older saves may hold a plain string; treat it as the Desktop value.
	const alignment =
		typeof rawAlignment === "string"
			? { Desktop: rawAlignment }
			: (rawAlignment as Record<string, string> | undefined);
	const justify = alignment
		? Object.fromEntries(
				Object.entries(alignment).map(([device, value]) => [
					device,
					value ? JUSTIFY[value as string] : value,
				])
		  )
		: undefined;

	return (
		<>
			<Global styles={{ [WRAP]: vars }} />
			<Global
				styles={[
					getStyleObjectFromResponsiveAttr({
						className: WRAP,
						value: style_item?.gap,
						prefix: "--wcb-nav-gap" as any,
					}),
					getStyleObjectFromResponsiveAttr({
						className: WRAP,
						value: style_submenu?.width,
						prefix: "--wcb-nav-sub-width" as any,
					}),
					getStyleObjectFromResponsiveAttr({
						className: WRAP,
						value: justify as any,
						prefix: "--wcb-nav-justify" as any,
					}),
				]}
			/>
			<Global
				styles={[
					style_item?.typography
						? getTypographyStyles({ className: LINK, typography: style_item.typography })
						: {},
					getPaddingMarginStyles({ className: LINK, padding: style_item?.padding }),
					style_submenu?.typography
						? getTypographyStyles({
								className: SUB_LINK,
								typography: style_submenu.typography,
						  })
						: {},
					style_submenu?.border
						? getBorderStyles({
								className: SUBMENU,
								border: style_submenu.border,
								isWithRadius: true,
						  })
						: {},
				]}
			/>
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
