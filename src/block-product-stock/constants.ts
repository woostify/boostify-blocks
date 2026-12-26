import { __ } from "@wordpress/i18n";
import type { StockStatus } from "./types";

const quantityHelp = __(
	"Use {stock} for the quantity. The WooCommerce text is used when the quantity is unknown.",
	"boostify-blocks",
);

/** The stock statuses, their attributes, and the class in the markup. */
export const STATUSES = [
	{
		status: "inStock",
		toggle: "showInStock",
		text: "inStockText",
		className: "is-in-stock",
		title: __("In stock", "boostify-blocks"),
		toggleHelp: undefined,
		textHelp: quantityHelp,
	},
	{
		status: "lowStock",
		toggle: "showLowStock",
		text: "lowStockText",
		className: "is-low-stock",
		title: __("Low stock", "boostify-blocks"),
		toggleHelp: __(
			"Applies from the low stock threshold set in WooCommerce. When off, these products count as in stock.",
			"boostify-blocks",
		),
		textHelp: quantityHelp,
	},
	{
		status: "backorder",
		toggle: "showBackorder",
		text: "backorderText",
		className: "is-on-backorder",
		title: __("On backorder", "boostify-blocks"),
		toggleHelp: undefined,
		textHelp: undefined,
	},
	{
		status: "outOfStock",
		toggle: "showOutOfStock",
		text: "outOfStockText",
		className: "is-out-of-stock",
		title: __("Out of stock", "boostify-blocks"),
		toggleHelp: undefined,
		textHelp: undefined,
	},
] as const satisfies readonly {
	status: StockStatus;
	toggle: string;
	text: string;
	className: string;
	title: string;
	toggleHelp: string | undefined;
	textHelp: string | undefined;
}[];
