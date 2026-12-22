"use strict";
(globalThis["webpackChunkboostify_blocks"] = globalThis["webpackChunkboostify_blocks"] || []).push([["src_block-testimonials-swiper_GlobalCss_tsx"],{

/***/ "./src/block-testimonials-swiper/GlobalCss.tsx":
/*!*****************************************************!*\
  !*** ./src/block-testimonials-swiper/GlobalCss.tsx ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-react.browser.esm.js");
/* harmony import */ var _block_container_getAdvanveStyles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../block-container/getAdvanveStyles */ "./src/block-container/getAdvanveStyles.ts");
/* harmony import */ var _utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/getPaddingMarginStyles */ "./src/utils/getPaddingMarginStyles.ts");
/* harmony import */ var _utils_getSingleDimensionStyles__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/getSingleDimensionStyles */ "./src/utils/getSingleDimensionStyles.ts");
/* harmony import */ var _utils_getTypographyStyles__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/getTypographyStyles */ "./src/utils/getTypographyStyles.ts");
/* harmony import */ var _utils_getBorderRadiusStyles__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../utils/getBorderRadiusStyles */ "./src/utils/getBorderRadiusStyles.ts");
/* harmony import */ var _utils_getBorderStyles__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../utils/getBorderStyles */ "./src/utils/getBorderStyles.ts");
/* harmony import */ var _utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils/getStyleObjectFromResponsiveAttr */ "./src/utils/getStyleObjectFromResponsiveAttr.ts");
/* harmony import */ var _utils_getStyleBackground__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../utils/getStyleBackground */ "./src/utils/getStyleBackground.tsx");











const GlobalCss = attrs => {
  const {
    uniqueId,
    // ATTRS OF BLOCK
    general_general,
    style_arrowAndDots,
    style_backgroundAndBorder,
    style_company,
    style_content,
    style_dimension,
    style_image,
    style_rating,
    style_name,
    //
    advance_responsiveCondition,
    advance_zIndex,
    advance_motionEffect
  } = attrs;
  const WRAP_CLASSNAME = `.${uniqueId}[data-uniqueid="${uniqueId}"]`;
  const ITEM_CLASSNAME = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item`;
  // The visible card is .__item-background (it carries the background), so
  // border/radius must target it - otherwise the rounded corners land on a
  // transparent box and are invisible.
  const ITEM_BACKGROUND = `${ITEM_CLASSNAME} .wcb-testimonials-swiper__item-background`;
  const ITEM_NAME = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item-name`;
  const ITEM_CONTENT = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item-content`;
  const ITEM_COMPANY = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item-company`;
  const ITEM_IMAGE = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item-image`;
  const ITEM_RATING = `${WRAP_CLASSNAME} .wcb-testimonials-swiper__item-rating`;
  // Swiper's DOM structure differs from Slick's: arrows/pagination are
  // .swiper-button-prev/next + .swiper-pagination-bullet[-active] divs,
  // not Slick's <button>/<li> with a `:before` glyph.
  const SWIPER_PREV = `${WRAP_CLASSNAME} .swiper-button-prev`;
  const SWIPER_NEXT = `${WRAP_CLASSNAME} .swiper-button-next`;
  const SWIPER_ARROW = `${SWIPER_PREV}, ${SWIPER_NEXT}`;
  // Built from SWIPER_PREV/SWIPER_NEXT separately (each with its own " svg"
  // suffix) rather than as `${SWIPER_ARROW} svg` - appending " svg" to the
  // already-comma-joined SWIPER_ARROW string only lands on the last selector
  // in the list, leaving .swiper-button-prev itself (not its svg) sized by
  // the rule below.
  const SWIPER_ARROW_SVG = `${SWIPER_PREV} svg, ${SWIPER_NEXT} svg`;
  const SWIPER_DOTS = `${WRAP_CLASSNAME} .swiper-pagination`;
  const SWIPER_BULLET = `${WRAP_CLASSNAME} .swiper-pagination-bullet`;
  const SWIPER_BULLET_ACTIVE = `${WRAP_CLASSNAME} .swiper-pagination-bullet-active`;

  // ------------------- WRAP DIV
  const getDivWrapStyles = () => {
    return [(0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      value: general_general.textAlignment,
      className: `${ITEM_CLASSNAME}`,
      prefix: "textAlign"
    })];
  };
  const getDotsMarginBottom = () => {
    var _style_arrowAndDots$d, _style_arrowAndDots$d2, _style_arrowAndDots$d3;
    const d = (_style_arrowAndDots$d = style_arrowAndDots.dotsMarginTop?.Desktop) !== null && _style_arrowAndDots$d !== void 0 ? _style_arrowAndDots$d : "8px";
    const t = (_style_arrowAndDots$d2 = style_arrowAndDots.dotsMarginTop?.Tablet) !== null && _style_arrowAndDots$d2 !== void 0 ? _style_arrowAndDots$d2 : d;
    const m = (_style_arrowAndDots$d3 = style_arrowAndDots.dotsMarginTop?.Mobile) !== null && _style_arrowAndDots$d3 !== void 0 ? _style_arrowAndDots$d3 : t;
    return {
      Desktop: `max(0px, calc(-1 * (${d} + 10px)))`,
      Tablet: `max(0px, calc(-1 * (${t} + 10px)))`,
      Mobile: `max(0px, calc(-1 * (${m} + 10px)))`
    };
  };
  if (!uniqueId) {
    return null;
  }
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: getDivWrapStyles()
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getTypographyStyles__WEBPACK_IMPORTED_MODULE_4__["default"])({
      typography: style_name.typography,
      className: ITEM_NAME
    }), (0,_utils_getSingleDimensionStyles__WEBPACK_IMPORTED_MODULE_3__["default"])({
      value: style_name.marginBottom,
      className: ITEM_NAME,
      prefix: "marginBottom"
    }), {
      [ITEM_NAME]: {
        color: style_name.textColor
      }
    }]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getTypographyStyles__WEBPACK_IMPORTED_MODULE_4__["default"])({
      typography: style_content.typography,
      className: ITEM_CONTENT
    }), (0,_utils_getSingleDimensionStyles__WEBPACK_IMPORTED_MODULE_3__["default"])({
      value: style_content.marginBottom,
      className: ITEM_CONTENT,
      prefix: "marginBottom"
    }), {
      [ITEM_CONTENT]: {
        color: style_content.textColor
      }
    }]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getTypographyStyles__WEBPACK_IMPORTED_MODULE_4__["default"])({
      typography: style_company.typography,
      className: ITEM_COMPANY
    }), {
      [ITEM_COMPANY]: {
        color: style_company.textColor
      }
    }]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__["default"])({
      padding: style_image.padding,
      className: ITEM_IMAGE
    }), (0,_utils_getBorderRadiusStyles__WEBPACK_IMPORTED_MODULE_5__["default"])({
      radius: style_image.radius,
      className: `${ITEM_IMAGE} img`
    }), (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: `${ITEM_IMAGE} img`,
      prefix: "height",
      prefix_2: "width",
      value: style_image.imageSize
    }), {
      [`${ITEM_IMAGE} img`]: {
        objectFit: style_image.objectFit
      }
    }]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getBorderStyles__WEBPACK_IMPORTED_MODULE_6__["default"])({
      border: style_backgroundAndBorder.border,
      className: ITEM_BACKGROUND,
      isWithRadius: true
    }), (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: ITEM_CLASSNAME,
      value: general_general.colGap,
      prefix: "paddingLeft",
      prefix_2: "paddingRight"
    }), (0,_utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__["default"])({
      className: ITEM_BACKGROUND,
      padding: style_dimension?.itemPadding
    }), (0,_utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__["default"])({
      className: `${WRAP_CLASSNAME}.wcb-testimonials-swiper__wrap`,
      padding: style_dimension.padding,
      margin: style_dimension.margin,
      importantHorizontalMargin: true
    }), (0,_utils_getStyleBackground__WEBPACK_IMPORTED_MODULE_8__["default"])({
      className: ITEM_BACKGROUND,
      styles_background: style_backgroundAndBorder.background
    })]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getBorderStyles__WEBPACK_IMPORTED_MODULE_6__["default"])({
      border: style_arrowAndDots.border,
      className: SWIPER_ARROW,
      isWithRadius: true
    }), (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: SWIPER_DOTS,
      value: style_arrowAndDots.dotsMarginTop,
      prefix: "marginTop"
    }), (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: SWIPER_DOTS,
      value: getDotsMarginBottom(),
      prefix: "marginBottom"
    }), style_arrowAndDots.backgroundColor ? {
      [SWIPER_ARROW]: {
        backgroundColor: style_arrowAndDots.backgroundColor
      }
    } : null, {
      [`${SWIPER_ARROW_SVG}`]: {
        width: style_arrowAndDots.arrowSize,
        height: style_arrowAndDots.arrowSize,
        color: style_arrowAndDots.color
      }
    }, {
      // Swiper renders dots as .swiper-pagination-bullet divs (no
      // :before glyph like Slick's <button>) - style the bullet's
      // background directly, and set the CSS custom property Swiper
      // itself reads for the active bullet's color.
      [`${SWIPER_DOTS}`]: {
        "--swiper-pagination-color": style_arrowAndDots.color
      },
      [`${SWIPER_BULLET}`]: {
        backgroundColor: style_arrowAndDots.color
      }
    }, (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: SWIPER_PREV,
      value: style_arrowAndDots.arrowDistance,
      prefix: "left"
    }), (0,_utils_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_7__["default"])({
      className: SWIPER_NEXT,
      value: style_arrowAndDots.arrowDistance,
      prefix: "right"
    })]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: [(0,_utils_getSingleDimensionStyles__WEBPACK_IMPORTED_MODULE_3__["default"])({
      value: style_rating.marginBottom,
      className: ITEM_RATING,
      prefix: "marginBottom"
    }), {
      [`${ITEM_RATING} .active`]: {
        color: style_rating.color
      }
    }]
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_9__.Global, {
    styles: (0,_block_container_getAdvanveStyles__WEBPACK_IMPORTED_MODULE_1__.getAdvanveDivWrapStyles)({
      advance_motionEffect,
      advance_responsiveCondition,
      advance_zIndex,
      className: WRAP_CLASSNAME,
      defaultDisplay: "block"
    })
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (react__WEBPACK_IMPORTED_MODULE_0___default().memo(GlobalCss));

/***/ }),

/***/ "./src/utils/color.js":
/*!****************************!*\
  !*** ./src/utils/color.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   wcbCreateColor: () => (/* binding */ wcbCreateColor),
/* harmony export */   wcbGetRgb: () => (/* binding */ wcbGetRgb)
/* harmony export */ });
/* harmony import */ var color_rgba__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! color-rgba */ "./node_modules/color-rgba/index.mjs");


/**
 * Creates a new random color.
 */
const wcbCreateColor = () => {
  return `#${((1 << 24) * Math.random() | 0).toString(16)}`;
};
/**
 * Returns an rgb string of the hex color.
 *
 * @param {string} hex Color
 */
