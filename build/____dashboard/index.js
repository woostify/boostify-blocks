/******/ (() => { // webpackBootstrap
/******/ 	var __webpack_modules__ = ({

/***/ "./node_modules/@headlessui/react/dist/components/description/description.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/description/description.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Description: () => (/* binding */ b),
/* harmony export */   useDescriptions: () => (/* binding */ M)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _hooks_use_id_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/use-id.js */ "./node_modules/@headlessui/react/dist/hooks/use-id.js");
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
/* harmony import */ var _hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/use-sync-refs.js */ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js");
/* harmony import */ var _hooks_use_event_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
let d=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);function f(){let r=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(d);if(r===null){let t=new Error("You used a <Description /> component, but it is not inside a relevant parent.");throw Error.captureStackTrace&&Error.captureStackTrace(t,f),t}return r}function M(){let[r,t]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);return[r.length>0?r.join(" "):void 0,(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>function(e){let i=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_1__.useEvent)(s=>(t(o=>[...o,s]),()=>t(o=>{let p=o.slice(),c=p.indexOf(s);return c!==-1&&p.splice(c,1),p}))),n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({register:i,slot:e.slot,name:e.name,props:e.props}),[i,e.slot,e.name,e.props]);return react__WEBPACK_IMPORTED_MODULE_0__.createElement(d.Provider,{value:n},e.children)},[t])]}let S="p";function h(r,t){let a=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_2__.useId)(),{id:e=`headlessui-description-${a}`,...i}=r,n=f(),s=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_3__.useSyncRefs)(t);(0,_hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_4__.useIsoMorphicEffect)(()=>n.register(e),[e,n.register]);let o={ref:s,...n.props,id:e};return (0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.render)({ourProps:o,theirProps:i,slot:n.slot||{},defaultTag:S,name:n.name||"Description"})}let y=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.forwardRefWithAs)(h),b=Object.assign(y,{});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/dialog/dialog.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/dialog/dialog.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Dialog: () => (/* binding */ St)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_match_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../utils/match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
/* harmony import */ var _hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/use-sync-refs.js */ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js");
/* harmony import */ var _keyboard_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../keyboard.js */ "./node_modules/@headlessui/react/dist/components/keyboard.js");
/* harmony import */ var _utils_bugs_js__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! ../../utils/bugs.js */ "./node_modules/@headlessui/react/dist/utils/bugs.js");
/* harmony import */ var _hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/use-id.js */ "./node_modules/@headlessui/react/dist/hooks/use-id.js");
/* harmony import */ var _components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! ../../components/focus-trap/focus-trap.js */ "./node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js");
/* harmony import */ var _components_portal_portal_js__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! ../../components/portal/portal.js */ "./node_modules/@headlessui/react/dist/components/portal/portal.js");
/* harmony import */ var _internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! ../../internal/portal-force-root.js */ "./node_modules/@headlessui/react/dist/internal/portal-force-root.js");
/* harmony import */ var _description_description_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../description/description.js */ "./node_modules/@headlessui/react/dist/components/description/description.js");
/* harmony import */ var _internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../internal/open-closed.js */ "./node_modules/@headlessui/react/dist/internal/open-closed.js");
/* harmony import */ var _hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/use-server-handoff-complete.js */ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js");
/* harmony import */ var _internal_stack_context_js__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! ../../internal/stack-context.js */ "./node_modules/@headlessui/react/dist/internal/stack-context.js");
/* harmony import */ var _hooks_use_outside_click_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../hooks/use-outside-click.js */ "./node_modules/@headlessui/react/dist/hooks/use-outside-click.js");
/* harmony import */ var _hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/use-owner.js */ "./node_modules/@headlessui/react/dist/hooks/use-owner.js");
/* harmony import */ var _hooks_use_event_listener_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../hooks/use-event-listener.js */ "./node_modules/@headlessui/react/dist/hooks/use-event-listener.js");
/* harmony import */ var _internal_hidden_js__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! ../../internal/hidden.js */ "./node_modules/@headlessui/react/dist/internal/hidden.js");
/* harmony import */ var _hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
/* harmony import */ var _hooks_document_overflow_use_document_overflow_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/document-overflow/use-document-overflow.js */ "./node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js");
/* harmony import */ var _hooks_use_inert_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../hooks/use-inert.js */ "./node_modules/@headlessui/react/dist/hooks/use-inert.js");
var Se=(o=>(o[o.Open=0]="Open",o[o.Closed=1]="Closed",o))(Se||{}),Fe=(e=>(e[e.SetTitleId=0]="SetTitleId",e))(Fe||{});let ke={[0](t,e){return t.titleId===e.id?t:{...t,titleId:e.id}}},M=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);M.displayName="DialogContext";function S(t){let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(M);if(e===null){let o=new Error(`<${t} /> is missing a parent <Dialog /> component.`);throw Error.captureStackTrace&&Error.captureStackTrace(o,S),o}return e}function xe(t,e,o=()=>[document.body]){(0,_hooks_document_overflow_use_document_overflow_js__WEBPACK_IMPORTED_MODULE_1__.useDocumentOverflowLockedEffect)(t,e,s=>{var n;return{containers:[...(n=s.containers)!=null?n:[],o]}})}function _e(t,e){return (0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(e.type,ke,t,e)}let Me="div",He=_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.Features.RenderStrategy|_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.Features.Static;function Ie(t,e){let o=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__.useId)(),{id:s=`headlessui-dialog-${o}`,open:n,onClose:l,initialFocus:d,__demoMode:c=!1,...D}=t,[P,F]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0),i=(0,_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__.useOpenClosed)();n===void 0&&i!==null&&(n=(i&_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__.State.Open)===_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__.State.Open);let m=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),Q=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__.useSyncRefs)(m,e),y=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),p=(0,_hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_7__.useOwnerDocument)(m),U=t.hasOwnProperty("open")||i!==null,N=t.hasOwnProperty("onClose");if(!U&&!N)throw new Error("You have to provide an `open` and an `onClose` prop to the `Dialog` component.");if(!U)throw new Error("You provided an `onClose` prop to the `Dialog`, but forgot an `open` prop.");if(!N)throw new Error("You provided an `open` prop to the `Dialog`, but forgot an `onClose` prop.");if(typeof n!="boolean")throw new Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${n}`);if(typeof l!="function")throw new Error(`You provided an \`onClose\` prop to the \`Dialog\`, but the value is not a function. Received: ${l}`);let u=n?0:1,[E,Z]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useReducer)(_e,{titleId:null,descriptionId:null,panelRef:(0,react__WEBPACK_IMPORTED_MODULE_0__.createRef)()}),A=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)(()=>l(!1)),Y=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)(r=>Z({type:0,id:r})),k=(0,_hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_9__.useServerHandoffComplete)()?c?!1:u===0:!1,x=P>1,$=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(M)!==null,ee=x?"parent":"leaf",W=i!==null?(i&_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__.State.Closing)===_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_5__.State.Closing:!1,te=(()=>$||W?!1:k)(),oe=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(()=>{var r,f;return(f=Array.from((r=p==null?void 0:p.querySelectorAll("body > *"))!=null?r:[]).find(a=>a.id==="headlessui-portal-root"?!1:a.contains(y.current)&&a instanceof HTMLElement))!=null?f:null},[y]);(0,_hooks_use_inert_js__WEBPACK_IMPORTED_MODULE_10__.useInert)(oe,te);let re=(()=>x?!0:k)(),ne=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(()=>{var r,f;return(f=Array.from((r=p==null?void 0:p.querySelectorAll("[data-headlessui-portal]"))!=null?r:[]).find(a=>a.contains(y.current)&&a instanceof HTMLElement))!=null?f:null},[y]);(0,_hooks_use_inert_js__WEBPACK_IMPORTED_MODULE_10__.useInert)(ne,re);let H=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)(()=>{var f,a;return[...Array.from((f=p==null?void 0:p.querySelectorAll("html > *, body > *, [data-headlessui-portal]"))!=null?f:[]).filter(T=>!(T===document.body||T===document.head||!(T instanceof HTMLElement)||T.contains(y.current)||E.panelRef.current&&T.contains(E.panelRef.current))),(a=E.panelRef.current)!=null?a:m.current]}),le=(()=>!(!k||x))();(0,_hooks_use_outside_click_js__WEBPACK_IMPORTED_MODULE_11__.useOutsideClick)(()=>H(),A,le);let ae=(()=>!(x||u!==0))();(0,_hooks_use_event_listener_js__WEBPACK_IMPORTED_MODULE_12__.useEventListener)(p==null?void 0:p.defaultView,"keydown",r=>{ae&&(r.defaultPrevented||r.key===_keyboard_js__WEBPACK_IMPORTED_MODULE_13__.Keys.Escape&&(r.preventDefault(),r.stopPropagation(),A()))});let ie=(()=>!(W||u!==0||$))();xe(p,ie,H),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(u!==0||!m.current)return;let r=new ResizeObserver(f=>{for(let a of f){let T=a.target.getBoundingClientRect();T.x===0&&T.y===0&&T.width===0&&T.height===0&&A()}});return r.observe(m.current),()=>r.disconnect()},[u,m,A]);let[se,pe]=(0,_description_description_js__WEBPACK_IMPORTED_MODULE_14__.useDescriptions)(),de=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>[{dialogState:u,close:A,setTitleId:Y},E],[u,E,A,Y]),J=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({open:u===0}),[u]),ue={ref:Q,id:s,role:"dialog","aria-modal":u===0?!0:void 0,"aria-labelledby":E.titleId,"aria-describedby":se};return react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_stack_context_js__WEBPACK_IMPORTED_MODULE_15__.StackProvider,{type:"Dialog",enabled:u===0,element:m,onUpdate:(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)((r,f)=>{f==="Dialog"&&(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(r,{[_internal_stack_context_js__WEBPACK_IMPORTED_MODULE_15__.StackMessage.Add]:()=>F(a=>a+1),[_internal_stack_context_js__WEBPACK_IMPORTED_MODULE_15__.StackMessage.Remove]:()=>F(a=>a-1)})})},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_16__.ForcePortalRoot,{force:!0},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_portal_portal_js__WEBPACK_IMPORTED_MODULE_17__.Portal,null,react__WEBPACK_IMPORTED_MODULE_0__.createElement(M.Provider,{value:de},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_portal_portal_js__WEBPACK_IMPORTED_MODULE_17__.Portal.Group,{target:m},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_16__.ForcePortalRoot,{force:!1},react__WEBPACK_IMPORTED_MODULE_0__.createElement(pe,{slot:J,name:"Dialog.Description"},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__.FocusTrap,{initialFocus:d,containers:H,features:k?(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(ee,{parent:_components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__.FocusTrap.features.RestoreFocus,leaf:_components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__.FocusTrap.features.All&~_components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__.FocusTrap.features.FocusLock}):_components_focus_trap_focus_trap_js__WEBPACK_IMPORTED_MODULE_18__.FocusTrap.features.None},(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.render)({ourProps:ue,theirProps:D,slot:J,defaultTag:Me,features:He,visible:u===0,name:"Dialog"})))))))),react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_hidden_js__WEBPACK_IMPORTED_MODULE_19__.Hidden,{features:_internal_hidden_js__WEBPACK_IMPORTED_MODULE_19__.Features.Hidden,ref:y}))}let we="div";function Be(t,e){let o=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__.useId)(),{id:s=`headlessui-dialog-overlay-${o}`,...n}=t,[{dialogState:l,close:d}]=S("Dialog.Overlay"),c=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__.useSyncRefs)(e),D=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)(i=>{if(i.target===i.currentTarget){if((0,_utils_bugs_js__WEBPACK_IMPORTED_MODULE_20__.isDisabledReactIssue7711)(i.currentTarget))return i.preventDefault();i.preventDefault(),i.stopPropagation(),d()}}),P=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({open:l===0}),[l]);return (0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.render)({ourProps:{ref:c,id:s,"aria-hidden":!0,onClick:D},theirProps:n,slot:P,defaultTag:we,name:"Dialog.Overlay"})}let Ge="div";function Ue(t,e){let o=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__.useId)(),{id:s=`headlessui-dialog-backdrop-${o}`,...n}=t,[{dialogState:l},d]=S("Dialog.Backdrop"),c=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__.useSyncRefs)(e);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(d.panelRef.current===null)throw new Error("A <Dialog.Backdrop /> component is being used, but a <Dialog.Panel /> component is missing.")},[d.panelRef]);let D=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({open:l===0}),[l]);return react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_16__.ForcePortalRoot,{force:!0},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_components_portal_portal_js__WEBPACK_IMPORTED_MODULE_17__.Portal,null,(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.render)({ourProps:{ref:c,id:s,"aria-hidden":!0},theirProps:n,slot:D,defaultTag:Ge,name:"Dialog.Backdrop"})))}let Ne="div";function Ye(t,e){let o=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__.useId)(),{id:s=`headlessui-dialog-panel-${o}`,...n}=t,[{dialogState:l},d]=S("Dialog.Panel"),c=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__.useSyncRefs)(e,d.panelRef),D=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({open:l===0}),[l]),P=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_8__.useEvent)(i=>{i.stopPropagation()});return (0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.render)({ourProps:{ref:c,id:s,onClick:P},theirProps:n,slot:D,defaultTag:Ne,name:"Dialog.Panel"})}let $e="h2";function We(t,e){let o=(0,_hooks_use_id_js__WEBPACK_IMPORTED_MODULE_4__.useId)(),{id:s=`headlessui-dialog-title-${o}`,...n}=t,[{dialogState:l,setTitleId:d}]=S("Dialog.Title"),c=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_6__.useSyncRefs)(e);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>(d(s),()=>d(null)),[s,d]);let D=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({open:l===0}),[l]);return (0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.render)({ourProps:{ref:c,id:s},theirProps:n,slot:D,defaultTag:$e,name:"Dialog.Title"})}let Je=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.forwardRefWithAs)(Ie),Xe=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.forwardRefWithAs)(Ue),je=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.forwardRefWithAs)(Ye),Ke=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.forwardRefWithAs)(Be),Ve=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_3__.forwardRefWithAs)(We),St=Object.assign(Je,{Backdrop:Xe,Panel:je,Overlay:Ke,Title:Ve,Description:_description_description_js__WEBPACK_IMPORTED_MODULE_14__.Description});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js":
/*!*********************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/focus-trap/focus-trap.js ***!
  \*********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FocusTrap: () => (/* binding */ ye)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
/* harmony import */ var _hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/use-server-handoff-complete.js */ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js");
/* harmony import */ var _hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/use-sync-refs.js */ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js");
/* harmony import */ var _internal_hidden_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../internal/hidden.js */ "./node_modules/@headlessui/react/dist/internal/hidden.js");
/* harmony import */ var _utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../utils/focus-management.js */ "./node_modules/@headlessui/react/dist/utils/focus-management.js");
/* harmony import */ var _utils_match_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
/* harmony import */ var _hooks_use_event_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
/* harmony import */ var _hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/use-tab-direction.js */ "./node_modules/@headlessui/react/dist/hooks/use-tab-direction.js");
/* harmony import */ var _hooks_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../hooks/use-is-mounted.js */ "./node_modules/@headlessui/react/dist/hooks/use-is-mounted.js");
/* harmony import */ var _hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/use-owner.js */ "./node_modules/@headlessui/react/dist/hooks/use-owner.js");
/* harmony import */ var _hooks_use_event_listener_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../hooks/use-event-listener.js */ "./node_modules/@headlessui/react/dist/hooks/use-event-listener.js");
/* harmony import */ var _utils_micro_task_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/micro-task.js */ "./node_modules/@headlessui/react/dist/utils/micro-task.js");
/* harmony import */ var _hooks_use_watch_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../hooks/use-watch.js */ "./node_modules/@headlessui/react/dist/hooks/use-watch.js");
/* harmony import */ var _hooks_use_disposables_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/use-disposables.js */ "./node_modules/@headlessui/react/dist/hooks/use-disposables.js");
function P(t){if(!t)return new Set;if(typeof t=="function")return new Set(t());let n=new Set;for(let e of t.current)e.current instanceof HTMLElement&&n.add(e.current);return n}let J="div";var h=(r=>(r[r.None=1]="None",r[r.InitialFocus=2]="InitialFocus",r[r.TabLock=4]="TabLock",r[r.FocusLock=8]="FocusLock",r[r.RestoreFocus=16]="RestoreFocus",r[r.All=30]="All",r))(h||{});function X(t,n){let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),o=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_1__.useSyncRefs)(e,n),{initialFocus:u,containers:i,features:r=30,...l}=t;(0,_hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_2__.useServerHandoffComplete)()||(r=1);let m=(0,_hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_3__.useOwnerDocument)(e);Q({ownerDocument:m},Boolean(r&16));let c=Y({ownerDocument:m,container:e,initialFocus:u},Boolean(r&2));Z({ownerDocument:m,container:e,containers:i,previousActiveElement:c},Boolean(r&8));let v=(0,_hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__.useTabDirection)(),R=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_5__.useEvent)(s=>{let T=e.current;if(!T)return;(B=>B())(()=>{(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(v.current,{[_hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__.Direction.Forwards]:()=>{(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusIn)(T,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.First,{skipElements:[s.relatedTarget]})},[_hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__.Direction.Backwards]:()=>{(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusIn)(T,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.Last,{skipElements:[s.relatedTarget]})}})})}),_=(0,_hooks_use_disposables_js__WEBPACK_IMPORTED_MODULE_8__.useDisposables)(),H=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!1),j={ref:o,onKeyDown(s){s.key=="Tab"&&(H.current=!0,_.requestAnimationFrame(()=>{H.current=!1}))},onBlur(s){let T=P(i);e.current instanceof HTMLElement&&T.add(e.current);let E=s.relatedTarget;E instanceof HTMLElement&&E.dataset.headlessuiFocusGuard!=="true"&&(S(T,E)||(H.current?(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusIn)(e.current,(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(v.current,{[_hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__.Direction.Forwards]:()=>_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.Next,[_hooks_use_tab_direction_js__WEBPACK_IMPORTED_MODULE_4__.Direction.Backwards]:()=>_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.Previous})|_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.WrapAround,{relativeTo:s.target}):s.target instanceof HTMLElement&&(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(s.target)))}};return react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment,null,Boolean(r&4)&&react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_hidden_js__WEBPACK_IMPORTED_MODULE_9__.Hidden,{as:"button",type:"button","data-headlessui-focus-guard":!0,onFocus:R,features:_internal_hidden_js__WEBPACK_IMPORTED_MODULE_9__.Features.Focusable}),(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_10__.render)({ourProps:j,theirProps:l,defaultTag:J,name:"FocusTrap"}),Boolean(r&4)&&react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_hidden_js__WEBPACK_IMPORTED_MODULE_9__.Hidden,{as:"button",type:"button","data-headlessui-focus-guard":!0,onFocus:R,features:_internal_hidden_js__WEBPACK_IMPORTED_MODULE_9__.Features.Focusable}))}let z=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_10__.forwardRefWithAs)(X),ye=Object.assign(z,{features:h}),a=[];if(typeof window!="undefined"&&typeof document!="undefined"){let t=function(n){n.target instanceof HTMLElement&&n.target!==document.body&&a[0]!==n.target&&(a.unshift(n.target),a=a.filter(e=>e!=null&&e.isConnected),a.splice(10))};var handle=t;window.addEventListener("click",t,{capture:!0}),window.addEventListener("mousedown",t,{capture:!0}),window.addEventListener("focus",t,{capture:!0}),document.body.addEventListener("click",t,{capture:!0}),document.body.addEventListener("mousedown",t,{capture:!0}),document.body.addEventListener("focus",t,{capture:!0})}function D(t=!0){let n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(a.slice());return (0,_hooks_use_watch_js__WEBPACK_IMPORTED_MODULE_11__.useWatch)(([e],[o])=>{o===!0&&e===!1&&(0,_utils_micro_task_js__WEBPACK_IMPORTED_MODULE_12__.microTask)(()=>{n.current.splice(0)}),o===!1&&e===!0&&(n.current=a.slice())},[t,a,n]),(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_5__.useEvent)(()=>{var e;return(e=n.current.find(o=>o!=null&&o.isConnected))!=null?e:null})}function Q({ownerDocument:t},n){let e=D(n);(0,_hooks_use_watch_js__WEBPACK_IMPORTED_MODULE_11__.useWatch)(()=>{n||(t==null?void 0:t.activeElement)===(t==null?void 0:t.body)&&(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(e())},[n]);let o=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!1);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>(o.current=!1,()=>{o.current=!0,(0,_utils_micro_task_js__WEBPACK_IMPORTED_MODULE_12__.microTask)(()=>{o.current&&(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(e())})}),[])}function Y({ownerDocument:t,container:n,initialFocus:e},o){let u=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),i=(0,_hooks_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_13__.useIsMounted)();return (0,_hooks_use_watch_js__WEBPACK_IMPORTED_MODULE_11__.useWatch)(()=>{if(!o)return;let r=n.current;r&&(0,_utils_micro_task_js__WEBPACK_IMPORTED_MODULE_12__.microTask)(()=>{if(!i.current)return;let l=t==null?void 0:t.activeElement;if(e!=null&&e.current){if((e==null?void 0:e.current)===l){u.current=l;return}}else if(r.contains(l)){u.current=l;return}e!=null&&e.current?(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(e.current):(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusIn)(r,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.Focus.First)===_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.FocusResult.Error&&console.warn("There are no focusable elements inside the <FocusTrap />"),u.current=t==null?void 0:t.activeElement})},[o]),u}function Z({ownerDocument:t,container:n,containers:e,previousActiveElement:o},u){let i=(0,_hooks_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_13__.useIsMounted)();(0,_hooks_use_event_listener_js__WEBPACK_IMPORTED_MODULE_14__.useEventListener)(t==null?void 0:t.defaultView,"focus",r=>{if(!u||!i.current)return;let l=P(e);n.current instanceof HTMLElement&&l.add(n.current);let m=o.current;if(!m)return;let c=r.target;c&&c instanceof HTMLElement?S(l,c)?(o.current=c,(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(c)):(r.preventDefault(),r.stopPropagation(),(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(m)):(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_7__.focusElement)(o.current)},!0)}function S(t,n){for(let e of t)if(e.contains(n))return!0;return!1}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/keyboard.js":
/*!********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/keyboard.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Keys: () => (/* binding */ o)
/* harmony export */ });
var o=(r=>(r.Space=" ",r.Enter="Enter",r.Escape="Escape",r.Backspace="Backspace",r.Delete="Delete",r.ArrowLeft="ArrowLeft",r.ArrowUp="ArrowUp",r.ArrowRight="ArrowRight",r.ArrowDown="ArrowDown",r.Home="Home",r.End="End",r.PageUp="PageUp",r.PageDown="PageDown",r.Tab="Tab",r))(o||{});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/portal/portal.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/portal/portal.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Portal: () => (/* binding */ te)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
/* harmony import */ var _hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../internal/portal-force-root.js */ "./node_modules/@headlessui/react/dist/internal/portal-force-root.js");
/* harmony import */ var _hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../hooks/use-server-handoff-complete.js */ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js");
/* harmony import */ var _hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../hooks/use-sync-refs.js */ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js");
/* harmony import */ var _hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/use-owner.js */ "./node_modules/@headlessui/react/dist/hooks/use-owner.js");
/* harmony import */ var _utils_micro_task_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/micro-task.js */ "./node_modules/@headlessui/react/dist/utils/micro-task.js");
/* harmony import */ var _utils_env_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
function H(u){let a=(0,_internal_portal_force_root_js__WEBPACK_IMPORTED_MODULE_2__.usePortalRoot)(),o=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(c),e=(0,_hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_3__.useOwnerDocument)(u),[l,n]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(()=>{if(!a&&o!==null||_utils_env_js__WEBPACK_IMPORTED_MODULE_4__.env.isServer)return null;let t=e==null?void 0:e.getElementById("headlessui-portal-root");if(t)return t;if(e===null)return null;let r=e.createElement("div");return r.setAttribute("id","headlessui-portal-root"),e.body.appendChild(r)});return (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{l!==null&&(e!=null&&e.body.contains(l)||e==null||e.body.appendChild(l))},[l,e]),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{a||o!==null&&n(o.current)},[o,n,a]),l}let O=react__WEBPACK_IMPORTED_MODULE_0__.Fragment;function _(u,a){let o=u,e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),l=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_5__.useSyncRefs)((0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_5__.optionalRef)(p=>{e.current=p}),a),n=(0,_hooks_use_owner_js__WEBPACK_IMPORTED_MODULE_3__.useOwnerDocument)(e),t=H(e),[r]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(()=>{var p;return _utils_env_js__WEBPACK_IMPORTED_MODULE_4__.env.isServer?null:(p=n==null?void 0:n.createElement("div"))!=null?p:null}),y=(0,_hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_6__.useServerHandoffComplete)(),f=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!1);return (0,_hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_7__.useIsoMorphicEffect)(()=>{if(f.current=!1,!(!t||!r))return t.contains(r)||(r.setAttribute("data-headlessui-portal",""),t.appendChild(r)),()=>{f.current=!0,(0,_utils_micro_task_js__WEBPACK_IMPORTED_MODULE_8__.microTask)(()=>{var p;f.current&&(!t||!r||(r instanceof Node&&t.contains(r)&&t.removeChild(r),t.childNodes.length<=0&&((p=t.parentElement)==null||p.removeChild(t))))})}},[t,r]),y?!t||!r?null:(0,react_dom__WEBPACK_IMPORTED_MODULE_1__.createPortal)((0,_utils_render_js__WEBPACK_IMPORTED_MODULE_9__.render)({ourProps:{ref:l},theirProps:o,defaultTag:O,name:"Portal"}),r):null}let F=react__WEBPACK_IMPORTED_MODULE_0__.Fragment,c=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);function U(u,a){let{target:o,...e}=u,n={ref:(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_5__.useSyncRefs)(a)};return react__WEBPACK_IMPORTED_MODULE_0__.createElement(c.Provider,{value:o},(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_9__.render)({ourProps:n,theirProps:e,defaultTag:F,name:"Popover.Group"}))}let S=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_9__.forwardRefWithAs)(_),j=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_9__.forwardRefWithAs)(U),te=Object.assign(S,{Group:j});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/transitions/transition.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/transitions/transition.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Transition: () => (/* binding */ tt)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
/* harmony import */ var _internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ../../internal/open-closed.js */ "./node_modules/@headlessui/react/dist/internal/open-closed.js");
/* harmony import */ var _utils_match_js__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../../utils/match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
/* harmony import */ var _hooks_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../hooks/use-is-mounted.js */ "./node_modules/@headlessui/react/dist/hooks/use-is-mounted.js");
/* harmony import */ var _hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../../hooks/use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _hooks_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../hooks/use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
/* harmony import */ var _hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../hooks/use-server-handoff-complete.js */ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js");
/* harmony import */ var _hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/use-sync-refs.js */ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js");
/* harmony import */ var _hooks_use_transition_js__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ../../hooks/use-transition.js */ "./node_modules/@headlessui/react/dist/hooks/use-transition.js");
/* harmony import */ var _hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../hooks/use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
/* harmony import */ var _hooks_use_disposables_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../hooks/use-disposables.js */ "./node_modules/@headlessui/react/dist/hooks/use-disposables.js");
/* harmony import */ var _utils_class_names_js__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ../../utils/class-names.js */ "./node_modules/@headlessui/react/dist/utils/class-names.js");
/* harmony import */ var _utils_env_js__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ../../utils/env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
/* harmony import */ var _hooks_use_flags_js__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ../../hooks/use-flags.js */ "./node_modules/@headlessui/react/dist/hooks/use-flags.js");
function S(n=""){return n.split(" ").filter(t=>t.trim().length>1)}let A=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);A.displayName="TransitionContext";var Ee=(r=>(r.Visible="visible",r.Hidden="hidden",r))(Ee||{});function be(){let n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(A);if(n===null)throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return n}function Se(){let n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(I);if(n===null)throw new Error("A <Transition.Child /> is used but it is missing a parent <Transition /> or <Transition.Root />.");return n}let I=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);I.displayName="NestingContext";function _(n){return"children"in n?_(n.children):n.current.filter(({el:t})=>t.current!==null).filter(({state:t})=>t==="visible").length>0}function ne(n,t){let r=(0,_hooks_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(n),o=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]),y=(0,_hooks_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_2__.useIsMounted)(),N=(0,_hooks_use_disposables_js__WEBPACK_IMPORTED_MODULE_3__.useDisposables)(),p=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)((s,e=_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Hidden)=>{let a=o.current.findIndex(({el:i})=>i===s);a!==-1&&((0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(e,{[_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Unmount](){o.current.splice(a,1)},[_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Hidden](){o.current[a].state="hidden"}}),N.microTask(()=>{var i;!_(o)&&y.current&&((i=r.current)==null||i.call(r))}))}),x=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)(s=>{let e=o.current.find(({el:a})=>a===s);return e?e.state!=="visible"&&(e.state="visible"):o.current.push({el:s,state:"visible"}),()=>p(s,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Unmount)}),m=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]),c=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(Promise.resolve()),u=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({enter:[],leave:[],idle:[]}),h=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)((s,e,a)=>{m.current.splice(0),t&&(t.chains.current[e]=t.chains.current[e].filter(([i])=>i!==s)),t==null||t.chains.current[e].push([s,new Promise(i=>{m.current.push(i)})]),t==null||t.chains.current[e].push([s,new Promise(i=>{Promise.all(u.current[e].map(([l,T])=>T)).then(()=>i())})]),e==="enter"?c.current=c.current.then(()=>t==null?void 0:t.wait.current).then(()=>a(e)):a(e)}),v=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)((s,e,a)=>{Promise.all(u.current[e].splice(0).map(([i,l])=>l)).then(()=>{var i;(i=m.current.shift())==null||i()}).then(()=>a(e))});return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({children:o,register:x,unregister:p,onStart:h,onStop:v,wait:c,chains:u}),[x,p,o,h,v,u,c])}function xe(){}let Pe=["beforeEnter","afterEnter","beforeLeave","afterLeave"];function re(n){var r;let t={};for(let o of Pe)t[o]=(r=n[o])!=null?r:xe;return t}function Re(n){let t=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(re(n));return (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{t.current=re(n)},[n]),t}let ye="div",ie=_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.Features.RenderStrategy;function Ne(n,t){let{beforeEnter:r,afterEnter:o,beforeLeave:y,afterLeave:N,enter:p,enterFrom:x,enterTo:m,entered:c,leave:u,leaveFrom:h,leaveTo:v,...s}=n,e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),a=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_7__.useSyncRefs)(e,t),i=s.unmount?_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Unmount:_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Hidden,{show:l,appear:T,initial:se}=be(),[g,M]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(l?"visible":"hidden"),z=Se(),{register:F,unregister:L}=z,U=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>F(e),[F,e]),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(i===_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Hidden&&e.current){if(l&&g!=="visible"){M("visible");return}return (0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(g,{["hidden"]:()=>L(e),["visible"]:()=>F(e)})}},[g,e,F,L,l,i]);let j=(0,_hooks_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)({enter:S(p),enterFrom:S(x),enterTo:S(m),entered:S(c),leave:S(u),leaveFrom:S(h),leaveTo:S(v)}),w=Re({beforeEnter:r,afterEnter:o,beforeLeave:y,afterLeave:N}),k=(0,_hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_8__.useServerHandoffComplete)();(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(k&&g==="visible"&&e.current===null)throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?")},[e,g,k]);let G=se&&!T,ae=(()=>!k||G||U.current===l?"idle":l?"enter":"leave")(),H=(0,_hooks_use_flags_js__WEBPACK_IMPORTED_MODULE_9__.useFlags)(0),le=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)(C=>(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(C,{enter:()=>{H.addFlag(_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Opening),w.current.beforeEnter()},leave:()=>{H.addFlag(_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Closing),w.current.beforeLeave()},idle:()=>{}})),ue=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_4__.useEvent)(C=>(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(C,{enter:()=>{H.removeFlag(_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Opening),w.current.afterEnter()},leave:()=>{H.removeFlag(_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Closing),w.current.afterLeave()},idle:()=>{}})),O=ne(()=>{M("hidden"),L(e)},z);(0,_hooks_use_transition_js__WEBPACK_IMPORTED_MODULE_11__.useTransition)({container:e,classes:j,direction:ae,onStart:(0,_hooks_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(C=>{O.onStart(e,C,le)}),onStop:(0,_hooks_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(C=>{O.onStop(e,C,ue),C==="leave"&&!_(O)&&(M("hidden"),L(e))})}),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{G&&(i===_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.RenderStrategy.Hidden?U.current=null:U.current=l)},[l,G,g]);let B=s,Te={ref:a};return T&&l&&_utils_env_js__WEBPACK_IMPORTED_MODULE_12__.env.isServer&&(B={...B,className:(0,_utils_class_names_js__WEBPACK_IMPORTED_MODULE_13__.classNames)(s.className,...j.current.enter,...j.current.enterFrom)}),react__WEBPACK_IMPORTED_MODULE_0__.createElement(I.Provider,{value:O},react__WEBPACK_IMPORTED_MODULE_0__.createElement(_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.OpenClosedProvider,{value:(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_6__.match)(g,{["visible"]:_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Open,["hidden"]:_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Closed})|H.flags},(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.render)({ourProps:Te,theirProps:B,defaultTag:ye,features:ie,visible:g==="visible",name:"Transition.Child"})))}function He(n,t){let{show:r,appear:o=!1,unmount:y,...N}=n,p=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null),x=(0,_hooks_use_sync_refs_js__WEBPACK_IMPORTED_MODULE_7__.useSyncRefs)(p,t);(0,_hooks_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_8__.useServerHandoffComplete)();let m=(0,_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.useOpenClosed)();if(r===void 0&&m!==null&&(r=(m&_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Open)===_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.State.Open),![!0,!1].includes(r))throw new Error("A <Transition /> is used but it is missing a `show={true | false}` prop.");let[c,u]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(r?"visible":"hidden"),h=ne(()=>{u("hidden")}),[v,s]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(!0),e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([r]);(0,_hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_14__.useIsoMorphicEffect)(()=>{v!==!1&&e.current[e.current.length-1]!==r&&(e.current.push(r),s(!1))},[e,r]);let a=(0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>({show:r,appear:o,initial:v}),[r,o,v]);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(r)u("visible");else if(!_(h))u("hidden");else{let l=p.current;if(!l)return;let T=l.getBoundingClientRect();T.x===0&&T.y===0&&T.width===0&&T.height===0&&u("hidden")}},[r,h]);let i={unmount:y};return react__WEBPACK_IMPORTED_MODULE_0__.createElement(I.Provider,{value:h},react__WEBPACK_IMPORTED_MODULE_0__.createElement(A.Provider,{value:a},(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.render)({ourProps:{...i,as:react__WEBPACK_IMPORTED_MODULE_0__.Fragment,children:react__WEBPACK_IMPORTED_MODULE_0__.createElement(oe,{ref:x,...i,...N})},theirProps:{},defaultTag:react__WEBPACK_IMPORTED_MODULE_0__.Fragment,features:ie,visible:c==="visible",name:"Transition"})))}function De(n,t){let r=(0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(A)!==null,o=(0,_internal_open_closed_js__WEBPACK_IMPORTED_MODULE_10__.useOpenClosed)()!==null;return react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment,null,!r&&o?react__WEBPACK_IMPORTED_MODULE_0__.createElement(q,{ref:t,...n}):react__WEBPACK_IMPORTED_MODULE_0__.createElement(oe,{ref:t,...n}))}let q=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.forwardRefWithAs)(He),oe=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.forwardRefWithAs)(Ne),Fe=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_5__.forwardRefWithAs)(De),tt=Object.assign(q,{Child:Fe,Root:q});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/components/transitions/utils/transition.js":
/*!****************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/components/transitions/utils/transition.js ***!
  \****************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   transition: () => (/* binding */ y)
/* harmony export */ });
/* harmony import */ var _utils_once_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../utils/once.js */ "./node_modules/@headlessui/react/dist/utils/once.js");
/* harmony import */ var _utils_disposables_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../utils/disposables.js */ "./node_modules/@headlessui/react/dist/utils/disposables.js");
/* harmony import */ var _utils_match_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../utils/match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
function d(t,...e){t&&e.length>0&&t.classList.add(...e)}function v(t,...e){t&&e.length>0&&t.classList.remove(...e)}function F(t,e){let n=(0,_utils_disposables_js__WEBPACK_IMPORTED_MODULE_0__.disposables)();if(!t)return n.dispose;let{transitionDuration:m,transitionDelay:o}=getComputedStyle(t),[u,p]=[m,o].map(a=>{let[r=0]=a.split(",").filter(Boolean).map(i=>i.includes("ms")?parseFloat(i):parseFloat(i)*1e3).sort((i,f)=>f-i);return r}),l=u+p;if(l!==0){n.group(r=>{r.setTimeout(()=>{e(),r.dispose()},l),r.addEventListener(t,"transitionrun",i=>{i.target===i.currentTarget&&r.dispose()})});let a=n.addEventListener(t,"transitionend",r=>{r.target===r.currentTarget&&(e(),a())})}else e();return n.add(()=>e()),n.dispose}function y(t,e,n,m){let o=n?"enter":"leave",u=(0,_utils_disposables_js__WEBPACK_IMPORTED_MODULE_0__.disposables)(),p=m!==void 0?(0,_utils_once_js__WEBPACK_IMPORTED_MODULE_1__.once)(m):()=>{};o==="enter"&&(t.removeAttribute("hidden"),t.style.display="");let l=(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(o,{enter:()=>e.enter,leave:()=>e.leave}),a=(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(o,{enter:()=>e.enterTo,leave:()=>e.leaveTo}),r=(0,_utils_match_js__WEBPACK_IMPORTED_MODULE_2__.match)(o,{enter:()=>e.enterFrom,leave:()=>e.leaveFrom});return v(t,...e.enter,...e.enterTo,...e.enterFrom,...e.leave,...e.leaveFrom,...e.leaveTo,...e.entered),d(t,...l,...r),u.nextFrame(()=>{v(t,...r),d(t,...a),F(t,()=>(v(t,...l),d(t,...e.entered),p()))}),u.dispose}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js":
/*!*************************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js ***!
  \*************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   adjustScrollbarPadding: () => (/* binding */ c)
/* harmony export */ });
function c(){let o;return{before({doc:e}){var l;let n=e.documentElement;o=((l=e.defaultView)!=null?l:window).innerWidth-n.clientWidth},after({doc:e,d:n}){let t=e.documentElement,l=t.clientWidth-t.offsetWidth,r=o-l;n.style(t,"paddingRight",`${r}px`)}}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js":
/*!*******************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js ***!
  \*******************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   handleIOSLocking: () => (/* binding */ p)
/* harmony export */ });
/* harmony import */ var _utils_platform_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../utils/platform.js */ "./node_modules/@headlessui/react/dist/utils/platform.js");
function p(){if(!(0,_utils_platform_js__WEBPACK_IMPORTED_MODULE_0__.isIOS)())return{};let o;return{before(){o=window.pageYOffset},after({doc:r,d:l,meta:s}){function i(e){return s.containers.flatMap(t=>t()).some(t=>t.contains(e))}l.style(r.body,"marginTop",`-${o}px`),window.scrollTo(0,0);let n=null;l.addEventListener(r,"click",e=>{if(e.target instanceof HTMLElement)try{let t=e.target.closest("a");if(!t)return;let{hash:c}=new URL(t.href),a=r.querySelector(c);a&&!i(a)&&(n=a)}catch{}},!0),l.addEventListener(r,"touchmove",e=>{e.target instanceof HTMLElement&&!i(e.target)&&e.preventDefault()},{passive:!1}),l.add(()=>{window.scrollTo(0,window.pageYOffset+o),n&&n.isConnected&&(n.scrollIntoView({block:"nearest"}),n=null)})}}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   overflows: () => (/* binding */ a)
/* harmony export */ });
/* harmony import */ var _utils_disposables_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../utils/disposables.js */ "./node_modules/@headlessui/react/dist/utils/disposables.js");
/* harmony import */ var _utils_store_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../utils/store.js */ "./node_modules/@headlessui/react/dist/utils/store.js");
/* harmony import */ var _adjust_scrollbar_padding_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./adjust-scrollbar-padding.js */ "./node_modules/@headlessui/react/dist/hooks/document-overflow/adjust-scrollbar-padding.js");
/* harmony import */ var _handle_ios_locking_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./handle-ios-locking.js */ "./node_modules/@headlessui/react/dist/hooks/document-overflow/handle-ios-locking.js");
/* harmony import */ var _prevent_scroll_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./prevent-scroll.js */ "./node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js");
function m(e){let n={};for(let t of e)Object.assign(n,t(n));return n}let a=(0,_utils_store_js__WEBPACK_IMPORTED_MODULE_0__.createStore)(()=>new Map,{PUSH(e,n){var o;let t=(o=this.get(e))!=null?o:{doc:e,count:0,d:(0,_utils_disposables_js__WEBPACK_IMPORTED_MODULE_1__.disposables)(),meta:new Set};return t.count++,t.meta.add(n),this.set(e,t),this},POP(e,n){let t=this.get(e);return t&&(t.count--,t.meta.delete(n)),this},SCROLL_PREVENT({doc:e,d:n,meta:t}){let o={doc:e,d:n,meta:m(t)},c=[(0,_handle_ios_locking_js__WEBPACK_IMPORTED_MODULE_2__.handleIOSLocking)(),(0,_adjust_scrollbar_padding_js__WEBPACK_IMPORTED_MODULE_3__.adjustScrollbarPadding)(),(0,_prevent_scroll_js__WEBPACK_IMPORTED_MODULE_4__.preventScroll)()];c.forEach(({before:r})=>r==null?void 0:r(o)),c.forEach(({after:r})=>r==null?void 0:r(o))},SCROLL_ALLOW({d:e}){e.dispose()},TEARDOWN({doc:e}){this.delete(e)}});a.subscribe(()=>{let e=a.getSnapshot(),n=new Map;for(let[t]of e)n.set(t,t.documentElement.style.overflow);for(let t of e.values()){let o=n.get(t.doc)==="hidden",c=t.count!==0;(c&&!o||!c&&o)&&a.dispatch(t.count>0?"SCROLL_PREVENT":"SCROLL_ALLOW",t),t.count===0&&a.dispatch("TEARDOWN",t)}});


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js":
/*!***************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/document-overflow/prevent-scroll.js ***!
  \***************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   preventScroll: () => (/* binding */ l)
/* harmony export */ });
function l(){return{before({doc:e,d:o}){o.style(e.documentElement,"overflow","hidden")}}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js":
/*!**********************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/document-overflow/use-document-overflow.js ***!
  \**********************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useDocumentOverflowLockedEffect: () => (/* binding */ p)
/* harmony export */ });
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _hooks_use_store_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../hooks/use-store.js */ "./node_modules/@headlessui/react/dist/hooks/use-store.js");
/* harmony import */ var _overflow_store_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./overflow-store.js */ "./node_modules/@headlessui/react/dist/hooks/document-overflow/overflow-store.js");
function p(e,r,n){let f=(0,_hooks_use_store_js__WEBPACK_IMPORTED_MODULE_0__.useStore)(_overflow_store_js__WEBPACK_IMPORTED_MODULE_1__.overflows),o=e?f.get(e):void 0,i=o?o.count>0:!1;return (0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_2__.useIsoMorphicEffect)(()=>{if(!(!e||!r))return _overflow_store_js__WEBPACK_IMPORTED_MODULE_1__.overflows.dispatch("PUSH",e,n),()=>_overflow_store_js__WEBPACK_IMPORTED_MODULE_1__.overflows.dispatch("POP",e,n)},[r,e]),i}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-disposables.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-disposables.js ***!
  \**********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useDisposables: () => (/* binding */ p)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_disposables_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/disposables.js */ "./node_modules/@headlessui/react/dist/utils/disposables.js");
function p(){let[e]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_utils_disposables_js__WEBPACK_IMPORTED_MODULE_1__.disposables);return (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>()=>e.dispose(),[e]),e}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-document-event.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-document-event.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useDocumentEvent: () => (/* binding */ d)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
function d(e,r,n){let o=(0,_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(r);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{function t(u){o.current(u)}return document.addEventListener(e,t,n),()=>document.removeEventListener(e,t,n)},[e,n])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-event-listener.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-event-listener.js ***!
  \*************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useEventListener: () => (/* binding */ E)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
function E(n,e,a,t){let i=(0,_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(a);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{n=n!=null?n:window;function r(o){i.current(o)}return n.addEventListener(e,r,t),()=>n.removeEventListener(e,r,t)},[n,e,t])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-event.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-event.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useEvent: () => (/* binding */ o)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
let o=function(t){let e=(0,_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(t);return react__WEBPACK_IMPORTED_MODULE_0__.useCallback((...r)=>e.current(...r),[e])};


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-flags.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-flags.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useFlags: () => (/* binding */ b)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
function b(g=0){let[t,l]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(g),u=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(e=>l(a=>a|e),[t]),n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(e=>Boolean(t&e),[t]),o=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(e=>l(a=>a&~e),[l]),s=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(e=>l(a=>a^e),[l]);return{flags:t,addFlag:u,hasFlag:n,removeFlag:o,toggleFlag:s}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-id.js":
/*!*************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-id.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useId: () => (/* binding */ I)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-server-handoff-complete.js */ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js");
/* harmony import */ var _utils_env_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
var o;let I=(o=react__WEBPACK_IMPORTED_MODULE_0__.useId)!=null?o:function(){let n=(0,_use_server_handoff_complete_js__WEBPACK_IMPORTED_MODULE_1__.useServerHandoffComplete)(),[e,u]=react__WEBPACK_IMPORTED_MODULE_0__.useState(n?()=>_utils_env_js__WEBPACK_IMPORTED_MODULE_2__.env.nextId():null);return (0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_3__.useIsoMorphicEffect)(()=>{e===null&&u(_utils_env_js__WEBPACK_IMPORTED_MODULE_2__.env.nextId())},[e]),e!=null?""+e:void 0};


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-inert.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-inert.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useInert: () => (/* binding */ h)
/* harmony export */ });
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
let u=new Map,t=new Map;function h(r,l=!0){(0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_0__.useIsoMorphicEffect)(()=>{var o;if(!l)return;let e=typeof r=="function"?r():r.current;if(!e)return;function a(){var d;if(!e)return;let i=(d=t.get(e))!=null?d:1;if(i===1?t.delete(e):t.set(e,i-1),i!==1)return;let n=u.get(e);n&&(n["aria-hidden"]===null?e.removeAttribute("aria-hidden"):e.setAttribute("aria-hidden",n["aria-hidden"]),e.inert=n.inert,u.delete(e))}let f=(o=t.get(e))!=null?o:0;return t.set(e,f+1),f!==0||(u.set(e,{"aria-hidden":e.getAttribute("aria-hidden"),inert:e.inert}),e.setAttribute("aria-hidden","true"),e.inert=!0),a},[r,l])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-is-mounted.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-is-mounted.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useIsMounted: () => (/* binding */ f)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
function f(){let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!1);return (0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_1__.useIsoMorphicEffect)(()=>(e.current=!0,()=>{e.current=!1}),[]),e}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js":
/*!*****************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js ***!
  \*****************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useIsoMorphicEffect: () => (/* binding */ l)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_env_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
let l=(e,f)=>{_utils_env_js__WEBPACK_IMPORTED_MODULE_1__.env.isServer?(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(e,f):(0,react__WEBPACK_IMPORTED_MODULE_0__.useLayoutEffect)(e,f)};


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-latest-value.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useLatestValue: () => (/* binding */ s)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
function s(e){let r=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(e);return (0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_1__.useIsoMorphicEffect)(()=>{r.current=e},[e]),r}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-outside-click.js":
/*!************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-outside-click.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useOutsideClick: () => (/* binding */ L)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_focus_management_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/focus-management.js */ "./node_modules/@headlessui/react/dist/utils/focus-management.js");
/* harmony import */ var _use_document_event_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./use-document-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-document-event.js");
function L(m,E,c=!0){let i=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(!1);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{requestAnimationFrame(()=>{i.current=c})},[c]);function f(e,o){if(!i.current||e.defaultPrevented)return;let l=function r(t){return typeof t=="function"?r(t()):Array.isArray(t)||t instanceof Set?t:[t]}(m),n=o(e);if(n!==null&&n.getRootNode().contains(n)){for(let r of l){if(r===null)continue;let t=r instanceof HTMLElement?r:r.current;if(t!=null&&t.contains(n)||e.composed&&e.composedPath().includes(t))return}return!(0,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_1__.isFocusableElement)(n,_utils_focus_management_js__WEBPACK_IMPORTED_MODULE_1__.FocusableMode.Loose)&&n.tabIndex!==-1&&e.preventDefault(),E(e,n)}}let u=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);(0,_use_document_event_js__WEBPACK_IMPORTED_MODULE_2__.useDocumentEvent)("mousedown",e=>{var o,l;i.current&&(u.current=((l=(o=e.composedPath)==null?void 0:o.call(e))==null?void 0:l[0])||e.target)},!0),(0,_use_document_event_js__WEBPACK_IMPORTED_MODULE_2__.useDocumentEvent)("click",e=>{u.current&&(f(e,()=>u.current),u.current=null)},!0),(0,_use_document_event_js__WEBPACK_IMPORTED_MODULE_2__.useDocumentEvent)("blur",e=>f(e,()=>window.document.activeElement instanceof HTMLIFrameElement?window.document.activeElement:null),!0)}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-owner.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-owner.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useOwnerDocument: () => (/* binding */ n)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_owner_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/owner.js */ "./node_modules/@headlessui/react/dist/utils/owner.js");
function n(...e){return (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(()=>(0,_utils_owner_js__WEBPACK_IMPORTED_MODULE_1__.getOwnerDocument)(...e),[...e])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js":
/*!**********************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-server-handoff-complete.js ***!
  \**********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useServerHandoffComplete: () => (/* binding */ l)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _utils_env_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
function l(){let[e,f]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(_utils_env_js__WEBPACK_IMPORTED_MODULE_1__.env.isHandoffComplete);return e&&_utils_env_js__WEBPACK_IMPORTED_MODULE_1__.env.isHandoffComplete===!1&&f(!1),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{e!==!0&&f(!0)},[e]),(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>_utils_env_js__WEBPACK_IMPORTED_MODULE_1__.env.handoff(),[]),e}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-store.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-store.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useStore: () => (/* binding */ S)
/* harmony export */ });
/* harmony import */ var _use_sync_external_store_shim_index_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../use-sync-external-store-shim/index.js */ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/index.js");
function S(t){return (0,_use_sync_external_store_shim_index_js__WEBPACK_IMPORTED_MODULE_0__.useSyncExternalStore)(t.subscribe,t.getSnapshot,t.getSnapshot)}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js":
/*!********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-sync-refs.js ***!
  \********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   optionalRef: () => (/* binding */ T),
/* harmony export */   useSyncRefs: () => (/* binding */ y)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_event_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
let u=Symbol();function T(t,n=!0){return Object.assign(t,{[u]:n})}function y(...t){let n=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(t);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{n.current=t},[t]);let c=(0,_use_event_js__WEBPACK_IMPORTED_MODULE_1__.useEvent)(e=>{for(let o of n.current)o!=null&&(typeof o=="function"?o(e):o.current=e)});return t.every(e=>e==null||(e==null?void 0:e[u]))?void 0:c}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-tab-direction.js":
/*!************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-tab-direction.js ***!
  \************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Direction: () => (/* binding */ s),
/* harmony export */   useTabDirection: () => (/* binding */ n)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_window_event_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-window-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-window-event.js");
var s=(r=>(r[r.Forwards=0]="Forwards",r[r.Backwards=1]="Backwards",r))(s||{});function n(){let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(0);return (0,_use_window_event_js__WEBPACK_IMPORTED_MODULE_1__.useWindowEvent)("keydown",o=>{o.key==="Tab"&&(e.current=o.shiftKey?1:0)},!0),e}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-transition.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-transition.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useTransition: () => (/* binding */ D)
/* harmony export */ });
/* harmony import */ var _components_transitions_utils_transition_js__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../components/transitions/utils/transition.js */ "./node_modules/@headlessui/react/dist/components/transitions/utils/transition.js");
/* harmony import */ var _utils_disposables_js__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../utils/disposables.js */ "./node_modules/@headlessui/react/dist/utils/disposables.js");
/* harmony import */ var _use_disposables_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-disposables.js */ "./node_modules/@headlessui/react/dist/hooks/use-disposables.js");
/* harmony import */ var _use_is_mounted_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./use-is-mounted.js */ "./node_modules/@headlessui/react/dist/hooks/use-is-mounted.js");
/* harmony import */ var _use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _use_latest_value_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
function D({container:i,direction:t,classes:o,onStart:s,onStop:u}){let a=(0,_use_is_mounted_js__WEBPACK_IMPORTED_MODULE_0__.useIsMounted)(),c=(0,_use_disposables_js__WEBPACK_IMPORTED_MODULE_1__.useDisposables)(),r=(0,_use_latest_value_js__WEBPACK_IMPORTED_MODULE_2__.useLatestValue)(t);(0,_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_3__.useIsoMorphicEffect)(()=>{let e=(0,_utils_disposables_js__WEBPACK_IMPORTED_MODULE_4__.disposables)();c.add(e.dispose);let n=i.current;if(n&&r.current!=="idle"&&a.current)return e.dispose(),s.current(r.current),e.add((0,_components_transitions_utils_transition_js__WEBPACK_IMPORTED_MODULE_5__.transition)(n,o.current,r.current==="enter",()=>{e.dispose(),u.current(r.current)})),e.dispose},[t])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-watch.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-watch.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useWatch: () => (/* binding */ m)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_event_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
function m(u,t){let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]),r=(0,_use_event_js__WEBPACK_IMPORTED_MODULE_1__.useEvent)(u);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{let o=[...e.current];for(let[n,a]of t.entries())if(e.current[n]!==a){let l=r(t,o);return e.current=t,l}},[r,...t])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/hooks/use-window-event.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/hooks/use-window-event.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useWindowEvent: () => (/* binding */ s)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./use-latest-value.js */ "./node_modules/@headlessui/react/dist/hooks/use-latest-value.js");
function s(e,r,n){let o=(0,_use_latest_value_js__WEBPACK_IMPORTED_MODULE_1__.useLatestValue)(r);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{function t(i){o.current(i)}return window.addEventListener(e,t,n),()=>window.removeEventListener(e,t,n)},[e,n])}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/internal/hidden.js":
/*!****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/internal/hidden.js ***!
  \****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Features: () => (/* binding */ p),
/* harmony export */   Hidden: () => (/* binding */ c)
/* harmony export */ });
/* harmony import */ var _utils_render_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../utils/render.js */ "./node_modules/@headlessui/react/dist/utils/render.js");
let a="div";var p=(e=>(e[e.None=1]="None",e[e.Focusable=2]="Focusable",e[e.Hidden=4]="Hidden",e))(p||{});function s(t,o){let{features:n=1,...e}=t,d={ref:o,"aria-hidden":(n&2)===2?!0:void 0,style:{position:"fixed",top:1,left:1,width:1,height:0,padding:0,margin:-1,overflow:"hidden",clip:"rect(0, 0, 0, 0)",whiteSpace:"nowrap",borderWidth:"0",...(n&4)===4&&(n&2)!==2&&{display:"none"}}};return (0,_utils_render_js__WEBPACK_IMPORTED_MODULE_0__.render)({ourProps:d,theirProps:e,slot:{},defaultTag:a,name:"Hidden"})}let c=(0,_utils_render_js__WEBPACK_IMPORTED_MODULE_0__.forwardRefWithAs)(s);


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/internal/open-closed.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/internal/open-closed.js ***!
  \*********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   OpenClosedProvider: () => (/* binding */ c),
/* harmony export */   State: () => (/* binding */ d),
/* harmony export */   useOpenClosed: () => (/* binding */ C)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
let n=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(null);n.displayName="OpenClosedContext";var d=(e=>(e[e.Open=1]="Open",e[e.Closed=2]="Closed",e[e.Closing=4]="Closing",e[e.Opening=8]="Opening",e))(d||{});function C(){return (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(n)}function c({value:o,children:r}){return react__WEBPACK_IMPORTED_MODULE_0__.createElement(n.Provider,{value:o},r)}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/internal/portal-force-root.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/internal/portal-force-root.js ***!
  \***************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ForcePortalRoot: () => (/* binding */ P),
/* harmony export */   usePortalRoot: () => (/* binding */ l)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
let e=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(!1);function l(){return (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(e)}function P(o){return react__WEBPACK_IMPORTED_MODULE_0__.createElement(e.Provider,{value:o.force},o.children)}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/internal/stack-context.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/internal/stack-context.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   StackMessage: () => (/* binding */ s),
/* harmony export */   StackProvider: () => (/* binding */ M),
/* harmony export */   useStackContext: () => (/* binding */ x)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../hooks/use-iso-morphic-effect.js */ "./node_modules/@headlessui/react/dist/hooks/use-iso-morphic-effect.js");
/* harmony import */ var _hooks_use_event_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../hooks/use-event.js */ "./node_modules/@headlessui/react/dist/hooks/use-event.js");
let a=(0,react__WEBPACK_IMPORTED_MODULE_0__.createContext)(()=>{});a.displayName="StackContext";var s=(e=>(e[e.Add=0]="Add",e[e.Remove=1]="Remove",e))(s||{});function x(){return (0,react__WEBPACK_IMPORTED_MODULE_0__.useContext)(a)}function M({children:i,onUpdate:r,type:e,element:n,enabled:u}){let l=x(),o=(0,_hooks_use_event_js__WEBPACK_IMPORTED_MODULE_1__.useEvent)((...t)=>{r==null||r(...t),l(...t)});return (0,_hooks_use_iso_morphic_effect_js__WEBPACK_IMPORTED_MODULE_2__.useIsoMorphicEffect)(()=>{let t=u===void 0||u===!0;return t&&o(0,e,n),()=>{t&&o(1,e,n)}},[o,e,n,u]),react__WEBPACK_IMPORTED_MODULE_0__.createElement(a.Provider,{value:o},i)}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/index.js":
/*!***********************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/use-sync-external-store-shim/index.js ***!
  \***********************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
var react__WEBPACK_IMPORTED_MODULE_0___namespace_cache;
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useSyncExternalStore: () => (/* binding */ a)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _useSyncExternalStoreShimClient_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./useSyncExternalStoreShimClient.js */ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimClient.js");
/* harmony import */ var _useSyncExternalStoreShimServer_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./useSyncExternalStoreShimServer.js */ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimServer.js");
const r=typeof window!="undefined"&&typeof window.document!="undefined"&&typeof window.document.createElement!="undefined",s=!r,c=s?_useSyncExternalStoreShimServer_js__WEBPACK_IMPORTED_MODULE_1__.useSyncExternalStore:_useSyncExternalStoreShimClient_js__WEBPACK_IMPORTED_MODULE_2__.useSyncExternalStore,a="useSyncExternalStore" in /*#__PURE__*/ (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache || (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache = __webpack_require__.t(react__WEBPACK_IMPORTED_MODULE_0__, 2)))?(n=>n.useSyncExternalStore)(/*#__PURE__*/ (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache || (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache = __webpack_require__.t(react__WEBPACK_IMPORTED_MODULE_0__, 2)))):c;


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimClient.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimClient.js ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
var react__WEBPACK_IMPORTED_MODULE_0___namespace_cache;
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useSyncExternalStore: () => (/* binding */ y)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
function i(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}const d=typeof Object.is=="function"?Object.is:i,{useState:u,useEffect:h,useLayoutEffect:f,useDebugValue:p}=/*#__PURE__*/ (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache || (react__WEBPACK_IMPORTED_MODULE_0___namespace_cache = __webpack_require__.t(react__WEBPACK_IMPORTED_MODULE_0__, 2)));let S=!1,_=!1;function y(e,t,c){const a=t(),[{inst:n},o]=u({inst:{value:a,getSnapshot:t}});return f(()=>{n.value=a,n.getSnapshot=t,r(n)&&o({inst:n})},[e,a,t]),h(()=>(r(n)&&o({inst:n}),e(()=>{r(n)&&o({inst:n})})),[e]),p(a),a}function r(e){const t=e.getSnapshot,c=e.value;try{const a=t();return!d(c,a)}catch{return!0}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimServer.js":
/*!************************************************************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/use-sync-external-store-shim/useSyncExternalStoreShimServer.js ***!
  \************************************************************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useSyncExternalStore: () => (/* binding */ t)
/* harmony export */ });
function t(r,e,n){return e()}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/bugs.js":
/*!***********************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/bugs.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isDisabledReactIssue7711: () => (/* binding */ r)
/* harmony export */ });
function r(n){let e=n.parentElement,l=null;for(;e&&!(e instanceof HTMLFieldSetElement);)e instanceof HTMLLegendElement&&(l=e),e=e.parentElement;let t=(e==null?void 0:e.getAttribute("disabled"))==="";return t&&i(l)?!1:t}function i(n){if(!n)return!1;let e=n.previousElementSibling;for(;e!==null;){if(e instanceof HTMLLegendElement)return!1;e=e.previousElementSibling}return!0}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/class-names.js":
/*!******************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/class-names.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   classNames: () => (/* binding */ e)
/* harmony export */ });
function e(...n){return n.filter(Boolean).join(" ")}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/disposables.js":
/*!******************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/disposables.js ***!
  \******************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   disposables: () => (/* binding */ o)
/* harmony export */ });
/* harmony import */ var _micro_task_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./micro-task.js */ "./node_modules/@headlessui/react/dist/utils/micro-task.js");
function o(){let n=[],r={addEventListener(e,t,s,a){return e.addEventListener(t,s,a),r.add(()=>e.removeEventListener(t,s,a))},requestAnimationFrame(...e){let t=requestAnimationFrame(...e);return r.add(()=>cancelAnimationFrame(t))},nextFrame(...e){return r.requestAnimationFrame(()=>r.requestAnimationFrame(...e))},setTimeout(...e){let t=setTimeout(...e);return r.add(()=>clearTimeout(t))},microTask(...e){let t={current:!0};return (0,_micro_task_js__WEBPACK_IMPORTED_MODULE_0__.microTask)(()=>{t.current&&e[0]()}),r.add(()=>{t.current=!1})},style(e,t,s){let a=e.style.getPropertyValue(t);return Object.assign(e.style,{[t]:s}),this.add(()=>{Object.assign(e.style,{[t]:a})})},group(e){let t=o();return e(t),this.add(()=>t.dispose())},add(e){return n.push(e),()=>{let t=n.indexOf(e);if(t>=0)for(let s of n.splice(t,1))s()}},dispose(){for(let e of n.splice(0))e()}};return r}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/env.js":
/*!**********************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/env.js ***!
  \**********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   env: () => (/* binding */ s)
/* harmony export */ });
var i=Object.defineProperty;var d=(t,e,n)=>e in t?i(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var r=(t,e,n)=>(d(t,typeof e!="symbol"?e+"":e,n),n);class o{constructor(){r(this,"current",this.detect());r(this,"handoffState","pending");r(this,"currentId",0)}set(e){this.current!==e&&(this.handoffState="pending",this.currentId=0,this.current=e)}reset(){this.set(this.detect())}nextId(){return++this.currentId}get isServer(){return this.current==="server"}get isClient(){return this.current==="client"}detect(){return typeof window=="undefined"||typeof document=="undefined"?"server":"client"}handoff(){this.handoffState==="pending"&&(this.handoffState="complete")}get isHandoffComplete(){return this.handoffState==="complete"}}let s=new o;


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/focus-management.js":
/*!***********************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/focus-management.js ***!
  \***********************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Focus: () => (/* binding */ L),
/* harmony export */   FocusResult: () => (/* binding */ N),
/* harmony export */   FocusableMode: () => (/* binding */ F),
/* harmony export */   focusElement: () => (/* binding */ S),
/* harmony export */   focusFrom: () => (/* binding */ v),
/* harmony export */   focusIn: () => (/* binding */ I),
/* harmony export */   getFocusableElements: () => (/* binding */ E),
/* harmony export */   isFocusableElement: () => (/* binding */ h),
/* harmony export */   restoreFocusIfNecessary: () => (/* binding */ g),
/* harmony export */   sortByDomNode: () => (/* binding */ A)
/* harmony export */ });
/* harmony import */ var _disposables_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./disposables.js */ "./node_modules/@headlessui/react/dist/utils/disposables.js");
/* harmony import */ var _match_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
/* harmony import */ var _owner_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./owner.js */ "./node_modules/@headlessui/react/dist/utils/owner.js");
let f=["[contentEditable=true]","[tabindex]","a[href]","area[href]","button:not([disabled])","iframe","input:not([disabled])","select:not([disabled])","textarea:not([disabled])"].map(e=>`${e}:not([tabindex='-1'])`).join(",");var L=(r=>(r[r.First=1]="First",r[r.Previous=2]="Previous",r[r.Next=4]="Next",r[r.Last=8]="Last",r[r.WrapAround=16]="WrapAround",r[r.NoScroll=32]="NoScroll",r))(L||{}),N=(o=>(o[o.Error=0]="Error",o[o.Overflow=1]="Overflow",o[o.Success=2]="Success",o[o.Underflow=3]="Underflow",o))(N||{}),T=(n=>(n[n.Previous=-1]="Previous",n[n.Next=1]="Next",n))(T||{});function E(e=document.body){return e==null?[]:Array.from(e.querySelectorAll(f)).sort((t,n)=>Math.sign((t.tabIndex||Number.MAX_SAFE_INTEGER)-(n.tabIndex||Number.MAX_SAFE_INTEGER)))}var F=(n=>(n[n.Strict=0]="Strict",n[n.Loose=1]="Loose",n))(F||{});function h(e,t=0){var n;return e===((n=(0,_owner_js__WEBPACK_IMPORTED_MODULE_0__.getOwnerDocument)(e))==null?void 0:n.body)?!1:(0,_match_js__WEBPACK_IMPORTED_MODULE_1__.match)(t,{[0](){return e.matches(f)},[1](){let l=e;for(;l!==null;){if(l.matches(f))return!0;l=l.parentElement}return!1}})}function g(e){let t=(0,_owner_js__WEBPACK_IMPORTED_MODULE_0__.getOwnerDocument)(e);(0,_disposables_js__WEBPACK_IMPORTED_MODULE_2__.disposables)().nextFrame(()=>{t&&!h(t.activeElement,0)&&S(e)})}function S(e){e==null||e.focus({preventScroll:!0})}let H=["textarea","input"].join(",");function w(e){var t,n;return(n=(t=e==null?void 0:e.matches)==null?void 0:t.call(e,H))!=null?n:!1}function A(e,t=n=>n){return e.slice().sort((n,l)=>{let o=t(n),i=t(l);if(o===null||i===null)return 0;let r=o.compareDocumentPosition(i);return r&Node.DOCUMENT_POSITION_FOLLOWING?-1:r&Node.DOCUMENT_POSITION_PRECEDING?1:0})}function v(e,t){return I(E(),t,{relativeTo:e})}function I(e,t,{sorted:n=!0,relativeTo:l=null,skipElements:o=[]}={}){let i=Array.isArray(e)?e.length>0?e[0].ownerDocument:document:e.ownerDocument,r=Array.isArray(e)?n?A(e):e:E(e);o.length>0&&r.length>1&&(r=r.filter(s=>!o.includes(s))),l=l!=null?l:i.activeElement;let d=(()=>{if(t&5)return 1;if(t&10)return-1;throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),x=(()=>{if(t&1)return 0;if(t&2)return Math.max(0,r.indexOf(l))-1;if(t&4)return Math.max(0,r.indexOf(l))+1;if(t&8)return r.length-1;throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last")})(),p=t&32?{preventScroll:!0}:{},c=0,a=r.length,u;do{if(c>=a||c+a<=0)return 0;let s=x+c;if(t&16)s=(s+a)%a;else{if(s<0)return 3;if(s>=a)return 1}u=r[s],u==null||u.focus(p),c+=d}while(u!==i.activeElement);return t&6&&w(u)&&u.select(),u.hasAttribute("tabindex")||u.setAttribute("tabindex","0"),2}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/match.js":
/*!************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/match.js ***!
  \************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   match: () => (/* binding */ u)
/* harmony export */ });
function u(r,n,...a){if(r in n){let e=n[r];return typeof e=="function"?e(...a):e}let t=new Error(`Tried to handle "${r}" but there is no handler defined. Only defined handlers are: ${Object.keys(n).map(e=>`"${e}"`).join(", ")}.`);throw Error.captureStackTrace&&Error.captureStackTrace(t,u),t}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/micro-task.js":
/*!*****************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/micro-task.js ***!
  \*****************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   microTask: () => (/* binding */ t)
/* harmony export */ });
function t(e){typeof queueMicrotask=="function"?queueMicrotask(e):Promise.resolve().then(e).catch(o=>setTimeout(()=>{throw o}))}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/once.js":
/*!***********************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/once.js ***!
  \***********************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   once: () => (/* binding */ l)
/* harmony export */ });
function l(r){let e={called:!1};return(...t)=>{if(!e.called)return e.called=!0,r(...t)}}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/owner.js":
/*!************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/owner.js ***!
  \************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   getOwnerDocument: () => (/* binding */ e)
/* harmony export */ });
/* harmony import */ var _env_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./env.js */ "./node_modules/@headlessui/react/dist/utils/env.js");
function e(r){return _env_js__WEBPACK_IMPORTED_MODULE_0__.env.isServer?null:r instanceof Node?r.ownerDocument:r!=null&&r.hasOwnProperty("current")&&r.current instanceof Node?r.current.ownerDocument:document}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/platform.js":
/*!***************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/platform.js ***!
  \***************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   isAndroid: () => (/* binding */ i),
/* harmony export */   isIOS: () => (/* binding */ t),
/* harmony export */   isMobile: () => (/* binding */ n)
/* harmony export */ });
function t(){return/iPhone/gi.test(window.navigator.platform)||/Mac/gi.test(window.navigator.platform)&&window.navigator.maxTouchPoints>0}function i(){return/Android/gi.test(window.navigator.userAgent)}function n(){return t()||i()}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/render.js":
/*!*************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/render.js ***!
  \*************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   Features: () => (/* binding */ j),
/* harmony export */   RenderStrategy: () => (/* binding */ w),
/* harmony export */   compact: () => (/* binding */ P),
/* harmony export */   forwardRefWithAs: () => (/* binding */ L),
/* harmony export */   render: () => (/* binding */ D)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var _class_names_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./class-names.js */ "./node_modules/@headlessui/react/dist/utils/class-names.js");
/* harmony import */ var _match_js__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./match.js */ "./node_modules/@headlessui/react/dist/utils/match.js");
var j=(a=>(a[a.None=0]="None",a[a.RenderStrategy=1]="RenderStrategy",a[a.Static=2]="Static",a))(j||{}),w=(e=>(e[e.Unmount=0]="Unmount",e[e.Hidden=1]="Hidden",e))(w||{});function D({ourProps:r,theirProps:t,slot:e,defaultTag:a,features:s,visible:n=!0,name:l}){let o=h(t,r);if(n)return m(o,e,a,l);let f=s!=null?s:0;if(f&2){let{static:i=!1,...u}=o;if(i)return m(u,e,a,l)}if(f&1){let{unmount:i=!0,...u}=o;return (0,_match_js__WEBPACK_IMPORTED_MODULE_1__.match)(i?0:1,{[0](){return null},[1](){return m({...u,hidden:!0,style:{display:"none"}},e,a,l)}})}return m(o,e,a,l)}function m(r,t={},e,a){var y;let{as:s=e,children:n,refName:l="ref",...o}=g(r,["unmount","static"]),f=r.ref!==void 0?{[l]:r.ref}:{},i=typeof n=="function"?n(t):n;"className"in o&&o.className&&typeof o.className=="function"&&(o.className=o.className(t));let u={};if(t){let d=!1,c=[];for(let[p,F]of Object.entries(t))typeof F=="boolean"&&(d=!0),F===!0&&c.push(p);d&&(u["data-headlessui-state"]=c.join(" "))}if(s===react__WEBPACK_IMPORTED_MODULE_0__.Fragment&&Object.keys(P(o)).length>0){if(!(0,react__WEBPACK_IMPORTED_MODULE_0__.isValidElement)(i)||Array.isArray(i)&&i.length>1)throw new Error(['Passing props on "Fragment"!',"",`The current component <${a} /> is rendering a "Fragment".`,"However we need to passthrough the following props:",Object.keys(o).map(p=>`  - ${p}`).join(`
`),"","You can apply a few solutions:",['Add an `as="..."` prop, to ensure that we render an actual element instead of a "Fragment".',"Render a single element as the child so that we can forward the props onto that element."].map(p=>`  - ${p}`).join(`
`)].join(`
`));let d=(0,_class_names_js__WEBPACK_IMPORTED_MODULE_2__.classNames)((y=i.props)==null?void 0:y.className,o.className),c=d?{className:d}:{};return (0,react__WEBPACK_IMPORTED_MODULE_0__.cloneElement)(i,Object.assign({},h(i.props,P(g(o,["ref"]))),u,f,O(i.ref,f.ref),c))}return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(s,Object.assign({},g(o,["ref"]),s!==react__WEBPACK_IMPORTED_MODULE_0__.Fragment&&f,s!==react__WEBPACK_IMPORTED_MODULE_0__.Fragment&&u),i)}function O(...r){return{ref:r.every(t=>t==null)?void 0:t=>{for(let e of r)e!=null&&(typeof e=="function"?e(t):e.current=t)}}}function h(...r){var a;if(r.length===0)return{};if(r.length===1)return r[0];let t={},e={};for(let s of r)for(let n in s)n.startsWith("on")&&typeof s[n]=="function"?((a=e[n])!=null||(e[n]=[]),e[n].push(s[n])):t[n]=s[n];if(t.disabled||t["aria-disabled"])return Object.assign(t,Object.fromEntries(Object.keys(e).map(s=>[s,void 0])));for(let s in e)Object.assign(t,{[s](n,...l){let o=e[s];for(let f of o){if((n instanceof Event||(n==null?void 0:n.nativeEvent)instanceof Event)&&n.defaultPrevented)return;f(n,...l)}}});return t}function L(r){var t;return Object.assign((0,react__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(r),{displayName:(t=r.displayName)!=null?t:r.name})}function P(r){let t=Object.assign({},r);for(let e in t)t[e]===void 0&&delete t[e];return t}function g(r,t=[]){let e=Object.assign({},r);for(let a of t)a in e&&delete e[a];return e}


/***/ }),

/***/ "./node_modules/@headlessui/react/dist/utils/store.js":
/*!************************************************************!*\
  !*** ./node_modules/@headlessui/react/dist/utils/store.js ***!
  \************************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   createStore: () => (/* binding */ a)
/* harmony export */ });
function a(o,r){let t=o(),n=new Set;return{getSnapshot(){return t},subscribe(e){return n.add(e),()=>n.delete(e)},dispatch(e,...s){let i=r[e].call(t,...s);i&&(t=i,n.forEach(c=>c()))}}}


/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ArrowPathIcon.js":
/*!*******************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ArrowPathIcon.js ***!
  \*******************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ArrowPathIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
  }));
}

const ForwardRef = React.forwardRef(ArrowPathIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ArrowTopRightOnSquareIcon.js":
/*!*******************************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ArrowTopRightOnSquareIcon.js ***!
  \*******************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ArrowTopRightOnSquareIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
  }));
}

const ForwardRef = React.forwardRef(ArrowTopRightOnSquareIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/CheckIcon.js":
/*!***************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/CheckIcon.js ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function CheckIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M4.5 12.75l6 6 9-13.5"
  }));
}

const ForwardRef = React.forwardRef(CheckIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ChevronDownIcon.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ChevronDownIcon.js ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ChevronDownIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M19.5 8.25l-7.5 7.5-7.5-7.5"
  }));
}

const ForwardRef = React.forwardRef(ChevronDownIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ChevronLeftIcon.js":
/*!*********************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ChevronLeftIcon.js ***!
  \*********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ChevronLeftIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M15.75 19.5L8.25 12l7.5-7.5"
  }));
}

const ForwardRef = React.forwardRef(ChevronLeftIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ChevronRightIcon.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ChevronRightIcon.js ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ChevronRightIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M8.25 4.5l7.5 7.5-7.5 7.5"
  }));
}

const ForwardRef = React.forwardRef(ChevronRightIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ClipboardDocumentIcon.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ClipboardDocumentIcon.js ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ClipboardDocumentIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M8.25 7.5V6.108c0-1.135.845-2.098 1.976-2.192.373-.03.748-.057 1.123-.08M15.75 18H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08M15.75 18.75v-1.875a3.375 3.375 0 00-3.375-3.375h-1.5a1.125 1.125 0 01-1.125-1.125v-1.5A3.375 3.375 0 006.375 7.5H5.25m11.9-3.664A2.251 2.251 0 0015 2.25h-1.5a2.251 2.251 0 00-2.15 1.586m5.8 0c.065.21.1.433.1.664v.75h-6V4.5c0-.231.035-.454.1-.664M6.75 7.5H4.875c-.621 0-1.125.504-1.125 1.125v12c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V16.5a9 9 0 00-9-9z"
  }));
}

const ForwardRef = React.forwardRef(ClipboardDocumentIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/ComputerDesktopIcon.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/ComputerDesktopIcon.js ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function ComputerDesktopIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25"
  }));
}

const ForwardRef = React.forwardRef(ComputerDesktopIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/DevicePhoneMobileIcon.js":
/*!***************************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/DevicePhoneMobileIcon.js ***!
  \***************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function DevicePhoneMobileIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3"
  }));
}

const ForwardRef = React.forwardRef(DevicePhoneMobileIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/DeviceTabletIcon.js":
/*!**********************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/DeviceTabletIcon.js ***!
  \**********************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function DeviceTabletIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 002.25-2.25v-15a2.25 2.25 0 00-2.25-2.25H6.75A2.25 2.25 0 004.5 4.5v15a2.25 2.25 0 002.25 2.25z"
  }));
}

const ForwardRef = React.forwardRef(DeviceTabletIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/MagnifyingGlassIcon.js":
/*!*************************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/MagnifyingGlassIcon.js ***!
  \*************************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function MagnifyingGlassIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
  }));
}

const ForwardRef = React.forwardRef(MagnifyingGlassIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/@heroicons/react/24/outline/XMarkIcon.js":
/*!***************************************************************!*\
  !*** ./node_modules/@heroicons/react/24/outline/XMarkIcon.js ***!
  \***************************************************************/
/***/ ((module, __unused_webpack_exports, __webpack_require__) => {

const React = __webpack_require__(/*! react */ "react");

function XMarkIcon({
  title,
  titleId,
  ...props
}, svgRef) {
  return /*#__PURE__*/React.createElement("svg", Object.assign({
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24",
    strokeWidth: 1.5,
    stroke: "currentColor",
    "aria-hidden": "true",
    ref: svgRef,
    "aria-labelledby": titleId
  }, props), title ? /*#__PURE__*/React.createElement("title", {
    id: titleId
  }, title) : null, /*#__PURE__*/React.createElement("path", {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M6 18L18 6M6 6l12 12"
  }));
}

const ForwardRef = React.forwardRef(XMarkIcon);
module.exports = ForwardRef;

/***/ }),

/***/ "./node_modules/goober/dist/goober.modern.js":
/*!***************************************************!*\
  !*** ./node_modules/goober/dist/goober.modern.js ***!
  \***************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   css: () => (/* binding */ u),
/* harmony export */   extractCss: () => (/* binding */ r),
/* harmony export */   glob: () => (/* binding */ b),
/* harmony export */   keyframes: () => (/* binding */ h),
/* harmony export */   setup: () => (/* binding */ m),
/* harmony export */   styled: () => (/* binding */ j)
/* harmony export */ });
let e={data:""},t=t=>"object"==typeof window?((t?t.querySelector("#_goober"):window._goober)||Object.assign((t||document.head).appendChild(document.createElement("style")),{innerHTML:" ",id:"_goober"})).firstChild:t||e,r=e=>{let r=t(e),l=r.data;return r.data="",l},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,a=/\/\*[^]*?\*\/|  +/g,n=/\n+/g,o=(e,t)=>{let r="",l="",a="";for(let n in e){let c=e[n];"@"==n[0]?"i"==n[1]?r=n+" "+c+";":l+="f"==n[1]?o(c,n):n+"{"+o(c,"k"==n[1]?"":t)+"}":"object"==typeof c?l+=o(c,t?t.replace(/([^,])+/g,e=>n.replace(/(^:.*)|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):n):null!=c&&(n=/^--/.test(n)?n:n.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=o.p?o.p(n,c):n+":"+c+";")}return r+(t&&a?t+"{"+a+"}":a)+l},c={},s=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+s(e[r]);return t}return e},i=(e,t,r,i,p)=>{let u=s(e),d=c[u]||(c[u]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(u));if(!c[d]){let t=u!==e?e:(e=>{let t,r,o=[{}];for(;t=l.exec(e.replace(a,""));)t[4]?o.shift():t[3]?(r=t[3].replace(n," ").trim(),o.unshift(o[0][r]=o[0][r]||{})):o[0][t[1]]=t[2].replace(n," ").trim();return o[0]})(e);c[d]=o(p?{["@keyframes "+d]:t}:t,r?"":"."+d)}let f=r&&c.g?c.g:null;return r&&(c.g=c[d]),((e,t,r,l)=>{l?t.data=t.data.replace(l,e):-1===t.data.indexOf(e)&&(t.data=r?e+t.data:t.data+e)})(c[d],t,i,f),d},p=(e,t,r)=>e.reduce((e,l,a)=>{let n=t[a];if(n&&n.call){let e=n(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;n=t?"."+t:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(null==n?"":n)},"");function u(e){let r=this||{},l=e.call?e(r.p):e;return i(l.unshift?l.raw?p(l,[].slice.call(arguments,1),r.p):l.reduce((e,t)=>Object.assign(e,t&&t.call?t(r.p):t),{}):l,t(r.target),r.g,r.o,r.k)}let d,f,g,b=u.bind({g:1}),h=u.bind({k:1});function m(e,t,r,l){o.p=t,d=e,f=r,g=l}function j(e,t){let r=this||{};return function(){let l=arguments;function a(n,o){let c=Object.assign({},n),s=c.className||a.className;r.p=Object.assign({theme:f&&f()},c),r.o=/ *go\d+/.test(s),c.className=u.apply(r,l)+(s?" "+s:""),t&&(c.ref=o);let i=e;return e[0]&&(i=c.as||e,delete c.as),g&&i[0]&&g(c),d(i,c)}return t?t(a):a}}


/***/ }),

/***/ "./node_modules/react-hot-toast/dist/index.mjs":
/*!*****************************************************!*\
  !*** ./node_modules/react-hot-toast/dist/index.mjs ***!
  \*****************************************************/
/***/ ((__unused_webpack___webpack_module__, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CheckmarkIcon: () => (/* binding */ w),
/* harmony export */   ErrorIcon: () => (/* binding */ _),
/* harmony export */   LoaderIcon: () => (/* binding */ V),
/* harmony export */   ToastBar: () => (/* binding */ F),
/* harmony export */   ToastIcon: () => (/* binding */ M),
/* harmony export */   Toaster: () => (/* binding */ Ie),
/* harmony export */   "default": () => (/* binding */ _t),
/* harmony export */   resolveValue: () => (/* binding */ T),
/* harmony export */   toast: () => (/* binding */ n),
/* harmony export */   useToaster: () => (/* binding */ D),
/* harmony export */   useToasterStore: () => (/* binding */ I)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var goober__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! goober */ "./node_modules/goober/dist/goober.modern.js");
var W=e=>typeof e=="function",T=(e,t)=>W(e)?e(t):e;var U=(()=>{let e=0;return()=>(++e).toString()})(),b=(()=>{let e;return()=>{if(e===void 0&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})();var Q=20;var S=new Map,X=1e3,$=e=>{if(S.has(e))return;let t=setTimeout(()=>{S.delete(e),u({type:4,toastId:e})},X);S.set(e,t)},J=e=>{let t=S.get(e);t&&clearTimeout(t)},v=(e,t)=>{switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,Q)};case 1:return t.toast.id&&J(t.toast.id),{...e,toasts:e.toasts.map(r=>r.id===t.toast.id?{...r,...t.toast}:r)};case 2:let{toast:o}=t;return e.toasts.find(r=>r.id===o.id)?v(e,{type:1,toast:o}):v(e,{type:0,toast:o});case 3:let{toastId:s}=t;return s?$(s):e.toasts.forEach(r=>{$(r.id)}),{...e,toasts:e.toasts.map(r=>r.id===s||s===void 0?{...r,visible:!1}:r)};case 4:return t.toastId===void 0?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(r=>r.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let a=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(r=>({...r,pauseDuration:r.pauseDuration+a}))}}},A=[],P={toasts:[],pausedAt:void 0},u=e=>{P=v(P,e),A.forEach(t=>{t(P)})},Y={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},I=(e={})=>{let[t,o]=(0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(P);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>(A.push(o),()=>{let a=A.indexOf(o);a>-1&&A.splice(a,1)}),[t]);let s=t.toasts.map(a=>{var r,c;return{...e,...e[a.type],...a,duration:a.duration||((r=e[a.type])==null?void 0:r.duration)||(e==null?void 0:e.duration)||Y[a.type],style:{...e.style,...(c=e[a.type])==null?void 0:c.style,...a.style}}});return{...t,toasts:s}};var G=(e,t="blank",o)=>({createdAt:Date.now(),visible:!0,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...o,id:(o==null?void 0:o.id)||U()}),h=e=>(t,o)=>{let s=G(t,e,o);return u({type:2,toast:s}),s.id},n=(e,t)=>h("blank")(e,t);n.error=h("error");n.success=h("success");n.loading=h("loading");n.custom=h("custom");n.dismiss=e=>{u({type:3,toastId:e})};n.remove=e=>u({type:4,toastId:e});n.promise=(e,t,o)=>{let s=n.loading(t.loading,{...o,...o==null?void 0:o.loading});return e.then(a=>(n.success(T(t.success,a),{id:s,...o,...o==null?void 0:o.success}),a)).catch(a=>{n.error(T(t.error,a),{id:s,...o,...o==null?void 0:o.error})}),e};var Z=(e,t)=>{u({type:1,toast:{id:e,height:t}})},ee=()=>{u({type:5,time:Date.now()})},D=e=>{let{toasts:t,pausedAt:o}=I(e);(0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(()=>{if(o)return;let r=Date.now(),c=t.map(i=>{if(i.duration===1/0)return;let d=(i.duration||0)+i.pauseDuration-(r-i.createdAt);if(d<0){i.visible&&n.dismiss(i.id);return}return setTimeout(()=>n.dismiss(i.id),d)});return()=>{c.forEach(i=>i&&clearTimeout(i))}},[t,o]);let s=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(()=>{o&&u({type:6,time:Date.now()})},[o]),a=(0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((r,c)=>{let{reverseOrder:i=!1,gutter:d=8,defaultPosition:p}=c||{},g=t.filter(m=>(m.position||p)===(r.position||p)&&m.height),E=g.findIndex(m=>m.id===r.id),x=g.filter((m,R)=>R<E&&m.visible).length;return g.filter(m=>m.visible).slice(...i?[x+1]:[0,x]).reduce((m,R)=>m+(R.height||0)+d,0)},[t]);return{toasts:t,handlers:{updateHeight:Z,startPause:ee,endPause:s,calculateOffset:a}}};var oe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,re=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,se=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,_=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${oe} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${re} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${se} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`;var ne=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,V=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${ne} 1s linear infinite;
`;var pe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,de=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,w=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${pe} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${de} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`;var ue=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: absolute;
`,le=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Te=(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,fe=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Te} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,M=({toast:e})=>{let{icon:t,type:o,iconTheme:s}=e;return t!==void 0?typeof t=="string"?react__WEBPACK_IMPORTED_MODULE_0__.createElement(fe,null,t):t:o==="blank"?null:react__WEBPACK_IMPORTED_MODULE_0__.createElement(le,null,react__WEBPACK_IMPORTED_MODULE_0__.createElement(V,{...s}),o!=="loading"&&react__WEBPACK_IMPORTED_MODULE_0__.createElement(ue,null,o==="error"?react__WEBPACK_IMPORTED_MODULE_0__.createElement(_,{...s}):react__WEBPACK_IMPORTED_MODULE_0__.createElement(w,{...s})))};var ye=e=>`
0% {transform: translate3d(0,${e*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,ge=e=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${e*-150}%,-1px) scale(.6); opacity:0;}
`,he="0%{opacity:0;} 100%{opacity:1;}",xe="0%{opacity:1;} 100%{opacity:0;}",be=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Se=(0,goober__WEBPACK_IMPORTED_MODULE_1__.styled)("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,Ae=(e,t)=>{let s=e.includes("top")?1:-1,[a,r]=b()?[he,xe]:[ye(s),ge(s)];return{animation:t?`${(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)(a)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${(0,goober__WEBPACK_IMPORTED_MODULE_1__.keyframes)(r)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},F=react__WEBPACK_IMPORTED_MODULE_0__.memo(({toast:e,position:t,style:o,children:s})=>{let a=e.height?Ae(e.position||t||"top-center",e.visible):{opacity:0},r=react__WEBPACK_IMPORTED_MODULE_0__.createElement(M,{toast:e}),c=react__WEBPACK_IMPORTED_MODULE_0__.createElement(Se,{...e.ariaProps},T(e.message,e));return react__WEBPACK_IMPORTED_MODULE_0__.createElement(be,{className:e.className,style:{...a,...o,...e.style}},typeof s=="function"?s({icon:r,message:c}):react__WEBPACK_IMPORTED_MODULE_0__.createElement(react__WEBPACK_IMPORTED_MODULE_0__.Fragment,null,r,c))});(0,goober__WEBPACK_IMPORTED_MODULE_1__.setup)(react__WEBPACK_IMPORTED_MODULE_0__.createElement);var Ee=({id:e,className:t,style:o,onHeightUpdate:s,children:a})=>{let r=react__WEBPACK_IMPORTED_MODULE_0__.useCallback(c=>{if(c){let i=()=>{let d=c.getBoundingClientRect().height;s(e,d)};i(),new MutationObserver(i).observe(c,{subtree:!0,childList:!0,characterData:!0})}},[e,s]);return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{ref:r,className:t,style:o},a)},Re=(e,t)=>{let o=e.includes("top"),s=o?{top:0}:{bottom:0},a=e.includes("center")?{justifyContent:"center"}:e.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:b()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${t*(o?1:-1)}px)`,...s,...a}},ve=(0,goober__WEBPACK_IMPORTED_MODULE_1__.css)`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,O=16,Ie=({reverseOrder:e,position:t="top-center",toastOptions:o,gutter:s,children:a,containerStyle:r,containerClassName:c})=>{let{toasts:i,handlers:d}=D(o);return react__WEBPACK_IMPORTED_MODULE_0__.createElement("div",{style:{position:"fixed",zIndex:9999,top:O,left:O,right:O,bottom:O,pointerEvents:"none",...r},className:c,onMouseEnter:d.startPause,onMouseLeave:d.endPause},i.map(p=>{let g=p.position||t,E=d.calculateOffset(p,{reverseOrder:e,gutter:s,defaultPosition:t}),x=Re(g,E);return react__WEBPACK_IMPORTED_MODULE_0__.createElement(Ee,{id:p.id,key:p.id,onHeightUpdate:d.updateHeight,className:p.visible?ve:"",style:x},p.type==="custom"?T(p.message,p):a?a(p):react__WEBPACK_IMPORTED_MODULE_0__.createElement(F,{toast:p,position:g}))}))};var _t=n;
//# sourceMappingURL=index.mjs.map

/***/ }),

/***/ "./src/________.ts":
/*!*************************!*\
  !*** ./src/________.ts ***!
  \*************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES: () => (/* binding */ DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES),
/* harmony export */   ___boostify_blocks_global: () => (/* binding */ ___boostify_blocks_global)
/* harmony export */ });
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! jquery */ "jquery");
/* harmony import */ var jquery__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(jquery__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _styleEditor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./styleEditor */ "./src/styleEditor.ts");

// add editor styles for block spacing

const INIT_BOOSTIFYBLOCKS_GLOBAL_VARIABLES = {
  media_tablet: "768px",
  media_desktop: "1024px",
  reCAPTCHA_v3_secret_key: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI",
  reCAPTCHA_v3_site_key: "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe",
  reCAPTCHA_v2_site_key: "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe",
  reCAPTCHA_v2_secret_key: "6LeIxAcTAAAAAGG-vFI1TnRWxMZNFuojJ4WifJWe",
  // Used when picking a container for the first time, or when the container's contentWidth is not set.
  defaultContentWidth: window?.boostify_blocks_layout_global_settings?.contentSize || "",
  containerPadding: "10px",
  enableTemplatesButton: "true",
  enableCopyPasteStyles: "false",
  enableFileGeneration: "false",
  containerElementsGap: "10px",
  blocksEditorSpacing: "0px",
  buttonInheritFromTheme: "false",
  buttonTheme: {
    backgroundColor: window?.boostify_blocks_layout_global_settings?.buttonTheme?.backgroundColor || "#0073aa",
    backgroundColorHover: window?.boostify_blocks_layout_global_settings?.buttonTheme?.backgroundColorHover || "#3a3a3a",
    textColor: window?.boostify_blocks_layout_global_settings?.buttonTheme?.textColor || "#ffffff",
    textColorHover: window?.boostify_blocks_layout_global_settings?.buttonTheme?.textColorHover || "#ffffff",
    borderRadius: window?.boostify_blocks_layout_global_settings?.buttonTheme?.borderRadius || "50px"
  },
  site_visibility_mode: "disabled",
  site_visibility_page: "",
  site_visibility_page_title: "",
  site_visibility_template: "blank"
};
const DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES = {
  ...INIT_BOOSTIFYBLOCKS_GLOBAL_VARIABLES,
  ...(window.boostify_blocks_global_variables || {}),
  defaultContentWidth: window.boostify_blocks_global_variables?.defaultContentWidth || window.boostify_blocks_layout_global_settings?.contentSize
};
const onReady = cb => {
  if (window.wp?.domReady) {
    window.wp.domReady(cb);
  }
};
onReady(() => {
  (0,_styleEditor__WEBPACK_IMPORTED_MODULE_1__["default"])(DEMO_BOOSTIFYBLOCKS_GLOBAL_VARIABLES);
});
const ___boostify_blocks_global = 1;

/***/ }),

/***/ "./src/____dashboard/App.tsx":
/*!***********************************!*\
  !*** ./src/____dashboard/App.tsx ***!
  \***********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react-dom */ "react-dom");
/* harmony import */ var react_dom__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react_dom__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _components_Nav__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/Nav */ "./src/____dashboard/components/Nav.tsx");
/* harmony import */ var _components_overview_OverviewPage__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/overview/OverviewPage */ "./src/____dashboard/components/overview/OverviewPage.tsx");
/* harmony import */ var _components_blocks_BlocksPage__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/blocks/BlocksPage */ "./src/____dashboard/components/blocks/BlocksPage.tsx");
/* harmony import */ var _components_blocks_BlockDemoModal__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/blocks/BlockDemoModal */ "./src/____dashboard/components/blocks/BlockDemoModal.tsx");
/* harmony import */ var _components_settings_SettingsPage__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/settings/SettingsPage */ "./src/____dashboard/components/settings/SettingsPage.tsx");
/* harmony import */ var _components_common_SaveBar__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/common/SaveBar */ "./src/____dashboard/components/common/SaveBar.tsx");
/* harmony import */ var _components_common_NotifyMeModal__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ./components/common/NotifyMeModal */ "./src/____dashboard/components/common/NotifyMeModal.tsx");
/* harmony import */ var _hooks_useBlocksManager__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ./hooks/useBlocksManager */ "./src/____dashboard/hooks/useBlocksManager.ts");
/* harmony import */ var _hooks_useDashboardSettings__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! ./hooks/useDashboardSettings */ "./src/____dashboard/hooks/useDashboardSettings.ts");
/* harmony import */ var _hooks_useRemoteDemos__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! ./hooks/useRemoteDemos */ "./src/____dashboard/hooks/useRemoteDemos.ts");
/* harmony import */ var ___WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! ../________ */ "./src/________.ts");
















const EMPTY_REMOTE_PATTERNS = [];
const App = ({
  boostify_blocks_list = [],
  boostify_blocks_enable_disable_options = {},
  boostify_blocks_settings_options = {},
  boostify_blocks_layout_global_settings,
  boostify_blocks_meta
}) => {
  var _boostify_blocks_meta, _boostify_blocks_meta2;
  // Active Path Router
  const [currentPath, setCurrentPath] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => {
    const params = new URLSearchParams(window.location.search);
    const p = params.get("path");
    if (p === "blocks" || p === "settings" || p === "overview") {
      return p;
    }
    if (p === "welcome") {
      return "overview";
    }
    return "overview";
  });

  // Waitlist Pro subscription state
  const [isWaitlistSubscribed, setIsWaitlistSubscribed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => {
    return Boolean(boostify_blocks_meta?.isWaitlistSubscribed);
  });
  const [isNotifyModalOpen, setIsNotifyModalOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [notifyTargetTitle, setNotifyTargetTitle] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const handleOpenNotifyModal = title => {
    setNotifyTargetTitle(title || null);
    setIsNotifyModalOpen(true);
  };

  // Block Demo Modal state & cached fetch via useRemoteDemos
  const [demoTargetBlockId, setDemoTargetBlockId] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(null);
  const {
    remoteDemos,
    demosVersion,
    isDemosLoading,
    fetchRemoteDemos,
    ensureDemosLoaded
  } = (0,_hooks_useRemoteDemos__WEBPACK_IMPORTED_MODULE_13__.useRemoteDemos)();
  const handleOpenDemoModal = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(block => {
    setDemoTargetBlockId(block.id);
    ensureDemosLoaded();
  }, [ensureDemosLoaded]);

  // Sync path with URL history
  const handleChangePath = nextPath => {
    setCurrentPath(nextPath);
    const params = new URLSearchParams(window.location.search);
    params.set("path", nextPath);
    if (nextPath !== "settings") {
      params.delete("tab");
    }
    window.history.replaceState(null, "", `?${params.toString()}`);
  };
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const p = params.get("path");
      if (p === "blocks" || p === "settings" || p === "overview") {
        setCurrentPath(p);
      } else {
        setCurrentPath("overview");
      }
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Settings hook
  const settingsManager = (0,_hooks_useDashboardSettings__WEBPACK_IMPORTED_MODULE_12__.useDashboardSettings)({
    initSettings: boostify_blocks_settings_options
  });

  // Blocks hook
  const blocksManager = (0,_hooks_useBlocksManager__WEBPACK_IMPORTED_MODULE_11__.useBlocksManager)({
    initBlocks: boostify_blocks_list,
    initStatus: boostify_blocks_enable_disable_options,
    isDisplayConditionsEnabled: settingsManager.settings.enableDisplayConditions !== "false",
    onToggleDisplayConditions: enabled => {
      settingsManager.updateSetting("enableDisplayConditions", enabled ? "true" : "false");
    },
    showSample: (_boostify_blocks_meta = boostify_blocks_meta?.showSample) !== null && _boostify_blocks_meta !== void 0 ? _boostify_blocks_meta : true,
    demoBase: boostify_blocks_meta?.urls?.demoBase
  });

  // Unified dirty state across all tabs
  const [isBatchSaving, setIsBatchSaving] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const totalDirtyCount = blocksManager.dirtyCount + settingsManager.dirtyCount;
  const isSaving = isBatchSaving || blocksManager.isSaving || settingsManager.isSaving;

  // Warn user before leaving page or closing tab if unsaved changes exist
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handleBeforeUnload = e => {
      if (totalDirtyCount > 0) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", handleBeforeUnload);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [totalDirtyCount]);
  const handleSaveAll = async () => {
    if (isSaving || totalDirtyCount <= 0) {
      return;
    }
    setIsBatchSaving(true);
    const hasBlockChanges = blocksManager.dirtyCount > 0;
    const hasSettingChanges = settingsManager.dirtyCount > 0;
    let errorMsg;
    try {
      if (hasBlockChanges) {
        const blockRes = await blocksManager.saveChanges({
          silent: true
        });
        if (!blockRes.ok) {
          errorMsg = blockRes.error;
        }
      }
      if (!errorMsg && hasSettingChanges) {
        const settingRes = await settingsManager.saveChanges({
          silent: true
        });
        if (!settingRes.ok) {
          errorMsg = settingRes.error;
        }
      }
    } finally {
      setIsBatchSaving(false);
    }
    if (errorMsg) {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(errorMsg);
    } else if (currentPath === "blocks") {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Blocks settings saved successfully!", "boostify-blocks"));
    } else {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Settings saved successfully!", "boostify-blocks"));
    }
  };
  const handleDiscardAll = () => {
    if (isSaving || totalDirtyCount <= 0) {
      return;
    }
    if (blocksManager.dirtyCount > 0) {
      blocksManager.discardChanges({
        silent: true
      });
    }
    if (settingsManager.dirtyCount > 0) {
      settingsManager.discardChanges({
        silent: true
      });
    }
    (0,react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"])((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_2__.__)("Changes discarded.", "boostify-blocks"), {
      icon: "↩️"
    });
  };
  const demoBlock = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => demoTargetBlockId ? blocksManager.allUnifiedBlocks.find(b => b.id === demoTargetBlockId) || null : null, [demoTargetBlockId, blocksManager.allUnifiedBlocks]);
  const demoPatterns = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => demoBlock?.demoKey ? remoteDemos[demoBlock.demoKey] || EMPTY_REMOTE_PATTERNS : EMPTY_REMOTE_PATTERNS, [demoBlock?.demoKey, remoteDemos]);
  const demoBreakpoints = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const tablet = parseInt(String(settingsManager.settings?.media_tablet || "768"), 10) || 768;
    const desktop = parseInt(String(settingsManager.settings?.media_desktop || "1024"), 10) || 1024;
    return {
      tablet,
      desktop
    };
  }, [settingsManager.settings?.media_tablet, settingsManager.settings?.media_desktop]);
  const handleCloseDemoModal = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    setDemoTargetBlockId(null);
  }, []);
  const handleRefreshDemos = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    fetchRemoteDemos(true);
  }, [fetchRemoteDemos]);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-dashboard"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_Nav__WEBPACK_IMPORTED_MODULE_4__["default"], {
    currentPath: currentPath,
    onChangePath: handleChangePath,
    version: boostify_blocks_meta?.version,
    supportUrl: boostify_blocks_meta?.urls?.support
  }), currentPath === "overview" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_overview_OverviewPage__WEBPACK_IMPORTED_MODULE_5__["default"], {
    meta: boostify_blocks_meta,
    activeBlocksCount: blocksManager.activeCount,
    totalBlocksCount: blocksManager.totalRealCount,
    onGoToBlocks: () => handleChangePath("blocks"),
    isSubscribed: isWaitlistSubscribed,
    onSubscribed: () => setIsWaitlistSubscribed(true)
  }), currentPath === "blocks" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_blocks_BlocksPage__WEBPACK_IMPORTED_MODULE_6__["default"], {
    allUnifiedBlocks: blocksManager.allUnifiedBlocks,
    filteredBlocks: blocksManager.filteredBlocks,
    groupedFilteredBlocks: blocksManager.groupedFilteredBlocks,
    activeCount: blocksManager.activeCount,
    totalRealCount: blocksManager.totalRealCount,
    searchQuery: blocksManager.searchQuery,
    setSearchQuery: blocksManager.setSearchQuery,
    selectedCategory: blocksManager.selectedCategory,
    setSelectedCategory: blocksManager.setSelectedCategory,
    viewMode: blocksManager.viewMode,
    setViewMode: blocksManager.setViewMode,
    onToggle: blocksManager.toggleBlock,
    onBulkToggleCategory: blocksManager.toggleCategoryBlocks,
    onOpenDemo: handleOpenDemoModal,
    onNotifyMe: handleOpenNotifyModal,
    isSubscribed: isWaitlistSubscribed
  }), currentPath === "settings" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_settings_SettingsPage__WEBPACK_IMPORTED_MODULE_8__["default"], {
    settings: settingsManager.settings,
    dirtyKeys: settingsManager.dirtyKeys,
    onUpdateSetting: settingsManager.updateSetting,
    themeLayoutGlobal: boostify_blocks_layout_global_settings,
    showSample: (_boostify_blocks_meta2 = boostify_blocks_meta?.showSample) !== null && _boostify_blocks_meta2 !== void 0 ? _boostify_blocks_meta2 : true
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_blocks_BlockDemoModal__WEBPACK_IMPORTED_MODULE_7__["default"], {
    isOpen: !!demoBlock,
    block: demoBlock,
    remotePatterns: demoPatterns,
    demosVersion: demosVersion,
    breakpoints: demoBreakpoints,
    isLoading: isDemosLoading,
    onClose: handleCloseDemoModal,
    onRefresh: handleRefreshDemos,
    onToggleBlock: blocksManager.toggleBlock
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_common_NotifyMeModal__WEBPACK_IMPORTED_MODULE_10__["default"], {
    isOpen: isNotifyModalOpen,
    onClose: () => setIsNotifyModalOpen(false),
    blockTitle: notifyTargetTitle,
    isSubscribed: isWaitlistSubscribed,
    onSubscribed: () => setIsWaitlistSubscribed(true)
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_common_SaveBar__WEBPACK_IMPORTED_MODULE_9__["default"], {
    dirtyCount: totalDirtyCount,
    isSaving: isSaving,
    onSave: handleSaveAll,
    onDiscard: handleDiscardAll
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react_hot_toast__WEBPACK_IMPORTED_MODULE_3__.Toaster, {
    position: "bottom-center",
    containerClassName: "bb-toast-container",
    toastOptions: {
      className: "bb-toast",
      duration: 3000
    }
  }));
};

// Mount to DOM
const dashboardRoot = document.getElementById("boostify-blocks-dashboard-root");
if (dashboardRoot) {
  const rawProps = dashboardRoot.getAttribute("data-props");
  const props = rawProps ? JSON.parse(rawProps) : {};
  react_dom__WEBPACK_IMPORTED_MODULE_1__.render((0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(App, {
    ...props
  }), dashboardRoot);
}
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (App);

/***/ }),

/***/ "./src/____dashboard/components/FontMultiSelect.tsx":
/*!**********************************************************!*\
  !*** ./src/____dashboard/components/FontMultiSelect.tsx ***!
  \**********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/XMarkIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronDownIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _components_controls_WcbFontFamilyPicker_google_fonts_json__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../components/controls/WcbFontFamilyPicker/google-fonts.json */ "./src/components/controls/WcbFontFamilyPicker/google-fonts.json");





const ALL_FONTS = Object.keys(_components_controls_WcbFontFamilyPicker_google_fonts_json__WEBPACK_IMPORTED_MODULE_2__).sort((a, b) => a.localeCompare(b));
const FontMultiSelect = ({
  value,
  onChange
}) => {
  const [query, setQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [isOpen, setIsOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [highlighted, setHighlighted] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const containerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const inputRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const listRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const filtered = query.trim() === "" ? ALL_FONTS.filter(f => !value.includes(f)) : ALL_FONTS.filter(f => f.toLowerCase().includes(query.toLowerCase()) && !value.includes(f));
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setHighlighted(0);
  }, [query]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handler = e => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
        setQuery("");
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isOpen && listRef.current) {
      const item = listRef.current.children[highlighted];
      item?.scrollIntoView({
        block: "nearest"
      });
    }
  }, [highlighted, isOpen]);
  const addFont = font => {
    if (!font || value.includes(font)) return;
    onChange([...value, font]);
    setQuery("");
    inputRef.current?.focus();
  };
  const removeFont = font => {
    onChange(value.filter(f => f !== font));
  };
  const clearAll = () => {
    onChange([]);
    setQuery("");
    inputRef.current?.focus();
  };
  const handleKeyDown = e => {
    if (!isOpen && e.key !== "Escape") {
      setIsOpen(true);
    }
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlighted(h => Math.min(h + 1, filtered.length - 1));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlighted(h => Math.max(h - 1, 0));
        break;
      case "Enter":
        e.preventDefault();
        if (filtered[highlighted]) addFont(filtered[highlighted]);
        break;
      case "Backspace":
        if (query === "" && value.length > 0) {
          removeFont(value[value.length - 1]);
        }
        break;
      case "Escape":
        setIsOpen(false);
        setQuery("");
        break;
    }
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: containerRef,
    className: `bb-font-select-wrap ${isOpen ? "is-open" : ""}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-input-box",
    onClick: () => {
      inputRef.current?.focus();
      setIsOpen(true);
    }
  }, value.map(font => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    key: font,
    className: "bb-font-pill"
  }, font, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onMouseDown: e => {
      e.preventDefault();
      removeFont(font);
    },
    className: "bb-font-pill-remove",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Remove font", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__, {
    className: "bb-icon-sm"
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    ref: inputRef,
    type: "text",
    value: query,
    onChange: e => {
      setQuery(e.target.value);
      setIsOpen(true);
    },
    onFocus: () => setIsOpen(true),
    onKeyDown: handleKeyDown,
    placeholder: value.length === 0 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Search Google Fonts…", "boostify-blocks") : "",
    className: "bb-font-search-input"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-actions"
  }, value.length > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onMouseDown: e => {
      e.preventDefault();
      clearAll();
    },
    className: "bb-font-action-btn",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear all", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__, {
    className: "bb-icon-md"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onMouseDown: e => {
      e.preventDefault();
      setIsOpen(o => !o);
      if (!isOpen) inputRef.current?.focus();
    },
    className: "bb-font-action-btn",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Toggle font list", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__, {
    className: `bb-font-chevron ${isOpen ? "is-open" : ""}`
  })))), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-dropdown"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    ref: listRef,
    className: "bb-font-list"
  }, filtered.length === 0 ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    className: "bb-font-empty"
  }, value.length === ALL_FONTS.length ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("All fonts selected", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("No fonts match", "boostify-blocks")) : filtered.map((font, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: font,
    onMouseDown: e => {
      e.preventDefault();
      addFont(font);
    },
    onMouseEnter: () => setHighlighted(idx),
    className: `bb-font-item ${idx === highlighted ? "is-highlighted" : ""}`
  }, font))), filtered.length > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-footer"
  }, filtered.length, " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("fonts available", "boostify-blocks"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FontMultiSelect);

/***/ }),

/***/ "./src/____dashboard/components/Nav.tsx":
/*!**********************************************!*\
  !*** ./src/____dashboard/components/Nav.tsx ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   NAV_PAGES: () => (/* binding */ NAV_PAGES),
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _components_Logo__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../components/Logo */ "./src/components/Logo.tsx");
/* harmony import */ var _data_constants__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../data/constants */ "./src/____dashboard/data/constants.ts");






const NAV_PAGES = [{
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Overview", "boostify-blocks"),
  path: "overview"
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Blocks", "boostify-blocks"),
  path: "blocks"
}, {
  name: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Settings", "boostify-blocks"),
  path: "settings"
}];
const Nav = ({
  currentPath,
  onChangePath,
  version,
  supportUrl = _data_constants__WEBPACK_IMPORTED_MODULE_4__.DEFAULT_URLS.support
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("header", {
    className: "bb-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-nav-wrapper"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-nav-top-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-brand"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: "?page=boostify-blocks-settings",
    className: "bb-brand-link"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_components_Logo__WEBPACK_IMPORTED_MODULE_3__["default"], {
    className: "w-[30px] h-[30px] sm:w-[34px] sm:h-[34px] block flex-shrink-0"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-brand-title"
  }, "Boostify Blocks")), version && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-version-tag"
  }, "v", version)), supportUrl && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-nav-support-mobile"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "support_agent",
    size: 18
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Support", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("nav", {
    className: "bb-nav-tabs"
  }, NAV_PAGES.map(t => {
    const isActive = currentPath === t.path;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: t.path,
      type: "button",
      onClick: () => onChangePath(t.path),
      className: `bb-nav-tab-btn ${isActive ? "is-active" : ""}`
    }, t.name);
  })), supportUrl && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-nav-support-desktop"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: supportUrl,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-support-link"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "support_agent",
    size: 19
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Support", "boostify-blocks"))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Nav);

/***/ }),

/***/ "./src/____dashboard/components/SettingsPageSiteVisibility.tsx":
/*!*********************************************************************!*\
  !*** ./src/____dashboard/components/SettingsPageSiteVisibility.tsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronDownIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/MagnifyingGlassIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/CheckIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../utils/ajax */ "./src/____dashboard/utils/ajax.ts");





const SettingsPageSiteVisibility = ({
  allSettings,
  onChange,
  showComingSoon = true,
  showMaintenance = true
}) => {
  const [pages, setPages] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)([]);
  const [isLoadingPages, setIsLoadingPages] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isOpenDropdown, setIsOpenDropdown] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [searchTerm, setSearchTerm] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const currentMode = allSettings.site_visibility_mode || "disabled";
  const currentPageId = String(allSettings.site_visibility_page || "");
  const [selectedPageInfo, setSelectedPageInfo] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => {
    if (currentPageId && allSettings?.site_visibility_page_title) {
      return {
        value: currentPageId,
        label: allSettings.site_visibility_page_title
      };
    }
    return null;
  });

  // Keep local page info synchronized if settings are discarded or changed externally
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!currentPageId) {
      setSelectedPageInfo(null);
      return;
    }
    if (selectedPageInfo && String(selectedPageInfo.value) === currentPageId) {
      return;
    }
    const matched = pages.find(p => String(p.value) === currentPageId);
    if (matched) {
      setSelectedPageInfo(matched);
    } else if (allSettings?.site_visibility_page_title) {
      setSelectedPageInfo({
        value: currentPageId,
        label: allSettings.site_visibility_page_title
      });
    } else {
      setSelectedPageInfo(null);
    }
  }, [currentPageId, allSettings?.site_visibility_page_title, pages, selectedPageInfo]);
  const dropdownRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const searchInputRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const currentPageIdRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(currentPageId);
  currentPageIdRef.current = currentPageId;
  const searchTimerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const enableComingSoonModeStatus = currentMode === "comingsoon";
  const enableMaintenanceModeStatus = currentMode === "maintenance";

  // Close dropdown when clicking outside
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const handleClickOutside = event => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpenDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      if (searchTimerRef.current) {
        clearTimeout(searchTimerRef.current);
      }
    };
  }, []);

  // Focus search input when dropdown opens
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isOpenDropdown && searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, [isOpenDropdown]);
  const fetchPages = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((searchKeyword = "") => {
    setIsLoadingPages(true);
    (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_2__.postAjax)({
      action: "boostify_blocks_search_pages",
      data: {
        keyword: searchKeyword
      },
      timeout: 10000
    }).then(response => {
      setIsLoadingPages(false);
      if (response && response.success && Array.isArray(response.data)) {
        setPages(response.data);
        const activePageId = currentPageIdRef.current;
        if (activePageId) {
          const found = response.data.find(p => String(p.value) === String(activePageId));
          if (found) {
            setSelectedPageInfo(found);
          }
        }
      }
    }).catch(() => {
      setIsLoadingPages(false);
    });
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    fetchPages();
  }, [fetchPages]);
  const handleSearchChange = e => {
    const val = e.target.value;
    setSearchTerm(val);
    if (searchTimerRef.current) {
      clearTimeout(searchTimerRef.current);
    }
    searchTimerRef.current = setTimeout(() => {
      fetchPages(val);
    }, 300);
  };
  const updateVisibilityMode = mode => {
    let nextMode;
    if (currentMode === mode) {
      nextMode = "disabled";
    } else {
      nextMode = mode;
    }
    onChange({
      ...allSettings,
      site_visibility_mode: nextMode
    });
  };
  const updateSelectedPage = page => {
    setSelectedPageInfo(page);
    setIsOpenDropdown(false);
    setSearchTerm("");
    onChange({
      ...allSettings,
      site_visibility_page: page.value,
      site_visibility_page_title: page.label
    });
  };
  const selectedPageLabel = currentPageId ? (selectedPageInfo && String(selectedPageInfo.value) === currentPageId ? selectedPageInfo.label : "") || pages.find(p => String(p.value) === currentPageId)?.label || allSettings?.site_visibility_page_title || "" : "";
  const renderSelectComponent = () => {
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      ref: dropdownRef,
      className: "bb-visibility-select-wrap",
      onKeyDown: e => {
        if (e.key === "Escape") {
          setIsOpenDropdown(false);
        }
      }
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      type: "button",
      "aria-expanded": isOpenDropdown,
      onClick: () => {
        const nextState = !isOpenDropdown;
        setIsOpenDropdown(nextState);
        if (nextState && pages.length === 0) {
          fetchPages();
        }
      },
      className: "bb-visibility-trigger"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: `bb-visibility-trigger-text ${selectedPageLabel ? "is-selected" : "is-placeholder"}`
    }, selectedPageLabel || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Select the page you want", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__, {
      className: `bb-visibility-trigger-icon ${isOpenDropdown ? "is-open" : ""}`,
      "aria-hidden": "true"
    })), isOpenDropdown && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-visibility-dropdown"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-visibility-search-row"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__, {
      className: "bb-visibility-search-icon"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
      ref: searchInputRef,
      type: "text",
      value: searchTerm,
      onChange: handleSearchChange,
      placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Search pages...", "boostify-blocks"),
      className: "bb-visibility-search-input"
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-visibility-list"
    }, isLoadingPages ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-visibility-status-msg"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Loading pages...", "boostify-blocks")) : pages.length === 0 ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-visibility-status-msg"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("No pages found", "boostify-blocks")) : pages.map(p => {
      const isSelected = String(p.value) === String(currentPageId);
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: p.value,
        onClick: () => updateSelectedPage(p),
        className: `bb-visibility-option ${isSelected ? "is-selected" : ""}`
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
        className: "bb-visibility-option-label"
      }, p.label), isSelected && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__, {
        className: "bb-visibility-option-check"
      }));
    }))));
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, showComingSoon && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-col-text"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable Coming Soon Mode", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Is your website still in the making and not yet ready for other people to see? When the site is ready to be indexed, the 'Coming Soon' page returns an HTTP 200 status code.", "boostify-blocks")), enableComingSoonModeStatus && renderSelectComponent()), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable Coming Soon Mode", "boostify-blocks"),
    "aria-checked": enableComingSoonModeStatus,
    onClick: () => updateVisibilityMode("comingsoon"),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  }))), showMaintenance && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-col-text"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable Maintenance Mode", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Maintenance Mode returns an HTTP 503 status code, signaling to search engines to revisit the website shortly. However, it's advisable not to utilize this mode for extended periods, ideally limiting its use to a few days.", "boostify-blocks")), enableMaintenanceModeStatus && renderSelectComponent()), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable Maintenance Mode", "boostify-blocks"),
    "aria-checked": enableMaintenanceModeStatus,
    onClick: () => updateVisibilityMode("maintenance"),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SettingsPageSiteVisibility);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockCardGrid.tsx":
/*!***************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockCardGrid.tsx ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");




const BlockCardGrid = ({
  block,
  onToggle,
  onOpenDemo,
  onNotifyMe,
  isSubscribed
}) => {
  const isEnabled = block.status === "enabled";
  const isPro = !!block.isPro;
  const tileClass = isPro ? "bb-tile-icon is-pro" : isEnabled ? "bb-tile-icon is-enabled" : "bb-tile-icon is-disabled";
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bb-card-item ${isPro ? "is-pro" : ""}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: tileClass
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: block.icon,
    blockName: block.name,
    size: 22
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-info"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-title-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: `bb-card-title ${!isEnabled && !isPro ? "is-disabled" : ""}`,
    title: block.title
  }, block.title)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-category"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, block.category), block.isNew && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-new"
  }, "NEW"), isPro && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-pro"
  }, "PRO"))), isPro ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "lock",
    size: 18,
    className: "bb-icon-muted"
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-checked": isEnabled,
    onClick: () => onToggle(block.id, isEnabled ? "disabled" : "enabled"),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: `bb-card-desc ${!isEnabled ? "is-disabled" : ""}`
  }, block.description), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-footer"
  }, !isPro ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-footer-group"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onOpenDemo(block),
    className: "bb-card-footer-demo-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "visibility",
    size: 16
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Demo", "boostify-blocks")))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-footer-pro-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-card-pro-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Coming with Pro", "boostify-blocks")), isSubscribed ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-card-waitlist-joined"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "check_circle",
    size: 14,
    className: "bb-icon-success"
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Waitlist joined", "boostify-blocks")) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onNotifyMe && onNotifyMe(block.title),
    className: "bb-link-btn bb-card-notify-btn"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Notify me", "boostify-blocks")))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockCardGrid);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockDemoFallback.tsx":
/*!*******************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockDemoFallback.tsx ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronLeftIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronRightIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../data/demoFallbackMocks */ "./src/____dashboard/data/demoFallbackMocks.ts");







const BlockDemoFallback = ({
  demoKey = "",
  title,
  description,
  device = "desktop"
}) => {
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [openAcc, setOpenAcc] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [now, setNow] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => Date.now());
  const [targetTs] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => Date.now() + ((3 * 24 + 14) * 3600 + 27 * 60 + 9) * 1000);

  // Reset interactive states when switching blocks
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setActiveIndex(0);
    setOpenAcc(0);
  }, [demoKey]);

  // Ticking countdown timer when previewing countdown fallback
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (demoKey !== "countdown") return;
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [demoKey]);
  const renderPreview = () => {
    switch (demoKey) {
      case "container":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-container-grid"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-col-left"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-eyebrow"
        }, "Flexbox Container"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-lg"
        }, "Lay out anything, in rows or columns."), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
          className: "bb-fb-text"
        }, "Set direction, gap, alignment and wrapping per breakpoint. Nest containers to build full sections."), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-btn-dark"
        }, "Get started")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-placeholder-box bb-fb-ratio-4x3"
        }, "image"));
      case "heading":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-stack bb-fb-max-md"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-xl"
        }, "Everything you need to launch"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-divider-accent"
        }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
          className: "bb-fb-text-lg"
        }, "A heading, a separator line and a concise description, all styled from one block."));
      case "posts-grid":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-grid-3"
        }, _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.POSTS_MOCK.map(p => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: p.title,
          className: "bb-fb-post-card"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-placeholder-box bb-fb-ratio-16x10"
        }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-post-cat"
        }, p.cat), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-post-title"
        }, p.title), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-post-date"
        }, p.date))));
      case "products":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-grid-3"
        }, _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.PRODUCTS_MOCK.map(prod => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: prod.name,
          className: "bb-fb-product-card"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-placeholder-box bb-fb-ratio-1x1"
        }, prod.badge && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-prod-badge"
        }, prod.badge), "product"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-product-name"
        }, prod.name), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-product-price"
        }, prod.sale && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-price-old"
        }, prod.sale), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, prod.price)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-product-atc"
        }, "Add to cart"))));
      case "buttons":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-buttons-row"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-btn-primary"
        }, "Start free trial"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
          className: "bb-fb-btn-outline"
        }, "See pricing"));
      case "faq":
      case "accordion":
        {
          const list = demoKey === "faq" ? _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.FAQ_MOCK : _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.ACC_MOCK;
          return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-stack bb-fb-max-md"
          }, demoKey === "faq" && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-schema-pill"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
            name: "check_circle",
            size: 15
          }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "Outputs FAQPage JSON-LD schema")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-acc-list"
          }, list.map((item, idx) => {
            const isOpen = openAcc === idx;
            return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
              key: item.q,
              className: "bb-fb-acc-item"
            }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
              type: "button",
              onClick: () => setOpenAcc(isOpen ? -1 : idx),
              className: "bb-fb-acc-trigger"
            }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, item.q), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
              className: "bb-fb-acc-symbol"
            }, isOpen ? "−" : "+")), isOpen && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
              className: "bb-fb-acc-body"
            }, item.a));
          })));
        }
      case "team":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-grid-4"
        }, [["Linh Tran", "Founder"], ["Marcus Webb", "Design"], ["Aiko Sato", "Engineering"], ["Sam Ortiz", "Support"]].map(([name, role]) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: name,
          className: "bb-fb-team-card"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-placeholder-box bb-fb-ratio-1x1"
        }, "photo"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-team-name"
        }, name), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-team-role"
        }, role))));
      case "icon-box":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-grid-3"
        }, [["bolt", "Fast by default", "Assets load only on pages that use the block."], ["speed", "Fully styleable", "Spacing, typography and colors in the sidebar."], ["grid_view", "Responsive", "Per-breakpoint controls for every layout."]].map(([icon, heading, copy]) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: heading,
          className: "bb-fb-iconbox"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-iconbox-tile"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
          name: icon,
          size: 22
        })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-iconbox-title"
        }, heading), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-iconbox-desc"
        }, copy))));
      case "image":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figure", {
          className: "bb-fb-figure"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-placeholder-box bb-fb-ratio-16x9"
        }, "image"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("figcaption", {
          className: "bb-fb-figcaption"
        }, "Responsive image block with caption & overlay controls"));
      case "google-maps":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-map-box"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
          name: "map",
          size: 34,
          className: "bb-fb-map-icon"
        }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-sm"
        }, "Interactive Google Map"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
          className: "bb-fb-text bb-fb-text-center"
        }, "Embed custom locations with adjustable zoom, height, and pin controls."));
      case "tabs":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-stack bb-fb-max-md"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-tabs-bar"
        }, _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.TABS_MOCK.map((tab, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
          key: tab.label,
          type: "button",
          onClick: () => setActiveIndex(idx),
          className: `bb-fb-tab-btn ${activeIndex === idx ? "is-active" : ""}`
        }, tab.label))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-tab-body"
        }, (_data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.TABS_MOCK[activeIndex] || _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.TABS_MOCK[0]).body));
      case "countdown":
        {
          const left = Math.max(0, targetTs - now);
          const cells = [[Math.floor(left / 864e5), "Days"], [Math.floor(left / 36e5) % 24, "Hours"], [Math.floor(left / 6e4) % 60, "Minutes"], [Math.floor(left / 1e3) % 60, "Seconds"]];
          return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-countdown-wrap"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-heading-sm"
          }, "Launch sale ends in"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-countdown-grid"
          }, cells.map(([val, label]) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            key: String(label),
            className: "bb-fb-countdown-cell"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-countdown-num"
          }, String(val).padStart(2, "0")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-countdown-label"
          }, label)))));
        }
      case "counter":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-grid-3 bb-fb-text-center"
        }, [["250+", "Projects shipped"], ["98%", "Client retention"], ["24/7", "Support"]].map(([num, label]) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: String(label),
          className: "bb-fb-counter-item"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-counter-num"
        }, num), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-counter-label"
        }, label))));
      case "icon-list":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-iconlist"
        }, ["Unlimited pages and posts", "Works seamlessly with any block theme", "Lightweight markup with zero jQuery", "Custom icon colors, spacing, and typography"].map(text => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: text,
          className: "bb-fb-iconlist-row"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
          name: "check_circle",
          size: 20,
          className: "bb-fb-iconlist-check"
        }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, text))));
      case "icon":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-icon-showcase"
        }, ["bolt", "star", "check_circle", "speed", "visibility"].map(ic => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: ic,
          className: "bb-fb-icon-circle"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
          name: ic,
          size: 28
        }))));
      case "slider":
        {
          const slide = _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK[activeIndex % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK.length];
          const prevSlide = () => setActiveIndex(i => (i - 1 + _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK.length) % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK.length);
          const nextSlide = () => setActiveIndex(i => (i + 1) % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK.length);
          return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-slider-wrap"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-slide-box",
            style: {
              background: slide.bg
            }
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-slide-pos"
          }, slide.pos), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-slide-title"
          }, slide.title), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            type: "button",
            onClick: prevSlide,
            className: "bb-fb-slide-arrow is-left",
            "aria-label": "Previous slide"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__, {
            width: 18,
            height: 18
          })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            type: "button",
            onClick: nextSlide,
            className: "bb-fb-slide-arrow is-right",
            "aria-label": "Next slide"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__, {
            width: 18,
            height: 18
          }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-dots"
          }, _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.SLIDES_MOCK.map((s, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            key: s.title,
            type: "button",
            onClick: () => setActiveIndex(idx),
            className: `bb-fb-dot ${activeIndex === idx ? "is-active" : ""}`,
            "aria-label": `Slide ${idx + 1}`
          }))));
        }
      case "form":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("form", {
          onSubmit: e => {
            e.preventDefault();
            (0,react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Preview only. Nothing was submitted.", "boostify-blocks"));
          },
          className: "bb-fb-form"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-sm"
        }, "Get in touch"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-form-row"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
          className: "bb-fb-label"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "Name"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
          type: "text",
          placeholder: "Jane Doe",
          className: "bb-fb-input"
        })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
          className: "bb-fb-label"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "Email"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
          type: "email",
          placeholder: "jane@example.com",
          className: "bb-fb-input"
        }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
          className: "bb-fb-label"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, "Message"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("textarea", {
          rows: 3,
          placeholder: "How can we help?",
          className: "bb-fb-textarea"
        })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
          type: "submit",
          className: "bb-fb-btn-primary"
        }, "Send message")));
      case "testimonials":
        {
          const quote = _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK[activeIndex % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK.length];
          const prevQuote = () => setActiveIndex(i => (i - 1 + _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK.length) % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK.length);
          const nextQuote = () => setActiveIndex(i => (i + 1) % _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK.length);
          return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-testimonial"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
            name: "format_quote",
            size: 38,
            className: "bb-fb-quote-icon"
          }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-quote-text"
          }, quote.text), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-quote-author"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-avatar"
          }, quote.initials), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-team-name"
          }, quote.name), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-team-role"
          }, quote.role))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-testimonial-nav"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            type: "button",
            onClick: prevQuote,
            className: "bb-fb-circle-btn",
            "aria-label": "Previous quote"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__, {
            width: 16,
            height: 16
          })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
            className: "bb-fb-dots"
          }, _data_demoFallbackMocks__WEBPACK_IMPORTED_MODULE_4__.QUOTES_MOCK.map((q, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            key: q.name,
            type: "button",
            onClick: () => setActiveIndex(idx),
            className: `bb-fb-dot ${activeIndex === idx ? "is-active" : ""}`,
            "aria-label": `Testimonial ${idx + 1}`
          }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
            type: "button",
            onClick: nextQuote,
            className: "bb-fb-circle-btn",
            "aria-label": "Next quote"
          }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__, {
            width: 16,
            height: 16
          }))));
        }
      case "display-conditions":
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-conditions"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-sm"
        }, "Conditional Visibility Rules"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-conditions-grid"
        }, [["User State", "Logged in / Logged out"], ["User Roles", "Administrator, Customer, Subscriber"], ["Device Type", "Desktop, Tablet, Mobile"], ["Browser & OS", "Chrome, Safari, Windows, macOS"]].map(([rule, desc]) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: rule,
          className: "bb-fb-condition-card"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-condition-title"
        }, rule), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-condition-desc"
        }, desc)))));
      default:
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-map-box"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          className: "bb-fb-heading-sm"
        }, title), description && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
          className: "bb-fb-text bb-fb-text-center"
        }, description));
    }
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bb-demo-card bb-fb-card is-device-${device}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-card-inner"
  }, renderPreview()), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-caption"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-caption-badge"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Illustration preview", "boostify-blocks"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockDemoFallback);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockDemoModal.tsx":
/*!****************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockDemoModal.tsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/transitions/transition.js");
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/dialog/dialog.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ArrowPathIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_11___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_11__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ArrowTopRightOnSquareIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_12___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_12__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/CheckIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_13___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_13__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ClipboardDocumentIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_14___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_14__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _common_DevicePreviewSwitcher__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../common/DevicePreviewSwitcher */ "./src/____dashboard/components/common/DevicePreviewSwitcher.tsx");
/* harmony import */ var _BlockDemoViewport__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./BlockDemoViewport */ "./src/____dashboard/components/blocks/BlockDemoViewport.tsx");
/* harmony import */ var _BlockDemoFallback__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./BlockDemoFallback */ "./src/____dashboard/components/blocks/BlockDemoFallback.tsx");
/* harmony import */ var _hooks_useLiveDemoPreview__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../hooks/useLiveDemoPreview */ "./src/____dashboard/hooks/useLiveDemoPreview.ts");
/* harmony import */ var _utils_clipboard__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../utils/clipboard */ "./src/____dashboard/utils/clipboard.ts");












const DEMO_PREVIEW_DEVICES = ["desktop", "mobile"];
const BlockDemoModal = ({
  isOpen,
  block,
  remotePatterns,
  demosVersion = 0,
  breakpoints,
  isLoading,
  onClose,
  onRefresh,
  onToggleBlock
}) => {
  const [activeIndex, setActiveIndex] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [failedImageIds, setFailedImageIds] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [isCopied, setIsCopied] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [device, setDevice] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("desktop");
  const [viewMode, setViewMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("live");
  const [zoomMode, setZoomMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("fit");
  const modalDialogRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const demoStageRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const copyResetTimerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const resetStageScroll = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (demoStageRef.current) {
      demoStageRef.current.scrollTop = 0;
    }
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setActiveIndex(0);
    setFailedImageIds({});
    setIsCopied(false);
    setDevice("desktop");
    setViewMode("live");
    setZoomMode("fit");
    resetStageScroll();
  }, [block?.id, remotePatterns, resetStageScroll]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen) {
      setDevice("desktop");
      setViewMode("live");
      setZoomMode("fit");
    }
  }, [isOpen]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    setIsCopied(false);
    setViewMode("live");
    setZoomMode("fit");
    resetStageScroll();
  }, [activeIndex, resetStageScroll]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    return () => {
      if (copyResetTimerRef.current) {
        window.clearTimeout(copyResetTimerRef.current);
      }
    };
  }, []);
  const safeIndex = remotePatterns.length > 0 ? Math.min(activeIndex, remotePatterns.length - 1) : 0;
  const activePattern = remotePatterns[safeIndex] || null;
  const activeImageKey = activePattern ? `${activePattern.id}-${activePattern.imageUrl}` : "";
  const hasValidRemoteImage = Boolean(activePattern && activePattern.imageUrl && !failedImageIds[activeImageKey]);
  const {
    stageContainerRef,
    iframeRef,
    hasPatternMarkup,
    patternCacheKey,
    activeLiveHtml,
    isPreviewFetching,
    isIframeReady,
    deviceWidths,
    stageWidth,
    stageHeight,
    iframeHeight,
    handleIframeLoad
  } = (0,_hooks_useLiveDemoPreview__WEBPACK_IMPORTED_MODULE_7__.useLiveDemoPreview)({
    isOpen,
    isLoading,
    blockId: block?.id,
    demoKey: block?.demoKey,
    activePattern,
    demosVersion,
    device,
    viewMode,
    breakpoints,
    stageViewportRef: demoStageRef
  });
  const activeMode = activeLiveHtml ? viewMode === "image" && hasValidRemoteImage ? "image" : "live" : hasValidRemoteImage ? "image" : "fallback";
  const isEnabled = block?.status === "enabled";
  const handleSelectDevice = nextDevice => {
    setDevice(nextDevice);
    setZoomMode("fit");
    if (viewMode === "image" && activeLiveHtml) {
      setViewMode("live");
    }
  };
  const handleCopyBlock = async () => {
    if (!block) return;
    const markup = hasPatternMarkup && activePattern?.content ? activePattern.content.trim() : `<!-- wp:${block.name} /-->`;
    const copied = await (0,_utils_clipboard__WEBPACK_IMPORTED_MODULE_8__.copyTextToClipboard)(markup, modalDialogRef.current);
    if (copied) {
      setIsCopied(true);
      if (copyResetTimerRef.current) {
        window.clearTimeout(copyResetTimerRef.current);
      }
      copyResetTimerRef.current = window.setTimeout(() => {
        setIsCopied(false);
      }, 2000);
      react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].success(hasPatternMarkup ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Pattern markup copied!", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Block markup copied!", "boostify-blocks"));
    } else {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Could not copy to clipboard.", "boostify-blocks"));
    }
  };
  const renderBody = () => {
    if (!block) return null;
    if (isLoading) {
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-demo-loading"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-demo-spinner",
        "aria-hidden": "true"
      }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Loading preview...", "boostify-blocks")));
    }
    if (activePattern && (activeLiveHtml || hasValidRemoteImage || isPreviewFetching)) {
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockDemoViewport__WEBPACK_IMPORTED_MODULE_5__["default"], {
        isOpen: isOpen,
        blockTitle: block.title,
        patterns: remotePatterns,
        safeIndex: safeIndex,
        onSelectIndex: setActiveIndex,
        activePattern: activePattern,
        device: device,
        deviceWidths: deviceWidths,
        stageContainerRef: stageContainerRef,
        stageWidth: stageWidth,
        stageHeight: stageHeight,
        zoomMode: zoomMode,
        onToggleZoomMode: () => setZoomMode(prev => prev === "fit" ? "full" : "fit"),
        iframeRef: iframeRef,
        iframeHeight: iframeHeight,
        isIframeReady: isIframeReady,
        onIframeLoad: handleIframeLoad,
        patternCacheKey: patternCacheKey,
        activeLiveHtml: activeLiveHtml,
        isPreviewFetching: isPreviewFetching,
        hasValidRemoteImage: hasValidRemoteImage,
        activeMode: activeMode,
        viewMode: viewMode,
        onChangeViewMode: setViewMode,
        onImageError: () => setFailedImageIds(prev => ({
          ...prev,
          [activeImageKey]: true
        }))
      });
    }
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockDemoFallback__WEBPACK_IMPORTED_MODULE_6__["default"], {
      demoKey: block.demoKey,
      title: block.title,
      description: block.description,
      device: device
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_9__.Transition.Root, {
    show: isOpen && !!block,
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_10__.Dialog, {
    as: "div",
    className: "bb-modal-root",
    onClose: onClose
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-container bb-demo-modal-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_9__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0",
    enterTo: "opacity-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100",
    leaveTo: "opacity-0"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_10__.Dialog.Overlay, {
    className: "bb-modal-overlay"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_9__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0 scale-95",
    enterTo: "opacity-100 scale-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100 scale-100",
    leaveTo: "opacity-0 scale-95"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: modalDialogRef,
    className: "bb-modal-dialog bb-modal-demo"
  }, block && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-header-left"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-icon-tile"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    name: block.icon,
    blockName: block.name,
    size: 20
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-title-wrap"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_10__.Dialog.Title, {
    as: "h3",
    className: "bb-demo-title"
  }, block.title), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-category"
  }, block.category))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-header-actions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DevicePreviewSwitcher__WEBPACK_IMPORTED_MODULE_4__["default"], {
    device: device,
    onChange: handleSelectDevice,
    devices: DEMO_PREVIEW_DEVICES,
    deviceWidths: deviceWidths
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onRefresh,
    disabled: isLoading,
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Refresh preview", "boostify-blocks"),
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Refresh preview", "boostify-blocks"),
    className: "bb-demo-icon-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_11__, {
    width: 17,
    height: 17,
    className: isLoading ? "bb-demo-spin" : ""
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onClose,
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Close", "boostify-blocks"),
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Close", "boostify-blocks"),
    className: "bb-demo-icon-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_3__["default"], {
    name: "close",
    size: 18
  })))), block.description && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-desc-bar"
  }, block.description), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: demoStageRef,
    className: "bb-demo-stage"
  }, renderBody()), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-footer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-footer-status"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-checked": isEnabled,
    onClick: () => onToggleBlock(block.id, isEnabled ? "disabled" : "enabled"),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-status-label"
  }, isEnabled ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enabled on this site", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Disabled. Turn on to use it in the editor.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-footer-actions"
  }, (Boolean(activeLiveHtml) || hasValidRemoteImage) && activePattern?.link && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: activePattern.link,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-demo-action-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("View live demo", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_12__, {
    width: 15,
    height: 15
  })), !block.isExtension && !block.isPro && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: handleCopyBlock,
    className: `bb-demo-action-btn ${isCopied ? "is-copied" : ""}`
  }, isCopied ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_13__, {
    width: 16,
    height: 16
  }) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_14__, {
    width: 16,
    height: 16
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, isCopied ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copied!", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Copy block", "boostify-blocks")))))))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockDemoModal);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockDemoPatternBar.tsx":
/*!*********************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockDemoPatternBar.tsx ***!
  \*********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronLeftIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronRightIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__);




/**
 * Horizontal pattern strip with smooth active-pill scrolling, keyboard Arrow navigation,
 * and neighboring screenshot preloading for large pattern lists.
 */
const BlockDemoPatternBar = ({
  isOpen,
  patterns,
  activeIndex,
  onSelect
}) => {
  const pillRefs = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)([]);
  const total = patterns.length;

  // Trim stale DOM references when switching to a block with fewer patterns.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    pillRefs.current.length = total;
  }, [total]);

  // Auto-scroll active pill into view when switching patterns.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || total <= 1) return;
    const pill = pillRefs.current[activeIndex];
    if (pill && typeof pill.scrollIntoView === "function") {
      pill.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
  }, [isOpen, activeIndex, total]);

  // Preload adjacent pattern screenshots after a short idle delay so active live preview loads first.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || total <= 1) return undefined;
    const timerId = window.setTimeout(() => {
      const prevIdx = (activeIndex - 1 + total) % total;
      const nextIdx = (activeIndex + 1) % total;
      const urls = new Set();
      [prevIdx, nextIdx].forEach(idx => {
        const url = patterns[idx]?.imageUrl;
        if (url) {
          urls.add(url);
        }
      });
      urls.forEach(url => {
        const img = new window.Image();
        img.src = url;
      });
    }, 300);
    return () => {
      window.clearTimeout(timerId);
    };
  }, [isOpen, activeIndex, total, patterns]);

  // Support Left/Right keyboard arrows while browsing patterns.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || total <= 1) return;
    const handleKeyDown = e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
      const target = e.target;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        onSelect(prev => (prev - 1 + total) % total);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        onSelect(prev => (prev + 1) % total);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, total, onSelect]);
  if (total <= 1) {
    return null;
  }
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-pattern-bar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-pattern-pills"
  }, patterns.map((pat, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    key: `${pat.id}-${idx}`,
    ref: el => {
      pillRefs.current[idx] = el;
    },
    type: "button",
    onClick: () => onSelect(idx),
    title: pat.title || `#${idx + 1}`,
    className: `bb-demo-pattern-pill ${idx === activeIndex ? "is-active" : ""}`
  }, pat.title || `#${idx + 1}`))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-pattern-nav"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onSelect((activeIndex - 1 + total) % total),
    className: "bb-demo-nav-arrow",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Previous pattern", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__, {
    width: 15,
    height: 15
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-nav-counter"
  }, activeIndex + 1, " / ", total), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onSelect((activeIndex + 1) % total),
    className: "bb-demo-nav-arrow",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Next pattern", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__, {
    width: 15,
    height: 15
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockDemoPatternBar);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockDemoViewport.tsx":
/*!*******************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockDemoViewport.tsx ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _BlockDemoPatternBar__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./BlockDemoPatternBar */ "./src/____dashboard/components/blocks/BlockDemoPatternBar.tsx");




/**
 * Renders a pattern card featuring the multi-pattern switcher bar, 2D fit-scaled device live iframe
 * or static image fallback, interactive Fit/Full scale toggle, and Live/Image switch.
 */
const BlockDemoViewport = ({
  isOpen,
  blockTitle,
  patterns,
  safeIndex,
  onSelectIndex,
  activePattern,
  device,
  deviceWidths,
  stageContainerRef,
  stageWidth,
  stageHeight,
  zoomMode,
  onToggleZoomMode,
  iframeRef,
  iframeHeight,
  isIframeReady,
  onIframeLoad,
  patternCacheKey,
  activeLiveHtml,
  isPreviewFetching,
  hasValidRemoteImage,
  activeMode,
  viewMode,
  onChangeViewMode,
  onImageError
}) => {
  const borderPx = device === "mobile" ? 4 : 2;
  const targetWidth = deviceWidths[device];
  const outerTargetWidth = targetWidth + borderPx;
  const outerTargetHeight = iframeHeight + borderPx;

  // Fit both width and modal viewport height so full patterns show cleanly in one glance.
  const hasPatternBar = patterns.length > 1;
  const chromeReserve = (hasPatternBar ? 48 : 0) + 106;
  const availableFitHeight = stageHeight > 0 ? Math.max(220, stageHeight - chromeReserve) : 0;
  const widthScale = stageWidth > 0 ? Math.min(1, stageWidth / outerTargetWidth) : 1;
  const heightScale = availableFitHeight > 0 && outerTargetHeight > 0 ? availableFitHeight / outerTargetHeight : 1;
  const minScaleFloor = device === "mobile" ? 0.62 : 0.48;
  const fitScale = Math.min(1, widthScale, Math.max(minScaleFloor, heightScale));
  const canToggleZoom = fitScale < widthScale - 0.03;
  const scale = zoomMode === "fit" ? fitScale : widthScale;
  const scaledW = Math.round(outerTargetWidth * scale);
  const scaledH = Math.round(outerTargetHeight * scale);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-card"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockDemoPatternBar__WEBPACK_IMPORTED_MODULE_2__["default"], {
    isOpen: isOpen,
    patterns: patterns,
    activeIndex: safeIndex,
    onSelect: onSelectIndex
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    ref: stageContainerRef,
    className: `bb-demo-viewport-stage is-device-${device} is-mode-${activeMode}`
  }, isPreviewFetching ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-loading bb-demo-loading-inline"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-spinner",
    "aria-hidden": "true"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Preparing live preview...", "boostify-blocks"))) : activeMode === "live" && activeLiveHtml ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-scale-shell",
    style: {
      width: stageWidth > 0 ? `${scaledW}px` : "100%",
      height: isIframeReady ? `${scaledH}px` : "220px"
    }
  }, !isIframeReady && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-iframe-loader"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-spinner",
    "aria-hidden": "true"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bb-demo-device-frame is-device-${device} ${isIframeReady ? "is-ready" : "is-measuring"}`,
    style: {
      width: `${outerTargetWidth}px`,
      transform: `scale(${scale})`,
      transformOrigin: "top left"
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("iframe", {
    key: patternCacheKey,
    ref: iframeRef,
    srcDoc: activeLiveHtml,
    title: `${activePattern.title || blockTitle} (${device})`,
    sandbox: "allow-scripts allow-same-origin",
    onLoad: onIframeLoad,
    className: "bb-demo-iframe",
    style: {
      width: `${targetWidth}px`,
      height: `${iframeHeight}px`
    }
  }))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-image-wrap"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("img", {
    src: activePattern.imageUrl,
    alt: activePattern.title || blockTitle,
    className: "bb-demo-image",
    onError: onImageError
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-caption"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-caption-left"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-caption-title"
  }, activePattern.title), activePattern.category && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-caption-badge"
  }, activePattern.category)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-caption-right"
  }, activeMode === "live" && isIframeReady && (canToggleZoom ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onToggleZoomMode,
    title: zoomMode === "fit" ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Click to view full width", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Click to fit entire preview", "boostify-blocks"),
    className: `bb-demo-viewport-meta bb-demo-viewport-meta-btn ${zoomMode === "fit" ? "is-fit" : ""}`
  }, targetWidth, "px \xB7 ", Math.round(scale * 100), "% (", zoomMode === "fit" ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Fit", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Full", "boostify-blocks"), ")") : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-demo-viewport-meta"
  }, targetWidth, "px", scale < 0.99 ? ` (${Math.round(scale * 100)}%)` : "")), activeLiveHtml && hasValidRemoteImage && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-view-switch",
    role: "group",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Preview mode", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onChangeViewMode("live"),
    className: `bb-demo-view-btn ${viewMode === "live" ? "is-active" : ""}`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Live", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onChangeViewMode("image"),
    className: `bb-demo-view-btn ${viewMode === "image" ? "is-active" : ""}`
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Image", "boostify-blocks"))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockDemoViewport);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlockRowList.tsx":
/*!**************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlockRowList.tsx ***!
  \**************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");




const BlockRowList = ({
  block,
  onToggle,
  onOpenDemo,
  onNotifyMe,
  isSubscribed
}) => {
  const isEnabled = block.status === "enabled";
  const isPro = !!block.isPro;
  const tileClass = isPro ? "bb-tile-icon is-sm is-pro" : isEnabled ? "bb-tile-icon is-sm is-enabled" : "bb-tile-icon is-sm is-disabled";
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-list-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: tileClass
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: block.icon,
    blockName: block.name,
    size: 18
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-title-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: `bb-list-title ${!isEnabled && !isPro ? "is-disabled" : ""}`,
    title: block.title
  }, block.title), block.isNew && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-new"
  }, "NEW"), isPro && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-pro"
  }, "PRO")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bb-list-desc ${!isEnabled ? "is-disabled" : ""}`
  }, block.description), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-list-demo-col"
  }, !isPro && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => onOpenDemo(block),
    className: "bb-list-demo-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "visibility",
    size: 16
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Demo", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-list-action"
  }, isPro ? isSubscribed ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Waitlist joined", "boostify-blocks"),
    className: "bb-waitlist-status"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "check_circle",
    size: 15,
    className: "bb-icon-success"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Waitlist joined", "boostify-blocks"))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Notify me", "boostify-blocks"),
    onClick: () => onNotifyMe && onNotifyMe(block.title),
    className: "bb-link-btn bb-notify-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "lock",
    size: 15,
    className: "bb-icon-muted"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Notify me", "boostify-blocks"))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-checked": isEnabled,
    onClick: () => onToggle(block.id, isEnabled ? "disabled" : "enabled"),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  }))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlockRowList);

/***/ }),

/***/ "./src/____dashboard/components/blocks/BlocksPage.tsx":
/*!************************************************************!*\
  !*** ./src/____dashboard/components/blocks/BlocksPage.tsx ***!
  \************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _BlockCardGrid__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./BlockCardGrid */ "./src/____dashboard/components/blocks/BlockCardGrid.tsx");
/* harmony import */ var _BlockRowList__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./BlockRowList */ "./src/____dashboard/components/blocks/BlockRowList.tsx");
/* harmony import */ var _data_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../data/constants */ "./src/____dashboard/data/constants.ts");







const BlocksPage = ({
  allUnifiedBlocks,
  filteredBlocks,
  groupedFilteredBlocks,
  activeCount,
  totalRealCount,
  searchQuery,
  setSearchQuery,
  selectedCategory,
  setSelectedCategory,
  viewMode,
  setViewMode,
  onToggle,
  onBulkToggleCategory,
  onOpenDemo,
  onNotifyMe,
  isSubscribed
}) => {
  const isSearching = searchQuery.trim().length > 0;
  const shouldGroup = selectedCategory === "All" && !isSearching;
  const proCount = allUnifiedBlocks.filter(b => b.isPro).length;

  // Scope of non-Pro blocks belonging to the currently selected tab
  const scopeBlocks = allUnifiedBlocks.filter(b => !b.isPro && (selectedCategory === "All" || b.category.toLowerCase() === selectedCategory.toLowerCase()));
  const enabledInScope = scopeBlocks.filter(b => b.status === "enabled").length;
  const totalInScope = scopeBlocks.length;
  const isAllInScopeEnabled = totalInScope > 0 && enabledInScope === totalInScope;
  const isNoneInScopeEnabled = enabledInScope === 0;
  const bulkStateClass = isAllInScopeEnabled ? "is-all" : isNoneInScopeEnabled ? "is-none" : "is-partial";
  const bulkLabel = selectedCategory === "All" ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("All blocks", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: active category tab name */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("All %s", "boostify-blocks"), selectedCategory);
  const bulkTitle = isAllInScopeEnabled ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Disable %s", "boostify-blocks"), bulkLabel.toLowerCase()) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable %s", "boostify-blocks"), bulkLabel.toLowerCase());

  // Summary string matching prototype
  const summaryText = (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: active blocks, 2: total real blocks, 3: pro blocks */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("%1$d of %2$d blocks active · %3$d Pro blocks coming soon", "boostify-blocks"), activeCount, totalRealCount, proCount);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("main", {
    className: "bb-page-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-title-group"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h1", {
    className: "bb-page-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Blocks", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-subtitle"
  }, summaryText))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-filter-toolbar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-toolbar-top"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-search-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-search-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "search",
    size: 18
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Search blocks", "boostify-blocks"),
    className: "bb-search-input"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-toolbar-actions"
  }, totalInScope > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-checked": isAllInScopeEnabled ? "true" : isNoneInScopeEnabled ? "false" : "mixed",
    title: bulkTitle,
    onClick: () => onBulkToggleCategory(selectedCategory, !isAllInScopeEnabled),
    className: "bb-bulk-toggle"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: `bb-bulk-switch ${bulkStateClass}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-bulk-switch-thumb"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-bulk-label"
  }, bulkLabel), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-bulk-count"
  }, enabledInScope, "/", totalInScope)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-toolbar-divider",
    "aria-hidden": "true"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-view-switcher"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Grid view", "boostify-blocks"),
    onClick: () => setViewMode("grid"),
    className: `bb-view-btn ${viewMode === "grid" ? "is-active" : ""}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "grid_view",
    size: 18
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("List view", "boostify-blocks"),
    onClick: () => setViewMode("list"),
    className: `bb-view-btn ${viewMode === "list" ? "is-active" : ""}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "view_list",
    size: 18
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-category-pills"
  }, _data_constants__WEBPACK_IMPORTED_MODULE_5__.ALL_CATEGORIES.map(cat => {
    const isSelected = selectedCategory.toLowerCase() === cat.toLowerCase();
    const count = cat === "All" ? allUnifiedBlocks.length : allUnifiedBlocks.filter(b => b.category.toLowerCase() === cat.toLowerCase()).length;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: cat,
      type: "button",
      onClick: () => setSelectedCategory(cat),
      className: `bb-category-pill ${isSelected ? "is-active" : ""}`
    }, cat, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-category-pill-count"
    }, count));
  }))), filteredBlocks.length === 0 ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-empty-state"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "search_off",
    size: 32
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-empty-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("No blocks match your search", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => {
      setSearchQuery("");
      setSelectedCategory("All");
    },
    className: "bb-link-btn"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear filters", "boostify-blocks"))) : shouldGroup ? /* Grouped by Category */
  (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-block-sections-flow"
  }, _data_constants__WEBPACK_IMPORTED_MODULE_5__.BLOCK_CATEGORIES.map(catName => {
    const items = groupedFilteredBlocks[catName] || [];
    if (items.length === 0) return null;
    const activeInCat = items.filter(b => b.status === "enabled" && !b.isPro).length;
    const realInCat = items.filter(b => !b.isPro).length;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
      key: catName,
      className: "bb-block-section"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-section-header"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", {
      className: "bb-section-title"
    }, catName), realInCat > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-section-count"
    }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: 1: active in cat, 2: real in cat */
    (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("%1$d/%2$d active", "boostify-blocks"), activeInCat, realInCat))), viewMode === "grid" ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-card-grid"
    }, items.map(block => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockCardGrid__WEBPACK_IMPORTED_MODULE_3__["default"], {
      key: block.id,
      block: block,
      onToggle: onToggle,
      onOpenDemo: onOpenDemo,
      onNotifyMe: onNotifyMe,
      isSubscribed: isSubscribed
    }))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
      className: "bb-list-wrapper"
    }, items.map((block, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockRowList__WEBPACK_IMPORTED_MODULE_4__["default"], {
      key: block.id,
      block: block,
      isFirst: idx === 0,
      onToggle: onToggle,
      onOpenDemo: onOpenDemo,
      onNotifyMe: onNotifyMe,
      isSubscribed: isSubscribed
    }))));
  })) : (/* Ungrouped (Filtered/Searching) */
  viewMode === "grid" ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-card-grid"
  }, filteredBlocks.map(block => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockCardGrid__WEBPACK_IMPORTED_MODULE_3__["default"], {
    key: block.id,
    block: block,
    onToggle: onToggle,
    onOpenDemo: onOpenDemo,
    onNotifyMe: onNotifyMe,
    isSubscribed: isSubscribed
  }))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-list-wrapper"
  }, filteredBlocks.map((block, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_BlockRowList__WEBPACK_IMPORTED_MODULE_4__["default"], {
    key: block.id,
    block: block,
    isFirst: idx === 0,
    onToggle: onToggle,
    onOpenDemo: onOpenDemo,
    onNotifyMe: onNotifyMe,
    isSubscribed: isSubscribed
  })))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (BlocksPage);

/***/ }),

/***/ "./src/____dashboard/components/common/DevicePreviewSwitcher.tsx":
/*!***********************************************************************!*\
  !*** ./src/____dashboard/components/common/DevicePreviewSwitcher.tsx ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ComputerDesktopIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/DeviceTabletIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/DevicePhoneMobileIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__);




/**
 * Reusable segmented control for toggling responsive preview viewports.
 */
const DevicePreviewSwitcher = ({
  device,
  onChange,
  devices = ["desktop", "tablet", "mobile"],
  deviceWidths = {
    desktop: 1200,
    tablet: 768,
    mobile: 390
  }
}) => {
  const allOptions = {
    desktop: {
      label: `${(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Desktop", "boostify-blocks")} (${deviceWidths.desktop}px)`,
      icon: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_2__, {
        width: 17,
        height: 17
      })
    },
    tablet: {
      label: `${(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Tablet", "boostify-blocks")} (${deviceWidths.tablet}px)`,
      icon: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_3__, {
        width: 17,
        height: 17
      })
    },
    mobile: {
      label: `${(0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Mobile", "boostify-blocks")} (${deviceWidths.mobile}px)`,
      icon: (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_4__, {
        width: 17,
        height: 17
      })
    }
  };
  const options = devices.map(id => ({
    id,
    ...allOptions[id]
  }));
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-demo-device-switcher",
    role: "group",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Preview device", "boostify-blocks")
  }, options.map(opt => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    key: opt.id,
    type: "button",
    onClick: () => onChange(opt.id),
    title: opt.label,
    "aria-label": opt.label,
    "aria-pressed": device === opt.id,
    className: `bb-demo-device-btn ${device === opt.id ? "is-active" : ""}`
  }, opt.icon)));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DevicePreviewSwitcher);

/***/ }),

/***/ "./src/____dashboard/components/common/DynamicIcon.tsx":
/*!*************************************************************!*\
  !*** ./src/____dashboard/components/common/DynamicIcon.tsx ***!
  \*************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _MaterialSymbolsData__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./MaterialSymbolsData */ "./src/____dashboard/components/common/MaterialSymbolsData.ts");
/* harmony import */ var _data_blocksMeta__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../data/blocksMeta */ "./src/____dashboard/data/blocksMeta.ts");
/* harmony import */ var _data_sampleData__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../data/sampleData */ "./src/____dashboard/data/sampleData.ts");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../extensions */ "./src/____dashboard/extensions.ts");







// Build block-to-LineIcons mapping dynamically from the single sources of truth
const BLOCK_TO_LNI = {};

// 1. Register real blocks from BLOCK_META
Object.entries(_data_blocksMeta__WEBPACK_IMPORTED_MODULE_2__.BLOCK_META).forEach(([fullName, meta]) => {
  const icon = meta.icon;
  if (icon && icon.startsWith("lni-")) {
    BLOCK_TO_LNI[fullName] = icon;
    const shortName = fullName.replace("boostify-blocks/", "").replace("wcb-", "");
    BLOCK_TO_LNI[shortName] = icon;
    if (meta.demoSlug) {
      BLOCK_TO_LNI[meta.demoSlug] = icon;
    }
  }
});

// 2. Register sample pro blocks from SAMPLE_PRO_BLOCKS
_data_sampleData__WEBPACK_IMPORTED_MODULE_3__.SAMPLE_PRO_BLOCKS.forEach(block => {
  const icon = block.icon;
  if (icon && icon.startsWith("lni-")) {
    BLOCK_TO_LNI[block.name] = icon;
    BLOCK_TO_LNI[block.id] = icon;
    const shortName = block.name.replace("boostify-blocks/", "");
    BLOCK_TO_LNI[shortName] = icon;
    const proSlug = block.id.replace("sample-", "");
    BLOCK_TO_LNI[proSlug] = icon;
  }
});

// 3. Register extensions from EXTENSIONS_LIST
_extensions__WEBPACK_IMPORTED_MODULE_4__.EXTENSIONS_LIST.forEach(ext => {
  const icon = ext.icon;
  if (icon && icon.startsWith("lni-")) {
    BLOCK_TO_LNI[ext.name] = icon;
    BLOCK_TO_LNI[ext.id] = icon;
    if (ext.demoSlug) {
      BLOCK_TO_LNI[ext.demoSlug] = icon;
    }
  }
});
const DynamicIcon = ({
  name = "",
  blockName = "",
  className = "",
  style,
  size
}) => {
  const rawName = String(name || "").trim();
  const rawBlockName = String(blockName || "").trim();

  // 1. Check if this is the Heading block (renders exact Gutenberg SVG icon)
  const isHeading = rawName === "heading" || rawName.includes("heading") || rawBlockName === "boostify-blocks/heading" || rawBlockName.includes("heading");
  if (isHeading) {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "22px";
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      width: sizePx,
      height: sizePx,
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M6 4.5V19.5M18 4.5V19.5M6 12H18",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  }

  // Custom crisp 24x24 UI icons matching Material Symbols Rounded weight
  if (rawName === "edit_square") {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "20px";
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      width: sizePx,
      height: sizePx,
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M11 4H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M18.375 2.625a1.5 1.5 0 0 1 2.121 2.121L12 13.243l-3.25.812.812-3.25 8.813-8.18Z",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  }
  if (rawName === "widgets") {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "20px";
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      width: sizePx,
      height: sizePx,
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      x: "3.5",
      y: "3.5",
      width: "7",
      height: "7",
      rx: "1.4",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      x: "3.5",
      y: "13.5",
      width: "7",
      height: "7",
      rx: "1.4",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      x: "13.5",
      y: "13.5",
      width: "7",
      height: "7",
      rx: "1.4",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      x: "14.2",
      y: "4.2",
      width: "5.6",
      height: "5.6",
      rx: "1.1",
      transform: "rotate(45 17 7)",
      stroke: "currentColor",
      strokeWidth: "1.75"
    }));
  }
  if (rawName === "visibility_off") {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "20px";
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      width: sizePx,
      height: sizePx,
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88",
      stroke: "currentColor",
      strokeWidth: "1.75",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  }
  if (rawName === "autorenew") {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "18px";
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      viewBox: "0 0 24 24",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      width: sizePx,
      height: sizePx,
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M3 3v5h5",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
      d: "M16 16h5v5",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  }

  // 2. Mini toggle switches (following the exact active/deactive card switches below)
  if (rawName === "toggle_on") {
    const widthNum = typeof size === "number" ? size : 22;
    const heightNum = Math.round(widthNum * 13 / 22);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      width: widthNum,
      height: heightNum,
      viewBox: "0 0 22 13",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      width: "22",
      height: "13",
      rx: "6.5",
      fill: "#635bff"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
      cx: "15.5",
      cy: "6.5",
      r: "4.8",
      fill: "#ffffff"
    }));
  }
  if (rawName === "toggle_off") {
    const widthNum = typeof size === "number" ? size : 22;
    const heightNum = Math.round(widthNum * 13 / 22);
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
      width: widthNum,
      height: heightNum,
      viewBox: "0 0 22 13",
      fill: "none",
      xmlns: "http://www.w3.org/2000/svg",
      className: `bb-dynamic-icon ${className}`.trim(),
      style: style,
      "aria-hidden": "true",
      focusable: "false"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("rect", {
      width: "22",
      height: "13",
      rx: "6.5",
      fill: "#d4d4dc"
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
      cx: "6.5",
      cy: "6.5",
      r: "4.8",
      fill: "#ffffff"
    }));
  }

  // 2. Check if this resolves to a LineIcons class matching Gutenberg editor
  let lniClass = null;
  if (BLOCK_TO_LNI[rawBlockName]) {
    lniClass = BLOCK_TO_LNI[rawBlockName];
  } else if (BLOCK_TO_LNI[rawName]) {
    lniClass = BLOCK_TO_LNI[rawName];
  } else if (rawName.includes("lni-")) {
    const match = rawName.match(/lni-[a-z0-9-]+/i);
    if (match) {
      lniClass = match[0];
    }
  }
  if (lniClass) {
    const sizePx = size ? typeof size === "number" ? `${size}px` : size : "22px";
    const lniStyle = sizePx || style ? {
      ...(sizePx ? {
        fontSize: sizePx
      } : {}),
      ...style
    } : undefined;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("i", {
      className: `lni ${lniClass} bb-dynamic-icon bb-dynamic-icon--lni ${className}`.trim(),
      style: lniStyle,
      "aria-hidden": "true"
    });
  }

  // 3. Fallback to Material Symbols SVG (for UI icons: support, search, switches, etc.)
  const iconDef = _MaterialSymbolsData__WEBPACK_IMPORTED_MODULE_1__.MATERIAL_SYMBOLS[rawName] || _MaterialSymbolsData__WEBPACK_IMPORTED_MODULE_1__.MATERIAL_SYMBOLS["featured_play_list"];
  const sizePx = size ? typeof size === "number" ? `${size}px` : size : undefined;
  const inlineStyle = sizePx || style ? {
    ...(sizePx ? {
      width: sizePx,
      height: sizePx
    } : {}),
    ...style
  } : undefined;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    viewBox: iconDef.viewBox,
    fill: "currentColor",
    className: `bb-dynamic-icon ${className}`.trim(),
    style: inlineStyle,
    "aria-hidden": "true",
    focusable: "false"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    d: iconDef.d
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (DynamicIcon);

/***/ }),

/***/ "./src/____dashboard/components/common/MaterialSymbolsData.ts":
/*!********************************************************************!*\
  !*** ./src/____dashboard/components/common/MaterialSymbolsData.ts ***!
  \********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   MATERIAL_SYMBOLS: () => (/* binding */ MATERIAL_SYMBOLS)
/* harmony export */ });
// Auto-generated Material Symbols Rounded SVG path definitions

const MATERIAL_SYMBOLS = {
  "view_quilt": {
    viewBox: "0 -960 960 960",
    d: "M120-280v-400q0-33 23.5-56.5T200-760h560q33 0 56.5 23.5T840-680v400q0 33-23.5 56.5T760-200H200q-33 0-56.5-23.5T120-280Zm293-240h347v-160H413v160Zm214 240h133v-160H627v160Zm-214 0h134v-160H413v160Zm-213 0h133v-400H200v400Z"
  },
  "title": {
    viewBox: "0 -960 960 960",
    d: "M420-680H260q-25 0-42.5-17.5T200-740q0-25 17.5-42.5T260-800h440q25 0 42.5 17.5T760-740q0 25-17.5 42.5T700-680H540v460q0 25-17.5 42.5T480-160q-25 0-42.5-17.5T420-220v-460Z"
  },
  "grid_view": {
    viewBox: "0 -960 960 960",
    d: "M200-520q-33 0-56.5-23.5T120-600v-160q0-33 23.5-56.5T200-840h160q33 0 56.5 23.5T440-760v160q0 33-23.5 56.5T360-520H200Zm0 400q-33 0-56.5-23.5T120-200v-160q0-33 23.5-56.5T200-440h160q33 0 56.5 23.5T440-360v160q0 33-23.5 56.5T360-120H200Zm400-400q-33 0-56.5-23.5T520-600v-160q0-33 23.5-56.5T600-840h160q33 0 56.5 23.5T840-760v160q0 33-23.5 56.5T760-520H600Zm0 400q-33 0-56.5-23.5T520-200v-160q0-33 23.5-56.5T600-440h160q33 0 56.5 23.5T840-360v160q0 33-23.5 56.5T760-120H600ZM200-600h160v-160H200v160Zm400 0h160v-160H600v160Zm0 400h160v-160H600v160Zm-400 0h160v-160H200v160Zm400-400Zm0 240Zm-240 0Zm0-240Z"
  },
  "shopping_bag": {
    viewBox: "0 -960 960 960",
    d: "M240-80q-33 0-56.5-23.5T160-160v-480q0-33 23.5-56.5T240-720h80q0-66 47-113t113-47q66 0 113 47t47 113h80q33 0 56.5 23.5T800-640v480q0 33-23.5 56.5T720-80H240Zm0-80h480v-480h-80v80q0 17-11.5 28.5T600-520q-17 0-28.5-11.5T560-560v-80H400v80q0 17-11.5 28.5T360-520q-17 0-28.5-11.5T320-560v-80h-80v480Zm160-560h160q0-33-23.5-56.5T480-800q-33 0-56.5 23.5T400-720ZM240-160v-480 480Z"
  },
  "smart_button": {
    viewBox: "0 0 24 24",
    d: "M4 17q-.825 0-1.412-.587Q2 15.825 2 15V9q0-.825.588-1.413Q3.175 7 4 7h16q.825 0 1.413.587Q22 8.175 22 9v6q0 .825-.587 1.413Q20.825 17 20 17h-1v-2h1V9H4v6h6v2Zm10.075 1.1-.675-1.5-1.5-.675q-.325-.15-.325-.425t.325-.425l1.5-.675.675-1.5q.15-.325.425-.325t.425.325l.675 1.5 1.5.675q.3.125.3.425t-.3.425l-1.5.675-.675 1.5q-.125.3-.425.3t-.425-.3Zm2.625-4.775-.325-.7-.7-.325q-.275-.125-.275-.3t.275-.3l.7-.325.325-.7q.125-.275.3-.275t.3.275l.325.7.7.325q.275.125.275.3t-.275.3l-.7.325-.325.7q-.125.275-.3.275t-.3-.275Z"
  },
  "quiz": {
    viewBox: "0 -960 960 960",
    d: "M560-360q17 0 29.5-12.5T602-402q0-17-12.5-29.5T560-444q-17 0-29.5 12.5T518-402q0 17 12.5 29.5T560-360Zm0-128q11 0 20.5-8t11.5-21q2-12 8.5-22t23.5-27q30-30 40-48.5t10-43.5q0-45-31.5-73.5T560-760q-33 0-60 15t-43 43q-6 10-1 21t17 16q11 5 21.5 1t17.5-14q9-13 21-19.5t27-6.5q24 0 39 13.5t15 36.5q0 14-8 26.5T578-596q-29 25-37 38.5T531-518q-1 12 7.5 21t21.5 9ZM320-240q-33 0-56.5-23.5T240-320v-480q0-33 23.5-56.5T320-880h480q33 0 56.5 23.5T880-800v480q0 33-23.5 56.5T800-240H320Zm0-80h480v-480H320v480ZM160-80q-33 0-56.5-23.5T80-160v-520q0-17 11.5-28.5T120-720q17 0 28.5 11.5T160-680v520h520q17 0 28.5 11.5T720-120q0 17-11.5 28.5T680-80H160Zm160-720v480-480Z"
  },
  "view_agenda": {
    viewBox: "0 -960 960 960",
    d: "M200-520q-33 0-56.5-23.5T120-600v-160q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v160q0 33-23.5 56.5T760-520H200Zm0-80h560v-160H200v160Zm0 480q-33 0-56.5-23.5T120-200v-160q0-33 23.5-56.5T200-440h560q33 0 56.5 23.5T840-360v160q0 33-23.5 56.5T760-120H200Zm0-80h560v-160H200v160Zm0-560v160-160Zm0 400v160-160Z"
  },
  "groups": {
    viewBox: "0 -960 960 960",
    d: "M40-240q-17 0-28.5-11.5T0-280v-23q0-43 44-70t116-27q13 0 25 .5t23 2.5q-14 21-21 44t-7 48v65H40Zm240 0q-17 0-28.5-11.5T240-280v-25q0-32 17.5-58.5T307-410q32-20 76.5-30t96.5-10q53 0 97.5 10t76.5 30q32 20 49 46.5t17 58.5v25q0 17-11.5 28.5T680-240H280Zm500 0v-65q0-26-6.5-49T754-397q11-2 22.5-2.5t23.5-.5q72 0 116 26.5t44 70.5v23q0 17-11.5 28.5T920-240H780Zm-455-80h311q-10-20-55.5-35T480-370q-55 0-100.5 15T325-320ZM160-440q-33 0-56.5-23.5T80-520q0-34 23.5-57t56.5-23q34 0 57 23t23 57q0 33-23 56.5T160-440Zm640 0q-33 0-56.5-23.5T720-520q0-34 23.5-57t56.5-23q34 0 57 23t23 57q0 33-23 56.5T800-440Zm-320-40q-50 0-85-35t-35-85q0-51 35-85.5t85-34.5q51 0 85.5 34.5T600-600q0 50-34.5 85T480-480Zm0-80q17 0 28.5-11.5T520-600q0-17-11.5-28.5T480-640q-17 0-28.5 11.5T440-600q0 17 11.5 28.5T480-560Zm1 240Zm-1-280Z"
  },
  "featured_play_list": {
    viewBox: "0 -960 960 960",
    d: "M280-440h280q17 0 28.5-11.5T600-480q0-17-11.5-28.5T560-520H280q-17 0-28.5 11.5T240-480q0 17 11.5 28.5T280-440Zm0-120h280q17 0 28.5-11.5T600-600q0-17-11.5-28.5T560-640H280q-17 0-28.5 11.5T240-600q0 17 11.5 28.5T280-560ZM160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-480H160v480Zm0 0v-480 480Z"
  },
  "format_list_bulleted": {
    viewBox: "0 -960 960 960",
    d: "M400-200q-17 0-28.5-11.5T360-240q0-17 11.5-28.5T400-280h400q17 0 28.5 11.5T840-240q0 17-11.5 28.5T800-200H400Zm0-240q-17 0-28.5-11.5T360-480q0-17 11.5-28.5T400-520h400q17 0 28.5 11.5T840-480q0 17-11.5 28.5T800-440H400Zm0-240q-17 0-28.5-11.5T360-720q0-17 11.5-28.5T400-760h400q17 0 28.5 11.5T840-720q0 17-11.5 28.5T800-680H400ZM200-160q-33 0-56.5-23.5T120-240q0-33 23.5-56.5T200-320q33 0 56.5 23.5T280-240q0 33-23.5 56.5T200-160Zm0-240q-33 0-56.5-23.5T120-480q0-33 23.5-56.5T200-560q33 0 56.5 23.5T280-480q0 33-23.5 56.5T200-400Zm0-240q-33 0-56.5-23.5T120-720q0-33 23.5-56.5T200-800q33 0 56.5 23.5T280-720q0 33-23.5 56.5T200-640Z"
  },
  "edit_note": {
    viewBox: "0 -960 960 960",
    d: "M200-400q-17 0-28.5-11.5T160-440q0-17 11.5-28.5T200-480h200q17 0 28.5 11.5T440-440q0 17-11.5 28.5T400-400H200Zm0-160q-17 0-28.5-11.5T160-600q0-17 11.5-28.5T200-640h360q17 0 28.5 11.5T600-600q0 17-11.5 28.5T560-560H200Zm0-160q-17 0-28.5-11.5T160-760q0-17 11.5-28.5T200-800h360q17 0 28.5 11.5T600-760q0 17-11.5 28.5T560-720H200Zm320 520v-66q0-8 3-15.5t9-13.5l209-208q9-9 20-13t22-4q12 0 23 4.5t20 13.5l37 37q8 9 12.5 20t4.5 22q0 11-4 22.5T863-380L655-172q-6 6-13.5 9t-15.5 3h-66q-17 0-28.5-11.5T520-200Zm300-223-37-37 37 37ZM580-220h38l121-122-18-19-19-18-122 121v38Zm141-141-19-18 37 37-18-19Z"
  },
  "format_quote": {
    viewBox: "0 -960 960 960",
    d: "m262-300 58-100q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 23-5.5 42.5T458-480L331-260q-5 9-14 14.5t-20 5.5q-23 0-34.5-20t-.5-40Zm360 0 58-100q-66 0-113-47t-47-113q0-66 47-113t113-47q66 0 113 47t47 113q0 23-5.5 42.5T818-480L691-260q-5 9-14 14.5t-20 5.5q-23 0-34.5-20t-.5-40ZM320-500q25 0 42.5-17.5T380-560q0-25-17.5-42.5T320-620q-25 0-42.5 17.5T260-560q0 25 17.5 42.5T320-500Zm360 0q25 0 42.5-17.5T740-560q0-25-17.5-42.5T680-620q-25 0-42.5 17.5T620-560q0 25 17.5 42.5T680-500Zm0-60Zm-360 0Z"
  },
  "timer": {
    viewBox: "0 -960 960 960",
    d: "M400-840q-17 0-28.5-11.5T360-880q0-17 11.5-28.5T400-920h160q17 0 28.5 11.5T600-880q0 17-11.5 28.5T560-840H400Zm80 440q17 0 28.5-11.5T520-440v-160q0-17-11.5-28.5T480-640q-17 0-28.5 11.5T440-600v160q0 17 11.5 28.5T480-400Zm0 320q-74 0-139.5-28.5T226-186q-49-49-77.5-114.5T120-440q0-74 28.5-139.5T226-694q49-49 114.5-77.5T480-800q62 0 119 20t107 58l28-28q11-11 28-11t28 11q11 11 11 28t-11 28l-28 28q38 50 58 107t20 119q0 74-28.5 139.5T734-186q-49 49-114.5 77.5T480-80Zm0-80q116 0 198-82t82-198q0-116-82-198t-198-82q-116 0-198 82t-82 198q0 116 82 198t198 82Zm0-280Z"
  },
  "speed": {
    viewBox: "0 -960 960 960",
    d: "M418-340q24 24 62 23.5t56-27.5l169-253q9-14-2.5-25.5T677-625L424-456q-27 18-28.5 55t22.5 61Zm62-460q36 0 71 6t68 19q16 6 34 22.5t10 31.5q-8 15-36 20t-45-1q-25-9-50.5-13.5T480-720q-133 0-226.5 93.5T160-400q0 42 11.5 83t32.5 77h552q23-38 33.5-79t10.5-85q0-26-4.5-51T782-504q-6-17-2-33t18-27q13-10 28.5-6t21.5 18q15 35 23 71.5t9 74.5q1 57-13 109t-41 99q-11 18-30 28t-40 10H204q-21 0-40-10t-30-28q-26-45-40-95.5T80-400q0-83 31.5-155.5t86-127Q252-737 325-768.5T480-800Zm7 313Z"
  },
  "image": {
    viewBox: "0 -960 960 960",
    d: "M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h560q33 0 56.5 23.5T840-760v560q0 33-23.5 56.5T760-120H200Zm0-80h560v-560H200v560Zm0 0v-560 560Zm80-80h400q12 0 18-11t-2-21L586-459q-6-8-16-8t-16 8L450-320l-74-99q-6-8-16-8t-16 8l-80 107q-8 10-2 21t18 11Z"
  },
  "map": {
    viewBox: "0 -960 960 960",
    d: "m574-129-214-75-186 72q-10 4-19.5 2.5T137-136q-8-5-12.5-13.5T120-169v-561q0-13 7.5-23t20.5-15l186-63q6-2 12.5-3t13.5-1q7 0 13.5 1t12.5 3l214 75 186-72q10-4 19.5-2.5T823-824q8 5 12.5 13.5T840-791v561q0 13-7.5 23T812-192l-186 63q-6 2-12.5 3t-13.5 1q-7 0-13.5-1t-12.5-3Zm-14-89v-468l-160-56v468l160 56Zm80 0 120-40v-474l-120 46v468Zm-440-10 120-46v-468l-120 40v474Zm440-458v468-468Zm-320-56v468-468Z"
  },
  "star": {
    viewBox: "0 -960 960 960",
    d: "m354-287 126-76 126 77-33-144 111-96-146-13-58-136-58 135-146 13 111 97-33 143Zm126 18L314-169q-11 7-23 6t-21-8q-9-7-14-17.5t-2-23.5l44-189-147-127q-10-9-12.5-20.5T140-571q4-11 12-18t22-9l194-17 75-178q5-12 15.5-18t21.5-6q11 0 21.5 6t15.5 18l75 178 194 17q14 2 22 9t12 18q4 11 1.5 22.5T809-528L662-401l44 189q3 13-2 23.5T690-171q-9 7-21 8t-23-6L480-269Zm0-201Z"
  },
  "view_carousel": {
    viewBox: "0 -960 960 960",
    d: "M80-360v-240q0-33 23.5-56.5T160-680q33 0 56.5 23.5T240-600v240q0 33-23.5 56.5T160-280q-33 0-56.5-23.5T80-360Zm280 160q-33 0-56.5-23.5T280-280v-400q0-33 23.5-56.5T360-760h240q33 0 56.5 23.5T680-680v400q0 33-23.5 56.5T600-200H360Zm360-160v-240q0-33 23.5-56.5T800-680q33 0 56.5 23.5T880-600v240q0 33-23.5 56.5T800-280q-33 0-56.5-23.5T720-360Zm-360 80h240v-400H360v400Zm120-200Z"
  },
  "tab": {
    viewBox: "0 -960 960 960",
    d: "M160-240h640v-320H560q-17 0-28.5-11.5T520-600v-120H160v480Zm0 80q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80v-480 480Z"
  },
  "visibility": {
    viewBox: "0 -960 960 960",
    d: "M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-134 0-244.5-72T61-462q-5-9-7.5-18.5T51-500q0-10 2.5-19.5T61-538q64-118 174.5-190T480-800q134 0 244.5 72T899-538q5 9 7.5 18.5T909-500q0 10-2.5 19.5T899-462q-64 118-174.5 190T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z"
  },
  "web_asset": {
    viewBox: "0 -960 960 960",
    d: "M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm0-80h640v-400H160v400Z"
  },
  "sell": {
    viewBox: "0 -960 960 960",
    d: "M856-390 570-104q-12 12-27 18t-30 6q-15 0-30-6t-27-18L103-457q-11-11-17-25.5T80-513v-287q0-33 23.5-56.5T160-880h287q16 0 31 6.5t26 17.5l352 353q12 12 17.5 27t5.5 30q0 15-5.5 29.5T856-390ZM513-160l286-286-353-354H160v286l353 354ZM260-640q25 0 42.5-17.5T320-700q0-25-17.5-42.5T260-760q-25 0-42.5 17.5T200-700q0 25 17.5 42.5T260-640Zm220 160Z"
  },
  "menu_open": {
    viewBox: "0 -960 960 960",
    d: "M160-240q-17 0-28.5-11.5T120-280q0-17 11.5-28.5T160-320h440q17 0 28.5 11.5T640-280q0 17-11.5 28.5T600-240H160Zm596-68L612-452q-12-12-12-28t12-28l144-144q11-11 28-11t28 11q11 11 11 28t-11 28L696-480l116 116q11 11 11 28t-11 28q-11 11-28 11t-28-11ZM160-440q-17 0-28.5-11.5T120-480q0-17 11.5-28.5T160-520h320q17 0 28.5 11.5T520-480q0 17-11.5 28.5T480-440H160Zm0-200q-17 0-28.5-11.5T120-680q0-17 11.5-28.5T160-720h440q17 0 28.5 11.5T640-680q0 17-11.5 28.5T600-640H160Z"
  },
  "database": {
    viewBox: "0 -960 960 960",
    d: "M480-120q-151 0-255.5-46.5T120-280v-400q0-66 105.5-113T480-840q149 0 254.5 47T840-680v400q0 67-104.5 113.5T480-120Zm0-479q89 0 179-25.5T760-679q-11-29-100.5-55T480-760q-91 0-178.5 25.5T200-679q14 30 101.5 55T480-599Zm0 199q42 0 81-4t74.5-11.5q35.5-7.5 67-18.5t57.5-25v-120q-26 14-57.5 25t-67 18.5Q600-528 561-524t-81 4q-42 0-82-4t-75.5-11.5Q287-543 256-554t-56-25v120q25 14 56 25t66.5 18.5Q358-408 398-404t82 4Zm0 200q46 0 93.5-7t87.5-18.5q40-11.5 67-26t32-29.5v-98q-26 14-57.5 25t-67 18.5Q600-328 561-324t-81 4q-42 0-82-4t-75.5-11.5Q287-343 256-354t-56-25v99q5 15 31.5 29t66.5 25.5q40 11.5 88 18.5t94 7Z"
  },
  "support_agent": {
    viewBox: "0 -960 960 960",
    d: "M480-120q-17 0-28.5-11.5T440-160q0-17 11.5-28.5T480-200h280v-284q0-117-81.5-198.5T480-764q-117 0-198.5 81.5T200-484v204q0 17-11.5 28.5T160-240q-33 0-56.5-23.5T80-320v-80q0-21 10.5-39.5T120-469l3-53q8-68 39.5-126t79-101q47.5-43 109-67T480-840q68 0 129 24t109 66.5Q766-707 797-649t40 126l3 52q19 9 29.5 27t10.5 38v92q0 20-10.5 38T840-249v49q0 33-23.5 56.5T760-120H480ZM360-400q-17 0-28.5-11.5T320-440q0-17 11.5-28.5T360-480q17 0 28.5 11.5T400-440q0 17-11.5 28.5T360-400Zm240 0q-17 0-28.5-11.5T560-440q0-17 11.5-28.5T600-480q17 0 28.5 11.5T640-440q0 17-11.5 28.5T600-400Zm-359-62q-7-106 64-182t177-76q89 0 156.5 56.5T720-519q-91-1-167.5-49T435-698q-16 80-67.5 142.5T241-462Z"
  },
  "arrow_outward": {
    viewBox: "0 -960 960 960",
    d: "M640-624 284-268q-11 11-28 11t-28-11q-11-11-11-28t11-28l356-356H280q-17 0-28.5-11.5T240-720q0-17 11.5-28.5T280-760h400q17 0 28.5 11.5T720-720v400q0 17-11.5 28.5T680-280q-17 0-28.5-11.5T640-320v-304Z"
  },
  "arrow_forward": {
    viewBox: "0 -960 960 960",
    d: "M647-440H200q-17 0-28.5-11.5T160-480q0-17 11.5-28.5T200-520h447L451-716q-12-12-11.5-28t12.5-28q12-11 28-11.5t28 11.5l264 264q6 6 8.5 13t2.5 15q0 8-2.5 15t-8.5 13L508-188q-11 11-27.5 11T452-188q-12-12-12-28.5t12-28.5l195-195Z"
  },
  "add": {
    viewBox: "0 -960 960 960",
    d: "M440-440H240q-17 0-28.5-11.5T200-480q0-17 11.5-28.5T240-520h200v-200q0-17 11.5-28.5T480-760q17 0 28.5 11.5T520-720v200h200q17 0 28.5 11.5T760-480q0 17-11.5 28.5T720-440H520v200q0 17-11.5 28.5T480-200q-17 0-28.5-11.5T440-240v-200Z"
  },
  "menu_book": {
    viewBox: "0 -960 960 960",
    d: "M260-320q47 0 91.5 10.5T440-278v-394q-41-24-87-36t-93-12q-36 0-71.5 7T120-692v396q35-12 69.5-18t70.5-6Zm260 42q44-21 88.5-31.5T700-320q36 0 70.5 6t69.5 18v-396q-33-14-68.5-21t-71.5-7q-47 0-93 12t-87 36v394Zm-40 97q-14 0-26.5-3.5T430-194q-39-23-82-34.5T260-240q-42 0-82.5 11T100-198q-21 11-40.5-1T40-234v-482q0-11 5.5-21T62-752q46-24 96-36t102-12q58 0 113.5 15T480-740q51-30 106.5-45T700-800q52 0 102 12t96 36q11 5 16.5 15t5.5 21v482q0 23-19.5 35t-40.5 1q-37-20-77.5-31T700-240q-45 0-88 11.5T530-194q-11 6-23.5 9.5T480-181ZM280-494Zm280-115q0-9 6.5-18.5T581-640q29-10 58-15t61-5q20 0 39.5 2.5T778-651q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-600q-26 0-51 5t-48 13q-18 7-29.5-1T560-609Zm0 220q0-9 6.5-18.5T581-420q29-10 58-15t61-5q20 0 39.5 2.5T778-431q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-380q-26 0-51 4.5T601-363q-18 7-29.5-.5T560-389Zm0-110q0-9 6.5-18.5T581-530q29-10 58-15t61-5q20 0 39.5 2.5T778-541q9 2 15.5 10t6.5 18q0 17-11 25t-28 4q-14-3-29.5-4.5T700-490q-26 0-51 5t-48 13q-18 7-29.5-1T560-499Z"
  },
  "forum": {
    viewBox: "0 -960 960 960",
    d: "M280-240q-17 0-28.5-11.5T240-280v-80h520v-360h80q17 0 28.5 11.5T880-680v503q0 27-24.5 37.5T812-148l-92-92H280Zm-40-200-92 92q-19 19-43.5 8.5T80-377v-463q0-17 11.5-28.5T120-880h520q17 0 28.5 11.5T680-840v360q0 17-11.5 28.5T640-440H240Zm360-80v-280H160v280h440Zm-440 0v-280 280Z"
  },
  "toggle_on": {
    viewBox: "0 -960 960 960",
    d: "M280-240q-100 0-170-70T40-480q0-100 70-170t170-70h400q100 0 170 70t70 170q0 100-70 170t-170 70H280Zm0-80h400q66 0 113-47t47-113q0-66-47-113t-113-47H280q-66 0-113 47t-47 113q0 66 47 113t113 47Zm400-40q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35ZM480-480Z"
  },
  "toggle_off": {
    viewBox: "0 -960 960 960",
    d: "M280-240q-100 0-170-70T40-480q0-100 70-170t170-70h400q100 0 170 70t70 170q0 100-70 170t-170 70H280Zm0-80h400q66 0 113-47t47-113q0-66-47-113t-113-47H280q-66 0-113 47t-47 113q0 66 47 113t113 47Zm0-40q50 0 85-35t35-85q0-50-35-85t-85-35q-50 0-85 35t-35 85q0 50 35 85t85 35Zm200-120Z"
  },
  "search": {
    viewBox: "0 -960 960 960",
    d: "M380-320q-109 0-184.5-75.5T120-580q0-109 75.5-184.5T380-840q109 0 184.5 75.5T640-580q0 44-14 83t-38 69l224 224q11 11 11 28t-11 28q-11 11-28 11t-28-11L532-372q-30 24-69 38t-83 14Zm0-80q75 0 127.5-52.5T560-580q0-75-52.5-127.5T380-760q-75 0-127.5 52.5T200-580q0 75 52.5 127.5T380-400Z"
  },
  "search_off": {
    viewBox: "0 -960 960 960",
    d: "m280-252 56 57q6 6 14 6t14-6q6-6 6-14.5t-6-14.5l-56-56 57-57q6-6 6-14t-6-14q-6-6-14-6t-14 6l-57 57-57-57q-6-6-14-6t-14 6q-6 6-6 14t6 14l57 57-57 57q-6 6-6 14t6 14q6 6 14 6t14-6l57-57Zm0 172q-83 0-141.5-58.5T80-280q0-83 58.5-141.5T280-480q83 0 141.5 58.5T480-280q0 83-58.5 141.5T280-80Zm288-296q-12-13-25.5-26.5T516-428q38-24 61-64t23-88q0-75-52.5-127.5T420-760q-75 0-127.5 52.5T240-580q0 6 .5 11.5T242-557q-18 2-39.5 8T164-535q-2-11-3-22t-1-23q0-109 75.5-184.5T420-840q109 0 184.5 75.5T680-580q0 43-13.5 81.5T629-428l223 224q11 11 11.5 27.5T852-148q-11 11-28 11t-28-11L568-376Z"
  },
  "lock": {
    viewBox: "0 -960 960 960",
    d: "M240-80q-33 0-56.5-23.5T160-160v-400q0-33 23.5-56.5T240-640h40v-80q0-83 58.5-141.5T480-920q83 0 141.5 58.5T680-720v80h40q33 0 56.5 23.5T800-560v400q0 33-23.5 56.5T720-80H240Zm0-80h480v-400H240v400Zm240-120q33 0 56.5-23.5T560-360q0-33-23.5-56.5T480-440q-33 0-56.5 23.5T400-360q0 33 23.5 56.5T480-280ZM360-640h240v-80q0-50-35-85t-85-35q-50 0-85 35t-35 85v80ZM240-160v-400 400Z"
  },
  "view_list": {
    viewBox: "0 -960 960 960",
    d: "M120-280v-400q0-33 23.5-56.5T200-760h560q33 0 56.5 23.5T840-680v400q0 33-23.5 56.5T760-200H200q-33 0-56.5-23.5T120-280Zm80-320h80v-80h-80v80Zm160 0h400v-80H360v80Zm0 160h400v-80H360v80Zm0 160h400v-80H360v80Zm-160 0h80v-80h-80v80Zm0-160h80v-80h-80v80Z"
  },
  "check_circle": {
    viewBox: "0 -960 960 960",
    d: "m424-408-86-86q-11-11-28-11t-28 11q-11 11-11 28t11 28l114 114q12 12 28 12t28-12l226-226q11-11 11-28t-11-28q-11-11-28-11t-28 11L424-408Zm56 328q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z"
  },
  "bolt": {
    viewBox: "0 -960 960 960",
    d: "m422-232 207-248H469l29-227-185 267h139l-30 208Zm-62-128H236q-24 0-35.5-21.5T203-423l299-430q10-14 26-19.5t33 .5q17 6 25 21t6 32l-32 259h155q26 0 36.5 23t-6.5 43L416-100q-11 13-27 17t-31-3q-15-7-23.5-21.5T328-139l32-221Zm111-110Z"
  },
  "check": {
    viewBox: "0 -960 960 960",
    d: "m382-354 339-339q12-12 28-12t28 12q12 12 12 28.5T777-636L410-268q-12 12-28 12t-28-12L182-440q-12-12-11.5-28.5T183-497q12-12 28.5-12t28.5 12l142 143Z"
  },
  "close": {
    viewBox: "0 -960 960 960",
    d: "M480-424 284-228q-11 11-28 11t-28-11q-11-11-11-28t11-28l196-196-196-196q-11-11-11-28t11-28q11-11 28-11t28 11l196 196 196-196q11-11 28-11t28 11q11 11 11 28t-11 28L536-480l196 196q11 11 11 28t-11 28q-11 11-28 11t-28-11L480-424Z"
  }
};

/***/ }),

/***/ "./src/____dashboard/components/common/NotifyMeModal.tsx":
/*!***************************************************************!*\
  !*** ./src/____dashboard/components/common/NotifyMeModal.tsx ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/transitions/transition.js");
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/dialog/dialog.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/ajax */ "./src/____dashboard/utils/ajax.ts");







const NotifyMeModal = ({
  isOpen,
  onClose,
  blockTitle,
  isSubscribed,
  onSubscribed
}) => {
  const [email, setEmail] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [websiteHoneypot, setWebsiteHoneypot] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [isSubmitting, setIsSubmitting] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [errorMessage, setErrorMessage] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (isOpen) {
      setErrorMessage("");
    }
  }, [isOpen, blockTitle]);
  const handleSubmit = e => {
    e.preventDefault();
    setErrorMessage("");
    if (!(0,_utils_ajax__WEBPACK_IMPORTED_MODULE_4__.isValidEmail)(email)) {
      setErrorMessage((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Please enter a valid email address.", "boostify-blocks"));
      return;
    }
    setIsSubmitting(true);
    (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_4__.subscribeToProWaitlist)({
      email,
      website: websiteHoneypot,
      blockTitle
    }).then(response => {
      setIsSubmitting(false);
      if (response?.success) {
        onSubscribed();
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("You're on the Pro waitlist! We'll be in touch soon.", "boostify-blocks"));
        onClose();
      } else {
        const msg = response?.data?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Subscription failed. Please try again.", "boostify-blocks");
        setErrorMessage(msg);
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(msg);
      }
    }).catch(err => {
      setIsSubmitting(false);
      const msg = err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Unable to connect to the waitlist service. Please try again.", "boostify-blocks");
      setErrorMessage(msg);
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(msg);
    });
  };
  const modalTitle = blockTitle ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %s: Block title */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Get notified when %s is available", "boostify-blocks"), blockTitle) : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Get notified when Boostify Pro launches", "boostify-blocks");
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Root, {
    show: isOpen,
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog, {
    as: "div",
    className: "bb-modal-root",
    onClose: () => {
      if (!isSubmitting) {
        onClose();
      }
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0",
    enterTo: "opacity-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100",
    leaveTo: "opacity-0"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog.Overlay, {
    className: "bb-modal-overlay"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-modal-center-trick",
    "aria-hidden": "true"
  }, "\u200B"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0 scale-95",
    enterTo: "opacity-100 scale-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100 scale-100",
    leaveTo: "opacity-0 scale-95"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-dialog bb-modal-notify"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onClose,
    className: "bb-modal-close",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Close modal", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "close",
    size: 18
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-pro-badge-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-pro bb-badge-pro-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "bolt",
    size: 12,
    className: "bb-icon-pro"
  }), "PRO"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-modal-coming-soon"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Coming soon", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog.Title, {
    as: "h3",
    className: "bb-modal-title"
  }, modalTitle), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "bb-modal-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Boostify Pro brings powerful WooCommerce superpowers including Popup Builder, Mega Menu, Dynamic Content, and Pricing Tables. Join the waitlist for early access and product updates.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", null, isSubscribed ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-success"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "check_circle",
    size: 22,
    className: "bb-icon-success"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-success-col"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-success-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("You're already on the waitlist!", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-success-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("We'll email you with early access and updates when Boostify Pro is ready.", "boostify-blocks")))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("form", {
    onSubmit: handleSubmit,
    className: "bb-modal-form"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    name: "website",
    value: websiteHoneypot,
    onChange: e => setWebsiteHoneypot(e.target.value),
    className: "bb-honeypot",
    tabIndex: -1,
    autoComplete: "off"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-form-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    id: "bb-notify-email",
    type: "email",
    required: true,
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Email address", "boostify-blocks"),
    placeholder: "you@example.com",
    value: email,
    onChange: e => {
      setEmail(e.target.value);
      if (errorMessage) setErrorMessage("");
    },
    disabled: isSubmitting,
    className: "bb-modal-input"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "submit",
    disabled: isSubmitting,
    className: "bb-modal-btn-submit"
  }, isSubmitting && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    className: "animate-spin h-4 w-4 text-white",
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
    className: "opacity-25",
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    strokeWidth: "4"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    className: "opacity-75",
    fill: "currentColor",
    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
  })), isSubmitting ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Subscribing...", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Notify me", "boostify-blocks"))), errorMessage && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-error"
  }, errorMessage), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("p", {
    className: "bb-modal-note"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Your email is sent to woostify.com solely to notify you when Boostify Pro is released. No spam, ever.", "boostify-blocks")))))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (NotifyMeModal);

/***/ }),

/***/ "./src/____dashboard/components/common/SaveBar.tsx":
/*!*********************************************************!*\
  !*** ./src/____dashboard/components/common/SaveBar.tsx ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);



const SaveBar = ({
  dirtyCount,
  isSaving,
  onSave,
  onDiscard
}) => {
  if (dirtyCount <= 0) {
    return null;
  }
  const label = dirtyCount === 1 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("1 unsaved change", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)(/* translators: %d: number of unsaved changes */
  (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("%d unsaved changes", "boostify-blocks"), dirtyCount);
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    role: "region",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Unsaved changes", "boostify-blocks"),
    className: "bb-savebar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-savebar-indicator"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-savebar-dot"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, label)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-savebar-actions"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    disabled: isSaving,
    onClick: onDiscard,
    className: "bb-savebar-btn-discard"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Discard", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    disabled: isSaving,
    onClick: onSave,
    className: "bb-savebar-btn-save"
  }, isSaving && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    className: "animate-spin -ml-0.5 h-3.5 w-3.5 text-white",
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
    className: "opacity-25",
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    strokeWidth: "4"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    className: "opacity-75",
    fill: "currentColor",
    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
  })), isSaving ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Saving...", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Save changes", "boostify-blocks"))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SaveBar);

/***/ }),

/***/ "./src/____dashboard/components/overview/OverviewPage.tsx":
/*!****************************************************************!*\
  !*** ./src/____dashboard/components/overview/OverviewPage.tsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/transitions/transition.js");
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/dialog/dialog.js");
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/ajax */ "./src/____dashboard/utils/ajax.ts");
/* harmony import */ var _data_constants__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../data/constants */ "./src/____dashboard/data/constants.ts");








const OverviewPage = ({
  meta,
  activeBlocksCount,
  totalBlocksCount,
  onGoToBlocks,
  isSubscribed: isSubscribedProp,
  onSubscribed
}) => {
  var _meta$isWaitlistSubsc;
  const ACCENT_COLOR = "#635bff";
  const [isChangelogOpen, setIsChangelogOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);

  // Waitlist form state
  const [email, setEmail] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [websiteHoneypot, setWebsiteHoneypot] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [isSubmitting, setIsSubmitting] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [internalSubscribed, setInternalSubscribed] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)((_meta$isWaitlistSubsc = meta?.isWaitlistSubscribed) !== null && _meta$isWaitlistSubsc !== void 0 ? _meta$isWaitlistSubsc : false);
  const isSubscribed = isSubscribedProp !== undefined ? isSubscribedProp : internalSubscribed;
  const changelog = meta?.changelog || [];
  const recentChangelogs = changelog.slice(0, 2);
  const urls = meta?.urls || _data_constants__WEBPACK_IMPORTED_MODULE_5__.DEFAULT_URLS;
  const activePct = totalBlocksCount > 0 ? Math.round(activeBlocksCount / totalBlocksCount * 100) : 0;
  const handleWaitlistSubmit = e => {
    e.preventDefault();
    if (!(0,_utils_ajax__WEBPACK_IMPORTED_MODULE_4__.isValidEmail)(email)) {
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Please enter a valid email address.", "boostify-blocks"));
      return;
    }
    setIsSubmitting(true);
    (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_4__.subscribeToProWaitlist)({
      email,
      website: websiteHoneypot
    }).then(response => {
      setIsSubmitting(false);
      if (response?.success) {
        setInternalSubscribed(true);
        onSubscribed && onSubscribed();
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("You're on the Pro waitlist! We'll be in touch soon.", "boostify-blocks"));
      } else {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(response?.data?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Subscription failed. Please try again.", "boostify-blocks"));
      }
    }).catch(err => {
      setIsSubmitting(false);
      const msg = err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Unable to connect to the waitlist service. Please try again.", "boostify-blocks");
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(msg);
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("main", {
    className: "bb-page-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-title-group"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h1", {
    className: "bb-page-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Welcome to Boostify Blocks", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-subtitle"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Extra blocks for the WordPress block editor. Turn on what you need, leave off what you don’t.", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-overview-grid"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-overview-col-main"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-overview-card"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-overview-card-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", {
    className: "bb-overview-card-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Get started", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: urls.docs,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-link-arrow"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Read the guide", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_outward",
    size: 15
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-grid"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-num"
  }, "01"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Pick your blocks", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Enable only what your site uses to keep the editor clean and fast.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-num"
  }, "02"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Open the editor", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Type", "boostify-blocks"), " ", (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-code-inline"
  }, "/boostify"), " ", (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("or find the Boostify category in the inserter.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-num"
  }, "03"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Style it your way", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-step-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Every block has layout, typography and color controls in the sidebar.", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-btn-group"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: urls.newPage,
    className: "bb-btn-primary"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "add",
    size: 18
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Create a new page", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onGoToBlocks,
    className: "bb-btn-outline"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Manage blocks", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-overview-card bb-card-compact"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-overview-card-header bb-header-tight"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", {
    className: "bb-overview-card-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("What’s new", "boostify-blocks")), changelog.length > 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => setIsChangelogOpen(true),
    className: "bb-link-arrow"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Full changelog", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_outward",
    size: 15
  }))), recentChangelogs.length === 0 ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-changelog-empty"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("No changelog entries found.", "boostify-blocks")) : recentChangelogs.map((item, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: item.version,
    className: "bb-changelog-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-changelog-ver"
  }, item.version), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-changelog-col"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-changelog-title"
  }, idx === 0 ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Latest Release Update", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Previous Release", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-changelog-desc"
  }, item.items.join(" · "))))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-overview-col-side"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-overview-card bb-card-stat"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-stat-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Active blocks", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-stat-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-stat-number"
  }, activeBlocksCount), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-stat-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("of", "boostify-blocks"), " ", totalBlocksCount)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-progress-bar"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-progress-bar-fill",
    style: {
      width: `${activePct}%`
    }
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: onGoToBlocks,
    className: "bb-link-arrow"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Manage blocks", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_forward",
    size: 16
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-pro-banner"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-pro-badge-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-badge-pro bb-badge-pro-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "bolt",
    size: 12
  }), "PRO"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-pro-coming-soon"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Coming soon", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-pro-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("More blocks, dynamic content and premium templates.", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-pro-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Join the waitlist to get early access and product updates.", "boostify-blocks")), isSubscribed ? (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-pro-success"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "check_circle",
    size: 18,
    className: "bb-icon-success"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", null, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("You're on the waitlist! We'll be in touch soon.", "boostify-blocks"))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("form", {
    onSubmit: handleWaitlistSubmit,
    className: "bb-pro-form"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    name: "website",
    value: websiteHoneypot,
    onChange: e => setWebsiteHoneypot(e.target.value),
    className: "bb-honeypot",
    tabIndex: -1,
    autoComplete: "off"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "email",
    required: true,
    placeholder: "you@example.com",
    value: email,
    onChange: e => setEmail(e.target.value),
    disabled: isSubmitting,
    className: "bb-pro-input"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "submit",
    disabled: isSubmitting,
    className: "bb-pro-btn"
  }, isSubmitting ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Sending...", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Notify me", "boostify-blocks")))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-overview-card bb-card-resources"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: urls.docs,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-resource-link"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "menu_book",
    size: 20
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-resource-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Documentation", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_outward",
    size: 16,
    className: "bb-icon-muted"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: urls.community,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-resource-link"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "forum",
    size: 20
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-resource-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Community support", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_outward",
    size: 16,
    className: "bb-icon-muted"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("a", {
    href: urls.rate,
    target: "_blank",
    rel: "noopener noreferrer",
    className: "bb-resource-link"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "star",
    size: 20
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-resource-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Rate on WordPress.org", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "arrow_outward",
    size: 16,
    className: "bb-icon-muted"
  }))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Transition.Root, {
    show: isChangelogOpen,
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_7__.Dialog, {
    as: "div",
    className: "bb-modal-root",
    onClose: () => setIsChangelogOpen(false)
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0",
    enterTo: "opacity-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100",
    leaveTo: "opacity-0"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-overlay"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-modal-center-trick",
    "aria-hidden": "true"
  }, "\u200B"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0 scale-95",
    enterTo: "opacity-100 scale-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100 scale-100",
    leaveTo: "opacity-0 scale-95"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-dialog bb-modal-changelog"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-cl-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_7__.Dialog.Title, {
    as: "h3",
    className: "bb-cl-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Changelog", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => setIsChangelogOpen(false),
    className: "bb-cl-close",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Close", "boostify-blocks")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "close",
    size: 20
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-cl-body"
  }, changelog.map((entry, entryIdx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: entry.version,
    className: "bb-cl-entry"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-cl-version-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-cl-badge"
  }, "v", entry.version), entryIdx === 0 && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-cl-badge-latest"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Latest", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("ul", {
    className: "bb-cl-list"
  }, entry.items.map((bullet, idx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("li", {
    key: idx,
    className: "bb-cl-item"
  }, bullet)))))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-cl-footer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => setIsChangelogOpen(false),
    className: "bb-cl-btn-close"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Close", "boostify-blocks")))))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (OverviewPage);

/***/ }),

/***/ "./src/____dashboard/components/settings/AssetGenerationControl.tsx":
/*!**************************************************************************!*\
  !*** ./src/____dashboard/components/settings/AssetGenerationControl.tsx ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/transitions/transition.js");
/* harmony import */ var _headlessui_react__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @headlessui/react */ "./node_modules/@headlessui/react/dist/components/dialog/dialog.js");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../utils/ajax */ "./src/____dashboard/utils/ajax.ts");







const AssetGenerationControl = () => {
  const [isModalOpen, setIsModalOpen] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isLoading, setIsLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const cancelButtonRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const handleRegenerate = () => {
    setIsLoading(true);
    (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_4__.postAjax)({
      action: "boostify_blocks_regenerate_assets",
      timeout: 25000
    }).then(response => {
      setIsLoading(false);
      setIsModalOpen(false);
      if (response?.success) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Assets Regenerated!", "boostify-blocks"));
      } else {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(response?.data?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Failed to regenerate assets.", "boostify-blocks"));
      }
    }).catch(err => {
      setIsLoading(false);
      setIsModalOpen(false);
      const msg = err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Failed to regenerate assets. Please try again.", "boostify-blocks");
      react_hot_toast__WEBPACK_IMPORTED_MODULE_3__["default"].error(msg);
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(react__WEBPACK_IMPORTED_MODULE_0__.Fragment, null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-row is-nested"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-col-text"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Regenerate CSS & Assets", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear and recreate all cached CSS files for Boostify blocks. Use this if you notice visual glitches after updating theme or plugins.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => setIsModalOpen(true),
    disabled: isLoading,
    className: "bb-btn-outline bb-regen-btn"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "autorenew",
    size: 17
  }), (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Regenerate Assets", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Root, {
    show: isModalOpen,
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog, {
    as: "div",
    className: "bb-modal-root",
    initialFocus: cancelButtonRef,
    onClose: () => {
      if (!isLoading) {
        setIsModalOpen(false);
      }
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0",
    enterTo: "opacity-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100",
    leaveTo: "opacity-0"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-overlay"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-modal-center-trick",
    "aria-hidden": "true"
  }, "\u200B"), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_5__.Transition.Child, {
    as: react__WEBPACK_IMPORTED_MODULE_0__.Fragment,
    enter: "ease-out duration-200",
    enterFrom: "opacity-0 scale-95",
    enterTo: "opacity-100 scale-100",
    leave: "ease-in duration-150",
    leaveFrom: "opacity-100 scale-100",
    leaveTo: "opacity-0 scale-95"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-dialog"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-header-row"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog.Title, {
    as: "h3",
    className: "bb-modal-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Regenerate Assets", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: () => {
      if (!isLoading) {
        setIsModalOpen(false);
      }
    },
    className: "bb-modal-close"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "close",
    size: 18
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_headlessui_react__WEBPACK_IMPORTED_MODULE_6__.Dialog.Description, {
    as: "div",
    className: "bb-modal-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Please note that after regeneration, it is recommended to purge all your cache to ensure that old assets are not served, preventing potential frontend breaking issues.", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-modal-footer"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    ref: cancelButtonRef,
    type: "button",
    disabled: isLoading,
    onClick: () => setIsModalOpen(false),
    className: "bb-modal-btn-cancel"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Cancel", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    disabled: isLoading,
    onClick: handleRegenerate,
    className: "bb-modal-btn-action"
  }, isLoading && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    className: "animate-spin -ml-0.5 h-3.5 w-3.5 text-white",
    xmlns: "http://www.w3.org/2000/svg",
    fill: "none",
    viewBox: "0 0 24 24"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("circle", {
    className: "opacity-25",
    cx: "12",
    cy: "12",
    r: "10",
    stroke: "currentColor",
    strokeWidth: "4"
  }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("path", {
    className: "opacity-75",
    fill: "currentColor",
    d: "M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
  })), isLoading ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Regenerating...", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Regenerate", "boostify-blocks")))))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (AssetGenerationControl);

/***/ }),

/***/ "./src/____dashboard/components/settings/FontSelectionControl.tsx":
/*!************************************************************************!*\
  !*** ./src/____dashboard/components/settings/FontSelectionControl.tsx ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _FontMultiSelect__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../FontMultiSelect */ "./src/____dashboard/components/FontMultiSelect.tsx");




const FontSelectionControl = ({
  enabled,
  selectedFonts = [],
  onToggle,
  onChangeFonts
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-control"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-row is-nested"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-col-text"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Allow Only Selected Fonts", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-desc"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Restrict typography choices across all Boostify blocks to a pre-approved list of fonts.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    role: "switch",
    "aria-checked": enabled,
    onClick: () => onToggle(!enabled),
    className: "bb-switch"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-switch-thumb"
  }))), enabled && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-font-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-font-label"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Select approved fonts:", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_FontMultiSelect__WEBPACK_IMPORTED_MODULE_2__["default"], {
    value: selectedFonts,
    onChange: onChangeFonts
  })));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (FontSelectionControl);

/***/ }),

/***/ "./src/____dashboard/components/settings/SettingsPage.tsx":
/*!****************************************************************!*\
  !*** ./src/____dashboard/components/settings/SettingsPage.tsx ***!
  \****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronLeftIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__);
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @heroicons/react/24/outline */ "./node_modules/@heroicons/react/24/outline/ChevronRightIcon.js");
/* harmony import */ var _heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6___default = /*#__PURE__*/__webpack_require__.n(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _SettingsSectionCard__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./SettingsSectionCard */ "./src/____dashboard/components/settings/SettingsSectionCard.tsx");
/* harmony import */ var _data_settingsSchema__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../data/settingsSchema */ "./src/____dashboard/data/settingsSchema.ts");







const VALID_CATEGORY_IDS = ["editor", "performance", "block-settings", "site-visibility"];

// Precompute lowercase searchable text per field once since SETTINGS_CATEGORIES is static.
const FIELD_SEARCH_INDEX = (() => {
  const index = {};
  for (const category of _data_settingsSchema__WEBPACK_IMPORTED_MODULE_4__.SETTINGS_CATEGORIES) {
    for (const section of category.sections) {
      for (const field of section.fields) {
        index[field.key] = [field.label, field.desc || "", field.searchKeywords || "", section.title || "", category.title].join(" ").toLowerCase();
      }
    }
  }
  return index;
})();
function getInitialTabFromUrl() {
  if (typeof window === "undefined") {
    return "editor";
  }
  const tabParam = new URLSearchParams(window.location.search).get("tab");
  if (tabParam && VALID_CATEGORY_IDS.includes(tabParam)) {
    return tabParam;
  }
  return "editor";
}
const SettingsPage = ({
  settings,
  dirtyKeys = [],
  onUpdateSetting,
  themeLayoutGlobal,
  showSample = true
}) => {
  const [activeCategory, setActiveCategory] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(getInitialTabFromUrl);
  const [searchQuery, setSearchQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const navRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const [scrollState, setScrollState] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    canScrollLeft: false,
    canScrollRight: false,
    hasOverflow: false,
    thumbWidthPct: 100,
    thumbLeftPct: 0
  });
  const updateNavScrollState = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    const nav = navRef.current;
    if (!nav) {
      return;
    }
    const {
      scrollLeft,
      scrollWidth,
      clientWidth
    } = nav;
    const maxScroll = Math.max(0, scrollWidth - clientWidth);
    const hasOverflow = maxScroll > 2;
    const canScrollLeft = hasOverflow && scrollLeft > 2;
    const canScrollRight = hasOverflow && scrollLeft < maxScroll - 2;
    const thumbWidthPct = hasOverflow ? Math.max(20, Math.min(100, clientWidth / scrollWidth * 100)) : 100;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollLeft / maxScroll)) : 0;
    const thumbLeftPct = progress * (100 - thumbWidthPct);
    setScrollState(prev => {
      if (prev.canScrollLeft === canScrollLeft && prev.canScrollRight === canScrollRight && prev.hasOverflow === hasOverflow && Math.abs(prev.thumbWidthPct - thumbWidthPct) < 0.25 && Math.abs(prev.thumbLeftPct - thumbLeftPct) < 0.25) {
        return prev;
      }
      return {
        canScrollLeft,
        canScrollRight,
        hasOverflow,
        thumbWidthPct,
        thumbLeftPct
      };
    });
  }, []);

  // Track horizontal overflow & scroll progress on mobile/tablet nav bar
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const nav = navRef.current;
    if (!nav) {
      return;
    }
    const rafId = window.requestAnimationFrame(updateNavScrollState);
    const handleScroll = () => updateNavScrollState();
    nav.addEventListener("scroll", handleScroll, {
      passive: true
    });
    let resizeObserver = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(updateNavScrollState);
      resizeObserver.observe(nav);
    }
    window.addEventListener("resize", updateNavScrollState);
    return () => {
      window.cancelAnimationFrame(rafId);
      nav.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", updateNavScrollState);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [updateNavScrollState]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const rafId = window.requestAnimationFrame(updateNavScrollState);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeCategory, updateNavScrollState]);

  // Ensure preselected URL ?tab= item starts centered inside scrollable mobile nav
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const nav = navRef.current;
    if (!nav || nav.scrollWidth <= nav.clientWidth) {
      return;
    }
    const activeBtn = nav.querySelector(".bb-settings-nav-item.is-active");
    if (activeBtn && typeof activeBtn.scrollIntoView === "function") {
      activeBtn.scrollIntoView({
        behavior: "auto",
        block: "nearest",
        inline: "center"
      });
      window.requestAnimationFrame(updateNavScrollState);
    }
    // Run only once on initial mount
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const trimmedQuery = searchQuery.trim().toLowerCase();
  const isSearching = trimmedQuery.length > 0;
  const dirtySet = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => new Set(dirtyKeys), [dirtyKeys]);

  // Compute filtered categories, item counts, and per-category dirty indicators
  const filteredCategories = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    return _data_settingsSchema__WEBPACK_IMPORTED_MODULE_4__.SETTINGS_CATEGORIES.map(category => {
      let totalCount = 0;
      let isDirty = false;
      const filteredSections = category.sections.map(section => {
        totalCount += section.fields.length;
        const matchingFields = section.fields.filter(field => {
          var _field$dirtyTrackKeys;
          const trackedKeys = (_field$dirtyTrackKeys = field.dirtyTrackKeys) !== null && _field$dirtyTrackKeys !== void 0 ? _field$dirtyTrackKeys : [field.key];
          if (trackedKeys.some(k => dirtySet.has(k))) {
            isDirty = true;
          }
          if (!trimmedQuery) {
            return true;
          }
          return (FIELD_SEARCH_INDEX[field.key] || "").includes(trimmedQuery);
        });
        return {
          ...section,
          fields: matchingFields
        };
      }).filter(section => section.fields.length > 0);
      const matchCount = filteredSections.reduce((sum, sec) => sum + sec.fields.length, 0);
      return {
        ...category,
        sections: filteredSections,
        matchCount,
        totalCount,
        isDirty
      };
    });
  }, [trimmedQuery, dirtySet]);

  // Categories displayed in the main content pane
  const visibleGroups = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (isSearching) {
      return filteredCategories.filter(cat => cat.matchCount > 0);
    }
    const selected = filteredCategories.find(cat => cat.id === activeCategory);
    return selected ? [selected] : [filteredCategories[0]];
  }, [isSearching, filteredCategories, activeCategory]);

  // Compute total visible sections for z-index ordering (top sections stack above bottom dropdowns)
  const totalVisibleSections = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => visibleGroups.reduce((sum, g) => sum + g.sections.length, 0), [visibleGroups]);
  const handleSelectCategory = (categoryId, event) => {
    setActiveCategory(categoryId);
    setSearchQuery("");
    const button = event?.currentTarget;
    const nav = button?.parentElement;
    if (button && nav && nav.scrollWidth > nav.clientWidth) {
      button.scrollIntoView?.({
        behavior: "smooth",
        block: "nearest",
        inline: "center"
      });
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      params.set("path", "settings");
      params.set("tab", categoryId);
      window.history.replaceState(null, "", `?${params.toString()}`);
    }
  };
  const handleScrollNav = direction => {
    const nav = navRef.current;
    if (!nav) {
      return;
    }
    const step = Math.max(140, Math.round(nav.clientWidth * 0.65));
    nav.scrollBy?.({
      left: direction === "left" ? -step : step,
      behavior: "smooth"
    });
  };
  const handleClearSearch = () => {
    setSearchQuery("");
  };
  let runningSectionIdx = 0;
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("main", {
    className: "bb-settings-container"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-header bb-settings-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-title-group"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h1", {
    className: "bb-page-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Settings", "boostify-blocks")), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-page-subtitle"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Global options that apply to every Boostify block.", "boostify-blocks"))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
    className: "bb-settings-search-box"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-settings-search-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "search",
    size: 18
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
    type: "text",
    value: searchQuery,
    onChange: e => setSearchQuery(e.target.value),
    onKeyDown: e => {
      if (e.key === "Escape" && searchQuery) {
        e.preventDefault();
        handleClearSearch();
      }
    },
    placeholder: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Search settings", "boostify-blocks"),
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Search settings", "boostify-blocks"),
    className: "bb-settings-search-input"
  }), isSearching && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: handleClearSearch,
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear search", "boostify-blocks"),
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear search", "boostify-blocks"),
    className: "bb-settings-search-clear"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "close",
    size: 16
  })))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-layout"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: `bb-settings-nav-wrap ${scrollState.canScrollLeft ? "can-scroll-left" : ""} ${scrollState.canScrollRight ? "can-scroll-right" : ""} ${scrollState.hasOverflow ? "has-scroll-overflow" : ""}`
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "bb-settings-nav-arrow is-left",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Scroll settings sections left", "boostify-blocks"),
    tabIndex: scrollState.canScrollLeft ? 0 : -1,
    onClick: () => handleScrollNav("left")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_5__, {
    className: "bb-settings-nav-arrow-icon",
    "aria-hidden": "true"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("nav", {
    ref: navRef,
    className: "bb-settings-nav",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Settings sections", "boostify-blocks")
  }, filteredCategories.map(cat => {
    const isActive = !isSearching && activeCategory === cat.id;
    const isDimmed = isSearching && cat.matchCount === 0;
    const displayedCount = isSearching ? cat.matchCount : cat.totalCount;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
      key: cat.id,
      type: "button",
      onClick: e => handleSelectCategory(cat.id, e),
      "aria-current": isActive ? "page" : undefined,
      className: `bb-settings-nav-item ${isActive ? "is-active" : ""} ${isDimmed ? "is-dimmed" : ""}`
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-settings-nav-icon"
    }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
      name: cat.icon,
      size: 19
    })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-settings-nav-label"
    }, cat.title), cat.isDirty && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-settings-nav-dot",
      title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Unsaved changes", "boostify-blocks")
    }), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
      className: "bb-settings-nav-count"
    }, displayedCount));
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    className: "bb-settings-nav-arrow is-right",
    "aria-label": (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Scroll settings sections right", "boostify-blocks"),
    tabIndex: scrollState.canScrollRight ? 0 : -1,
    onClick: () => handleScrollNav("right")
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_heroicons_react_24_outline__WEBPACK_IMPORTED_MODULE_6__, {
    className: "bb-settings-nav-arrow-icon",
    "aria-hidden": "true"
  })), scrollState.hasOverflow && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-nav-track",
    "aria-hidden": "true"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-nav-thumb",
    style: {
      width: `${scrollState.thumbWidthPct}%`,
      left: `${scrollState.thumbLeftPct}%`
    }
  }))), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-main"
  }, visibleGroups.length > 0 ? visibleGroups.map((group, groupIdx) => (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    key: group.id,
    className: "bb-settings-group",
    style: {
      zIndex: visibleGroups.length - groupIdx
    }
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-group-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h2", {
    className: "bb-settings-group-title"
  }, group.title), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-group-desc"
  }, group.description)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-group-sections"
  }, group.sections.map(section => {
    const zIdx = totalVisibleSections - runningSectionIdx;
    runningSectionIdx += 1;
    return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_SettingsSectionCard__WEBPACK_IMPORTED_MODULE_3__["default"], {
      key: section.id,
      section: section,
      settings: settings,
      onUpdateSetting: onUpdateSetting,
      themeLayoutGlobal: themeLayoutGlobal,
      showSample: showSample,
      zIndex: zIdx
    });
  })))) : (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-empty"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
    className: "bb-settings-empty-icon"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
    name: "search_off",
    size: 30
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-empty-title"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.sprintf)((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("No settings match “%s”", "boostify-blocks"), searchQuery.trim())), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
    type: "button",
    onClick: handleClearSearch,
    className: "bb-link-btn"
  }, (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Clear search", "boostify-blocks"))))));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SettingsPage);

/***/ }),

/***/ "./src/____dashboard/components/settings/SettingsSectionCard.tsx":
/*!***********************************************************************!*\
  !*** ./src/____dashboard/components/settings/SettingsSectionCard.tsx ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var _common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../common/DynamicIcon */ "./src/____dashboard/components/common/DynamicIcon.tsx");
/* harmony import */ var _AssetGenerationControl__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./AssetGenerationControl */ "./src/____dashboard/components/settings/AssetGenerationControl.tsx");
/* harmony import */ var _FontSelectionControl__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./FontSelectionControl */ "./src/____dashboard/components/settings/FontSelectionControl.tsx");
/* harmony import */ var _SettingsPageSiteVisibility__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../SettingsPageSiteVisibility */ "./src/____dashboard/components/SettingsPageSiteVisibility.tsx");







const SettingsSectionCard = ({
  section,
  settings,
  onUpdateSetting,
  themeLayoutGlobal,
  zIndex
}) => {
  const [visibleSecrets, setVisibleSecrets] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const toggleSecretVisibility = key => {
    setVisibleSecrets(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  const renderField = (field, isFirst) => {
    var _settings$field$depen, _ref, _settings$field$key;
    // Dependency check: disabled instead of hidden so the user sees all available options
    const isDepSatisfied = !field.dependsOn || String((_settings$field$depen = settings[field.dependsOn.key]) !== null && _settings$field$depen !== void 0 ? _settings$field$depen : "") === String(field.dependsOn.value);

    // Custom renderers
    if (field.type === "custom") {
      if (field.customComponent === "AssetGenerationButton") {
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: field.key,
          className: "bb-settings-row"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_AssetGenerationControl__WEBPACK_IMPORTED_MODULE_3__["default"], null));
      }
      if (field.customComponent === "FontSelectionControl") {
        const isEnabled = settings.allowOnlySelectedFonts === "true";
        const fonts = Array.isArray(settings.selectedFonts) ? settings.selectedFonts : typeof settings.selectedFonts === "string" ? settings.selectedFonts.split(",").map(f => f.trim()).filter(Boolean) : [];
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
          key: field.key,
          className: "bb-settings-row"
        }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_FontSelectionControl__WEBPACK_IMPORTED_MODULE_4__["default"], {
          enabled: isEnabled,
          selectedFonts: fonts,
          onToggle: checked => onUpdateSetting("allowOnlySelectedFonts", checked ? "true" : "false"),
          onChangeFonts: newFonts => onUpdateSetting("selectedFonts", newFonts.join(","))
        }));
      }
      if (field.customComponent === "SiteVisibilityControl" || field.customComponent === "SiteVisibilityComingSoon" || field.customComponent === "SiteVisibilityMaintenance") {
        const showComingSoon = field.customComponent !== "SiteVisibilityMaintenance";
        const showMaintenance = field.customComponent !== "SiteVisibilityComingSoon";
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_SettingsPageSiteVisibility__WEBPACK_IMPORTED_MODULE_5__["default"], {
          key: field.key,
          allSettings: settings,
          showComingSoon: showComingSoon,
          showMaintenance: showMaintenance,
          onChange: newSettings => {
            Object.entries(newSettings).forEach(([k, v]) => {
              if (settings[k] !== v) {
                onUpdateSetting(k, v);
              }
            });
          }
        });
      }
      return null;
    }
    const rawValue = (_ref = (_settings$field$key = settings[field.key]) !== null && _settings$field$key !== void 0 ? _settings$field$key : field.defaultValue) !== null && _ref !== void 0 ? _ref : "";

    // Toggle row
    if (field.type === "toggle") {
      var _field$defaultValue;
      const effectiveToggleVal = settings[field.key] !== undefined && settings[field.key] !== "" ? settings[field.key] : (_field$defaultValue = field.defaultValue) !== null && _field$defaultValue !== void 0 ? _field$defaultValue : "false";
      const isChecked = String(effectiveToggleVal) === "true";
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: field.key,
        className: `bb-settings-row ${!isDepSatisfied ? "is-disabled" : ""}`
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-col-text"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-label"
      }, field.label), field.desc && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-desc"
      }, field.desc), !isDepSatisfied && field.disabledHint && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-hint"
      }, field.disabledHint)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
        type: "button",
        role: "switch",
        "aria-label": field.label,
        "aria-checked": isChecked,
        disabled: !isDepSatisfied,
        onClick: () => {
          if (!isDepSatisfied) return;
          const nextVal = isChecked ? "false" : "true";
          onUpdateSetting(field.key, nextVal);
          if (field.key === "loadGoogleFontsLocally" && nextVal === "false") {
            onUpdateSetting("preloadLocalFonts", "false");
          }
        },
        className: `bb-switch ${!isDepSatisfied ? "is-disabled" : ""}`
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
        className: "bb-switch-thumb"
      })));
    }

    // Number input row
    if (field.type === "number") {
      // Strip 'px' if stored as string e.g. "1140px"
      const numValue = rawValue === "" || rawValue === undefined || rawValue === null ? "" : typeof rawValue === "string" ? rawValue.replace(/[^0-9]/g, "") : String(rawValue);
      const fallbackPlaceholder = field.key === "defaultContentWidth" && themeLayoutGlobal?.contentSize ? String(parseInt(themeLayoutGlobal.contentSize, 10) || field.defaultValue || 1200) : field.defaultValue !== undefined ? String(field.defaultValue) : "";
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: field.key,
        className: "bb-settings-row"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-col-text"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-label"
      }, field.label), field.desc && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-desc"
      }, field.desc)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("label", {
        className: "bb-number-input-wrap"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
        type: "number",
        min: 0,
        value: numValue,
        placeholder: fallbackPlaceholder,
        onChange: e => {
          const raw = e.target.value.trim();
          if (raw === "") {
            onUpdateSetting(field.key, "");
            return;
          }
          const parsed = parseInt(raw, 10);
          if (isNaN(parsed)) {
            onUpdateSetting(field.key, "");
            return;
          }
          const safeVal = Math.max(0, parsed);
          if (field.unit) {
            onUpdateSetting(field.key, `${safeVal}${field.unit}`);
          } else if (typeof rawValue === "string" && rawValue.endsWith("px")) {
            onUpdateSetting(field.key, `${safeVal}px`);
          } else {
            onUpdateSetting(field.key, safeVal);
          }
        },
        onBlur: () => {
          // Restore default value on blur for required numeric fields if left empty
          if (numValue === "" && field.key !== "defaultContentWidth" && field.defaultValue !== undefined) {
            onUpdateSetting(field.key, field.unit ? `${field.defaultValue}${field.unit}` : field.defaultValue);
          }
        },
        className: "bb-number-input"
      }), field.unit && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("span", {
        className: "bb-input-unit"
      }, field.unit)));
    }

    // Text & Secret row
    if (field.type === "text" || field.type === "secret") {
      const isSecret = field.type === "secret";
      const isVisible = visibleSecrets[field.key] || false;
      return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        key: field.key,
        className: "bb-settings-row"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-col-text"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-label"
      }, field.label), field.desc && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-settings-desc"
      }, field.desc)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
        className: "bb-text-input-wrap"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("input", {
        type: isSecret && !isVisible ? "password" : "text",
        value: rawValue,
        placeholder: field.placeholder || "",
        autoComplete: "off",
        spellCheck: false,
        onChange: e => onUpdateSetting(field.key, e.target.value),
        className: `bb-text-input ${isSecret ? "is-secret" : ""}`
      }), isSecret && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("button", {
        type: "button",
        onClick: () => toggleSecretVisibility(field.key),
        "aria-label": isVisible ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Hide key", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Show key", "boostify-blocks"),
        title: isVisible ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Hide key", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Show key", "boostify-blocks"),
        className: "bb-secret-toggle"
      }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_common_DynamicIcon__WEBPACK_IMPORTED_MODULE_2__["default"], {
        name: isVisible ? "visibility_off" : "visibility",
        size: 17
      }))));
    }
    return null;
  };
  const renderFields = () => {
    const hasComingSoon = section.fields.some(f => f.customComponent === "SiteVisibilityComingSoon");
    const hasMaintenance = section.fields.some(f => f.customComponent === "SiteVisibilityMaintenance");
    let visibilityRendered = false;
    return section.fields.map((field, idx) => {
      if (field.customComponent === "SiteVisibilityComingSoon" || field.customComponent === "SiteVisibilityMaintenance") {
        if (visibilityRendered) {
          return null;
        }
        visibilityRendered = true;
        return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)(_SettingsPageSiteVisibility__WEBPACK_IMPORTED_MODULE_5__["default"], {
          key: "site-visibility-group",
          allSettings: settings,
          showComingSoon: hasComingSoon,
          showMaintenance: hasMaintenance,
          onChange: newSettings => {
            Object.entries(newSettings).forEach(([k, v]) => {
              if (settings[k] !== v) {
                onUpdateSetting(k, v);
              }
            });
          }
        });
      }
      return renderField(field, idx === 0);
    });
  };
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("section", {
    className: "bb-settings-section",
    style: zIndex !== undefined ? {
      zIndex
    } : undefined
  }, section.title && (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-section-header"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("h3", {
    className: "bb-section-title"
  }, section.title)), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("div", {
    className: "bb-settings-card"
  }, renderFields()));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (SettingsSectionCard);

/***/ }),

/***/ "./src/____dashboard/data/blocksMeta.ts":
/*!**********************************************!*\
  !*** ./src/____dashboard/data/blocksMeta.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BLOCK_META: () => (/* binding */ BLOCK_META),
/* harmony export */   FALLBACK_CATEGORY: () => (/* binding */ FALLBACK_CATEGORY)
/* harmony export */ });
const FALLBACK_CATEGORY = "Content";
const BLOCK_META = {
  "boostify-blocks/container": {
    cat: "Layout",
    icon: "lni-layout",
    demoSlug: "container"
  },
  "boostify-blocks/heading": {
    cat: "Content",
    icon: "heading",
    demoSlug: "heading"
  },
  "boostify-blocks/breadcrumb": {
    cat: "Content",
    icon: "lni-angle-double-right",
    isNew: true,
    demoSlug: "breadcrumb"
  },
  "boostify-blocks/posts-grid": {
    cat: "Content",
    icon: "lni-grid-alt",
    demoSlug: "posts-grid"
  },
  "boostify-blocks/products": {
    cat: "Content",
    icon: "lni-restaurant",
    demoSlug: "products"
  },
  "boostify-blocks/product-price": {
    cat: "Content",
    icon: "lni-dollar",
    isNew: true,
    demoSlug: "product-price"
  },
  "boostify-blocks/product-categories": {
    cat: "Content",
    icon: "lni-folder",
    isNew: true,
    demoSlug: "product-categories"
  },
  "boostify-blocks/archive-title": {
    cat: "Content",
    icon: "lni-text-format",
    isNew: true,
    demoSlug: "archive-title"
  },
  "boostify-blocks/archive-description": {
    cat: "Content",
    icon: "lni-text-align-left",
    isNew: true,
    demoSlug: "archive-description"
  },
  "boostify-blocks/product-title": {
    cat: "Content",
    icon: "lni-tag",
    isNew: true,
    demoSlug: "product-title"
  },
  "boostify-blocks/product-compare-button": {
    cat: "Content",
    icon: "lni-shuffle",
    isNew: true,
    demoSlug: "product-compare-button"
  },
  "boostify-blocks/buttons": {
    cat: "Content",
    icon: "lni-page-break",
    demoSlug: "buttons"
  },
  "boostify-blocks/faq": {
    cat: "Content",
    icon: "lni-support",
    demoSlug: "faq"
  },
  "boostify-blocks/team": {
    cat: "Content",
    icon: "lni-users",
    demoSlug: "team"
  },
  "boostify-blocks/icon-box": {
    cat: "Content",
    icon: "lni-clipboard",
    demoSlug: "icon-box"
  },
  "boostify-blocks/icon-list": {
    cat: "Content",
    icon: "lni-agenda",
    demoSlug: "icon-list"
  },
  "boostify-blocks/form": {
    cat: "Marketing",
    icon: "lni-postcard",
    demoSlug: "form"
  },
  "boostify-blocks/testimonials-swiper": {
    cat: "Marketing",
    icon: "lni-quotation",
    demoSlug: "testimonials"
  },
  "boostify-blocks/countdown": {
    cat: "Marketing",
    icon: "lni-timer",
    demoSlug: "countdown"
  },
  "boostify-blocks/counter": {
    cat: "Marketing",
    icon: "lni-dashboard",
    demoSlug: "counter"
  },
  "boostify-blocks/image": {
    cat: "Media",
    icon: "lni-image",
    demoSlug: "image"
  },
  "boostify-blocks/map": {
    cat: "Media",
    icon: "lni-map",
    demoSlug: "google-maps"
  },
  "boostify-blocks/boostify-icon": {
    cat: "Media",
    icon: "lni-star",
    isNew: true,
    demoSlug: "icon"
  },
  "boostify-blocks/slider-swiper": {
    cat: "Media",
    icon: "lni-layers",
    isNew: true,
    demoSlug: "slider"
  },
  "boostify-blocks/accordion": {
    cat: "Interactive",
    icon: "lni-list",
    demoSlug: "accordion"
  },
  "boostify-blocks/tabs": {
    cat: "Interactive",
    icon: "lni-tab",
    demoSlug: "tabs"
  },
  "boostify-blocks/display-conditions": {
    cat: "Extensions",
    icon: "lni-eye",
    demoSlug: "display-conditions"
  }
};

/***/ }),

/***/ "./src/____dashboard/data/constants.ts":
/*!*********************************************!*\
  !*** ./src/____dashboard/data/constants.ts ***!
  \*********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ALL_CATEGORIES: () => (/* binding */ ALL_CATEGORIES),
/* harmony export */   BLOCK_CATEGORIES: () => (/* binding */ BLOCK_CATEGORIES),
/* harmony export */   DEFAULT_URLS: () => (/* binding */ DEFAULT_URLS)
/* harmony export */ });
/**
 * Centralized dashboard constants and default configurations.
 * Single source of truth for dashboard URLs, categories, and fallbacks.
 */

const DEFAULT_URLS = {
  support: "https://woostify.com/contact/",
  newPage: "post-new.php?post_type=page",
  docs: "https://woostify.com/docs/",
  community: "https://www.facebook.com/groups/woostify",
  rate: "https://wordpress.org/support/plugin/boostify-blocks/reviews/#new-post",
  demoBase: "https://woostify.com/boostify-blocks"
};
const BLOCK_CATEGORIES = ["Layout", "Content", "Marketing", "Media", "Interactive", "Extensions"];
const ALL_CATEGORIES = ["All", ...BLOCK_CATEGORIES];

/***/ }),

/***/ "./src/____dashboard/data/demoFallbackMocks.ts":
/*!*****************************************************!*\
  !*** ./src/____dashboard/data/demoFallbackMocks.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ACC_MOCK: () => (/* binding */ ACC_MOCK),
/* harmony export */   FAQ_MOCK: () => (/* binding */ FAQ_MOCK),
/* harmony export */   POSTS_MOCK: () => (/* binding */ POSTS_MOCK),
/* harmony export */   PRODUCTS_MOCK: () => (/* binding */ PRODUCTS_MOCK),
/* harmony export */   QUOTES_MOCK: () => (/* binding */ QUOTES_MOCK),
/* harmony export */   SLIDES_MOCK: () => (/* binding */ SLIDES_MOCK),
/* harmony export */   TABS_MOCK: () => (/* binding */ TABS_MOCK)
/* harmony export */ });
const POSTS_MOCK = [{
  cat: "Guides",
  title: "Designing landing pages with containers",
  date: "Nov 2, 2026"
}, {
  cat: "Release",
  title: "What's new in Boostify Blocks",
  date: "Oct 21, 2026"
}, {
  cat: "Tips",
  title: "Five ways to speed up your pages",
  date: "Oct 8, 2026"
}];
const PRODUCTS_MOCK = [{
  name: "Minimalist Backpack",
  price: "$59.00",
  sale: "$79.00",
  badge: "-25%"
}, {
  name: "Classic Canvas Tote",
  price: "$34.00",
  sale: "",
  badge: ""
}, {
  name: "Leather Crossbody",
  price: "$89.00",
  sale: "",
  badge: "NEW"
}];
const QUOTES_MOCK = [{
  text: "Boostify replaced three plugins on our site. Pages are lighter and the editor feels fast again.",
  name: "Linh Tran",
  role: "Founder, Studio Nine",
  initials: "LT"
}, {
  text: "The container block alone saves us hours on every landing page.",
  name: "Marcus Webb",
  role: "Marketing Lead, Fieldnote",
  initials: "MW"
}, {
  text: "Clean markup, sensible defaults, and nothing we have to fight with.",
  name: "Aiko Sato",
  role: "Developer, Brightline",
  initials: "AS"
}];
const FAQ_MOCK = [{
  q: "Is Boostify Blocks free?",
  a: "Yes. Every core block in the Blocks tab is free to use in the WordPress editor."
}, {
  q: "Do disabled blocks still load assets?",
  a: "No. Disabled blocks are removed from the inserter and none of their CSS or JS is loaded."
}, {
  q: "Does it work with any theme?",
  a: "It works smoothly with any theme that supports the WordPress block editor, including Woostify."
}];
const ACC_MOCK = [{
  q: "Shipping",
  a: "Orders ship within 2 business days. Tracking is emailed as soon as the parcel leaves."
}, {
  q: "Returns",
  a: "Return any unused item within 30 days for a full refund."
}, {
  q: "Warranty",
  a: "Every product carries a two-year warranty against manufacturing defects."
}];
const TABS_MOCK = [{
  label: "Overview",
  body: "Tabs keep related content organized in one place without making the page longer."
}, {
  label: "Features",
  body: "Each tab pane can hold rich text, images, buttons, or nested container layouts."
}, {
  label: "Specs",
  body: "Customize tab orientation, active bar color, spacing, and typography per breakpoint."
}];
const SLIDES_MOCK = [{
  title: "Summer Collection",
  bg: "linear-gradient(135deg, #eef2ff 0%, #e0e7ff 100%)",
  pos: "1 / 3"
}, {
  title: "New Arrivals",
  bg: "linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)",
  pos: "2 / 3"
}, {
  title: "Free Shipping Over $50",
  bg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 100%)",
  pos: "3 / 3"
}];

/***/ }),

/***/ "./src/____dashboard/data/sampleData.ts":
/*!**********************************************!*\
  !*** ./src/____dashboard/data/sampleData.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SAMPLE_PRO_BLOCKS: () => (/* binding */ SAMPLE_PRO_BLOCKS)
/* harmony export */ });
// SAMPLE – mock data not connected to backend.
// Items below exist in the design mockups but are not yet implemented in the plugin.
// Rendered in disabled/Coming soon state matching design requirements.

const SAMPLE_PRO_BLOCKS = [{
  id: "sample-popup",
  name: "boostify-blocks/sample-popup",
  title: "Popup",
  description: "Show popups and slide-ins triggered by scroll, time or exit intent.",
  category: "Marketing",
  icon: "lni-popup",
  status: "disabled",
  isPro: true,
  source: "sample",
  demoUrl: "#"
}, {
  id: "sample-pricing",
  name: "boostify-blocks/sample-pricing",
  title: "Pricing table",
  description: "Compare plans side by side with highlighted features.",
  category: "Marketing",
  icon: "lni-tag",
  status: "disabled",
  isPro: true,
  source: "sample",
  demoUrl: "#"
}, {
  id: "sample-mega-menu",
  name: "boostify-blocks/sample-mega-menu",
  title: "Mega menu",
  description: "Build multi-column navigation menus out of blocks.",
  category: "Layout",
  icon: "lni-menu",
  status: "disabled",
  isPro: true,
  source: "sample",
  demoUrl: "#"
}, {
  id: "sample-dynamic",
  name: "boostify-blocks/sample-dynamic",
  title: "Dynamic content",
  description: "Pull post meta and custom fields into any block.",
  category: "Content",
  icon: "lni-database",
  status: "disabled",
  isPro: true,
  source: "sample",
  demoUrl: "#"
}];

/***/ }),

/***/ "./src/____dashboard/data/settingsSchema.ts":
/*!**************************************************!*\
  !*** ./src/____dashboard/data/settingsSchema.ts ***!
  \**************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SETTINGS_CATEGORIES: () => (/* binding */ SETTINGS_CATEGORIES)
/* harmony export */ });
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__);

const SETTINGS_CATEGORIES = [{
  id: "editor",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Editor", "boostify-blocks"),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Defaults and tools inside the block editor.", "boostify-blocks"),
  icon: "edit_square",
  sections: [{
    id: "editor-options",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Editor options", "boostify-blocks"),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Fine-tune container sizing, spacing, and editor features.", "boostify-blocks"),
    icon: "view_quilt",
    fields: [{
      key: "defaultContentWidth",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default Content Width", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default max-width for container and content wrappers. Leave blank to inherit from theme.", "boostify-blocks"),
      type: "number",
      unit: "px",
      defaultValue: 1200
    }, {
      key: "buttonInheritFromTheme",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Button – Inherit From Theme", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Inherit button styles (colors, border-radius) from your active theme when available.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "false"
    }, {
      key: "containerPadding",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Container Padding", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default inner padding applied to Container blocks.", "boostify-blocks"),
      type: "number",
      unit: "px",
      defaultValue: 10
    }, {
      key: "containerElementsGap",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Container Elements Gap", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Default gap spacing between child elements inside Container blocks.", "boostify-blocks"),
      type: "number",
      unit: "px",
      defaultValue: 10
    }, {
      key: "blocksEditorSpacing",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Blocks Editor Spacing", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Vertical spacing between blocks inside the Gutenberg editor canvas.", "boostify-blocks"),
      type: "number",
      unit: "px",
      defaultValue: 0
    }, {
      key: "enableCopyPasteStyles",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Copy Paste Styles", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Allow copying styles from one Boostify block and pasting them to another.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "true"
    }, {
      key: "enableCustomCss",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Custom CSS", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Add a Custom CSS code editor field to the block inspector for advanced styling.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "true"
    }]
  }, {
    id: "templates",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Templates", "boostify-blocks"),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Configure access to the Boostify template library in the editor.", "boostify-blocks"),
    icon: "grid_view",
    fields: [{
      key: "enableTemplatesButton",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Enable Templates Button", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Show the Boostify Templates button in the Gutenberg header to quickly insert pre-designed sections.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "true"
    }]
  }]
}, {
  id: "performance",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Performance", "boostify-blocks"),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("How block styles, assets and fonts are delivered on the front end.", "boostify-blocks"),
  icon: "speed",
  sections: [{
    id: "asset-generation",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Asset generation", "boostify-blocks"),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Optimize CSS loading strategy and regenerate cached stylesheets.", "boostify-blocks"),
    icon: "speed",
    fields: [{
      key: "enableFileGeneration",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("File Generation", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Generate static CSS files for Boostify blocks instead of inline styles for better cacheability.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "false"
    }, {
      key: "_action_regenerate_assets",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Regenerate CSS & Assets", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Clear and recreate all cached CSS files for Boostify blocks. Use this if you notice visual glitches after updating theme or plugins.", "boostify-blocks"),
      type: "custom",
      customComponent: "AssetGenerationButton",
      dirtyTrackKeys: [],
      searchKeywords: "cache purge css regenerate assets"
    }]
  }, {
    id: "fonts",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Fonts", "boostify-blocks"),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Speed up page load times and comply with privacy regulations.", "boostify-blocks"),
    icon: "speed",
    fields: [{
      key: "loadGoogleFontsLocally",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Load Google Fonts Locally", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Download and serve Google Fonts from your own server to improve privacy (GDPR) and speed.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "false"
    }, {
      key: "preloadLocalFonts",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Preload Local Fonts", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("This option will load the font files right away on page load. Preloading Local Fonts can speeds up your website even further.", "boostify-blocks"),
      type: "toggle",
      defaultValue: "false",
      dependsOn: {
        key: "loadGoogleFontsLocally",
        value: "true"
      },
      disabledHint: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Turn on Load Google Fonts Locally to use this.", "boostify-blocks")
    }, {
      key: "allowOnlySelectedFonts",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Allow Only Selected Fonts", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Restrict typography choices across all Boostify blocks to a pre-approved list of fonts.", "boostify-blocks"),
      type: "custom",
      customComponent: "FontSelectionControl",
      dirtyTrackKeys: ["allowOnlySelectedFonts", "selectedFonts"],
      searchKeywords: "google fonts typography curated list approved"
    }]
  }]
}, {
  id: "block-settings",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Block settings", "boostify-blocks"),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("API keys used by individual blocks.", "boostify-blocks"),
  icon: "widgets",
  sections: [{
    id: "form-recaptcha",
    title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Form (reCAPTCHA)", "boostify-blocks"),
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Configure Google reCAPTCHA keys for the Form block to protect form submissions from spam.", "boostify-blocks"),
    icon: "edit_note",
    fields: [{
      key: "reCAPTCHA_v2_site_key",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("reCAPTCHA v2 Site Key", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Site key for Google reCAPTCHA v2 checkbox challenge.", "boostify-blocks"),
      type: "text",
      defaultValue: "",
      placeholder: "6LeIxAcTAAAAAJcZVRqyHh71UMIEGNQ_MXjiZKhI",
      searchKeywords: "spam form captcha api key"
    }, {
      key: "reCAPTCHA_v2_secret_key",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("reCAPTCHA v2 Secret Key", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Secret key for Google reCAPTCHA v2 verification.", "boostify-blocks"),
      type: "secret",
      defaultValue: "",
      searchKeywords: "spam form captcha api key"
    }, {
      key: "reCAPTCHA_v3_site_key",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("reCAPTCHA v3 Site Key", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Site key for Google reCAPTCHA v3 invisible score-based verification.", "boostify-blocks"),
      type: "text",
      defaultValue: "",
      placeholder: "6LdIxAcTAAAAAMcZVRqyHh71UMIEGNQ_MXjiZKhI",
      searchKeywords: "spam form captcha api key"
    }, {
      key: "reCAPTCHA_v3_secret_key",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("reCAPTCHA v3 Secret Key", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Secret key for Google reCAPTCHA v3 verification.", "boostify-blocks"),
      type: "secret",
      defaultValue: "",
      searchKeywords: "spam form captcha api key"
    }]
  }]
}, {
  id: "site-visibility",
  title: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Site visibility", "boostify-blocks"),
  description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Hide the site from visitors while it is being built or updated.", "boostify-blocks"),
  icon: "visibility",
  sections: [{
    id: "site-visibility-modes",
    title: "",
    description: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Put your site in Coming Soon or Maintenance mode with custom landing pages.", "boostify-blocks"),
    icon: "visibility",
    fields: [{
      key: "site_visibility_coming_soon",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Enable Coming Soon Mode", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Is your website still in the making and not yet ready for other people to see? When the site is ready to be indexed, the 'Coming Soon' page returns an HTTP 200 status code.", "boostify-blocks"),
      type: "custom",
      customComponent: "SiteVisibilityComingSoon",
      dirtyTrackKeys: ["site_visibility_mode", "site_visibility_page"],
      searchKeywords: "coming soon visibility page http 200"
    }, {
      key: "site_visibility_maintenance",
      label: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Enable Maintenance Mode", "boostify-blocks"),
      desc: (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_0__.__)("Maintenance Mode returns an HTTP 503 status code, signaling to search engines to revisit the website shortly. However, it's advisable not to utilize this mode for extended periods, ideally limiting its use to a few days.", "boostify-blocks"),
      type: "custom",
      customComponent: "SiteVisibilityMaintenance",
      dirtyTrackKeys: ["site_visibility_mode", "site_visibility_page"],
      searchKeywords: "maintenance mode visibility page http 503"
    }]
  }]
}];

/***/ }),

/***/ "./src/____dashboard/extensions.ts":
/*!*****************************************!*\
  !*** ./src/____dashboard/extensions.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EXTENSIONS_LIST: () => (/* binding */ EXTENSIONS_LIST)
/* harmony export */ });
const EXTENSIONS_LIST = [{
  id: "display-conditions",
  name: "boostify-blocks/display-conditions",
  title: "Display Conditions",
  description: "Display or hide blocks dynamically based on user login status, roles, device, operating system, and browser.",
  category: "Extensions",
  settingKey: "enableDisplayConditions",
  badge: "Extension",
  icon: "lni-eye",
  demoSlug: "display-conditions"
}];

/***/ }),

/***/ "./src/____dashboard/hooks/useBlocksManager.ts":
/*!*****************************************************!*\
  !*** ./src/____dashboard/hooks/useBlocksManager.ts ***!
  \*****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useBlocksManager: () => (/* binding */ useBlocksManager)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../data/blocksMeta */ "./src/____dashboard/data/blocksMeta.ts");
/* harmony import */ var _data_sampleData__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../data/sampleData */ "./src/____dashboard/data/sampleData.ts");
/* harmony import */ var _extensions__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../extensions */ "./src/____dashboard/extensions.ts");
/* harmony import */ var _data_constants__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ../data/constants */ "./src/____dashboard/data/constants.ts");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../utils/ajax */ "./src/____dashboard/utils/ajax.ts");








function useBlocksManager({
  initBlocks,
  initStatus,
  isDisplayConditionsEnabled = true,
  onToggleDisplayConditions,
  showSample = true,
  demoBase = _data_constants__WEBPACK_IMPORTED_MODULE_6__.DEFAULT_URLS.demoBase
}) {
  // Filter real parent blocks (hide children)
  const realParentBlocks = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    if (!Array.isArray(initBlocks)) return [];
    return initBlocks.filter(b => !b.parent);
  }, [initBlocks]);

  // Initialize status map for real blocks
  const [blocksStatus, setBlocksStatus] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(() => {
    const initial = {
      ...initStatus
    };
    realParentBlocks.forEach(block => {
      if (!initial[block.name]) {
        initial[block.name] = "enabled";
      }
    });
    return initial;
  });
  const [savedBlocksStatus, setSavedBlocksStatus] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(blocksStatus);

  // UI filters
  const [searchQuery, setSearchQuery] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("");
  const [selectedCategory, setSelectedCategory] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("All");
  const [viewMode, setViewMode] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)("grid");
  const [isSaving, setIsSaving] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);

  // Unified blocks list
  const allUnifiedBlocks = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const items = [];

    // 1. Real parent blocks
    realParentBlocks.forEach(block => {
      const meta = _data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__.BLOCK_META[block.name] || {
        cat: _data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__.FALLBACK_CATEGORY,
        icon: "CubeIcon"
      };
      const status = blocksStatus[block.name] === "disabled" ? "disabled" : "enabled";
      const slug = meta.demoSlug || block.name.replace("boostify-blocks/", "").replace("wcb-", "");
      items.push({
        id: block.name,
        name: block.name,
        title: block.title,
        description: block.description,
        category: meta.cat,
        icon: meta.icon,
        status,
        isNew: !!meta.isNew,
        source: "real",
        demoKey: slug,
        demoUrl: demoBase ? `${demoBase}/${slug}` : undefined
      });
    });

    // 2. Extensions (Display Conditions)
    _extensions__WEBPACK_IMPORTED_MODULE_5__.EXTENSIONS_LIST.forEach(ext => {
      const status = isDisplayConditionsEnabled ? "enabled" : "disabled";
      const extKey = ext.demoSlug || ext.id;
      items.push({
        id: ext.id,
        name: ext.name,
        title: ext.title,
        description: ext.description,
        category: ext.category,
        icon: ext.icon,
        status,
        isExtension: true,
        source: "extension",
        settingKey: ext.settingKey,
        demoKey: extKey,
        demoUrl: demoBase ? `${demoBase}/${extKey}` : undefined
      });
    });

    // 3. Sample PRO blocks (if enabled)
    if (showSample) {
      _data_sampleData__WEBPACK_IMPORTED_MODULE_4__.SAMPLE_PRO_BLOCKS.forEach(item => {
        const sampleKey = item.id.replace("sample-", "");
        items.push({
          ...item,
          demoKey: sampleKey,
          demoUrl: demoBase ? `${demoBase}/${sampleKey}` : undefined
        });
      });
    }
    return items;
  }, [realParentBlocks, blocksStatus, isDisplayConditionsEnabled, showSample, demoBase]);

  // Filtered blocks based on search and category
  const filteredBlocks = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const query = searchQuery.trim().toLowerCase();
    return allUnifiedBlocks.filter(item => {
      // Category filter
      if (selectedCategory !== "All" && item.category.toLowerCase() !== selectedCategory.toLowerCase()) {
        return false;
      }
      // Search filter
      if (query) {
        const titleMatch = item.title.toLowerCase().includes(query);
        const descMatch = (item.description || "").toLowerCase().includes(query);
        if (!titleMatch && !descMatch) {
          return false;
        }
      }
      return true;
    });
  }, [allUnifiedBlocks, selectedCategory, searchQuery]);

  // Grouped by category
  const groupedFilteredBlocks = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const groups = {};
    filteredBlocks.forEach(item => {
      const cat = item.category || _data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__.FALLBACK_CATEGORY;
      if (!groups[cat]) {
        groups[cat] = [];
      }
      groups[cat].push(item);
    });
    return groups;
  }, [filteredBlocks]);

  // Calculate counts
  const activeCount = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    let count = 0;
    realParentBlocks.forEach(b => {
      if (blocksStatus[b.name] !== "disabled") {
        count += 1;
      }
    });
    if (isDisplayConditionsEnabled) {
      count += 1;
    }
    return count;
  }, [realParentBlocks, blocksStatus, isDisplayConditionsEnabled]);
  const totalRealCount = realParentBlocks.length + _extensions__WEBPACK_IMPORTED_MODULE_5__.EXTENSIONS_LIST.length;

  // Calculate dirty changes
  const dirtyCount = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    let count = 0;
    realParentBlocks.forEach(b => {
      if (blocksStatus[b.name] !== savedBlocksStatus[b.name]) {
        count += 1;
      }
    });
    return count;
  }, [realParentBlocks, blocksStatus, savedBlocksStatus]);

  // Toggle block
  const toggleBlock = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((id, nextStatus) => {
    // Extension check
    const ext = _extensions__WEBPACK_IMPORTED_MODULE_5__.EXTENSIONS_LIST.find(e => e.id === id || e.name === id);
    if (ext) {
      onToggleDisplayConditions?.(nextStatus === "enabled");
      return;
    }

    // Real block check
    setBlocksStatus(prev => ({
      ...prev,
      [id]: nextStatus
    }));
  }, [onToggleDisplayConditions]);

  // Enable or disable only the blocks/extensions within the selected category tab
  const toggleCategoryBlocks = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((category, enabled) => {
    const nextStatus = enabled ? "enabled" : "disabled";
    const normalizedCat = category.toLowerCase();
    const isAll = normalizedCat === "all";
    const updated = {
      ...blocksStatus
    };
    let hasRealUpdates = false;
    realParentBlocks.forEach(b => {
      const metaCat = (_data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__.BLOCK_META[b.name]?.cat || _data_blocksMeta__WEBPACK_IMPORTED_MODULE_3__.FALLBACK_CATEGORY).toLowerCase();
      if (isAll || metaCat === normalizedCat) {
        updated[b.name] = nextStatus;
        hasRealUpdates = true;
      }
    });
    if (hasRealUpdates) {
      setBlocksStatus(updated);
    }
    if (isAll || normalizedCat === "extensions") {
      onToggleDisplayConditions?.(enabled);
    }
  }, [blocksStatus, realParentBlocks, onToggleDisplayConditions]);

  // Discard unsaved changes
  const discardChanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(options => {
    setBlocksStatus(savedBlocksStatus);
    if (!options?.silent) {
      (0,react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Changes discarded.", "boostify-blocks"), {
        icon: "↩️"
      });
    }
  }, [savedBlocksStatus]);

  // Save changes via AJAX
  const saveChanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async options => {
    setIsSaving(true);
    try {
      const response = await (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_7__.postAjax)({
        action: "boostify_blocks_dashboard_blocks_disable_enable",
        data: {
          blocksStatus
        },
        timeout: 15000
      });
      if (response?.data && typeof response.data === "object") {
        setSavedBlocksStatus({
          ...blocksStatus,
          ...response.data
        });
      } else {
        setSavedBlocksStatus({
          ...blocksStatus
        });
      }
      setIsSaving(false);
      if (!options?.silent) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Blocks settings saved successfully!", "boostify-blocks"));
      }
      return {
        ok: true
      };
    } catch (err) {
      setIsSaving(false);
      const errorMsg = err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Failed to save settings. Please try again.", "boostify-blocks");
      if (!options?.silent) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].error(errorMsg);
      }
      return {
        ok: false,
        error: errorMsg
      };
    }
  }, [blocksStatus]);
  return {
    allUnifiedBlocks,
    filteredBlocks,
    groupedFilteredBlocks,
    activeCount,
    totalRealCount,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    viewMode,
    setViewMode,
    toggleBlock,
    toggleCategoryBlocks,
    dirtyCount,
    isSaving,
    discardChanges,
    saveChanges
  };
}

/***/ }),

/***/ "./src/____dashboard/hooks/useDashboardSettings.ts":
/*!*********************************************************!*\
  !*** ./src/____dashboard/hooks/useDashboardSettings.ts ***!
  \*********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useDashboardSettings: () => (/* binding */ useDashboardSettings)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/ajax */ "./src/____dashboard/utils/ajax.ts");




function useDashboardSettings({
  initSettings,
  onSettingsSaved
}) {
  const [settings, setSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    ...initSettings
  });
  const [savedSettings, setSavedSettings] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({
    ...initSettings
  });
  const [isSaving, setIsSaving] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);

  // Update single or multiple keys
  const updateSetting = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((keyOrObj, value) => {
    setSettings(prev => {
      if (typeof keyOrObj === "string") {
        // Don't track sample keys
        if (keyOrObj.startsWith("sample_")) return prev;
        return {
          ...prev,
          [keyOrObj]: value
        };
      }
      const cleanedObj = {};
      Object.entries(keyOrObj).forEach(([k, v]) => {
        if (!k.startsWith("sample_")) {
          cleanedObj[k] = v;
        }
      });
      return {
        ...prev,
        ...cleanedObj
      };
    });
  }, []);

  // Calculate dirty keys count
  const dirtyKeys = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    const changed = [];
    const allKeys = new Set([...Object.keys(settings), ...Object.keys(savedSettings)]);
    allKeys.forEach(key => {
      if (key.startsWith("sample_") || key.startsWith("_action_") || key.startsWith("_custom_") || key === "site_visibility_page_title") {
        return;
      }
      const currentVal = settings[key];
      const savedVal = savedSettings[key];

      // Handle array or comma-separated comparison (e.g. selectedFonts)
      if (key === "selectedFonts") {
        const normalizeFonts = v => (Array.isArray(v) ? v : typeof v === "string" ? v.split(",") : []).map(s => String(s).trim()).filter(Boolean).sort().join(",");
        if (normalizeFonts(currentVal) !== normalizeFonts(savedVal)) {
          changed.push(key);
        }
      } else if (Array.isArray(currentVal) || Array.isArray(savedVal)) {
        const currArr = Array.isArray(currentVal) ? [...currentVal].sort() : [];
        const savedArr = Array.isArray(savedVal) ? [...savedVal].sort() : [];
        if (JSON.stringify(currArr) !== JSON.stringify(savedArr)) {
          changed.push(key);
        }
      } else if (String(currentVal !== null && currentVal !== void 0 ? currentVal : "") !== String(savedVal !== null && savedVal !== void 0 ? savedVal : "")) {
        changed.push(key);
      }
    });
    return changed;
  }, [settings, savedSettings]);
  const dirtyCount = dirtyKeys.length;

  // Discard changes
  const discardChanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(options => {
    setSettings({
      ...savedSettings
    });
    if (!options?.silent) {
      (0,react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"])((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Settings changes discarded.", "boostify-blocks"), {
        icon: "↩️"
      });
    }
  }, [savedSettings]);

  // Save changes
  const saveChanges = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async options => {
    setIsSaving(true);
    const shouldRegenerateAssets = savedSettings.enableFileGeneration !== "true" && settings.enableFileGeneration === "true";
    try {
      const response = await (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_3__.postAjax)({
        action: "boostify_blocks_dashboard_update_settings",
        data: {
          settings
        },
        timeout: 15000
      });
      setIsSaving(false);
      const nextSaved = response?.data && typeof response.data === "object" ? {
        ...response.data
      } : {
        ...settings
      };
      setSavedSettings(nextSaved);
      setSettings(nextSaved);
      if (typeof window !== "undefined") {
        window.boostify_blocks_global_variables = nextSaved;
      }
      onSettingsSaved && onSettingsSaved(nextSaved);
      if (shouldRegenerateAssets) {
        (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_3__.postAjax)({
          action: "boostify_blocks_regenerate_assets",
          timeout: 25000
        }).catch(() => {});
      }
      if (!options?.silent) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].success((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Settings saved successfully!", "boostify-blocks"));
      }
      return {
        ok: true
      };
    } catch (err) {
      setIsSaving(false);
      const msg = err?.message || (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Failed to save settings. Please try again.", "boostify-blocks");
      if (!options?.silent) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].error(msg);
      }
      return {
        ok: false,
        error: msg
      };
    }
  }, [settings, savedSettings, onSettingsSaved]);
  return {
    settings,
    updateSetting,
    dirtyCount,
    dirtyKeys,
    isSaving,
    discardChanges,
    saveChanges
  };
}

/***/ }),

/***/ "./src/____dashboard/hooks/useLiveDemoPreview.ts":
/*!*******************************************************!*\
  !*** ./src/____dashboard/hooks/useLiveDemoPreview.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   computeDeviceWidths: () => (/* binding */ computeDeviceWidths),
/* harmony export */   useLiveDemoPreview: () => (/* binding */ useLiveDemoPreview)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../utils/ajax */ "./src/____dashboard/utils/ajax.ts");


/**
 * Compute preview canvas widths for Desktop, Tablet, and Mobile aligned with plugin media breakpoints.
 */
function computeDeviceWidths(tabletBp = 768, desktopBp = 1024) {
  const safeTablet = tabletBp > 320 ? tabletBp : 768;
  const safeDesktop = desktopBp > safeTablet ? desktopBp : safeTablet + 1;
  const desktop = Math.max(1200, safeDesktop + 100);
  const tablet = safeTablet <= 768 && safeDesktop > 768 ? 768 : Math.max(safeTablet, Math.min(safeDesktop - 1, Math.round((safeTablet + safeDesktop) / 2)));
  const mobile = Math.min(390, Math.max(320, safeTablet - 20));
  return {
    desktop,
    tablet,
    mobile
  };
}
const MAX_PREVIEW_CACHE = 24;
/**
 * Handles remote pattern live-HTML preview rendering, bounded per-session caching,
 * 2D Fit-to-Stage measurement, and intrinsic `.wcb-preview-root` height tracking.
 */
function useLiveDemoPreview({
  isOpen,
  isLoading,
  blockId,
  demoKey,
  activePattern,
  demosVersion,
  device,
  viewMode = "live",
  breakpoints,
  stageViewportRef
}) {
  const [previewCache, setPreviewCache] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [stageWidth, setStageWidth] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [stageHeight, setStageHeight] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [iframeHeight, setIframeHeight] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(200);
  const [isIframeReady, setIsIframeReady] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const stageContainerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const iframeRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const iframeObserverRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const observedDocRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const cacheRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)({});
  const inFlightKeysRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(new Set());
  const versionRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(demosVersion);
  const isMountedRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(true);
  const loadRafRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const measureRafRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  const readyFallbackTimerRef = (0,react__WEBPACK_IMPORTED_MODULE_0__.useRef)(null);
  versionRef.current = demosVersion;
  const clearIframeTimersAndObserver = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (loadRafRef.current !== null) {
      window.cancelAnimationFrame(loadRafRef.current);
      loadRafRef.current = null;
    }
    if (measureRafRef.current !== null) {
      window.cancelAnimationFrame(measureRafRef.current);
      measureRafRef.current = null;
    }
    if (readyFallbackTimerRef.current !== null) {
      window.clearTimeout(readyFallbackTimerRef.current);
      readyFallbackTimerRef.current = null;
    }
    if (iframeObserverRef.current) {
      iframeObserverRef.current.disconnect();
      iframeObserverRef.current = null;
    }
    observedDocRef.current = null;
  }, []);
  const writePreviewCache = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)((key, entry) => {
    const next = {
      ...cacheRef.current
    };
    if (Object.prototype.hasOwnProperty.call(next, key)) {
      delete next[key];
    }
    next[key] = entry;
    const keys = Object.keys(next);
    if (keys.length > MAX_PREVIEW_CACHE) {
      const excess = keys.length - MAX_PREVIEW_CACHE;
      for (let i = 0; i < excess; i++) {
        delete next[keys[i]];
      }
    }
    cacheRef.current = next;
    setPreviewCache(next);
  }, []);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    cacheRef.current = {};
    inFlightKeysRef.current.clear();
    setPreviewCache({});
  }, [demosVersion]);
  const hasPatternMarkup = Boolean(activePattern?.content?.trim());
  const patternCacheKey = activePattern ? `${demosVersion}:${activePattern.id}` : "";
  const cachedPreview = patternCacheKey ? previewCache[patternCacheKey] : undefined;
  const activeLiveHtml = cachedPreview?.hasContent && cachedPreview.html ? cachedPreview.html : "";
  const isPreviewFetching = Boolean(isOpen && !isLoading && activePattern && hasPatternMarkup && cachedPreview === undefined);

  // Reset readiness whenever modal closes, pattern changes, or Live view remounts from Image mode.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    clearIframeTimersAndObserver();
    setIsIframeReady(false);
    if (!isOpen || viewMode !== "live") {
      return;
    }
    setIframeHeight(200);
  }, [isOpen, patternCacheKey, blockId, viewMode, clearIframeTimersAndObserver]);
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
      clearIframeTimersAndObserver();
    };
  }, [clearIframeTimersAndObserver]);

  // Render live pattern HTML once per pattern ID and deduplicate concurrent requests across fast clicks.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || isLoading || !blockId || !activePattern || !hasPatternMarkup || !patternCacheKey) {
      return;
    }
    if (cacheRef.current[patternCacheKey] !== undefined || inFlightKeysRef.current.has(patternCacheKey)) {
      return;
    }
    const fetchKey = patternCacheKey;
    const fetchVersion = demosVersion;
    inFlightKeysRef.current.add(fetchKey);
    (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_1__.postAjax)({
      action: "boostify_blocks_render_demo_preview",
      data: {
        demoKey: demoKey || "",
        patternId: activePattern.id
      },
      timeout: 12000
    }).then(res => {
      if (versionRef.current !== fetchVersion) return;
      inFlightKeysRef.current.delete(fetchKey);
      if (!isMountedRef.current) return;
      const data = res?.data;
      writePreviewCache(fetchKey, data && data.hasContent && typeof data.html === "string" && data.html.trim() ? {
        html: data.html,
        hasContent: true,
        reason: data.reason,
        breakpoints: data.breakpoints
      } : {
        html: "",
        hasContent: false,
        reason: data?.reason || "empty",
        breakpoints: data?.breakpoints
      });
    }).catch(() => {
      if (versionRef.current !== fetchVersion) return;
      inFlightKeysRef.current.delete(fetchKey);
      if (!isMountedRef.current) return;
      writePreviewCache(fetchKey, {
        html: "",
        hasContent: false,
        reason: "request_failed"
      });
    });
  }, [isOpen, isLoading, blockId, demoKey, activePattern?.id, hasPatternMarkup, patternCacheKey, demosVersion, writePreviewCache]);
  const deviceWidths = (0,react__WEBPACK_IMPORTED_MODULE_0__.useMemo)(() => {
    var _ref, _cachedPreview$breakp, _ref2, _cachedPreview$breakp2;
    const tabletBp = (_ref = (_cachedPreview$breakp = cachedPreview?.breakpoints?.tablet) !== null && _cachedPreview$breakp !== void 0 ? _cachedPreview$breakp : breakpoints?.tablet) !== null && _ref !== void 0 ? _ref : 768;
    const desktopBp = (_ref2 = (_cachedPreview$breakp2 = cachedPreview?.breakpoints?.desktop) !== null && _cachedPreview$breakp2 !== void 0 ? _cachedPreview$breakp2 : breakpoints?.desktop) !== null && _ref2 !== void 0 ? _ref2 : 1024;
    return computeDeviceWidths(tabletBp, desktopBp);
  }, [cachedPreview?.breakpoints?.tablet, cachedPreview?.breakpoints?.desktop, breakpoints?.tablet, breakpoints?.desktop]);

  // Measure stage inner width & outer stage viewport height cleanly (excluding padding)
  // so 2D Fit-to-Stage scaling always respects stage padding without resize loops.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    const el = stageContainerRef.current;
    const outerEl = stageViewportRef?.current;
    if (!isOpen || !el && !outerEl) return undefined;
    let metricsRafId = null;
    const updateMetrics = () => {
      if (el) {
        const cs = window.getComputedStyle(el);
        const padX = (parseFloat(cs.paddingLeft) || 0) + (parseFloat(cs.paddingRight) || 0);
        const nextWidth = Math.max(0, Math.floor(el.clientWidth - padX));
        if (nextWidth > 0) {
          setStageWidth(prev => Math.abs(prev - nextWidth) > 1 ? nextWidth : prev);
        }
      }
      if (outerEl) {
        const csOut = window.getComputedStyle(outerEl);
        const padY = (parseFloat(csOut.paddingTop) || 0) + (parseFloat(csOut.paddingBottom) || 0);
        const nextHeight = Math.max(0, Math.floor(outerEl.clientHeight - padY));
        if (nextHeight > 0) {
          setStageHeight(prev => Math.abs(prev - nextHeight) > 1 ? nextHeight : prev);
        }
      }
    };
    const scheduleMetrics = () => {
      if (metricsRafId !== null) return;
      metricsRafId = window.requestAnimationFrame(() => {
        metricsRafId = null;
        updateMetrics();
      });
    };
    updateMetrics();
    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(scheduleMetrics);
      if (el) ro.observe(el);
      if (outerEl) ro.observe(outerEl);
    }
    window.addEventListener("resize", scheduleMetrics);
    return () => {
      if (metricsRafId !== null) {
        window.cancelAnimationFrame(metricsRafId);
      }
      if (ro) ro.disconnect();
      window.removeEventListener("resize", scheduleMetrics);
    };
  }, [isOpen, blockId, activePattern?.id, isLoading, isPreviewFetching, activeLiveHtml, stageViewportRef]);
  const measureIframeHeight = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    const iframe = iframeRef.current;
    if (!iframe) return 0;
    try {
      const doc = iframe.contentDocument;
      if (!doc) return 0;
      // Measure `.wcb-preview-root` directly (never `documentElement.scrollHeight`,
      // which stretches to the iframe viewport and prevents shrinking on shorter patterns).
      const root = doc.querySelector(".wcb-preview-root");
      const rawH = root ? Math.max(root.getBoundingClientRect().height, root.scrollHeight) : Math.max(doc.body?.getBoundingClientRect().height || 0, doc.body?.scrollHeight || 0);
      if (rawH > 0) {
        const clamped = Math.max(80, Math.min(2800, Math.ceil(rawH)));
        setIframeHeight(prev => Math.abs(prev - clamped) > 1 ? clamped : prev);
      }
      return rawH;
    } catch {
      // Ignore cross-origin restrictions safely.
      return 0;
    }
  }, []);
  const scheduleMeasureIframeHeight = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (measureRafRef.current !== null) return;
    measureRafRef.current = window.requestAnimationFrame(() => {
      measureRafRef.current = null;
      measureIframeHeight();
    });
  }, [measureIframeHeight]);
  const attachIframeObservers = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(doc => {
    if (iframeObserverRef.current) {
      iframeObserverRef.current.disconnect();
      iframeObserverRef.current = null;
    }
    const targetEl = doc.querySelector(".wcb-preview-root") || doc.body;
    if (targetEl && typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(scheduleMeasureIframeHeight);
      ro.observe(targetEl);
      iframeObserverRef.current = ro;
    }
    if (observedDocRef.current === doc) {
      return;
    }
    observedDocRef.current = doc;
    if (doc.fonts?.ready) {
      doc.fonts.ready.then(scheduleMeasureIframeHeight).catch(() => {});
    }
    doc.querySelectorAll("img").forEach(img => {
      if (!img.complete) {
        img.addEventListener("load", scheduleMeasureIframeHeight, {
          once: true
        });
        img.addEventListener("error", scheduleMeasureIframeHeight, {
          once: true
        });
      }
    });
  }, [scheduleMeasureIframeHeight]);
  const handleIframeLoad = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (readyFallbackTimerRef.current !== null) {
      window.clearTimeout(readyFallbackTimerRef.current);
      readyFallbackTimerRef.current = null;
    }
    if (loadRafRef.current !== null) {
      window.cancelAnimationFrame(loadRafRef.current);
      loadRafRef.current = null;
    }
    measureIframeHeight();
    loadRafRef.current = window.requestAnimationFrame(() => {
      loadRafRef.current = null;
      measureIframeHeight();
      setIsIframeReady(true);
    });
    try {
      const doc = iframeRef.current?.contentDocument;
      if (doc) {
        attachIframeObservers(doc);
      }
    } catch {
      // Ignore sandbox restrictions safely.
    }
  }, [measureIframeHeight, attachIframeObservers]);

  // Reveal preview cleanly if external images/fonts inside srcDoc delay iframe onLoad.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || viewMode !== "live" || !activeLiveHtml || isIframeReady) {
      return undefined;
    }
    readyFallbackTimerRef.current = window.setTimeout(() => {
      readyFallbackTimerRef.current = null;
      try {
        const doc = iframeRef.current?.contentDocument;
        if (!doc || doc.readyState !== "interactive" && doc.readyState !== "complete") {
          return;
        }
        if (measureIframeHeight() > 0) {
          attachIframeObservers(doc);
          setIsIframeReady(true);
        }
      } catch {
        // Ignore sandbox restrictions safely.
      }
    }, 1500);
    return () => {
      if (readyFallbackTimerRef.current !== null) {
        window.clearTimeout(readyFallbackTimerRef.current);
        readyFallbackTimerRef.current = null;
      }
    };
  }, [isOpen, viewMode, patternCacheKey, activeLiveHtml, isIframeReady, measureIframeHeight, attachIframeObservers]);

  // Re-dispatch resize inside iframe when device switches so carousels & height sync immediately.
  (0,react__WEBPACK_IMPORTED_MODULE_0__.useEffect)(() => {
    if (!isOpen || viewMode !== "live" || !activeLiveHtml) return undefined;
    try {
      iframeRef.current?.contentWindow?.dispatchEvent(new Event("resize"));
    } catch {
      // Safe no-op.
    }
    const t1 = window.setTimeout(scheduleMeasureIframeHeight, 40);
    const t2 = window.setTimeout(scheduleMeasureIframeHeight, 200);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [isOpen, viewMode, device, activeLiveHtml, scheduleMeasureIframeHeight]);
  return {
    stageContainerRef,
    iframeRef,
    hasPatternMarkup,
    patternCacheKey,
    activeLiveHtml,
    isPreviewFetching,
    isIframeReady,
    deviceWidths,
    stageWidth,
    stageHeight,
    iframeHeight,
    handleIframeLoad
  };
}

/***/ }),

/***/ "./src/____dashboard/hooks/useRemoteDemos.ts":
/*!***************************************************!*\
  !*** ./src/____dashboard/hooks/useRemoteDemos.ts ***!
  \***************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   useRemoteDemos: () => (/* binding */ useRemoteDemos)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @wordpress/i18n */ "@wordpress/i18n");
/* harmony import */ var _wordpress_i18n__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__);
/* harmony import */ var react_hot_toast__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! react-hot-toast */ "./node_modules/react-hot-toast/dist/index.mjs");
/* harmony import */ var _utils_ajax__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../utils/ajax */ "./src/____dashboard/utils/ajax.ts");





/**
 * Manages lazy-loading, caching, version invalidation, and resilient refresh
 * of remote demo patterns fetched from boostifyblocks.com via WordPress AJAX.
 */
function useRemoteDemos() {
  const [remoteDemos, setRemoteDemos] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)({});
  const [demosVersion, setDemosVersion] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(0);
  const [hasLoadedDemos, setHasLoadedDemos] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const [isDemosLoading, setIsDemosLoading] = (0,react__WEBPACK_IMPORTED_MODULE_0__.useState)(false);
  const fetchRemoteDemos = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(async (forceRefresh = false) => {
    setIsDemosLoading(true);
    try {
      const res = await (0,_utils_ajax__WEBPACK_IMPORTED_MODULE_3__.postAjax)({
        action: "boostify_blocks_get_block_demos",
        data: forceRefresh ? {
          refresh: "1"
        } : {},
        timeout: 22000
      });
      const rawDemos = res?.data?.demos;
      const hasValidDemos = Boolean(rawDemos && typeof rawDemos === "object" && !Array.isArray(rawDemos) && Object.keys(rawDemos).length > 0);
      if (hasValidDemos && rawDemos) {
        setRemoteDemos(rawDemos);
        setDemosVersion(prev => prev + 1);
      }
      if (res?.data?.remoteError) {
        if (forceRefresh) {
          react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].error(res?.data?.stale ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Could not refresh from demo site. Showing cached previews.", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Could not reach the demo library. Keeping available previews.", "boostify-blocks"));
        }
      } else if (forceRefresh) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].success(res?.data?.partial ? (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Loaded available demo previews (partial sync).", "boostify-blocks") : (0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Demo previews refreshed.", "boostify-blocks"));
      }
    } catch {
      if (forceRefresh) {
        react_hot_toast__WEBPACK_IMPORTED_MODULE_2__["default"].error((0,_wordpress_i18n__WEBPACK_IMPORTED_MODULE_1__.__)("Request timed out while refreshing demo previews.", "boostify-blocks"));
      }
      // Silent fallback to local illustration previews on initial modal open.
    } finally {
      setIsDemosLoading(false);
      setHasLoadedDemos(true);
    }
  }, []);
  const ensureDemosLoaded = (0,react__WEBPACK_IMPORTED_MODULE_0__.useCallback)(() => {
    if (!hasLoadedDemos && !isDemosLoading) {
      fetchRemoteDemos(false);
    }
  }, [hasLoadedDemos, isDemosLoading, fetchRemoteDemos]);
  return {
    remoteDemos,
    demosVersion,
    hasLoadedDemos,
    isDemosLoading,
    fetchRemoteDemos,
    ensureDemosLoaded
  };
}

/***/ }),

/***/ "./src/____dashboard/index.js":
/*!************************************!*\
  !*** ./src/____dashboard/index.js ***!
  \************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var _App__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./App */ "./src/____dashboard/App.tsx");
/* harmony import */ var _style_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./style.scss */ "./src/____dashboard/style.scss");


/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (1);

/***/ }),

/***/ "./src/____dashboard/style.scss":
/*!**************************************!*\
  !*** ./src/____dashboard/style.scss ***!
  \**************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
// extracted by mini-css-extract-plugin


/***/ }),

/***/ "./src/____dashboard/utils/ajax.ts":
/*!*****************************************!*\
  !*** ./src/____dashboard/utils/ajax.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   EMAIL_REGEX: () => (/* binding */ EMAIL_REGEX),
/* harmony export */   appendFormData: () => (/* binding */ appendFormData),
/* harmony export */   buildFormData: () => (/* binding */ buildFormData),
/* harmony export */   getAjaxNonce: () => (/* binding */ getAjaxNonce),
/* harmony export */   getAjaxUrl: () => (/* binding */ getAjaxUrl),
/* harmony export */   isValidEmail: () => (/* binding */ isValidEmail),
/* harmony export */   postAjax: () => (/* binding */ postAjax),
/* harmony export */   subscribeToProWaitlist: () => (/* binding */ subscribeToProWaitlist)
/* harmony export */ });
/**
 * Centralized AJAX helper for Boostify Blocks Dashboard.
 *
 * Implements native fetch() + async/await with zero dependencies on jQuery.
 * Features:
 * - Robust ajaxurl resolution
 * - Automatic WordPress nonce attachment
 * - AbortController timeout handling
 * - Nested object/array serialization for PHP $_POST compatibility
 * - Unified error message extraction across all HTTP status codes
 */

const getAjaxUrl = () => {
  return window.boostify_blocks_frontend_ajax_object?.ajaxurl || window.ajaxurl || "/wp-admin/admin-ajax.php";
};
const getAjaxNonce = () => {
  return window.boostify_blocks_frontend_ajax_object?.nonce || "";
};
/**
 * Recursively append keys and values to FormData so that PHP correctly
 * populates $_POST with nested arrays/objects (e.g. settings[foo]=bar).
 */
function appendFormData(formData, key, value) {
  if (value === null || value === undefined) {
    return;
  }
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      appendFormData(formData, `${key}[${index}]`, item);
    });
  } else if (typeof value === "object" && !(value instanceof File) && !(value instanceof Blob)) {
    Object.keys(value).forEach(subKey => {
      appendFormData(formData, `${key}[${subKey}]`, value[subKey]);
    });
  } else {
    formData.append(key, String(value));
  }
}

/**
 * Build a standard FormData payload for WordPress admin-ajax.php
 */
function buildFormData(action, nonce, data = {}) {
  const formData = new FormData();
  formData.append("action", action);
  if (nonce) {
    formData.append("nonce", nonce);
  }
  Object.keys(data).forEach(key => {
    appendFormData(formData, key, data[key]);
  });
  return formData;
}

/**
 * Perform a safe, timed-out POST request to WordPress admin-ajax.php using native fetch()
 */
const postAjax = async options => {
  const {
    action,
    data = {},
    timeout = 15000
  } = options;
  const url = getAjaxUrl();
  const nonce = getAjaxNonce();
  const formData = buildFormData(action, nonce, data);
  const controller = new AbortController();
  const timer = setTimeout(() => {
    controller.abort();
  }, timeout);
  try {
    var _ref;
    const response = await fetch(url, {
      method: "POST",
      body: formData,
      signal: controller.signal,
      credentials: "same-origin" // Ensures WordPress auth session cookies are included
    });
    clearTimeout(timer);
    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      // Response was not JSON (e.g. PHP fatal error, HTML notice)
    }

    // Handle HTTP errors or WordPress wp_send_json_error responses
    if (!response.ok || json && json.success === false) {
      const errorMsg = json?.data?.message || json?.message || (typeof json?.data === "string" ? json.data : null) || (text && text.length < 200 && !text.includes("<html") ? text : null) || `Server error (HTTP ${response.status}: ${response.statusText || "Request failed"})`;
      throw new Error(errorMsg);
    }
    return (_ref = json) !== null && _ref !== void 0 ? _ref : {
      success: true
    };
  } catch (err) {
    clearTimeout(timer);
    if (err.name === "AbortError") {
      throw new Error("Request timed out. Please check your connection and try again.");
    }
    throw err instanceof Error ? err : new Error(String(err));
  }
};
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isValidEmail = email => {
  return EMAIL_REGEX.test(email.trim());
};

/**
 * Shared helper to subscribe an email address to the Boostify Pro waitlist.
 */
const subscribeToProWaitlist = async params => {
  return postAjax({
    action: "boostify_blocks_waitlist_subscribe",
    data: {
      email: params.email.trim(),
      website: params.website || "",
      block: params.blockTitle || ""
    },
    timeout: 15000
  });
};

/***/ }),

/***/ "./src/____dashboard/utils/clipboard.ts":
/*!**********************************************!*\
  !*** ./src/____dashboard/utils/clipboard.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   copyTextToClipboard: () => (/* binding */ copyTextToClipboard)
/* harmony export */ });
/**
 * Universal clipboard helper supporting modern Clipboard API with HTTP (*.local)
 * execCommand fallback kept safely inside an active FocusTrap container.
 */
function copyTextViaExecCommand(text, focusContainer) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.top = "-9999px";
  textarea.style.left = "-9999px";
  textarea.style.opacity = "0";
  const host = focusContainer || document.body;
  host.appendChild(textarea);
  const previousActive = document.activeElement;
  textarea.focus({
    preventScroll: true
  });
  textarea.select();
  textarea.setSelectionRange(0, text.length);
  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }
  host.removeChild(textarea);
  if (previousActive && typeof previousActive.focus === "function") {
    previousActive.focus({
      preventScroll: true
    });
  }
  return copied;
}
async function copyTextToClipboard(text, focusContainer) {
  if (typeof navigator !== "undefined" && navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fall through to execCommand fallback (required on non-HTTPS local sites).
    }
  }
  return copyTextViaExecCommand(text, focusContainer);
}

/***/ }),

/***/ "./src/components/Logo.tsx":
/*!*********************************!*\
  !*** ./src/components/Logo.tsx ***!
  \*********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react */ "react");
/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_0__);


const Logo = ({
  className = "w-12 h-12 text-[#5271ff]"
}) => {
  return (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("svg", {
    className: className,
    xmlns: "http://www.w3.org/2000/svg",
    version: "1.2",
    viewBox: "0 0 256 256",
    width: "256",
    height: "256"
  }, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("defs", null, (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("image", {
    width: "256",
    height: "256",
    id: "img1",
    href: "data:image/png;base64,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"
  })), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("style", null), (0,react__WEBPACK_IMPORTED_MODULE_0__.createElement)("use", {
    id: "Background",
    href: "#img1",
    x: "0",
    y: "0"
  }));
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (Logo);

/***/ }),

/***/ "./src/components/controls/WcbFontFamilyPicker/google-fonts.json":
/*!***********************************************************************!*\
  !*** ./src/components/controls/WcbFontFamilyPicker/google-fonts.json ***!
  \***********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = /*#__PURE__*/JSON.parse('{"Roboto":{"weight":["100","100italic","300","300italic","regular","italic","500","500italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Open Sans":{"weight":["300","300italic","regular","italic","600","600italic","700","700italic","800","800italic"],"fallback":"sans-serif"},"Noto Sans JP":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Lato":{"weight":["100","100italic","300","300italic","regular","italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Montserrat":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Roboto Condensed":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"sans-serif"},"Source Sans Pro":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Oswald":{"weight":["200","300","regular","500","600","700"],"fallback":"sans-serif"},"Poppins":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Roboto Mono":{"weight":["100","200","300","regular","500","600","700","100italic","200italic","300italic","italic","500italic","600italic","700italic"],"fallback":"monospace"},"Noto Sans":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Raleway":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"PT Sans":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Roboto Slab":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"serif"},"Merriweather":{"weight":["300","300italic","regular","italic","700","700italic","900","900italic"],"fallback":"serif"},"Ubuntu":{"weight":["300","300italic","regular","italic","500","500italic","700","700italic"],"fallback":"sans-serif"},"Playfair Display":{"weight":["regular","500","600","700","800","900","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Nunito":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Noto Sans KR":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Open Sans Condensed":{"weight":["300","300italic","700"],"fallback":"sans-serif"},"Rubik":{"weight":["300","regular","500","600","700","800","900","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Lora":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"serif"},"Work Sans":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Mukta":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Noto Sans TC":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Nunito Sans":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"PT Serif":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Nanum Gothic":{"weight":["regular","700","800"],"fallback":"sans-serif"},"Inter":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Fira Sans":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Noto Serif":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Quicksand":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Titillium Web":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","900"],"fallback":"sans-serif"},"Hind Siliguri":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Karla":{"weight":["200","300","regular","500","600","700","800","200italic","300italic","italic","500italic","600italic","700italic","800italic"],"fallback":"sans-serif"},"Barlow":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Inconsolata":{"weight":["200","300","regular","500","600","700","800","900"],"fallback":"monospace"},"Heebo":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Noto Sans SC":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Oxygen":{"weight":["300","regular","700"],"fallback":"sans-serif"},"Source Code Pro":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","900","900italic"],"fallback":"monospace"},"Anton":{"weight":["regular"],"fallback":"sans-serif"},"Josefin Sans":{"weight":["100","200","300","regular","500","600","700","100italic","200italic","300italic","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"Arimo":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"PT Sans Narrow":{"weight":["regular","700"],"fallback":"sans-serif"},"IBM Plex Sans":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Dosis":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Noto Sans HK":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Libre Franklin":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Libre Baskerville":{"weight":["regular","italic","700"],"fallback":"serif"},"Cabin":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"Hind":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Bitter":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Crimson Text":{"weight":["regular","italic","600","600italic","700","700italic"],"fallback":"serif"},"Bebas Neue":{"weight":["regular"],"fallback":"display"},"Lobster":{"weight":["regular"],"fallback":"display"},"Yanone Kaffeesatz":{"weight":["200","300","regular","500","600","700"],"fallback":"sans-serif"},"Dancing Script":{"weight":["regular","500","600","700"],"fallback":"handwriting"},"Cairo":{"weight":["200","300","regular","600","700","900"],"fallback":"sans-serif"},"Abel":{"weight":["regular"],"fallback":"sans-serif"},"Fjalla One":{"weight":["regular"],"fallback":"sans-serif"},"Varela Round":{"weight":["regular"],"fallback":"sans-serif"},"Source Serif Pro":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","900","900italic"],"fallback":"serif"},"Arvo":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"EB Garamond":{"weight":["regular","500","600","700","800","italic","500italic","600italic","700italic","800italic"],"fallback":"serif"},"Barlow Condensed":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Architects Daughter":{"weight":["regular"],"fallback":"handwriting"},"Zilla Slab":{"weight":["300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"Indie Flower":{"weight":["regular"],"fallback":"handwriting"},"Mulish":{"weight":["200","300","regular","500","600","700","800","900","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Comfortaa":{"weight":["300","regular","500","600","700"],"fallback":"display"},"DM Sans":{"weight":["regular","italic","500","500italic","700","700italic"],"fallback":"sans-serif"},"Pacifico":{"weight":["regular"],"fallback":"handwriting"},"Exo 2":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Kanit":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Prompt":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Shadows Into Light":{"weight":["regular"],"fallback":"handwriting"},"Questrial":{"weight":["regular"],"fallback":"sans-serif"},"Merriweather Sans":{"weight":["300","regular","500","600","700","800","300italic","italic","500italic","600italic","700italic","800italic"],"fallback":"sans-serif"},"Teko":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Balsamiq Sans":{"weight":["regular","italic","700","700italic"],"fallback":"display"},"Asap":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"Hind Madurai":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Cormorant Garamond":{"weight":["300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"Antic Slab":{"weight":["regular"],"fallback":"serif"},"Archivo Narrow":{"weight":["regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Overpass":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Abril Fatface":{"weight":["regular"],"fallback":"display"},"Slabo 27px":{"weight":["regular"],"fallback":"serif"},"Exo":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Assistant":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Maven Pro":{"weight":["regular","500","600","700","800","900"],"fallback":"sans-serif"},"Domine":{"weight":["regular","500","600","700"],"fallback":"serif"},"Fira Sans Condensed":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Caveat":{"weight":["regular","500","600","700"],"fallback":"handwriting"},"Rajdhani":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"IBM Plex Serif":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"Martel":{"weight":["200","300","regular","600","700","800","900"],"fallback":"serif"},"Play":{"weight":["regular","700"],"fallback":"sans-serif"},"Amatic SC":{"weight":["regular","700"],"fallback":"handwriting"},"Bree Serif":{"weight":["regular"],"fallback":"serif"},"Tajawal":{"weight":["200","300","regular","500","700","800","900"],"fallback":"sans-serif"},"Noto Serif JP":{"weight":["200","300","regular","500","600","700","900"],"fallback":"serif"},"Righteous":{"weight":["regular"],"fallback":"display"},"Satisfy":{"weight":["regular"],"fallback":"handwriting"},"Signika":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Catamaran":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Acme":{"weight":["regular"],"fallback":"sans-serif"},"Manrope":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Fredoka One":{"weight":["regular"],"fallback":"display"},"Nanum Myeongjo":{"weight":["regular","700","800"],"fallback":"serif"},"ABeeZee":{"weight":["regular","italic"],"fallback":"sans-serif"},"Amiri":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Patrick Hand":{"weight":["regular"],"fallback":"handwriting"},"PT Sans Caption":{"weight":["regular","700"],"fallback":"sans-serif"},"Archivo":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Alfa Slab One":{"weight":["regular"],"fallback":"display"},"Cinzel":{"weight":["regular","500","600","700","800","900"],"fallback":"serif"},"Crete Round":{"weight":["regular","italic"],"fallback":"serif"},"Permanent Marker":{"weight":["regular"],"fallback":"handwriting"},"Alegreya Sans":{"weight":["100","100italic","300","300italic","regular","italic","500","500italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Almarai":{"weight":["300","regular","700","800"],"fallback":"sans-serif"},"Barlow Semi Condensed":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Russo One":{"weight":["regular"],"fallback":"sans-serif"},"Vollkorn":{"weight":["regular","500","600","700","800","900","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Sarabun":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"sans-serif"},"Krona One":{"weight":["regular"],"fallback":"sans-serif"},"M PLUS Rounded 1c":{"weight":["100","300","regular","500","700","800","900"],"fallback":"sans-serif"},"Noticia Text":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Courgette":{"weight":["regular"],"fallback":"handwriting"},"Monda":{"weight":["regular","700"],"fallback":"sans-serif"},"Alegreya":{"weight":["regular","500","600","700","800","900","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Frank Ruhl Libre":{"weight":["300","regular","500","700","900"],"fallback":"serif"},"Patua One":{"weight":["regular"],"fallback":"display"},"Ubuntu Condensed":{"weight":["regular"],"fallback":"sans-serif"},"Great Vibes":{"weight":["regular"],"fallback":"handwriting"},"Quattrocento Sans":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"M PLUS 1p":{"weight":["100","300","regular","500","700","800","900"],"fallback":"sans-serif"},"Spartan":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Yantramanav":{"weight":["100","300","regular","500","700","900"],"fallback":"sans-serif"},"Lobster Two":{"weight":["regular","italic","700","700italic"],"fallback":"display"},"Archivo Black":{"weight":["regular"],"fallback":"sans-serif"},"Kaushan Script":{"weight":["regular"],"fallback":"handwriting"},"Tinos":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Cardo":{"weight":["regular","italic","700"],"fallback":"serif"},"Orbitron":{"weight":["regular","500","600","700","800","900"],"fallback":"sans-serif"},"Sacramento":{"weight":["regular"],"fallback":"handwriting"},"IBM Plex Mono":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"monospace"},"Francois One":{"weight":["regular"],"fallback":"sans-serif"},"Luckiest Guy":{"weight":["regular"],"fallback":"display"},"Gothic A1":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Kalam":{"weight":["300","regular","700"],"fallback":"handwriting"},"Parisienne":{"weight":["regular"],"fallback":"handwriting"},"Gloria Hallelujah":{"weight":["regular"],"fallback":"handwriting"},"Didact Gothic":{"weight":["regular"],"fallback":"sans-serif"},"Cantarell":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Press Start 2P":{"weight":["regular"],"fallback":"display"},"Jost":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Rokkitt":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"serif"},"Paytone One":{"weight":["regular"],"fallback":"sans-serif"},"Prata":{"weight":["regular"],"fallback":"serif"},"Baloo 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Cuprum":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"Chivo":{"weight":["300","300italic","regular","italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Encode Sans":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"News Cycle":{"weight":["regular","700"],"fallback":"sans-serif"},"Old Standard TT":{"weight":["regular","italic","700"],"fallback":"serif"},"Hind Guntur":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Pathway Gothic One":{"weight":["regular"],"fallback":"sans-serif"},"Red Hat Display":{"weight":["regular","italic","500","500italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Public Sans":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Secular One":{"weight":["regular"],"fallback":"sans-serif"},"Volkhov":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Concert One":{"weight":["regular"],"fallback":"display"},"Asap Condensed":{"weight":["regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Montserrat Alternates":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Ropa Sans":{"weight":["regular","italic"],"fallback":"sans-serif"},"Josefin Slab":{"weight":["100","200","300","regular","500","600","700","100italic","200italic","300italic","italic","500italic","600italic","700italic"],"fallback":"serif"},"Poiret One":{"weight":["regular"],"fallback":"display"},"Passion One":{"weight":["regular","700","900"],"fallback":"display"},"Padauk":{"weight":["regular","700"],"fallback":"sans-serif"},"Changa":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Saira Condensed":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Ultra":{"weight":["regular"],"fallback":"serif"},"Quattrocento":{"weight":["regular","700"],"fallback":"serif"},"Arapey":{"weight":["regular","italic"],"fallback":"serif"},"Vidaloka":{"weight":["regular"],"fallback":"serif"},"Playfair Display SC":{"weight":["regular","italic","700","700italic","900","900italic"],"fallback":"serif"},"Cookie":{"weight":["regular"],"fallback":"handwriting"},"Chakra Petch":{"weight":["300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Istok Web":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Cormorant":{"weight":["300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"DM Serif Display":{"weight":["regular","italic"],"fallback":"serif"},"Neuton":{"weight":["200","300","regular","italic","700","800"],"fallback":"serif"},"Spectral":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"serif"},"Sawarabi Mincho":{"weight":["regular"],"fallback":"sans-serif"},"Lemonada":{"weight":["300","regular","500","600","700"],"fallback":"display"},"Yellowtail":{"weight":["regular"],"fallback":"handwriting"},"Handlee":{"weight":["regular"],"fallback":"handwriting"},"Merienda":{"weight":["regular","700"],"fallback":"handwriting"},"Philosopher":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Sanchez":{"weight":["regular","italic"],"fallback":"serif"},"Hammersmith One":{"weight":["regular"],"fallback":"sans-serif"},"Special Elite":{"weight":["regular"],"fallback":"display"},"Economica":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Staatliches":{"weight":["regular"],"fallback":"display"},"Sriracha":{"weight":["regular"],"fallback":"handwriting"},"Hind Vadodara":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Monoton":{"weight":["regular"],"fallback":"display"},"Ruda":{"weight":["regular","500","600","700","800","900"],"fallback":"sans-serif"},"Advent Pro":{"weight":["100","200","300","regular","500","600","700"],"fallback":"sans-serif"},"Saira":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Homemade Apple":{"weight":["regular"],"fallback":"handwriting"},"Sigmar One":{"weight":["regular"],"fallback":"display"},"Mitr":{"weight":["200","300","regular","500","600","700"],"fallback":"sans-serif"},"Bangers":{"weight":["regular"],"fallback":"display"},"Khand":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Faustina":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"serif"},"Saira Semi Condensed":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Cabin Condensed":{"weight":["regular","500","600","700"],"fallback":"sans-serif"},"Gudea":{"weight":["regular","italic","700"],"fallback":"sans-serif"},"Fira Sans Extra Condensed":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"DM Serif Text":{"weight":["regular","italic"],"fallback":"serif"},"El Messiri":{"weight":["regular","500","600","700"],"fallback":"sans-serif"},"Electrolize":{"weight":["regular"],"fallback":"sans-serif"},"Taviraj":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"serif"},"PT Mono":{"weight":["regular"],"fallback":"monospace"},"Gentium Basic":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Space Mono":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"Alice":{"weight":["regular"],"fallback":"serif"},"Unica One":{"weight":["regular"],"fallback":"display"},"Ubuntu Mono":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"Pragati Narrow":{"weight":["regular","700"],"fallback":"sans-serif"},"Noto Serif TC":{"weight":["200","300","regular","500","600","700","900"],"fallback":"serif"},"Amaranth":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Karma":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Actor":{"weight":["regular"],"fallback":"sans-serif"},"Nanum Pen Script":{"weight":["regular"],"fallback":"handwriting"},"Noto Serif SC":{"weight":["200","300","regular","500","600","700","900"],"fallback":"serif"},"Tangerine":{"weight":["regular","700"],"fallback":"handwriting"},"Carter One":{"weight":["regular"],"fallback":"display"},"Neucha":{"weight":["regular"],"fallback":"handwriting"},"Unna":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Pontano Sans":{"weight":["regular"],"fallback":"sans-serif"},"Bai Jamjuree":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Marck Script":{"weight":["regular"],"fallback":"handwriting"},"BenchNine":{"weight":["300","regular","700"],"fallback":"sans-serif"},"Fugaz One":{"weight":["regular"],"fallback":"display"},"Yeseva One":{"weight":["regular"],"fallback":"display"},"Eczar":{"weight":["regular","500","600","700","800"],"fallback":"serif"},"Bad Script":{"weight":["regular"],"fallback":"handwriting"},"Viga":{"weight":["regular"],"fallback":"sans-serif"},"Gentium Book Basic":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Jura":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Allura":{"weight":["regular"],"fallback":"handwriting"},"Palanquin":{"weight":["100","200","300","regular","500","600","700"],"fallback":"sans-serif"},"Sawarabi Gothic":{"weight":["regular"],"fallback":"sans-serif"},"Rock Salt":{"weight":["regular"],"fallback":"handwriting"},"Lusitana":{"weight":["regular","700"],"fallback":"serif"},"Alef":{"weight":["regular","700"],"fallback":"sans-serif"},"Julius Sans One":{"weight":["regular"],"fallback":"sans-serif"},"Tenor Sans":{"weight":["regular"],"fallback":"sans-serif"},"Nothing You Could Do":{"weight":["regular"],"fallback":"handwriting"},"Cutive Mono":{"weight":["regular"],"fallback":"monospace"},"Khula":{"weight":["300","regular","600","700","800"],"fallback":"sans-serif"},"Adamina":{"weight":["regular"],"fallback":"serif"},"Playball":{"weight":["regular"],"fallback":"display"},"Audiowide":{"weight":["regular"],"fallback":"display"},"Jaldi":{"weight":["regular","700"],"fallback":"sans-serif"},"Black Ops One":{"weight":["regular"],"fallback":"display"},"Signika Negative":{"weight":["300","regular","600","700"],"fallback":"sans-serif"},"Shadows Into Light Two":{"weight":["regular"],"fallback":"handwriting"},"Armata":{"weight":["regular"],"fallback":"sans-serif"},"Mali":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"handwriting"},"Antic":{"weight":["regular"],"fallback":"sans-serif"},"Varela":{"weight":["regular"],"fallback":"sans-serif"},"Berkshire Swash":{"weight":["regular"],"fallback":"handwriting"},"Aleo":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"serif"},"Gelasio":{"weight":["regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"Rufina":{"weight":["regular","700"],"fallback":"serif"},"Markazi Text":{"weight":["regular","500","600","700"],"fallback":"serif"},"Nanum Gothic Coding":{"weight":["regular","700"],"fallback":"monospace"},"Allan":{"weight":["regular","700"],"fallback":"display"},"Noto Serif KR":{"weight":["200","300","regular","500","600","700","900"],"fallback":"serif"},"Abhaya Libre":{"weight":["regular","500","600","700","800"],"fallback":"serif"},"Quantico":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Marcellus":{"weight":["regular"],"fallback":"serif"},"Sorts Mill Goudy":{"weight":["regular","italic"],"fallback":"serif"},"Alata":{"weight":["regular"],"fallback":"sans-serif"},"Knewave":{"weight":["regular"],"fallback":"display"},"Alex Brush":{"weight":["regular"],"fallback":"handwriting"},"Aclonica":{"weight":["regular"],"fallback":"sans-serif"},"Gruppo":{"weight":["regular"],"fallback":"display"},"Damion":{"weight":["regular"],"fallback":"handwriting"},"Itim":{"weight":["regular"],"fallback":"handwriting"},"Bungee":{"weight":["regular"],"fallback":"display"},"Gochi Hand":{"weight":["regular"],"fallback":"handwriting"},"Mr Dafoe":{"weight":["regular"],"fallback":"handwriting"},"Freckle Face":{"weight":["regular"],"fallback":"display"},"Baloo Chettan 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Trirong":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"serif"},"Kosugi Maru":{"weight":["regular"],"fallback":"sans-serif"},"Rubik Mono One":{"weight":["regular"],"fallback":"sans-serif"},"Fira Mono":{"weight":["regular","500","700"],"fallback":"monospace"},"Cantata One":{"weight":["regular"],"fallback":"serif"},"Suez One":{"weight":["regular"],"fallback":"serif"},"Niconne":{"weight":["regular"],"fallback":"handwriting"},"Six Caps":{"weight":["regular"],"fallback":"sans-serif"},"Miriam Libre":{"weight":["regular","700"],"fallback":"sans-serif"},"Sarala":{"weight":["regular","700"],"fallback":"sans-serif"},"Sintony":{"weight":["regular","700"],"fallback":"sans-serif"},"Titan One":{"weight":["regular"],"fallback":"display"},"Encode Sans Condensed":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Cousine":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"PT Serif Caption":{"weight":["regular","italic"],"fallback":"serif"},"Courier Prime":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"Overlock":{"weight":["regular","italic","700","700italic","900","900italic"],"fallback":"display"},"Allerta":{"weight":["regular"],"fallback":"sans-serif"},"Arsenal":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Black Han Sans":{"weight":["regular"],"fallback":"sans-serif"},"Squada One":{"weight":["regular"],"fallback":"display"},"Lateef":{"weight":["regular"],"fallback":"handwriting"},"Arima Madurai":{"weight":["100","200","300","regular","500","700","800","900"],"fallback":"display"},"Ramabhadra":{"weight":["regular"],"fallback":"sans-serif"},"Covered By Your Grace":{"weight":["regular"],"fallback":"handwriting"},"Martel Sans":{"weight":["200","300","regular","600","700","800","900"],"fallback":"sans-serif"},"Rancho":{"weight":["regular"],"fallback":"handwriting"},"Enriqueta":{"weight":["regular","500","600","700"],"fallback":"serif"},"Syncopate":{"weight":["regular","700"],"fallback":"sans-serif"},"Pinyon Script":{"weight":["regular"],"fallback":"handwriting"},"Chewy":{"weight":["regular"],"fallback":"display"},"Oleo Script":{"weight":["regular","700"],"fallback":"display"},"Kreon":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Candal":{"weight":["regular"],"fallback":"sans-serif"},"Spinnaker":{"weight":["regular"],"fallback":"sans-serif"},"Reem Kufi":{"weight":["regular"],"fallback":"sans-serif"},"Krub":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Michroma":{"weight":["regular"],"fallback":"sans-serif"},"Annie Use Your Telescope":{"weight":["regular"],"fallback":"handwriting"},"Lilita One":{"weight":["regular"],"fallback":"display"},"Coda":{"weight":["regular","800"],"fallback":"display"},"Fredericka the Great":{"weight":["regular"],"fallback":"display"},"Mukta Malar":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Bowlby One SC":{"weight":["regular"],"fallback":"display"},"Average":{"weight":["regular"],"fallback":"serif"},"Londrina Solid":{"weight":["100","300","regular","900"],"fallback":"display"},"New Tegomin":{"weight":["regular"],"fallback":"serif"},"Glegoo":{"weight":["regular","700"],"fallback":"serif"},"Pridi":{"weight":["200","300","regular","500","600","700"],"fallback":"serif"},"Boogaloo":{"weight":["regular"],"fallback":"display"},"Red Hat Text":{"weight":["regular","italic","500","500italic","700","700italic"],"fallback":"sans-serif"},"Aldrich":{"weight":["regular"],"fallback":"sans-serif"},"Basic":{"weight":["regular"],"fallback":"sans-serif"},"Capriola":{"weight":["regular"],"fallback":"sans-serif"},"Forum":{"weight":["regular"],"fallback":"display"},"Reenie Beanie":{"weight":["regular"],"fallback":"handwriting"},"Laila":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Alegreya Sans SC":{"weight":["100","100italic","300","300italic","regular","italic","500","500italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Share Tech Mono":{"weight":["regular"],"fallback":"monospace"},"Italianno":{"weight":["regular"],"fallback":"handwriting"},"Lalezar":{"weight":["regular"],"fallback":"display"},"Lexend Deca":{"weight":["regular"],"fallback":"sans-serif"},"Caveat Brush":{"weight":["regular"],"fallback":"handwriting"},"Shrikhand":{"weight":["regular"],"fallback":"display"},"Creepster":{"weight":["regular"],"fallback":"display"},"Kameron":{"weight":["regular","700"],"fallback":"serif"},"Coda Caption":{"weight":["800"],"fallback":"sans-serif"},"Goudy Bookletter 1911":{"weight":["regular"],"fallback":"serif"},"Coming Soon":{"weight":["regular"],"fallback":"handwriting"},"Saira Extra Condensed":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Yrsa":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Telex":{"weight":["regular"],"fallback":"sans-serif"},"Bevan":{"weight":["regular"],"fallback":"display"},"Voltaire":{"weight":["regular"],"fallback":"sans-serif"},"Days One":{"weight":["regular"],"fallback":"sans-serif"},"Cabin Sketch":{"weight":["regular","700"],"fallback":"display"},"Norican":{"weight":["regular"],"fallback":"handwriting"},"Rambla":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Mukta Vaani":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Average Sans":{"weight":["regular"],"fallback":"sans-serif"},"Arbutus Slab":{"weight":["regular"],"fallback":"serif"},"Sansita":{"weight":["regular","italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Mada":{"weight":["200","300","regular","500","600","700","900"],"fallback":"sans-serif"},"Just Another Hand":{"weight":["regular"],"fallback":"handwriting"},"Nobile":{"weight":["regular","italic","500","500italic","700","700italic"],"fallback":"sans-serif"},"Gilda Display":{"weight":["regular"],"fallback":"serif"},"VT323":{"weight":["regular"],"fallback":"monospace"},"Mandali":{"weight":["regular"],"fallback":"sans-serif"},"Caudex":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Anonymous Pro":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"Bentham":{"weight":["regular"],"fallback":"serif"},"Overpass Mono":{"weight":["300","regular","600","700"],"fallback":"monospace"},"Sen":{"weight":["regular","700","800"],"fallback":"sans-serif"},"Kadwa":{"weight":["regular","700"],"fallback":"serif"},"Cambay":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Yesteryear":{"weight":["regular"],"fallback":"handwriting"},"Molengo":{"weight":["regular"],"fallback":"sans-serif"},"Nixie One":{"weight":["regular"],"fallback":"display"},"Scada":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Crimson Pro":{"weight":["200","300","regular","500","600","700","800","900","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Arizonia":{"weight":["regular"],"fallback":"handwriting"},"Racing Sans One":{"weight":["regular"],"fallback":"display"},"Scheherazade":{"weight":["regular","700"],"fallback":"serif"},"Seaweed Script":{"weight":["regular"],"fallback":"display"},"Belleza":{"weight":["regular"],"fallback":"sans-serif"},"Harmattan":{"weight":["regular","700"],"fallback":"sans-serif"},"Leckerli One":{"weight":["regular"],"fallback":"handwriting"},"Ovo":{"weight":["regular"],"fallback":"serif"},"Merienda One":{"weight":["regular"],"fallback":"handwriting"},"Holtwood One SC":{"weight":["regular"],"fallback":"serif"},"Cinzel Decorative":{"weight":["regular","700","900"],"fallback":"display"},"Literata":{"weight":["200","300","regular","500","600","700","800","900","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Mrs Saint Delafield":{"weight":["regular"],"fallback":"handwriting"},"Schoolbell":{"weight":["regular"],"fallback":"handwriting"},"Bungee Inline":{"weight":["regular"],"fallback":"display"},"Herr Von Muellerhoff":{"weight":["regular"],"fallback":"handwriting"},"Oranienbaum":{"weight":["regular"],"fallback":"serif"},"Baloo Tamma 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Sniglet":{"weight":["regular","800"],"fallback":"display"},"Bubblegum Sans":{"weight":["regular"],"fallback":"display"},"Rochester":{"weight":["regular"],"fallback":"handwriting"},"Judson":{"weight":["regular","italic","700"],"fallback":"serif"},"Marcellus SC":{"weight":["regular"],"fallback":"serif"},"Darker Grotesque":{"weight":["300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Changa One":{"weight":["regular","italic"],"fallback":"display"},"Alegreya SC":{"weight":["regular","italic","500","500italic","700","700italic","800","800italic","900","900italic"],"fallback":"serif"},"Pattaya":{"weight":["regular"],"fallback":"sans-serif"},"Mallanna":{"weight":["regular"],"fallback":"sans-serif"},"Share":{"weight":["regular","italic","700","700italic"],"fallback":"display"},"Podkova":{"weight":["regular","500","600","700","800"],"fallback":"serif"},"Allerta Stencil":{"weight":["regular"],"fallback":"sans-serif"},"Charm":{"weight":["regular","700"],"fallback":"handwriting"},"Niramit":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Halant":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Graduate":{"weight":["regular"],"fallback":"display"},"Nanum Brush Script":{"weight":["regular"],"fallback":"handwriting"},"Amita":{"weight":["regular","700"],"fallback":"handwriting"},"Rozha One":{"weight":["regular"],"fallback":"serif"},"Kristi":{"weight":["regular"],"fallback":"handwriting"},"Biryani":{"weight":["200","300","regular","600","700","800","900"],"fallback":"sans-serif"},"Lustria":{"weight":["regular"],"fallback":"serif"},"Delius":{"weight":["regular"],"fallback":"handwriting"},"Suranna":{"weight":["regular"],"fallback":"serif"},"Amethysta":{"weight":["regular"],"fallback":"serif"},"Contrail One":{"weight":["regular"],"fallback":"display"},"Averia Serif Libre":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"display"},"Do Hyeon":{"weight":["regular"],"fallback":"sans-serif"},"IBM Plex Sans Condensed":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Marvel":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Rye":{"weight":["regular"],"fallback":"display"},"Fauna One":{"weight":["regular"],"fallback":"serif"},"Corben":{"weight":["regular","700"],"fallback":"display"},"Cedarville Cursive":{"weight":["regular"],"fallback":"handwriting"},"Jockey One":{"weight":["regular"],"fallback":"sans-serif"},"Libre Caslon Text":{"weight":["regular","italic","700"],"fallback":"serif"},"Carrois Gothic":{"weight":["regular"],"fallback":"sans-serif"},"Calligraffitti":{"weight":["regular"],"fallback":"handwriting"},"Trocchi":{"weight":["regular"],"fallback":"serif"},"Spectral SC":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"serif"},"Coustard":{"weight":["regular","900"],"fallback":"serif"},"Copse":{"weight":["regular"],"fallback":"serif"},"Athiti":{"weight":["200","300","regular","500","600","700"],"fallback":"sans-serif"},"Carme":{"weight":["regular"],"fallback":"sans-serif"},"Rosario":{"weight":["300","regular","500","600","700","300italic","italic","500italic","600italic","700italic"],"fallback":"sans-serif"},"Limelight":{"weight":["regular"],"fallback":"display"},"Jua":{"weight":["regular"],"fallback":"sans-serif"},"Petit Formal Script":{"weight":["regular"],"fallback":"handwriting"},"Love Ya Like A Sister":{"weight":["regular"],"fallback":"display"},"GFS Didot":{"weight":["regular"],"fallback":"serif"},"Aladin":{"weight":["regular"],"fallback":"handwriting"},"Palanquin Dark":{"weight":["regular","500","600","700"],"fallback":"sans-serif"},"Amiko":{"weight":["regular","600","700"],"fallback":"sans-serif"},"Cormorant Infant":{"weight":["300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"serif"},"Wallpoet":{"weight":["regular"],"fallback":"display"},"Magra":{"weight":["regular","700"],"fallback":"sans-serif"},"Grand Hotel":{"weight":["regular"],"fallback":"handwriting"},"Sunflower":{"weight":["300","500","700"],"fallback":"sans-serif"},"Big Shoulders Display":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Slabo 13px":{"weight":["regular"],"fallback":"serif"},"Pangolin":{"weight":["regular"],"fallback":"handwriting"},"Mr De Haviland":{"weight":["regular"],"fallback":"handwriting"},"K2D":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"sans-serif"},"Marmelad":{"weight":["regular"],"fallback":"sans-serif"},"Thasadith":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"La Belle Aurore":{"weight":["regular"],"fallback":"handwriting"},"Hanuman":{"weight":["regular","700"],"fallback":"serif"},"Metrophobic":{"weight":["regular"],"fallback":"sans-serif"},"Epilogue":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"sans-serif"},"Radley":{"weight":["regular","italic"],"fallback":"serif"},"Poly":{"weight":["regular","italic"],"fallback":"serif"},"Commissioner":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Averia Libre":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"display"},"IM Fell Double Pica":{"weight":["regular","italic"],"fallback":"serif"},"Comic Neue":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"handwriting"},"Baskervville":{"weight":["regular","italic"],"fallback":"serif"},"Kelly Slab":{"weight":["regular"],"fallback":"display"},"Oxygen Mono":{"weight":["regular"],"fallback":"monospace"},"Maitree":{"weight":["200","300","regular","500","600","700"],"fallback":"serif"},"Buenard":{"weight":["regular","700"],"fallback":"serif"},"Duru Sans":{"weight":["regular"],"fallback":"sans-serif"},"Baloo Da 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Grandstander":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"display"},"Balthazar":{"weight":["regular"],"fallback":"serif"},"ZCOOL XiaoWei":{"weight":["regular"],"fallback":"serif"},"Cutive":{"weight":["regular"],"fallback":"serif"},"Antic Didone":{"weight":["regular"],"fallback":"serif"},"Waiting for the Sunrise":{"weight":["regular"],"fallback":"handwriting"},"B612 Mono":{"weight":["regular","italic","700","700italic"],"fallback":"monospace"},"Chonburi":{"weight":["regular"],"fallback":"display"},"Montaga":{"weight":["regular"],"fallback":"serif"},"UnifrakturMaguntia":{"weight":["regular"],"fallback":"display"},"Kosugi":{"weight":["regular"],"fallback":"sans-serif"},"Gravitas One":{"weight":["regular"],"fallback":"display"},"Mirza":{"weight":["regular","500","600","700"],"fallback":"display"},"Manjari":{"weight":["100","regular","700"],"fallback":"sans-serif"},"Alike":{"weight":["regular"],"fallback":"serif"},"Lekton":{"weight":["regular","italic","700"],"fallback":"sans-serif"},"Sora":{"weight":["100","200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Gabriela":{"weight":["regular"],"fallback":"serif"},"Lemon":{"weight":["regular"],"fallback":"display"},"Esteban":{"weight":["regular"],"fallback":"serif"},"Alatsi":{"weight":["regular"],"fallback":"sans-serif"},"Turret Road":{"weight":["200","300","regular","500","700","800"],"fallback":"display"},"Monsieur La Doulaise":{"weight":["regular"],"fallback":"handwriting"},"Pompiere":{"weight":["regular"],"fallback":"display"},"Cormorant SC":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Kurale":{"weight":["regular"],"fallback":"serif"},"Frijole":{"weight":["regular"],"fallback":"display"},"Rammetto One":{"weight":["regular"],"fallback":"display"},"Chelsea Market":{"weight":["regular"],"fallback":"display"},"Megrim":{"weight":["regular"],"fallback":"display"},"IM Fell English":{"weight":["regular","italic"],"fallback":"serif"},"Oregano":{"weight":["regular","italic"],"fallback":"display"},"Andada":{"weight":["regular"],"fallback":"serif"},"Mate":{"weight":["regular","italic"],"fallback":"serif"},"Convergence":{"weight":["regular"],"fallback":"sans-serif"},"Rouge Script":{"weight":["regular"],"fallback":"handwriting"},"Bowlby One":{"weight":["regular"],"fallback":"display"},"Emilys Candy":{"weight":["regular"],"fallback":"display"},"Wendy One":{"weight":["regular"],"fallback":"sans-serif"},"Fira Code":{"weight":["300","regular","500","600","700"],"fallback":"monospace"},"Dawning of a New Day":{"weight":["regular"],"fallback":"handwriting"},"Sue Ellen Francisco":{"weight":["regular"],"fallback":"handwriting"},"Gurajada":{"weight":["regular"],"fallback":"serif"},"David Libre":{"weight":["regular","500","700"],"fallback":"serif"},"Sofia":{"weight":["regular"],"fallback":"handwriting"},"Short Stack":{"weight":["regular"],"fallback":"handwriting"},"Chau Philomene One":{"weight":["regular","italic"],"fallback":"sans-serif"},"Bellefair":{"weight":["regular"],"fallback":"serif"},"Belgrano":{"weight":["regular"],"fallback":"serif"},"Expletus Sans":{"weight":["regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"display"},"Original Surfer":{"weight":["regular"],"fallback":"display"},"Doppio One":{"weight":["regular"],"fallback":"sans-serif"},"Be Vietnam":{"weight":["100","100italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"sans-serif"},"Sail":{"weight":["regular"],"fallback":"display"},"Inder":{"weight":["regular"],"fallback":"sans-serif"},"Give You Glory":{"weight":["regular"],"fallback":"handwriting"},"IM Fell DW Pica":{"weight":["regular","italic"],"fallback":"serif"},"McLaren":{"weight":["regular"],"fallback":"display"},"Encode Sans Semi Condensed":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Bungee Shade":{"weight":["regular"],"fallback":"display"},"Baumans":{"weight":["regular"],"fallback":"display"},"Brawler":{"weight":["regular"],"fallback":"serif"},"Tenali Ramakrishna":{"weight":["regular"],"fallback":"sans-serif"},"Ceviche One":{"weight":["regular"],"fallback":"display"},"B612":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Zeyada":{"weight":["regular"],"fallback":"handwriting"},"Mountains of Christmas":{"weight":["regular","700"],"fallback":"display"},"Sedgwick Ave":{"weight":["regular"],"fallback":"handwriting"},"Gugi":{"weight":["regular"],"fallback":"display"},"Oleo Script Swash Caps":{"weight":["regular","700"],"fallback":"display"},"Skranji":{"weight":["regular","700"],"fallback":"display"},"Meddon":{"weight":["regular"],"fallback":"handwriting"},"NTR":{"weight":["regular"],"fallback":"sans-serif"},"Finger Paint":{"weight":["regular"],"fallback":"display"},"Blinker":{"weight":["100","200","300","regular","600","700","800","900"],"fallback":"sans-serif"},"Fanwood Text":{"weight":["regular","italic"],"fallback":"serif"},"Grenze Gotisch":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"display"},"Hepta Slab":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"serif"},"Anaheim":{"weight":["regular"],"fallback":"sans-serif"},"Major Mono Display":{"weight":["regular"],"fallback":"monospace"},"Quando":{"weight":["regular"],"fallback":"serif"},"Andika":{"weight":["regular"],"fallback":"sans-serif"},"Qwigley":{"weight":["regular"],"fallback":"handwriting"},"Vast Shadow":{"weight":["regular"],"fallback":"display"},"Happy Monkey":{"weight":["regular"],"fallback":"display"},"Montez":{"weight":["regular"],"fallback":"handwriting"},"Proza Libre":{"weight":["regular","italic","500","500italic","600","600italic","700","700italic","800","800italic"],"fallback":"sans-serif"},"Homenaje":{"weight":["regular"],"fallback":"sans-serif"},"Ma Shan Zheng":{"weight":["regular"],"fallback":"handwriting"},"Loved by the King":{"weight":["regular"],"fallback":"handwriting"},"Trade Winds":{"weight":["regular"],"fallback":"display"},"Stardos Stencil":{"weight":["regular","700"],"fallback":"display"},"Raleway Dots":{"weight":["regular"],"fallback":"display"},"Libre Barcode 39":{"weight":["regular"],"fallback":"display"},"Recursive":{"weight":["300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Numans":{"weight":["regular"],"fallback":"sans-serif"},"RocknRoll One":{"weight":["regular"],"fallback":"sans-serif"},"Rakkas":{"weight":["regular"],"fallback":"display"},"Mouse Memoirs":{"weight":["regular"],"fallback":"sans-serif"},"BioRhyme":{"weight":["200","300","regular","700","800"],"fallback":"serif"},"Ranchers":{"weight":["regular"],"fallback":"display"},"Patrick Hand SC":{"weight":["regular"],"fallback":"handwriting"},"Codystar":{"weight":["300","regular"],"fallback":"display"},"Rasa":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Meera Inimai":{"weight":["regular"],"fallback":"sans-serif"},"Clicker Script":{"weight":["regular"],"fallback":"handwriting"},"DM Mono":{"weight":["300","300italic","regular","italic","500","500italic"],"fallback":"monospace"},"Gaegu":{"weight":["300","regular","700"],"fallback":"handwriting"},"Aguafina Script":{"weight":["regular"],"fallback":"handwriting"},"Unkempt":{"weight":["regular","700"],"fallback":"display"},"Over the Rainbow":{"weight":["regular"],"fallback":"handwriting"},"Fondamento":{"weight":["regular","italic"],"fallback":"handwriting"},"Battambang":{"weight":["regular","700"],"fallback":"display"},"Cambo":{"weight":["regular"],"fallback":"serif"},"Crafty Girls":{"weight":["regular"],"fallback":"handwriting"},"Nova Mono":{"weight":["regular"],"fallback":"monospace"},"Tillana":{"weight":["regular","500","600","700","800"],"fallback":"handwriting"},"Alike Angular":{"weight":["regular"],"fallback":"serif"},"Kumbh Sans":{"weight":["300","regular","700"],"fallback":"sans-serif"},"Katibeh":{"weight":["regular"],"fallback":"display"},"Sarpanch":{"weight":["regular","500","600","700","800","900"],"fallback":"sans-serif"},"Antonio":{"weight":["100","200","300","regular","500","600","700"],"fallback":"sans-serif"},"Mansalva":{"weight":["regular"],"fallback":"handwriting"},"Faster One":{"weight":["regular"],"fallback":"display"},"Federo":{"weight":["regular"],"fallback":"sans-serif"},"Dokdo":{"weight":["regular"],"fallback":"handwriting"},"Hi Melody":{"weight":["regular"],"fallback":"handwriting"},"Euphoria Script":{"weight":["regular"],"fallback":"handwriting"},"Orienta":{"weight":["regular"],"fallback":"sans-serif"},"Space Grotesk":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Galada":{"weight":["regular"],"fallback":"display"},"Timmana":{"weight":["regular"],"fallback":"sans-serif"},"JetBrains Mono":{"weight":["100","200","300","regular","500","600","700","800","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic"],"fallback":"monospace"},"Baloo Thambi 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Averia Sans Libre":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"display"},"UnifrakturCook":{"weight":["700"],"fallback":"display"},"Tauri":{"weight":["regular"],"fallback":"sans-serif"},"Share Tech":{"weight":["regular"],"fallback":"sans-serif"},"Walter Turncoat":{"weight":["regular"],"fallback":"handwriting"},"Geo":{"weight":["regular","italic"],"fallback":"sans-serif"},"Atma":{"weight":["300","regular","500","600","700"],"fallback":"display"},"Almendra":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Jomhuria":{"weight":["regular"],"fallback":"display"},"Strait":{"weight":["regular"],"fallback":"sans-serif"},"Encode Sans Expanded":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Metamorphous":{"weight":["regular"],"fallback":"display"},"Iceland":{"weight":["regular"],"fallback":"display"},"Ledger":{"weight":["regular"],"fallback":"serif"},"Poller One":{"weight":["regular"],"fallback":"display"},"Vollkorn SC":{"weight":["regular","600","700","900"],"fallback":"serif"},"Vesper Libre":{"weight":["regular","500","700","900"],"fallback":"serif"},"Aref Ruqaa":{"weight":["regular","700"],"fallback":"serif"},"Livvic":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","900","900italic"],"fallback":"sans-serif"},"Caladea":{"weight":["regular","italic","700","700italic"],"fallback":"serif"},"Montserrat Subrayada":{"weight":["regular","700"],"fallback":"sans-serif"},"Vampiro One":{"weight":["regular"],"fallback":"display"},"Farro":{"weight":["300","regular","500","700"],"fallback":"sans-serif"},"New Rocker":{"weight":["regular"],"fallback":"display"},"Delius Swash Caps":{"weight":["regular"],"fallback":"handwriting"},"Calistoga":{"weight":["regular"],"fallback":"display"},"Carrois Gothic SC":{"weight":["regular"],"fallback":"sans-serif"},"Italiana":{"weight":["regular"],"fallback":"serif"},"Inknut Antiqua":{"weight":["300","regular","500","600","700","800","900"],"fallback":"serif"},"Life Savers":{"weight":["regular","700","800"],"fallback":"display"},"Imprima":{"weight":["regular"],"fallback":"sans-serif"},"Mako":{"weight":["regular"],"fallback":"sans-serif"},"Lily Script One":{"weight":["regular"],"fallback":"display"},"Bilbo Swash Caps":{"weight":["regular"],"fallback":"handwriting"},"IM Fell English SC":{"weight":["regular"],"fallback":"serif"},"Red Rose":{"weight":["300","regular","500","600","700"],"fallback":"display"},"Shojumaru":{"weight":["regular"],"fallback":"display"},"Prosto One":{"weight":["regular"],"fallback":"display"},"Bodoni Moda":{"weight":["regular","500","600","700","800","900","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Mukta Mahee":{"weight":["200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Bubbler One":{"weight":["regular"],"fallback":"sans-serif"},"The Girl Next Door":{"weight":["regular"],"fallback":"handwriting"},"Artifika":{"weight":["regular"],"fallback":"serif"},"Cantora One":{"weight":["regular"],"fallback":"sans-serif"},"Scope One":{"weight":["regular"],"fallback":"serif"},"Yusei Magic":{"weight":["regular"],"fallback":"sans-serif"},"Oxanium":{"weight":["200","300","regular","500","600","700","800"],"fallback":"display"},"Tienne":{"weight":["regular","700","900"],"fallback":"serif"},"Salsa":{"weight":["regular"],"fallback":"display"},"Flamenco":{"weight":["300","regular"],"fallback":"display"},"Port Lligat Sans":{"weight":["regular"],"fallback":"sans-serif"},"Denk One":{"weight":["regular"],"fallback":"sans-serif"},"Fontdiner Swanky":{"weight":["regular"],"fallback":"display"},"Nova Round":{"weight":["regular"],"fallback":"display"},"Gafata":{"weight":["regular"],"fallback":"sans-serif"},"Cormorant Upright":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Cherry Cream Soda":{"weight":["regular"],"fallback":"display"},"Asul":{"weight":["regular","700"],"fallback":"sans-serif"},"Big Shoulders Text":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Voces":{"weight":["regular"],"fallback":"display"},"Dynalight":{"weight":["regular"],"fallback":"display"},"Peralta":{"weight":["regular"],"fallback":"display"},"Mina":{"weight":["regular","700"],"fallback":"sans-serif"},"Headland One":{"weight":["regular"],"fallback":"serif"},"Medula One":{"weight":["regular"],"fallback":"display"},"Englebert":{"weight":["regular"],"fallback":"sans-serif"},"Nova Square":{"weight":["regular"],"fallback":"display"},"Delius Unicase":{"weight":["regular","700"],"fallback":"handwriting"},"Sumana":{"weight":["regular","700"],"fallback":"serif"},"Bilbo":{"weight":["regular"],"fallback":"handwriting"},"Engagement":{"weight":["regular"],"fallback":"handwriting"},"ZCOOL QingKe HuangYou":{"weight":["regular"],"fallback":"display"},"Fresca":{"weight":["regular"],"fallback":"sans-serif"},"Ranga":{"weight":["regular","700"],"fallback":"display"},"Orelega One":{"weight":["regular"],"fallback":"display"},"Zen Dots":{"weight":["regular"],"fallback":"display"},"Shippori Mincho":{"weight":["regular","500","600","700","800"],"fallback":"serif"},"Henny Penny":{"weight":["regular"],"fallback":"display"},"Della Respira":{"weight":["regular"],"fallback":"serif"},"Cherry Swash":{"weight":["regular","700"],"fallback":"display"},"Notable":{"weight":["regular"],"fallback":"sans-serif"},"Arya":{"weight":["regular","700"],"fallback":"sans-serif"},"Slackey":{"weight":["regular"],"fallback":"display"},"Vibur":{"weight":["regular"],"fallback":"handwriting"},"Coiny":{"weight":["regular"],"fallback":"display"},"Lexend Zetta":{"weight":["regular"],"fallback":"sans-serif"},"Elsie":{"weight":["regular","900"],"fallback":"display"},"Fjord One":{"weight":["regular"],"fallback":"serif"},"Puritan":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Just Me Again Down Here":{"weight":["regular"],"fallback":"handwriting"},"Khmer":{"weight":["regular"],"fallback":"display"},"Girassol":{"weight":["regular"],"fallback":"display"},"Bellota Text":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"display"},"Yatra One":{"weight":["regular"],"fallback":"display"},"Stalemate":{"weight":["regular"],"fallback":"handwriting"},"Wire One":{"weight":["regular"],"fallback":"sans-serif"},"Spicy Rice":{"weight":["regular"],"fallback":"display"},"Saira Stencil One":{"weight":["regular"],"fallback":"display"},"Kite One":{"weight":["regular"],"fallback":"sans-serif"},"Port Lligat Slab":{"weight":["regular"],"fallback":"serif"},"Baloo Bhaina 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Pavanam":{"weight":["regular"],"fallback":"sans-serif"},"Eater":{"weight":["regular"],"fallback":"display"},"Text Me One":{"weight":["regular"],"fallback":"sans-serif"},"Ribeye":{"weight":["regular"],"fallback":"display"},"Pirata One":{"weight":["regular"],"fallback":"display"},"Amarante":{"weight":["regular"],"fallback":"display"},"Milonga":{"weight":["regular"],"fallback":"display"},"Habibi":{"weight":["regular"],"fallback":"serif"},"Ruslan Display":{"weight":["regular"],"fallback":"display"},"Encode Sans Semi Expanded":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Nokora":{"weight":["regular","700"],"fallback":"serif"},"Rowdies":{"weight":["300","regular","700"],"fallback":"display"},"Kranky":{"weight":["regular"],"fallback":"display"},"Bigelow Rules":{"weight":["regular"],"fallback":"display"},"League Script":{"weight":["regular"],"fallback":"handwriting"},"Swanky and Moo Moo":{"weight":["regular"],"fallback":"handwriting"},"Karantina":{"weight":["300","regular","700"],"fallback":"display"},"Lovers Quarrel":{"weight":["regular"],"fallback":"handwriting"},"Mate SC":{"weight":["regular"],"fallback":"serif"},"Manuale":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"serif"},"Germania One":{"weight":["regular"],"fallback":"display"},"Sura":{"weight":["regular","700"],"fallback":"serif"},"Sarina":{"weight":["regular"],"fallback":"display"},"Macondo Swash Caps":{"weight":["regular"],"fallback":"display"},"Kotta One":{"weight":["regular"],"fallback":"serif"},"IM Fell French Canon SC":{"weight":["regular"],"fallback":"serif"},"Julee":{"weight":["regular"],"fallback":"handwriting"},"Charmonman":{"weight":["regular","700"],"fallback":"handwriting"},"Shanti":{"weight":["regular"],"fallback":"sans-serif"},"Gamja Flower":{"weight":["regular"],"fallback":"handwriting"},"Averia Gruesa Libre":{"weight":["regular"],"fallback":"display"},"Stint Ultra Expanded":{"weight":["regular"],"fallback":"display"},"Uncial Antiqua":{"weight":["regular"],"fallback":"display"},"Mystery Quest":{"weight":["regular"],"fallback":"display"},"Goldman":{"weight":["regular","700"],"fallback":"display"},"Paprika":{"weight":["regular"],"fallback":"display"},"IM Fell French Canon":{"weight":["regular","italic"],"fallback":"serif"},"Prociono":{"weight":["regular"],"fallback":"serif"},"Kodchasan":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Libre Barcode 39 Text":{"weight":["regular"],"fallback":"display"},"Quintessential":{"weight":["regular"],"fallback":"handwriting"},"Moul":{"weight":["regular"],"fallback":"display"},"Libre Barcode 128":{"weight":["regular"],"fallback":"display"},"Ramaraja":{"weight":["regular"],"fallback":"serif"},"Modak":{"weight":["regular"],"fallback":"display"},"Song Myung":{"weight":["regular"],"fallback":"serif"},"East Sea Dokdo":{"weight":["regular"],"fallback":"handwriting"},"Crushed":{"weight":["regular"],"fallback":"display"},"Dekko":{"weight":["regular"],"fallback":"handwriting"},"Chilanka":{"weight":["regular"],"fallback":"handwriting"},"Hanalei Fill":{"weight":["regular"],"fallback":"display"},"Mogra":{"weight":["regular"],"fallback":"display"},"Baloo Tammudu 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Baloo Bhai 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Libre Barcode 39 Extended Text":{"weight":["regular"],"fallback":"display"},"Rosarivo":{"weight":["regular","italic"],"fallback":"serif"},"KoHo":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Offside":{"weight":["regular"],"fallback":"display"},"Reggae One":{"weight":["regular"],"fallback":"display"},"Syne":{"weight":["regular","500","600","700","800"],"fallback":"sans-serif"},"Zilla Slab Highlight":{"weight":["regular","700"],"fallback":"display"},"Donegal One":{"weight":["regular"],"fallback":"serif"},"Bellota":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"display"},"Stoke":{"weight":["300","regular"],"fallback":"serif"},"Cormorant Unicase":{"weight":["300","regular","500","600","700"],"fallback":"serif"},"Cagliostro":{"weight":["regular"],"fallback":"sans-serif"},"Rationale":{"weight":["regular"],"fallback":"sans-serif"},"Margarine":{"weight":["regular"],"fallback":"display"},"Sancreek":{"weight":["regular"],"fallback":"display"},"Inria Serif":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"serif"},"Overlock SC":{"weight":["regular"],"fallback":"display"},"Nosifer":{"weight":["regular"],"fallback":"display"},"Libre Barcode EAN13 Text":{"weight":["regular"],"fallback":"display"},"Yeon Sung":{"weight":["regular"],"fallback":"display"},"Ruluko":{"weight":["regular"],"fallback":"sans-serif"},"Simonetta":{"weight":["regular","italic","900","900italic"],"fallback":"display"},"Lakki Reddy":{"weight":["regular"],"fallback":"handwriting"},"Baloo Paaji 2":{"weight":["regular","500","600","700","800"],"fallback":"display"},"Chango":{"weight":["regular"],"fallback":"display"},"Galdeano":{"weight":["regular"],"fallback":"sans-serif"},"Fahkwang":{"weight":["200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Elsie Swash Caps":{"weight":["regular","900"],"fallback":"display"},"Buda":{"weight":["300"],"fallback":"display"},"Condiment":{"weight":["regular"],"fallback":"handwriting"},"Barrio":{"weight":["regular"],"fallback":"display"},"Chicle":{"weight":["regular"],"fallback":"display"},"Angkor":{"weight":["regular"],"fallback":"display"},"Akronim":{"weight":["regular"],"fallback":"display"},"Tomorrow":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"sans-serif"},"Sonsie One":{"weight":["regular"],"fallback":"display"},"Kumar One":{"weight":["regular"],"fallback":"display"},"Autour One":{"weight":["regular"],"fallback":"display"},"Libre Caslon Display":{"weight":["regular"],"fallback":"serif"},"Farsan":{"weight":["regular"],"fallback":"display"},"Fenix":{"weight":["regular"],"fallback":"serif"},"Solway":{"weight":["300","regular","500","700","800"],"fallback":"serif"},"Kulim Park":{"weight":["200","200italic","300","300italic","regular","italic","600","600italic","700","700italic"],"fallback":"sans-serif"},"Stint Ultra Condensed":{"weight":["regular"],"fallback":"display"},"Metal":{"weight":["regular"],"fallback":"display"},"Rum Raisin":{"weight":["regular"],"fallback":"sans-serif"},"Redressed":{"weight":["regular"],"fallback":"handwriting"},"Tulpen One":{"weight":["regular"],"fallback":"display"},"Petrona":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Marko One":{"weight":["regular"],"fallback":"serif"},"Asar":{"weight":["regular"],"fallback":"serif"},"Nova Flat":{"weight":["regular"],"fallback":"display"},"Koulen":{"weight":["regular"],"fallback":"display"},"Lexend Exa":{"weight":["regular"],"fallback":"sans-serif"},"Londrina Outline":{"weight":["regular"],"fallback":"display"},"Cute Font":{"weight":["regular"],"fallback":"display"},"IM Fell Great Primer":{"weight":["regular","italic"],"fallback":"serif"},"Junge":{"weight":["regular"],"fallback":"serif"},"Stylish":{"weight":["regular"],"fallback":"sans-serif"},"Lexend":{"weight":["100","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Spirax":{"weight":["regular"],"fallback":"display"},"Piazzolla":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Piedra":{"weight":["regular"],"fallback":"display"},"Ribeye Marrow":{"weight":["regular"],"fallback":"display"},"Dorsa":{"weight":["regular"],"fallback":"sans-serif"},"Ibarra Real Nova":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"serif"},"IM Fell DW Pica SC":{"weight":["regular"],"fallback":"serif"},"Wellfleet":{"weight":["regular"],"fallback":"display"},"Eagle Lake":{"weight":["regular"],"fallback":"handwriting"},"Meie Script":{"weight":["regular"],"fallback":"handwriting"},"Goblin One":{"weight":["regular"],"fallback":"display"},"Flavors":{"weight":["regular"],"fallback":"display"},"Gotu":{"weight":["regular"],"fallback":"sans-serif"},"Linden Hill":{"weight":["regular","italic"],"fallback":"serif"},"Chathura":{"weight":["100","300","regular","700","800"],"fallback":"sans-serif"},"Croissant One":{"weight":["regular"],"fallback":"display"},"Jomolhari":{"weight":["regular"],"fallback":"serif"},"Srisakdi":{"weight":["regular","700"],"fallback":"display"},"Modern Antiqua":{"weight":["regular"],"fallback":"display"},"Joti One":{"weight":["regular"],"fallback":"display"},"Kavoon":{"weight":["regular"],"fallback":"display"},"Sulphur Point":{"weight":["300","regular","700"],"fallback":"sans-serif"},"Castoro":{"weight":["regular","italic"],"fallback":"serif"},"Chela One":{"weight":["regular"],"fallback":"display"},"Atomic Age":{"weight":["regular"],"fallback":"display"},"Maiden Orange":{"weight":["regular"],"fallback":"display"},"Ruthie":{"weight":["regular"],"fallback":"handwriting"},"Bayon":{"weight":["regular"],"fallback":"display"},"Potta One":{"weight":["regular"],"fallback":"display"},"Iceberg":{"weight":["regular"],"fallback":"display"},"Bigshot One":{"weight":["regular"],"fallback":"display"},"Gorditas":{"weight":["regular","700"],"fallback":"display"},"Sree Krushnadevaraya":{"weight":["regular"],"fallback":"serif"},"Trykker":{"weight":["regular"],"fallback":"serif"},"Kufam":{"weight":["regular","500","600","700","800","900","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"display"},"Diplomata SC":{"weight":["regular"],"fallback":"display"},"Poor Story":{"weight":["regular"],"fallback":"display"},"Sirin Stencil":{"weight":["regular"],"fallback":"display"},"Kavivanar":{"weight":["regular"],"fallback":"handwriting"},"Syne Mono":{"weight":["regular"],"fallback":"monospace"},"Metal Mania":{"weight":["regular"],"fallback":"display"},"Arbutus":{"weight":["regular"],"fallback":"display"},"Unlock":{"weight":["regular"],"fallback":"display"},"MuseoModerno":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"display"},"Glass Antiqua":{"weight":["regular"],"fallback":"display"},"Miniver":{"weight":["regular"],"fallback":"display"},"Griffy":{"weight":["regular"],"fallback":"display"},"Bokor":{"weight":["regular"],"fallback":"display"},"Felipa":{"weight":["regular"],"fallback":"handwriting"},"Inika":{"weight":["regular","700"],"fallback":"serif"},"Princess Sofia":{"weight":["regular"],"fallback":"handwriting"},"Mrs Sheppards":{"weight":["regular"],"fallback":"handwriting"},"Monofett":{"weight":["regular"],"fallback":"display"},"Sahitya":{"weight":["regular","700"],"fallback":"serif"},"Dela Gothic One":{"weight":["regular"],"fallback":"display"},"Shippori Mincho B1":{"weight":["regular","500","600","700","800"],"fallback":"serif"},"Beth Ellen":{"weight":["regular"],"fallback":"handwriting"},"Lancelot":{"weight":["regular"],"fallback":"display"},"Rhodium Libre":{"weight":["regular"],"fallback":"serif"},"Fraunces":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"Hachi Maru Pop":{"weight":["regular"],"fallback":"handwriting"},"Snippet":{"weight":["regular"],"fallback":"sans-serif"},"Content":{"weight":["regular","700"],"fallback":"display"},"Revalia":{"weight":["regular"],"fallback":"display"},"Diplomata":{"weight":["regular"],"fallback":"display"},"Libre Barcode 128 Text":{"weight":["regular"],"fallback":"display"},"Jacques Francois Shadow":{"weight":["regular"],"fallback":"display"},"Long Cang":{"weight":["regular"],"fallback":"handwriting"},"Caesar Dressing":{"weight":["regular"],"fallback":"display"},"Odor Mean Chey":{"weight":["regular"],"fallback":"display"},"Jolly Lodger":{"weight":["regular"],"fallback":"display"},"Texturina":{"weight":["100","200","300","regular","500","600","700","800","900","100italic","200italic","300italic","italic","500italic","600italic","700italic","800italic","900italic"],"fallback":"serif"},"DotGothic16":{"weight":["regular"],"fallback":"sans-serif"},"Ewert":{"weight":["regular"],"fallback":"display"},"Romanesco":{"weight":["regular"],"fallback":"handwriting"},"Kantumruy":{"weight":["300","regular","700"],"fallback":"sans-serif"},"Asset":{"weight":["regular"],"fallback":"display"},"Odibee Sans":{"weight":["regular"],"fallback":"display"},"Emblema One":{"weight":["regular"],"fallback":"display"},"Kdam Thmor":{"weight":["regular"],"fallback":"display"},"Dr Sugiyama":{"weight":["regular"],"fallback":"handwriting"},"Bahiana":{"weight":["regular"],"fallback":"display"},"GFS Neohellenic":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Oldenburg":{"weight":["regular"],"fallback":"display"},"Molle":{"weight":["italic"],"fallback":"handwriting"},"Ravi Prakash":{"weight":["regular"],"fallback":"display"},"Gayathri":{"weight":["100","regular","700"],"fallback":"sans-serif"},"Almendra SC":{"weight":["regular"],"fallback":"serif"},"Varta":{"weight":["300","regular","500","600","700"],"fallback":"sans-serif"},"Risque":{"weight":["regular"],"fallback":"display"},"Sansita Swashed":{"weight":["300","regular","500","600","700","800","900"],"fallback":"display"},"Kiwi Maru":{"weight":["300","regular","500"],"fallback":"serif"},"Dangrek":{"weight":["regular"],"fallback":"display"},"Devonshire":{"weight":["regular"],"fallback":"handwriting"},"Big Shoulders Stencil Text":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Jim Nightshade":{"weight":["regular"],"fallback":"handwriting"},"Smythe":{"weight":["regular"],"fallback":"display"},"Stick":{"weight":["regular"],"fallback":"sans-serif"},"Lexend Mega":{"weight":["regular"],"fallback":"sans-serif"},"Siemreap":{"weight":["regular"],"fallback":"display"},"Londrina Shadow":{"weight":["regular"],"fallback":"display"},"Train One":{"weight":["regular"],"fallback":"display"},"IM Fell Great Primer SC":{"weight":["regular"],"fallback":"serif"},"Barriecito":{"weight":["regular"],"fallback":"display"},"Underdog":{"weight":["regular"],"fallback":"display"},"Stalinist One":{"weight":["regular"],"fallback":"display"},"Mr Bedfort":{"weight":["regular"],"fallback":"handwriting"},"Freehand":{"weight":["regular"],"fallback":"display"},"MedievalSharp":{"weight":["regular"],"fallback":"display"},"Lexend Giga":{"weight":["regular"],"fallback":"sans-serif"},"Keania One":{"weight":["regular"],"fallback":"display"},"Peddana":{"weight":["regular"],"fallback":"serif"},"Galindo":{"weight":["regular"],"fallback":"display"},"Fascinate":{"weight":["regular"],"fallback":"display"},"Londrina Sketch":{"weight":["regular"],"fallback":"display"},"Gupter":{"weight":["regular","500","700"],"fallback":"serif"},"Nova Slim":{"weight":["regular"],"fallback":"display"},"Snowburst One":{"weight":["regular"],"fallback":"display"},"ZCOOL KuaiLe":{"weight":["regular"],"fallback":"display"},"Plaster":{"weight":["regular"],"fallback":"display"},"Fascinate Inline":{"weight":["regular"],"fallback":"display"},"Newsreader":{"weight":["200","300","regular","500","600","700","800","200italic","300italic","italic","500italic","600italic","700italic","800italic"],"fallback":"serif"},"Purple Purse":{"weight":["regular"],"fallback":"display"},"Sedgwick Ave Display":{"weight":["regular"],"fallback":"handwriting"},"Jacques Francois":{"weight":["regular"],"fallback":"serif"},"Almendra Display":{"weight":["regular"],"fallback":"display"},"Irish Grover":{"weight":["regular"],"fallback":"display"},"Kumar One Outline":{"weight":["regular"],"fallback":"display"},"Andika New Basic":{"weight":["regular","italic","700","700italic"],"fallback":"sans-serif"},"Libre Barcode 39 Extended":{"weight":["regular"],"fallback":"display"},"Taprom":{"weight":["regular"],"fallback":"display"},"Miss Fajardose":{"weight":["regular"],"fallback":"handwriting"},"IM Fell Double Pica SC":{"weight":["regular"],"fallback":"serif"},"Macondo":{"weight":["regular"],"fallback":"display"},"Ruge Boogie":{"weight":["regular"],"fallback":"handwriting"},"Sunshiney":{"weight":["regular"],"fallback":"handwriting"},"Brygada 1918":{"weight":["regular","500","600","700","italic","500italic","600italic","700italic"],"fallback":"serif"},"Grenze":{"weight":["100","100italic","200","200italic","300","300italic","regular","italic","500","500italic","600","600italic","700","700italic","800","800italic","900","900italic"],"fallback":"serif"},"Erica One":{"weight":["regular"],"fallback":"display"},"Seymour One":{"weight":["regular"],"fallback":"sans-serif"},"Supermercado One":{"weight":["regular"],"fallback":"display"},"Zhi Mang Xing":{"weight":["regular"],"fallback":"handwriting"},"Butterfly Kids":{"weight":["regular"],"fallback":"handwriting"},"Kirang Haerang":{"weight":["regular"],"fallback":"display"},"Federant":{"weight":["regular"],"fallback":"display"},"Liu Jian Mao Cao":{"weight":["regular"],"fallback":"handwriting"},"Chenla":{"weight":["regular"],"fallback":"display"},"Hanalei":{"weight":["regular"],"fallback":"display"},"Langar":{"weight":["regular"],"fallback":"display"},"Trochut":{"weight":["regular","italic","700"],"fallback":"display"},"Smokum":{"weight":["regular"],"fallback":"display"},"Black And White Picture":{"weight":["regular"],"fallback":"sans-serif"},"Preahvihear":{"weight":["regular"],"fallback":"display"},"Bungee Outline":{"weight":["regular"],"fallback":"display"},"Astloch":{"weight":["regular","700"],"fallback":"display"},"Fasthand":{"weight":["regular"],"fallback":"serif"},"Akaya Telivigala":{"weight":["regular"],"fallback":"display"},"Inria Sans":{"weight":["300","300italic","regular","italic","700","700italic"],"fallback":"sans-serif"},"Bonbon":{"weight":["regular"],"fallback":"handwriting"},"Combo":{"weight":["regular"],"fallback":"display"},"Nova Script":{"weight":["regular"],"fallback":"display"},"Sofadi One":{"weight":["regular"],"fallback":"display"},"Passero One":{"weight":["regular"],"fallback":"display"},"Suwannaphum":{"weight":["regular"],"fallback":"display"},"Miltonian Tattoo":{"weight":["regular"],"fallback":"display"},"Bungee Hairline":{"weight":["regular"],"fallback":"display"},"Gidugu":{"weight":["regular"],"fallback":"sans-serif"},"Geostar Fill":{"weight":["regular"],"fallback":"display"},"Nerko One":{"weight":["regular"],"fallback":"handwriting"},"Lacquer":{"weight":["regular"],"fallback":"display"},"Butcherman":{"weight":["regular"],"fallback":"display"},"Sevillana":{"weight":["regular"],"fallback":"display"},"Nova Oval":{"weight":["regular"],"fallback":"display"},"Aubrey":{"weight":["regular"],"fallback":"display"},"Akaya Kanadaka":{"weight":["regular"],"fallback":"display"},"Nova Cut":{"weight":["regular"],"fallback":"display"},"Vibes":{"weight":["regular"],"fallback":"display"},"Miltonian":{"weight":["regular"],"fallback":"display"},"Moulpali":{"weight":["regular"],"fallback":"display"},"BioRhyme Expanded":{"weight":["200","300","regular","700","800"],"fallback":"serif"},"Bahianita":{"weight":["regular"],"fallback":"display"},"Suravaram":{"weight":["regular"],"fallback":"serif"},"Fruktur":{"weight":["regular"],"fallback":"display"},"Single Day":{"weight":["regular"],"fallback":"display"},"Imbue":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"serif"},"Lexend Tera":{"weight":["regular"],"fallback":"sans-serif"},"Big Shoulders Inline Text":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Dhurjati":{"weight":["regular"],"fallback":"sans-serif"},"Warnes":{"weight":["regular"],"fallback":"display"},"Kenia":{"weight":["regular"],"fallback":"display"},"Lexend Peta":{"weight":["regular"],"fallback":"sans-serif"},"Big Shoulders Stencil Display":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Geostar":{"weight":["regular"],"fallback":"display"},"Big Shoulders Inline Display":{"weight":["100","300","regular","500","600","700","800","900"],"fallback":"display"},"Oi":{"weight":["regular"],"fallback":"display"},"Xanh Mono":{"weight":["regular","italic"],"fallback":"monospace"},"Viaoda Libre":{"weight":["regular"],"fallback":"display"},"Truculenta":{"weight":["100","200","300","regular","500","600","700","800","900"],"fallback":"sans-serif"},"Syne Tactile":{"weight":["regular"],"fallback":"display"},"Trispace":{"weight":["100","200","300","regular","500","600","700","800"],"fallback":"sans-serif"},"Ballet":{"weight":["regular"],"fallback":"handwriting"},"Benne":{"weight":["regular"],"fallback":"serif"}}');

/***/ }),

/***/ "./src/styleEditor.ts":
/*!****************************!*\
  !*** ./src/styleEditor.ts ***!
  \****************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   "default": () => (__WEBPACK_DEFAULT_EXPORT__)
/* harmony export */ });
// Editor styles for block spacing

const generateEditorSpacingCSS = (spacing = '0px') => `
  /* Desktop */
  .edit-post-visual-editor .editor-styles-wrapper .edit-post-visual-editor__post-title-wrapper
    > * + *:not(p),
  .edit-post-visual-editor .editor-styles-wrapper
    .block-editor-block-list__layout.is-root-container
    > * + *:not(p) {
    margin-block-start: ${spacing};
    margin-top: ${spacing};
  }

  body.block-editor-iframe__body.editor-styles-wrapper
    .is-root-container.wp-site-blocks
    > * + *,
  /* .wcb-container__inner is a flex row/column using gap, so stacking margins would misalign its items */
  body.block-editor-iframe__body.editor-styles-wrapper .is-layout-flow:not(.wcb-container__inner) > * + *,
  body.block-editor-iframe__body.editor-styles-wrapper
    .is-layout-constrained
    > * + * {
    margin-block-start: ${spacing};
    margin-top: ${spacing};
  }

  .editor-styles-wrapper > .block-editor-block-list__layout.is-root-container > .wp-block + .wp-block:not(p) {
    margin-block-start: ${spacing};
    margin-top: ${spacing};
  }

  /* Tablet */
  @media (max-width: 768px) {
    .editor-styles-wrapper 
      > .block-editor-block-list__layout.is-root-container 
      > .wp-block:not(p) 
      > .block-editor-block-list__block,
    .editor-styles-wrapper
      > .block-editor-block-list__layout.is-root-container
      > .wp-block
      + .wp-block:not(p) {
      margin-block-start: ${spacing};
      margin-top: ${spacing};
    }
  }

  /* Mobile */
  @media (max-width: 480px) {
    .editor-styles-wrapper 
      > .block-editor-block-list__layout.is-root-container 
      > .wp-block:not(p) 
      > .block-editor-block-list__block,
    .editor-styles-wrapper
      > .block-editor-block-list__layout.is-root-container
      > .wp-block
      + .wp-block:not(p) {
      margin-block-start: ${spacing};
      margin-top: ${spacing};
    }
  }
`;
const styleEditor = globals => {
  // Fallback to 0px if not provided
  const blocksEditorSpacing = globals?.blocksEditorSpacing;
  const spacingValue = blocksEditorSpacing == '' ? 0 : blocksEditorSpacing;
  const spacing = typeof spacingValue === 'number' ? `${spacingValue}px` : spacingValue;
  const cssString = generateEditorSpacingCSS(spacing);
  let styleNode = document.getElementById('wcb-blocks-editor-custom-style');
  if (!styleNode) {
    styleNode = document.createElement('style');
    styleNode.id = 'wcb-blocks-editor-custom-style';
    document.head.appendChild(styleNode);
  }
  styleNode.textContent = cssString;
};
/* harmony default export */ const __WEBPACK_DEFAULT_EXPORT__ = (styleEditor);

/***/ }),

/***/ "@wordpress/i18n":
/*!******************************!*\
  !*** external ["wp","i18n"] ***!
  \******************************/
/***/ ((module) => {

"use strict";
module.exports = window["wp"]["i18n"];

/***/ }),

/***/ "jquery":
/*!*************************!*\
  !*** external "jQuery" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = window["jQuery"];

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "React" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = window["React"];

/***/ }),

/***/ "react-dom":
/*!***************************!*\
  !*** external "ReactDOM" ***!
  \***************************/
/***/ ((module) => {

"use strict";
module.exports = window["ReactDOM"];

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = __webpack_modules__;
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/chunk loaded */
/******/ 	(() => {
/******/ 		var deferred = [];
/******/ 		__webpack_require__.O = (result, chunkIds, fn, priority) => {
/******/ 			if(chunkIds) {
/******/ 				priority = priority || 0;
/******/ 				for(var i = deferred.length; i > 0 && deferred[i - 1][2] > priority; i--) deferred[i] = deferred[i - 1];
/******/ 				deferred[i] = [chunkIds, fn, priority];
/******/ 				return;
/******/ 			}
/******/ 			var notFulfilled = Infinity;
/******/ 			for (var i = 0; i < deferred.length; i++) {
/******/ 				var [chunkIds, fn, priority] = deferred[i];
/******/ 				var fulfilled = true;
/******/ 				for (var j = 0; j < chunkIds.length; j++) {
/******/ 					if ((priority & 1 === 0 || notFulfilled >= priority) && Object.keys(__webpack_require__.O).every((key) => (__webpack_require__.O[key](chunkIds[j])))) {
/******/ 						chunkIds.splice(j--, 1);
/******/ 					} else {
/******/ 						fulfilled = false;
/******/ 						if(priority < notFulfilled) notFulfilled = priority;
/******/ 					}
/******/ 				}
/******/ 				if(fulfilled) {
/******/ 					deferred.splice(i--, 1)
/******/ 					var r = fn();
/******/ 					if (r !== undefined) result = r;
/******/ 				}
/******/ 			}
/******/ 			return result;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/compat get default export */
/******/ 	(() => {
/******/ 		// getDefaultExport function for compatibility with non-harmony modules
/******/ 		__webpack_require__.n = (module) => {
/******/ 			var getter = module && module.__esModule ?
/******/ 				() => (module['default']) :
/******/ 				() => (module);
/******/ 			__webpack_require__.d(getter, { a: getter });
/******/ 			return getter;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/create fake namespace object */
/******/ 	(() => {
/******/ 		var getProto = Object.getPrototypeOf ? (obj) => (Object.getPrototypeOf(obj)) : (obj) => (obj.__proto__);
/******/ 		var leafPrototypes;
/******/ 		// create a fake namespace object
/******/ 		// mode & 1: value is a module id, require it
/******/ 		// mode & 2: merge all properties of value into the ns
/******/ 		// mode & 4: return value when already ns object
/******/ 		// mode & 16: return value when it's Promise-like
/******/ 		// mode & 8|1: behave like require
/******/ 		__webpack_require__.t = function(value, mode) {
/******/ 			if(mode & 1) value = this(value);
/******/ 			if(mode & 8) return value;
/******/ 			if(typeof value === 'object' && value) {
/******/ 				if((mode & 4) && value.__esModule) return value;
/******/ 				if((mode & 16) && typeof value.then === 'function') return value;
/******/ 			}
/******/ 			var ns = Object.create(null);
/******/ 			__webpack_require__.r(ns);
/******/ 			var def = {};
/******/ 			leafPrototypes = leafPrototypes || [null, getProto({}), getProto([]), getProto(getProto)];
/******/ 			for(var current = mode & 2 && value; typeof current == 'object' && !~leafPrototypes.indexOf(current); current = getProto(current)) {
/******/ 				Object.getOwnPropertyNames(current).forEach((key) => (def[key] = () => (value[key])));
/******/ 			}
/******/ 			def['default'] = () => (value);
/******/ 			__webpack_require__.d(ns, def);
/******/ 			return ns;
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/jsonp chunk loading */
/******/ 	(() => {
/******/ 		// no baseURI
/******/ 		
/******/ 		// object to store loaded and loading chunks
/******/ 		// undefined = chunk not loaded, null = chunk preloaded/prefetched
/******/ 		// [resolve, reject, Promise] = chunk loading, 0 = chunk loaded
/******/ 		var installedChunks = {
/******/ 			"____dashboard/index": 0,
/******/ 			"____dashboard/style-index": 0
/******/ 		};
/******/ 		
/******/ 		// no chunk on demand loading
/******/ 		
/******/ 		// no prefetching
/******/ 		
/******/ 		// no preloaded
/******/ 		
/******/ 		// no HMR
/******/ 		
/******/ 		// no HMR manifest
/******/ 		
/******/ 		__webpack_require__.O.j = (chunkId) => (installedChunks[chunkId] === 0);
/******/ 		
/******/ 		// install a JSONP callback for chunk loading
/******/ 		var webpackJsonpCallback = (parentChunkLoadingFunction, data) => {
/******/ 			var [chunkIds, moreModules, runtime] = data;
/******/ 			// add "moreModules" to the modules object,
/******/ 			// then flag all "chunkIds" as loaded and fire callback
/******/ 			var moduleId, chunkId, i = 0;
/******/ 			if(chunkIds.some((id) => (installedChunks[id] !== 0))) {
/******/ 				for(moduleId in moreModules) {
/******/ 					if(__webpack_require__.o(moreModules, moduleId)) {
/******/ 						__webpack_require__.m[moduleId] = moreModules[moduleId];
/******/ 					}
/******/ 				}
/******/ 				if(runtime) var result = runtime(__webpack_require__);
/******/ 			}
/******/ 			if(parentChunkLoadingFunction) parentChunkLoadingFunction(data);
/******/ 			for(;i < chunkIds.length; i++) {
/******/ 				chunkId = chunkIds[i];
/******/ 				if(__webpack_require__.o(installedChunks, chunkId) && installedChunks[chunkId]) {
/******/ 					installedChunks[chunkId][0]();
/******/ 				}
/******/ 				installedChunks[chunkId] = 0;
/******/ 			}
/******/ 			return __webpack_require__.O(result);
/******/ 		}
/******/ 		
/******/ 		var chunkLoadingGlobal = globalThis["webpackChunkboostify_blocks"] = globalThis["webpackChunkboostify_blocks"] || [];
/******/ 		chunkLoadingGlobal.forEach(webpackJsonpCallback.bind(null, 0));
/******/ 		chunkLoadingGlobal.push = webpackJsonpCallback.bind(null, chunkLoadingGlobal.push.bind(chunkLoadingGlobal));
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module depends on other loaded chunks and execution need to be delayed
/******/ 	var __webpack_exports__ = __webpack_require__.O(undefined, ["____dashboard/style-index"], () => (__webpack_require__("./src/____dashboard/index.js")))
/******/ 	__webpack_exports__ = __webpack_require__.O(__webpack_exports__);
/******/ 	
/******/ })()
;
//# sourceMappingURL=index.js.map