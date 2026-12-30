import React, { Suspense } from "react";
import ReactDOM from "react-dom";
import { initCarouselForWcbProducts } from "../block-products/FrontendStyles";
import { initAdvanceMotionEffect } from "../block-container/getAdvanveStyles";

/**
 * Helper: creates an init function for advance motion effect (animation)
 * that runs independently of emotion CSS rendering, so it works even when
 * file generation is enabled and inline CSS is skipped.
 */
const createMotionEffectInit = () => (el: Element, props: any) => {
	const { uniqueId } = props;
	if (uniqueId) {
		initAdvanceMotionEffect({
			advance_motionEffect: props.advance_motionEffect,
			className: `.${uniqueId}[data-uniqueid=${uniqueId}]`,
		});
	}
};

const motionEffectInit = createMotionEffectInit();

const classes: {
	D: string;
	C: React.LazyExoticComponent<React.NamedExoticComponent<any>>;
	F?: (el: Element, props: any) => void;
}[] = [
	{
		D: ".wcb-button__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-button/GlobalCss")),
	},
	{
		D: ".wcb-buttons__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-buttons/GlobalCss")),
	},
	{
		D: ".wcb-products__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-products/GlobalCss")),
		F: initCarouselForWcbProducts,
	},
	{
		D: ".wcb-posts-grid__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-posts-grid/GlobalCss")),
	},
	{
		D: ".wcb-container__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-container/GlobalCss")),
	},
	{
		D: ".wcb-faq__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-faq/GlobalCss")),
	},
	{
		D: ".wcb-accordion__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-accordion/GlobalCss")),
	},
	{
		D: ".wcb-form__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-form/GlobalCss")),
	},
	{
		D: ".wcb-heading__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-heading/GlobalCss")),
	},
	{
		D: ".wcb-icon-box__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-icon-box/GlobalCss")),
	},
	{
		D: ".wcb-image__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-image/GlobalCss")),
	},
	{
		D: ".wcb-map__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-map/GlobalCss")),
	},
	{
		D: ".wcb-team__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-team/GlobalCss")),
	},
	{
		// Testimonials (Swiper) block - only needs GlobalCss (dynamic
		// color/size/spacing CSS) rendered here. Swiper itself is
		// initialised separately via the Interactivity API store (public/js/
		// testimonials-swiper/boostify-blocks-testimonials-swiper-view.js),
		// reading data-wp-context straight off the saved markup - no F
		// callback needed for this entry. Uses its own distinct wrapper
		// class (not "wcb-testimonials__wrap"), so unlike the Slick/Swiper
		// Slider blocks there's no selector collision to guard against.
		D: ".wcb-testimonials-swiper__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-testimonials-swiper/GlobalCss")),
	},
	{
		D: ".wcb-countdown__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-countdown/GlobalCss")),
	},
	{
		D: ".wcb-tabs__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-tabs/GlobalCss")),
	},
	{
		D: ".wcb-counter-box__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-counter/GlobalCss")),
	},
	{
		// Swiper-based Slider block - only needs GlobalCss (dynamic
		// color/size/spacing CSS) rendered here. Swiper itself is
		// initialised separately via the Interactivity API store (public/js/
		// slider-swiper/boostify-blocks-slider-swiper-view.js), reading
		// data-wp-context straight off the saved markup - no F callback
		// needed for this entry.
		D: ".wcb-slider-swiper__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-slider-swiper/GlobalCss")),
	},
	{
		D: ".wcb-slider-child__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-slider-swiper-child/GlobalCss")),
	},
	{
		D: ".wcb-icon-list__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-icon-list/GlobalCss")),
	},
	{
		D: ".wcb-icon-list__wrap.wcb-update-div[data-block-type='icon-item']",
		C: React.lazy(() => import("../block-icon-child/GlobalCss")),
	},
	{
		D: ".wcb-icon__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-icon/GlobalCss")),
	},
	{
		// Nav Menu: GlobalCss only; interactions come from the Interactivity
		// API store (public/js/nav-menu/boostify-blocks-nav-menu-view.js).
		D: ".wcb-nav-menu__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-nav-menu/GlobalCss")),
	},
	{
		// Product Images: GlobalCss only; the gallery scripts come from the
		// Woostify theme (product-images.js, easyzoom, photoswipe).
		D: ".wcb-product-images__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-product-images/GlobalCss")),
	},
	{
		D: ".wcb-product-price__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-product-price/GlobalCss")),
	},
	{
		D: ".wcb-product-categories__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-product-categories/GlobalCss")),
	},
	{
		D: ".wcb-sort__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-sort/GlobalCss")),
	},
	{
		D: ".wcb-archive-title__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-archive-title/GlobalCss")),
	},
	{
		D: ".wcb-archive-description__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-archive-description/GlobalCss")),
	},
	{
		D: ".wcb-product-title__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-product-title/GlobalCss")),
	},
	{
		D: ".wcb-breadcrumb__wrap.wcb-update-div",
		C: React.lazy(() => import("../block-breadcrumb/GlobalCss")),
	},
];
declare global {
	interface Window {
		boostify_blocks_file_generation_enabled?: boolean;
		boostify_blocks_file_css_loaded?: boolean;
		boostify_blocks_fallback_css?: boolean;
		boostify_blocks_skip_inline_styles?: boolean;
	}
}