const wcbGetRgb = hex => {
  const rgbColor = (0,color_rgba__WEBPACK_IMPORTED_MODULE_0__["default"])(hex.match(/^#/) ? hex : `#${hex}`);
  rgbColor.splice(3, 1);
  return rgbColor.join(', ');
};

/***/ }),

/***/ "./src/utils/font.ts":
/*!***************************!*\
  !*** ./src/utils/font.ts ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createLinkTagWithGoogleFont: () => (/* binding */ createLinkTagWithGoogleFont),
/* harmony export */   getGoogleFontURL: () => (/* binding */ getGoogleFontURL),
/* harmony export */   isGoogleFontEnqueued: () => (/* binding */ isGoogleFontEnqueued),
/* harmony export */   isWebFont: () => (/* binding */ isWebFont),
/* harmony export */   loadGoogleFont: () => (/* binding */ loadGoogleFont)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! . */ "./src/utils/index.js");
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../________ */ "./src/________.ts");


const NON_WEB_FONT_RE = /^(arial|helvetica|helvetica neue|times new roman|times|georgia|verdana|trebuchet ms|courier new|courier|palatino|palatino linotype|garamond|tahoma|impact|comic sans ms|lucida sans unicode|lucida grande|lucida console|century gothic|book antiqua|segoe ui|sans[-+]serif|serif|monospace|serif-alt|cursive|fantasy|system-ui|ui-sans-serif|ui-serif|ui-monospace|system stack|-apple-system|blinkmacsystemfont|default|inherit|initial|unset|revert|auto)$/i;
const normalizeFontName = fontName => fontName.split(",")[0].replace(/^["'\s]+|["'\s]+$/g, "").replace(/[:@].*$/, "").trim();
const normalizeWeights = weights => {
  if (!weights?.length) {
    return [];
  }
  const out = [];
  weights.forEach(variant => {
    const clean = String(variant || "").trim();
    const normalized = clean === "regular" ? "400" : clean === "italic" ? "400italic" : clean;
    if (normalized && !out.includes(normalized)) {
      out.push(normalized);
    }
  });
  return out;
};
const getGoogleFontURL = (fontName, weights) => {
  const cleanName = normalizeFontName(fontName);
  const family = encodeURIComponent(cleanName).replace(/%20/g, "+");
  const validWeights = normalizeWeights(weights);
  const weightSuffix = validWeights.length > 0 ? `:${validWeights.join(",")}` : "";
  return `https://fonts.googleapis.com/css?family=${family}${weightSuffix}&display=swap`;
};
const isWebFont = fontName => {
  if (!fontName) {
    return false;
  }
  const cleanName = normalizeFontName(fontName);
  if (!cleanName || /^var\(/i.test(fontName.trim())) {
    return false;
  }
  return !NON_WEB_FONT_RE.test(cleanName);
};

/**
 * Load the stylesheet of a Google Font.
 * Skipped when loadGoogleFontsLocally is enabled — PHP serves fonts locally in that case.
 *
 * @param {string} fontName The name of the font
 * @param {string[]} weights Optional Google Font weights supported by this family
 */
const loadGoogleFont = (fontName, weights) => {
  if (!isWebFont(fontName)) {
    return;
  }
  const cleanName = normalizeFontName(fontName);
  setTimeout(() => {
    const _loadGoogleFont = head => {
      if (!head) {
        return;
      }
      const existing = isGoogleFontEnqueued(cleanName, head);
      if (existing) {
        if (weights?.length && existing.getAttribute("data-font-name") === cleanName && !(existing.getAttribute("href") || "").includes(":")) {
          existing.setAttribute("href", getGoogleFontURL(cleanName, weights));
        }
        return;
      }
      const link = createLinkTagWithGoogleFont(cleanName, weights);
      head.appendChild(link);
    };
    const headElement = (0,___WEBPACK_IMPORTED_MODULE_0__.getDocumentHead)();
    _loadGoogleFont(headElement);
    const mainHead = document.querySelector("head");
    if (headElement !== mainHead) {
      _loadGoogleFont(mainHead);
    }
  }, 50);
};
const createLinkTagWithGoogleFont = (fontName = "", weights) => {
  const cleanName = normalizeFontName(fontName);
  const link = document.createElement("link");
  link.classList.add("wcb-google-fonts");
  link.setAttribute("data-font-name", cleanName);
  link.setAttribute("href", getGoogleFontURL(cleanName, weights));
  link.setAttribute("rel", "stylesheet");
  link.setAttribute("type", "text/css");
  return link;
};
const isGoogleFontEnqueued = (fontName, head = document.querySelector("head")) => {
  if (!head || !fontName) {
    return null;
  }
  const cleanName = normalizeFontName(fontName);
  if (!cleanName) {
    return null;
  }
  const escapedName = cleanName.replace(/\\/g, "\\\\").replace(/"/g, '\\"');
  const tagged = head.querySelector(`link[data-font-name="${escapedName}"]`);
  if (tagged) {
    return tagged;
  }
  const slug = cleanName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const plusFamily = cleanName.replace(/ /g, "+");
  const links = head.querySelectorAll('link[rel="stylesheet"]');
  for (let i = 0; i < links.length; i++) {
    const linkEl = links[i];
    const id = linkEl.getAttribute("id") || "";
    if (id === `boostify-google-font-${slug}-css` || id === `boostify-local-font-${slug}-css`) {
      return linkEl;
    }
    const href = linkEl.getAttribute("href") || "";
    if (href.includes(`fonts.googleapis.com`) && href.includes(`family=${plusFamily}`)) {
      return linkEl;
    }
  }
  return null;
};

/***/ }),

/***/ "./src/utils/getBackgroundColorGradientStyles.ts":
/*!*******************************************************!*\
  !*** ./src/utils/getBackgroundColorGradientStyles.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const getBackgroundColorGradientStyles = ({
  className,
  background,
  backgroundHover
}) => {
  const {
    bgType,
    color,
    gradient
  } = background;
  const {
    bgType: bgType_h,
    color: color_h,
    gradient: gradient_h
  } = backgroundHover || {};
  if (bgType !== "color" && bgType !== "gradient") {
    return {};
  }
  let preBgName = "";
  let bgValue = "";
  if (bgType === "color") {
    preBgName = "backgroundColor";
    bgValue = color;
  }
  // Backgroud gradient
  if (bgType === "gradient") {
    preBgName = "backgroundImage";
    bgValue = gradient;
  }
  //
  //
  let preBgName_h = "";
  let bgValue_h = "";
  if (bgType_h === "color") {
    preBgName_h = "backgroundColor";
    bgValue_h = color_h || "";
  }
  // Backgroud gradient
  if (bgType_h === "gradient") {
    preBgName_h = "backgroundImage";
    bgValue_h = gradient_h || "";
  }
  //
  //
  return {
    [`${className}`]: {
      [`${preBgName}`]: `${bgValue}`,
      ...(preBgName_h && bgValue_h ? {
        "&:hover": {
          [`${preBgName_h}`]: `${bgValue_h}`
        }
      } : {})
    }
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getBackgroundColorGradientStyles);

/***/ }),

