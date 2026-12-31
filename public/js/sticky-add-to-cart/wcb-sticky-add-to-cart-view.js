/**
 * Sticky Add to Cart (boostify-blocks/product-sticky-add-to-cart).
 *
 * Shows the bar once the product's add to cart form is scrolled past, or after
 * a scroll distance. The bar's button hands the click to the product form, so
 * ajax add to cart, product add-ons and validation keep working; the bar's own
 * form only posts when the page has no product form. For variable and grouped
 * products the button scrolls to the form, where the visitor chooses.
 *
 * Markup: includes/wcb-render-callback-for-product-sticky-add-to-cart.php.
 */
(function () {
	"use strict";

	var VISIBLE_CLASS = "is-visible";
	var BODY_CLASS = "wcb-sticky-atc-has-bottom-bar";

	function prefersReducedMotion() {
		return (
			!!window.matchMedia &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		);
	}

	/** The product's own add to cart form on the page, outside the bar. */
	function findProductForm(bar, productId) {
		if (!productId) {
			return null;
		}
		// Simple and grouped forms post add-to-cart; variable forms carry product_id.
		var fields = document.querySelectorAll(
			'form.cart [name="add-to-cart"][value="' +
				productId +
				'"], form.cart [name="product_id"][value="' +
				productId +
				'"]',
		);
		for (var i = 0; i < fields.length; i++) {
			var form = fields[i].closest("form");
			if (form && !bar.contains(form)) {
				return form;
			}
		}
		return null;
	}

	function setInputValue(input, value) {
		if (!input || input.value === value) {
			return;
		}
		input.value = value;
		// Theme and plugin scripts (jQuery included) listen to these.
		input.dispatchEvent(new Event("input", { bubbles: true }));
		input.dispatchEvent(new Event("change", { bubbles: true }));
	}

	function init(bar) {
		var productId = parseInt(bar.getAttribute("data-product-id"), 10) || 0;
		var trigger = bar.getAttribute("data-trigger");
		var offset = parseInt(bar.getAttribute("data-offset"), 10) || 0;
		var isBottom = bar.classList.contains("wcb-sticky-atc--bottom");
		var productForm = findProductForm(bar, productId);
		var visible = false;

		// A transformed or overflow-clipped ancestor would trap a fixed element.
		document.body.appendChild(bar);

		function updatePagePadding() {
			var shown =
				isBottom && visible && window.getComputedStyle(bar).display !== "none";
			document.body.classList.toggle(BODY_CLASS, shown);
			if (shown) {
				document.body.style.setProperty(
					"--wcb-sticky-atc-height",
					bar.offsetHeight + "px",
				);
			}
		}

		function setVisible(next) {
			if (next === visible) {
				return;
			}
			visible = next;
			bar.classList.toggle(VISIBLE_CLASS, visible);
			if (visible) {
				bar.removeAttribute("inert");
				bar.removeAttribute("aria-hidden");
			} else {
				bar.setAttribute("inert", "");
				bar.setAttribute("aria-hidden", "true");
			}
			updatePagePadding();
		}

		if (trigger !== "scroll" && productForm && "IntersectionObserver" in window) {
			// Visible once the whole form is above the screen.
			new IntersectionObserver(function (entries) {
				var entry = entries[entries.length - 1];
				setVisible(!entry.isIntersecting && entry.boundingClientRect.bottom <= 0);
			}).observe(productForm);
		} else {
			var ticking = false;
			var onScroll = function () {
				if (ticking) {
					return;
				}
				ticking = true;
				window.requestAnimationFrame(function () {
					ticking = false;
					setVisible(window.scrollY > offset);
				});
			};
			window.addEventListener("scroll", onScroll, { passive: true });
			onScroll();
		}

		// The bar's height changes with the screen width, and it hides per device.
		window.addEventListener("resize", updatePagePadding, { passive: true });
		if ("ResizeObserver" in window) {
			new ResizeObserver(updatePagePadding).observe(bar);
		}

		var barForm = bar.querySelector(".wcb-sticky-atc__form");
		if (barForm && productForm) {
			var barQty = barForm.querySelector('[name="quantity"]');
			var formQty = productForm.querySelector('[name="quantity"]');

			// Keep both quantities the same.
			var syncFromForm = function (event) {
				if (barQty && event.target === formQty) {
					setInputValue(barQty, formQty.value);
				}
			};
			productForm.addEventListener("input", syncFromForm);
			productForm.addEventListener("change", syncFromForm);

			barForm.addEventListener("submit", function (event) {
				var button = productForm.querySelector(
					'[type="submit"][name="add-to-cart"], .single_add_to_cart_button',
				);
				if (!button) {
					return; // Post the bar's own form.
				}
				event.preventDefault();
				if (barQty && formQty) {
					setInputValue(formQty, barQty.value);
				}
				// A click runs the form's validation and every submit handler.
				button.click();
			});
		}

		var optionsButton = bar.querySelector("[data-wcb-sticky-atc-options]");
		if (optionsButton && productForm) {
			optionsButton.addEventListener("click", function (event) {
				event.preventDefault();
				productForm.scrollIntoView({
					behavior: prefersReducedMotion() ? "auto" : "smooth",
					block: "center",
				});
				// Swatches hide the select they replace, and a hidden field takes no focus.
				var fields = productForm.querySelectorAll(
					'select:not([disabled]), input:not([type="hidden"]):not([disabled])',
				);
				var target = null;
				for (var i = 0; i < fields.length && !target; i++) {
					if (fields[i].offsetWidth > 0) {
						target = fields[i];
					}
				}
				if (!target) {
					target = productForm;
					target.setAttribute("tabindex", "-1");
				}
				target.focus({ preventScroll: true });
			});
		}
	}

	function initAll() {
		var bars = document.querySelectorAll(
			".wp-block-boostify-blocks-product-sticky-add-to-cart[data-product-id]",
		);
		for (var i = 0; i < bars.length; i++) {
			init(bars[i]);
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initAll);
	} else {
		initAll();
	}
})();
