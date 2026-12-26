/**
 * Product Tabs (boostify-blocks/product-tabs).
 *
 * The markup holds both tab titles and accordion titles; the CSS of the layout
 * shows one of them (the accordion can be for mobile only), so the mode is read
 * from the page. Tabs follow the ARIA tabs pattern: arrow keys, Home and End
 * move between the titles. One panel is open at a time; the accordion can also
 * close it.
 *
 * Links to an element inside a closed panel (#reviews, #tab-reviews,
 * #comment-12...) open its panel first.
 *
 * Markup: includes/wcb-render-callback-for-product-tabs.php.
 */
(function () {
	"use strict";

	var ROOT_SELECTOR = ".wp-block-boostify-blocks-product-tabs.wcb-product-tabs";
	var instances = [];

	function toArray(list) {
		return Array.prototype.slice.call(list);
	}

	function init(root) {
		var nav = root.querySelector(".wcb-product-tabs__nav");
		var tabs = toArray(root.querySelectorAll(".wcb-product-tabs__tab"));
		var items = toArray(root.querySelectorAll(".wcb-product-tabs__item"));
		var firstOpen = root.getAttribute("data-accordion-first-open") !== "0";
		var isVertical = nav && nav.getAttribute("aria-orientation") === "vertical";
		var accordionMode = null;

		if (!items.length) {
			return;
		}

		function parts(item) {
			return {
				button: item.querySelector(".wcb-product-tabs__accordion-title"),
				panel: item.querySelector(".wcb-product-tabs__panel"),
			};
		}

		function isAccordion() {
			return !nav || window.getComputedStyle(nav).display === "none";
		}

		function openKey() {
			for (var i = 0; i < items.length; i++) {
				if (items[i].classList.contains("is-active")) {
					return items[i].getAttribute("data-tab");
				}
			}
			return null;
		}

		/** Open the panel of a key, or close every panel with null. */
		function open(key) {
			var selected = key === null ? tabs[0] : null;
			tabs.forEach(function (tab) {
				var active = tab.getAttribute("data-tab") === key;
				if (active) {
					selected = tab;
				}
				tab.classList.toggle("is-active", active);
				tab.setAttribute("aria-selected", active ? "true" : "false");
			});
			// One title stays reachable with Tab: the rest with the arrow keys.
			tabs.forEach(function (tab) {
				tab.setAttribute("tabindex", tab === selected ? "0" : "-1");
			});
			items.forEach(function (item) {
				var active = item.getAttribute("data-tab") === key;
				var p = parts(item);
				item.classList.toggle("is-active", active);
				if (p.button) {
					p.button.setAttribute("aria-expanded", active ? "true" : "false");
				}
				if (p.panel) {
					p.panel.hidden = !active;
				}
			});
		}

		function applyMode() {
			var accordion = isAccordion();
			if (accordion === accordionMode) {
				return;
			}
			var isFirstRun = accordionMode === null;
			accordionMode = accordion;

			// The panels are labelled by the titles that are shown.
			items.forEach(function (item) {
				var p = parts(item);
				if (!p.panel) {
					return;
				}
				var key = item.getAttribute("data-tab");
				p.panel.setAttribute("role", accordion ? "region" : "tabpanel");
				p.panel.setAttribute(
					"aria-labelledby",
					accordion && p.button ? p.button.id : "tab-title-" + key,
				);
			});

			if (!accordion && openKey() === null) {
				// Tabs always show a panel.
				open(items[0].getAttribute("data-tab"));
			} else if (accordion && isFirstRun && !firstOpen) {
				open(null);
			}
		}

		tabs.forEach(function (tab) {
			tab.addEventListener("click", function () {
				open(tab.getAttribute("data-tab"));
			});
		});

		if (nav) {
			nav.addEventListener("keydown", function (event) {
				var index = tabs.indexOf(event.target);
				if (index < 0) {
					return;
				}
				var previous = isVertical ? "ArrowUp" : "ArrowLeft";
				var next = isVertical ? "ArrowDown" : "ArrowRight";
				var rtl = !isVertical && window.getComputedStyle(nav).direction === "rtl";
				var target = null;
				if (event.key === (rtl ? next : previous)) {
					target = tabs[(index - 1 + tabs.length) % tabs.length];
				} else if (event.key === (rtl ? previous : next)) {
					target = tabs[(index + 1) % tabs.length];
				} else if (event.key === "Home") {
					target = tabs[0];
				} else if (event.key === "End") {
					target = tabs[tabs.length - 1];
				}
				if (target) {
					event.preventDefault();
					open(target.getAttribute("data-tab"));
					target.focus();
				}
			});
		}

		items.forEach(function (item) {
			var button = parts(item).button;
			if (!button) {
				return;
			}
			button.addEventListener("click", function () {
				var expanded = button.getAttribute("aria-expanded") === "true";
				open(expanded ? null : item.getAttribute("data-tab"));
			});
		});

		applyMode();
		var pending = false;
		window.addEventListener(
			"resize",
			function () {
				if (pending) {
					return;
				}
				pending = true;
				window.requestAnimationFrame(function () {
					pending = false;
					applyMode();
				});
			},
			{ passive: true },
		);

		instances.push({
			root: root,
			/** Open the panel holding an element. True when it was closed. */
			reveal: function (element) {
				var item = element.closest(".wcb-product-tabs__item");
				if (!item || !root.contains(item) || item.classList.contains("is-active")) {
					return false;
				}
				open(item.getAttribute("data-tab"));
				return true;
			},
		});
	}

	function elementForHash(hash) {
		if (!hash || hash.length < 2) {
			return null;
		}
		try {
			return document.getElementById(decodeURIComponent(hash.slice(1)));
		} catch (error) {
			return null; // Malformed hash.
		}
	}

	function reveal(element) {
		for (var i = 0; i < instances.length; i++) {
			if (instances[i].reveal(element)) {
				return true;
			}
		}
		return false;
	}

	/** Open the panel the address points into, and scroll to the element. */
	function revealHash() {
		var element = elementForHash(window.location.hash);
		if (element && reveal(element)) {
			element.scrollIntoView({ block: "start" });
		}
	}

	function initAll() {
		toArray(document.querySelectorAll(ROOT_SELECTOR)).forEach(init);
		if (!instances.length) {
			return;
		}

		revealHash();
		window.addEventListener("hashchange", revealHash);

		// Same page links, such as the rating's "customer reviews" link: open the
		// panel before the browser scrolls to the target.
		document.addEventListener("click", function (event) {
			var link = event.target.closest && event.target.closest("a[href*='#']");
			if (
				!link ||
				link.origin !== window.location.origin ||
				link.pathname !== window.location.pathname
			) {
				return;
			}
			var element = elementForHash(link.hash);
			if (element) {
				reveal(element);
			}
		});
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initAll);
	} else {
		initAll();
	}
})();