/***/ "./src/utils/getBorderRadiusStyles.ts":
/*!********************************************!*\
  !*** ./src/utils/getBorderRadiusStyles.ts ***!
  \********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../________ */ "./src/________.ts");
/* harmony import */ var _getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./getValueFromAttrsResponsives */ "./src/utils/getValueFromAttrsResponsives.ts");
/* harmony import */ var _checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./checkResponsiveValueForOptimizeCSS */ "./src/utils/checkResponsiveValueForOptimizeCSS.ts");



const getBorderRadiusStyles = ({
  className,
  radius,
  isWithIframe = false
}) => {
  const {
    media_desktop,
    media_tablet
  } = ___WEBPACK_IMPORTED_MODULE_0__.DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
  let {
    value_Desktop: radiusDesktop,
    value_Tablet: radiusTablet,
    value_Mobile: radiusMobile
  } = (0,_getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_1__["default"])(radius);
  const converttted = radiusValue => {
    let newradiusValue = radiusValue;
    if (typeof radiusValue === "string") {
      newradiusValue = {
        bottomLeft: radiusValue,
        bottomRight: radiusValue,
        topLeft: radiusValue,
        topRight: radiusValue
      };
    } else {
      newradiusValue = {
        bottomLeft: radiusValue?.bottomLeft,
        bottomRight: radiusValue?.bottomRight,
        topLeft: radiusValue?.topLeft,
        topRight: radiusValue?.topRight
      };
    }
    return newradiusValue;
  };
  radiusDesktop = converttted(radiusDesktop);
  radiusTablet = converttted(radiusTablet);
  radiusMobile = converttted(radiusMobile);
  const {
    mobile_v: mobile_v_topLeft,
    tablet_v: tablet_v_topLeft,
    desktop_v: desktop_v_topLeft
  } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_2__["default"])({
    mobile_v: radiusMobile?.topLeft,
    tablet_v: radiusTablet?.topLeft,
    desktop_v: radiusDesktop?.topLeft
  });
  const {
    mobile_v: mobile_v_topRight,
    tablet_v: tablet_v_topRight,
    desktop_v: desktop_v_topRight
  } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_2__["default"])({
    mobile_v: radiusMobile?.topRight,
    tablet_v: radiusTablet?.topRight,
    desktop_v: radiusDesktop?.topRight
  });
  const {
    mobile_v: mobile_v_bottomRight,
    tablet_v: tablet_v_bottomRight,
    desktop_v: desktop_v_bottomRight
  } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_2__["default"])({
    mobile_v: radiusMobile?.bottomRight,
    tablet_v: radiusTablet?.bottomRight,
    desktop_v: radiusDesktop?.bottomRight
  });
  const {
    mobile_v: mobile_v_bottomLeft,
    tablet_v: tablet_v_bottomLeft,
    desktop_v: desktop_v_bottomLeft
  } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_2__["default"])({
    mobile_v: radiusMobile?.bottomLeft,
    tablet_v: radiusTablet?.bottomLeft,
    desktop_v: radiusDesktop?.bottomLeft
  });

  // Check if className is for iframe
  const applyImportant = isWithIframe ? " !important" : "";
  const formatRadius = val => {
    if (val === undefined || val === null || val === "") {
      return undefined;
    }
    const str = typeof val === "number" ? `${val}px` : `${val}`;
    const withUnit = /^-?\d+(\.\d+)?$/.test(str) ? `${str}px` : str;
    return `${withUnit}${applyImportant}`;
  };
  const mobileStyles = {};
  const tl_m = formatRadius(mobile_v_topLeft);
  const tr_m = formatRadius(mobile_v_topRight);
  const br_m = formatRadius(mobile_v_bottomRight);
  const bl_m = formatRadius(mobile_v_bottomLeft);
  if (tl_m) mobileStyles.borderTopLeftRadius = tl_m;
  if (tr_m) mobileStyles.borderTopRightRadius = tr_m;
  if (br_m) mobileStyles.borderBottomRightRadius = br_m;
  if (bl_m) mobileStyles.borderBottomLeftRadius = bl_m;
  const tl_t = formatRadius(tablet_v_topLeft);
  const tr_t = formatRadius(tablet_v_topRight);
  const br_t = formatRadius(tablet_v_bottomRight);
  const bl_t = formatRadius(tablet_v_bottomLeft);
  if (tl_t || tr_t || br_t || bl_t) {
    mobileStyles[`@media (min-width: ${media_tablet})`] = {
      ...(tl_t ? {
        borderTopLeftRadius: tl_t
      } : {}),
      ...(tr_t ? {
        borderTopRightRadius: tr_t
      } : {}),
      ...(br_t ? {
        borderBottomRightRadius: br_t
      } : {}),
      ...(bl_t ? {
        borderBottomLeftRadius: bl_t
      } : {})
    };
  }
  const tl_d = formatRadius(desktop_v_topLeft);
  const tr_d = formatRadius(desktop_v_topRight);
  const br_d = formatRadius(desktop_v_bottomRight);
  const bl_d = formatRadius(desktop_v_bottomLeft);
  if (tl_d || tr_d || br_d || bl_d) {
    mobileStyles[`@media (min-width: ${media_desktop})`] = {
      ...(tl_d ? {
        borderTopLeftRadius: tl_d
      } : {}),
      ...(tr_d ? {
        borderTopRightRadius: tr_d
      } : {}),
      ...(br_d ? {
        borderBottomRightRadius: br_d
      } : {}),
      ...(bl_d ? {
        borderBottomLeftRadius: bl_d
      } : {})
    };
  }
  if (Object.keys(mobileStyles).length === 0) {
    return {};
  }
  return {
    [`${className}`]: mobileStyles
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getBorderRadiusStyles);

