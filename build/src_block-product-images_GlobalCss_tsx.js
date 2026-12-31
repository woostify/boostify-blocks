"use strict";
(globalThis["webpackChunkboostify_blocks"] = globalThis["webpackChunkboostify_blocks"] || []).push([["src_block-product-images_GlobalCss_tsx"],{

/***/ "./src/block-product-images/GlobalCss.tsx":
/*!************************************************!*\
  !*** ./src/block-product-images/GlobalCss.tsx ***!
  \************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _emotion_react__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @emotion/react */ "./node_modules/@emotion/react/dist/emotion-react.browser.esm.js");
/* harmony import */ var _block_container_getAdvanveStyles__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../block-container/getAdvanveStyles */ "./src/block-container/getAdvanveStyles.ts");
/* harmony import */ var _utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/getPaddingMarginStyles */ "./src/utils/getPaddingMarginStyles.ts");





/**
 * Per-block styles. Sizes and colors are CSS custom properties on the wrapper,
 * consumed by style.scss. Mirrors
 * includes/blocks/block-product-images/frontend.css.php.
 */
const GlobalCss = attrs => {
  const {
    uniqueId,
    style_image,
    style_thumbnail,
    style_dimension,
    advance_responsiveCondition,
    advance_zIndex,
    advance_motionEffect
  } = attrs;
  if (!uniqueId) return null;
  const WRAP = `.${uniqueId}[data-uniqueid=${uniqueId}]`;
  const vars = {
    "--wcb-pi-radius": style_image?.borderRadius || undefined,
    "--wcb-pi-thumb-width": style_thumbnail?.width || undefined,
    "--wcb-pi-thumb-radius": style_thumbnail?.borderRadius || undefined,
    "--wcb-pi-thumb-active-color": style_thumbnail?.activeBorderColor || undefined
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.Global, {
    styles: {
      [WRAP]: vars
    }
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.Global, {
    styles: (0,_utils_getPaddingMarginStyles__WEBPACK_IMPORTED_MODULE_2__["default"])({
      className: WRAP,
      padding: style_dimension?.dimension?.padding,
      margin: style_dimension?.dimension?.margin
    })
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_emotion_react__WEBPACK_IMPORTED_MODULE_3__.Global, {
    styles: (0,_block_container_getAdvanveStyles__WEBPACK_IMPORTED_MODULE_1__.getAdvanveDivWrapStyles)({
      advance_motionEffect,
      advance_responsiveCondition,
      advance_zIndex,
      className: WRAP,
      defaultDisplay: "block"
    })
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (react__WEBPACK_IMPORTED_MODULE_0___default().memo(GlobalCss));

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

/***/ })

}]);
//# sourceMappingURL=src_block-product-images_GlobalCss_tsx.js.map