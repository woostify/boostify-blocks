import { __ } from "@wordpress/i18n";
import type { LabelType } from "./types";

/** The label types, the toggle that shows each, and the class in the markup. */
export const LABELS = [
	{
		type: "sale",
		toggle: "showSale",
		className: "is-sale",
		title: __("Sale", "boostify-blocks"),
	},
	{
		type: "outOfStock",
		toggle: "showOutOfStock",
		className: "is-out-of-stock",
		title: __("Out of stock", "boostify-blocks"),
	},
	{
		type: "new",
		toggle: "showNew",
		className: "is-new",
		title: __("New", "boostify-blocks"),
	},
	{
		type: "featured",
		toggle: "showFeatured",
		className: "is-featured",
		title: __("Featured", "boostify-blocks"),
	},
	{
		type: "custom",
		toggle: "showCustom",
		className: "is-custom",
		title: __("Custom", "boostify-blocks"),
	},
] as const satisfies readonly {
	type: LabelType;
	toggle: string;
	className: string;
	title: string;
}[];