/***/ }),

/***/ "./src/utils/getBorderStyles.ts":
/*!**************************************!*\
  !*** ./src/utils/getBorderStyles.ts ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _getBorderRadiusStyles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./getBorderRadiusStyles */ "./src/utils/getBorderRadiusStyles.ts");

const formatSideBorder = side => {
  if (!side) return undefined;
  const {
    width,
    style,
    color
  } = side;
  if (style === "none") {
    return "none";
  }

  // Width must be specified and non-zero
  if (width === undefined || width === null || width === "" || width === "0" || width === "0px" || width === "0rem" || width === "0em" || parseFloat(String(width)) <= 0) {
    return undefined;
  }
  const borderStyle = style || "solid";
  const borderColor = color ? ` ${color}` : "";
  return `${width} ${borderStyle}${borderColor}`.trim();
};
const getBorderStyles = ({
  border,
  className,
  isWithRadius = false,
  isWithIframe = false
}) => {
  if (!border) return {};
  const {
    hoverColor,
    mainSettings,
    radius
  } = border;

  // MAIN BORDER
  let CSSObject = {
    [`${className}`]: {}
  };
  if (mainSettings) {
    const as4Side = mainSettings;
    if ("top" in as4Side || "right" in as4Side || "bottom" in as4Side || "left" in as4Side) {
      const {
        bottom,
        left,
        right,
        top
      } = as4Side;
      const borderTop = formatSideBorder(top);
      const borderRight = formatSideBorder(right);
      const borderBottom = formatSideBorder(bottom);
      const borderLeft = formatSideBorder(left);
      const sideStyles = {};
      if (borderTop) sideStyles.borderTop = borderTop;
      if (borderRight) sideStyles.borderRight = borderRight;
      if (borderBottom) sideStyles.borderBottom = borderBottom;
      if (borderLeft) sideStyles.borderLeft = borderLeft;
      CSSObject = {
        [`${className}`]: {
          ...sideStyles,
          ...(hoverColor ? {
            "&:hover": {
              borderColor: `${hoverColor}`
            }
          } : {})
        }
      };
    } else {
      const singleBorder = formatSideBorder(mainSettings);
      CSSObject = {
        [`${className}`]: {
          ...(singleBorder ? {
            border: singleBorder
          } : {}),
          ...(hoverColor ? {
            "&:hover": {
              borderColor: `${hoverColor || ""}`
            }
          } : {})
        }
      };
    }
  }

  // RAIDUS
  let radiusCSSObject = {
    [`${className}`]: {}
  };
  if (isWithRadius && radius) {
    radiusCSSObject = (0,_getBorderRadiusStyles__WEBPACK_IMPORTED_MODULE_0__["default"])({
      radius,
      className,
      isWithIframe
    });
  }

  //
  let a = {};
  let b = {};
  if (typeof CSSObject[className] === "object") {
    a = CSSObject[className] || {};
  }
  if (typeof radiusCSSObject[className] === "object") {
    b = radiusCSSObject[className] || {};
  }
  const merged = {
    ...a,
    ...b
  };

  // Filter out undefined, null or empty object properties
  const cleanStyles = {};
  for (const [k, v] of Object.entries(merged)) {
    if (v !== undefined && v !== null && v !== "" && (typeof v !== "object" || Object.keys(v).length > 0)) {
      cleanStyles[k] = v;
    }
  }
  if (Object.keys(cleanStyles).length === 0) {
    return {};
  }
  return {
    [`${className}`]: cleanStyles
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getBorderStyles);

/***/ }),

