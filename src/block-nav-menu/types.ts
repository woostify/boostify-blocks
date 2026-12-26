/** A classic menu (nav_menu term) as returned by /wp/v2/menus. */
export interface NavMenuOption {
	id: number;
	name: string;
}

/** A menu item as returned by /wp/v2/menu-items. */
export interface NavMenuItemRecord {
	id: number;
	title: { rendered: string } | string;
	url: string;
	parent: number;
	menu_order: number;
	classes?: string[];
	target?: string;
}

/** A menu item placed in the tree used by the editor preview. */
export interface NavMenuTreeItem {
	id: number;
	title: string;
	url: string;
	classes: string[];
	children: NavMenuTreeItem[];
}
