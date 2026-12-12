import { NavMenuItemRecord, NavMenuTreeItem } from "./types";

const getTitle = (title: NavMenuItemRecord["title"]): string => {
	const raw = typeof title === "string" ? title : title?.rendered || "";
	// Titles come back as rendered HTML; the preview only needs the text.
	const doc = new DOMParser().parseFromString(raw, "text/html");
	return doc.body.textContent || "";
};

/**
 * Builds the nested menu tree (mirrors boostify_blocks_nav_menu_build_tree()
 * in includes/wcb-render-callback-for-block-nav-menu.php).
 *
 * Items whose parent is missing from the list are placed at the top level so
 * nothing silently disappears.
 */
export function buildMenuTree(items: NavMenuItemRecord[] = []): NavMenuTreeItem[] {
	const sorted = [...items].sort((a, b) => a.menu_order - b.menu_order);
	const ids = new Set(sorted.map((item) => item.id));
	const byParent = new Map<number, NavMenuItemRecord[]>();

	sorted.forEach((item) => {
		const parent = item.parent && ids.has(item.parent) ? item.parent : 0;
		if (!byParent.has(parent)) {
			byParent.set(parent, []);
		}
		byParent.get(parent)!.push(item);
	});

	const visited = new Set<number>();
	const build = (parentId: number): NavMenuTreeItem[] =>
		(byParent.get(parentId) || [])
			.filter((item) => !visited.has(item.id))
			.map((item) => {
				visited.add(item.id);
				return {
					id: item.id,
					title: getTitle(item.title),
					url: item.url,
					classes: (item.classes || []).filter(Boolean),
					children: build(item.id),
				};
			});

	return build(0);
}