/***/ "./src/utils/getPaddingMarginStyles.ts":
/*!*********************************************!*\
  !*** ./src/utils/getPaddingMarginStyles.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./getResponsiveStyleObject */ "./src/utils/getResponsiveStyleObject.ts");

const SIDES = {
  top: "Top",
  right: "Right",
  bottom: "Bottom",
  left: "Left"
};
const getPaddingMarginStyles = ({
  className,
  padding,
  margin,
  importantHorizontalMargin = false
}) => {
  const properties = {};
  const addSides = (type, dimension) => {
    for (const side of Object.keys(SIDES)) {
      const isHorizontal = side === "left" || side === "right";
      const suffix = type === "margin" && isHorizontal && !importantHorizontalMargin ? "" : " !important";
      // Each side inherits on its own: one side can be cleared on a device.
      const getValue = device => {
        const value = dimension?.[device]?.[side];
        return (0,_getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__.hasCssValue)(value) ? `${value}${suffix}` : undefined;
      };
      properties[`${type}${SIDES[side]}`] = {
        Desktop: getValue("Desktop"),
        Tablet: getValue("Tablet"),
        Mobile: getValue("Mobile")
      };
    }
  };
  addSides("padding", padding);
  addSides("margin", margin);
  return {
    [`body ${className}`]: (0,_getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__["default"])(properties)
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getPaddingMarginStyles);

/***/ }),

/***/ "./src/utils/getResponsiveStyleObject.ts":
/*!***********************************************!*\
  !*** ./src/utils/getResponsiveStyleObject.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ getResponsiveStyleObject),
/* harmony export */   hasCssValue: () => (/* binding */ hasCssValue)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../________ */ "./src/________.ts");

const hasCssValue = value => value !== undefined && value !== null && value !== "";
const {
  media_desktop,
  media_tablet
} = ___WEBPACK_IMPORTED_MODULE_0__.DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
const belowDesktop = `(max-width: ${parseInt(media_desktop, 10) - 1}px)`;
const belowTablet = `(max-width: ${parseInt(media_tablet, 10) - 1}px)`;

// Print order matters: the min-width queries must stay in ascending order.
const MEDIA = {
  tabletUp: `@media (min-width: ${media_tablet})`,
  desktopUp: `@media (min-width: ${media_desktop})`,
  belowDesktop: `@media ${belowDesktop}`,
  tabletOnly: `@media (min-width: ${media_tablet}) and ${belowDesktop}`,
  mobileOnly: `@media ${belowTablet}`
};
function getRules({
  Desktop,
  Tablet,
  Mobile
}) {
  // A cleared device is saved as "" and inherits from the larger one.
  const tablet = hasCssValue(Tablet) ? Tablet : Desktop;
  const mobile = hasCssValue(Mobile) ? Mobile : tablet;
  const rules = [];
  if (hasCssValue(Desktop)) {
    rules.push(["base", mobile]);
    if (tablet !== mobile) {
      rules.push(["tabletUp", tablet]);
    }
    if (Desktop !== tablet) {
      rules.push(["desktopUp", Desktop]);
    }
  } else if (!hasCssValue(tablet)) {
    rules.push(["mobileOnly", mobile]);
  } else if (tablet === mobile) {
    // Without a desktop value, smaller devices must not leak upwards.
    rules.push(["belowDesktop", tablet]);
  } else {
    rules.push(["tabletOnly", tablet], ["mobileOnly", mobile]);
  }
  return rules.filter(([, value]) => hasCssValue(value));
}

/**
 * Build the editor CSS of responsive properties, with the same inheritance as
 * WCB_Block_Helper on the frontend.
 */
function getResponsiveStyleObject(properties) {
  const buckets = {};
  for (const [property, values] of Object.entries(properties)) {
    for (const [bucket, value] of getRules(values)) {
      buckets[bucket] = {
        ...buckets[bucket],
        [property]: value
      };
    }
  }
  const styles = {
    ...buckets.base
  };
  for (const name of Object.keys(MEDIA)) {
    if (buckets[name]) {
      styles[MEDIA[name]] = buckets[name];
    }
  }
  return styles;
}

/***/ }),

/***/ "./src/utils/getSingleDimensionStyles.ts":
/*!***********************************************!*\
  !*** ./src/utils/getSingleDimensionStyles.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./getStyleObjectFromResponsiveAttr */ "./src/utils/getStyleObjectFromResponsiveAttr.ts");

const getSingleDimensionStyles = ({
  className,
  prefix,
  value
}) => {
  return (0,_getStyleObjectFromResponsiveAttr__WEBPACK_IMPORTED_MODULE_0__["default"])({
    className,
    prefix,
    value
  });
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getSingleDimensionStyles);

/***/ }),

/***/ "./src/utils/getStyleBackground.tsx":
/*!******************************************!*\
  !*** ./src/utils/getStyleBackground.tsx ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (/* binding */ getStyleBackground)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../________ */ "./src/________.ts");
/* harmony import */ var _getBackgroundColorGradientStyles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./getBackgroundColorGradientStyles */ "./src/utils/getBackgroundColorGradientStyles.ts");
/* harmony import */ var _getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./getValueFromAttrsResponsives */ "./src/utils/getValueFromAttrsResponsives.ts");
/* harmony import */ var _checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./checkResponsiveValueForOptimizeCSS */ "./src/utils/checkResponsiveValueForOptimizeCSS.ts");