/**
 * When CSS is already loaded (either via static file or server-side inline CSS in <head>),
 * skip emotion <Global> rendering to eliminate FOUC and prevent duplicate CSS rules.
 * Interactive init functions (carousels, forms, animations) still execute normally.
 */
const shouldSkipEmotionCss = (): boolean => {
	return !!(
		window.boostify_blocks_file_generation_enabled ||
		window.boostify_blocks_skip_inline_styles ||
		(window.boostify_blocks_file_css_loaded && !window.boostify_blocks_fallback_css)
	);
};

const skipEmotionCss = shouldSkipEmotionCss();

// Store Builder can enqueue template CSS after the script flags were recorded.
// Keep the fallback available for blocks outside that template.
const inlineCss = skipEmotionCss
	? ""
	: document.getElementById("boostify-blocks-frontend-css-inline-css")?.textContent;
const inlineClasses = new Set(inlineCss?.match(/\.wcb-[\w-]+/g));

classes.forEach(({ D, C, F }) => {
	const divs = document.querySelectorAll(D);

	if (divs && divs.length) {
		renderToDom(divs, C, F, skipEmotionCss);
	}
});

let entityDecoder: HTMLTextAreaElement | null = null;

function decodeHtmlEntities(str: string): string {
	if (!entityDecoder) {
		entityDecoder = document.createElement("textarea");
	}
	entityDecoder.innerHTML = str;
	return entityDecoder.value;
}

function parseBlockAttrs(raw: string): any {
	// Fast path: parse directly
	try {
		return JSON.parse(raw);
	} catch (e) {
		let text = raw;

		// 1. Decode HTML entities if present (&quot;, &lt;, &gt;, &#39;, &amp;, etc.)
		if (text.includes("&")) {
			text = decodeHtmlEntities(text);
			try {
				return JSON.parse(text);
			} catch {}
		}

		// 2. Fallback: sanitize unescaped svgCode strings corrupted by WordPress unslash
		if (text.includes("svgCode")) {
			const cleaned = text.replace(/"svgCode"\s*:\s*"<svg[\s\S]*?<\/svg>"/gi, '"svgCode":""');
			try {
				return JSON.parse(cleaned);
			} catch {}
		}

		throw e;
	}
}

/**
 * Renders the GlobalCss component to the DOM and optionally executes a function on each element.
 * 
 * @param {NodeListOf<Element>} divsToUpdate - The divs to update.
 * @param {React.LazyExoticComponent<React.NamedExoticComponent<any>>} GlobalCss - The GlobalCss component to render.
 * @param {(el: Element, props: any) => void} [funcRunOnEl] - Optional function to run on each element after rendering.
 * @param {boolean} [skipCss] - If true, skip emotion CSS rendering (used when static CSS file is loaded).
 */
function renderToDom(
	divsToUpdate: NodeListOf<Element>,
	GlobalCss: React.LazyExoticComponent<React.NamedExoticComponent<any>>,
	funcRunOnEl?: (el: Element, props: any) => void,
	skipCss: boolean = false
) {
	divsToUpdate.forEach((div) => {
		// Headings and paragraphs use inline elements for their style metadata.
		const preEl = div.querySelector(
			`[data-wcb-block-attrs=${div.getAttribute("data-uniqueid")}]`
		) as HTMLElement | null;

		const divRenderCssEl = div.querySelector(
			`[data-wcb-global-styles=${div.getAttribute("data-uniqueid")}]`
		) as HTMLElement | null;

		const rawJson = preEl?.textContent || preEl?.innerText;
		if (!preEl || !rawJson || !divRenderCssEl) {
			return;
		}
		try {
			const props = parseBlockAttrs(rawJson.trim());

			// Skip emotion <Global> rendering when static CSS file is loaded.
			// Init functions (carousels, forms, counters) still run.
			if (!skipCss && !inlineClasses.has(`.${props.uniqueId}`)) {
				ReactDOM.render(
					<Suspense fallback={null}>
						<GlobalCss {...props} />
					</Suspense>,
					divRenderCssEl
				);
			}

			// run function if exits
			funcRunOnEl && funcRunOnEl(div, props);

			// Always run motion effect (animation) init, even when skipCss=true.
			// This is separated from GlobalCss rendering so it works with file generation.
			motionEffectInit(div, props);
		} catch (err) {
			console.error("[Boostify Blocks] Failed to render block frontend styles:", err);
		} finally {
			div.classList.remove("wcb-update-div");
			preEl.remove();
		}
	});
}
