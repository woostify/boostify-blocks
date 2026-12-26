import { __, sprintf } from "@wordpress/i18n";
import React, { FC, useState } from "react";
import { WCB_NAV_MENU_PANEL_GENERAL } from "./WcbNavMenuPanelGeneral";
import { NavMenuTreeItem } from "./types";
import { IconChevron, IconClose, IconHamburger } from "./icons";

/**
 * Modifier classes of the block wrapper. Mirrors
 * boostify_blocks_nav_menu_get_modifier_classes() in PHP.
 */
export const getNavMenuModifierClasses = (
	general: WCB_NAV_MENU_PANEL_GENERAL
): string =>
	[
		`wcb-nav-menu--${general.layout === "vertical" ? "vertical" : "horizontal"}`,
		`wcb-nav-menu--open-on-${general.submenuOpenOn === "click" ? "click" : "hover"}`,
		`wcb-nav-menu--overlay-${general.overlay || "tablet"}`,
		general.showSubmenuIcon === false ? "wcb-nav-menu--no-submenu-icon" : "",
	]
		.filter(Boolean)
		.join(" ");

interface ItemsProps {
	items: NavMenuTreeItem[];
	isSubmenu?: boolean;
	openIds: number[];
	onToggle: (id: number) => void;
}

const MenuItems: FC<ItemsProps> = ({ items, isSubmenu, openIds, onToggle }) => (
	<ul className={isSubmenu ? "wcb-nav-menu__submenu" : "wcb-nav-menu__list"}>
		{items.map((item) => {
			const hasChildren = item.children.length > 0;
			const isOpen = openIds.includes(item.id);
			const className = [
				"wcb-nav-menu__item",
				hasChildren ? "has-children" : "",
				isOpen ? "is-submenu-open" : "",
				...item.classes,
			]
				.filter(Boolean)
				.join(" ");

			return (
				<li key={item.id} className={className}>
					<div className="wcb-nav-menu__row">
						<a
							className="wcb-nav-menu__link"
							href={item.url || "#"}
							onClick={(event) => event.preventDefault()}
						>
							{item.title}
						</a>
						{hasChildren && (
							<button
								type="button"
								className="wcb-nav-menu__submenu-toggle"
								aria-expanded={isOpen}
								aria-label={sprintf(
									/* translators: %s: menu item title. */
									__("%s submenu", "boostify-blocks"),
									item.title
								)}
								onClick={() => onToggle(item.id)}
							>
								<IconChevron />
							</button>
						)}
					</div>
					{hasChildren && (
						<MenuItems
							items={item.children}
							isSubmenu
							openIds={openIds}
							onToggle={onToggle}
						/>
					)}
				</li>
			);
		})}
	</ul>
);

interface Props {
	general: WCB_NAV_MENU_PANEL_GENERAL;
	items: NavMenuTreeItem[];
}

/**
 * Editor preview of the menu. Uses the same markup and classes as the
 * server render (render callback) so style.scss styles both.
 */
const MenuPreview: FC<Props> = ({ general, items }) => {
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [openIds, setOpenIds] = useState<number[]>([]);

	const toggleItem = (id: number) =>
		setOpenIds((ids) =>
			ids.includes(id) ? ids.filter((i) => i !== id) : [...ids, id]
		);

	const isVertical = general.layout === "vertical";
	const title = general.title || __("Categories", "boostify-blocks");
	const drawerTitle = general.drawerTitle || __("Menu", "boostify-blocks");

	return (
		<div className={`wcb-nav-menu__inner ${isMenuOpen ? "is-menu-open" : ""}`}>
			<button
				type="button"
				className="wcb-nav-menu__toggle"
				aria-expanded={isMenuOpen}
				onClick={() => setIsMenuOpen(true)}
			>
				<IconHamburger />
				<span className="screen-reader-text">
					{__("Open menu", "boostify-blocks")}
				</span>
			</button>

			<div className="wcb-nav-menu__drawer">
				<div
					className="wcb-nav-menu__backdrop"
					onClick={() => setIsMenuOpen(false)}
				/>
				<div className="wcb-nav-menu__panel">
					<div className="wcb-nav-menu__panel-header">
						<span className="wcb-nav-menu__panel-title">{drawerTitle}</span>
						<button
							type="button"
							className="wcb-nav-menu__close"
							aria-label={__("Close menu", "boostify-blocks")}
							onClick={() => setIsMenuOpen(false)}
						>
							<IconClose />
						</button>
					</div>

					{isVertical && general.showTitle && (
						<div className="wcb-nav-menu__title">
							<IconHamburger />
							<span>{title}</span>
						</div>
					)}

					<MenuItems items={items} openIds={openIds} onToggle={toggleItem} />
				</div>
			</div>
		</div>
	);
};

export default MenuPreview;