function getStyleBackground({
  styles_background,
  className
}) {
  const WRAP_CLASSNAME = className;
  const {
    media_desktop,
    media_tablet
  } = ___WEBPACK_IMPORTED_MODULE_0__.DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES;
  const getDivWrapStyles__BgColor_Gradient = () => {
    const {} = styles_background;
    return (0,_getBackgroundColorGradientStyles__WEBPACK_IMPORTED_MODULE_1__["default"])({
      background: styles_background,
      className: WRAP_CLASSNAME
    });
  };
  const getDivWrapStyles__BackgroundImage = () => {
    const {
      bgImageAttachment,
      bgImageRepeat,
      bgImageSize,
      bgType,
      focalPoint,
      imageData
    } = styles_background;
    if (bgType !== "image") {
      return {};
    }
    //
    const SRC__DESKTOP = imageData.Desktop?.mediaUrl;
    const SRC__TABLET = imageData.Tablet?.mediaUrl || SRC__DESKTOP;
    const SRC = imageData.Mobile?.mediaUrl || SRC__TABLET;

    //

    const {
      value_Desktop: BG_REPEAT__DESKTOP,
      value_Tablet: BG_REPEAT__TABLET,
      value_Mobile: BG_REPEAT
    } = (0,_getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_2__["default"])(bgImageRepeat);
    //

    const {
      value_Desktop: BG_ATTACHMENT__DESKTOP,
      value_Tablet: BG_ATTACHMENT__TABLET,
      value_Mobile: BG_ATTACHMENT
    } = (0,_getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_2__["default"])(bgImageAttachment);
    //

    const {
      value_Desktop: BG_SIZE__DESKTOP,
      value_Tablet: BG_SIZE__TABLET,
      value_Mobile: BG_SIZE
    } = (0,_getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_2__["default"])(bgImageSize);
    //

    const {
      value_Desktop: BG_FOCAL__DESKTOP,
      value_Tablet: BG_FOCAL__TABLET,
      value_Mobile: BG_FOCAL
    } = (0,_getValueFromAttrsResponsives__WEBPACK_IMPORTED_MODULE_2__["default"])(focalPoint);
    //
    const BG_POSITION = BG_FOCAL ? `${BG_FOCAL.x * 100}% ${BG_FOCAL.y * 100}%` : "";
    const BG_POSITION__TABLET = BG_FOCAL__TABLET ? `${BG_FOCAL__TABLET.x * 100}% ${BG_FOCAL__TABLET.y * 100}%` : "";
    const BG_POSITION__DESKTOP = BG_FOCAL__DESKTOP ? `${BG_FOCAL__DESKTOP.x * 100}% ${BG_FOCAL__DESKTOP.y * 100}%` : "";
    //

    //
    const {
      mobile_v: SRC_new,
      tablet_v: SRC__TABLET_new,
      desktop_v: SRC__DESKTOP_new
    } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__["default"])({
      mobile_v: SRC,
      tablet_v: SRC__TABLET,
      desktop_v: SRC__DESKTOP
    });
    const {
      mobile_v: BG_REPEAT_new,
      tablet_v: BG_REPEAT__TABLET_new,
      desktop_v: BG_REPEAT__DESKTOP_new
    } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__["default"])({
      mobile_v: BG_REPEAT,
      tablet_v: BG_REPEAT__TABLET,
      desktop_v: BG_REPEAT__DESKTOP
    });
    const {
      mobile_v: BG_ATTACHMENT_new,
      tablet_v: BG_ATTACHMENT__TABLET_new,
      desktop_v: BG_ATTACHMENT__DESKTOP_new
    } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__["default"])({
      mobile_v: BG_ATTACHMENT,
      tablet_v: BG_ATTACHMENT__TABLET,
      desktop_v: BG_ATTACHMENT__DESKTOP
    });
    const {
      mobile_v: BG_SIZE_new,
      tablet_v: BG_SIZE__TABLET_new,
      desktop_v: BG_SIZE__DESKTOP_new
    } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__["default"])({
      mobile_v: BG_SIZE,
      tablet_v: BG_SIZE__TABLET,
      desktop_v: BG_SIZE__DESKTOP
    });
    const {
      mobile_v: BG_POSITION_new,
      tablet_v: BG_POSITION__TABLET_new,
      desktop_v: BG_POSITION__DESKTOP_new
    } = (0,_checkResponsiveValueForOptimizeCSS__WEBPACK_IMPORTED_MODULE_3__["default"])({
      mobile_v: BG_POSITION,
      tablet_v: BG_POSITION__TABLET,
      desktop_v: BG_POSITION__DESKTOP
    });
    //

    return {
      [`${WRAP_CLASSNAME}`]: {
        backgroundImage: SRC_new ? `url(${SRC_new})` : undefined,
        backgroundRepeat: SRC_new ? `${BG_REPEAT_new}` : undefined,
        backgroundAttachment: SRC_new ? `${BG_ATTACHMENT_new}` : undefined,
        backgroundSize: SRC_new ? `${BG_SIZE_new}` : undefined,
        backgroundPosition: SRC_new ? `${BG_POSITION_new}` : undefined,
        [`@media (min-width: ${media_tablet})`]: SRC__TABLET_new ? {
          backgroundImage: `url(${SRC__TABLET_new})`,
          backgroundRepeat: `${BG_REPEAT__TABLET_new}`,
          backgroundAttachment: `${BG_ATTACHMENT__TABLET_new}`,
          backgroundSize: `${BG_SIZE__TABLET_new}`,
          backgroundPosition: `${BG_POSITION__TABLET_new}`
        } : undefined,
        [`@media (min-width: ${media_desktop})`]: SRC__DESKTOP_new ? {
          backgroundImage: `url(${SRC__DESKTOP_new})`,
          backgroundRepeat: `${BG_REPEAT__DESKTOP_new}`,
          backgroundAttachment: `${BG_ATTACHMENT__DESKTOP_new}`,
          backgroundSize: `${BG_SIZE__DESKTOP_new}`,
          backgroundPosition: `${BG_POSITION__DESKTOP_new}`
        } : undefined
      }
    };
  };
  const getDivWrapStyles__Overlay = () => {
    const {
      overlayColor,
      overlayGradient,
      overlayType
    } = styles_background;
    if (overlayType !== "color" && overlayType !== "gradient") {
      return {};
    }
    let preBgName = "";
    let bgValue = "";
    if (overlayType === "color") {
      preBgName = "backgroundColor";
      bgValue = overlayColor;
    }
    // Backgroud gradient
    if (overlayType === "gradient") {
      preBgName = "backgroundImage";
      bgValue = overlayGradient;
    }
    return {
      [`${WRAP_CLASSNAME}`]: {
        ".wcb-OverlayBackgroundByBgControl": {
          [`${preBgName}`]: `${bgValue}`,
          position: "absolute",
          inset: 0,
          zIndex: 0
        }
      }
    };
  };
  return [getDivWrapStyles__BgColor_Gradient(), getDivWrapStyles__BackgroundImage(), getDivWrapStyles__Overlay()];
}

/***/ }),

/***/ "./src/utils/getStyleObjectFromResponsiveAttr.ts":
/*!*******************************************************!*\
  !*** ./src/utils/getStyleObjectFromResponsiveAttr.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./getResponsiveStyleObject */ "./src/utils/getResponsiveStyleObject.ts");

