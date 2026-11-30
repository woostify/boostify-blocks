import { __ } from "@wordpress/i18n";

export interface ExtensionItem {
	id: string;
	name: string;
	title: string;
	description: string;
	category: string;
	settingKey: string;
	badge?: string;
	icon: string;
	demoSlug?: string;
	documentationUrl?: string;
}

const docsBaseUrl = (window.boostify_blocks_urls?.docs_url || "https://woostifyblocks.com/docs/").replace(/\/+$/, "");

export const EXTENSIONS_LIST: ExtensionItem[] = [
	{
		id: "display-conditions",
		name: "boostify-blocks/display-conditions",
		title: __( "Display Conditions", "boostify-blocks" ),
		description: __(
			'Enable the "Display Conditions" option in the Advanced tab of blocks to conditionally display blocks based on user state, user role, operating system, browser, or day of the week.',
			"boostify-blocks"
		),
		category: "Extensions",
		settingKey: "enableDisplayConditions",
		badge: "Extension",
		icon: "lni-eye",
		demoSlug: "display-conditions",
		documentationUrl: `${docsBaseUrl}/display-conditions/`,
	},
];