function getStyleObjectFromResponsiveAttr({
  className,
  prefix,
  prefix_2,
  prefix_3,
  prefix_4,
  value,
  hasUnit = true,
  unit
}) {
  if (!value) {
    return {};
  }
  const withUnit = deviceValue => !hasUnit && unit && (0,_getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__.hasCssValue)(deviceValue) ? `${deviceValue}${unit}` : deviceValue;
  const values = {
    Desktop: withUnit(value.Desktop),
    Tablet: withUnit(value.Tablet),
    Mobile: withUnit(value.Mobile)
  };
  const properties = {};
  for (const property of [prefix, prefix_2, prefix_3, prefix_4]) {
    if (property) {
      properties[property] = values;
    }
  }
  return {
    [className]: (0,_getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_0__["default"])(properties)
  };
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getStyleObjectFromResponsiveAttr);

/***/ }),

/***/ "./src/utils/getTypographyStyles.ts":
/*!******************************************!*\
  !*** ./src/utils/getTypographyStyles.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _font__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./font */ "./src/utils/font.ts");
/* harmony import */ var _getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./getResponsiveStyleObject */ "./src/utils/getResponsiveStyleObject.ts");


const pickDefined = (...values) => values.find(v => v !== undefined && v !== null && v !== "");
const pickDeviceTypographyValue = (deviceType, mobile, tablet, desktop) => {
  if (deviceType === "Mobile") {
    return pickDefined(mobile, tablet, desktop);
  }
  if (deviceType === "Tablet") {
    return pickDefined(tablet, desktop, mobile);
  }
  return pickDefined(desktop, tablet, mobile);
};
const getTypographyStyles = ({
  typography,
  className,
  deviceType
}) => {
  if (!typography || !className) {
    return {};
  }
  const {
    appearance,
    fontFamily,
    fontSizes,
    letterSpacing,
    lineHeight,
    textDecoration,
    textTransform
  } = typography;
  const effectiveFontFamily = fontFamily && fontFamily !== "Default" ? fontFamily : undefined;
  if (effectiveFontFamily) {
    (0,_font__WEBPACK_IMPORTED_MODULE_0__.loadGoogleFont)(effectiveFontFamily);
  }

  //
  const fontSize_Desktop = fontSizes?.Desktop;
  const fontSize_Tablet = fontSizes?.Tablet || fontSize_Desktop;
  const fontSize_Mobile = fontSizes?.Mobile || fontSize_Tablet;
  //
  const lineHeight_Desktop = lineHeight?.Desktop;
  const lineHeight_Tablet = lineHeight?.Tablet || lineHeight_Desktop;
  const lineHeight_Mobile = lineHeight?.Mobile || lineHeight_Tablet;
  //
  const letterSpacing_Desktop = letterSpacing?.Desktop;
  const letterSpacing_Tablet = letterSpacing?.Tablet || letterSpacing_Desktop;
  const letterSpacing_Mobile = letterSpacing?.Mobile || letterSpacing_Tablet;
  //

  const isDefaultAppearance = !appearance?.key || appearance?.key === "default" || appearance?.name?.toLowerCase() === "default";
  const fontWeight = isDefaultAppearance ? undefined : appearance?.style?.fontWeight;
  const fontStyle = isDefaultAppearance ? undefined : appearance?.style?.fontStyle;
  const baseStyles = {
    fontFamily: effectiveFontFamily,
    fontWeight: fontWeight,
    fontStyle: fontStyle,
    textDecoration,
    textTransform
  };
  if (deviceType) {
    return {
      [`${className}`]: {
        ...baseStyles,
        fontSize: pickDeviceTypographyValue(deviceType, fontSize_Mobile, fontSize_Tablet, fontSize_Desktop),
        lineHeight: pickDeviceTypographyValue(deviceType, lineHeight_Mobile, lineHeight_Tablet, lineHeight_Desktop),
        letterSpacing: pickDeviceTypographyValue(deviceType, letterSpacing_Mobile, letterSpacing_Tablet, letterSpacing_Desktop)
      }
    };
  }
  return {
    [`${className}`]: {
      ...baseStyles,
      ...(0,_getResponsiveStyleObject__WEBPACK_IMPORTED_MODULE_1__["default"])({
        fontSize: {
          Desktop: fontSize_Desktop,
          Tablet: fontSize_Tablet,
          Mobile: fontSize_Mobile
        },
        lineHeight: {
          Desktop: lineHeight_Desktop,
          Tablet: lineHeight_Tablet,
          Mobile: lineHeight_Mobile
        },
        letterSpacing: {
          Desktop: letterSpacing_Desktop,
          Tablet: letterSpacing_Tablet,
          Mobile: letterSpacing_Mobile
        }
      })
    }
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getTypographyStyles);

/***/ }),

/***/ "./src/utils/getValueFromAttrsResponsives.ts":
/*!***************************************************!*\
  !*** ./src/utils/getValueFromAttrsResponsives.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
const getValueFromAttrsResponsives = function (properties, currentDevice) {
  var _properties$Tablet, _properties$Mobile;
  const v_Desktop = properties?.Desktop;
  const v_Tablet = (_properties$Tablet = properties?.Tablet) !== null && _properties$Tablet !== void 0 ? _properties$Tablet : v_Desktop;
  const v_Mobile = (_properties$Mobile = properties?.Mobile) !== null && _properties$Mobile !== void 0 ? _properties$Mobile : v_Tablet;
  let currentDeviceValue = undefined;
  if (currentDevice) {
    currentDeviceValue = currentDevice === "Desktop" ? v_Desktop : currentDevice === "Tablet" ? v_Tablet : v_Mobile;
  }
  return {
    value_Desktop: v_Desktop !== null && v_Desktop !== void 0 ? v_Desktop : null,
    value_Tablet: v_Tablet !== null && v_Tablet !== void 0 ? v_Tablet : null,
    value_Mobile: v_Mobile !== null && v_Mobile !== void 0 ? v_Mobile : null,
    currentDeviceValue
  };
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (getValueFromAttrsResponsives);

/***/ }),

/***/ "./src/utils/global-style.js":
/*!***********************************!*\
  !*** ./src/utils/global-style.js ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   convertToResponsiveStyle: () => (/* binding */ convertToResponsiveStyle),
/* harmony export */   createStyleTagWithGlobalStyleContent: () => (/* binding */ createStyleTagWithGlobalStyleContent),
/* harmony export */   isStyleTagAdded: () => (/* binding */ isStyleTagAdded),
/* harmony export */   removeOldStyleTag: () => (/* binding */ removeOldStyleTag),
/* harmony export */   renderGlobalStyle: () => (/* binding */ renderGlobalStyle)
/* harmony export */ });
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! . */ "./src/utils/index.js");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! lodash */ "lodash");
/* harmony import */ var lodash__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(lodash__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_api__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/api */ "@wordpress/api");
/* harmony import */ var _wordpress_api__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_api__WEBPACK_IMPORTED_MODULE_2__);



const convertToResponsiveStyle = () => {
  let responsiveJson = {
    'desktop': {
      'style': []
    },
    'tablet': {
      'breakpoint': '991px',
      'style': []
    },
    'mobile': {
      'breakpoint': '767px',
      'style': []
    }
  };
  let content = '';
  _wordpress_api__WEBPACK_IMPORTED_MODULE_2__.loadPromise.then(() => {
    const settings = new _wordpress_api__WEBPACK_IMPORTED_MODULE_2__.models.Settings();
    settings.fetch().then(response => {
      const typography = (0,lodash__WEBPACK_IMPORTED_MODULE_1__.head)(response.wcb_global_typography);
      const colors = response.wcb_global_colors;
      for (const selector in typography) {
        //styleContent += `${cssPrefix} ${selector}{${JSToCSS(typo[selector])}}`;
        const attrs = typography[selector];
        let selectorStyle = {
          [selector]: {}
        };
        responsiveJson['desktop']['style'].push(selectorStyle);
        responsiveJson['mobile']['style'].push(selectorStyle);
        responsiveJson['tablet']['style'].push(selectorStyle);
        for (const attrName in attrs) {
          if (attrName.includes('Tablet')) {} else if (attrName.includes('Mobile')) {} else {}
        }
      }
      return responsiveJson;
    });
  });
  return content;
};
const renderGlobalStyle = () => {
  setTimeout(() => {
    const _renderGlobalStyle = head => {
      if (head) {
        removeOldStyleTag(head);
        const style = createStyleTagWithGlobalStyleContent();
        head.appendChild(style);
      }
    };
    const headElement = (0,___WEBPACK_IMPORTED_MODULE_0__.getDocumentHead)();
    _renderGlobalStyle(headElement);
    if (headElement !== document.querySelector('head')) {
      _renderGlobalStyle(document.querySelector('head'));
    }
  }, 50);
};
const createStyleTagWithGlobalStyleContent = () => {
  let cssPrefix = '.woostify-block';
  if ((0,___WEBPACK_IMPORTED_MODULE_0__.isEditingPost)()) {
    cssPrefix = '.editor-styles-wrapper .woostify-block';
  }
  const style = document.createElement('style');
  style.classList.add('wcb-global-style');
  style.textContent = convertToResponsiveStyle();
  return style;
};
const removeOldStyleTag = (head = document.querySelector('head')) => {
  if (!isStyleTagAdded(head)) {
    return;
  }
  const oldTag = head.querySelector('.wcb-global-style');
  oldTag.remove();
};
const isStyleTagAdded = (head = document.querySelector('head')) => {
  return head.querySelector('.wcb-global-style');
};

/***/ }),

/***/ "./src/utils/index.js":
/*!****************************!*\
  !*** ./src/utils/index.js ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   JSToCSS: () => (/* binding */ JSToCSS),
/* harmony export */   capitalizeFirstLetter: () => (/* binding */ capitalizeFirstLetter),
/* harmony export */   convertToResponsiveStyle: () => (/* reexport safe */ _global_style__WEBPACK_IMPORTED_MODULE_2__.convertToResponsiveStyle),
/* harmony export */   createLinkTagWithGoogleFont: () => (/* reexport safe */ _font__WEBPACK_IMPORTED_MODULE_0__.createLinkTagWithGoogleFont),
/* harmony export */   createStyleTagWithGlobalStyleContent: () => (/* reexport safe */ _global_style__WEBPACK_IMPORTED_MODULE_2__.createStyleTagWithGlobalStyleContent),
/* harmony export */   getDocumentHead: () => (/* binding */ getDocumentHead),
/* harmony export */   getGoogleFontURL: () => (/* reexport safe */ _font__WEBPACK_IMPORTED_MODULE_0__.getGoogleFontURL),
/* harmony export */   isEditingContent: () => (/* binding */ isEditingContent),
/* harmony export */   isEditingPost: () => (/* binding */ isEditingPost),
/* harmony export */   isGoogleFontEnqueued: () => (/* reexport safe */ _font__WEBPACK_IMPORTED_MODULE_0__.isGoogleFontEnqueued),
/* harmony export */   isStyleTagAdded: () => (/* reexport safe */ _global_style__WEBPACK_IMPORTED_MODULE_2__.isStyleTagAdded),
/* harmony export */   isWebFont: () => (/* reexport safe */ _font__WEBPACK_IMPORTED_MODULE_0__.isWebFont),
/* harmony export */   loadGoogleFont: () => (/* reexport safe */ _font__WEBPACK_IMPORTED_MODULE_0__.loadGoogleFont),
/* harmony export */   removeOldStyleTag: () => (/* reexport safe */ _global_style__WEBPACK_IMPORTED_MODULE_2__.removeOldStyleTag),
/* harmony export */   renderGlobalStyle: () => (/* reexport safe */ _global_style__WEBPACK_IMPORTED_MODULE_2__.renderGlobalStyle),
/* harmony export */   wcbCreateColor: () => (/* reexport safe */ _color__WEBPACK_IMPORTED_MODULE_1__.wcbCreateColor),
/* harmony export */   wcbGetRgb: () => (/* reexport safe */ _color__WEBPACK_IMPORTED_MODULE_1__.wcbGetRgb)
/* harmony export */ });
/* harmony import */ var _font__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./font */ "./src/utils/font.ts");
/* harmony import */ var _color__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./color */ "./src/utils/color.js");
/* harmony import */ var _global_style__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./global-style */ "./src/utils/global-style.js");




/**
 * Capitalize the first letter in string
 * @param {*} string
 * @returns
 */
const capitalizeFirstLetter = string => {
  return string.charAt(0).toUpperCase() + string.slice(1);
};
const getDocumentHead = () => {
  if (isEditingContent()) {
    const iframe = document.querySelector('iframe[name="editor-canvas"]');
    const iframeHead = iframe?.contentDocument?.head || iframe?.contentWindow?.document?.head || null;
    if (iframeHead) {
      return iframeHead;
    }
  }
  return document.querySelector('head');
};
const isEditingContent = () => !!document.querySelector('iframe[name="editor-canvas"]');
const isEditingPost = () => {
  if (document.querySelector('.edit-post-visual-editor')) {
    return true;
  }
  return false;
};
const JSToCSS = JS => {
  let cssString = '';
  for (let objectKey in JS) {
    if (objectKey.includes('Unit')) {
      return;
    }
    let suffix = '';
    if (objectKey.includes('fontFamily')) {
      suffix = ', Sans-serif';
    }
    if (objectKey.includes('letterSpacing')) {
      suffix = 'px';
    }
    cssString += objectKey.replace(/([A-Z])/g, g => `-${g[0].toLowerCase()}`) + ': ' + JS[objectKey] + suffix + ';\n';
  }
  return cssString;
};

/***/ })

}]);
//# sourceMappingURL=src_block-testimonials-swiper_GlobalCss_tsx.js.map