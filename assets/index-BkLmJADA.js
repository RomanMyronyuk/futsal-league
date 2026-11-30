function ok(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function ak(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var WE={exports:{}},$f={},HE={exports:{}},Te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var pu=Symbol.for("react.element"),lk=Symbol.for("react.portal"),ck=Symbol.for("react.fragment"),uk=Symbol.for("react.strict_mode"),dk=Symbol.for("react.profiler"),hk=Symbol.for("react.provider"),fk=Symbol.for("react.context"),pk=Symbol.for("react.forward_ref"),mk=Symbol.for("react.suspense"),gk=Symbol.for("react.memo"),yk=Symbol.for("react.lazy"),d0=Symbol.iterator;function vk(t){return t===null||typeof t!="object"?null:(t=d0&&t[d0]||t["@@iterator"],typeof t=="function"?t:null)}var qE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},KE=Object.assign,QE={};function el(t,e,n){this.props=t,this.context=e,this.refs=QE,this.updater=n||qE}el.prototype.isReactComponent={};el.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};el.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function YE(){}YE.prototype=el.prototype;function Qy(t,e,n){this.props=t,this.context=e,this.refs=QE,this.updater=n||qE}var Yy=Qy.prototype=new YE;Yy.constructor=Qy;KE(Yy,el.prototype);Yy.isPureReactComponent=!0;var h0=Array.isArray,JE=Object.prototype.hasOwnProperty,Jy={current:null},XE={key:!0,ref:!0,__self:!0,__source:!0};function ZE(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)JE.call(e,r)&&!XE.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),d=0;d<a;d++)l[d]=arguments[d+2];s.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:pu,type:t,key:i,ref:o,props:s,_owner:Jy.current}}function xk(t,e){return{$$typeof:pu,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Xy(t){return typeof t=="object"&&t!==null&&t.$$typeof===pu}function _k(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var f0=/\/+/g;function Jp(t,e){return typeof t=="object"&&t!==null&&t.key!=null?_k(""+t.key):e.toString(36)}function Wd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case pu:case lk:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+Jp(o,0):r,h0(s)?(n="",t!=null&&(n=t.replace(f0,"$&/")+"/"),Wd(s,e,n,"",function(d){return d})):s!=null&&(Xy(s)&&(s=xk(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(f0,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",h0(t))for(var a=0;a<t.length;a++){i=t[a];var l=r+Jp(i,a);o+=Wd(i,e,n,l,s)}else if(l=vk(t),typeof l=="function")for(t=l.call(t),a=0;!(i=t.next()).done;)i=i.value,l=r+Jp(i,a++),o+=Wd(i,e,n,l,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Zu(t,e,n){if(t==null)return t;var r=[],s=0;return Wd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function wk(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var an={current:null},Hd={transition:null},Ik={ReactCurrentDispatcher:an,ReactCurrentBatchConfig:Hd,ReactCurrentOwner:Jy};function eT(){throw Error("act(...) is not supported in production builds of React.")}Te.Children={map:Zu,forEach:function(t,e,n){Zu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Zu(t,function(){e++}),e},toArray:function(t){return Zu(t,function(e){return e})||[]},only:function(t){if(!Xy(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Te.Component=el;Te.Fragment=ck;Te.Profiler=dk;Te.PureComponent=Qy;Te.StrictMode=uk;Te.Suspense=mk;Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Ik;Te.act=eT;Te.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=KE({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=Jy.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)JE.call(e,l)&&!XE.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var d=0;d<l;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:pu,type:t.type,key:s,ref:i,props:r,_owner:o}};Te.createContext=function(t){return t={$$typeof:fk,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hk,_context:t},t.Consumer=t};Te.createElement=ZE;Te.createFactory=function(t){var e=ZE.bind(null,t);return e.type=t,e};Te.createRef=function(){return{current:null}};Te.forwardRef=function(t){return{$$typeof:pk,render:t}};Te.isValidElement=Xy;Te.lazy=function(t){return{$$typeof:yk,_payload:{_status:-1,_result:t},_init:wk}};Te.memo=function(t,e){return{$$typeof:gk,type:t,compare:e===void 0?null:e}};Te.startTransition=function(t){var e=Hd.transition;Hd.transition={};try{t()}finally{Hd.transition=e}};Te.unstable_act=eT;Te.useCallback=function(t,e){return an.current.useCallback(t,e)};Te.useContext=function(t){return an.current.useContext(t)};Te.useDebugValue=function(){};Te.useDeferredValue=function(t){return an.current.useDeferredValue(t)};Te.useEffect=function(t,e){return an.current.useEffect(t,e)};Te.useId=function(){return an.current.useId()};Te.useImperativeHandle=function(t,e,n){return an.current.useImperativeHandle(t,e,n)};Te.useInsertionEffect=function(t,e){return an.current.useInsertionEffect(t,e)};Te.useLayoutEffect=function(t,e){return an.current.useLayoutEffect(t,e)};Te.useMemo=function(t,e){return an.current.useMemo(t,e)};Te.useReducer=function(t,e,n){return an.current.useReducer(t,e,n)};Te.useRef=function(t){return an.current.useRef(t)};Te.useState=function(t){return an.current.useState(t)};Te.useSyncExternalStore=function(t,e,n){return an.current.useSyncExternalStore(t,e,n)};Te.useTransition=function(){return an.current.useTransition()};Te.version="18.3.1";HE.exports=Te;var V=HE.exports;const rn=ak(V),Ek=ok({__proto__:null,default:rn},[V]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tk=V,Sk=Symbol.for("react.element"),Ak=Symbol.for("react.fragment"),bk=Object.prototype.hasOwnProperty,Pk=Tk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ck={key:!0,ref:!0,__self:!0,__source:!0};function tT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)bk.call(e,r)&&!Ck.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:Sk,type:t,key:i,ref:o,props:s,_owner:Pk.current}}$f.Fragment=Ak;$f.jsx=tT;$f.jsxs=tT;WE.exports=$f;var c=WE.exports,ig={},nT={exports:{}},On={},rT={exports:{}},sT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,ee){var ie=H.length;H.push(ee);e:for(;0<ie;){var ye=ie-1>>>1,ce=H[ye];if(0<s(ce,ee))H[ye]=ee,H[ie]=ce,ie=ye;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var ee=H[0],ie=H.pop();if(ie!==ee){H[0]=ie;e:for(var ye=0,ce=H.length,He=ce>>>1;ye<He;){var Ae=2*(ye+1)-1,Be=H[Ae],M=Ae+1,ue=H[M];if(0>s(Be,ie))M<ce&&0>s(ue,Be)?(H[ye]=ue,H[M]=ie,ye=M):(H[ye]=Be,H[Ae]=ie,ye=Ae);else if(M<ce&&0>s(ue,ie))H[ye]=ue,H[M]=ie,ye=M;else break e}}return ee}function s(H,ee){var ie=H.sortIndex-ee.sortIndex;return ie!==0?ie:H.id-ee.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],d=[],h=1,f=null,m=3,w=!1,x=!1,A=!1,T=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var ee=n(d);ee!==null;){if(ee.callback===null)r(d);else if(ee.startTime<=H)r(d),ee.sortIndex=ee.expirationTime,e(l,ee);else break;ee=n(d)}}function j(H){if(A=!1,_(H),!x)if(n(l)!==null)x=!0,ge($);else{var ee=n(d);ee!==null&&Ue(j,ee.startTime-H)}}function $(H,ee){x=!1,A&&(A=!1,I(y),y=-1),w=!0;var ie=m;try{for(_(ee),f=n(l);f!==null&&(!(f.expirationTime>ee)||H&&!k());){var ye=f.callback;if(typeof ye=="function"){f.callback=null,m=f.priorityLevel;var ce=ye(f.expirationTime<=ee);ee=t.unstable_now(),typeof ce=="function"?f.callback=ce:f===n(l)&&r(l),_(ee)}else r(l);f=n(l)}if(f!==null)var He=!0;else{var Ae=n(d);Ae!==null&&Ue(j,Ae.startTime-ee),He=!1}return He}finally{f=null,m=ie,w=!1}}var N=!1,E=null,y=-1,S=5,C=-1;function k(){return!(t.unstable_now()-C<S)}function R(){if(E!==null){var H=t.unstable_now();C=H;var ee=!0;try{ee=E(!0,H)}finally{ee?P():(N=!1,E=null)}}else N=!1}var P;if(typeof v=="function")P=function(){v(R)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,me=Z.port2;Z.port1.onmessage=R,P=function(){me.postMessage(null)}}else P=function(){T(R,0)};function ge(H){E=H,N||(N=!0,P())}function Ue(H,ee){y=T(function(){H(t.unstable_now())},ee)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){x||w||(x=!0,ge($))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(H){switch(m){case 1:case 2:case 3:var ee=3;break;default:ee=m}var ie=m;m=ee;try{return H()}finally{m=ie}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,ee){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var ie=m;m=H;try{return ee()}finally{m=ie}},t.unstable_scheduleCallback=function(H,ee,ie){var ye=t.unstable_now();switch(typeof ie=="object"&&ie!==null?(ie=ie.delay,ie=typeof ie=="number"&&0<ie?ye+ie:ye):ie=ye,H){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=ie+ce,H={id:h++,callback:ee,priorityLevel:H,startTime:ie,expirationTime:ce,sortIndex:-1},ie>ye?(H.sortIndex=ie,e(d,H),n(l)===null&&H===n(d)&&(A?(I(y),y=-1):A=!0,Ue(j,ie-ye))):(H.sortIndex=ce,e(l,H),x||w||(x=!0,ge($))),H},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(H){var ee=m;return function(){var ie=m;m=ee;try{return H.apply(this,arguments)}finally{m=ie}}}})(sT);rT.exports=sT;var Rk=rT.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kk=V,Vn=Rk;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var iT=new Set,Cc={};function Eo(t,e){Ea(t,e),Ea(t+"Capture",e)}function Ea(t,e){for(Cc[t]=e,t=0;t<e.length;t++)iT.add(e[t])}var es=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),og=Object.prototype.hasOwnProperty,jk=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,p0={},m0={};function Dk(t){return og.call(m0,t)?!0:og.call(p0,t)?!1:jk.test(t)?m0[t]=!0:(p0[t]=!0,!1)}function Nk(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function $k(t,e,n,r){if(e===null||typeof e>"u"||Nk(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function ln(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Gt[t]=new ln(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Gt[e]=new ln(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Gt[t]=new ln(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Gt[t]=new ln(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Gt[t]=new ln(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Gt[t]=new ln(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Gt[t]=new ln(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Gt[t]=new ln(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Gt[t]=new ln(t,5,!1,t.toLowerCase(),null,!1,!1)});var Zy=/[\-:]([a-z])/g;function ev(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Zy,ev);Gt[e]=new ln(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Zy,ev);Gt[e]=new ln(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Zy,ev);Gt[e]=new ln(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Gt[t]=new ln(t,1,!1,t.toLowerCase(),null,!1,!1)});Gt.xlinkHref=new ln("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Gt[t]=new ln(t,1,!1,t.toLowerCase(),null,!0,!0)});function tv(t,e,n,r){var s=Gt.hasOwnProperty(e)?Gt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($k(e,n,s,r)&&(n=null),r||s===null?Dk(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var cs=kk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ed=Symbol.for("react.element"),Jo=Symbol.for("react.portal"),Xo=Symbol.for("react.fragment"),nv=Symbol.for("react.strict_mode"),ag=Symbol.for("react.profiler"),oT=Symbol.for("react.provider"),aT=Symbol.for("react.context"),rv=Symbol.for("react.forward_ref"),lg=Symbol.for("react.suspense"),cg=Symbol.for("react.suspense_list"),sv=Symbol.for("react.memo"),Ns=Symbol.for("react.lazy"),lT=Symbol.for("react.offscreen"),g0=Symbol.iterator;function Nl(t){return t===null||typeof t!="object"?null:(t=g0&&t[g0]||t["@@iterator"],typeof t=="function"?t:null)}var ct=Object.assign,Xp;function Kl(t){if(Xp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Xp=e&&e[1]||""}return`
`+Xp+t}var Zp=!1;function em(t,e){if(!t||Zp)return"";Zp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var l=`
`+s[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Zp=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Kl(t):""}function Vk(t){switch(t.tag){case 5:return Kl(t.type);case 16:return Kl("Lazy");case 13:return Kl("Suspense");case 19:return Kl("SuspenseList");case 0:case 2:case 15:return t=em(t.type,!1),t;case 11:return t=em(t.type.render,!1),t;case 1:return t=em(t.type,!0),t;default:return""}}function ug(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Xo:return"Fragment";case Jo:return"Portal";case ag:return"Profiler";case nv:return"StrictMode";case lg:return"Suspense";case cg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case aT:return(t.displayName||"Context")+".Consumer";case oT:return(t._context.displayName||"Context")+".Provider";case rv:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case sv:return e=t.displayName||null,e!==null?e:ug(t.type)||"Memo";case Ns:e=t._payload,t=t._init;try{return ug(t(e))}catch{}}return null}function Mk(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ug(e);case 8:return e===nv?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function hi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function cT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ok(t){var e=cT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function td(t){t._valueTracker||(t._valueTracker=Ok(t))}function uT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=cT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Sh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function dg(t,e){var n=e.checked;return ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function y0(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=hi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function dT(t,e){e=e.checked,e!=null&&tv(t,"checked",e,!1)}function hg(t,e){dT(t,e);var n=hi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?fg(t,e.type,n):e.hasOwnProperty("defaultValue")&&fg(t,e.type,hi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function v0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function fg(t,e,n){(e!=="number"||Sh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ql=Array.isArray;function da(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+hi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function pg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function x0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(Ql(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:hi(n)}}function hT(t,e){var n=hi(e.value),r=hi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function _0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function fT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function mg(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?fT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var nd,pT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(nd=nd||document.createElement("div"),nd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=nd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Rc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ac={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Lk=["Webkit","ms","Moz","O"];Object.keys(ac).forEach(function(t){Lk.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ac[e]=ac[t]})});function mT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ac.hasOwnProperty(t)&&ac[t]?(""+e).trim():e+"px"}function gT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=mT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var Fk=ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function gg(t,e){if(e){if(Fk[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function yg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var vg=null;function iv(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var xg=null,ha=null,fa=null;function w0(t){if(t=yu(t)){if(typeof xg!="function")throw Error(q(280));var e=t.stateNode;e&&(e=Ff(e),xg(t.stateNode,t.type,e))}}function yT(t){ha?fa?fa.push(t):fa=[t]:ha=t}function vT(){if(ha){var t=ha,e=fa;if(fa=ha=null,w0(t),e)for(t=0;t<e.length;t++)w0(e[t])}}function xT(t,e){return t(e)}function _T(){}var tm=!1;function wT(t,e,n){if(tm)return t(e,n);tm=!0;try{return xT(t,e,n)}finally{tm=!1,(ha!==null||fa!==null)&&(_T(),vT())}}function kc(t,e){var n=t.stateNode;if(n===null)return null;var r=Ff(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var _g=!1;if(es)try{var $l={};Object.defineProperty($l,"passive",{get:function(){_g=!0}}),window.addEventListener("test",$l,$l),window.removeEventListener("test",$l,$l)}catch{_g=!1}function zk(t,e,n,r,s,i,o,a,l){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var lc=!1,Ah=null,bh=!1,wg=null,Uk={onError:function(t){lc=!0,Ah=t}};function Bk(t,e,n,r,s,i,o,a,l){lc=!1,Ah=null,zk.apply(Uk,arguments)}function Gk(t,e,n,r,s,i,o,a,l){if(Bk.apply(this,arguments),lc){if(lc){var d=Ah;lc=!1,Ah=null}else throw Error(q(198));bh||(bh=!0,wg=d)}}function To(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function IT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function I0(t){if(To(t)!==t)throw Error(q(188))}function Wk(t){var e=t.alternate;if(!e){if(e=To(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return I0(s),t;if(i===r)return I0(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function ET(t){return t=Wk(t),t!==null?TT(t):null}function TT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=TT(t);if(e!==null)return e;t=t.sibling}return null}var ST=Vn.unstable_scheduleCallback,E0=Vn.unstable_cancelCallback,Hk=Vn.unstable_shouldYield,qk=Vn.unstable_requestPaint,pt=Vn.unstable_now,Kk=Vn.unstable_getCurrentPriorityLevel,ov=Vn.unstable_ImmediatePriority,AT=Vn.unstable_UserBlockingPriority,Ph=Vn.unstable_NormalPriority,Qk=Vn.unstable_LowPriority,bT=Vn.unstable_IdlePriority,Vf=null,Rr=null;function Yk(t){if(Rr&&typeof Rr.onCommitFiberRoot=="function")try{Rr.onCommitFiberRoot(Vf,t,void 0,(t.current.flags&128)===128)}catch{}}var ur=Math.clz32?Math.clz32:Zk,Jk=Math.log,Xk=Math.LN2;function Zk(t){return t>>>=0,t===0?32:31-(Jk(t)/Xk|0)|0}var rd=64,sd=4194304;function Yl(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Ch(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=Yl(a):(i&=o,i!==0&&(r=Yl(i)))}else o=n&~s,o!==0?r=Yl(o):i!==0&&(r=Yl(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-ur(e),s=1<<n,r|=t[n],e&=~s;return r}function e2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-ur(i),a=1<<o,l=s[o];l===-1?(!(a&n)||a&r)&&(s[o]=e2(a,e)):l<=e&&(t.expiredLanes|=a),i&=~a}}function Ig(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function PT(){var t=rd;return rd<<=1,!(rd&4194240)&&(rd=64),t}function nm(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function mu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ur(e),t[e]=n}function n2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-ur(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function av(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-ur(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Me=0;function CT(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var RT,lv,kT,jT,DT,Eg=!1,id=[],Ys=null,Js=null,Xs=null,jc=new Map,Dc=new Map,Ms=[],r2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function T0(t,e){switch(t){case"focusin":case"focusout":Ys=null;break;case"dragenter":case"dragleave":Js=null;break;case"mouseover":case"mouseout":Xs=null;break;case"pointerover":case"pointerout":jc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Dc.delete(e.pointerId)}}function Vl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=yu(e),e!==null&&lv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function s2(t,e,n,r,s){switch(e){case"focusin":return Ys=Vl(Ys,t,e,n,r,s),!0;case"dragenter":return Js=Vl(Js,t,e,n,r,s),!0;case"mouseover":return Xs=Vl(Xs,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return jc.set(i,Vl(jc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Dc.set(i,Vl(Dc.get(i)||null,t,e,n,r,s)),!0}return!1}function NT(t){var e=Wi(t.target);if(e!==null){var n=To(e);if(n!==null){if(e=n.tag,e===13){if(e=IT(n),e!==null){t.blockedOn=e,DT(t.priority,function(){kT(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function qd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Tg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);vg=r,n.target.dispatchEvent(r),vg=null}else return e=yu(n),e!==null&&lv(e),t.blockedOn=n,!1;e.shift()}return!0}function S0(t,e,n){qd(t)&&n.delete(e)}function i2(){Eg=!1,Ys!==null&&qd(Ys)&&(Ys=null),Js!==null&&qd(Js)&&(Js=null),Xs!==null&&qd(Xs)&&(Xs=null),jc.forEach(S0),Dc.forEach(S0)}function Ml(t,e){t.blockedOn===e&&(t.blockedOn=null,Eg||(Eg=!0,Vn.unstable_scheduleCallback(Vn.unstable_NormalPriority,i2)))}function Nc(t){function e(s){return Ml(s,t)}if(0<id.length){Ml(id[0],t);for(var n=1;n<id.length;n++){var r=id[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Ys!==null&&Ml(Ys,t),Js!==null&&Ml(Js,t),Xs!==null&&Ml(Xs,t),jc.forEach(e),Dc.forEach(e),n=0;n<Ms.length;n++)r=Ms[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Ms.length&&(n=Ms[0],n.blockedOn===null);)NT(n),n.blockedOn===null&&Ms.shift()}var pa=cs.ReactCurrentBatchConfig,Rh=!0;function o2(t,e,n,r){var s=Me,i=pa.transition;pa.transition=null;try{Me=1,cv(t,e,n,r)}finally{Me=s,pa.transition=i}}function a2(t,e,n,r){var s=Me,i=pa.transition;pa.transition=null;try{Me=4,cv(t,e,n,r)}finally{Me=s,pa.transition=i}}function cv(t,e,n,r){if(Rh){var s=Tg(t,e,n,r);if(s===null)hm(t,e,r,kh,n),T0(t,r);else if(s2(s,t,e,n,r))r.stopPropagation();else if(T0(t,r),e&4&&-1<r2.indexOf(t)){for(;s!==null;){var i=yu(s);if(i!==null&&RT(i),i=Tg(t,e,n,r),i===null&&hm(t,e,r,kh,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else hm(t,e,r,null,n)}}var kh=null;function Tg(t,e,n,r){if(kh=null,t=iv(r),t=Wi(t),t!==null)if(e=To(t),e===null)t=null;else if(n=e.tag,n===13){if(t=IT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return kh=t,null}function $T(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Kk()){case ov:return 1;case AT:return 4;case Ph:case Qk:return 16;case bT:return 536870912;default:return 16}default:return 16}}var Bs=null,uv=null,Kd=null;function VT(){if(Kd)return Kd;var t,e=uv,n=e.length,r,s="value"in Bs?Bs.value:Bs.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return Kd=s.slice(t,1<r?1-r:void 0)}function Qd(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function od(){return!0}function A0(){return!1}function Ln(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?od:A0,this.isPropagationStopped=A0,this}return ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=od)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=od)},persist:function(){},isPersistent:od}),e}var tl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},dv=Ln(tl),gu=ct({},tl,{view:0,detail:0}),l2=Ln(gu),rm,sm,Ol,Mf=ct({},gu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:hv,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ol&&(Ol&&t.type==="mousemove"?(rm=t.screenX-Ol.screenX,sm=t.screenY-Ol.screenY):sm=rm=0,Ol=t),rm)},movementY:function(t){return"movementY"in t?t.movementY:sm}}),b0=Ln(Mf),c2=ct({},Mf,{dataTransfer:0}),u2=Ln(c2),d2=ct({},gu,{relatedTarget:0}),im=Ln(d2),h2=ct({},tl,{animationName:0,elapsedTime:0,pseudoElement:0}),f2=Ln(h2),p2=ct({},tl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),m2=Ln(p2),g2=ct({},tl,{data:0}),P0=Ln(g2),y2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},v2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},x2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=x2[t])?!!e[t]:!1}function hv(){return _2}var w2=ct({},gu,{key:function(t){if(t.key){var e=y2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Qd(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?v2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:hv,charCode:function(t){return t.type==="keypress"?Qd(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Qd(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),I2=Ln(w2),E2=ct({},Mf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),C0=Ln(E2),T2=ct({},gu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:hv}),S2=Ln(T2),A2=ct({},tl,{propertyName:0,elapsedTime:0,pseudoElement:0}),b2=Ln(A2),P2=ct({},Mf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),C2=Ln(P2),R2=[9,13,27,32],fv=es&&"CompositionEvent"in window,cc=null;es&&"documentMode"in document&&(cc=document.documentMode);var k2=es&&"TextEvent"in window&&!cc,MT=es&&(!fv||cc&&8<cc&&11>=cc),R0=" ",k0=!1;function OT(t,e){switch(t){case"keyup":return R2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function LT(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zo=!1;function j2(t,e){switch(t){case"compositionend":return LT(e);case"keypress":return e.which!==32?null:(k0=!0,R0);case"textInput":return t=e.data,t===R0&&k0?null:t;default:return null}}function D2(t,e){if(Zo)return t==="compositionend"||!fv&&OT(t,e)?(t=VT(),Kd=uv=Bs=null,Zo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return MT&&e.locale!=="ko"?null:e.data;default:return null}}var N2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function j0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!N2[t.type]:e==="textarea"}function FT(t,e,n,r){yT(r),e=jh(e,"onChange"),0<e.length&&(n=new dv("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var uc=null,$c=null;function $2(t){JT(t,0)}function Of(t){var e=na(t);if(uT(e))return t}function V2(t,e){if(t==="change")return e}var zT=!1;if(es){var om;if(es){var am="oninput"in document;if(!am){var D0=document.createElement("div");D0.setAttribute("oninput","return;"),am=typeof D0.oninput=="function"}om=am}else om=!1;zT=om&&(!document.documentMode||9<document.documentMode)}function N0(){uc&&(uc.detachEvent("onpropertychange",UT),$c=uc=null)}function UT(t){if(t.propertyName==="value"&&Of($c)){var e=[];FT(e,$c,t,iv(t)),wT($2,e)}}function M2(t,e,n){t==="focusin"?(N0(),uc=e,$c=n,uc.attachEvent("onpropertychange",UT)):t==="focusout"&&N0()}function O2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Of($c)}function L2(t,e){if(t==="click")return Of(e)}function F2(t,e){if(t==="input"||t==="change")return Of(e)}function z2(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var mr=typeof Object.is=="function"?Object.is:z2;function Vc(t,e){if(mr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!og.call(e,s)||!mr(t[s],e[s]))return!1}return!0}function $0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function V0(t,e){var n=$0(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$0(n)}}function BT(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?BT(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function GT(){for(var t=window,e=Sh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Sh(t.document)}return e}function pv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function U2(t){var e=GT(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&BT(n.ownerDocument.documentElement,n)){if(r!==null&&pv(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=V0(n,i);var o=V0(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var B2=es&&"documentMode"in document&&11>=document.documentMode,ea=null,Sg=null,dc=null,Ag=!1;function M0(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ag||ea==null||ea!==Sh(r)||(r=ea,"selectionStart"in r&&pv(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),dc&&Vc(dc,r)||(dc=r,r=jh(Sg,"onSelect"),0<r.length&&(e=new dv("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=ea)))}function ad(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ta={animationend:ad("Animation","AnimationEnd"),animationiteration:ad("Animation","AnimationIteration"),animationstart:ad("Animation","AnimationStart"),transitionend:ad("Transition","TransitionEnd")},lm={},WT={};es&&(WT=document.createElement("div").style,"AnimationEvent"in window||(delete ta.animationend.animation,delete ta.animationiteration.animation,delete ta.animationstart.animation),"TransitionEvent"in window||delete ta.transitionend.transition);function Lf(t){if(lm[t])return lm[t];if(!ta[t])return t;var e=ta[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in WT)return lm[t]=e[n];return t}var HT=Lf("animationend"),qT=Lf("animationiteration"),KT=Lf("animationstart"),QT=Lf("transitionend"),YT=new Map,O0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vi(t,e){YT.set(t,e),Eo(e,[t])}for(var cm=0;cm<O0.length;cm++){var um=O0[cm],G2=um.toLowerCase(),W2=um[0].toUpperCase()+um.slice(1);vi(G2,"on"+W2)}vi(HT,"onAnimationEnd");vi(qT,"onAnimationIteration");vi(KT,"onAnimationStart");vi("dblclick","onDoubleClick");vi("focusin","onFocus");vi("focusout","onBlur");vi(QT,"onTransitionEnd");Ea("onMouseEnter",["mouseout","mouseover"]);Ea("onMouseLeave",["mouseout","mouseover"]);Ea("onPointerEnter",["pointerout","pointerover"]);Ea("onPointerLeave",["pointerout","pointerover"]);Eo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Eo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Eo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Eo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Eo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Eo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Jl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),H2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Jl));function L0(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,Gk(r,e,void 0,t),t.currentTarget=null}function JT(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,d=a.currentTarget;if(a=a.listener,l!==i&&s.isPropagationStopped())break e;L0(s,a,d),i=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,d=a.currentTarget,a=a.listener,l!==i&&s.isPropagationStopped())break e;L0(s,a,d),i=l}}}if(bh)throw t=wg,bh=!1,wg=null,t}function Je(t,e){var n=e[kg];n===void 0&&(n=e[kg]=new Set);var r=t+"__bubble";n.has(r)||(XT(e,t,2,!1),n.add(r))}function dm(t,e,n){var r=0;e&&(r|=4),XT(n,t,r,e)}var ld="_reactListening"+Math.random().toString(36).slice(2);function Mc(t){if(!t[ld]){t[ld]=!0,iT.forEach(function(n){n!=="selectionchange"&&(H2.has(n)||dm(n,!1,t),dm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ld]||(e[ld]=!0,dm("selectionchange",!1,e))}}function XT(t,e,n,r){switch($T(e)){case 1:var s=o2;break;case 4:s=a2;break;default:s=cv}n=s.bind(null,e,n,t),s=void 0,!_g||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function hm(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Wi(a),o===null)return;if(l=o.tag,l===5||l===6){r=i=o;continue e}a=a.parentNode}}r=r.return}wT(function(){var d=i,h=iv(n),f=[];e:{var m=YT.get(t);if(m!==void 0){var w=dv,x=t;switch(t){case"keypress":if(Qd(n)===0)break e;case"keydown":case"keyup":w=I2;break;case"focusin":x="focus",w=im;break;case"focusout":x="blur",w=im;break;case"beforeblur":case"afterblur":w=im;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=b0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=u2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=S2;break;case HT:case qT:case KT:w=f2;break;case QT:w=b2;break;case"scroll":w=l2;break;case"wheel":w=C2;break;case"copy":case"cut":case"paste":w=m2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=C0}var A=(e&4)!==0,T=!A&&t==="scroll",I=A?m!==null?m+"Capture":null:m;A=[];for(var v=d,_;v!==null;){_=v;var j=_.stateNode;if(_.tag===5&&j!==null&&(_=j,I!==null&&(j=kc(v,I),j!=null&&A.push(Oc(v,j,_)))),T)break;v=v.return}0<A.length&&(m=new w(m,x,null,n,h),f.push({event:m,listeners:A}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",w=t==="mouseout"||t==="pointerout",m&&n!==vg&&(x=n.relatedTarget||n.fromElement)&&(Wi(x)||x[ts]))break e;if((w||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,w?(x=n.relatedTarget||n.toElement,w=d,x=x?Wi(x):null,x!==null&&(T=To(x),x!==T||x.tag!==5&&x.tag!==6)&&(x=null)):(w=null,x=d),w!==x)){if(A=b0,j="onMouseLeave",I="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(A=C0,j="onPointerLeave",I="onPointerEnter",v="pointer"),T=w==null?m:na(w),_=x==null?m:na(x),m=new A(j,v+"leave",w,n,h),m.target=T,m.relatedTarget=_,j=null,Wi(h)===d&&(A=new A(I,v+"enter",x,n,h),A.target=_,A.relatedTarget=T,j=A),T=j,w&&x)t:{for(A=w,I=x,v=0,_=A;_;_=No(_))v++;for(_=0,j=I;j;j=No(j))_++;for(;0<v-_;)A=No(A),v--;for(;0<_-v;)I=No(I),_--;for(;v--;){if(A===I||I!==null&&A===I.alternate)break t;A=No(A),I=No(I)}A=null}else A=null;w!==null&&F0(f,m,w,A,!1),x!==null&&T!==null&&F0(f,T,x,A,!0)}}e:{if(m=d?na(d):window,w=m.nodeName&&m.nodeName.toLowerCase(),w==="select"||w==="input"&&m.type==="file")var $=V2;else if(j0(m))if(zT)$=F2;else{$=O2;var N=M2}else(w=m.nodeName)&&w.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&($=L2);if($&&($=$(t,d))){FT(f,$,n,h);break e}N&&N(t,m,d),t==="focusout"&&(N=m._wrapperState)&&N.controlled&&m.type==="number"&&fg(m,"number",m.value)}switch(N=d?na(d):window,t){case"focusin":(j0(N)||N.contentEditable==="true")&&(ea=N,Sg=d,dc=null);break;case"focusout":dc=Sg=ea=null;break;case"mousedown":Ag=!0;break;case"contextmenu":case"mouseup":case"dragend":Ag=!1,M0(f,n,h);break;case"selectionchange":if(B2)break;case"keydown":case"keyup":M0(f,n,h)}var E;if(fv)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Zo?OT(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(MT&&n.locale!=="ko"&&(Zo||y!=="onCompositionStart"?y==="onCompositionEnd"&&Zo&&(E=VT()):(Bs=h,uv="value"in Bs?Bs.value:Bs.textContent,Zo=!0)),N=jh(d,y),0<N.length&&(y=new P0(y,t,null,n,h),f.push({event:y,listeners:N}),E?y.data=E:(E=LT(n),E!==null&&(y.data=E)))),(E=k2?j2(t,n):D2(t,n))&&(d=jh(d,"onBeforeInput"),0<d.length&&(h=new P0("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=E))}JT(f,e)})}function Oc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function jh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=kc(t,n),i!=null&&r.unshift(Oc(t,i,s)),i=kc(t,e),i!=null&&r.push(Oc(t,i,s))),t=t.return}return r}function No(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function F0(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,l=a.alternate,d=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&d!==null&&(a=d,s?(l=kc(n,i),l!=null&&o.unshift(Oc(n,l,a))):s||(l=kc(n,i),l!=null&&o.push(Oc(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var q2=/\r\n?/g,K2=/\u0000|\uFFFD/g;function z0(t){return(typeof t=="string"?t:""+t).replace(q2,`
`).replace(K2,"")}function cd(t,e,n){if(e=z0(e),z0(t)!==e&&n)throw Error(q(425))}function Dh(){}var bg=null,Pg=null;function Cg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Rg=typeof setTimeout=="function"?setTimeout:void 0,Q2=typeof clearTimeout=="function"?clearTimeout:void 0,U0=typeof Promise=="function"?Promise:void 0,Y2=typeof queueMicrotask=="function"?queueMicrotask:typeof U0<"u"?function(t){return U0.resolve(null).then(t).catch(J2)}:Rg;function J2(t){setTimeout(function(){throw t})}function fm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Nc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Nc(e)}function Zs(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function B0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var nl=Math.random().toString(36).slice(2),br="__reactFiber$"+nl,Lc="__reactProps$"+nl,ts="__reactContainer$"+nl,kg="__reactEvents$"+nl,X2="__reactListeners$"+nl,Z2="__reactHandles$"+nl;function Wi(t){var e=t[br];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ts]||n[br]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=B0(t);t!==null;){if(n=t[br])return n;t=B0(t)}return e}t=n,n=t.parentNode}return null}function yu(t){return t=t[br]||t[ts],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function na(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function Ff(t){return t[Lc]||null}var jg=[],ra=-1;function xi(t){return{current:t}}function Ze(t){0>ra||(t.current=jg[ra],jg[ra]=null,ra--)}function qe(t,e){ra++,jg[ra]=t.current,t.current=e}var fi={},en=xi(fi),yn=xi(!1),ro=fi;function Ta(t,e){var n=t.type.contextTypes;if(!n)return fi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function vn(t){return t=t.childContextTypes,t!=null}function Nh(){Ze(yn),Ze(en)}function G0(t,e,n){if(en.current!==fi)throw Error(q(168));qe(en,e),qe(yn,n)}function ZT(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,Mk(t)||"Unknown",s));return ct({},n,r)}function $h(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||fi,ro=en.current,qe(en,t),qe(yn,yn.current),!0}function W0(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=ZT(t,e,ro),r.__reactInternalMemoizedMergedChildContext=t,Ze(yn),Ze(en),qe(en,t)):Ze(yn),qe(yn,n)}var Fr=null,zf=!1,pm=!1;function eS(t){Fr===null?Fr=[t]:Fr.push(t)}function ej(t){zf=!0,eS(t)}function _i(){if(!pm&&Fr!==null){pm=!0;var t=0,e=Me;try{var n=Fr;for(Me=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Fr=null,zf=!1}catch(s){throw Fr!==null&&(Fr=Fr.slice(t+1)),ST(ov,_i),s}finally{Me=e,pm=!1}}return null}var sa=[],ia=0,Vh=null,Mh=0,Gn=[],Wn=0,so=null,Ur=1,Br="";function Vi(t,e){sa[ia++]=Mh,sa[ia++]=Vh,Vh=t,Mh=e}function tS(t,e,n){Gn[Wn++]=Ur,Gn[Wn++]=Br,Gn[Wn++]=so,so=t;var r=Ur;t=Br;var s=32-ur(r)-1;r&=~(1<<s),n+=1;var i=32-ur(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Ur=1<<32-ur(e)+s|n<<s|r,Br=i+t}else Ur=1<<i|n<<s|r,Br=t}function mv(t){t.return!==null&&(Vi(t,1),tS(t,1,0))}function gv(t){for(;t===Vh;)Vh=sa[--ia],sa[ia]=null,Mh=sa[--ia],sa[ia]=null;for(;t===so;)so=Gn[--Wn],Gn[Wn]=null,Br=Gn[--Wn],Gn[Wn]=null,Ur=Gn[--Wn],Gn[Wn]=null}var Nn=null,jn=null,tt=!1,ar=null;function nS(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function H0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Nn=t,jn=Zs(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Nn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=so!==null?{id:Ur,overflow:Br}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Nn=t,jn=null,!0):!1;default:return!1}}function Dg(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ng(t){if(tt){var e=jn;if(e){var n=e;if(!H0(t,e)){if(Dg(t))throw Error(q(418));e=Zs(n.nextSibling);var r=Nn;e&&H0(t,e)?nS(r,n):(t.flags=t.flags&-4097|2,tt=!1,Nn=t)}}else{if(Dg(t))throw Error(q(418));t.flags=t.flags&-4097|2,tt=!1,Nn=t}}}function q0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Nn=t}function ud(t){if(t!==Nn)return!1;if(!tt)return q0(t),tt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Cg(t.type,t.memoizedProps)),e&&(e=jn)){if(Dg(t))throw rS(),Error(q(418));for(;e;)nS(t,e),e=Zs(e.nextSibling)}if(q0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=Zs(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Nn?Zs(t.stateNode.nextSibling):null;return!0}function rS(){for(var t=jn;t;)t=Zs(t.nextSibling)}function Sa(){jn=Nn=null,tt=!1}function yv(t){ar===null?ar=[t]:ar.push(t)}var tj=cs.ReactCurrentBatchConfig;function Ll(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function dd(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function K0(t){var e=t._init;return e(t._payload)}function sS(t){function e(I,v){if(t){var _=I.deletions;_===null?(I.deletions=[v],I.flags|=16):_.push(v)}}function n(I,v){if(!t)return null;for(;v!==null;)e(I,v),v=v.sibling;return null}function r(I,v){for(I=new Map;v!==null;)v.key!==null?I.set(v.key,v):I.set(v.index,v),v=v.sibling;return I}function s(I,v){return I=ri(I,v),I.index=0,I.sibling=null,I}function i(I,v,_){return I.index=_,t?(_=I.alternate,_!==null?(_=_.index,_<v?(I.flags|=2,v):_):(I.flags|=2,v)):(I.flags|=1048576,v)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,v,_,j){return v===null||v.tag!==6?(v=wm(_,I.mode,j),v.return=I,v):(v=s(v,_),v.return=I,v)}function l(I,v,_,j){var $=_.type;return $===Xo?h(I,v,_.props.children,j,_.key):v!==null&&(v.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ns&&K0($)===v.type)?(j=s(v,_.props),j.ref=Ll(I,v,_),j.return=I,j):(j=nh(_.type,_.key,_.props,null,I.mode,j),j.ref=Ll(I,v,_),j.return=I,j)}function d(I,v,_,j){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=Im(_,I.mode,j),v.return=I,v):(v=s(v,_.children||[]),v.return=I,v)}function h(I,v,_,j,$){return v===null||v.tag!==7?(v=Zi(_,I.mode,j,$),v.return=I,v):(v=s(v,_),v.return=I,v)}function f(I,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=wm(""+v,I.mode,_),v.return=I,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ed:return _=nh(v.type,v.key,v.props,null,I.mode,_),_.ref=Ll(I,null,v),_.return=I,_;case Jo:return v=Im(v,I.mode,_),v.return=I,v;case Ns:var j=v._init;return f(I,j(v._payload),_)}if(Ql(v)||Nl(v))return v=Zi(v,I.mode,_,null),v.return=I,v;dd(I,v)}return null}function m(I,v,_,j){var $=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return $!==null?null:a(I,v,""+_,j);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ed:return _.key===$?l(I,v,_,j):null;case Jo:return _.key===$?d(I,v,_,j):null;case Ns:return $=_._init,m(I,v,$(_._payload),j)}if(Ql(_)||Nl(_))return $!==null?null:h(I,v,_,j,null);dd(I,_)}return null}function w(I,v,_,j,$){if(typeof j=="string"&&j!==""||typeof j=="number")return I=I.get(_)||null,a(v,I,""+j,$);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case ed:return I=I.get(j.key===null?_:j.key)||null,l(v,I,j,$);case Jo:return I=I.get(j.key===null?_:j.key)||null,d(v,I,j,$);case Ns:var N=j._init;return w(I,v,_,N(j._payload),$)}if(Ql(j)||Nl(j))return I=I.get(_)||null,h(v,I,j,$,null);dd(v,j)}return null}function x(I,v,_,j){for(var $=null,N=null,E=v,y=v=0,S=null;E!==null&&y<_.length;y++){E.index>y?(S=E,E=null):S=E.sibling;var C=m(I,E,_[y],j);if(C===null){E===null&&(E=S);break}t&&E&&C.alternate===null&&e(I,E),v=i(C,v,y),N===null?$=C:N.sibling=C,N=C,E=S}if(y===_.length)return n(I,E),tt&&Vi(I,y),$;if(E===null){for(;y<_.length;y++)E=f(I,_[y],j),E!==null&&(v=i(E,v,y),N===null?$=E:N.sibling=E,N=E);return tt&&Vi(I,y),$}for(E=r(I,E);y<_.length;y++)S=w(E,I,y,_[y],j),S!==null&&(t&&S.alternate!==null&&E.delete(S.key===null?y:S.key),v=i(S,v,y),N===null?$=S:N.sibling=S,N=S);return t&&E.forEach(function(k){return e(I,k)}),tt&&Vi(I,y),$}function A(I,v,_,j){var $=Nl(_);if(typeof $!="function")throw Error(q(150));if(_=$.call(_),_==null)throw Error(q(151));for(var N=$=null,E=v,y=v=0,S=null,C=_.next();E!==null&&!C.done;y++,C=_.next()){E.index>y?(S=E,E=null):S=E.sibling;var k=m(I,E,C.value,j);if(k===null){E===null&&(E=S);break}t&&E&&k.alternate===null&&e(I,E),v=i(k,v,y),N===null?$=k:N.sibling=k,N=k,E=S}if(C.done)return n(I,E),tt&&Vi(I,y),$;if(E===null){for(;!C.done;y++,C=_.next())C=f(I,C.value,j),C!==null&&(v=i(C,v,y),N===null?$=C:N.sibling=C,N=C);return tt&&Vi(I,y),$}for(E=r(I,E);!C.done;y++,C=_.next())C=w(E,I,y,C.value,j),C!==null&&(t&&C.alternate!==null&&E.delete(C.key===null?y:C.key),v=i(C,v,y),N===null?$=C:N.sibling=C,N=C);return t&&E.forEach(function(R){return e(I,R)}),tt&&Vi(I,y),$}function T(I,v,_,j){if(typeof _=="object"&&_!==null&&_.type===Xo&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ed:e:{for(var $=_.key,N=v;N!==null;){if(N.key===$){if($=_.type,$===Xo){if(N.tag===7){n(I,N.sibling),v=s(N,_.props.children),v.return=I,I=v;break e}}else if(N.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Ns&&K0($)===N.type){n(I,N.sibling),v=s(N,_.props),v.ref=Ll(I,N,_),v.return=I,I=v;break e}n(I,N);break}else e(I,N);N=N.sibling}_.type===Xo?(v=Zi(_.props.children,I.mode,j,_.key),v.return=I,I=v):(j=nh(_.type,_.key,_.props,null,I.mode,j),j.ref=Ll(I,v,_),j.return=I,I=j)}return o(I);case Jo:e:{for(N=_.key;v!==null;){if(v.key===N)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(I,v.sibling),v=s(v,_.children||[]),v.return=I,I=v;break e}else{n(I,v);break}else e(I,v);v=v.sibling}v=Im(_,I.mode,j),v.return=I,I=v}return o(I);case Ns:return N=_._init,T(I,v,N(_._payload),j)}if(Ql(_))return x(I,v,_,j);if(Nl(_))return A(I,v,_,j);dd(I,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(I,v.sibling),v=s(v,_),v.return=I,I=v):(n(I,v),v=wm(_,I.mode,j),v.return=I,I=v),o(I)):n(I,v)}return T}var Aa=sS(!0),iS=sS(!1),Oh=xi(null),Lh=null,oa=null,vv=null;function xv(){vv=oa=Lh=null}function _v(t){var e=Oh.current;Ze(Oh),t._currentValue=e}function $g(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function ma(t,e){Lh=t,vv=oa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(hn=!0),t.firstContext=null)}function Qn(t){var e=t._currentValue;if(vv!==t)if(t={context:t,memoizedValue:e,next:null},oa===null){if(Lh===null)throw Error(q(308));oa=t,Lh.dependencies={lanes:0,firstContext:t}}else oa=oa.next=t;return e}var Hi=null;function wv(t){Hi===null?Hi=[t]:Hi.push(t)}function oS(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,wv(e)):(n.next=s.next,s.next=n),e.interleaved=n,ns(t,r)}function ns(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var $s=!1;function Iv(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function aS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Kr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ei(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ce&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,ns(t,n)}return s=r.interleaved,s===null?(e.next=e,wv(r)):(e.next=s.next,s.next=e),r.interleaved=e,ns(t,n)}function Yd(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,av(t,n)}}function Q0(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Fh(t,e,n,r){var s=t.updateQueue;$s=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,d=l.next;l.next=null,o===null?i=d:o.next=d,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=l))}if(i!==null){var f=s.baseState;o=0,h=d=l=null,a=i;do{var m=a.lane,w=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:w,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var x=t,A=a;switch(m=e,w=n,A.tag){case 1:if(x=A.payload,typeof x=="function"){f=x.call(w,f,m);break e}f=x;break e;case 3:x.flags=x.flags&-65537|128;case 0:if(x=A.payload,m=typeof x=="function"?x.call(w,f,m):x,m==null)break e;f=ct({},f,m);break e;case 2:$s=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else w={eventTime:w,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=w,l=f):h=h.next=w,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(l=f),s.baseState=l,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);oo|=o,t.lanes=o,t.memoizedState=f}}function Y0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var vu={},kr=xi(vu),Fc=xi(vu),zc=xi(vu);function qi(t){if(t===vu)throw Error(q(174));return t}function Ev(t,e){switch(qe(zc,e),qe(Fc,t),qe(kr,vu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:mg(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=mg(e,t)}Ze(kr),qe(kr,e)}function ba(){Ze(kr),Ze(Fc),Ze(zc)}function lS(t){qi(zc.current);var e=qi(kr.current),n=mg(e,t.type);e!==n&&(qe(Fc,t),qe(kr,n))}function Tv(t){Fc.current===t&&(Ze(kr),Ze(Fc))}var st=xi(0);function zh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var mm=[];function Sv(){for(var t=0;t<mm.length;t++)mm[t]._workInProgressVersionPrimary=null;mm.length=0}var Jd=cs.ReactCurrentDispatcher,gm=cs.ReactCurrentBatchConfig,io=0,lt=null,bt=null,$t=null,Uh=!1,hc=!1,Uc=0,nj=0;function Ht(){throw Error(q(321))}function Av(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!mr(t[n],e[n]))return!1;return!0}function bv(t,e,n,r,s,i){if(io=i,lt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Jd.current=t===null||t.memoizedState===null?oj:aj,t=n(r,s),hc){i=0;do{if(hc=!1,Uc=0,25<=i)throw Error(q(301));i+=1,$t=bt=null,e.updateQueue=null,Jd.current=lj,t=n(r,s)}while(hc)}if(Jd.current=Bh,e=bt!==null&&bt.next!==null,io=0,$t=bt=lt=null,Uh=!1,e)throw Error(q(300));return t}function Pv(){var t=Uc!==0;return Uc=0,t}function Ir(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?lt.memoizedState=$t=t:$t=$t.next=t,$t}function Yn(){if(bt===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=bt.next;var e=$t===null?lt.memoizedState:$t.next;if(e!==null)$t=e,bt=t;else{if(t===null)throw Error(q(310));bt=t,t={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},$t===null?lt.memoizedState=$t=t:$t=$t.next=t}return $t}function Bc(t,e){return typeof e=="function"?e(t):e}function ym(t){var e=Yn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=bt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,l=null,d=i;do{var h=d.lane;if((io&h)===h)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(a=l=f,o=r):l=l.next=f,lt.lanes|=h,oo|=h}d=d.next}while(d!==null&&d!==i);l===null?o=r:l.next=a,mr(r,e.memoizedState)||(hn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,lt.lanes|=i,oo|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function vm(t){var e=Yn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);mr(i,e.memoizedState)||(hn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function cS(){}function uS(t,e){var n=lt,r=Yn(),s=e(),i=!mr(r.memoizedState,s);if(i&&(r.memoizedState=s,hn=!0),r=r.queue,Cv(fS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||$t!==null&&$t.memoizedState.tag&1){if(n.flags|=2048,Gc(9,hS.bind(null,n,r,s,e),void 0,null),Ot===null)throw Error(q(349));io&30||dS(n,e,s)}return s}function dS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function hS(t,e,n,r){e.value=n,e.getSnapshot=r,pS(e)&&mS(t)}function fS(t,e,n){return n(function(){pS(e)&&mS(t)})}function pS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!mr(t,n)}catch{return!0}}function mS(t){var e=ns(t,1);e!==null&&dr(e,t,1,-1)}function J0(t){var e=Ir();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Bc,lastRenderedState:t},e.queue=t,t=t.dispatch=ij.bind(null,lt,t),[e.memoizedState,t]}function Gc(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function gS(){return Yn().memoizedState}function Xd(t,e,n,r){var s=Ir();lt.flags|=t,s.memoizedState=Gc(1|e,n,void 0,r===void 0?null:r)}function Uf(t,e,n,r){var s=Yn();r=r===void 0?null:r;var i=void 0;if(bt!==null){var o=bt.memoizedState;if(i=o.destroy,r!==null&&Av(r,o.deps)){s.memoizedState=Gc(e,n,i,r);return}}lt.flags|=t,s.memoizedState=Gc(1|e,n,i,r)}function X0(t,e){return Xd(8390656,8,t,e)}function Cv(t,e){return Uf(2048,8,t,e)}function yS(t,e){return Uf(4,2,t,e)}function vS(t,e){return Uf(4,4,t,e)}function xS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function _S(t,e,n){return n=n!=null?n.concat([t]):null,Uf(4,4,xS.bind(null,e,t),n)}function Rv(){}function wS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Av(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function IS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Av(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function ES(t,e,n){return io&21?(mr(n,e)||(n=PT(),lt.lanes|=n,oo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,hn=!0),t.memoizedState=n)}function rj(t,e){var n=Me;Me=n!==0&&4>n?n:4,t(!0);var r=gm.transition;gm.transition={};try{t(!1),e()}finally{Me=n,gm.transition=r}}function TS(){return Yn().memoizedState}function sj(t,e,n){var r=ni(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},SS(t))AS(e,n);else if(n=oS(t,e,n,r),n!==null){var s=sn();dr(n,t,r,s),bS(n,e,r)}}function ij(t,e,n){var r=ni(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(SS(t))AS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,mr(a,o)){var l=e.interleaved;l===null?(s.next=s,wv(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}n=oS(t,e,s,r),n!==null&&(s=sn(),dr(n,t,r,s),bS(n,e,r))}}function SS(t){var e=t.alternate;return t===lt||e!==null&&e===lt}function AS(t,e){hc=Uh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function bS(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,av(t,n)}}var Bh={readContext:Qn,useCallback:Ht,useContext:Ht,useEffect:Ht,useImperativeHandle:Ht,useInsertionEffect:Ht,useLayoutEffect:Ht,useMemo:Ht,useReducer:Ht,useRef:Ht,useState:Ht,useDebugValue:Ht,useDeferredValue:Ht,useTransition:Ht,useMutableSource:Ht,useSyncExternalStore:Ht,useId:Ht,unstable_isNewReconciler:!1},oj={readContext:Qn,useCallback:function(t,e){return Ir().memoizedState=[t,e===void 0?null:e],t},useContext:Qn,useEffect:X0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Xd(4194308,4,xS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Xd(4194308,4,t,e)},useInsertionEffect:function(t,e){return Xd(4,2,t,e)},useMemo:function(t,e){var n=Ir();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Ir();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=sj.bind(null,lt,t),[r.memoizedState,t]},useRef:function(t){var e=Ir();return t={current:t},e.memoizedState=t},useState:J0,useDebugValue:Rv,useDeferredValue:function(t){return Ir().memoizedState=t},useTransition:function(){var t=J0(!1),e=t[0];return t=rj.bind(null,t[1]),Ir().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=lt,s=Ir();if(tt){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),Ot===null)throw Error(q(349));io&30||dS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,X0(fS.bind(null,r,i,t),[t]),r.flags|=2048,Gc(9,hS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Ir(),e=Ot.identifierPrefix;if(tt){var n=Br,r=Ur;n=(r&~(1<<32-ur(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Uc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=nj++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},aj={readContext:Qn,useCallback:wS,useContext:Qn,useEffect:Cv,useImperativeHandle:_S,useInsertionEffect:yS,useLayoutEffect:vS,useMemo:IS,useReducer:ym,useRef:gS,useState:function(){return ym(Bc)},useDebugValue:Rv,useDeferredValue:function(t){var e=Yn();return ES(e,bt.memoizedState,t)},useTransition:function(){var t=ym(Bc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:cS,useSyncExternalStore:uS,useId:TS,unstable_isNewReconciler:!1},lj={readContext:Qn,useCallback:wS,useContext:Qn,useEffect:Cv,useImperativeHandle:_S,useInsertionEffect:yS,useLayoutEffect:vS,useMemo:IS,useReducer:vm,useRef:gS,useState:function(){return vm(Bc)},useDebugValue:Rv,useDeferredValue:function(t){var e=Yn();return bt===null?e.memoizedState=t:ES(e,bt.memoizedState,t)},useTransition:function(){var t=vm(Bc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:cS,useSyncExternalStore:uS,useId:TS,unstable_isNewReconciler:!1};function sr(t,e){if(t&&t.defaultProps){e=ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Vg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Bf={isMounted:function(t){return(t=t._reactInternals)?To(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=sn(),s=ni(t),i=Kr(r,s);i.payload=e,n!=null&&(i.callback=n),e=ei(t,i,s),e!==null&&(dr(e,t,s,r),Yd(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=sn(),s=ni(t),i=Kr(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=ei(t,i,s),e!==null&&(dr(e,t,s,r),Yd(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=sn(),r=ni(t),s=Kr(n,r);s.tag=2,e!=null&&(s.callback=e),e=ei(t,s,r),e!==null&&(dr(e,t,r,n),Yd(e,t,r))}};function Z0(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Vc(n,r)||!Vc(s,i):!0}function PS(t,e,n){var r=!1,s=fi,i=e.contextType;return typeof i=="object"&&i!==null?i=Qn(i):(s=vn(e)?ro:en.current,r=e.contextTypes,i=(r=r!=null)?Ta(t,s):fi),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Bf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function ew(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Bf.enqueueReplaceState(e,e.state,null)}function Mg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Iv(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Qn(i):(i=vn(e)?ro:en.current,s.context=Ta(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Vg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Bf.enqueueReplaceState(s,s.state,null),Fh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Pa(t,e){try{var n="",r=e;do n+=Vk(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function xm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Og(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cj=typeof WeakMap=="function"?WeakMap:Map;function CS(t,e,n){n=Kr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Wh||(Wh=!0,Kg=r),Og(t,e)},n}function RS(t,e,n){n=Kr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){Og(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Og(t,e),typeof r!="function"&&(ti===null?ti=new Set([this]):ti.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function tw(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new cj;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=Ej.bind(null,t,e,n),e.then(t,t))}function nw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function rw(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Kr(-1,1),e.tag=2,ei(n,e,1))),n.lanes|=1),t)}var uj=cs.ReactCurrentOwner,hn=!1;function nn(t,e,n,r){e.child=t===null?iS(e,null,n,r):Aa(e,t.child,n,r)}function sw(t,e,n,r,s){n=n.render;var i=e.ref;return ma(e,s),r=bv(t,e,n,r,i,s),n=Pv(),t!==null&&!hn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,rs(t,e,s)):(tt&&n&&mv(e),e.flags|=1,nn(t,e,r,s),e.child)}function iw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Ov(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,kS(t,e,i,r,s)):(t=nh(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Vc,n(o,r)&&t.ref===e.ref)return rs(t,e,s)}return e.flags|=1,t=ri(i,r),t.ref=e.ref,t.return=e,e.child=t}function kS(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Vc(i,r)&&t.ref===e.ref)if(hn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(hn=!0);else return e.lanes=t.lanes,rs(t,e,s)}return Lg(t,e,n,r,s)}function jS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},qe(la,Pn),Pn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,qe(la,Pn),Pn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,qe(la,Pn),Pn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,qe(la,Pn),Pn|=r;return nn(t,e,s,n),e.child}function DS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Lg(t,e,n,r,s){var i=vn(n)?ro:en.current;return i=Ta(e,i),ma(e,s),n=bv(t,e,n,r,i,s),r=Pv(),t!==null&&!hn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,rs(t,e,s)):(tt&&r&&mv(e),e.flags|=1,nn(t,e,n,s),e.child)}function ow(t,e,n,r,s){if(vn(n)){var i=!0;$h(e)}else i=!1;if(ma(e,s),e.stateNode===null)Zd(t,e),PS(e,n,r),Mg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Qn(d):(d=vn(n)?ro:en.current,d=Ta(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==d)&&ew(e,o,r,d),$s=!1;var m=e.memoizedState;o.state=m,Fh(e,r,o,s),l=e.memoizedState,a!==r||m!==l||yn.current||$s?(typeof h=="function"&&(Vg(e,n,h,r),l=e.memoizedState),(a=$s||Z0(e,n,a,r,m,l,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),o.props=r,o.state=l,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,aS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:sr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Qn(l):(l=vn(n)?ro:en.current,l=Ta(e,l));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==l)&&ew(e,o,r,l),$s=!1,m=e.memoizedState,o.state=m,Fh(e,r,o,s);var x=e.memoizedState;a!==f||m!==x||yn.current||$s?(typeof w=="function"&&(Vg(e,n,w,r),x=e.memoizedState),(d=$s||Z0(e,n,d,r,m,x,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,x,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,x,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=x),o.props=r,o.state=x,o.context=l,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Fg(t,e,n,r,i,s)}function Fg(t,e,n,r,s,i){DS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&W0(e,n,!1),rs(t,e,i);r=e.stateNode,uj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Aa(e,t.child,null,i),e.child=Aa(e,null,a,i)):nn(t,e,a,i),e.memoizedState=r.state,s&&W0(e,n,!0),e.child}function NS(t){var e=t.stateNode;e.pendingContext?G0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&G0(t,e.context,!1),Ev(t,e.containerInfo)}function aw(t,e,n,r,s){return Sa(),yv(s),e.flags|=256,nn(t,e,n,r),e.child}var zg={dehydrated:null,treeContext:null,retryLane:0};function Ug(t){return{baseLanes:t,cachePool:null,transitions:null}}function $S(t,e,n){var r=e.pendingProps,s=st.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),qe(st,s&1),t===null)return Ng(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Hf(o,r,0,null),t=Zi(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Ug(n),e.memoizedState=zg,t):kv(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return dj(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=ri(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=ri(a,i):(i=Zi(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Ug(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=zg,r}return i=t.child,t=i.sibling,r=ri(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function kv(t,e){return e=Hf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function hd(t,e,n,r){return r!==null&&yv(r),Aa(e,t.child,null,n),t=kv(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function dj(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=xm(Error(q(422))),hd(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Hf({mode:"visible",children:r.children},s,0,null),i=Zi(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Aa(e,t.child,null,o),e.child.memoizedState=Ug(o),e.memoizedState=zg,i);if(!(e.mode&1))return hd(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(q(419)),r=xm(i,r,void 0),hd(t,e,o,r)}if(a=(o&t.childLanes)!==0,hn||a){if(r=Ot,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,ns(t,s),dr(r,t,s,-1))}return Mv(),r=xm(Error(q(421))),hd(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Tj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,jn=Zs(s.nextSibling),Nn=e,tt=!0,ar=null,t!==null&&(Gn[Wn++]=Ur,Gn[Wn++]=Br,Gn[Wn++]=so,Ur=t.id,Br=t.overflow,so=e),e=kv(e,r.children),e.flags|=4096,e)}function lw(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),$g(t.return,e,n)}function _m(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function VS(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(nn(t,e,r.children,n),r=st.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&lw(t,n,e);else if(t.tag===19)lw(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(qe(st,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&zh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),_m(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&zh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}_m(e,!0,n,null,i);break;case"together":_m(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Zd(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function rs(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),oo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=ri(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ri(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function hj(t,e,n){switch(e.tag){case 3:NS(e),Sa();break;case 5:lS(e);break;case 1:vn(e.type)&&$h(e);break;case 4:Ev(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;qe(Oh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(qe(st,st.current&1),e.flags|=128,null):n&e.child.childLanes?$S(t,e,n):(qe(st,st.current&1),t=rs(t,e,n),t!==null?t.sibling:null);qe(st,st.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return VS(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),qe(st,st.current),r)break;return null;case 22:case 23:return e.lanes=0,jS(t,e,n)}return rs(t,e,n)}var MS,Bg,OS,LS;MS=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bg=function(){};OS=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,qi(kr.current);var i=null;switch(n){case"input":s=dg(t,s),r=dg(t,r),i=[];break;case"select":s=ct({},s,{value:void 0}),r=ct({},r,{value:void 0}),i=[];break;case"textarea":s=pg(t,s),r=pg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Dh)}gg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Cc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var l=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&l!==a&&(l!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(i||(i=[]),i.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Cc.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&Je("scroll",t),i||a===l||(i=[])):(i=i||[]).push(d,l))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};LS=function(t,e,n,r){n!==r&&(e.flags|=4)};function Fl(t,e){if(!tt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function fj(t,e,n){var r=e.pendingProps;switch(gv(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qt(e),null;case 1:return vn(e.type)&&Nh(),qt(e),null;case 3:return r=e.stateNode,ba(),Ze(yn),Ze(en),Sv(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(ud(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ar!==null&&(Jg(ar),ar=null))),Bg(t,e),qt(e),null;case 5:Tv(e);var s=qi(zc.current);if(n=e.type,t!==null&&e.stateNode!=null)OS(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return qt(e),null}if(t=qi(kr.current),ud(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[br]=e,r[Lc]=i,t=(e.mode&1)!==0,n){case"dialog":Je("cancel",r),Je("close",r);break;case"iframe":case"object":case"embed":Je("load",r);break;case"video":case"audio":for(s=0;s<Jl.length;s++)Je(Jl[s],r);break;case"source":Je("error",r);break;case"img":case"image":case"link":Je("error",r),Je("load",r);break;case"details":Je("toggle",r);break;case"input":y0(r,i),Je("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Je("invalid",r);break;case"textarea":x0(r,i),Je("invalid",r)}gg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&cd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&cd(r.textContent,a,t),s=["children",""+a]):Cc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Je("scroll",r)}switch(n){case"input":td(r),v0(r,i,!0);break;case"textarea":td(r),_0(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Dh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=fT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[br]=e,t[Lc]=r,MS(t,e,!1,!1),e.stateNode=t;e:{switch(o=yg(n,r),n){case"dialog":Je("cancel",t),Je("close",t),s=r;break;case"iframe":case"object":case"embed":Je("load",t),s=r;break;case"video":case"audio":for(s=0;s<Jl.length;s++)Je(Jl[s],t);s=r;break;case"source":Je("error",t),s=r;break;case"img":case"image":case"link":Je("error",t),Je("load",t),s=r;break;case"details":Je("toggle",t),s=r;break;case"input":y0(t,r),s=dg(t,r),Je("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=ct({},r,{value:void 0}),Je("invalid",t);break;case"textarea":x0(t,r),s=pg(t,r),Je("invalid",t);break;default:s=r}gg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?gT(t,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&pT(t,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Rc(t,l):typeof l=="number"&&Rc(t,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Cc.hasOwnProperty(i)?l!=null&&i==="onScroll"&&Je("scroll",t):l!=null&&tv(t,i,l,o))}switch(n){case"input":td(t),v0(t,r,!1);break;case"textarea":td(t),_0(t);break;case"option":r.value!=null&&t.setAttribute("value",""+hi(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?da(t,!!r.multiple,i,!1):r.defaultValue!=null&&da(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Dh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return qt(e),null;case 6:if(t&&e.stateNode!=null)LS(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=qi(zc.current),qi(kr.current),ud(e)){if(r=e.stateNode,n=e.memoizedProps,r[br]=e,(i=r.nodeValue!==n)&&(t=Nn,t!==null))switch(t.tag){case 3:cd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&cd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[br]=e,e.stateNode=r}return qt(e),null;case 13:if(Ze(st),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(tt&&jn!==null&&e.mode&1&&!(e.flags&128))rS(),Sa(),e.flags|=98560,i=!1;else if(i=ud(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[br]=e}else Sa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;qt(e),i=!1}else ar!==null&&(Jg(ar),ar=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||st.current&1?Ct===0&&(Ct=3):Mv())),e.updateQueue!==null&&(e.flags|=4),qt(e),null);case 4:return ba(),Bg(t,e),t===null&&Mc(e.stateNode.containerInfo),qt(e),null;case 10:return _v(e.type._context),qt(e),null;case 17:return vn(e.type)&&Nh(),qt(e),null;case 19:if(Ze(st),i=e.memoizedState,i===null)return qt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Fl(i,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=zh(t),o!==null){for(e.flags|=128,Fl(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return qe(st,st.current&1|2),e.child}t=t.sibling}i.tail!==null&&pt()>Ca&&(e.flags|=128,r=!0,Fl(i,!1),e.lanes=4194304)}else{if(!r)if(t=zh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Fl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!tt)return qt(e),null}else 2*pt()-i.renderingStartTime>Ca&&n!==1073741824&&(e.flags|=128,r=!0,Fl(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=pt(),e.sibling=null,n=st.current,qe(st,r?n&1|2:n&1),e):(qt(e),null);case 22:case 23:return Vv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Pn&1073741824&&(qt(e),e.subtreeFlags&6&&(e.flags|=8192)):qt(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function pj(t,e){switch(gv(e),e.tag){case 1:return vn(e.type)&&Nh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ba(),Ze(yn),Ze(en),Sv(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Tv(e),null;case 13:if(Ze(st),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));Sa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ze(st),null;case 4:return ba(),null;case 10:return _v(e.type._context),null;case 22:case 23:return Vv(),null;case 24:return null;default:return null}}var fd=!1,Jt=!1,mj=typeof WeakSet=="function"?WeakSet:Set,te=null;function aa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){dt(t,e,r)}else n.current=null}function Gg(t,e,n){try{n()}catch(r){dt(t,e,r)}}var cw=!1;function gj(t,e){if(bg=Rh,t=GT(),pv(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var w;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(w=f.firstChild)!==null;)m=f,f=w;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(l=o),(w=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=w}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Pg={focusedElem:t,selectionRange:n},Rh=!1,te=e;te!==null;)if(e=te,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,te=t;else for(;te!==null;){e=te;try{var x=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(x!==null){var A=x.memoizedProps,T=x.memoizedState,I=e.stateNode,v=I.getSnapshotBeforeUpdate(e.elementType===e.type?A:sr(e.type,A),T);I.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(j){dt(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,te=t;break}te=e.return}return x=cw,cw=!1,x}function fc(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Gg(e,n,i)}s=s.next}while(s!==r)}}function Gf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Wg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function FS(t){var e=t.alternate;e!==null&&(t.alternate=null,FS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[br],delete e[Lc],delete e[kg],delete e[X2],delete e[Z2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function zS(t){return t.tag===5||t.tag===3||t.tag===4}function uw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||zS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Hg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Dh));else if(r!==4&&(t=t.child,t!==null))for(Hg(t,e,n),t=t.sibling;t!==null;)Hg(t,e,n),t=t.sibling}function qg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(qg(t,e,n),t=t.sibling;t!==null;)qg(t,e,n),t=t.sibling}var Ft=null,ir=!1;function bs(t,e,n){for(n=n.child;n!==null;)US(t,e,n),n=n.sibling}function US(t,e,n){if(Rr&&typeof Rr.onCommitFiberUnmount=="function")try{Rr.onCommitFiberUnmount(Vf,n)}catch{}switch(n.tag){case 5:Jt||aa(n,e);case 6:var r=Ft,s=ir;Ft=null,bs(t,e,n),Ft=r,ir=s,Ft!==null&&(ir?(t=Ft,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ft.removeChild(n.stateNode));break;case 18:Ft!==null&&(ir?(t=Ft,n=n.stateNode,t.nodeType===8?fm(t.parentNode,n):t.nodeType===1&&fm(t,n),Nc(t)):fm(Ft,n.stateNode));break;case 4:r=Ft,s=ir,Ft=n.stateNode.containerInfo,ir=!0,bs(t,e,n),Ft=r,ir=s;break;case 0:case 11:case 14:case 15:if(!Jt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Gg(n,e,o),s=s.next}while(s!==r)}bs(t,e,n);break;case 1:if(!Jt&&(aa(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){dt(n,e,a)}bs(t,e,n);break;case 21:bs(t,e,n);break;case 22:n.mode&1?(Jt=(r=Jt)||n.memoizedState!==null,bs(t,e,n),Jt=r):bs(t,e,n);break;default:bs(t,e,n)}}function dw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new mj),e.forEach(function(r){var s=Sj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function er(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ft=a.stateNode,ir=!1;break e;case 3:Ft=a.stateNode.containerInfo,ir=!0;break e;case 4:Ft=a.stateNode.containerInfo,ir=!0;break e}a=a.return}if(Ft===null)throw Error(q(160));US(i,o,s),Ft=null,ir=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(d){dt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)BS(e,t),e=e.sibling}function BS(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(er(e,t),wr(t),r&4){try{fc(3,t,t.return),Gf(3,t)}catch(A){dt(t,t.return,A)}try{fc(5,t,t.return)}catch(A){dt(t,t.return,A)}}break;case 1:er(e,t),wr(t),r&512&&n!==null&&aa(n,n.return);break;case 5:if(er(e,t),wr(t),r&512&&n!==null&&aa(n,n.return),t.flags&32){var s=t.stateNode;try{Rc(s,"")}catch(A){dt(t,t.return,A)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&dT(s,i),yg(a,o);var d=yg(a,i);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?gT(s,f):h==="dangerouslySetInnerHTML"?pT(s,f):h==="children"?Rc(s,f):tv(s,h,f,d)}switch(a){case"input":hg(s,i);break;case"textarea":hT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?da(s,!!i.multiple,w,!1):m!==!!i.multiple&&(i.defaultValue!=null?da(s,!!i.multiple,i.defaultValue,!0):da(s,!!i.multiple,i.multiple?[]:"",!1))}s[Lc]=i}catch(A){dt(t,t.return,A)}}break;case 6:if(er(e,t),wr(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(A){dt(t,t.return,A)}}break;case 3:if(er(e,t),wr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Nc(e.containerInfo)}catch(A){dt(t,t.return,A)}break;case 4:er(e,t),wr(t);break;case 13:er(e,t),wr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Nv=pt())),r&4&&dw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Jt=(d=Jt)||h,er(e,t),Jt=d):er(e,t),wr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(te=t,h=t.child;h!==null;){for(f=te=h;te!==null;){switch(m=te,w=m.child,m.tag){case 0:case 11:case 14:case 15:fc(4,m,m.return);break;case 1:aa(m,m.return);var x=m.stateNode;if(typeof x.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,x.props=e.memoizedProps,x.state=e.memoizedState,x.componentWillUnmount()}catch(A){dt(r,n,A)}}break;case 5:aa(m,m.return);break;case 22:if(m.memoizedState!==null){fw(f);continue}}w!==null?(w.return=m,te=w):fw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=mT("display",o))}catch(A){dt(t,t.return,A)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(A){dt(t,t.return,A)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:er(e,t),wr(t),r&4&&dw(t);break;case 21:break;default:er(e,t),wr(t)}}function wr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(zS(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Rc(s,""),r.flags&=-33);var i=uw(t);qg(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=uw(t);Hg(t,a,o);break;default:throw Error(q(161))}}catch(l){dt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function yj(t,e,n){te=t,GS(t)}function GS(t,e,n){for(var r=(t.mode&1)!==0;te!==null;){var s=te,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||fd;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||Jt;a=fd;var d=Jt;if(fd=o,(Jt=l)&&!d)for(te=s;te!==null;)o=te,l=o.child,o.tag===22&&o.memoizedState!==null?pw(s):l!==null?(l.return=o,te=l):pw(s);for(;i!==null;)te=i,GS(i),i=i.sibling;te=s,fd=a,Jt=d}hw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,te=i):hw(t)}}function hw(t){for(;te!==null;){var e=te;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Jt||Gf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Jt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:sr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Y0(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Y0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Nc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}Jt||e.flags&512&&Wg(e)}catch(m){dt(e,e.return,m)}}if(e===t){te=null;break}if(n=e.sibling,n!==null){n.return=e.return,te=n;break}te=e.return}}function fw(t){for(;te!==null;){var e=te;if(e===t){te=null;break}var n=e.sibling;if(n!==null){n.return=e.return,te=n;break}te=e.return}}function pw(t){for(;te!==null;){var e=te;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Gf(4,e)}catch(l){dt(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(l){dt(e,s,l)}}var i=e.return;try{Wg(e)}catch(l){dt(e,i,l)}break;case 5:var o=e.return;try{Wg(e)}catch(l){dt(e,o,l)}}}catch(l){dt(e,e.return,l)}if(e===t){te=null;break}var a=e.sibling;if(a!==null){a.return=e.return,te=a;break}te=e.return}}var vj=Math.ceil,Gh=cs.ReactCurrentDispatcher,jv=cs.ReactCurrentOwner,Kn=cs.ReactCurrentBatchConfig,Ce=0,Ot=null,Tt=null,Bt=0,Pn=0,la=xi(0),Ct=0,Wc=null,oo=0,Wf=0,Dv=0,pc=null,dn=null,Nv=0,Ca=1/0,Or=null,Wh=!1,Kg=null,ti=null,pd=!1,Gs=null,Hh=0,mc=0,Qg=null,eh=-1,th=0;function sn(){return Ce&6?pt():eh!==-1?eh:eh=pt()}function ni(t){return t.mode&1?Ce&2&&Bt!==0?Bt&-Bt:tj.transition!==null?(th===0&&(th=PT()),th):(t=Me,t!==0||(t=window.event,t=t===void 0?16:$T(t.type)),t):1}function dr(t,e,n,r){if(50<mc)throw mc=0,Qg=null,Error(q(185));mu(t,n,r),(!(Ce&2)||t!==Ot)&&(t===Ot&&(!(Ce&2)&&(Wf|=n),Ct===4&&Os(t,Bt)),xn(t,r),n===1&&Ce===0&&!(e.mode&1)&&(Ca=pt()+500,zf&&_i()))}function xn(t,e){var n=t.callbackNode;t2(t,e);var r=Ch(t,t===Ot?Bt:0);if(r===0)n!==null&&E0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&E0(n),e===1)t.tag===0?ej(mw.bind(null,t)):eS(mw.bind(null,t)),Y2(function(){!(Ce&6)&&_i()}),n=null;else{switch(CT(r)){case 1:n=ov;break;case 4:n=AT;break;case 16:n=Ph;break;case 536870912:n=bT;break;default:n=Ph}n=XS(n,WS.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function WS(t,e){if(eh=-1,th=0,Ce&6)throw Error(q(327));var n=t.callbackNode;if(ga()&&t.callbackNode!==n)return null;var r=Ch(t,t===Ot?Bt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=qh(t,r);else{e=r;var s=Ce;Ce|=2;var i=qS();(Ot!==t||Bt!==e)&&(Or=null,Ca=pt()+500,Xi(t,e));do try{wj();break}catch(a){HS(t,a)}while(!0);xv(),Gh.current=i,Ce=s,Tt!==null?e=0:(Ot=null,Bt=0,e=Ct)}if(e!==0){if(e===2&&(s=Ig(t),s!==0&&(r=s,e=Yg(t,s))),e===1)throw n=Wc,Xi(t,0),Os(t,r),xn(t,pt()),n;if(e===6)Os(t,r);else{if(s=t.current.alternate,!(r&30)&&!xj(s)&&(e=qh(t,r),e===2&&(i=Ig(t),i!==0&&(r=i,e=Yg(t,i))),e===1))throw n=Wc,Xi(t,0),Os(t,r),xn(t,pt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Mi(t,dn,Or);break;case 3:if(Os(t,r),(r&130023424)===r&&(e=Nv+500-pt(),10<e)){if(Ch(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){sn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Rg(Mi.bind(null,t,dn,Or),e);break}Mi(t,dn,Or);break;case 4:if(Os(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-ur(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=pt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*vj(r/1960))-r,10<r){t.timeoutHandle=Rg(Mi.bind(null,t,dn,Or),r);break}Mi(t,dn,Or);break;case 5:Mi(t,dn,Or);break;default:throw Error(q(329))}}}return xn(t,pt()),t.callbackNode===n?WS.bind(null,t):null}function Yg(t,e){var n=pc;return t.current.memoizedState.isDehydrated&&(Xi(t,e).flags|=256),t=qh(t,e),t!==2&&(e=dn,dn=n,e!==null&&Jg(e)),t}function Jg(t){dn===null?dn=t:dn.push.apply(dn,t)}function xj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!mr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Os(t,e){for(e&=~Dv,e&=~Wf,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ur(e),r=1<<n;t[n]=-1,e&=~r}}function mw(t){if(Ce&6)throw Error(q(327));ga();var e=Ch(t,0);if(!(e&1))return xn(t,pt()),null;var n=qh(t,e);if(t.tag!==0&&n===2){var r=Ig(t);r!==0&&(e=r,n=Yg(t,r))}if(n===1)throw n=Wc,Xi(t,0),Os(t,e),xn(t,pt()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Mi(t,dn,Or),xn(t,pt()),null}function $v(t,e){var n=Ce;Ce|=1;try{return t(e)}finally{Ce=n,Ce===0&&(Ca=pt()+500,zf&&_i())}}function ao(t){Gs!==null&&Gs.tag===0&&!(Ce&6)&&ga();var e=Ce;Ce|=1;var n=Kn.transition,r=Me;try{if(Kn.transition=null,Me=1,t)return t()}finally{Me=r,Kn.transition=n,Ce=e,!(Ce&6)&&_i()}}function Vv(){Pn=la.current,Ze(la)}function Xi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Q2(n)),Tt!==null)for(n=Tt.return;n!==null;){var r=n;switch(gv(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Nh();break;case 3:ba(),Ze(yn),Ze(en),Sv();break;case 5:Tv(r);break;case 4:ba();break;case 13:Ze(st);break;case 19:Ze(st);break;case 10:_v(r.type._context);break;case 22:case 23:Vv()}n=n.return}if(Ot=t,Tt=t=ri(t.current,null),Bt=Pn=e,Ct=0,Wc=null,Dv=Wf=oo=0,dn=pc=null,Hi!==null){for(e=0;e<Hi.length;e++)if(n=Hi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Hi=null}return t}function HS(t,e){do{var n=Tt;try{if(xv(),Jd.current=Bh,Uh){for(var r=lt.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Uh=!1}if(io=0,$t=bt=lt=null,hc=!1,Uc=0,jv.current=null,n===null||n.return===null){Ct=1,Wc=e,Tt=null;break}e:{var i=t,o=n.return,a=n,l=e;if(e=Bt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=nw(o);if(w!==null){w.flags&=-257,rw(w,o,a,i,e),w.mode&1&&tw(i,d,e),e=w,l=d;var x=e.updateQueue;if(x===null){var A=new Set;A.add(l),e.updateQueue=A}else x.add(l);break e}else{if(!(e&1)){tw(i,d,e),Mv();break e}l=Error(q(426))}}else if(tt&&a.mode&1){var T=nw(o);if(T!==null){!(T.flags&65536)&&(T.flags|=256),rw(T,o,a,i,e),yv(Pa(l,a));break e}}i=l=Pa(l,a),Ct!==4&&(Ct=2),pc===null?pc=[i]:pc.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=CS(i,l,e);Q0(i,I);break e;case 1:a=l;var v=i.type,_=i.stateNode;if(!(i.flags&128)&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ti===null||!ti.has(_)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=RS(i,a,e);Q0(i,j);break e}}i=i.return}while(i!==null)}QS(n)}catch($){e=$,Tt===n&&n!==null&&(Tt=n=n.return);continue}break}while(!0)}function qS(){var t=Gh.current;return Gh.current=Bh,t===null?Bh:t}function Mv(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),Ot===null||!(oo&268435455)&&!(Wf&268435455)||Os(Ot,Bt)}function qh(t,e){var n=Ce;Ce|=2;var r=qS();(Ot!==t||Bt!==e)&&(Or=null,Xi(t,e));do try{_j();break}catch(s){HS(t,s)}while(!0);if(xv(),Ce=n,Gh.current=r,Tt!==null)throw Error(q(261));return Ot=null,Bt=0,Ct}function _j(){for(;Tt!==null;)KS(Tt)}function wj(){for(;Tt!==null&&!Hk();)KS(Tt)}function KS(t){var e=JS(t.alternate,t,Pn);t.memoizedProps=t.pendingProps,e===null?QS(t):Tt=e,jv.current=null}function QS(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=pj(n,e),n!==null){n.flags&=32767,Tt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,Tt=null;return}}else if(n=fj(n,e,Pn),n!==null){Tt=n;return}if(e=e.sibling,e!==null){Tt=e;return}Tt=e=t}while(e!==null);Ct===0&&(Ct=5)}function Mi(t,e,n){var r=Me,s=Kn.transition;try{Kn.transition=null,Me=1,Ij(t,e,n,r)}finally{Kn.transition=s,Me=r}return null}function Ij(t,e,n,r){do ga();while(Gs!==null);if(Ce&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(n2(t,i),t===Ot&&(Tt=Ot=null,Bt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||pd||(pd=!0,XS(Ph,function(){return ga(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Kn.transition,Kn.transition=null;var o=Me;Me=1;var a=Ce;Ce|=4,jv.current=null,gj(t,n),BS(n,t),U2(Pg),Rh=!!bg,Pg=bg=null,t.current=n,yj(n),qk(),Ce=a,Me=o,Kn.transition=i}else t.current=n;if(pd&&(pd=!1,Gs=t,Hh=s),i=t.pendingLanes,i===0&&(ti=null),Yk(n.stateNode),xn(t,pt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Wh)throw Wh=!1,t=Kg,Kg=null,t;return Hh&1&&t.tag!==0&&ga(),i=t.pendingLanes,i&1?t===Qg?mc++:(mc=0,Qg=t):mc=0,_i(),null}function ga(){if(Gs!==null){var t=CT(Hh),e=Kn.transition,n=Me;try{if(Kn.transition=null,Me=16>t?16:t,Gs===null)var r=!1;else{if(t=Gs,Gs=null,Hh=0,Ce&6)throw Error(q(331));var s=Ce;for(Ce|=4,te=t.current;te!==null;){var i=te,o=i.child;if(te.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var d=a[l];for(te=d;te!==null;){var h=te;switch(h.tag){case 0:case 11:case 15:fc(8,h,i)}var f=h.child;if(f!==null)f.return=h,te=f;else for(;te!==null;){h=te;var m=h.sibling,w=h.return;if(FS(h),h===d){te=null;break}if(m!==null){m.return=w,te=m;break}te=w}}}var x=i.alternate;if(x!==null){var A=x.child;if(A!==null){x.child=null;do{var T=A.sibling;A.sibling=null,A=T}while(A!==null)}}te=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,te=o;else e:for(;te!==null;){if(i=te,i.flags&2048)switch(i.tag){case 0:case 11:case 15:fc(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,te=I;break e}te=i.return}}var v=t.current;for(te=v;te!==null;){o=te;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,te=_;else e:for(o=v;te!==null;){if(a=te,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Gf(9,a)}}catch($){dt(a,a.return,$)}if(a===o){te=null;break e}var j=a.sibling;if(j!==null){j.return=a.return,te=j;break e}te=a.return}}if(Ce=s,_i(),Rr&&typeof Rr.onPostCommitFiberRoot=="function")try{Rr.onPostCommitFiberRoot(Vf,t)}catch{}r=!0}return r}finally{Me=n,Kn.transition=e}}return!1}function gw(t,e,n){e=Pa(n,e),e=CS(t,e,1),t=ei(t,e,1),e=sn(),t!==null&&(mu(t,1,e),xn(t,e))}function dt(t,e,n){if(t.tag===3)gw(t,t,n);else for(;e!==null;){if(e.tag===3){gw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ti===null||!ti.has(r))){t=Pa(n,t),t=RS(e,t,1),e=ei(e,t,1),t=sn(),e!==null&&(mu(e,1,t),xn(e,t));break}}e=e.return}}function Ej(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=sn(),t.pingedLanes|=t.suspendedLanes&n,Ot===t&&(Bt&n)===n&&(Ct===4||Ct===3&&(Bt&130023424)===Bt&&500>pt()-Nv?Xi(t,0):Dv|=n),xn(t,e)}function YS(t,e){e===0&&(t.mode&1?(e=sd,sd<<=1,!(sd&130023424)&&(sd=4194304)):e=1);var n=sn();t=ns(t,e),t!==null&&(mu(t,e,n),xn(t,n))}function Tj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),YS(t,n)}function Sj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),YS(t,n)}var JS;JS=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||yn.current)hn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return hn=!1,hj(t,e,n);hn=!!(t.flags&131072)}else hn=!1,tt&&e.flags&1048576&&tS(e,Mh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Zd(t,e),t=e.pendingProps;var s=Ta(e,en.current);ma(e,n),s=bv(null,e,r,t,s,n);var i=Pv();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,vn(r)?(i=!0,$h(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Iv(e),s.updater=Bf,e.stateNode=s,s._reactInternals=e,Mg(e,r,t,n),e=Fg(null,e,r,!0,i,n)):(e.tag=0,tt&&i&&mv(e),nn(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Zd(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=bj(r),t=sr(r,t),s){case 0:e=Lg(null,e,r,t,n);break e;case 1:e=ow(null,e,r,t,n);break e;case 11:e=sw(null,e,r,t,n);break e;case 14:e=iw(null,e,r,sr(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),Lg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),ow(t,e,r,s,n);case 3:e:{if(NS(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,aS(t,e),Fh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=Pa(Error(q(423)),e),e=aw(t,e,r,n,s);break e}else if(r!==s){s=Pa(Error(q(424)),e),e=aw(t,e,r,n,s);break e}else for(jn=Zs(e.stateNode.containerInfo.firstChild),Nn=e,tt=!0,ar=null,n=iS(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Sa(),r===s){e=rs(t,e,n);break e}nn(t,e,r,n)}e=e.child}return e;case 5:return lS(e),t===null&&Ng(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Cg(r,s)?o=null:i!==null&&Cg(r,i)&&(e.flags|=32),DS(t,e),nn(t,e,o,n),e.child;case 6:return t===null&&Ng(e),null;case 13:return $S(t,e,n);case 4:return Ev(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Aa(e,null,r,n):nn(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),sw(t,e,r,s,n);case 7:return nn(t,e,e.pendingProps,n),e.child;case 8:return nn(t,e,e.pendingProps.children,n),e.child;case 12:return nn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,qe(Oh,r._currentValue),r._currentValue=o,i!==null)if(mr(i.value,o)){if(i.children===s.children&&!yn.current){e=rs(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=Kr(-1,n&-n),l.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?l.next=l:(l.next=h.next,h.next=l),d.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),$g(i.return,n,e),a.lanes|=n;break}l=l.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(q(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),$g(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}nn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,ma(e,n),s=Qn(s),r=r(s),e.flags|=1,nn(t,e,r,n),e.child;case 14:return r=e.type,s=sr(r,e.pendingProps),s=sr(r.type,s),iw(t,e,r,s,n);case 15:return kS(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),Zd(t,e),e.tag=1,vn(r)?(t=!0,$h(e)):t=!1,ma(e,n),PS(e,r,s),Mg(e,r,s,n),Fg(null,e,r,!0,t,n);case 19:return VS(t,e,n);case 22:return jS(t,e,n)}throw Error(q(156,e.tag))};function XS(t,e){return ST(t,e)}function Aj(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,r){return new Aj(t,e,n,r)}function Ov(t){return t=t.prototype,!(!t||!t.isReactComponent)}function bj(t){if(typeof t=="function")return Ov(t)?1:0;if(t!=null){if(t=t.$$typeof,t===rv)return 11;if(t===sv)return 14}return 2}function ri(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function nh(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Ov(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Xo:return Zi(n.children,s,i,e);case nv:o=8,s|=8;break;case ag:return t=qn(12,n,e,s|2),t.elementType=ag,t.lanes=i,t;case lg:return t=qn(13,n,e,s),t.elementType=lg,t.lanes=i,t;case cg:return t=qn(19,n,e,s),t.elementType=cg,t.lanes=i,t;case lT:return Hf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case oT:o=10;break e;case aT:o=9;break e;case rv:o=11;break e;case sv:o=14;break e;case Ns:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=qn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function Zi(t,e,n,r){return t=qn(7,t,r,e),t.lanes=n,t}function Hf(t,e,n,r){return t=qn(22,t,r,e),t.elementType=lT,t.lanes=n,t.stateNode={isHidden:!1},t}function wm(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function Im(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Pj(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=nm(0),this.expirationTimes=nm(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nm(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Lv(t,e,n,r,s,i,o,a,l){return t=new Pj(t,e,n,a,l),e===1?(e=1,i===!0&&(e|=8)):e=0,i=qn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Iv(i),t}function Cj(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Jo,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function ZS(t){if(!t)return fi;t=t._reactInternals;e:{if(To(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(vn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(vn(n))return ZT(t,n,e)}return e}function eA(t,e,n,r,s,i,o,a,l){return t=Lv(n,r,!0,t,s,i,o,a,l),t.context=ZS(null),n=t.current,r=sn(),s=ni(n),i=Kr(r,s),i.callback=e??null,ei(n,i,s),t.current.lanes=s,mu(t,s,r),xn(t,r),t}function qf(t,e,n,r){var s=e.current,i=sn(),o=ni(s);return n=ZS(n),e.context===null?e.context=n:e.pendingContext=n,e=Kr(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=ei(s,e,o),t!==null&&(dr(t,s,o,i),Yd(t,s,o)),o}function Kh(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function yw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Fv(t,e){yw(t,e),(t=t.alternate)&&yw(t,e)}function Rj(){return null}var tA=typeof reportError=="function"?reportError:function(t){console.error(t)};function zv(t){this._internalRoot=t}Kf.prototype.render=zv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));qf(t,e,null,null)};Kf.prototype.unmount=zv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ao(function(){qf(null,t,null,null)}),e[ts]=null}};function Kf(t){this._internalRoot=t}Kf.prototype.unstable_scheduleHydration=function(t){if(t){var e=jT();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ms.length&&e!==0&&e<Ms[n].priority;n++);Ms.splice(n,0,t),n===0&&NT(t)}};function Uv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Qf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function vw(){}function kj(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=Kh(o);i.call(d)}}var o=eA(e,r,t,0,null,!1,!1,"",vw);return t._reactRootContainer=o,t[ts]=o.current,Mc(t.nodeType===8?t.parentNode:t),ao(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=Kh(l);a.call(d)}}var l=Lv(t,0,!1,null,null,!1,!1,"",vw);return t._reactRootContainer=l,t[ts]=l.current,Mc(t.nodeType===8?t.parentNode:t),ao(function(){qf(e,l,n,r)}),l}function Yf(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var l=Kh(o);a.call(l)}}qf(e,o,t,s)}else o=kj(n,e,t,s,r);return Kh(o)}RT=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Yl(e.pendingLanes);n!==0&&(av(e,n|1),xn(e,pt()),!(Ce&6)&&(Ca=pt()+500,_i()))}break;case 13:ao(function(){var r=ns(t,1);if(r!==null){var s=sn();dr(r,t,1,s)}}),Fv(t,1)}};lv=function(t){if(t.tag===13){var e=ns(t,134217728);if(e!==null){var n=sn();dr(e,t,134217728,n)}Fv(t,134217728)}};kT=function(t){if(t.tag===13){var e=ni(t),n=ns(t,e);if(n!==null){var r=sn();dr(n,t,e,r)}Fv(t,e)}};jT=function(){return Me};DT=function(t,e){var n=Me;try{return Me=t,e()}finally{Me=n}};xg=function(t,e,n){switch(e){case"input":if(hg(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Ff(r);if(!s)throw Error(q(90));uT(r),hg(r,s)}}}break;case"textarea":hT(t,n);break;case"select":e=n.value,e!=null&&da(t,!!n.multiple,e,!1)}};xT=$v;_T=ao;var jj={usingClientEntryPoint:!1,Events:[yu,na,Ff,yT,vT,$v]},zl={findFiberByHostInstance:Wi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Dj={bundleType:zl.bundleType,version:zl.version,rendererPackageName:zl.rendererPackageName,rendererConfig:zl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:cs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=ET(t),t===null?null:t.stateNode},findFiberByHostInstance:zl.findFiberByHostInstance||Rj,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var md=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!md.isDisabled&&md.supportsFiber)try{Vf=md.inject(Dj),Rr=md}catch{}}On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jj;On.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Uv(e))throw Error(q(200));return Cj(t,e,null,n)};On.createRoot=function(t,e){if(!Uv(t))throw Error(q(299));var n=!1,r="",s=tA;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Lv(t,1,!1,null,null,n,!1,r,s),t[ts]=e.current,Mc(t.nodeType===8?t.parentNode:t),new zv(e)};On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=ET(e),t=t===null?null:t.stateNode,t};On.flushSync=function(t){return ao(t)};On.hydrate=function(t,e,n){if(!Qf(e))throw Error(q(200));return Yf(null,t,e,!0,n)};On.hydrateRoot=function(t,e,n){if(!Uv(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=tA;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=eA(e,null,t,1,n??null,s,!1,i,o),t[ts]=e.current,Mc(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Kf(e)};On.render=function(t,e,n){if(!Qf(e))throw Error(q(200));return Yf(null,t,e,!1,n)};On.unmountComponentAtNode=function(t){if(!Qf(t))throw Error(q(40));return t._reactRootContainer?(ao(function(){Yf(null,null,t,!1,function(){t._reactRootContainer=null,t[ts]=null})}),!0):!1};On.unstable_batchedUpdates=$v;On.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!Qf(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return Yf(t,e,n,!1,r)};On.version="18.3.1-next-f1338f8080-20240426";function nA(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(nA)}catch(t){console.error(t)}}nA(),nT.exports=On;var Nj=nT.exports,xw=Nj;ig.createRoot=xw.createRoot,ig.hydrateRoot=xw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Hc(){return Hc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Hc.apply(this,arguments)}var Ws;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Ws||(Ws={}));const _w="popstate";function $j(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return Xg("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:Qh(s)}return Mj(e,n,null,t)}function gt(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Bv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Vj(){return Math.random().toString(36).substr(2,8)}function ww(t,e){return{usr:t.state,key:t.key,idx:e}}function Xg(t,e,n,r){return n===void 0&&(n=null),Hc({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?rl(e):e,{state:n,key:e&&e.key||r||Vj()})}function Qh(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function rl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function Mj(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Ws.Pop,l=null,d=h();d==null&&(d=0,o.replaceState(Hc({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Ws.Pop;let T=h(),I=T==null?null:T-d;d=T,l&&l({action:a,location:A.location,delta:I})}function m(T,I){a=Ws.Push;let v=Xg(A.location,T,I);d=h()+1;let _=ww(v,d),j=A.createHref(v);try{o.pushState(_,"",j)}catch($){if($ instanceof DOMException&&$.name==="DataCloneError")throw $;s.location.assign(j)}i&&l&&l({action:a,location:A.location,delta:1})}function w(T,I){a=Ws.Replace;let v=Xg(A.location,T,I);d=h();let _=ww(v,d),j=A.createHref(v);o.replaceState(_,"",j),i&&l&&l({action:a,location:A.location,delta:0})}function x(T){let I=s.location.origin!=="null"?s.location.origin:s.location.href,v=typeof T=="string"?T:Qh(T);return v=v.replace(/ $/,"%20"),gt(I,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,I)}let A={get action(){return a},get location(){return t(s,o)},listen(T){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(_w,f),l=T,()=>{s.removeEventListener(_w,f),l=null}},createHref(T){return e(s,T)},createURL:x,encodeLocation(T){let I=x(T);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:w,go(T){return o.go(T)}};return A}var Iw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Iw||(Iw={}));function Oj(t,e,n){return n===void 0&&(n="/"),Lj(t,e,n)}function Lj(t,e,n,r){let s=typeof e=="string"?rl(e):e,i=Gv(s.pathname||"/",n);if(i==null)return null;let o=rA(t);Fj(o);let a=null;for(let l=0;a==null&&l<o.length;++l){let d=Xj(i);a=Qj(o[l],d)}return a}function rA(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(gt(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let d=si([r,l.relativePath]),h=n.concat(l);i.children&&i.children.length>0&&(gt(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),rA(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:qj(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let l of sA(i.path))s(i,o,l)}),e}function sA(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=sA(r.join("/")),a=[];return a.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&a.push(...o),a.map(l=>t.startsWith("/")&&l===""?"/":l)}function Fj(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:Kj(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const zj=/^:[\w-]+$/,Uj=3,Bj=2,Gj=1,Wj=10,Hj=-2,Ew=t=>t==="*";function qj(t,e){let n=t.split("/"),r=n.length;return n.some(Ew)&&(r+=Hj),e&&(r+=Bj),n.filter(s=>!Ew(s)).reduce((s,i)=>s+(zj.test(i)?Uj:i===""?Gj:Wj),r)}function Kj(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function Qj(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let l=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=Yj({path:l.relativePath,caseSensitive:l.caseSensitive,end:d},h),m=l.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:si([i,f.pathname]),pathnameBase:rD(si([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=si([i,f.pathnameBase]))}return o}function Yj(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=Jj(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:w}=h;if(m==="*"){let A=a[f]||"";o=i.slice(0,i.length-A.length).replace(/(.)\/+$/,"$1")}const x=a[f];return w&&!x?d[m]=void 0:d[m]=(x||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function Jj(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Bv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function Xj(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Bv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Gv(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const Zj=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,eD=t=>Zj.test(t);function tD(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?rl(t):t,i;if(n)if(eD(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Bv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=Tw(n.substring(1),"/"):i=Tw(n,e)}else i=e;return{pathname:i,search:sD(r),hash:iD(s)}}function Tw(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Em(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function nD(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Wv(t,e){let n=nD(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Hv(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=rl(t):(s=Hc({},t),gt(!s.pathname||!s.pathname.includes("?"),Em("?","pathname","search",s)),gt(!s.pathname||!s.pathname.includes("#"),Em("#","pathname","hash",s)),gt(!s.search||!s.search.includes("#"),Em("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let l=tD(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(d||h)&&(l.pathname+="/"),l}const si=t=>t.join("/").replace(/\/\/+/g,"/"),rD=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),sD=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,iD=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function oD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const iA=["post","put","patch","delete"];new Set(iA);const aD=["get",...iA];new Set(aD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function qc(){return qc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},qc.apply(this,arguments)}const qv=V.createContext(null),lD=V.createContext(null),wi=V.createContext(null),xu=V.createContext(null),us=V.createContext({outlet:null,matches:[],isDataRoute:!1}),oA=V.createContext(null);function cD(t,e){let{relative:n}=e===void 0?{}:e;sl()||gt(!1);let{basename:r,navigator:s}=V.useContext(wi),{hash:i,pathname:o,search:a}=lA(t,{relative:n}),l=o;return r!=="/"&&(l=o==="/"?r:si([r,o])),s.createHref({pathname:l,search:a,hash:i})}function sl(){return V.useContext(xu)!=null}function So(){return sl()||gt(!1),V.useContext(xu).location}function uD(){return V.useContext(xu).navigationType}function aA(t){V.useContext(wi).static||V.useLayoutEffect(t)}function Ii(){let{isDataRoute:t}=V.useContext(us);return t?ED():dD()}function dD(){sl()||gt(!1);let t=V.useContext(qv),{basename:e,future:n,navigator:r}=V.useContext(wi),{matches:s}=V.useContext(us),{pathname:i}=So(),o=JSON.stringify(Wv(s,n.v7_relativeSplatPath)),a=V.useRef(!1);return aA(()=>{a.current=!0}),V.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=Hv(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:si([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function Jf(){let{matches:t}=V.useContext(us),e=t[t.length-1];return e?e.params:{}}function lA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=V.useContext(wi),{matches:s}=V.useContext(us),{pathname:i}=So(),o=JSON.stringify(Wv(s,r.v7_relativeSplatPath));return V.useMemo(()=>Hv(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function hD(t,e){return fD(t,e)}function fD(t,e,n,r){sl()||gt(!1);let{navigator:s}=V.useContext(wi),{matches:i}=V.useContext(us),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let d=So(),h;if(e){var f;let T=typeof e=="string"?rl(e):e;l==="/"||(f=T.pathname)!=null&&f.startsWith(l)||gt(!1),h=T}else h=d;let m=h.pathname||"/",w=m;if(l!=="/"){let T=l.replace(/^\//,"").split("/");w="/"+m.replace(/^\//,"").split("/").slice(T.length).join("/")}let x=Oj(t,{pathname:w}),A=vD(x&&x.map(T=>Object.assign({},T,{params:Object.assign({},a,T.params),pathname:si([l,s.encodeLocation?s.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?l:si([l,s.encodeLocation?s.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),i,n,r);return e&&A?V.createElement(xu.Provider,{value:{location:qc({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Ws.Pop}},A):A}function pD(){let t=ID(),e=oD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return V.createElement(V.Fragment,null,V.createElement("h2",null,"Unexpected Application Error!"),V.createElement("h3",{style:{fontStyle:"italic"}},e),n?V.createElement("pre",{style:s},n):null,null)}const mD=V.createElement(pD,null);class gD extends V.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?V.createElement(us.Provider,{value:this.props.routeContext},V.createElement(oA.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function yD(t){let{routeContext:e,match:n,children:r}=t,s=V.useContext(qv);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),V.createElement(us.Provider,{value:e},r)}function vD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||gt(!1),o=o.slice(0,Math.min(o.length,h+1))}let l=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:w}=n,x=f.route.loader&&m[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||x){l=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let w,x=!1,A=null,T=null;n&&(w=a&&f.route.id?a[f.route.id]:void 0,A=f.route.errorElement||mD,l&&(d<0&&m===0?(TD("route-fallback"),x=!0,T=null):d===m&&(x=!0,T=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),v=()=>{let _;return w?_=A:x?_=T:f.route.Component?_=V.createElement(f.route.Component,null):f.route.element?_=f.route.element:_=h,V.createElement(yD,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:_})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?V.createElement(gD,{location:n.location,revalidation:n.revalidation,component:A,error:w,children:v(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):v()},null)}var cA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(cA||{}),uA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(uA||{});function xD(t){let e=V.useContext(qv);return e||gt(!1),e}function _D(t){let e=V.useContext(lD);return e||gt(!1),e}function wD(t){let e=V.useContext(us);return e||gt(!1),e}function dA(t){let e=wD(),n=e.matches[e.matches.length-1];return n.route.id||gt(!1),n.route.id}function ID(){var t;let e=V.useContext(oA),n=_D(),r=dA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function ED(){let{router:t}=xD(cA.UseNavigateStable),e=dA(uA.UseNavigateStable),n=V.useRef(!1);return aA(()=>{n.current=!0}),V.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,qc({fromRouteId:e},i)))},[t,e])}const Sw={};function TD(t,e,n){Sw[t]||(Sw[t]=!0)}function SD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function AD(t){let{to:e,replace:n,state:r,relative:s}=t;sl()||gt(!1);let{future:i,static:o}=V.useContext(wi),{matches:a}=V.useContext(us),{pathname:l}=So(),d=Ii(),h=Hv(e,Wv(a,i.v7_relativeSplatPath),l,s==="path"),f=JSON.stringify(h);return V.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function cn(t){gt(!1)}function bD(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Ws.Pop,navigator:i,static:o=!1,future:a}=t;sl()&&gt(!1);let l=e.replace(/^\/*/,"/"),d=V.useMemo(()=>({basename:l,navigator:i,static:o,future:qc({v7_relativeSplatPath:!1},a)}),[l,a,i,o]);typeof r=="string"&&(r=rl(r));let{pathname:h="/",search:f="",hash:m="",state:w=null,key:x="default"}=r,A=V.useMemo(()=>{let T=Gv(h,l);return T==null?null:{location:{pathname:T,search:f,hash:m,state:w,key:x},navigationType:s}},[l,h,f,m,w,x,s]);return A==null?null:V.createElement(wi.Provider,{value:d},V.createElement(xu.Provider,{children:n,value:A}))}function PD(t){let{children:e,location:n}=t;return hD(Zg(e),n)}new Promise(()=>{});function Zg(t,e){e===void 0&&(e=[]);let n=[];return V.Children.forEach(t,(r,s)=>{if(!V.isValidElement(r))return;let i=[...e,s];if(r.type===V.Fragment){n.push.apply(n,Zg(r.props.children,i));return}r.type!==cn&&gt(!1),!r.props.index||!r.props.children||gt(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Zg(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ey(){return ey=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},ey.apply(this,arguments)}function CD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function RD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function kD(t,e){return t.button===0&&(!e||e==="_self")&&!RD(t)}const jD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],DD="6";try{window.__reactRouterVersion=DD}catch{}const ND="startTransition",Aw=Ek[ND];function $D(t){let{basename:e,children:n,future:r,window:s}=t,i=V.useRef();i.current==null&&(i.current=$j({window:s,v5Compat:!0}));let o=i.current,[a,l]=V.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=V.useCallback(f=>{d&&Aw?Aw(()=>l(f)):l(f)},[l,d]);return V.useLayoutEffect(()=>o.listen(h),[o,h]),V.useEffect(()=>SD(r),[r]),V.createElement(bD,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const VD=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",MD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,In=V.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:l,to:d,preventScrollReset:h,viewTransition:f}=e,m=CD(e,jD),{basename:w}=V.useContext(wi),x,A=!1;if(typeof d=="string"&&MD.test(d)&&(x=d,VD))try{let _=new URL(window.location.href),j=d.startsWith("//")?new URL(_.protocol+d):new URL(d),$=Gv(j.pathname,w);j.origin===_.origin&&$!=null?d=$+j.search+j.hash:A=!0}catch{}let T=cD(d,{relative:s}),I=OD(d,{replace:o,state:a,target:l,preventScrollReset:h,relative:s,viewTransition:f});function v(_){r&&r(_),_.defaultPrevented||I(_)}return V.createElement("a",ey({},m,{href:x||T,onClick:A||i?r:v,ref:n,target:l}))});var bw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(bw||(bw={}));var Pw;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Pw||(Pw={}));function OD(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,l=Ii(),d=So(),h=lA(t,{relative:o});return V.useCallback(f=>{if(kD(f,n)){f.preventDefault();let m=r!==void 0?r:Qh(d)===Qh(h);l(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,l,h,r,s,n,t,i,o,a])}var Mt=function(){return Mt=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Mt.apply(this,arguments)};function Ra(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var Xe="-ms-",gc="-moz-",$e="-webkit-",hA="comm",Xf="rule",Kv="decl",LD="@import",fA="@keyframes",FD="@layer",pA=Math.abs,Qv=String.fromCharCode,ty=Object.assign;function zD(t,e){return Vt(t,0)^45?(((e<<2^Vt(t,0))<<2^Vt(t,1))<<2^Vt(t,2))<<2^Vt(t,3):0}function mA(t){return t.trim()}function Lr(t,e){return(t=e.exec(t))?t[0]:t}function Ie(t,e,n){return t.replace(e,n)}function rh(t,e,n){return t.indexOf(e,n)}function Vt(t,e){return t.charCodeAt(e)|0}function ka(t,e,n){return t.slice(e,n)}function Sr(t){return t.length}function gA(t){return t.length}function Xl(t,e){return e.push(t),t}function UD(t,e){return t.map(e).join("")}function Cw(t,e){return t.filter(function(n){return!Lr(n,e)})}var Zf=1,ja=1,yA=0,Jn=0,Et=0,il="";function ep(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:Zf,column:ja,length:o,return:"",siblings:a}}function Ds(t,e){return ty(ep("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function $o(t){for(;t.root;)t=Ds(t.root,{children:[t]});Xl(t,t.siblings)}function BD(){return Et}function GD(){return Et=Jn>0?Vt(il,--Jn):0,ja--,Et===10&&(ja=1,Zf--),Et}function hr(){return Et=Jn<yA?Vt(il,Jn++):0,ja++,Et===10&&(ja=1,Zf++),Et}function eo(){return Vt(il,Jn)}function sh(){return Jn}function tp(t,e){return ka(il,t,e)}function ny(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function WD(t){return Zf=ja=1,yA=Sr(il=t),Jn=0,[]}function HD(t){return il="",t}function Tm(t){return mA(tp(Jn-1,ry(t===91?t+2:t===40?t+1:t)))}function qD(t){for(;(Et=eo())&&Et<33;)hr();return ny(t)>2||ny(Et)>3?"":" "}function KD(t,e){for(;--e&&hr()&&!(Et<48||Et>102||Et>57&&Et<65||Et>70&&Et<97););return tp(t,sh()+(e<6&&eo()==32&&hr()==32))}function ry(t){for(;hr();)switch(Et){case t:return Jn;case 34:case 39:t!==34&&t!==39&&ry(Et);break;case 40:t===41&&ry(t);break;case 92:hr();break}return Jn}function QD(t,e){for(;hr()&&t+Et!==57;)if(t+Et===84&&eo()===47)break;return"/*"+tp(e,Jn-1)+"*"+Qv(t===47?t:hr())}function YD(t){for(;!ny(eo());)hr();return tp(t,Jn)}function JD(t){return HD(ih("",null,null,null,[""],t=WD(t),0,[0],t))}function ih(t,e,n,r,s,i,o,a,l){for(var d=0,h=0,f=o,m=0,w=0,x=0,A=1,T=1,I=1,v=0,_="",j=s,$=i,N=r,E=_;T;)switch(x=v,v=hr()){case 40:if(x!=108&&Vt(E,f-1)==58){rh(E+=Ie(Tm(v),"&","&\f"),"&\f",pA(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:E+=Tm(v);break;case 9:case 10:case 13:case 32:E+=qD(x);break;case 92:E+=KD(sh()-1,7);continue;case 47:switch(eo()){case 42:case 47:Xl(XD(QD(hr(),sh()),e,n,l),l);break;default:E+="/"}break;case 123*A:a[d++]=Sr(E)*I;case 125*A:case 59:case 0:switch(v){case 0:case 125:T=0;case 59+h:I==-1&&(E=Ie(E,/\f/g,"")),w>0&&Sr(E)-f&&Xl(w>32?kw(E+";",r,n,f-1,l):kw(Ie(E," ","")+";",r,n,f-2,l),l);break;case 59:E+=";";default:if(Xl(N=Rw(E,e,n,d,h,s,a,_,j=[],$=[],f,i),i),v===123)if(h===0)ih(E,e,N,N,j,i,f,a,$);else switch(m===99&&Vt(E,3)===110?100:m){case 100:case 108:case 109:case 115:ih(t,N,N,r&&Xl(Rw(t,N,N,0,0,s,a,_,s,j=[],f,$),$),s,$,f,a,r?j:$);break;default:ih(E,N,N,N,[""],$,0,a,$)}}d=h=w=0,A=I=1,_=E="",f=o;break;case 58:f=1+Sr(E),w=x;default:if(A<1){if(v==123)--A;else if(v==125&&A++==0&&GD()==125)continue}switch(E+=Qv(v),v*A){case 38:I=h>0?1:(E+="\f",-1);break;case 44:a[d++]=(Sr(E)-1)*I,I=1;break;case 64:eo()===45&&(E+=Tm(hr())),m=eo(),h=f=Sr(_=E+=YD(sh())),v++;break;case 45:x===45&&Sr(E)==2&&(A=0)}}return i}function Rw(t,e,n,r,s,i,o,a,l,d,h,f){for(var m=s-1,w=s===0?i:[""],x=gA(w),A=0,T=0,I=0;A<r;++A)for(var v=0,_=ka(t,m+1,m=pA(T=o[A])),j=t;v<x;++v)(j=mA(T>0?w[v]+" "+_:Ie(_,/&\f/g,w[v])))&&(l[I++]=j);return ep(t,e,n,s===0?Xf:a,l,d,h,f)}function XD(t,e,n,r){return ep(t,e,n,hA,Qv(BD()),ka(t,2,-2),0,r)}function kw(t,e,n,r,s){return ep(t,e,n,Kv,ka(t,0,r),ka(t,r+1,-1),r,s)}function vA(t,e,n){switch(zD(t,e)){case 5103:return $e+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return $e+t+t;case 4789:return gc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return $e+t+gc+t+Xe+t+t;case 5936:switch(Vt(t,e+11)){case 114:return $e+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return $e+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return $e+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return $e+t+Xe+t+t;case 6165:return $e+t+Xe+"flex-"+t+t;case 5187:return $e+t+Ie(t,/(\w+).+(:[^]+)/,$e+"box-$1$2"+Xe+"flex-$1$2")+t;case 5443:return $e+t+Xe+"flex-item-"+Ie(t,/flex-|-self/g,"")+(Lr(t,/flex-|baseline/)?"":Xe+"grid-row-"+Ie(t,/flex-|-self/g,""))+t;case 4675:return $e+t+Xe+"flex-line-pack"+Ie(t,/align-content|flex-|-self/g,"")+t;case 5548:return $e+t+Xe+Ie(t,"shrink","negative")+t;case 5292:return $e+t+Xe+Ie(t,"basis","preferred-size")+t;case 6060:return $e+"box-"+Ie(t,"-grow","")+$e+t+Xe+Ie(t,"grow","positive")+t;case 4554:return $e+Ie(t,/([^-])(transform)/g,"$1"+$e+"$2")+t;case 6187:return Ie(Ie(Ie(t,/(zoom-|grab)/,$e+"$1"),/(image-set)/,$e+"$1"),t,"")+t;case 5495:case 3959:return Ie(t,/(image-set\([^]*)/,$e+"$1$`$1");case 4968:return Ie(Ie(t,/(.+:)(flex-)?(.*)/,$e+"box-pack:$3"+Xe+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+$e+t+t;case 4200:if(!Lr(t,/flex-|baseline/))return Xe+"grid-column-align"+ka(t,e)+t;break;case 2592:case 3360:return Xe+Ie(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Lr(r.props,/grid-\w+-end/)})?~rh(t+(n=n[e].value),"span",0)?t:Xe+Ie(t,"-start","")+t+Xe+"grid-row-span:"+(~rh(n,"span",0)?Lr(n,/\d+/):+Lr(n,/\d+/)-+Lr(t,/\d+/))+";":Xe+Ie(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Lr(r.props,/grid-\w+-start/)})?t:Xe+Ie(Ie(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Ie(t,/(.+)-inline(.+)/,$e+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Sr(t)-1-e>6)switch(Vt(t,e+1)){case 109:if(Vt(t,e+4)!==45)break;case 102:return Ie(t,/(.+:)(.+)-([^]+)/,"$1"+$e+"$2-$3$1"+gc+(Vt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~rh(t,"stretch",0)?vA(Ie(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Ie(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,l,d){return Xe+s+":"+i+d+(o?Xe+s+"-span:"+(a?l:+l-+i)+d:"")+t});case 4949:if(Vt(t,e+6)===121)return Ie(t,":",":"+$e)+t;break;case 6444:switch(Vt(t,Vt(t,14)===45?18:11)){case 120:return Ie(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+$e+(Vt(t,14)===45?"inline-":"")+"box$3$1"+$e+"$2$3$1"+Xe+"$2box$3")+t;case 100:return Ie(t,":",":"+Xe)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ie(t,"scroll-","scroll-snap-")+t}return t}function Yh(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function ZD(t,e,n,r){switch(t.type){case FD:if(t.children.length)break;case LD:case Kv:return t.return=t.return||t.value;case hA:return"";case fA:return t.return=t.value+"{"+Yh(t.children,r)+"}";case Xf:if(!Sr(t.value=t.props.join(",")))return""}return Sr(n=Yh(t.children,r))?t.return=t.value+"{"+n+"}":""}function eN(t){var e=gA(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function tN(t){return function(e){e.root||(e=e.return)&&t(e)}}function nN(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case Kv:t.return=vA(t.value,t.length,n);return;case fA:return Yh([Ds(t,{value:Ie(t.value,"@","@"+$e)})],r);case Xf:if(t.length)return UD(n=t.props,function(s){switch(Lr(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":$o(Ds(t,{props:[Ie(s,/:(read-\w+)/,":"+gc+"$1")]})),$o(Ds(t,{props:[s]})),ty(t,{props:Cw(n,r)});break;case"::placeholder":$o(Ds(t,{props:[Ie(s,/:(plac\w+)/,":"+$e+"input-$1")]})),$o(Ds(t,{props:[Ie(s,/:(plac\w+)/,":"+gc+"$1")]})),$o(Ds(t,{props:[Ie(s,/:(plac\w+)/,Xe+"input-$1")]})),$o(Ds(t,{props:[s]})),ty(t,{props:Cw(n,r)});break}return""})}}var rN={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},bn={},Da=typeof process<"u"&&bn!==void 0&&(bn.REACT_APP_SC_ATTR||bn.SC_ATTR)||"data-styled",xA="active",_A="data-styled-version",np="6.1.19",Yv=`/*!sc*/
`,Jh=typeof window<"u"&&typeof document<"u",sN=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&bn!==void 0&&bn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&bn.REACT_APP_SC_DISABLE_SPEEDY!==""?bn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&bn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&bn!==void 0&&bn.SC_DISABLE_SPEEDY!==void 0&&bn.SC_DISABLE_SPEEDY!==""&&bn.SC_DISABLE_SPEEDY!=="false"&&bn.SC_DISABLE_SPEEDY),iN={},rp=Object.freeze([]),Na=Object.freeze({});function wA(t,e,n){return n===void 0&&(n=Na),t.theme!==n.theme&&t.theme||e||n.theme}var IA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),oN=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,aN=/(^-|-$)/g;function jw(t){return t.replace(oN,"-").replace(aN,"")}var lN=/(a)(d)/gi,gd=52,Dw=function(t){return String.fromCharCode(t+(t>25?39:97))};function sy(t){var e,n="";for(e=Math.abs(t);e>gd;e=e/gd|0)n=Dw(e%gd)+n;return(Dw(e%gd)+n).replace(lN,"$1-$2")}var Sm,EA=5381,ca=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},TA=function(t){return ca(EA,t)};function Jv(t){return sy(TA(t)>>>0)}function cN(t){return t.displayName||t.name||"Component"}function Am(t){return typeof t=="string"&&!0}var SA=typeof Symbol=="function"&&Symbol.for,AA=SA?Symbol.for("react.memo"):60115,uN=SA?Symbol.for("react.forward_ref"):60112,dN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},hN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},bA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},fN=((Sm={})[uN]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Sm[AA]=bA,Sm);function Nw(t){return("type"in(e=t)&&e.type.$$typeof)===AA?bA:"$$typeof"in t?fN[t.$$typeof]:dN;var e}var pN=Object.defineProperty,mN=Object.getOwnPropertyNames,$w=Object.getOwnPropertySymbols,gN=Object.getOwnPropertyDescriptor,yN=Object.getPrototypeOf,Vw=Object.prototype;function PA(t,e,n){if(typeof e!="string"){if(Vw){var r=yN(e);r&&r!==Vw&&PA(t,r,n)}var s=mN(e);$w&&(s=s.concat($w(e)));for(var i=Nw(t),o=Nw(e),a=0;a<s.length;++a){var l=s[a];if(!(l in hN||n&&n[l]||o&&l in o||i&&l in i)){var d=gN(e,l);try{pN(t,l,d)}catch{}}}}return t}function lo(t){return typeof t=="function"}function Xv(t){return typeof t=="object"&&"styledComponentId"in t}function Ki(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function Xh(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function Kc(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function iy(t,e,n){if(n===void 0&&(n=!1),!n&&!Kc(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=iy(t[r],e[r]);else if(Kc(e))for(var r in e)t[r]=iy(t[r],e[r]);return t}function Zv(t,e){Object.defineProperty(t,"toString",{value:e})}function co(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var vN=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw co(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),l=(o=0,n.length);o<l;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(Yv);return n},t}(),oh=new Map,Zh=new Map,ah=1,yd=function(t){if(oh.has(t))return oh.get(t);for(;Zh.has(ah);)ah++;var e=ah++;return oh.set(t,e),Zh.set(e,t),e},xN=function(t,e){ah=e+1,oh.set(t,e),Zh.set(e,t)},_N="style[".concat(Da,"][").concat(_A,'="').concat(np,'"]'),wN=new RegExp("^".concat(Da,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),IN=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},EN=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(Yv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var l=a.match(wN);if(l){var d=0|parseInt(l[1],10),h=l[2];d!==0&&(xN(h,d),IN(t,h,l[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},Mw=function(t){for(var e=document.querySelectorAll(_N),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Da)!==xA&&(EN(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function TN(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var CA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var l=Array.from(a.querySelectorAll("style[".concat(Da,"]")));return l[l.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Da,xA),r.setAttribute(_A,np);var o=TN();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},SN=function(){function t(e){this.element=CA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw co(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),AN=function(){function t(e){this.element=CA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),bN=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),Ow=Jh,PN={isServer:!Jh,useCSSOMInjection:!sN},ef=function(){function t(e,n,r){e===void 0&&(e=Na),n===void 0&&(n={});var s=this;this.options=Mt(Mt({},PN),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&Jh&&Ow&&(Ow=!1,Mw(this)),Zv(this,function(){return function(i){for(var o=i.getTag(),a=o.length,l="",d=function(f){var m=function(I){return Zh.get(I)}(f);if(m===void 0)return"continue";var w=i.names.get(m),x=o.getGroup(f);if(w===void 0||!w.size||x.length===0)return"continue";var A="".concat(Da,".g").concat(f,'[id="').concat(m,'"]'),T="";w!==void 0&&w.forEach(function(I){I.length>0&&(T+="".concat(I,","))}),l+="".concat(x).concat(A,'{content:"').concat(T,'"}').concat(Yv)},h=0;h<a;h++)d(h);return l}(s)})}return t.registerId=function(e){return yd(e)},t.prototype.rehydrate=function(){!this.server&&Jh&&Mw(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Mt(Mt({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new bN(s):r?new SN(s):new AN(s)}(this.options),new vN(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(yd(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(yd(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(yd(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),CN=/&/g,RN=/^\s*\/\/.*$/gm;function RA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=RA(n.children,e)),n})}function kN(t){var e,n,r,s=Na,i=s.options,o=i===void 0?Na:i,a=s.plugins,l=a===void 0?rp:a,d=function(m,w,x){return x.startsWith(n)&&x.endsWith(n)&&x.replaceAll(n,"").length>0?".".concat(e):m},h=l.slice();h.push(function(m){m.type===Xf&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(CN,n).replace(r,d))}),o.prefix&&h.push(nN),h.push(ZD);var f=function(m,w,x,A){w===void 0&&(w=""),x===void 0&&(x=""),A===void 0&&(A="&"),e=A,n=w,r=new RegExp("\\".concat(n,"\\b"),"g");var T=m.replace(RN,""),I=JD(x||w?"".concat(x," ").concat(w," { ").concat(T," }"):T);o.namespace&&(I=RA(I,o.namespace));var v=[];return Yh(I,eN(h.concat(tN(function(_){return v.push(_)})))),v};return f.hash=l.length?l.reduce(function(m,w){return w.name||co(15),ca(m,w.name)},EA).toString():"",f}var jN=new ef,oy=kN(),kA=rn.createContext({shouldForwardProp:void 0,styleSheet:jN,stylis:oy});kA.Consumer;rn.createContext(void 0);function ay(){return V.useContext(kA)}var jA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=oy);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,Zv(this,function(){throw co(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=oy),this.name+e.hash},t}(),DN=function(t){return t>="A"&&t<="Z"};function Lw(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;DN(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var DA=function(t){return t==null||t===!1||t===""},NA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!DA(i)&&(Array.isArray(i)&&i.isCss||lo(i)?r.push("".concat(Lw(s),":"),i,";"):Kc(i)?r.push.apply(r,Ra(Ra(["".concat(s," {")],NA(i),!1),["}"],!1)):r.push("".concat(Lw(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in rN||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function ii(t,e,n,r){if(DA(t))return[];if(Xv(t))return[".".concat(t.styledComponentId)];if(lo(t)){if(!lo(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return ii(s,e,n,r)}var i;return t instanceof jA?n?(t.inject(n,r),[t.getName(r)]):[t]:Kc(t)?NA(t):Array.isArray(t)?Array.prototype.concat.apply(rp,t.map(function(o){return ii(o,e,n,r)})):[t.toString()]}function $A(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(lo(n)&&!Xv(n))return!1}return!0}var NN=TA(np),$N=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&$A(e),this.componentId=n,this.baseHash=ca(NN,n),this.baseStyle=r,ef.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=Ki(s,this.staticRulesId);else{var i=Xh(ii(this.rules,e,n,r)),o=sy(ca(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=Ki(s,o),this.staticRulesId=o}else{for(var l=ca(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=Xh(ii(f,e,n,r));l=ca(l,m+h),d+=m}}if(d){var w=sy(l>>>0);n.hasNameForId(this.componentId,w)||n.insertRules(this.componentId,w,r(d,".".concat(w),void 0,this.componentId)),s=Ki(s,w)}}return s},t}(),Qc=rn.createContext(void 0);Qc.Consumer;function VN(t){var e=rn.useContext(Qc),n=V.useMemo(function(){return function(r,s){if(!r)throw co(14);if(lo(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw co(8);return s?Mt(Mt({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?rn.createElement(Qc.Provider,{value:n},t.children):null}var bm={};function MN(t,e,n){var r=Xv(t),s=t,i=!Am(t),o=e.attrs,a=o===void 0?rp:o,l=e.componentId,d=l===void 0?function(j,$){var N=typeof j!="string"?"sc":jw(j);bm[N]=(bm[N]||0)+1;var E="".concat(N,"-").concat(Jv(np+N+bm[N]));return $?"".concat($,"-").concat(E):E}(e.displayName,e.parentComponentId):l,h=e.displayName,f=h===void 0?function(j){return Am(j)?"styled.".concat(j):"Styled(".concat(cN(j),")")}(t):h,m=e.displayName&&e.componentId?"".concat(jw(e.displayName),"-").concat(e.componentId):e.componentId||d,w=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,x=e.shouldForwardProp;if(r&&s.shouldForwardProp){var A=s.shouldForwardProp;if(e.shouldForwardProp){var T=e.shouldForwardProp;x=function(j,$){return A(j,$)&&T(j,$)}}else x=A}var I=new $N(n,m,r?s.componentStyle:void 0);function v(j,$){return function(N,E,y){var S=N.attrs,C=N.componentStyle,k=N.defaultProps,R=N.foldedComponentIds,P=N.styledComponentId,Z=N.target,me=rn.useContext(Qc),ge=ay(),Ue=N.shouldForwardProp||ge.shouldForwardProp,H=wA(E,me,k)||Na,ee=function(Be,M,ue){for(var _e,ft=Mt(Mt({},M),{className:void 0,theme:ue}),K=0;K<Be.length;K+=1){var z=lo(_e=Be[K])?_e(ft):_e;for(var G in z)ft[G]=G==="className"?Ki(ft[G],z[G]):G==="style"?Mt(Mt({},ft[G]),z[G]):z[G]}return M.className&&(ft.className=Ki(ft.className,M.className)),ft}(S,E,H),ie=ee.as||Z,ye={};for(var ce in ee)ee[ce]===void 0||ce[0]==="$"||ce==="as"||ce==="theme"&&ee.theme===H||(ce==="forwardedAs"?ye.as=ee.forwardedAs:Ue&&!Ue(ce,ie)||(ye[ce]=ee[ce]));var He=function(Be,M){var ue=ay(),_e=Be.generateAndInjectStyles(M,ue.styleSheet,ue.stylis);return _e}(C,ee),Ae=Ki(R,P);return He&&(Ae+=" "+He),ee.className&&(Ae+=" "+ee.className),ye[Am(ie)&&!IA.has(ie)?"class":"className"]=Ae,y&&(ye.ref=y),V.createElement(ie,ye)}(_,j,$)}v.displayName=f;var _=rn.forwardRef(v);return _.attrs=w,_.componentStyle=I,_.displayName=f,_.shouldForwardProp=x,_.foldedComponentIds=r?Ki(s.foldedComponentIds,s.styledComponentId):"",_.styledComponentId=m,_.target=r?s.target:t,Object.defineProperty(_,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=r?function($){for(var N=[],E=1;E<arguments.length;E++)N[E-1]=arguments[E];for(var y=0,S=N;y<S.length;y++)iy($,S[y],!0);return $}({},s.defaultProps,j):j}}),Zv(_,function(){return".".concat(_.styledComponentId)}),i&&PA(_,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),_}function Fw(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var zw=function(t){return Object.assign(t,{isCss:!0})};function fn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(lo(t)||Kc(t))return zw(ii(Fw(rp,Ra([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?ii(r):zw(ii(Fw(r,e)))}function ly(t,e,n){if(n===void 0&&(n=Na),!e)throw co(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,fn.apply(void 0,Ra([s],i,!1)))};return r.attrs=function(s){return ly(t,e,Mt(Mt({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return ly(t,e,Mt(Mt({},n),s))},r}var VA=function(t){return ly(MN,t)},D=VA;IA.forEach(function(t){D[t]=VA(t)});var ON=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=$A(e),ef.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(Xh(ii(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&ef.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function LN(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=fn.apply(void 0,Ra([t],e,!1)),s="sc-global-".concat(Jv(JSON.stringify(r))),i=new ON(r,s),o=function(l){var d=ay(),h=rn.useContext(Qc),f=rn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,l,d.styleSheet,h,d.stylis),rn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,l,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,l,d.styleSheet,h,d.stylis]),null};function a(l,d,h,f,m){if(i.isStatic)i.renderStyles(l,iN,h,m);else{var w=Mt(Mt({},d),{theme:wA(d,f,o.defaultProps)});i.renderStyles(l,w,h,m)}}return rn.memo(o)}function Fn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=Xh(fn.apply(void 0,Ra([t],e,!1))),s=Jv(r);return new jA(s,r)}const FN=()=>{};var Uw={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MA=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},zN=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},OA={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,l=s+2<t.length,d=l?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,w=d&63;l||(w=64,o||(m=64)),r.push(n[h],n[f],n[m],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(MA(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):zN(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new UN;const m=i<<2|a>>4;if(r.push(m),d!==64){const w=a<<4&240|d>>2;if(r.push(w),f!==64){const x=d<<6&192|f;r.push(x)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class UN extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const BN=function(t){const e=MA(t);return OA.encodeByteArray(e,!0)},LA=function(t){return BN(t).replace(/\./g,"")},FA=function(t){try{return OA.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GN=()=>zA().__FIREBASE_DEFAULTS__,WN=()=>{if(typeof process>"u"||typeof Uw>"u")return;const t=Uw.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},HN=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&FA(t[1]);return e&&JSON.parse(e)},sp=()=>{try{return FN()||GN()||WN()||HN()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},qN=t=>{var e,n;return(n=(e=sp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},UA=()=>{var t;return(t=sp())==null?void 0:t.config},BA=t=>{var e;return(e=sp())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KN{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ol(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function GA(t){return(await fetch(t,{credentials:"include"})).ok}const yc={};function QN(){const t={prod:[],emulator:[]};for(const e of Object.keys(yc))yc[e]?t.emulator.push(e):t.prod.push(e);return t}function YN(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let Bw=!1;function JN(t,e){if(typeof window>"u"||typeof document>"u"||!ol(window.location.host)||yc[t]===e||yc[t]||Bw)return;yc[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=QN().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{Bw=!0,o()},m}function h(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=YN(r),w=n("text"),x=document.getElementById(w)||document.createElement("span"),A=n("learnmore"),T=document.getElementById(A)||document.createElement("a"),I=n("preprendIcon"),v=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const _=m.element;a(_),h(T,A);const j=d();l(v,I),_.append(v,x,T,j),document.body.appendChild(_)}i?(x.innerText="Preview backend disconnected.",v.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(v.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,x.innerText="Preview backend running in this workspace."),x.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function XN(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Rt())}function WA(){var e;const t=(e=sp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ZN(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function e$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function t$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function n$(){const t=Rt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function HA(){return!WA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function qA(){return!WA()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function KA(){try{return typeof indexedDB=="object"}catch{return!1}}function r$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s$="FirebaseError";class ds extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=s$,Object.setPrototypeOf(this,ds.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,_u.prototype.create)}}class _u{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?i$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ds(s,a,r)}}function i$(t,e){return t.replace(o$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const o$=/\{\$([^}]+)}/g;function a$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ss(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Gw(i)&&Gw(o)){if(!ss(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Gw(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wu(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Zl(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function ec(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function l$(t,e){const n=new c$(t,e);return n.subscribe.bind(n)}class c${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");u$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Pm),s.error===void 0&&(s.error=Pm),s.complete===void 0&&(s.complete=Pm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function u$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Pm(){}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ht(t){return t&&t._delegate?t._delegate:t}class uo{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oi="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new KN;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(f$(e))try{this.getOrInitializeService({instanceIdentifier:Oi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Oi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Oi){return this.instances.has(e)}getOptions(e=Oi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:h$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Oi){return this.component?this.component.multipleInstances?e:Oi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function h$(t){return t===Oi?void 0:t}function f$(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new d$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Se||(Se={}));const m$={debug:Se.DEBUG,verbose:Se.VERBOSE,info:Se.INFO,warn:Se.WARN,error:Se.ERROR,silent:Se.SILENT},g$=Se.INFO,y$={[Se.DEBUG]:"log",[Se.VERBOSE]:"log",[Se.INFO]:"info",[Se.WARN]:"warn",[Se.ERROR]:"error"},v$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=y$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ex{constructor(e){this.name=e,this._logLevel=g$,this._logHandler=v$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?m$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Se.DEBUG,...e),this._logHandler(this,Se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Se.VERBOSE,...e),this._logHandler(this,Se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Se.INFO,...e),this._logHandler(this,Se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Se.WARN,...e),this._logHandler(this,Se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Se.ERROR,...e),this._logHandler(this,Se.ERROR,...e)}}const x$=(t,e)=>e.some(n=>t instanceof n);let Ww,Hw;function _$(){return Ww||(Ww=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function w$(){return Hw||(Hw=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const QA=new WeakMap,cy=new WeakMap,YA=new WeakMap,Cm=new WeakMap,tx=new WeakMap;function I$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(oi(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&QA.set(n,t)}).catch(()=>{}),tx.set(e,t),e}function E$(t){if(cy.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});cy.set(t,e)}let uy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return cy.get(t);if(e==="objectStoreNames")return t.objectStoreNames||YA.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return oi(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function T$(t){uy=t(uy)}function S$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Rm(this),e,...n);return YA.set(r,e.sort?e.sort():[e]),oi(r)}:w$().includes(t)?function(...e){return t.apply(Rm(this),e),oi(QA.get(this))}:function(...e){return oi(t.apply(Rm(this),e))}}function A$(t){return typeof t=="function"?S$(t):(t instanceof IDBTransaction&&E$(t),x$(t,_$())?new Proxy(t,uy):t)}function oi(t){if(t instanceof IDBRequest)return I$(t);if(Cm.has(t))return Cm.get(t);const e=A$(t);return e!==t&&(Cm.set(t,e),tx.set(e,t)),e}const Rm=t=>tx.get(t);function b$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=oi(o);return r&&o.addEventListener("upgradeneeded",l=>{r(oi(o.result),l.oldVersion,l.newVersion,oi(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const P$=["get","getKey","getAll","getAllKeys","count"],C$=["put","add","delete","clear"],km=new Map;function qw(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(km.get(e))return km.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=C$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||P$.includes(n)))return;const i=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&l.done]))[0]};return km.set(e,i),i}T$(t=>({...t,get:(e,n,r)=>qw(e,n)||t.get(e,n,r),has:(e,n)=>!!qw(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(k$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function k$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const dy="@firebase/app",Kw="0.14.6";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const is=new ex("@firebase/app"),j$="@firebase/app-compat",D$="@firebase/analytics-compat",N$="@firebase/analytics",$$="@firebase/app-check-compat",V$="@firebase/app-check",M$="@firebase/auth",O$="@firebase/auth-compat",L$="@firebase/database",F$="@firebase/data-connect",z$="@firebase/database-compat",U$="@firebase/functions",B$="@firebase/functions-compat",G$="@firebase/installations",W$="@firebase/installations-compat",H$="@firebase/messaging",q$="@firebase/messaging-compat",K$="@firebase/performance",Q$="@firebase/performance-compat",Y$="@firebase/remote-config",J$="@firebase/remote-config-compat",X$="@firebase/storage",Z$="@firebase/storage-compat",eV="@firebase/firestore",tV="@firebase/ai",nV="@firebase/firestore-compat",rV="firebase",sV="12.6.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hy="[DEFAULT]",iV={[dy]:"fire-core",[j$]:"fire-core-compat",[N$]:"fire-analytics",[D$]:"fire-analytics-compat",[V$]:"fire-app-check",[$$]:"fire-app-check-compat",[M$]:"fire-auth",[O$]:"fire-auth-compat",[L$]:"fire-rtdb",[F$]:"fire-data-connect",[z$]:"fire-rtdb-compat",[U$]:"fire-fn",[B$]:"fire-fn-compat",[G$]:"fire-iid",[W$]:"fire-iid-compat",[H$]:"fire-fcm",[q$]:"fire-fcm-compat",[K$]:"fire-perf",[Q$]:"fire-perf-compat",[Y$]:"fire-rc",[J$]:"fire-rc-compat",[X$]:"fire-gcs",[Z$]:"fire-gcs-compat",[eV]:"fire-fst",[nV]:"fire-fst-compat",[tV]:"fire-vertex","fire-js":"fire-js",[rV]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tf=new Map,oV=new Map,fy=new Map;function Qw(t,e){try{t.container.addComponent(e)}catch(n){is.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function $a(t){const e=t.name;if(fy.has(e))return is.debug(`There were multiple attempts to register component ${e}.`),!1;fy.set(e,t);for(const n of tf.values())Qw(n,t);for(const n of oV.values())Qw(n,t);return!0}function nx(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Rn(t){return t==null?!1:t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aV={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ai=new _u("app","Firebase",aV);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lV{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new uo("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ai.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const al=sV;function JA(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:hy,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw ai.create("bad-app-name",{appName:String(s)});if(n||(n=UA()),!n)throw ai.create("no-options");const i=tf.get(s);if(i){if(ss(n,i.options)&&ss(r,i.config))return i;throw ai.create("duplicate-app",{appName:s})}const o=new p$(s);for(const l of fy.values())o.addComponent(l);const a=new lV(n,r,o);return tf.set(s,a),a}function cV(t=hy){const e=tf.get(t);if(!e&&t===hy&&UA())return JA();if(!e)throw ai.create("no-app",{appName:t});return e}function li(t,e,n){let r=iV[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),is.warn(o.join(" "));return}$a(new uo(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uV="firebase-heartbeat-database",dV=1,Yc="firebase-heartbeat-store";let jm=null;function XA(){return jm||(jm=b$(uV,dV,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Yc)}catch(n){console.warn(n)}}}}).catch(t=>{throw ai.create("idb-open",{originalErrorMessage:t.message})})),jm}async function hV(t){try{const n=(await XA()).transaction(Yc),r=await n.objectStore(Yc).get(ZA(t));return await n.done,r}catch(e){if(e instanceof ds)is.warn(e.message);else{const n=ai.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});is.warn(n.message)}}}async function Yw(t,e){try{const r=(await XA()).transaction(Yc,"readwrite");await r.objectStore(Yc).put(e,ZA(t)),await r.done}catch(n){if(n instanceof ds)is.warn(n.message);else{const r=ai.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});is.warn(r.message)}}}function ZA(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fV=1024,pV=30;class mV{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new yV(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Jw();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>pV){const o=vV(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){is.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Jw(),{heartbeatsToSend:r,unsentEntries:s}=gV(this._heartbeatsCache.heartbeats),i=LA(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return is.warn(n),""}}}function Jw(){return new Date().toISOString().substring(0,10)}function gV(t,e=fV){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Xw(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Xw(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class yV{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return KA()?r$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await hV(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Yw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Yw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Xw(t){return LA(JSON.stringify({version:2,heartbeats:t})).length}function vV(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xV(t){$a(new uo("platform-logger",e=>new R$(e),"PRIVATE")),$a(new uo("heartbeat",e=>new mV(e),"PRIVATE")),li(dy,Kw,t),li(dy,Kw,"esm2020"),li("fire-js","")}xV("");var Zw=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ci,eb;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,y){function S(){}S.prototype=y.prototype,E.F=y.prototype,E.prototype=new S,E.prototype.constructor=E,E.D=function(C,k,R){for(var P=Array(arguments.length-2),Z=2;Z<arguments.length;Z++)P[Z-2]=arguments[Z];return y.prototype[k].apply(C,P)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,y,S){S||(S=0);const C=Array(16);if(typeof y=="string")for(var k=0;k<16;++k)C[k]=y.charCodeAt(S++)|y.charCodeAt(S++)<<8|y.charCodeAt(S++)<<16|y.charCodeAt(S++)<<24;else for(k=0;k<16;++k)C[k]=y[S++]|y[S++]<<8|y[S++]<<16|y[S++]<<24;y=E.g[0],S=E.g[1],k=E.g[2];let R=E.g[3],P;P=y+(R^S&(k^R))+C[0]+3614090360&4294967295,y=S+(P<<7&4294967295|P>>>25),P=R+(k^y&(S^k))+C[1]+3905402710&4294967295,R=y+(P<<12&4294967295|P>>>20),P=k+(S^R&(y^S))+C[2]+606105819&4294967295,k=R+(P<<17&4294967295|P>>>15),P=S+(y^k&(R^y))+C[3]+3250441966&4294967295,S=k+(P<<22&4294967295|P>>>10),P=y+(R^S&(k^R))+C[4]+4118548399&4294967295,y=S+(P<<7&4294967295|P>>>25),P=R+(k^y&(S^k))+C[5]+1200080426&4294967295,R=y+(P<<12&4294967295|P>>>20),P=k+(S^R&(y^S))+C[6]+2821735955&4294967295,k=R+(P<<17&4294967295|P>>>15),P=S+(y^k&(R^y))+C[7]+4249261313&4294967295,S=k+(P<<22&4294967295|P>>>10),P=y+(R^S&(k^R))+C[8]+1770035416&4294967295,y=S+(P<<7&4294967295|P>>>25),P=R+(k^y&(S^k))+C[9]+2336552879&4294967295,R=y+(P<<12&4294967295|P>>>20),P=k+(S^R&(y^S))+C[10]+4294925233&4294967295,k=R+(P<<17&4294967295|P>>>15),P=S+(y^k&(R^y))+C[11]+2304563134&4294967295,S=k+(P<<22&4294967295|P>>>10),P=y+(R^S&(k^R))+C[12]+1804603682&4294967295,y=S+(P<<7&4294967295|P>>>25),P=R+(k^y&(S^k))+C[13]+4254626195&4294967295,R=y+(P<<12&4294967295|P>>>20),P=k+(S^R&(y^S))+C[14]+2792965006&4294967295,k=R+(P<<17&4294967295|P>>>15),P=S+(y^k&(R^y))+C[15]+1236535329&4294967295,S=k+(P<<22&4294967295|P>>>10),P=y+(k^R&(S^k))+C[1]+4129170786&4294967295,y=S+(P<<5&4294967295|P>>>27),P=R+(S^k&(y^S))+C[6]+3225465664&4294967295,R=y+(P<<9&4294967295|P>>>23),P=k+(y^S&(R^y))+C[11]+643717713&4294967295,k=R+(P<<14&4294967295|P>>>18),P=S+(R^y&(k^R))+C[0]+3921069994&4294967295,S=k+(P<<20&4294967295|P>>>12),P=y+(k^R&(S^k))+C[5]+3593408605&4294967295,y=S+(P<<5&4294967295|P>>>27),P=R+(S^k&(y^S))+C[10]+38016083&4294967295,R=y+(P<<9&4294967295|P>>>23),P=k+(y^S&(R^y))+C[15]+3634488961&4294967295,k=R+(P<<14&4294967295|P>>>18),P=S+(R^y&(k^R))+C[4]+3889429448&4294967295,S=k+(P<<20&4294967295|P>>>12),P=y+(k^R&(S^k))+C[9]+568446438&4294967295,y=S+(P<<5&4294967295|P>>>27),P=R+(S^k&(y^S))+C[14]+3275163606&4294967295,R=y+(P<<9&4294967295|P>>>23),P=k+(y^S&(R^y))+C[3]+4107603335&4294967295,k=R+(P<<14&4294967295|P>>>18),P=S+(R^y&(k^R))+C[8]+1163531501&4294967295,S=k+(P<<20&4294967295|P>>>12),P=y+(k^R&(S^k))+C[13]+2850285829&4294967295,y=S+(P<<5&4294967295|P>>>27),P=R+(S^k&(y^S))+C[2]+4243563512&4294967295,R=y+(P<<9&4294967295|P>>>23),P=k+(y^S&(R^y))+C[7]+1735328473&4294967295,k=R+(P<<14&4294967295|P>>>18),P=S+(R^y&(k^R))+C[12]+2368359562&4294967295,S=k+(P<<20&4294967295|P>>>12),P=y+(S^k^R)+C[5]+4294588738&4294967295,y=S+(P<<4&4294967295|P>>>28),P=R+(y^S^k)+C[8]+2272392833&4294967295,R=y+(P<<11&4294967295|P>>>21),P=k+(R^y^S)+C[11]+1839030562&4294967295,k=R+(P<<16&4294967295|P>>>16),P=S+(k^R^y)+C[14]+4259657740&4294967295,S=k+(P<<23&4294967295|P>>>9),P=y+(S^k^R)+C[1]+2763975236&4294967295,y=S+(P<<4&4294967295|P>>>28),P=R+(y^S^k)+C[4]+1272893353&4294967295,R=y+(P<<11&4294967295|P>>>21),P=k+(R^y^S)+C[7]+4139469664&4294967295,k=R+(P<<16&4294967295|P>>>16),P=S+(k^R^y)+C[10]+3200236656&4294967295,S=k+(P<<23&4294967295|P>>>9),P=y+(S^k^R)+C[13]+681279174&4294967295,y=S+(P<<4&4294967295|P>>>28),P=R+(y^S^k)+C[0]+3936430074&4294967295,R=y+(P<<11&4294967295|P>>>21),P=k+(R^y^S)+C[3]+3572445317&4294967295,k=R+(P<<16&4294967295|P>>>16),P=S+(k^R^y)+C[6]+76029189&4294967295,S=k+(P<<23&4294967295|P>>>9),P=y+(S^k^R)+C[9]+3654602809&4294967295,y=S+(P<<4&4294967295|P>>>28),P=R+(y^S^k)+C[12]+3873151461&4294967295,R=y+(P<<11&4294967295|P>>>21),P=k+(R^y^S)+C[15]+530742520&4294967295,k=R+(P<<16&4294967295|P>>>16),P=S+(k^R^y)+C[2]+3299628645&4294967295,S=k+(P<<23&4294967295|P>>>9),P=y+(k^(S|~R))+C[0]+4096336452&4294967295,y=S+(P<<6&4294967295|P>>>26),P=R+(S^(y|~k))+C[7]+1126891415&4294967295,R=y+(P<<10&4294967295|P>>>22),P=k+(y^(R|~S))+C[14]+2878612391&4294967295,k=R+(P<<15&4294967295|P>>>17),P=S+(R^(k|~y))+C[5]+4237533241&4294967295,S=k+(P<<21&4294967295|P>>>11),P=y+(k^(S|~R))+C[12]+1700485571&4294967295,y=S+(P<<6&4294967295|P>>>26),P=R+(S^(y|~k))+C[3]+2399980690&4294967295,R=y+(P<<10&4294967295|P>>>22),P=k+(y^(R|~S))+C[10]+4293915773&4294967295,k=R+(P<<15&4294967295|P>>>17),P=S+(R^(k|~y))+C[1]+2240044497&4294967295,S=k+(P<<21&4294967295|P>>>11),P=y+(k^(S|~R))+C[8]+1873313359&4294967295,y=S+(P<<6&4294967295|P>>>26),P=R+(S^(y|~k))+C[15]+4264355552&4294967295,R=y+(P<<10&4294967295|P>>>22),P=k+(y^(R|~S))+C[6]+2734768916&4294967295,k=R+(P<<15&4294967295|P>>>17),P=S+(R^(k|~y))+C[13]+1309151649&4294967295,S=k+(P<<21&4294967295|P>>>11),P=y+(k^(S|~R))+C[4]+4149444226&4294967295,y=S+(P<<6&4294967295|P>>>26),P=R+(S^(y|~k))+C[11]+3174756917&4294967295,R=y+(P<<10&4294967295|P>>>22),P=k+(y^(R|~S))+C[2]+718787259&4294967295,k=R+(P<<15&4294967295|P>>>17),P=S+(R^(k|~y))+C[9]+3951481745&4294967295,E.g[0]=E.g[0]+y&4294967295,E.g[1]=E.g[1]+(k+(P<<21&4294967295|P>>>11))&4294967295,E.g[2]=E.g[2]+k&4294967295,E.g[3]=E.g[3]+R&4294967295}r.prototype.v=function(E,y){y===void 0&&(y=E.length);const S=y-this.blockSize,C=this.C;let k=this.h,R=0;for(;R<y;){if(k==0)for(;R<=S;)s(this,E,R),R+=this.blockSize;if(typeof E=="string"){for(;R<y;)if(C[k++]=E.charCodeAt(R++),k==this.blockSize){s(this,C),k=0;break}}else for(;R<y;)if(C[k++]=E[R++],k==this.blockSize){s(this,C),k=0;break}}this.h=k,this.o+=y},r.prototype.A=function(){var E=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);E[0]=128;for(var y=1;y<E.length-8;++y)E[y]=0;y=this.o*8;for(var S=E.length-8;S<E.length;++S)E[S]=y&255,y/=256;for(this.v(E),E=Array(16),y=0,S=0;S<4;++S)for(let C=0;C<32;C+=8)E[y++]=this.g[S]>>>C&255;return E};function i(E,y){var S=a;return Object.prototype.hasOwnProperty.call(S,E)?S[E]:S[E]=y(E)}function o(E,y){this.h=y;const S=[];let C=!0;for(let k=E.length-1;k>=0;k--){const R=E[k]|0;C&&R==y||(S[k]=R,C=!1)}this.g=S}var a={};function l(E){return-128<=E&&E<128?i(E,function(y){return new o([y|0],y<0?-1:0)}):new o([E|0],E<0?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return f;if(E<0)return T(d(-E));const y=[];let S=1;for(let C=0;E>=S;C++)y[C]=E/S|0,S*=4294967296;return new o(y,0)}function h(E,y){if(E.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(E.charAt(0)=="-")return T(h(E.substring(1),y));if(E.indexOf("-")>=0)throw Error('number format error: interior "-" character');const S=d(Math.pow(y,8));let C=f;for(let R=0;R<E.length;R+=8){var k=Math.min(8,E.length-R);const P=parseInt(E.substring(R,R+k),y);k<8?(k=d(Math.pow(y,k)),C=C.j(k).add(d(P))):(C=C.j(S),C=C.add(d(P)))}return C}var f=l(0),m=l(1),w=l(16777216);t=o.prototype,t.m=function(){if(A(this))return-T(this).m();let E=0,y=1;for(let S=0;S<this.g.length;S++){const C=this.i(S);E+=(C>=0?C:4294967296+C)*y,y*=4294967296}return E},t.toString=function(E){if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(x(this))return"0";if(A(this))return"-"+T(this).toString(E);const y=d(Math.pow(E,6));var S=this;let C="";for(;;){const k=j(S,y).g;S=I(S,k.j(y));let R=((S.g.length>0?S.g[0]:S.h)>>>0).toString(E);if(S=k,x(S))return R+C;for(;R.length<6;)R="0"+R;C=R+C}},t.i=function(E){return E<0?0:E<this.g.length?this.g[E]:this.h};function x(E){if(E.h!=0)return!1;for(let y=0;y<E.g.length;y++)if(E.g[y]!=0)return!1;return!0}function A(E){return E.h==-1}t.l=function(E){return E=I(this,E),A(E)?-1:x(E)?0:1};function T(E){const y=E.g.length,S=[];for(let C=0;C<y;C++)S[C]=~E.g[C];return new o(S,~E.h).add(m)}t.abs=function(){return A(this)?T(this):this},t.add=function(E){const y=Math.max(this.g.length,E.g.length),S=[];let C=0;for(let k=0;k<=y;k++){let R=C+(this.i(k)&65535)+(E.i(k)&65535),P=(R>>>16)+(this.i(k)>>>16)+(E.i(k)>>>16);C=P>>>16,R&=65535,P&=65535,S[k]=P<<16|R}return new o(S,S[S.length-1]&-2147483648?-1:0)};function I(E,y){return E.add(T(y))}t.j=function(E){if(x(this)||x(E))return f;if(A(this))return A(E)?T(this).j(T(E)):T(T(this).j(E));if(A(E))return T(this.j(T(E)));if(this.l(w)<0&&E.l(w)<0)return d(this.m()*E.m());const y=this.g.length+E.g.length,S=[];for(var C=0;C<2*y;C++)S[C]=0;for(C=0;C<this.g.length;C++)for(let k=0;k<E.g.length;k++){const R=this.i(C)>>>16,P=this.i(C)&65535,Z=E.i(k)>>>16,me=E.i(k)&65535;S[2*C+2*k]+=P*me,v(S,2*C+2*k),S[2*C+2*k+1]+=R*me,v(S,2*C+2*k+1),S[2*C+2*k+1]+=P*Z,v(S,2*C+2*k+1),S[2*C+2*k+2]+=R*Z,v(S,2*C+2*k+2)}for(E=0;E<y;E++)S[E]=S[2*E+1]<<16|S[2*E];for(E=y;E<2*y;E++)S[E]=0;return new o(S,0)};function v(E,y){for(;(E[y]&65535)!=E[y];)E[y+1]+=E[y]>>>16,E[y]&=65535,y++}function _(E,y){this.g=E,this.h=y}function j(E,y){if(x(y))throw Error("division by zero");if(x(E))return new _(f,f);if(A(E))return y=j(T(E),y),new _(T(y.g),T(y.h));if(A(y))return y=j(E,T(y)),new _(T(y.g),y.h);if(E.g.length>30){if(A(E)||A(y))throw Error("slowDivide_ only works with positive integers.");for(var S=m,C=y;C.l(E)<=0;)S=$(S),C=$(C);var k=N(S,1),R=N(C,1);for(C=N(C,2),S=N(S,2);!x(C);){var P=R.add(C);P.l(E)<=0&&(k=k.add(S),R=P),C=N(C,1),S=N(S,1)}return y=I(E,k.j(y)),new _(k,y)}for(k=f;E.l(y)>=0;){for(S=Math.max(1,Math.floor(E.m()/y.m())),C=Math.ceil(Math.log(S)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),R=d(S),P=R.j(y);A(P)||P.l(E)>0;)S-=C,R=d(S),P=R.j(y);x(R)&&(R=m),k=k.add(R),E=I(E,P)}return new _(k,E)}t.B=function(E){return j(this,E).h},t.and=function(E){const y=Math.max(this.g.length,E.g.length),S=[];for(let C=0;C<y;C++)S[C]=this.i(C)&E.i(C);return new o(S,this.h&E.h)},t.or=function(E){const y=Math.max(this.g.length,E.g.length),S=[];for(let C=0;C<y;C++)S[C]=this.i(C)|E.i(C);return new o(S,this.h|E.h)},t.xor=function(E){const y=Math.max(this.g.length,E.g.length),S=[];for(let C=0;C<y;C++)S[C]=this.i(C)^E.i(C);return new o(S,this.h^E.h)};function $(E){const y=E.g.length+1,S=[];for(let C=0;C<y;C++)S[C]=E.i(C)<<1|E.i(C-1)>>>31;return new o(S,E.h)}function N(E,y){const S=y>>5;y%=32;const C=E.g.length-S,k=[];for(let R=0;R<C;R++)k[R]=y>0?E.i(R+S)>>>y|E.i(R+S+1)<<32-y:E.i(R+S);return new o(k,E.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,eb=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,ci=o}).apply(typeof Zw<"u"?Zw:typeof self<"u"?self:typeof window<"u"?window:{});var vd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var tb,tc,nb,lh,py,rb,sb,ib;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof vd=="object"&&vd];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var b=0;b<u.length-1;b++){var L=u[b];if(!(L in g))break e;g=g[L]}u=u[u.length-1],b=g[u],p=p(b),p!=b&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],b;for(b in p)Object.prototype.hasOwnProperty.call(p,b)&&g.push([b,p[b]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function l(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=l,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var b=g.slice();return b.push.apply(b,arguments),u.apply(this,b)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(b,L,F){for(var Y=Array(arguments.length-2),we=2;we<arguments.length;we++)Y[we-2]=arguments[we];return p.prototype[L].apply(b,Y)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){const p=u.length;if(p>0){const g=Array(p);for(let b=0;b<p;b++)g[b]=u[b];return g}return[]}function x(u,p){for(let b=1;b<arguments.length;b++){const L=arguments[b];var g=typeof L;if(g=g!="object"?g:L?Array.isArray(L)?"array":g:"null",g=="array"||g=="object"&&typeof L.length=="number"){g=u.length||0;const F=L.length||0;u.length=g+F;for(let Y=0;Y<F;Y++)u[g+Y]=L[Y]}else u.push(L)}}class A{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function T(u){o.setTimeout(()=>{throw u},0)}function I(){var u=E;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class v{constructor(){this.h=this.g=null}add(p,g){const b=_.get();b.set(p,g),this.h?this.h.next=b:this.g=b,this.h=b}}var _=new A(()=>new j,u=>u.reset());class j{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let $,N=!1,E=new v,y=()=>{const u=Promise.resolve(void 0);$=()=>{u.then(S)}};function S(){for(var u;u=I();){try{u.h.call(u.g)}catch(g){T(g)}var p=_;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}N=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var R=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function P(u){return/^[\s\xa0]*$/.test(u)}function Z(u,p){k.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(Z,k),Z.prototype.init=function(u,p){const g=this.type=u.type,b=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,b?(this.clientX=b.clientX!==void 0?b.clientX:b.pageX,this.clientY=b.clientY!==void 0?b.clientY:b.pageY,this.screenX=b.screenX||0,this.screenY=b.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&Z.Z.h.call(this)},Z.prototype.h=function(){Z.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var me="closure_listenable_"+(Math.random()*1e6|0),ge=0;function Ue(u,p,g,b,L){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!b,this.ha=L,this.key=++ge,this.da=this.fa=!1}function H(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function ee(u,p,g){for(const b in u)p.call(g,u[b],b,u)}function ie(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function ye(u){const p={};for(const g in u)p[g]=u[g];return p}const ce="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function He(u,p){let g,b;for(let L=1;L<arguments.length;L++){b=arguments[L];for(g in b)u[g]=b[g];for(let F=0;F<ce.length;F++)g=ce[F],Object.prototype.hasOwnProperty.call(b,g)&&(u[g]=b[g])}}function Ae(u){this.src=u,this.g={},this.h=0}Ae.prototype.add=function(u,p,g,b,L){const F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);const Y=M(u,p,b,L);return Y>-1?(p=u[Y],g||(p.fa=!1)):(p=new Ue(p,this.src,F,!!b,L),p.fa=g,u.push(p)),p};function Be(u,p){const g=p.type;if(g in u.g){var b=u.g[g],L=Array.prototype.indexOf.call(b,p,void 0),F;(F=L>=0)&&Array.prototype.splice.call(b,L,1),F&&(H(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function M(u,p,g,b){for(let L=0;L<u.length;++L){const F=u[L];if(!F.da&&F.listener==p&&F.capture==!!g&&F.ha==b)return L}return-1}var ue="closure_lm_"+(Math.random()*1e6|0),_e={};function ft(u,p,g,b,L){if(Array.isArray(p)){for(let F=0;F<p.length;F++)ft(u,p[F],g,b,L);return null}return g=Le(g),u&&u[me]?u.J(p,g,a(b)?!!b.capture:!1,L):K(u,p,g,!1,b,L)}function K(u,p,g,b,L,F){if(!p)throw Error("Invalid event type");const Y=a(L)?!!L.capture:!!L;let we=Wt(u);if(we||(u[ue]=we=new Ae(u)),g=we.add(p,g,b,Y,F),g.proxy)return g;if(b=z(),g.proxy=b,b.src=u,b.listener=g,u.addEventListener)R||(L=Y),L===void 0&&(L=!1),u.addEventListener(p.toString(),b,L);else if(u.attachEvent)u.attachEvent(Ge(p.toString()),b);else if(u.addListener&&u.removeListener)u.addListener(b);else throw Error("addEventListener and attachEvent are unavailable.");return g}function z(){function u(g){return p.call(u.src,u.listener,g)}const p=jt;return u}function G(u,p,g,b,L){if(Array.isArray(p))for(var F=0;F<p.length;F++)G(u,p[F],g,b,L);else b=a(b)?!!b.capture:!!b,g=Le(g),u&&u[me]?(u=u.i,F=String(p).toString(),F in u.g&&(p=u.g[F],g=M(p,g,b,L),g>-1&&(H(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[F],u.h--)))):u&&(u=Wt(u))&&(p=u.g[p.toString()],u=-1,p&&(u=M(p,g,b,L)),(g=u>-1?p[u]:null)&&he(g))}function he(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[me])Be(p.i,u);else{var g=u.type,b=u.proxy;p.removeEventListener?p.removeEventListener(g,b,u.capture):p.detachEvent?p.detachEvent(Ge(g),b):p.addListener&&p.removeListener&&p.removeListener(b),(g=Wt(p))?(Be(g,u),g.h==0&&(g.src=null,p[ue]=null)):H(u)}}}function Ge(u){return u in _e?_e[u]:_e[u]="on"+u}function jt(u,p){if(u.da)u=!0;else{p=new Z(p,this);const g=u.listener,b=u.ha||u.src;u.fa&&he(u),u=g.call(b,p)}return u}function Wt(u){return u=u[ue],u instanceof Ae?u:null}var Ne="__closure_events_fn_"+(Math.random()*1e9>>>0);function Le(u){return typeof u=="function"?u:(u[Ne]||(u[Ne]=function(p){return u.handleEvent(p)}),u[Ne])}function Re(){C.call(this),this.i=new Ae(this),this.M=this,this.G=null}f(Re,C),Re.prototype[me]=!0,Re.prototype.removeEventListener=function(u,p,g,b){G(this,u,p,g,b)};function vt(u,p){var g,b=u.G;if(b)for(g=[];b;b=b.G)g.push(b);if(u=u.M,b=p.type||p,typeof p=="string")p=new k(p,u);else if(p instanceof k)p.target=p.target||u;else{var L=p;p=new k(b,u),He(p,L)}L=!0;let F,Y;if(g)for(Y=g.length-1;Y>=0;Y--)F=p.g=g[Y],L=Ci(F,b,!0,p)&&L;if(F=p.g=u,L=Ci(F,b,!0,p)&&L,L=Ci(F,b,!1,p)&&L,g)for(Y=0;Y<g.length;Y++)F=p.g=g[Y],L=Ci(F,b,!1,p)&&L}Re.prototype.N=function(){if(Re.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let b=0;b<g.length;b++)H(g[b]);delete u.g[p],u.h--}}this.G=null},Re.prototype.J=function(u,p,g,b){return this.i.add(String(u),p,!1,g,b)},Re.prototype.K=function(u,p,g,b){return this.i.add(String(u),p,!0,g,b)};function Ci(u,p,g,b){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let L=!0;for(let F=0;F<p.length;++F){const Y=p[F];if(Y&&!Y.da&&Y.capture==g){const we=Y.listener,At=Y.ha||Y.src;Y.fa&&Be(u.i,Y),L=we.call(At,b)!==!1&&L}}return L&&!b.defaultPrevented}function Lu(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function _l(u){u.g=Lu(()=>{u.g=null,u.i&&(u.i=!1,_l(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Np extends C{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:_l(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function vs(u){C.call(this),this.h=u,this.g={}}f(vs,C);var wl=[];function Fu(u){ee(u.g,function(p,g){this.g.hasOwnProperty(g)&&he(p)},u),u.g={}}vs.prototype.N=function(){vs.Z.N.call(this),Fu(this)},vs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Il=o.JSON.stringify,$p=o.JSON.parse,Vp=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function zu(){}function Ro(){}var Ri={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function xs(){k.call(this,"d")}f(xs,k);function yr(){k.call(this,"c")}f(yr,k);var vr={},Zn=null;function _s(){return Zn=Zn||new Re}vr.Ia="serverreachability";function Uu(u){k.call(this,vr.Ia,u)}f(Uu,k);function U(u){const p=_s();vt(p,new Uu(p))}vr.STAT_EVENT="statevent";function ne(u,p){k.call(this,vr.STAT_EVENT,u),this.stat=p}f(ne,k);function oe(u){const p=_s();vt(p,new ne(p,u))}vr.Ja="timingevent";function je(u,p){k.call(this,vr.Ja,u),this.size=p}f(je,k);function En(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Un(){this.g=!0}Un.prototype.ua=function(){this.g=!1};function OR(u,p,g,b,L,F){u.info(function(){if(u.g)if(F){var Y="",we=F.split("&");for(let We=0;We<we.length;We++){var At=we[We].split("=");if(At.length>1){const Dt=At[0];At=At[1];const _r=Dt.split("_");Y=_r.length>=2&&_r[1]=="type"?Y+(Dt+"="+At+"&"):Y+(Dt+"=redacted&")}}}else Y=null;else Y=F;return"XMLHTTP REQ ("+b+") [attempt "+L+"]: "+p+`
`+g+`
`+Y})}function LR(u,p,g,b,L,F,Y){u.info(function(){return"XMLHTTP RESP ("+b+") [ attempt "+L+"]: "+p+`
`+g+`
`+F+" "+Y})}function ko(u,p,g,b){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+zR(u,g)+(b?" "+b:"")})}function FR(u,p){u.info(function(){return"TIMEOUT: "+p})}Un.prototype.info=function(){};function zR(u,p){if(!u.g)return p;if(!p)return null;try{const F=JSON.parse(p);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var g=F[u];if(!(g.length<2)){var b=g[1];if(Array.isArray(b)&&!(b.length<1)){var L=b[0];if(L!="noop"&&L!="stop"&&L!="close")for(let Y=1;Y<b.length;Y++)b[Y]=""}}}}return Il(F)}catch{return p}}var Bu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},A_={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},b_;function Mp(){}f(Mp,zu),Mp.prototype.g=function(){return new XMLHttpRequest},b_=new Mp;function El(u){return encodeURIComponent(String(u))}function UR(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function ws(u,p,g,b){this.j=u,this.i=p,this.l=g,this.S=b||1,this.V=new vs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new P_}function P_(){this.i=null,this.g="",this.h=!1}var C_={},Op={};function Lp(u,p,g){u.M=1,u.A=Wu(xr(p)),u.u=g,u.R=!0,R_(u,null)}function R_(u,p){u.F=Date.now(),Gu(u),u.B=xr(u.A);var g=u.B,b=u.S;Array.isArray(b)||(b=[String(b)]),B_(g.i,"t",b),u.C=0,g=u.j.L,u.h=new P_,u.g=a0(u.j,g?p:null,!u.u),u.P>0&&(u.O=new Np(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,b=u.ba;var L="readystatechange";Array.isArray(L)||(L&&(wl[0]=L.toString()),L=wl);for(let F=0;F<L.length;F++){const Y=ft(g,L[F],b||p.handleEvent,!1,p.h||p);if(!Y)break;p.g[Y.key]=Y}p=u.J?ye(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),U(),OR(u.i,u.v,u.B,u.l,u.S,u.u)}ws.prototype.ba=function(u){u=u.target;const p=this.O;p&&Ts(u)==3?p.j():this.Y(u)},ws.prototype.Y=function(u){try{if(u==this.g)e:{const we=Ts(this.g),At=this.g.ya(),We=this.g.ca();if(!(we<3)&&(we!=3||this.g&&(this.h.h||this.g.la()||Y_(this.g)))){this.K||we!=4||At==7||(At==8||We<=0?U(3):U(2)),Fp(this);var p=this.g.ca();this.X=p;var g=BR(this);if(this.o=p==200,LR(this.i,this.v,this.B,this.l,this.S,we,p),this.o){if(this.U&&!this.L){t:{if(this.g){var b,L=this.g;if((b=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!P(b)){var F=b;break t}}F=null}if(u=F)ko(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,zp(this,u);else{this.o=!1,this.m=3,oe(12),ki(this),Tl(this);break e}}if(this.R){u=!0;let Dt;for(;!this.K&&this.C<g.length;)if(Dt=GR(this,g),Dt==Op){we==4&&(this.m=4,oe(14),u=!1),ko(this.i,this.l,null,"[Incomplete Response]");break}else if(Dt==C_){this.m=4,oe(15),ko(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else ko(this.i,this.l,Dt,null),zp(this,Dt);if(k_(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),we!=4||g.length!=0||this.h.h||(this.m=1,oe(16),u=!1),this.o=this.o&&u,!u)ko(this.i,this.l,g,"[Invalid Chunked Response]"),ki(this),Tl(this);else if(g.length>0&&!this.W){this.W=!0;var Y=this.j;Y.g==this&&Y.aa&&!Y.P&&(Y.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),Qp(Y),Y.P=!0,oe(11))}}else ko(this.i,this.l,g,null),zp(this,g);we==4&&ki(this),this.o&&!this.K&&(we==4?r0(this.j,this):(this.o=!1,Gu(this)))}else sk(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,oe(12)):(this.m=0,oe(13)),ki(this),Tl(this)}}}catch{}finally{}};function BR(u){if(!k_(u))return u.g.la();const p=Y_(u.g);if(p==="")return"";let g="";const b=p.length,L=Ts(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return ki(u),Tl(u),"";u.h.i=new o.TextDecoder}for(let F=0;F<b;F++)u.h.h=!0,g+=u.h.i.decode(p[F],{stream:!(L&&F==b-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function k_(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function GR(u,p){var g=u.C,b=p.indexOf(`
`,g);return b==-1?Op:(g=Number(p.substring(g,b)),isNaN(g)?C_:(b+=1,b+g>p.length?Op:(p=p.slice(b,b+g),u.C=b+g,p)))}ws.prototype.cancel=function(){this.K=!0,ki(this)};function Gu(u){u.T=Date.now()+u.H,j_(u,u.H)}function j_(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=En(d(u.aa,u),p)}function Fp(u){u.D&&(o.clearTimeout(u.D),u.D=null)}ws.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(FR(this.i,this.B),this.M!=2&&(U(),oe(17)),ki(this),this.m=2,Tl(this)):j_(this,this.T-u)};function Tl(u){u.j.I==0||u.K||r0(u.j,u)}function ki(u){Fp(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Fu(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function zp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||Up(g.h,u))){if(!u.L&&Up(g.h,u)&&g.I==3){try{var b=g.Ba.g.parse(p)}catch{b=null}if(Array.isArray(b)&&b.length==3){var L=b;if(L[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)Yu(g),Ku(g);else break e;Kp(g),oe(18)}}else g.xa=L[1],0<g.xa-g.K&&L[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=En(d(g.Va,g),6e3));$_(g.h)<=1&&g.ta&&(g.ta=void 0)}else Di(g,11)}else if((u.L||g.g==u)&&Yu(g),!P(p))for(L=g.Ba.g.parse(p),p=0;p<L.length;p++){let We=L[p];const Dt=We[0];if(!(Dt<=g.K))if(g.K=Dt,We=We[1],g.I==2)if(We[0]=="c"){g.M=We[1],g.ba=We[2];const _r=We[3];_r!=null&&(g.ka=_r,g.j.info("VER="+g.ka));const Ni=We[4];Ni!=null&&(g.za=Ni,g.j.info("SVER="+g.za));const Ss=We[5];Ss!=null&&typeof Ss=="number"&&Ss>0&&(b=1.5*Ss,g.O=b,g.j.info("backChannelRequestTimeoutMs_="+b)),b=g;const As=u.g;if(As){const Xu=As.g?As.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Xu){var F=b.h;F.g||Xu.indexOf("spdy")==-1&&Xu.indexOf("quic")==-1&&Xu.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(Bp(F,F.h),F.h=null))}if(b.G){const Yp=As.g?As.g.getResponseHeader("X-HTTP-Session-Id"):null;Yp&&(b.wa=Yp,Qe(b.J,b.G,Yp))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),b=g;var Y=u;if(b.na=o0(b,b.L?b.ba:null,b.W),Y.L){V_(b.h,Y);var we=Y,At=b.O;At&&(we.H=At),we.D&&(Fp(we),Gu(we)),b.g=Y}else t0(b);g.i.length>0&&Qu(g)}else We[0]!="stop"&&We[0]!="close"||Di(g,7);else g.I==3&&(We[0]=="stop"||We[0]=="close"?We[0]=="stop"?Di(g,7):qp(g):We[0]!="noop"&&g.l&&g.l.qa(We),g.A=0)}}U(4)}catch{}}var WR=class{constructor(u,p){this.g=u,this.map=p}};function D_(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function N_(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function $_(u){return u.h?1:u.g?u.g.size:0}function Up(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function Bp(u,p){u.g?u.g.add(p):u.h=p}function V_(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}D_.prototype.cancel=function(){if(this.i=M_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function M_(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return w(u.i)}var O_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function HR(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const b=u[g].indexOf("=");let L,F=null;b>=0?(L=u[g].substring(0,b),F=u[g].substring(b+1)):L=u[g],p(L,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function Is(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof Is?(this.l=u.l,Sl(this,u.j),this.o=u.o,this.g=u.g,Al(this,u.u),this.h=u.h,Gp(this,G_(u.i)),this.m=u.m):u&&(p=String(u).match(O_))?(this.l=!1,Sl(this,p[1]||"",!0),this.o=bl(p[2]||""),this.g=bl(p[3]||"",!0),Al(this,p[4]),this.h=bl(p[5]||"",!0),Gp(this,p[6]||"",!0),this.m=bl(p[7]||"")):(this.l=!1,this.i=new Cl(null,this.l))}Is.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Pl(p,L_,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Pl(p,L_,!0),"@"),u.push(El(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Pl(g,g.charAt(0)=="/"?QR:KR,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Pl(g,JR)),u.join("")},Is.prototype.resolve=function(u){const p=xr(this);let g=!!u.j;g?Sl(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var b=u.h;if(g)Al(p,u.u);else if(g=!!u.h){if(b.charAt(0)!="/")if(this.g&&!this.h)b="/"+b;else{var L=p.h.lastIndexOf("/");L!=-1&&(b=p.h.slice(0,L+1)+b)}if(L=b,L==".."||L==".")b="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){b=L.lastIndexOf("/",0)==0,L=L.split("/");const F=[];for(let Y=0;Y<L.length;){const we=L[Y++];we=="."?b&&Y==L.length&&F.push(""):we==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),b&&Y==L.length&&F.push("")):(F.push(we),b=!0)}b=F.join("/")}else b=L}return g?p.h=b:g=u.i.toString()!=="",g?Gp(p,G_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function xr(u){return new Is(u)}function Sl(u,p,g){u.j=g?bl(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Al(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Gp(u,p,g){p instanceof Cl?(u.i=p,XR(u.i,u.l)):(g||(p=Pl(p,YR)),u.i=new Cl(p,u.l))}function Qe(u,p,g){u.i.set(p,g)}function Wu(u){return Qe(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function bl(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Pl(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,qR),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function qR(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var L_=/[#\/\?@]/g,KR=/[#\?:]/g,QR=/[#\?]/g,YR=/[#\?@]/g,JR=/#/g;function Cl(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function ji(u){u.g||(u.g=new Map,u.h=0,u.i&&HR(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=Cl.prototype,t.add=function(u,p){ji(this),this.i=null,u=jo(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function F_(u,p){ji(u),p=jo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function z_(u,p){return ji(u),p=jo(u,p),u.g.has(p)}t.forEach=function(u,p){ji(this),this.g.forEach(function(g,b){g.forEach(function(L){u.call(p,L,b,this)},this)},this)};function U_(u,p){ji(u);let g=[];if(typeof p=="string")z_(u,p)&&(g=g.concat(u.g.get(jo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return ji(this),this.i=null,u=jo(this,u),z_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=U_(this,u),u.length>0?String(u[0]):p):p};function B_(u,p,g){F_(u,p),g.length>0&&(u.i=null,u.g.set(jo(u,p),w(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let b=0;b<p.length;b++){var g=p[b];const L=El(g);g=U_(this,g);for(let F=0;F<g.length;F++){let Y=L;g[F]!==""&&(Y+="="+El(g[F])),u.push(Y)}}return this.i=u.join("&")};function G_(u){const p=new Cl;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function jo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function XR(u,p){p&&!u.j&&(ji(u),u.i=null,u.g.forEach(function(g,b){const L=b.toLowerCase();b!=L&&(F_(this,b),B_(this,L,g))},u)),u.j=p}function ZR(u,p){const g=new Un;if(o.Image){const b=new Image;b.onload=h(Es,g,"TestLoadImage: loaded",!0,p,b),b.onerror=h(Es,g,"TestLoadImage: error",!1,p,b),b.onabort=h(Es,g,"TestLoadImage: abort",!1,p,b),b.ontimeout=h(Es,g,"TestLoadImage: timeout",!1,p,b),o.setTimeout(function(){b.ontimeout&&b.ontimeout()},1e4),b.src=u}else p(!1)}function ek(u,p){const g=new Un,b=new AbortController,L=setTimeout(()=>{b.abort(),Es(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:b.signal}).then(F=>{clearTimeout(L),F.ok?Es(g,"TestPingServer: ok",!0,p):Es(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(L),Es(g,"TestPingServer: error",!1,p)})}function Es(u,p,g,b,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),b(g)}catch{}}function tk(){this.g=new Vp}function Wp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Wp,zu),Wp.prototype.g=function(){return new Hu(this.i,this.h)};function Hu(u,p){Re.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Hu,Re),t=Hu.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,kl(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Rl(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,kl(this)),this.g&&(this.readyState=3,kl(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;W_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function W_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Rl(this):kl(this),this.readyState==3&&W_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Rl(this))},t.Na=function(u){this.g&&(this.response=u,Rl(this))},t.ga=function(){this.g&&Rl(this)};function Rl(u){u.readyState=4,u.l=null,u.j=null,u.B=null,kl(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function kl(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Hu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function H_(u){let p="";return ee(u,function(g,b){p+=b,p+=":",p+=g,p+=`\r
`}),p}function Hp(u,p,g){e:{for(b in g){var b=!1;break e}b=!0}b||(g=H_(g),typeof u=="string"?g!=null&&El(g):Qe(u,p,g))}function ut(u){Re.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(ut,Re);var nk=/^https?$/i,rk=["POST","PUT"];t=ut.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,b){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():b_.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(F){q_(this,F);return}if(u=g||"",g=new Map(this.headers),b)if(Object.getPrototypeOf(b)===Object.prototype)for(var L in b)g.set(L,b[L]);else if(typeof b.keys=="function"&&typeof b.get=="function")for(const F of b.keys())g.set(F,b.get(F));else throw Error("Unknown input type for opt_headers: "+String(b));b=Array.from(g.keys()).find(F=>F.toLowerCase()=="content-type"),L=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(rk,p,void 0)>=0)||b||L||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[F,Y]of g)this.g.setRequestHeader(F,Y);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){q_(this,F)}};function q_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,K_(u),qu(u)}function K_(u){u.A||(u.A=!0,vt(u,"complete"),vt(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,vt(this,"complete"),vt(this,"abort"),qu(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),qu(this,!0)),ut.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?Q_(this):this.Xa())},t.Xa=function(){Q_(this)};function Q_(u){if(u.h&&typeof i<"u"){if(u.v&&Ts(u)==4)setTimeout(u.Ca.bind(u),0);else if(vt(u,"readystatechange"),Ts(u)==4){u.h=!1;try{const F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var b;if(b=F===0){let Y=String(u.D).match(O_)[1]||null;!Y&&o.self&&o.self.location&&(Y=o.self.location.protocol.slice(0,-1)),b=!nk.test(Y?Y.toLowerCase():"")}g=b}if(g)vt(u,"complete"),vt(u,"success");else{u.o=6;try{var L=Ts(u)>2?u.g.statusText:""}catch{L=""}u.l=L+" ["+u.ca()+"]",K_(u)}}finally{qu(u)}}}}function qu(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||vt(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Ts(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Ts(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),$p(p)}};function Y_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function sk(u){const p={};u=(u.g&&Ts(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let b=0;b<u.length;b++){if(P(u[b]))continue;var g=UR(u[b]);const L=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const F=p[L]||[];p[L]=F,F.push(g)}ie(p,function(b){return b.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function jl(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function J_(u){this.za=0,this.i=[],this.j=new Un,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=jl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=jl("baseRetryDelayMs",5e3,u),this.Za=jl("retryDelaySeedMs",1e4,u),this.Ta=jl("forwardChannelMaxRetries",2,u),this.va=jl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new D_(u&&u.concurrentRequestLimit),this.Ba=new tk,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=J_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,b){oe(0),this.W=u,this.H=p||{},g&&b!==void 0&&(this.H.OSID=g,this.H.OAID=b),this.F=this.X,this.J=o0(this,null,this.W),Qu(this)};function qp(u){if(X_(u),u.I==3){var p=u.V++,g=xr(u.J);if(Qe(g,"SID",u.M),Qe(g,"RID",p),Qe(g,"TYPE","terminate"),Dl(u,g),p=new ws(u,u.j,p),p.M=2,p.A=Wu(xr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=a0(p.j,null),p.g.ea(p.A)),p.F=Date.now(),Gu(p)}i0(u)}function Ku(u){u.g&&(Qp(u),u.g.cancel(),u.g=null)}function X_(u){Ku(u),u.v&&(o.clearTimeout(u.v),u.v=null),Yu(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function Qu(u){if(!N_(u.h)&&!u.m){u.m=!0;var p=u.Ea;$||y(),N||($(),N=!0),E.add(p,u),u.D=0}}function ik(u,p){return $_(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=En(d(u.Ea,u,p),s0(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const L=new ws(this,this.j,u);let F=this.o;if(this.U&&(F?(F=ye(F),He(F,this.U)):F=this.U),this.u!==null||this.R||(L.J=F,F=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var b=this.i[g];if("__data__"in b.map&&(b=b.map.__data__,typeof b=="string")){b=b.length;break t}b=void 0}if(b===void 0)break;if(p+=b,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=e0(this,L,p),g=xr(this.J),Qe(g,"RID",u),Qe(g,"CVER",22),this.G&&Qe(g,"X-HTTP-Session-Id",this.G),Dl(this,g),F&&(this.R?p="headers="+El(H_(F))+"&"+p:this.u&&Hp(g,this.u,F)),Bp(this.h,L),this.Ra&&Qe(g,"TYPE","init"),this.S?(Qe(g,"$req",p),Qe(g,"SID","null"),L.U=!0,Lp(L,g,null)):Lp(L,g,p),this.I=2}}else this.I==3&&(u?Z_(this,u):this.i.length==0||N_(this.h)||Z_(this))};function Z_(u,p){var g;p?g=p.l:g=u.V++;const b=xr(u.J);Qe(b,"SID",u.M),Qe(b,"RID",g),Qe(b,"AID",u.K),Dl(u,b),u.u&&u.o&&Hp(b,u.u,u.o),g=new ws(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=e0(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Bp(u.h,g),Lp(g,b,p)}function Dl(u,p){u.H&&ee(u.H,function(g,b){Qe(p,b,g)}),u.l&&ee({},function(g,b){Qe(p,b,g)})}function e0(u,p,g){g=Math.min(u.i.length,g);const b=u.l?d(u.l.Ka,u.l,u):null;e:{var L=u.i;let we=-1;for(;;){const At=["count="+g];we==-1?g>0?(we=L[0].g,At.push("ofs="+we)):we=0:At.push("ofs="+we);let We=!0;for(let Dt=0;Dt<g;Dt++){var F=L[Dt].g;const _r=L[Dt].map;if(F-=we,F<0)we=Math.max(0,L[Dt].g-100),We=!1;else try{F="req"+F+"_"||"";try{var Y=_r instanceof Map?_r:Object.entries(_r);for(const[Ni,Ss]of Y){let As=Ss;a(Ss)&&(As=Il(Ss)),At.push(F+Ni+"="+encodeURIComponent(As))}}catch(Ni){throw At.push(F+"type="+encodeURIComponent("_badmap")),Ni}}catch{b&&b(_r)}}if(We){Y=At.join("&");break e}}Y=void 0}return u=u.i.splice(0,g),p.G=u,Y}function t0(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;$||y(),N||($(),N=!0),E.add(p,u),u.A=0}}function Kp(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=En(d(u.Da,u),s0(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,n0(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=En(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,oe(10),Ku(this),n0(this))};function Qp(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function n0(u){u.g=new ws(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=xr(u.na);Qe(p,"RID","rpc"),Qe(p,"SID",u.M),Qe(p,"AID",u.K),Qe(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&Qe(p,"TO",u.ia),Qe(p,"TYPE","xmlhttp"),Dl(u,p),u.u&&u.o&&Hp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=Wu(xr(p)),g.u=null,g.R=!0,R_(g,u)}t.Va=function(){this.C!=null&&(this.C=null,Ku(this),Kp(this),oe(19))};function Yu(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function r0(u,p){var g=null;if(u.g==p){Yu(u),Qp(u),u.g=null;var b=2}else if(Up(u.h,p))g=p.G,V_(u.h,p),b=1;else return;if(u.I!=0){if(p.o)if(b==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var L=u.D;b=_s(),vt(b,new je(b,g)),Qu(u)}else t0(u);else if(L=p.m,L==3||L==0&&p.X>0||!(b==1&&ik(u,p)||b==2&&Kp(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),L){case 1:Di(u,5);break;case 4:Di(u,10);break;case 3:Di(u,6);break;default:Di(u,2)}}}function s0(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Di(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),b=u.Ua;const L=!b;b=new Is(b||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Sl(b,"https"),Wu(b),L?ZR(b.toString(),g):ek(b.toString(),g)}else oe(2);u.I=0,u.l&&u.l.pa(p),i0(u),X_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),oe(2)):(this.j.info("Failed to ping google.com"),oe(1))};function i0(u){if(u.I=0,u.ja=[],u.l){const p=M_(u.h);(p.length!=0||u.i.length!=0)&&(x(u.ja,p),x(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function o0(u,p,g){var b=g instanceof Is?xr(g):new Is(g);if(b.g!="")p&&(b.g=p+"."+b.g),Al(b,b.u);else{var L=o.location;b=L.protocol,p=p?p+"."+L.hostname:L.hostname,L=+L.port;const F=new Is(null);b&&Sl(F,b),p&&(F.g=p),L&&Al(F,L),g&&(F.h=g),b=F}return g=u.G,p=u.wa,g&&p&&Qe(b,g,p),Qe(b,"VER",u.ka),Dl(u,b),b}function a0(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new ut(new Wp({ab:g})):new ut(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function l0(){}t=l0.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Ju(){}Ju.prototype.g=function(u,p){return new Tn(u,p)};function Tn(u,p){Re.call(this),this.g=new J_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!P(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!P(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Do(this)}f(Tn,Re),Tn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Tn.prototype.close=function(){qp(this.g)},Tn.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=Il(u),u=g);p.i.push(new WR(p.Ya++,u)),p.I==3&&Qu(p)},Tn.prototype.N=function(){this.g.l=null,delete this.j,qp(this.g),delete this.g,Tn.Z.N.call(this)};function c0(u){xs.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(c0,xs);function u0(){yr.call(this),this.status=1}f(u0,yr);function Do(u){this.g=u}f(Do,l0),Do.prototype.ra=function(){vt(this.g,"a")},Do.prototype.qa=function(u){vt(this.g,new c0(u))},Do.prototype.pa=function(u){vt(this.g,new u0)},Do.prototype.oa=function(){vt(this.g,"b")},Ju.prototype.createWebChannel=Ju.prototype.g,Tn.prototype.send=Tn.prototype.o,Tn.prototype.open=Tn.prototype.m,Tn.prototype.close=Tn.prototype.close,ib=function(){return new Ju},sb=function(){return _s()},rb=vr,py={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Bu.NO_ERROR=0,Bu.TIMEOUT=8,Bu.HTTP_ERROR=6,lh=Bu,A_.COMPLETE="complete",nb=A_,Ro.EventType=Ri,Ri.OPEN="a",Ri.CLOSE="b",Ri.ERROR="c",Ri.MESSAGE="d",Re.prototype.listen=Re.prototype.J,tc=Ro,ut.prototype.listenOnce=ut.prototype.K,ut.prototype.getLastError=ut.prototype.Ha,ut.prototype.getLastErrorCode=ut.prototype.ya,ut.prototype.getStatus=ut.prototype.ca,ut.prototype.getResponseJson=ut.prototype.La,ut.prototype.getResponseText=ut.prototype.la,ut.prototype.send=ut.prototype.ea,ut.prototype.setWithCredentials=ut.prototype.Fa,tb=ut}).apply(typeof vd<"u"?vd:typeof self<"u"?self:typeof window<"u"?window:{});const e1="@firebase/firestore",t1="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Qt.UNAUTHENTICATED=new Qt(null),Qt.GOOGLE_CREDENTIALS=new Qt("google-credentials-uid"),Qt.FIRST_PARTY=new Qt("first-party-uid"),Qt.MOCK_USER=new Qt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ll="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ho=new ex("@firebase/firestore");function Ho(){return ho.logLevel}function W(t,...e){if(ho.logLevel<=Se.DEBUG){const n=e.map(rx);ho.debug(`Firestore (${ll}): ${t}`,...n)}}function mt(t,...e){if(ho.logLevel<=Se.ERROR){const n=e.map(rx);ho.error(`Firestore (${ll}): ${t}`,...n)}}function Jc(t,...e){if(ho.logLevel<=Se.WARN){const n=e.map(rx);ho.warn(`Firestore (${ll}): ${t}`,...n)}}function rx(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
* You may obtain a copy of the License at
*
*   http://www.apache.org/licenses/LICENSE-2.0
*
* Unless required by applicable law or agreed to in writing, software
* distributed under the License is distributed on an "AS IS" BASIS,
* WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
* See the License for the specific language governing permissions and
* limitations under the License.
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,ob(t,r,n)}function ob(t,e,n){let r=`FIRESTORE (${ll}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw mt(r),new Error(r)}function se(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||ob(e,s,r)}function re(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Q extends ds{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fr{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _V{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class wV{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Qt.UNAUTHENTICATED))}shutdown(){}}class IV{constructor(e){this.t=e,this.currentUser=Qt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){se(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,n(l)):Promise.resolve();let i=new fr;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new fr,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},a=l=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new fr)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(se(typeof r.accessToken=="string",31837,{l:r}),new _V(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return se(e===null||typeof e=="string",2055,{h:e}),new Qt(e)}}class EV{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Qt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class TV{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new EV(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Qt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class n1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class SV{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Rn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){se(this.o===void 0,3512);const r=i=>{i.error!=null&&W("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,W("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new n1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(se(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new n1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AV(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sx{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=AV(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function pe(t,e){return t<e?-1:t>e?1:0}function my(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Dm(s)===Dm(i)?pe(s,i):Dm(s)?1:-1}return pe(t.length,e.length)}const bV=55296,PV=57343;function Dm(t){const e=t.charCodeAt(0);return e>=bV&&e<=PV}function Va(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function ab(t){return t+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const r1="__name__";class Er{constructor(e,n,r){n===void 0?n=0:n>e.length&&X(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&X(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Er.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Er?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Er.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return pe(e.length,n.length)}static compareSegments(e,n){const r=Er.isNumericId(e),s=Er.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Er.extractNumericId(e).compare(Er.extractNumericId(n)):my(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ci.fromString(e.substring(4,e.length-2))}}class ke extends Er{construct(e,n,r){return new ke(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Q(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new ke(n)}static emptyPath(){return new ke([])}}const CV=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class it extends Er{construct(e,n,r){return new it(e,n,r)}static isValidIdentifier(e){return CV.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),it.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===r1}static keyField(){return new it([r1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Q(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new Q(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Q(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new it(n)}static emptyPath(){return new it([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J{constructor(e){this.path=e}static fromPath(e){return new J(ke.fromString(e))}static fromName(e){return new J(ke.fromString(e).popFirst(5))}static empty(){return new J(ke.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ke.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return ke.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new J(new ke(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lb(t,e,n){if(!n)throw new Q(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function RV(t,e,n,r){if(e===!0&&r===!0)throw new Q(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function s1(t){if(!J.isDocumentKey(t))throw new Q(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function i1(t){if(J.isDocumentKey(t))throw new Q(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function cb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function ix(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":X(12329,{type:typeof t})}function _n(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Q(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=ix(t);throw new Q(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function St(t,e){const n={typeString:t};return e&&(n.value=e),n}function Iu(t,e){if(!cb(t))throw new Q(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Q(B.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const o1=-62135596800,a1=1e6;class Ve{static now(){return Ve.fromMillis(Date.now())}static fromDate(e){return Ve.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*a1);return new Ve(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<o1)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/a1}_compareTo(e){return this.seconds===e.seconds?pe(this.nanoseconds,e.nanoseconds):pe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ve._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Iu(e,Ve._jsonSchema))return new Ve(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-o1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ve._jsonSchemaVersion="firestore/timestamp/1.0",Ve._jsonSchema={type:St("string",Ve._jsonSchemaVersion),seconds:St("number"),nanoseconds:St("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{static fromTimestamp(e){return new le(e)}static min(){return new le(new Ve(0,0))}static max(){return new le(new Ve(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ma=-1;class nf{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function gy(t){return t.fields.find(e=>e.kind===2)}function Li(t){return t.fields.filter(e=>e.kind!==2)}nf.UNKNOWN_ID=-1;class ch{constructor(e,n){this.fieldPath=e,this.kind=n}}class Xc{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new Xc(0,Mn.min())}}function ub(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=le.fromTimestamp(r===1e9?new Ve(n+1,0):new Ve(n,r));return new Mn(s,J.empty(),e)}function db(t){return new Mn(t.readTime,t.key,Ma)}class Mn{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Mn(le.min(),J.empty(),Ma)}static max(){return new Mn(le.max(),J.empty(),Ma)}}function ox(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=J.comparator(t.documentKey,e.documentKey),n!==0?n:pe(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class fb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ei(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==hb)throw t;W("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&X(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new O((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof O?n:O.resolve(n)}catch(n){return O.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):O.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):O.reject(n)}static resolve(e){return new O((n,r)=>{n(e)})}static reject(e){return new O((n,r)=>{r(e)})}static waitFor(e){return new O((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},l=>r(l))}),o=!0,i===s&&n()})}static or(e){let n=O.resolve(!1);for(const r of e)n=n.next(s=>s?O.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new O((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let l=0;l<i;l++){const d=l;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new O((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cn="SimpleDb";class ip{static open(e,n,r,s){try{return new ip(n,e.transaction(s,r))}catch(i){throw new vc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new fr,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new vc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=ax(r.target.error);this.S.reject(new vc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(W(Cn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new jV(n)}}class ui{static delete(e){return W(Cn,"Removing database:",e),zi(zA().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!KA())return!1;if(ui.F())return!0;const e=Rt(),n=ui.M(e),r=0<n&&n<10,s=pb(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,ui.M(Rt())===12.2&&mt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(W(Cn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new vc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Q(B.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Q(B.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new vc(e,o))},s.onupgradeneeded=i=>{W(Cn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{W(Cn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=ip.open(this.db,e,i?"readonly":"readwrite",r),l=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),O.reject(d))).toPromise();return l.catch(()=>{}),await a.D,l}catch(a){const l=a,d=l.name!=="FirebaseError"&&o<3;if(W(Cn,"Transaction failed with error:",l.message,"Retrying:",d),this.close(),!d)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function pb(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class kV{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return zi(this.U.delete())}}class vc extends Q{constructor(e,n){super(B.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function Ti(t){return t.name==="IndexedDbTransactionError"}class jV{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(W(Cn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(W(Cn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),zi(r)}add(e){return W(Cn,"ADD",this.store.name,e,e),zi(this.store.add(e))}get(e){return zi(this.store.get(e)).next(n=>(n===void 0&&(n=null),W(Cn,"GET",this.store.name,e,n),n))}delete(e){return W(Cn,"DELETE",this.store.name,e),zi(this.store.delete(e))}count(){return W(Cn,"COUNT",this.store.name),zi(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new O((o,a)=>{i.onerror=l=>{a(l.target.error)},i.onsuccess=l=>{o(l.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,l)=>{o.push(l)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new O((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){W(Cn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new O((r,s)=>{n.onerror=i=>{const o=ax(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new O((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const l=new kV(a),d=n(a.primaryKey,a.value,l);if(d instanceof O){const h=d.catch(f=>(l.done(),O.reject(f)));r.push(h)}l.isDone?s():l.G===null?a.continue():a.continue(l.G)}}).next(()=>O.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function zi(t){return new O((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=ax(r.target.error);n(s)}})}let l1=!1;function ax(t){const e=ui.M(Rt());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return l1||(l1=!0,setTimeout(()=>{throw r},0)),r}}return t}const xc="IndexBackfiller";class DV{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){W(xc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();W(xc,`Documents written: ${n}`)}catch(n){Ti(n)?W(xc,"Ignoring IndexedDB error during index backfill: ",n):await Ei(n)}await this.re(6e4)})}}class NV{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return O.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return W(xc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(W(xc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=db(i);ox(o,r)>0&&(r=o)}),new Mn(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}pn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const to=-1;function Eu(t){return t==null}function Zc(t){return t===0&&1/t==-1/0}function mb(t){return typeof t=="number"&&Number.isInteger(t)&&!Zc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rf="";function Xt(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=c1(e)),e=$V(t.get(n),e);return c1(e)}function $V(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case rf:n+="";break;default:n+=i}}return n}function c1(t){return t+rf+""}function Pr(t){const e=t.length;if(se(e>=2,64408,{path:t}),e===2)return se(t.charAt(0)===rf&&t.charAt(1)==="",56145,{path:t}),ke.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(rf,i);switch((o<0||o>n)&&X(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let l;s.length===0?l=a:(s+=a,l=s,s=""),r.push(l);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:X(61167,{path:t})}i=o+2}return new ke(r)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fi="remoteDocuments",Tu="owner",Vo="owner",eu="mutationQueues",VV="userId",or="mutations",u1="batchId",Qi="userMutationsIndex",d1=["userId","batchId"];/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uh(t,e){return[t,Xt(e)]}function gb(t,e,n){return[t,Xt(e),n]}const MV={},Oa="documentMutations",sf="remoteDocumentsV14",OV=["prefixPath","collectionGroup","readTime","documentId"],dh="documentKeyIndex",LV=["prefixPath","collectionGroup","documentId"],yb="collectionGroupIndex",FV=["collectionGroup","readTime","prefixPath","documentId"],tu="remoteDocumentGlobal",yy="remoteDocumentGlobalKey",La="targets",vb="queryTargetsIndex",zV=["canonicalId","targetId"],Fa="targetDocuments",UV=["targetId","path"],lx="documentTargetsIndex",BV=["path","targetId"],of="targetGlobalKey",no="targetGlobal",nu="collectionParents",GV=["collectionId","parent"],za="clientMetadata",WV="clientId",op="bundles",HV="bundleId",ap="namedQueries",qV="name",cx="indexConfiguration",KV="indexId",vy="collectionGroupIndex",QV="collectionGroup",_c="indexState",YV=["indexId","uid"],xb="sequenceNumberIndex",JV=["uid","sequenceNumber"],wc="indexEntries",XV=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],_b="documentKeyIndex",ZV=["indexId","uid","orderedDocumentKey"],lp="documentOverlays",eM=["userId","collectionPath","documentId"],xy="collectionPathOverlayIndex",tM=["userId","collectionPath","largestBatchId"],wb="collectionGroupOverlayIndex",nM=["userId","collectionGroup","largestBatchId"],ux="globals",rM="name",Ib=[eu,or,Oa,Fi,La,Tu,no,Fa,za,tu,nu,op,ap],sM=[...Ib,lp],Eb=[eu,or,Oa,sf,La,Tu,no,Fa,za,tu,nu,op,ap,lp],Tb=Eb,dx=[...Tb,cx,_c,wc],iM=dx,Sb=[...dx,ux],oM=Sb;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _y extends fb{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function kt(t,e){const n=re(t);return ui.O(n.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Si(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Ab(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e,n){this.comparator=e,this.root=n||zt.EMPTY}insert(e,n){return new Ke(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,zt.BLACK,null,null))}remove(e){return new Ke(this.comparator,this.root.remove(e,this.comparator).copy(null,null,zt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new xd(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new xd(this.root,e,this.comparator,!1)}getReverseIterator(){return new xd(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new xd(this.root,e,this.comparator,!0)}}class xd{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class zt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??zt.RED,this.left=s??zt.EMPTY,this.right=i??zt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new zt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return zt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return zt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,zt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,zt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw X(43730,{key:this.key,value:this.value});if(this.right.isRed())throw X(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw X(27949);return e+(this.isRed()?0:1)}}zt.EMPTY=null,zt.RED=!0,zt.BLACK=!1;zt.EMPTY=new class{constructor(){this.size=0}get key(){throw X(57766)}get value(){throw X(16141)}get color(){throw X(16727)}get left(){throw X(29726)}get right(){throw X(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new zt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(e){this.comparator=e,this.data=new Ke(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new f1(this.data.getIterator())}getIteratorFrom(e){return new f1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Oe)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Oe(this.comparator);return n.data=e,n}}class f1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Mo(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn{constructor(e){this.fields=e,e.sort(it.comparator)}static empty(){return new mn([])}unionWith(e){let n=new Oe(it.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new mn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Va(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new bb("Invalid base64 string: "+i):i}}(e);return new yt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new yt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return pe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}yt.EMPTY_BYTE_STRING=new yt("");const aM=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function os(t){if(se(!!t,39018),typeof t=="string"){let e=0;const n=aM.exec(t);if(se(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:et(t.seconds),nanos:et(t.nanos)}}function et(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function as(t){return typeof t=="string"?yt.fromBase64String(t):yt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pb="server_timestamp",Cb="__type__",Rb="__previous_value__",kb="__local_write_time__";function hx(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Cb])==null?void 0:r.stringValue)===Pb}function cp(t){const e=t.mapValue.fields[Rb];return hx(e)?cp(e):e}function ru(t){const e=os(t.mapValue.fields[kb].timestampValue);return new Ve(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lM{constructor(e,n,r,s,i,o,a,l,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=h}}const af="(default)";class fo{constructor(e,n){this.projectId=e,this.database=n||af}static empty(){return new fo("","")}get isDefaultDatabase(){return this.database===af}isEqual(e){return e instanceof fo&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fx="__type__",jb="__max__",Hs={mapValue:{fields:{__type__:{stringValue:jb}}}},px="__vector__",Ua="value",hh={nullValue:"NULL_VALUE"};function pi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?hx(t)?4:Db(t)?9007199254740991:up(t)?10:11:X(28295,{value:t})}function $r(t,e){if(t===e)return!0;const n=pi(t);if(n!==pi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return ru(t).isEqual(ru(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=os(s.timestampValue),a=os(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return as(s.bytesValue).isEqual(as(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return et(s.geoPointValue.latitude)===et(i.geoPointValue.latitude)&&et(s.geoPointValue.longitude)===et(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return et(s.integerValue)===et(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=et(s.doubleValue),a=et(i.doubleValue);return o===a?Zc(o)===Zc(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return Va(t.arrayValue.values||[],e.arrayValue.values||[],$r);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(h1(o)!==h1(a))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(a[l]===void 0||!$r(o[l],a[l])))return!1;return!0}(t,e);default:return X(52216,{left:t})}}function su(t,e){return(t.values||[]).find(n=>$r(n,e))!==void 0}function mi(t,e){if(t===e)return 0;const n=pi(t),r=pi(e);if(n!==r)return pe(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return pe(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=et(i.integerValue||i.doubleValue),l=et(o.integerValue||o.doubleValue);return a<l?-1:a>l?1:a===l?0:isNaN(a)?isNaN(l)?0:-1:1}(t,e);case 3:return p1(t.timestampValue,e.timestampValue);case 4:return p1(ru(t),ru(e));case 5:return my(t.stringValue,e.stringValue);case 6:return function(i,o){const a=as(i),l=as(o);return a.compareTo(l)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),l=o.split("/");for(let d=0;d<a.length&&d<l.length;d++){const h=pe(a[d],l[d]);if(h!==0)return h}return pe(a.length,l.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=pe(et(i.latitude),et(o.latitude));return a!==0?a:pe(et(i.longitude),et(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return m1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,w,x,A;const a=i.fields||{},l=o.fields||{},d=(m=a[Ua])==null?void 0:m.arrayValue,h=(w=l[Ua])==null?void 0:w.arrayValue,f=pe(((x=d==null?void 0:d.values)==null?void 0:x.length)||0,((A=h==null?void 0:h.values)==null?void 0:A.length)||0);return f!==0?f:m1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Hs.mapValue&&o===Hs.mapValue)return 0;if(i===Hs.mapValue)return 1;if(o===Hs.mapValue)return-1;const a=i.fields||{},l=Object.keys(a),d=o.fields||{},h=Object.keys(d);l.sort(),h.sort();for(let f=0;f<l.length&&f<h.length;++f){const m=my(l[f],h[f]);if(m!==0)return m;const w=mi(a[l[f]],d[h[f]]);if(w!==0)return w}return pe(l.length,h.length)}(t.mapValue,e.mapValue);default:throw X(23264,{he:n})}}function p1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return pe(t,e);const n=os(t),r=os(e),s=pe(n.seconds,r.seconds);return s!==0?s:pe(n.nanos,r.nanos)}function m1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=mi(n[s],r[s]);if(i)return i}return pe(n.length,r.length)}function Ba(t){return wy(t)}function wy(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=os(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return as(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return J.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=wy(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${wy(n.fields[o])}`;return s+"}"}(t.mapValue):X(61005,{value:t})}function fh(t){switch(pi(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=cp(t);return e?16+fh(e):16;case 5:return 2*t.stringValue.length;case 6:return as(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+fh(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Si(r.fields,(i,o)=>{s+=i.length+fh(o)}),s}(t.mapValue);default:throw X(13486,{value:t})}}function mx(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Iy(t){return!!t&&"integerValue"in t}function iu(t){return!!t&&"arrayValue"in t}function g1(t){return!!t&&"nullValue"in t}function y1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function ph(t){return!!t&&"mapValue"in t}function up(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[fx])==null?void 0:r.stringValue)===px}function Ic(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Si(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Ic(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Ic(t.arrayValue.values[n]);return e}return{...t}}function Db(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===jb}const Nb={mapValue:{fields:{[fx]:{stringValue:px},[Ua]:{arrayValue:{}}}}};function cM(t){return"nullValue"in t?hh:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?mx(fo.empty(),J.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?up(t)?Nb:{mapValue:{}}:X(35942,{value:t})}function uM(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?mx(fo.empty(),J.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Nb:"mapValue"in t?up(t)?{mapValue:{}}:Hs:X(61959,{value:t})}function v1(t,e){const n=mi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function x1(t,e){const n=mi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut{constructor(e){this.value=e}static empty(){return new Ut({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!ph(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Ic(n)}setAll(e){let n=it.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=Ic(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());ph(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return $r(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];ph(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Si(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ut(Ic(this.value))}}function $b(t){const e=[];return Si(t.fields,(n,r)=>{const s=new it([n]);if(ph(r)){const i=$b(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new mn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new nt(e,0,le.min(),le.min(),le.min(),Ut.empty(),0)}static newFoundDocument(e,n,r,s){return new nt(e,1,n,le.min(),r,s,0)}static newNoDocument(e,n){return new nt(e,2,n,le.min(),le.min(),Ut.empty(),0)}static newUnknownDocument(e,n){return new nt(e,3,n,le.min(),le.min(),Ut.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ut.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ut.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof nt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new nt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ga{constructor(e,n){this.position=e,this.inclusive=n}}function _1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=J.comparator(J.fromName(o.referenceValue),n.key):r=mi(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function w1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!$r(t.position[n],e.position[n]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lf{constructor(e,n="asc"){this.field=e,this.dir=n}}function dM(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vb{}class be extends Vb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new hM(e,n,r):n==="array-contains"?new mM(e,r):n==="in"?new Ub(e,r):n==="not-in"?new gM(e,r):n==="array-contains-any"?new yM(e,r):new be(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new fM(e,r):new pM(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(mi(n,this.value)):n!==null&&pi(this.value)===pi(n)&&this.matchesComparison(mi(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return X(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class ze extends Vb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new ze(e,n)}matches(e){return Wa(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Wa(t){return t.op==="and"}function Ey(t){return t.op==="or"}function gx(t){return Mb(t)&&Wa(t)}function Mb(t){for(const e of t.filters)if(e instanceof ze)return!1;return!0}function Ty(t){if(t instanceof be)return t.field.canonicalString()+t.op.toString()+Ba(t.value);if(gx(t))return t.filters.map(e=>Ty(e)).join(",");{const e=t.filters.map(n=>Ty(n)).join(",");return`${t.op}(${e})`}}function Ob(t,e){return t instanceof be?function(r,s){return s instanceof be&&r.op===s.op&&r.field.isEqual(s.field)&&$r(r.value,s.value)}(t,e):t instanceof ze?function(r,s){return s instanceof ze&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&Ob(o,s.filters[a]),!0):!1}(t,e):void X(19439)}function Lb(t,e){const n=t.filters.concat(e);return ze.create(n,t.op)}function Fb(t){return t instanceof be?function(n){return`${n.field.canonicalString()} ${n.op} ${Ba(n.value)}`}(t):t instanceof ze?function(n){return n.op.toString()+" {"+n.getFilters().map(Fb).join(" ,")+"}"}(t):"Filter"}class hM extends be{constructor(e,n,r){super(e,n,r),this.key=J.fromName(r.referenceValue)}matches(e){const n=J.comparator(e.key,this.key);return this.matchesComparison(n)}}class fM extends be{constructor(e,n){super(e,"in",n),this.keys=zb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class pM extends be{constructor(e,n){super(e,"not-in",n),this.keys=zb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function zb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>J.fromName(r.referenceValue))}class mM extends be{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return iu(n)&&su(n.arrayValue,this.value)}}class Ub extends be{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&su(this.value.arrayValue,n)}}class gM extends be{constructor(e,n){super(e,"not-in",n)}matches(e){if(su(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!su(this.value.arrayValue,n)}}class yM extends be{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!iu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>su(this.value.arrayValue,r))}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vM{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function Sy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new vM(t,e,n,r,s,i,o)}function po(t){const e=re(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Ty(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Eu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ba(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ba(r)).join(",")),e.Te=n}return e.Te}function Su(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!dM(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Ob(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!w1(t.startAt,e.startAt)&&w1(t.endAt,e.endAt)}function cf(t){return J.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function uf(t,e){return t.filters.filter(n=>n instanceof be&&n.field.isEqual(e))}function I1(t,e,n){let r=hh,s=!0;for(const i of uf(t,e)){let o=hh,a=!0;switch(i.op){case"<":case"<=":o=cM(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=hh}v1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];v1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function E1(t,e,n){let r=Hs,s=!0;for(const i of uf(t,e)){let o=Hs,a=!0;switch(i.op){case">=":case">":o=uM(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Hs}x1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];x1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dp{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function Bb(t,e,n,r,s,i,o,a){return new dp(t,e,n,r,s,i,o,a)}function Au(t){return new dp(t)}function T1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function xM(t){return t.collectionGroup!==null}function Ec(t){const e=re(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Oe(it.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new lf(i,r))}),n.has(it.keyField().canonicalString())||e.Ie.push(new lf(it.keyField(),r))}return e.Ie}function $n(t){const e=re(t);return e.Ee||(e.Ee=_M(e,Ec(t))),e.Ee}function _M(t,e){if(t.limitType==="F")return Sy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new lf(s.field,i)});const n=t.endAt?new Ga(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Ga(t.startAt.position,t.startAt.inclusive):null;return Sy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Ay(t,e,n){return new dp(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function hp(t,e){return Su($n(t),$n(e))&&t.limitType===e.limitType}function Gb(t){return`${po($n(t))}|lt:${t.limitType}`}function qo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Fb(s)).join(", ")}]`),Eu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ba(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ba(s)).join(",")),`Target(${r})`}($n(t))}; limitType=${t.limitType})`}function bu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):J.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of Ec(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,l){const d=_1(o,a,l);return o.inclusive?d<=0:d<0}(r.startAt,Ec(r),s)||r.endAt&&!function(o,a,l){const d=_1(o,a,l);return o.inclusive?d>=0:d>0}(r.endAt,Ec(r),s))}(t,e)}function Wb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Hb(t){return(e,n)=>{let r=!1;for(const s of Ec(t)){const i=wM(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function wM(t,e,n){const r=t.field.isKeyField()?J.comparator(e.key,n.key):function(i,o,a){const l=o.data.field(i),d=a.data.field(i);return l!==null&&d!==null?mi(l,d):X(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return X(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Si(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Ab(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IM=new Ke(J.comparator);function Dn(){return IM}const qb=new Ke(J.comparator);function nc(...t){let e=qb;for(const n of t)e=e.insert(n.key,n);return e}function Kb(t){let e=qb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Cr(){return Tc()}function Qb(){return Tc()}function Tc(){return new hs(t=>t.toString(),(t,e)=>t.isEqual(e))}const EM=new Ke(J.comparator),TM=new Oe(J.comparator);function Ee(...t){let e=TM;for(const n of t)e=e.add(n);return e}const SM=new Oe(pe);function yx(){return SM}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vx(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Zc(e)?"-0":e}}function Yb(t){return{integerValue:""+t}}function Jb(t,e){return mb(e)?Yb(e):vx(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fp{constructor(){this._=void 0}}function AM(t,e,n){return t instanceof ou?function(s,i){const o={fields:{[Cb]:{stringValue:Pb},[kb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&hx(i)&&(i=cp(i)),i&&(o.fields[Rb]=i),{mapValue:o}}(n,e):t instanceof mo?Zb(t,e):t instanceof go?eP(t,e):function(s,i){const o=Xb(s,i),a=S1(o)+S1(s.Ae);return Iy(o)&&Iy(s.Ae)?Yb(a):vx(s.serializer,a)}(t,e)}function bM(t,e,n){return t instanceof mo?Zb(t,e):t instanceof go?eP(t,e):n}function Xb(t,e){return t instanceof Ha?function(r){return Iy(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class ou extends fp{}class mo extends fp{constructor(e){super(),this.elements=e}}function Zb(t,e){const n=tP(e);for(const r of t.elements)n.some(s=>$r(s,r))||n.push(r);return{arrayValue:{values:n}}}class go extends fp{constructor(e){super(),this.elements=e}}function eP(t,e){let n=tP(e);for(const r of t.elements)n=n.filter(s=>!$r(s,r));return{arrayValue:{values:n}}}class Ha extends fp{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function S1(t){return et(t.integerValue||t.doubleValue)}function tP(t){return iu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pp{constructor(e,n){this.field=e,this.transform=n}}function PM(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof mo&&s instanceof mo||r instanceof go&&s instanceof go?Va(r.elements,s.elements,$r):r instanceof Ha&&s instanceof Ha?$r(r.Ae,s.Ae):r instanceof ou&&s instanceof ou}(t.transform,e.transform)}class CM{constructor(e,n){this.version=e,this.transformResults=n}}class ot{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ot}static exists(e){return new ot(void 0,e)}static updateTime(e){return new ot(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function mh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class mp{}function nP(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new ul(t.key,ot.none()):new cl(t.key,t.data,ot.none());{const n=t.data,r=Ut.empty();let s=new Oe(it.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new fs(t.key,r,new mn(s.toArray()),ot.none())}}function RM(t,e,n){t instanceof cl?function(s,i,o){const a=s.value.clone(),l=b1(s.fieldTransforms,i,o.transformResults);a.setAll(l),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof fs?function(s,i,o){if(!mh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=b1(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(rP(s)),l.setAll(a),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Sc(t,e,n,r){return t instanceof cl?function(i,o,a,l){if(!mh(i.precondition,o))return a;const d=i.value.clone(),h=P1(i.fieldTransforms,l,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof fs?function(i,o,a,l){if(!mh(i.precondition,o))return a;const d=P1(i.fieldTransforms,l,o),h=o.data;return h.setAll(rP(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return mh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function kM(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=Xb(r.transform,s||null);i!=null&&(n===null&&(n=Ut.empty()),n.set(r.field,i))}return n||null}function A1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Va(r,s,(i,o)=>PM(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class cl extends mp{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class fs extends mp{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function rP(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function b1(t,e,n){const r=new Map;se(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,bM(o,a,n[s]))}return r}function P1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,AM(i,o,e))}return r}class ul extends mp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class xx extends mp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _x{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&RM(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Sc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Sc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Qb();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const l=nP(o,a);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(le.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Va(this.mutations,e.mutations,(n,r)=>A1(n,r))&&Va(this.baseMutations,e.baseMutations,(n,r)=>A1(n,r))}}class wx{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){se(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return EM}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new wx(e,n,r,s)}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ix=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jM{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var xt,Pe;function sP(t){switch(t){case B.OK:return X(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return X(15467,{code:t})}}function iP(t){if(t===void 0)return mt("GRPC error has no .code"),B.UNKNOWN;switch(t){case xt.OK:return B.OK;case xt.CANCELLED:return B.CANCELLED;case xt.UNKNOWN:return B.UNKNOWN;case xt.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case xt.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case xt.INTERNAL:return B.INTERNAL;case xt.UNAVAILABLE:return B.UNAVAILABLE;case xt.UNAUTHENTICATED:return B.UNAUTHENTICATED;case xt.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case xt.NOT_FOUND:return B.NOT_FOUND;case xt.ALREADY_EXISTS:return B.ALREADY_EXISTS;case xt.PERMISSION_DENIED:return B.PERMISSION_DENIED;case xt.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case xt.ABORTED:return B.ABORTED;case xt.OUT_OF_RANGE:return B.OUT_OF_RANGE;case xt.UNIMPLEMENTED:return B.UNIMPLEMENTED;case xt.DATA_LOSS:return B.DATA_LOSS;default:return X(39323,{code:t})}}(Pe=xt||(xt={}))[Pe.OK=0]="OK",Pe[Pe.CANCELLED=1]="CANCELLED",Pe[Pe.UNKNOWN=2]="UNKNOWN",Pe[Pe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Pe[Pe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Pe[Pe.NOT_FOUND=5]="NOT_FOUND",Pe[Pe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Pe[Pe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Pe[Pe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Pe[Pe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Pe[Pe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Pe[Pe.ABORTED=10]="ABORTED",Pe[Pe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Pe[Pe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Pe[Pe.INTERNAL=13]="INTERNAL",Pe[Pe.UNAVAILABLE=14]="UNAVAILABLE",Pe[Pe.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DM(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NM=new ci([4294967295,4294967295],0);function C1(t){const e=DM().encode(t),n=new eb;return n.update(e),new Uint8Array(n.digest())}function R1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new ci([n,r],0),new ci([s,i],0)]}class Ex{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new rc(`Invalid padding: ${n}`);if(r<0)throw new rc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new rc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new rc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=ci.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(ci.fromNumber(r)));return s.compare(NM)===1&&(s=new ci([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=C1(e),[r,s]=R1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Ex(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=C1(e),[r,s]=R1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class rc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Cu.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Pu(le.min(),s,new Ke(pe),Dn(),Ee())}}class Cu{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Cu(r,n,Ee(),Ee(),Ee())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gh{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class oP{constructor(e,n){this.targetId=e,this.Ce=n}}class aP{constructor(e,n,r=yt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class k1{constructor(){this.ve=0,this.Fe=j1(),this.Me=yt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ee(),n=Ee(),r=Ee();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:X(38017,{changeType:i})}}),new Cu(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=j1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,se(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class $M{constructor(e){this.Ge=e,this.ze=new Map,this.je=Dn(),this.Je=_d(),this.He=_d(),this.Ye=new Ke(pe)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:X(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(cf(i))if(r===0){const o=new J(i.path);this.et(n,o,nt.newNoDocument(o,le.min()))}else se(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),l=a?this.ct(a,e,o):1;if(l!==0){this.it(n);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=as(r).toUint8Array()}catch(l){if(l instanceof bb)return Jc("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{a=new Ex(o,s,i)}catch(l){return Jc(l instanceof rc?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&cf(a.target)){const l=new J(a.target.path);this.It(l).has(o)||this.Et(o,l)||this.et(o,l,nt.newNoDocument(l,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ee();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(l=>{const d=this.ot(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Pu(e,n,this.Ye,this.je,r);return this.je=Dn(),this.Je=_d(),this.He=_d(),this.Ye=new Ke(pe),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new k1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Oe(pe),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Oe(pe),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||W("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new k1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function _d(){return new Ke(J.comparator)}function j1(){return new Ke(J.comparator)}const VM={asc:"ASCENDING",desc:"DESCENDING"},MM={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},OM={and:"AND",or:"OR"};class LM{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function by(t,e){return t.useProto3Json||Eu(e)?e:{value:e}}function qa(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function lP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function FM(t,e){return qa(t,e.toTimestamp())}function Lt(t){return se(!!t,49232),le.fromTimestamp(function(n){const r=os(n);return new Ve(r.seconds,r.nanos)}(t))}function Tx(t,e){return Py(t,e).canonicalString()}function Py(t,e){const n=function(s){return new ke(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function cP(t){const e=ke.fromString(t);return se(vP(e),10190,{key:e.toString()}),e}function au(t,e){return Tx(t.databaseId,e.path)}function Qr(t,e){const n=cP(e);if(n.get(1)!==t.databaseId.projectId)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new J(hP(n))}function uP(t,e){return Tx(t.databaseId,e)}function dP(t){const e=cP(t);return e.length===4?ke.emptyPath():hP(e)}function Cy(t){return new ke(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function hP(t){return se(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function D1(t,e,n){return{name:au(t,e),fields:n.value.mapValue.fields}}function zM(t,e,n){const r=Qr(t,e.name),s=Lt(e.updateTime),i=e.createTime?Lt(e.createTime):le.min(),o=new Ut({mapValue:{fields:e.fields}}),a=nt.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function UM(t,e){return"found"in e?function(r,s){se(!!s.found,43571),s.found.name,s.found.updateTime;const i=Qr(r,s.found.name),o=Lt(s.found.updateTime),a=s.found.createTime?Lt(s.found.createTime):le.min(),l=new Ut({mapValue:{fields:s.found.fields}});return nt.newFoundDocument(i,o,a,l)}(t,e):"missing"in e?function(r,s){se(!!s.missing,3894),se(!!s.readTime,22933);const i=Qr(r,s.missing),o=Lt(s.readTime);return nt.newNoDocument(i,o)}(t,e):X(7234,{result:e})}function BM(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:X(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(se(h===void 0||typeof h=="string",58123),yt.fromBase64String(h||"")):(se(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),yt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?B.UNKNOWN:iP(d.code);return new Q(h,d.message||"")}(o);n=new aP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Qr(t,r.document.name),i=Lt(r.document.updateTime),o=r.document.createTime?Lt(r.document.createTime):le.min(),a=new Ut({mapValue:{fields:r.document.fields}}),l=nt.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new gh(d,h,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Qr(t,r.document),i=r.readTime?Lt(r.readTime):le.min(),o=nt.newNoDocument(s,i),a=r.removedTargetIds||[];n=new gh([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Qr(t,r.document),i=r.removedTargetIds||[];n=new gh([],i,s,null)}else{if(!("filter"in e))return X(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new jM(s,i),a=r.targetId;n=new oP(a,o)}}return n}function lu(t,e){let n;if(e instanceof cl)n={update:D1(t,e.key,e.value)};else if(e instanceof ul)n={delete:au(t,e.key)};else if(e instanceof fs)n={update:D1(t,e.key,e.data),updateMask:QM(e.fieldMask)};else{if(!(e instanceof xx))return X(16599,{Vt:e.type});n={verify:au(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof ou)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof mo)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof go)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof Ha)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw X(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:FM(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:X(27497)}(t,e.precondition)),n}function Ry(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?ot.updateTime(Lt(i.updateTime)):i.exists!==void 0?ot.exists(i.exists):ot.none()}(e.currentDocument):ot.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let l=null;if("setToServerValue"in a)se(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),l=new ou;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];l=new mo(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];l=new go(h)}else"increment"in a?l=new Ha(o,a.increment):X(16584,{proto:a});const d=it.fromServerFormat(a.fieldPath);return new pp(d,l)}(t,s)):[];if(e.update){e.update.name;const s=Qr(t,e.update.name),i=new Ut({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(l){const d=l.fieldPaths||[];return new mn(d.map(h=>it.fromServerFormat(h)))}(e.updateMask);return new fs(s,i,o,n,r)}return new cl(s,i,n,r)}if(e.delete){const s=Qr(t,e.delete);return new ul(s,n)}if(e.verify){const s=Qr(t,e.verify);return new xx(s,n)}return X(1463,{proto:e})}function GM(t,e){return t&&t.length>0?(se(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Lt(s.updateTime):Lt(i);return o.isEqual(le.min())&&(o=Lt(i)),new CM(o,s.transformResults||[])}(n,e))):[]}function fP(t,e){return{documents:[uP(t,e.path)]}}function pP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=uP(t,s);const i=function(d){if(d.length!==0)return yP(ze.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:Ko(m.field),direction:HM(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=by(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function mP(t){let e=dP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){se(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=gP(f);return m instanceof ze&&gx(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(x){return new lf(Qo(x.field),function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(x.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Eu(m)?null:m}(n.limit));let l=null;n.startAt&&(l=function(f){const m=!!f.before,w=f.values||[];return new Ga(w,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,w=f.values||[];return new Ga(w,m)}(n.endAt)),Bb(e,s,o,i,a,"F",l,d)}function WM(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return X(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function gP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Qo(n.unaryFilter.field);return be.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Qo(n.unaryFilter.field);return be.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Qo(n.unaryFilter.field);return be.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Qo(n.unaryFilter.field);return be.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return X(61313);default:return X(60726)}}(t):t.fieldFilter!==void 0?function(n){return be.create(Qo(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return X(58110);default:return X(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return ze.create(n.compositeFilter.filters.map(r=>gP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return X(1026)}}(n.compositeFilter.op))}(t):X(30097,{filter:t})}function HM(t){return VM[t]}function qM(t){return MM[t]}function KM(t){return OM[t]}function Ko(t){return{fieldPath:t.canonicalString()}}function Qo(t){return it.fromServerFormat(t.fieldPath)}function yP(t){return t instanceof be?function(n){if(n.op==="=="){if(y1(n.value))return{unaryFilter:{field:Ko(n.field),op:"IS_NAN"}};if(g1(n.value))return{unaryFilter:{field:Ko(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(y1(n.value))return{unaryFilter:{field:Ko(n.field),op:"IS_NOT_NAN"}};if(g1(n.value))return{unaryFilter:{field:Ko(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ko(n.field),op:qM(n.op),value:n.value}}}(t):t instanceof ze?function(n){const r=n.getFilters().map(s=>yP(s));return r.length===1?r[0]:{compositeFilter:{op:KM(n.op),filters:r}}}(t):X(54877,{filter:t})}function QM(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function vP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gr{constructor(e,n,r,s,i=le.min(),o=le.min(),a=yt.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=l}withSequenceNumber(e){return new Gr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Gr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Gr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Gr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xP{constructor(e){this.yt=e}}function YM(t,e){let n;if(e.document)n=zM(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=J.fromSegments(e.noDocument.path),s=vo(e.noDocument.readTime);n=nt.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return X(56709);{const r=J.fromSegments(e.unknownDocument.path),s=vo(e.unknownDocument.version);n=nt.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Ve(s[0],s[1]);return le.fromTimestamp(i)}(e.readTime)),n}function N1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:df(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:au(i,o.key),fields:o.data.value.mapValue.fields,updateTime:qa(i,o.version.toTimestamp()),createTime:qa(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:yo(e.version)};else{if(!e.isUnknownDocument())return X(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:yo(e.version)}}return r}function df(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function yo(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function vo(t){const e=new Ve(t.seconds,t.nanoseconds);return le.fromTimestamp(e)}function Ui(t,e){const n=(e.baseMutations||[]).map(i=>Ry(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>Ry(t.yt,i)),s=Ve.fromMillis(e.localWriteTimeMs);return new _x(e.batchId,s,n,r)}function sc(t){const e=vo(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?vo(t.lastLimboFreeSnapshotVersion):le.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return se(o===1,1966,{count:o}),$n(Au(dP(i.documents[0])))}(t.query):function(i){return $n(mP(i))}(t.query),new Gr(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,yt.fromBase64String(t.resumeToken))}function _P(t,e){const n=yo(e.snapshotVersion),r=yo(e.lastLimboFreeSnapshotVersion);let s;s=cf(e.target)?fP(t.yt,e.target):pP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:po(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function wP(t){const e=mP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Ay(e,e.limit,"L"):e}function Nm(t,e){return new Ix(e.largestBatchId,Ry(t.yt,e.overlayMutation))}function $1(t,e){const n=e.path.lastSegment();return[t,Xt(e.path.popLast()),n]}function V1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:yo(r.readTime),documentKey:Xt(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JM{getBundleMetadata(e,n){return M1(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:vo(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return M1(e).put(function(s){return{bundleId:s.id,createTime:yo(Lt(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return O1(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:wP(i.bundledQuery),readTime:vo(i.readTime)}}(r)})}saveNamedQuery(e,n){return O1(e).put(function(s){return{name:s.name,readTime:yo(Lt(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function M1(t){return kt(t,op)}function O1(t){return kt(t,ap)}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gp{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new gp(e,r)}getOverlay(e,n){return Ul(e).get($1(this.userId,n)).next(r=>r?Nm(this.serializer,r):null)}getOverlays(e,n){const r=Cr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new Ix(n,o);s.push(this.St(e,a))}),O.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(Xt(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Ul(e).Z(xy,a))}),O.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Cr(),i=Xt(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Ul(e).J(xy,o).next(a=>{for(const l of a){const d=Nm(this.serializer,l);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Cr();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Ul(e).ee({index:wb,range:a},(l,d,h)=>{const f=Nm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Ul(e).put(function(s,i,o){const[a,l,d]=$1(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:lu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Ul(t){return kt(t,lp)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XM{bt(e){return kt(e,ux)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?yt.fromUint8Array(r):yt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bi{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(et(e.integerValue));else if("doubleValue"in e){const r=et(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),Zc(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=os(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(as(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Db(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):up(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):X(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=Ua,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(et(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),J.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Bi.Kt=new Bi;/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law | agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES | CONDITIONS OF ANY KIND, either express | implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Oo=255;function ZM(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function L1(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=ZM(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class e4{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=L1(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=L1(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Oo),this.sn(255)}_n(){this.an(Oo),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Oo?(this.sn(Oo),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Oo?(this.an(Oo),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class t4{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class n4{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Bl{constructor(){this.cn=new e4,this.ln=new t4(this.cn),this.hn=new n4(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Gi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:yh(this.En),directionalValue:yh(this.dn),orderedDocumentKey:yh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function Ps(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=F1(t.En,e.En),n!==0?n:(n=F1(t.dn,e.dn),n!==0?n:J.comparator(t.In,e.In)))}function F1(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function yh(t){return qA()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function z1(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class U1{constructor(e){this.mn=new Oe((n,r)=>it.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(se(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=gy(e);if(n!==void 0&&!this.wn(n))return!1;const r=Li(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const l=r[i];if(!this.Sn(a,l)||!this.bn(this.fn[o++],l))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Oe(it.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new ch(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new ch(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new ch(r.field,r.dir==="asc"?0:1)));return new nf(nf.UNKNOWN_ID,this.collectionId,n,Xc.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IP(t){var n,r;if(se(t instanceof be||t instanceof ze,20012),t instanceof be){if(t instanceof Ub){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>be.create(t.field,"==",i)))||[];return ze.create(s,"or")}return t}const e=t.filters.map(s=>IP(s));return ze.create(e,t.op)}function r4(t){if(t.getFilters().length===0)return[];const e=Dy(IP(t));return se(EP(e),7391),ky(e)||jy(e)?[e]:e.getFilters()}function ky(t){return t instanceof be}function jy(t){return t instanceof ze&&gx(t)}function EP(t){return ky(t)||jy(t)||function(n){if(n instanceof ze&&Ey(n)){for(const r of n.getFilters())if(!ky(r)&&!jy(r))return!1;return!0}return!1}(t)}function Dy(t){if(se(t instanceof be||t instanceof ze,34018),t instanceof be)return t;if(t.filters.length===1)return Dy(t.filters[0]);const e=t.filters.map(r=>Dy(r));let n=ze.create(e,t.op);return n=hf(n),EP(n)?n:(se(n instanceof ze,64498),se(Wa(n),40251),se(n.filters.length>1,57927),n.filters.reduce((r,s)=>Sx(r,s)))}function Sx(t,e){let n;return se(t instanceof be||t instanceof ze,38388),se(e instanceof be||e instanceof ze,25473),n=t instanceof be?e instanceof be?function(s,i){return ze.create([s,i],"and")}(t,e):B1(t,e):e instanceof be?B1(e,t):function(s,i){if(se(s.filters.length>0&&i.filters.length>0,48005),Wa(s)&&Wa(i))return Lb(s,i.getFilters());const o=Ey(s)?s:i,a=Ey(s)?i:s,l=o.filters.map(d=>Sx(d,a));return ze.create(l,"or")}(t,e),hf(n)}function B1(t,e){if(Wa(e))return Lb(e,t.getFilters());{const n=e.filters.map(r=>Sx(t,r));return ze.create(n,"or")}}function hf(t){if(se(t instanceof be||t instanceof ze,11850),t instanceof be)return t;const e=t.getFilters();if(e.length===1)return hf(e[0]);if(Mb(t))return t;const n=e.map(s=>hf(s)),r=[];return n.forEach(s=>{s instanceof be?r.push(s):s instanceof ze&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:ze.create(r,t.op)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s4{constructor(){this.Cn=new Ax}addToCollectionParentIndex(e,n){return this.Cn.add(n),O.resolve()}getCollectionParents(e,n){return O.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return O.resolve()}deleteFieldIndex(e,n){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,n){return O.resolve()}getDocumentsMatchingTarget(e,n){return O.resolve(null)}getIndexType(e,n){return O.resolve(0)}getFieldIndexes(e,n){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,n){return O.resolve(Mn.min())}getMinOffsetFromCollectionGroup(e,n){return O.resolve(Mn.min())}updateCollectionGroup(e,n,r){return O.resolve()}updateIndexEntries(e,n){return O.resolve()}}class Ax{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Oe(ke.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Oe(ke.comparator)).toArray()}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G1="IndexedDbIndexManager",wd=new Uint8Array(0);class i4{constructor(e,n){this.databaseId=n,this.vn=new Ax,this.Fn=new hs(r=>po(r),(r,s)=>Su(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:Xt(s)};return W1(e).put(i)}return O.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[ab(n),""],!1,!0);return W1(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(Pr(o.parent))}return r})}addFieldIndex(e,n){const r=Gl(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(l=>[l.fieldPath.canonicalString(),l.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=Fo(e);return i.next(a=>{o.put(V1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Gl(e),s=Fo(e),i=Lo(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Gl(e),r=Lo(e),s=Fo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return O.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new U1(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Lo(e);let s=!0;const i=new Map;return O.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Ee();const a=[];return O.forEach(i,(l,d)=>{W(G1,`Using index ${function(_){return`id=${_.indexId}|cg=${_.collectionGroup}|f=${_.fields.map(j=>`${j.fieldPath}:${j.kind}`).join(",")}`}(l)} to execute ${po(n)}`);const h=function(_,j){const $=gy(j);if($===void 0)return null;for(const N of uf(_,$.fieldPath))switch(N.op){case"array-contains-any":return N.value.arrayValue.values||[];case"array-contains":return[N.value]}return null}(d,l),f=function(_,j){const $=new Map;for(const N of Li(j))for(const E of uf(_,N.fieldPath))switch(E.op){case"==":case"in":$.set(N.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return $.set(N.fieldPath.canonicalString(),E.value),Array.from($.values())}return null}(d,l),m=function(_,j){const $=[];let N=!0;for(const E of Li(j)){const y=E.kind===0?I1(_,E.fieldPath,_.startAt):E1(_,E.fieldPath,_.startAt);$.push(y.value),N&&(N=y.inclusive)}return new Ga($,N)}(d,l),w=function(_,j){const $=[];let N=!0;for(const E of Li(j)){const y=E.kind===0?E1(_,E.fieldPath,_.endAt):I1(_,E.fieldPath,_.endAt);$.push(y.value),N&&(N=y.inclusive)}return new Ga($,N)}(d,l),x=this.On(l,d,m),A=this.On(l,d,w),T=this.Nn(l,d,f),I=this.Bn(l.indexId,h,x,m.inclusive,A,w.inclusive,T);return O.forEach(I,v=>r.Y(v,n.limit).next(_=>{_.forEach(j=>{const $=J.fromSegments(j.documentKey);o.has($)||(o=o.add($),a.push($))})}))}).next(()=>a)}return O.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=r4(ze.create(e.filters,"and")).map(r=>Sy(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const l=(n!=null?n.length:1)*Math.max(r.length,i.length),d=l/(n!=null?n.length:1),h=[];for(let f=0;f<l;++f){const m=n?this.Ln(n[f/d]):wd,w=this.kn(e,m,r[f%d],s),x=this.qn(e,m,i[f%d],o),A=a.map(T=>this.kn(e,m,T,!0));h.push(...this.createRange(w,x,A))}return h}kn(e,n,r,s){const i=new Gi(e,J.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Gi(e,J.empty(),n,r);return s?i.An():i}xn(e,n){const r=new U1(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return O.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(l){let d=new Oe(it.comparator),h=!1;for(const f of l.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of l.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new Bl;for(const s of Li(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Bi.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new Bl;return Bi.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new Bl;return Bi.Kt.Dt(mx(this.databaseId,n),r.Pn(function(i){const o=Li(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new Bl);let i=0;for(const o of Li(e)){const a=r[i++];for(const l of s)if(this.Un(n,o.fieldPath)&&iu(a))s=this.Kn(s,o,a);else{const d=l.Pn(o.kind);Bi.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const l=new Bl;l.seed(a.un()),Bi.Kt.Dt(o,l.Pn(n.kind)),i.push(l)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof be&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Gl(e),s=Fo(e);return(n?r.J(vy,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return O.forEach(i,a=>s.get([a.indexId,this.uid]).next(l=>{o.push(function(h,f){const m=f?new Xc(f.sequenceNumber,new Mn(vo(f.readTime),new J(Pr(f.documentKey)),f.largestBatchId)):Xc.empty(),w=h.fields.map(([x,A])=>new ch(it.fromServerFormat(x),A));return new nf(h.indexId,h.collectionGroup,w,m)}(a,l))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:pe(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Gl(e),i=Fo(e);return this.Gn(e).next(o=>s.J(vy,IDBKeyRange.bound(n,n)).next(a=>O.forEach(a,l=>i.put(V1(l.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return O.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?O.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),O.forEach(a,l=>this.zn(e,s,l).next(d=>{const h=this.jn(i,l);return d.isEqual(h)?O.resolve():this.Jn(e,i,l,d,h)}))))})}Hn(e,n,r,s){return Lo(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Lo(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Lo(e);let i=new Oe(Ps);return s.ee({index:_b,range:IDBKeyRange.only([r.indexId,this.uid,yh(this.$n(r,n))])},(o,a)=>{i=i.add(new Gi(r.indexId,n,z1(a.arrayValue),z1(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Oe(Ps);const s=this.Qn(n,e);if(s==null)return r;const i=gy(n);if(i!=null){const o=e.data.field(i.fieldPath);if(iu(o))for(const a of o.arrayValue.values||[])r=r.add(new Gi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Gi(n.indexId,e.key,wd,s));return r}Jn(e,n,r,s,i){W(G1,"Updating index entries for document '%s'",n.key);const o=[];return function(l,d,h,f,m){const w=l.getIterator(),x=d.getIterator();let A=Mo(w),T=Mo(x);for(;A||T;){let I=!1,v=!1;if(A&&T){const _=h(A,T);_<0?v=!0:_>0&&(I=!0)}else A!=null?v=!0:I=!0;I?(f(T),T=Mo(x)):v?(m(A),A=Mo(w)):(A=Mo(w),T=Mo(x))}}(s,i,Ps,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),O.waitFor(o)}Gn(e){let n=1;return Fo(e).ee({index:xb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>Ps(o,a)).filter((o,a,l)=>!a||Ps(o,l[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=Ps(o,e),l=Ps(o,n);if(a===0)s[0]=e.An();else if(a>0&&l<0)s.push(o),s.push(o.An());else if(l>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,wd,J.empty()),l=s[o+1].Vn(this.uid,wd,J.empty());i.push(IDBKeyRange.bound(a,l))}return i}Zn(e,n){return Ps(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(H1)}getMinOffset(e,n){return O.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||X(44426))).next(H1)}}function W1(t){return kt(t,nu)}function Lo(t){return kt(t,wc)}function Gl(t){return kt(t,cx)}function Fo(t){return kt(t,_c)}function H1(t){se(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;ox(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Mn(e.readTime,e.documentKey,n)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const q1={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},TP=41943040;class Yt{static withCacheSize(e){return new Yt(e,Yt.DEFAULT_COLLECTION_PERCENTILE,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SP(t,e,n){const r=t.store(or),s=t.store(Oa),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const l=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(l.next(()=>{se(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=gb(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return O.waitFor(i).next(()=>d)}function ff(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw X(14731);e=t.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Yt.DEFAULT_COLLECTION_PERCENTILE=10,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Yt.DEFAULT=new Yt(TP,Yt.DEFAULT_COLLECTION_PERCENTILE,Yt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Yt.DISABLED=new Yt(-1,0,0);class yp{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){se(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new yp(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Cs(e).ee({index:Qi,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=Yo(e),o=Cs(e);return o.add({}).next(a=>{se(typeof a=="number",49019);const l=new _x(a,n,r,s),d=function(w,x,A){const T=A.baseMutations.map(v=>lu(w.yt,v)),I=A.mutations.map(v=>lu(w.yt,v));return{userId:x,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:T,mutations:I}}(this.serializer,this.userId,l),h=[];let f=new Oe((m,w)=>pe(m.canonicalString(),w.canonicalString()));for(const m of s){const w=gb(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(w,MV))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=l.keys()}),O.waitFor(h).next(()=>l)})}lookupMutationBatch(e,n){return Cs(e).get(n).next(r=>r?(se(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Ui(this.serializer,r)):null)}er(e,n){return this.Xn[n]?O.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Cs(e).ee({index:Qi,range:s},(o,a,l)=>{a.userId===this.userId&&(se(a.batchId>=r,47524,{tr:r}),i=Ui(this.serializer,a)),l.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=to;return Cs(e).ee({index:Qi,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,to],[this.userId,Number.POSITIVE_INFINITY]);return Cs(e).J(Qi,n).next(r=>r.map(s=>Ui(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=uh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return Yo(e).ee({range:s},(o,a,l)=>{const[d,h,f]=o,m=Pr(h);if(d===this.userId&&n.path.isEqual(m))return Cs(e).get(f).next(w=>{if(!w)throw X(61480,{nr:o,batchId:f});se(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:f}),i.push(Ui(this.serializer,w))});l.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Oe(pe);const s=[];return n.forEach(i=>{const o=uh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),l=Yo(e).ee({range:a},(d,h,f)=>{const[m,w,x]=d,A=Pr(w);m===this.userId&&i.path.isEqual(A)?r=r.add(x):f.done()});s.push(l)}),O.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=uh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Oe(pe);return Yo(e).ee({range:o},(l,d,h)=>{const[f,m,w]=l,x=Pr(m);f===this.userId&&r.isPrefixOf(x)?x.length===s&&(a=a.add(w)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Cs(e).get(i).next(o=>{if(o===null)throw X(35274,{batchId:i});se(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Ui(this.serializer,o))}))}),O.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return SP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),O.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return O.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return Yo(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const l=Pr(i[1]);s.push(l)}else a.done()}).next(()=>{se(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return AP(e,this.userId,n)}_r(e){return bP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:to,lastStreamToken:""})}}function AP(t,e,n){const r=uh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return Yo(t).ee({range:i,X:!0},(a,l,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Cs(t){return kt(t,or)}function Yo(t){return kt(t,Oa)}function bP(t){return kt(t,eu)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xo{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new xo(0)}static cr(){return new xo(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new xo(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>le.fromTimestamp(new Ve(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>zo(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(se(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return zo(e).ee((o,a)=>{const l=sc(a);l.sequenceNumber<=n&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))}).next(()=>O.waitFor(i)).next(()=>s)}forEachTarget(e,n){return zo(e).ee((r,s)=>{const i=sc(s);n(i)})}lr(e){return K1(e).get(of).next(n=>(se(n!==null,2888),n))}hr(e,n){return K1(e).put(of,n)}Pr(e,n){return zo(e).put(_P(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=po(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return zo(e).ee({range:s,index:vb},(o,a,l)=>{const d=sc(a);Su(n,d.target)&&(i=d,l.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Ls(e);return n.forEach(o=>{const a=Xt(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),O.waitFor(s)}removeMatchingKeys(e,n,r){const s=Ls(e);return O.forEach(n,i=>{const o=Xt(i.path);return O.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Ls(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Ls(e);let i=Ee();return s.ee({range:r,X:!0},(o,a,l)=>{const d=Pr(o[1]),h=new J(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=Xt(n.path),s=IDBKeyRange.bound([r],[ab(r)],!1,!0);let i=0;return Ls(e).ee({index:lx,X:!0,range:s},([o,a],l,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return zo(e).get(n).next(r=>r?sc(r):null)}}function zo(t){return kt(t,La)}function K1(t){return kt(t,no)}function Ls(t){return kt(t,Fa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Q1="LruGarbageCollector",PP=1048576;function Y1([t,e],[n,r]){const s=pe(t,n);return s===0?pe(e,r):s}class a4{constructor(e){this.Ir=e,this.buffer=new Oe(Y1),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();Y1(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class CP{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){W(Q1,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Ti(n)?W(Q1,"Ignoring IndexedDB error during garbage collection: ",n):await Ei(n)}await this.Vr(3e5)})}}class l4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return O.resolve(pn.ce);const r=new a4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(q1)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),q1):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,l,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,l=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Ho()<=Se.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(l-a)+`ms
	Removed ${f} documents in `+(d-l)+`ms
Total Duration: ${d-h}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function RP(t,e){return new l4(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class c4{constructor(e,n){this.db=e,this.garbageCollector=RP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return Id(e,r)}removeReference(e,n,r){return Id(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return Id(e,n)}br(e,n){return function(s,i){let o=!1;return bP(s).te(a=>AP(s,a,i).next(l=>(l&&(o=!0),O.resolve(!l)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const l=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,le.min()),Ls(e).delete(function(f){return[0,Xt(f.path)]}(o))))});s.push(l)}}).next(()=>O.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return Id(e,n)}Sr(e,n){const r=Ls(e);let s,i=pn.ce;return r.ee({index:lx},([o,a],{path:l,sequenceNumber:d})=>{o===0?(i!==pn.ce&&n(new J(Pr(s)),i),i=d,s=l):i=pn.ce}).next(()=>{i!==pn.ce&&n(new J(Pr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Id(t,e){return Ls(t).put(function(r,s){return{targetId:0,path:Xt(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kP{constructor(){this.changes=new hs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,nt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?O.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return $i(e).put(r)}removeEntry(e,n,r){return $i(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],df(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=nt.newInvalidDocument(n);return $i(e).ee({index:dh,range:IDBKeyRange.only(Wl(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:nt.newInvalidDocument(n)};return $i(e).ee({index:dh,range:IDBKeyRange.only(Wl(n))},(s,i)=>{r={document:this.Cr(n,i),size:ff(i)}}).next(()=>r)}getEntries(e,n){let r=Dn();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=Dn(),s=new Ke(J.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,ff(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return O.resolve();let s=new Oe(Z1);n.forEach(l=>s=s.add(l));const i=IDBKeyRange.bound(Wl(s.first()),Wl(s.last())),o=s.getIterator();let a=o.getNext();return $i(e).ee({index:dh,range:i},(l,d,h)=>{const f=J.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&Z1(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(Wl(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),df(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return $i(e).J(IDBKeyRange.bound(a,l,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=Dn();for(const f of d){const m=this.Cr(J.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(bu(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=Dn();const o=X1(n,r),a=X1(n,Mn.max());return $i(e).ee({index:yb,range:IDBKeyRange.bound(o,a,!0)},(l,d,h)=>{const f=this.Cr(J.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new d4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return J1(e).get(yy).next(n=>(se(!!n,20021),n))}Dr(e,n){return J1(e).put(yy,n)}Cr(e,n){if(n){const r=YM(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(le.min())))return r}return nt.newInvalidDocument(e)}}function jP(t){return new u4(t)}class d4 extends kP{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new hs(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Oe((i,o)=>pe(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const l=N1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=ff(l);r+=d-a.size,n.push(this.Nr.addEntry(e,i,l))}else if(r-=a.size,this.trackRemovals){const l=N1(this.Nr.serializer,o.convertToNoDocument(le.min()));n.push(this.Nr.addEntry(e,i,l))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),O.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function J1(t){return kt(t,tu)}function $i(t){return kt(t,sf)}function Wl(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function X1(t,e){const n=e.documentKey.path.toArray();return[t,df(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function Z1(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=pe(n[i],r[i]),s)return s;return s=pe(n.length,r.length),s||(s=pe(n[n.length-2],r[r.length-2]),s||pe(n[n.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h4{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Sc(r.mutation,s,mn.empty(),Ve.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ee()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ee()){const s=Cr();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=nc();return i.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Cr();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ee()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=Dn();const o=Tc(),a=function(){return Tc()}();return n.forEach((l,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof fs)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Sc(h.mutation,d,h.mutation.getFieldMask(),Ve.now())):o.set(d.key,mn.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new h4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Tc();let s=new Ke((o,a)=>o-a),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const d=n.get(l);if(d===null)return;let h=r.get(l)||mn.empty();h=a.applyToLocalView(d,h),r.set(l,h);const f=(s.get(a.batchId)||Ee()).add(l);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),d=l.key,h=l.value,f=Qb();h.forEach(m=>{if(!i.has(m)){const w=nP(n.get(m),r.get(m));w!==null&&f.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return O.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return J.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):xM(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):O.resolve(Cr());let a=Ma,l=i;return o.next(d=>O.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?O.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{l=l.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,Ee())).next(h=>({batchId:a,changes:Kb(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new J(n)).next(r=>{let s=nc();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=nc();return this.indexManager.getCollectionParents(e,i).next(a=>O.forEach(a,l=>{const d=function(f,m){return new dp(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((l,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,nt.newInvalidDocument(h)))});let a=nc();return o.forEach((l,d)=>{const h=i.get(l);h!==void 0&&Sc(h.mutation,d,mn.empty(),Ve.now()),bu(n,d)&&(a=a.insert(l,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return O.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Lt(s.createTime)}}(n)),O.resolve()}getNamedQuery(e,n){return O.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:wP(s.bundledQuery),readTime:Lt(s.readTime)}}(n)),O.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p4{constructor(){this.overlays=new Ke(J.comparator),this.qr=new Map}getOverlay(e,n){return O.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Cr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),O.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),O.resolve()}getOverlaysForCollection(e,n,r){const s=Cr(),i=n.length+1,o=new J(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,d=l.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return O.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Ke((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Cr(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Cr(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return O.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Ix(n,r));let i=this.qr.get(n);i===void 0&&(i=Ee(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m4{constructor(){this.sessionToken=yt.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,O.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bx{constructor(){this.Qr=new Oe(Nt.$r),this.Ur=new Oe(Nt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new Nt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new Nt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new J(new ke([])),r=new Nt(n,e),s=new Nt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new J(new ke([])),r=new Nt(n,e),s=new Nt(n,e+1);let i=Ee();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new Nt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Nt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return J.comparator(e.key,n.key)||pe(e.Yr,n.Yr)}static Kr(e,n){return pe(e.Yr,n.Yr)||J.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Oe(Nt.$r)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new _x(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new Nt(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return O.resolve(o)}lookupMutationBatch(e,n){return O.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return O.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?to:this.tr-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Nt(n,0),s=new Nt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),O.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Oe(pe);return n.forEach(s=>{const i=new Nt(s,0),o=new Nt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),O.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;J.isDocumentKey(i)||(i=i.child(""));const o=new Nt(new J(i),0);let a=new Oe(pe);return this.Zr.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(l.Yr)),!0)},o),O.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){se(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return O.forEach(n.mutations,s=>{const i=new Nt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new Nt(n,0),s=this.Zr.firstAfterOrEqual(r);return O.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y4{constructor(e){this.ri=e,this.docs=function(){return new Ke(J.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return O.resolve(r?r.document.mutableCopy():nt.newInvalidDocument(n))}getEntries(e,n){let r=Dn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():nt.newInvalidDocument(s))}),O.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Dn();const o=n.path,a=new J(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:d,value:{document:h}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||ox(db(h),r)<=0||(s.has(h.key)||bu(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return O.resolve(i)}getAllFromCollectionGroup(e,n,r,s){X(9500)}ii(e,n){return O.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new v4(this)}getSize(e){return O.resolve(this.size)}}class v4 extends kP{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),O.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x4{constructor(e){this.persistence=e,this.si=new hs(n=>po(n),Su),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new bx,this.targetCount=0,this.ai=xo.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),O.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new xo(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,O.resolve()}updateTargetData(e,n){return this.Pr(n),O.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),O.waitFor(i).next(()=>s)}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return O.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),O.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),O.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),O.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return O.resolve(r)}containsKey(e,n){return O.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Px{constructor(e,n){this.ui={},this.overlays={},this.ci=new pn(0),this.li=!1,this.li=!0,this.hi=new m4,this.referenceDelegate=e(this),this.Pi=new x4(this),this.indexManager=new s4,this.remoteDocumentCache=function(s){return new y4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new xP(n),this.Ii=new f4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new p4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new g4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){W("MemoryPersistence","Starting transaction:",e);const s=new _4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return O.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class _4 extends fb{constructor(e){super(),this.currentSequenceNumber=e}}class vp{constructor(e){this.persistence=e,this.Ri=new bx,this.Vi=null}static mi(e){return new vp(e)}get fi(){if(this.Vi)return this.Vi;throw X(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),O.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),O.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),O.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.fi,r=>{const s=J.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,le.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return O.or([()=>O.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class pf{constructor(e,n){this.persistence=e,this.pi=new hs(r=>Xt(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=RP(this,n)}static mi(e,n){return new pf(e,n)}Ei(){}di(e){return O.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return O.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?O.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,le.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=fh(e.data.value)),n}br(e,n,r){return O.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return O.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new ip("createOrUpgrade",n);r<1&&s>=1&&(function(l){l.createObjectStore(Tu)}(e),function(l){l.createObjectStore(eu,{keyPath:VV}),l.createObjectStore(or,{keyPath:u1,autoIncrement:!0}).createIndex(Qi,d1,{unique:!0}),l.createObjectStore(Oa)}(e),eI(e),function(l){l.createObjectStore(Fi)}(e));let o=O.resolve();return r<3&&s>=3&&(r!==0&&(function(l){l.deleteObjectStore(Fa),l.deleteObjectStore(La),l.deleteObjectStore(no)}(e),eI(e)),o=o.next(()=>function(l){const d=l.store(no),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:le.min().toTimestamp(),targetCount:0};return d.put(of,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(l,d){return d.store(or).J().next(f=>{l.deleteObjectStore(or),l.createObjectStore(or,{keyPath:u1,autoIncrement:!0}).createIndex(Qi,d1,{unique:!0});const m=d.store(or),w=f.map(x=>m.put(x));return O.waitFor(w)})}(e,i))),o=o.next(()=>{(function(l){l.createObjectStore(za,{keyPath:WV})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(l){l.createObjectStore(tu)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(l){l.createObjectStore(op,{keyPath:HV})})(e),function(l){l.createObjectStore(ap,{keyPath:qV})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(l){const d=l.createObjectStore(lp,{keyPath:eM});d.createIndex(xy,tM,{unique:!1}),d.createIndex(wb,nM,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(l){const d=l.createObjectStore(sf,{keyPath:OV});d.createIndex(dh,LV),d.createIndex(yb,FV)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Fi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(l){l.createObjectStore(cx,{keyPath:KV,autoIncrement:!0}).createIndex(vy,QV,{unique:!1}),l.createObjectStore(_c,{keyPath:YV}).createIndex(xb,JV,{unique:!1}),l.createObjectStore(wc,{keyPath:XV}).createIndex(_b,ZV,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(_c).clear()}).next(()=>{n.objectStore(wc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(l){l.createObjectStore(ux,{keyPath:rM})})(e)})),r<18&&s>=18&&qA()&&(o=o.next(()=>{n.objectStore(_c).clear()}).next(()=>{n.objectStore(wc).clear()})),o}wi(e){let n=0;return e.store(Fi).ee((r,s)=>{n+=ff(s)}).next(()=>{const r={byteSize:n};return e.store(tu).put(yy,r)})}yi(e){const n=e.store(eu),r=e.store(or);return n.J().next(s=>O.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,to],[i.userId,i.lastAcknowledgedBatchId]);return r.J(Qi,o).next(a=>O.forEach(a,l=>{se(l.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:l.batchId});const d=Ui(this.serializer,l);return SP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(Fa),r=e.store(Fi);return e.store(no).get(of).next(s=>{const i=[];return r.ee((o,a)=>{const l=new ke(o),d=function(f){return[0,Xt(f)]}(l);i.push(n.get(d).next(h=>h?O.resolve():(f=>n.put({targetId:0,path:Xt(f),sequenceNumber:s.highestListenSequenceNumber}))(l)))}).next(()=>O.waitFor(i))})}bi(e,n){e.createObjectStore(nu,{keyPath:GV});const r=n.store(nu),s=new Ax,i=o=>{if(s.add(o)){const a=o.lastSegment(),l=o.popLast();return r.put({collectionId:a,parent:Xt(l)})}};return n.store(Fi).ee({X:!0},(o,a)=>{const l=new ke(o);return i(l.popLast())}).next(()=>n.store(Oa).ee({X:!0},([o,a,l],d)=>{const h=Pr(a);return i(h.popLast())}))}Di(e){const n=e.store(La);return n.ee((r,s)=>{const i=sc(s),o=_P(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Fi),s=[];return r.ee((i,o)=>{const a=n.store(sf),l=function(f){return f.document?new J(ke.fromString(f.document.name).popFirst(5)):f.noDocument?J.fromSegments(f.noDocument.path):f.unknownDocument?J.fromSegments(f.unknownDocument.path):X(36783)}(o).path.toArray(),d={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>O.waitFor(s))}Fi(e,n){const r=n.store(or),s=jP(this.serializer),i=new Px(vp.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(l=>{let d=a.get(l.userId)??Ee();Ui(this.serializer,l).keys().forEach(h=>d=d.add(h)),a.set(l.userId,d)}),O.forEach(a,(l,d)=>{const h=new Qt(d),f=gp.wt(this.serializer,h),m=i.getIndexManager(h),w=yp.wt(h,this.serializer,m,i.referenceDelegate);return new DP(s,w,f,m).recalculateAndSaveOverlaysForDocumentKeys(new _y(n,pn.ce),l).next()})})}}function eI(t){t.createObjectStore(Fa,{keyPath:UV}).createIndex(lx,BV,{unique:!0}),t.createObjectStore(La,{keyPath:"targetId"}).createIndex(vb,zV,{unique:!0}),t.createObjectStore(no)}const Rs="IndexedDbPersistence",$m=18e5,Vm=5e3,Mm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",I4="main";class Cx{constructor(e,n,r,s,i,o,a,l,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Cx.v())throw new Q(B.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new c4(this,s),this.$i=n+I4,this.serializer=new xP(l),this.Ui=new ui(this.$i,this.Ni,new w4(this.serializer)),this.hi=new XM,this.Pi=new o4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=jP(this.serializer),this.Ii=new JM,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&mt(Rs,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Q(B.FAILED_PRECONDITION,Mm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new pn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Ed(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(Ti(e))return W(Rs,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return W(Rs,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return Hl(e).get(Vo).next(n=>O.resolve(this.es(n)))}ts(e){return Ed(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,$m)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=kt(n,za);return r.J().next(s=>{const i=this.ss(s,$m),o=s.filter(a=>i.indexOf(a)===-1);return O.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?O.resolve(!0):Hl(e).get(Vo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Vm)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Q(B.FAILED_PRECONDITION,Mm);return!1}}return!(!this.networkEnabled||!this.inForeground)||Ed(e).J().next(r=>this.ss(r,Vm).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&W(Rs,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[Tu,za],e=>{const n=new _y(e,pn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Ed(e).J().next(n=>this.ss(n,$m).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return yp.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new i4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return gp.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){W(Rs,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(l){return l===18?oM:l===17?Sb:l===16?iM:l===15?dx:l===14?Tb:l===13?Eb:l===12?sM:l===11?Ib:void X(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new _y(a,this.ci?this.ci.next():pn.ce),n==="readwrite-primary"?this.Hi(o).next(l=>!!l||this.Yi(o)).next(l=>{if(!l)throw mt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Q(B.FAILED_PRECONDITION,hb);return r(o)}).next(l=>this.Xi(o).next(()=>l)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return Hl(e).get(Vo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Vm)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Q(B.FAILED_PRECONDITION,Mm)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Hl(e).put(Vo,n)}static v(){return ui.v()}Zi(e){const n=Hl(e);return n.get(Vo).next(r=>this.es(r)?(W(Rs,"Releasing primary lease."),n.delete(Vo)):O.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(mt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;HA()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return W(Rs,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return mt(Rs,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){mt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Hl(t){return kt(t,Tu)}function Ed(t){return kt(t,za)}function NP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rx{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ee(),s=Ee();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Rx(e,n.fromCache,r,s)}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class E4{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $P{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return HA()?8:pb(Rt())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new E4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Ho()<=Se.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",qo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),O.resolve()):(Ho()<=Se.DEBUG&&W("QueryEngine","Query:",qo(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Ho()<=Se.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",qo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,$n(n))):O.resolve())}ys(e,n){if(T1(n))return O.resolve(null);let r=$n(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Ay(n,null,"F"),r=$n(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ee(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.Ds(n,a);return this.Cs(n,d,o,l.readTime)?this.ys(e,Ay(n,null,"F")):this.vs(e,d,n,l)}))})))}ws(e,n,r,s){return T1(n)||s.isEqual(le.min())?O.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?O.resolve(null):(Ho()<=Se.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),qo(n)),this.vs(e,o,n,ub(s,Ma)).next(a=>a))})}Ds(e,n){let r=new Oe(Hb(e));return n.forEach((s,i)=>{bu(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Ho()<=Se.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",qo(n)),this.ps.getDocumentsMatchingQuery(e,n,Mn.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kx="LocalStore",T4=3e8;class S4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Ke(pe),this.xs=new hs(i=>po(i),Su),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new DP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function VP(t,e,n,r){return new S4(t,e,n,r)}async function MP(t,e){const n=re(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let l=Ee();for(const d of s){o.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}return n.localDocuments.getDocuments(r,l).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function A4(t,e){const n=re(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,l,d,h){const f=d.batch,m=f.keys();let w=O.resolve();return m.forEach(x=>{w=w.next(()=>h.getEntry(l,x)).next(A=>{const T=d.docVersions.get(x);se(T!==null,48541),A.version.compareTo(T)<0&&(f.applyToRemoteDocument(A,d),A.isValidDocument()&&(A.setReadTime(d.commitVersion),h.addEntry(A)))})}),w.next(()=>a.mutationQueue.removeMutationBatch(l,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let l=Ee();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(l=l.add(a.batch.mutations[d].key));return l}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function OP(t){const e=re(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function b4(t,e){const n=re(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(yt.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,r)),s=s.insert(f,w),function(A,T,I){return A.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=T4?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,w,h)&&a.push(n.Pi.updateTargetData(i,w))});let l=Dn(),d=Ee();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(P4(i,o,e.documentUpdates).next(h=>{l=h.ks,d=h.qs})),!r.isEqual(le.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return O.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(n.Ms=s,i))}function P4(t,e,n){let r=Ee(),s=Ee();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Dn();return n.forEach((a,l)=>{const d=i.get(a);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),l.isNoDocument()&&l.version.isEqual(le.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):W(kx,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",l.version)}),{ks:o,qs:s}})}function C4(t,e){const n=re(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=to),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function mf(t,e){const n=re(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,O.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Gr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function Ka(t,e,n){const r=re(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Ti(o))throw o;W(kx,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function Ny(t,e,n){const r=re(t);let s=le.min(),i=Ee();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,d,h){const f=re(l),m=f.xs.get(h);return m!==void 0?O.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,$n(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(l=>{i=l})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:le.min(),n?i:Ee())).next(a=>(zP(r,Wb(e),a),{documents:a,Qs:i})))}function LP(t,e){const n=re(t),r=re(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function FP(t,e){const n=re(t),r=n.Os.get(e)||le.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,ub(r,Ma),Number.MAX_SAFE_INTEGER)).then(s=>(zP(n,e,s),s))}function zP(t,e,n){let r=t.Os.get(e)||le.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UP="firestore_clients";function tI(t,e){return`${UP}_${t}_${e}`}const BP="firestore_mutations";function nI(t,e,n){let r=`${BP}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const GP="firestore_targets";function Om(t,e){return`${GP}_${t}_${e}`}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ar="SharedClientState";class gf{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Q(s.error.code,s.error.message))),o?new gf(e,n,s.state,i):(mt(Ar,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Ac{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Q(r.error.code,r.error.message))),i?new Ac(e,r.state,s):(mt(Ar,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class yf{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=yx();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=mb(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new yf(e,i):(mt(Ar,`Failed to parse client data for instance '${e}': ${n}`),null)}}class jx{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new jx(n.clientId,n.onlineState):(mt(Ar,`Failed to parse online state: ${e}`),null)}}class $y{constructor(){this.activeTargetIds=yx()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Lm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Ke(pe),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=tI(this.persistenceKey,this.Js),this.no=function(l){return`firestore_sequence_number_${l}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new $y),this.ro=new RegExp(`^${UP}_${o}_([^_]*)$`),this.io=new RegExp(`^${BP}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${GP}_${o}_(\\d+)$`),this.oo=function(l){return`firestore_online_state_${l}`}(this.persistenceKey),this._o=function(l){return`firestore_bundle_loaded_v2_${l}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(tI(this.persistenceKey,r));if(s){const i=yf.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Om(this.persistenceKey,e));if(s){const i=Ac.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Om(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return W(Ar,"READ",e,n),n}setItem(e,n){W(Ar,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){W(Ar,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(W(Ar,"EVENT",n.key,n.newValue),n.key===this.eo)return void mt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=pn.ce;if(i!=null)try{const a=JSON.parse(i);se(typeof a=="number",30636,{So:i}),o=a}catch(a){mt(Ar,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==pn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new gf(this.currentUser,e,n,r),i=nI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=nI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Om(this.persistenceKey,e),i=new Ac(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return yf.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return gf.Ws(new Qt(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return Ac.Ws(s,n)}uo(e){return jx.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);W(Ar,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(l=>{s.has(l)||o.push(l)}),s.forEach(l=>{i.has(l)||a.push(l)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=yx();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class WP{constructor(){this.Mo=new $y,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new $y,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R4{Oo(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rI="ConnectivityMonitor";class sI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){W(rI,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){W(rI,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Td=null;function Vy(){return Td===null?Td=function(){return 268435456+Math.round(2147483648*Math.random())}():Td++,"0x"+Td.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fm="RestConnection",k4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class j4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===af?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=Vy(),a=this.zo(e,n.toUriEncodedString());W(Fm,`Sending RPC '${e}' ${o}:`,a,r);const l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,s,i);const{host:d}=new URL(a),h=ol(d);return this.Jo(e,a,l,r,h).then(f=>(W(Fm,`Received RPC '${e}' ${o}: `,f),f),f=>{throw Jc(Fm,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+ll}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=k4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kt="WebChannelConnection";class N4 extends j4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Vy();return new Promise((a,l)=>{const d=new tb;d.setWithCredentials(!0),d.listenOnce(nb.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case lh.NO_ERROR:const f=d.getResponseJson();W(Kt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case lh.TIMEOUT:W(Kt,`RPC '${e}' ${o} timed out`),l(new Q(B.DEADLINE_EXCEEDED,"Request time out"));break;case lh.HTTP_ERROR:const m=d.getStatus();if(W(Kt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const x=w==null?void 0:w.error;if(x&&x.status&&x.message){const A=function(I){const v=I.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(v)>=0?v:B.UNKNOWN}(x.status);l(new Q(A,x.message))}else l(new Q(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new Q(B.UNAVAILABLE,"Connection failed."));break;default:X(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{W(Kt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);W(Kt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Vy(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=ib(),a=sb(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,n,r),l.encodeInitMessageHeaders=!0;const h=i.join("");W(Kt,`Creating RPC '${e}' stream ${s}: ${h}`,l);const f=o.createWebChannel(h,l);this.I_(f);let m=!1,w=!1;const x=new D4({Yo:T=>{w?W(Kt,`Not sending because RPC '${e}' stream ${s} is closed:`,T):(m||(W(Kt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),W(Kt,`RPC '${e}' stream ${s} sending:`,T),f.send(T))},Zo:()=>f.close()}),A=(T,I,v)=>{T.listen(I,_=>{try{v(_)}catch(j){setTimeout(()=>{throw j},0)}})};return A(f,tc.EventType.OPEN,()=>{w||(W(Kt,`RPC '${e}' stream ${s} transport opened.`),x.o_())}),A(f,tc.EventType.CLOSE,()=>{w||(w=!0,W(Kt,`RPC '${e}' stream ${s} transport closed`),x.a_(),this.E_(f))}),A(f,tc.EventType.ERROR,T=>{w||(w=!0,Jc(Kt,`RPC '${e}' stream ${s} transport errored. Name:`,T.name,"Message:",T.message),x.a_(new Q(B.UNAVAILABLE,"The operation could not be completed")))}),A(f,tc.EventType.MESSAGE,T=>{var I;if(!w){const v=T.data[0];se(!!v,16349);const _=v,j=(_==null?void 0:_.error)||((I=_[0])==null?void 0:I.error);if(j){W(Kt,`RPC '${e}' stream ${s} received error:`,j);const $=j.status;let N=function(S){const C=xt[S];if(C!==void 0)return iP(C)}($),E=j.message;N===void 0&&(N=B.INTERNAL,E="Unknown error status: "+$+" with message "+j.message),w=!0,x.a_(new Q(N,E)),f.close()}else W(Kt,`RPC '${e}' stream ${s} received:`,v),x.u_(v)}}),A(a,rb.STAT_EVENT,T=>{T.stat===py.PROXY?W(Kt,`RPC '${e}' stream ${s} detected buffering proxy`):T.stat===py.NOPROXY&&W(Kt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{x.__()},0),x}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HP(){return typeof window<"u"?window:null}function vh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xp(t){return new LM(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dx{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&W("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iI="PersistentStream";class qP{constructor(e,n,r,s,i,o,a,l){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Dx(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(mt(n.toString()),mt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Q(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return W(iI,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(W(iI,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class $4 extends qP{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=BM(this.serializer,e),r=function(i){if(!("targetChange"in i))return le.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?le.min():o.readTime?Lt(o.readTime):le.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Cy(this.serializer),n.addTarget=function(i,o){let a;const l=o.target;if(a=cf(l)?{documents:fP(i,l)}:{query:pP(i,l).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=lP(i,o.resumeToken);const d=by(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(le.min())>0){a.readTime=qa(i,o.snapshotVersion.toTimestamp());const d=by(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=WM(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Cy(this.serializer),n.removeTarget=e,this.q_(n)}}class V4 extends qP{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return se(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,se(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){se(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=GM(e.writeResults,e.commitTime),r=Lt(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Cy(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>lu(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M4{}class O4 extends M4{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Py(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(B.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,Py(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Q(B.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class L4{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(mt(n),this.aa=!1):W("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _o="RemoteStore";class F4{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{Ao(this)&&(W(_o,"Restarting streams for network reachability change."),await async function(l){const d=re(l);d.Ea.add(4),await Ru(d),d.Ra.set("Unknown"),d.Ea.delete(4),await _p(d)}(this))})}),this.Ra=new L4(r,s)}}async function _p(t){if(Ao(t))for(const e of t.da)await e(!0)}async function Ru(t){for(const e of t.da)await e(!1)}function wp(t,e){const n=re(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Vx(n)?$x(n):hl(n).O_()&&Nx(n,e))}function Qa(t,e){const n=re(t),r=hl(n);n.Ia.delete(e),r.O_()&&KP(n,e),n.Ia.size===0&&(r.O_()?r.L_():Ao(n)&&n.Ra.set("Unknown"))}function Nx(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}hl(t).Y_(e)}function KP(t,e){t.Va.Ue(e),hl(t).Z_(e)}function $x(t){t.Va=new $M({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),hl(t).start(),t.Ra.ua()}function Vx(t){return Ao(t)&&!hl(t).x_()&&t.Ia.size>0}function Ao(t){return re(t).Ea.size===0}function QP(t){t.Va=void 0}async function z4(t){t.Ra.set("Online")}async function U4(t){t.Ia.forEach((e,n)=>{Nx(t,e)})}async function B4(t,e){QP(t),Vx(t)?(t.Ra.ha(e),$x(t)):t.Ra.set("Unknown")}async function G4(t,e,n){if(t.Ra.set("Online"),e instanceof aP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){W(_o,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await vf(t,r)}else if(e instanceof gh?t.Va.Ze(e):e instanceof oP?t.Va.st(e):t.Va.tt(e),!n.isEqual(le.min()))try{const r=await OP(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(l.resumeToken,o))}}),a.targetMismatches.forEach((l,d)=>{const h=i.Ia.get(l);if(!h)return;i.Ia.set(l,h.withResumeToken(yt.EMPTY_BYTE_STRING,h.snapshotVersion)),KP(i,l);const f=new Gr(h.target,l,d,h.sequenceNumber);Nx(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){W(_o,"Failed to raise snapshot:",r),await vf(t,r)}}async function vf(t,e,n){if(!Ti(e))throw e;t.Ea.add(1),await Ru(t),t.Ra.set("Offline"),n||(n=()=>OP(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{W(_o,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await _p(t)})}function YP(t,e){return e().catch(n=>vf(t,n,e))}async function dl(t){const e=re(t),n=gi(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:to;for(;W4(e);)try{const s=await C4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,H4(e,s)}catch(s){await vf(e,s)}JP(e)&&XP(e)}function W4(t){return Ao(t)&&t.Ta.length<10}function H4(t,e){t.Ta.push(e);const n=gi(t);n.O_()&&n.X_&&n.ea(e.mutations)}function JP(t){return Ao(t)&&!gi(t).x_()&&t.Ta.length>0}function XP(t){gi(t).start()}async function q4(t){gi(t).ra()}async function K4(t){const e=gi(t);for(const n of t.Ta)e.ea(n.mutations)}async function Q4(t,e,n){const r=t.Ta.shift(),s=wx.from(r,e,n);await YP(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await dl(t)}async function Y4(t,e){e&&gi(t).X_&&await async function(r,s){if(function(o){return sP(o)&&o!==B.ABORTED}(s.code)){const i=r.Ta.shift();gi(r).B_(),await YP(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await dl(r)}}(t,e),JP(t)&&XP(t)}async function oI(t,e){const n=re(t);n.asyncQueue.verifyOperationInProgress(),W(_o,"RemoteStore received new credentials");const r=Ao(n);n.Ea.add(3),await Ru(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await _p(n)}async function My(t,e){const n=re(t);e?(n.Ea.delete(2),await _p(n)):e||(n.Ea.add(2),await Ru(n),n.Ra.set("Unknown"))}function hl(t){return t.ma||(t.ma=function(n,r,s){const i=re(n);return i.sa(),new $4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:z4.bind(null,t),t_:U4.bind(null,t),r_:B4.bind(null,t),H_:G4.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),Vx(t)?$x(t):t.Ra.set("Unknown")):(await t.ma.stop(),QP(t))})),t.ma}function gi(t){return t.fa||(t.fa=function(n,r,s){const i=re(n);return i.sa(),new V4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:q4.bind(null,t),r_:Y4.bind(null,t),ta:K4.bind(null,t),na:Q4.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await dl(t)):(await t.fa.stop(),t.Ta.length>0&&(W(_o,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mx{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new fr,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new Mx(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Ip(t,e){if(mt("AsyncQueue",`${e}: ${t}`),Ti(t))return new Q(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ya{static emptySet(e){return new ya(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||J.comparator(n.key,r.key):(n,r)=>J.comparator(n.key,r.key),this.keyedMap=nc(),this.sortedSet=new Ke(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof ya)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new ya;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aI{constructor(){this.ga=new Ke(J.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):X(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ya{constructor(e,n,r,s,i,o,a,l,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new Ya(e,n,ya.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&hp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J4{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class X4{constructor(){this.queries=lI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=re(n),i=s.queries;s.queries=lI(),i.forEach((o,a)=>{for(const l of a.Sa)l.onError(r)})})(this,new Q(B.ABORTED,"Firestore shutting down"))}}function lI(){return new hs(t=>Gb(t),hp)}async function ZP(t,e){const n=re(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new J4,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=Ip(o,`Initialization of query '${qo(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&Ox(n)}async function eC(t,e){const n=re(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function Z4(t,e){const n=re(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&Ox(n)}function eO(t,e,n){const r=re(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function Ox(t){t.Ca.forEach(e=>{e.next()})}var Oy,cI;(cI=Oy||(Oy={})).Ma="default",cI.Cache="cache";class tC{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Ya(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=Ya.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Oy.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nC{constructor(e){this.key=e}}class rC{constructor(e){this.key=e}}class tO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ee(),this.mutatedKeys=Ee(),this.eu=Hb(e),this.tu=new ya(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new aI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),w=bu(this.query,f)?f:null,x=!!m&&this.mutatedKeys.has(m.key),A=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let T=!1;m&&w?m.data.isEqual(w.data)?x!==A&&(r.track({type:3,doc:w}),T=!0):this.su(m,w)||(r.track({type:2,doc:w}),T=!0,(l&&this.eu(w,l)>0||d&&this.eu(w,d)<0)&&(a=!0)):!m&&w?(r.track({type:0,doc:w}),T=!0):m&&!w&&(r.track({type:1,doc:m}),T=!0,(l||d)&&(a=!0)),T&&(w?(o=o.add(w),i=A?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(w,x){const A=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return X(20277,{Rt:T})}};return A(w)-A(x)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],l=this.Xa.size===0&&this.current&&!s?1:0,d=l!==this.Za;return this.Za=l,o.length!==0||d?{snapshot:new Ya(this.query,e.tu,i,o,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new aI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ee(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new rC(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new nC(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ee();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return Ya.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const fl="SyncEngine";class nO{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class rO{constructor(e){this.key=e,this.hu=!1}}class sO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new hs(a=>Gb(a),hp),this.Iu=new Map,this.Eu=new Set,this.du=new Ke(J.comparator),this.Au=new Map,this.Ru=new bx,this.Vu={},this.mu=new Map,this.fu=xo.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function iO(t,e,n=!0){const r=Ep(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await sC(r,e,n,!0),s}async function oO(t,e){const n=Ep(t);await sC(n,e,!0,!1)}async function sC(t,e,n,r){const s=await mf(t.localStore,$n(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await Lx(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&wp(t.remoteStore,s),a}async function Lx(t,e,n,r,s){t.pu=(f,m,w)=>async function(A,T,I,v){let _=T.view.ru(I);_.Cs&&(_=await Ny(A.localStore,T.query,!1).then(({documents:E})=>T.view.ru(E,_)));const j=v&&v.targetChanges.get(T.targetId),$=v&&v.targetMismatches.get(T.targetId)!=null,N=T.view.applyChanges(_,A.isPrimaryClient,j,$);return Ly(A,T.targetId,N.au),N.snapshot}(t,f,m,w);const i=await Ny(t.localStore,e,!0),o=new tO(e,i.Qs),a=o.ru(i.documents),l=Cu.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,l);Ly(t,n,d.au);const h=new nO(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function aO(t,e,n){const r=re(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!hp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ka(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&Qa(r.remoteStore,s.targetId),Ja(r,s.targetId)}).catch(Ei)):(Ja(r,s.targetId),await Ka(r.localStore,s.targetId,!0))}async function lO(t,e){const n=re(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Qa(n.remoteStore,r.targetId))}async function cO(t,e,n){const r=Bx(t);try{const s=await function(o,a){const l=re(o),d=Ve.now(),h=a.reduce((w,x)=>w.add(x.key),Ee());let f,m;return l.persistence.runTransaction("Locally write mutations","readwrite",w=>{let x=Dn(),A=Ee();return l.Ns.getEntries(w,h).next(T=>{x=T,x.forEach((I,v)=>{v.isValidDocument()||(A=A.add(I))})}).next(()=>l.localDocuments.getOverlayedDocuments(w,x)).next(T=>{f=T;const I=[];for(const v of a){const _=kM(v,f.get(v.key).overlayedDocument);_!=null&&I.push(new fs(v.key,_,$b(_.value.mapValue),ot.exists(!0)))}return l.mutationQueue.addMutationBatch(w,d,I,a)}).next(T=>{m=T;const I=T.applyToLocalDocumentSet(f,A);return l.documentOverlayCache.saveOverlays(w,T.batchId,I)})}).then(()=>({batchId:m.batchId,changes:Kb(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,l){let d=o.Vu[o.currentUser.toKey()];d||(d=new Ke(pe)),d=d.insert(a,l),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ai(r,s.changes),await dl(r.remoteStore)}catch(s){const i=Ip(s,"Failed to persist write");n.reject(i)}}async function iC(t,e){const n=re(t);try{const r=await b4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(se(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?se(o.hu,14607):s.removedDocuments.size>0&&(se(o.hu,42227),o.hu=!1))}),await Ai(n,r,e)}catch(r){await Ei(r)}}function uI(t,e,n){const r=re(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const l=re(o);l.onlineState=a;let d=!1;l.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&Ox(l)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function uO(t,e,n){const r=re(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Ke(J.comparator);o=o.insert(i,nt.newNoDocument(i,le.min()));const a=Ee().add(i),l=new Pu(le.min(),new Map,new Ke(pe),o,a);await iC(r,l),r.du=r.du.remove(i),r.Au.delete(e),Ux(r)}else await Ka(r.localStore,e,!1).then(()=>Ja(r,e,n)).catch(Ei)}async function dO(t,e){const n=re(t),r=e.batch.batchId;try{const s=await A4(n.localStore,e);zx(n,r,null),Fx(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ai(n,s)}catch(s){await Ei(s)}}async function hO(t,e,n){const r=re(t);try{const s=await function(o,a){const l=re(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return l.mutationQueue.lookupMutationBatch(d,a).next(f=>(se(f!==null,37113),h=f.keys(),l.mutationQueue.removeMutationBatch(d,f))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>l.localDocuments.getDocuments(d,h))})}(r.localStore,e);zx(r,e,n),Fx(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ai(r,s)}catch(s){await Ei(s)}}function Fx(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function zx(t,e,n){const r=re(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function Ja(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||oC(t,r)})}function oC(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(Qa(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Ux(t))}function Ly(t,e,n){for(const r of n)r instanceof nC?(t.Ru.addReference(r.key,e),fO(t,r)):r instanceof rC?(W(fl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||oC(t,r.key)):X(19791,{wu:r})}function fO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(W(fl,"New document in limbo: "+n),t.Eu.add(r),Ux(t))}function Ux(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new J(ke.fromString(e)),r=t.fu.next();t.Au.set(r,new rO(n)),t.du=t.du.insert(n,r),wp(t.remoteStore,new Gr($n(Au(n.path)),r,"TargetPurposeLimboResolution",pn.ce))}}async function Ai(t,e,n){const r=re(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,l)=>{o.push(r.pu(l,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(l.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(l.targetId,f?"current":"not-current")}if(d){s.push(d);const f=Rx.As(l.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(l,d){const h=re(l);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>O.forEach(d,m=>O.forEach(m.Es,w=>h.persistence.referenceDelegate.addReference(f,m.targetId,w)).next(()=>O.forEach(m.ds,w=>h.persistence.referenceDelegate.removeReference(f,m.targetId,w)))))}catch(f){if(!Ti(f))throw f;W(kx,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const w=h.Ms.get(m),x=w.snapshotVersion,A=w.withLastLimboFreeSnapshotVersion(x);h.Ms=h.Ms.insert(m,A)}}}(r.localStore,i))}async function pO(t,e){const n=re(t);if(!n.currentUser.isEqual(e)){W(fl,"User change. New user:",e.toKey());const r=await MP(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(l=>{l.reject(new Q(B.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ai(n,r.Ls)}}function mO(t,e){const n=re(t),r=n.Au.get(e);if(r&&r.hu)return Ee().add(r.key);{let s=Ee();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function gO(t,e){const n=re(t),r=await Ny(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Ly(n,e.targetId,s.au),s}async function yO(t,e){const n=re(t);return FP(n.localStore,e).then(r=>Ai(n,r))}async function vO(t,e,n,r){const s=re(t),i=await function(a,l){const d=re(a),h=re(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,l).next(m=>m?d.localDocuments.getDocuments(f,m):O.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await dl(s.remoteStore):n==="acknowledged"||n==="rejected"?(zx(s,e,r||null),Fx(s,e),function(a,l){re(re(a).mutationQueue).ir(l)}(s.localStore,e)):X(6720,"Unknown batchState",{Su:n}),await Ai(s,i)):W(fl,"Cannot apply mutation batch with id: "+e)}async function xO(t,e){const n=re(t);if(Ep(n),Bx(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await dI(n,r.toArray());n.gu=!0,await My(n.remoteStore,!0);for(const i of s)wp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(Ja(n,o),Ka(n.localStore,o,!0))),Qa(n.remoteStore,o)}),await s,await dI(n,r),function(o){const a=re(o);a.Au.forEach((l,d)=>{Qa(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new Ke(J.comparator)}(n),n.gu=!1,await My(n.remoteStore,!1)}}async function dI(t,e,n){const r=re(t),s=[],i=[];for(const o of e){let a;const l=r.Iu.get(o);if(l&&l.length!==0){a=await mf(r.localStore,$n(l[0]));for(const d of l){const h=r.Tu.get(d),f=await gO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await LP(r.localStore,o);a=await mf(r.localStore,d),await Lx(r,aC(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function aC(t){return Bb(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function _O(t){return function(n){return re(re(n).persistence).Ts()}(re(t).localStore)}async function wO(t,e,n,r){const s=re(t);if(s.gu)return void W(fl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await FP(s.localStore,Wb(i[0])),a=Pu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",yt.EMPTY_BYTE_STRING);await Ai(s,o,a);break}case"rejected":await Ka(s.localStore,e,!0),Ja(s,e,r);break;default:X(64155,n)}}async function IO(t,e,n){const r=Ep(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){W(fl,"Adding an already active target "+s);continue}const i=await LP(r.localStore,s),o=await mf(r.localStore,i);await Lx(r,aC(i),o.targetId,!1,o.resumeToken),wp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await Ka(r.localStore,s,!1).then(()=>{Qa(r.remoteStore,s),Ja(r,s)}).catch(Ei)}}function Ep(t){const e=re(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=iC.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=mO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=uO.bind(null,e),e.Pu.H_=Z4.bind(null,e.eventManager),e.Pu.yu=eO.bind(null,e.eventManager),e}function Bx(t){const e=re(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=dO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=hO.bind(null,e),e}class cu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=xp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return VP(this.persistence,new $P,e.initialUser,this.serializer)}Cu(e){return new Px(vp.mi,this.serializer)}Du(e){return new WP}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}cu.provider={build:()=>new cu};class EO extends cu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){se(this.persistence.referenceDelegate instanceof pf,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new CP(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Yt.withCacheSize(this.cacheSizeBytes):Yt.DEFAULT;return new Px(r=>pf.mi(r,n),this.serializer)}}class lC extends cu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await Bx(this.xu.syncEngine),await dl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return VP(this.persistence,new $P,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new CP(r,e.asyncQueue,n)}Mu(e,n){const r=new NV(n,this.persistence);return new DV(e.asyncQueue,r)}Cu(e){const n=NP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Yt.withCacheSize(this.cacheSizeBytes):Yt.DEFAULT;return new Cx(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,HP(),vh(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new WP}}class TO extends lC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Lm&&(this.sharedClientState.syncEngine={Co:vO.bind(null,n),vo:wO.bind(null,n),Fo:IO.bind(null,n),Ts:_O.bind(null,n),Do:yO.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await xO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=HP();if(!Lm.v(n))throw new Q(B.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=NP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Lm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class uu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>uI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=pO.bind(null,this.syncEngine),await My(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new X4}()}createDatastore(e){const n=xp(e.databaseInfo.databaseId),r=function(i){return new N4(i)}(e.databaseInfo);return function(i,o,a,l){return new O4(i,o,a,l)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new F4(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>uI(this.syncEngine,n,0),function(){return sI.v()?new sI:new R4}())}createSyncEngine(e,n){return function(s,i,o,a,l,d,h){const f=new sO(s,i,o,a,l,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=re(s);W(_o,"RemoteStore shutting down."),i.Ea.add(5),await Ru(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}uu.provider={build:()=>new uu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cC{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):mt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=re(s),a={documents:i.map(f=>au(o.serializer,f))},l=await o.Ho("BatchGetDocuments",o.serializer.databaseId,ke.emptyPath(),a,i.length),d=new Map;l.forEach(f=>{const m=UM(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());se(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new ul(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=J.fromPath(r);this.mutations.push(new xx(s,this.precondition(s)))}),await async function(r,s){const i=re(r),o={writes:s.map(a=>lu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,ke.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw X(50498,{Gu:e.constructor.name});n=le.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Q(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(le.min())?ot.exists(!1):ot.updateTime(n):ot.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(le.min()))throw new Q(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ot.updateTime(n)}return ot.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new Dx(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new SO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Eu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!sP(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yi="FirestoreClient";class bO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Qt.UNAUTHENTICATED,this.clientId=sx.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{W(yi,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(W(yi,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new fr;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Ip(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function zm(t,e){t.asyncQueue.verifyOperationInProgress(),W(yi,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await MP(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function hI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await uC(t);W(yi,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>oI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>oI(e.remoteStore,s)),t._onlineComponents=e}async function uC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){W(yi,"Using user provided OfflineComponentProvider");try{await zm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===B.FAILED_PRECONDITION||s.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;Jc("Error using user provided cache. Falling back to memory cache: "+n),await zm(t,new cu)}}else W(yi,"Using default OfflineComponentProvider"),await zm(t,new EO(void 0));return t._offlineComponents}async function Gx(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(W(yi,"Using user provided OnlineComponentProvider"),await hI(t,t._uninitializedComponentsProvider._online)):(W(yi,"Using default OnlineComponentProvider"),await hI(t,new uu))),t._onlineComponents}function PO(t){return uC(t).then(e=>e.localStore)}function CO(t){return Gx(t).then(e=>e.syncEngine)}function RO(t){return Gx(t).then(e=>e.datastore)}async function Fy(t){const e=await Gx(t),n=e.eventManager;return n.onListen=iO.bind(null,e.syncEngine),n.onUnlisten=aO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=oO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=lO.bind(null,e.syncEngine),n}function kO(t,e){const n=new fr;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=re(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Q(B.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const l=Ip(a,`Failed to get document '${i} from cache`);o.reject(l)}}(await PO(t),e,n)),n.promise}function jO(t,e,n={}){const r=new fr;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,l,d){const h=new cC({next:m=>{h.Nu(),o.enqueueAndForget(()=>eC(i,f));const w=m.docs.has(a);!w&&m.fromCache?d.reject(new Q(B.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&l&&l.source==="server"?d.reject(new Q(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new tC(Au(a.path),h,{includeMetadataChanges:!0,qa:!0});return ZP(i,f)}(await Fy(t),t.asyncQueue,e,n,r)),r.promise}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dC(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fI=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DO="firestore.googleapis.com",pI=!0;class mI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=DO,this.ssl=pI}else this.host=e.host,this.ssl=e.ssl??pI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=TP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<PP)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}RV("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=dC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Wx{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new mI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new mI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new wV;switch(r.type){case"firstParty":return new TV(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=fI.get(n);r&&(W("ComponentProvider","Removing Datastore"),fI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tp{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Tp(this.firestore,e,this._query)}}class at{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new di(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new at(this.firestore,e,this._key)}toJSON(){return{type:at._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Iu(n,at._jsonSchema))return new at(e,r||null,new J(ke.fromString(n.referencePath)))}}at._jsonSchemaVersion="firestore/documentReference/1.0",at._jsonSchema={type:St("string",at._jsonSchemaVersion),referencePath:St("string")};class di extends Tp{constructor(e,n,r){super(e,n,Au(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new at(this.firestore,null,new J(e))}withConverter(e){return new di(this.firestore,e,this._path)}}function ua(t,e,...n){if(t=ht(t),lb("collection","path",e),t instanceof Wx){const r=ke.fromString(e,...n);return i1(r),new di(t,null,r)}{if(!(t instanceof at||t instanceof di))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(ke.fromString(e,...n));return i1(r),new di(t.firestore,null,r)}}function rt(t,e,...n){if(t=ht(t),arguments.length===1&&(e=sx.newId()),lb("doc","path",e),t instanceof Wx){const r=ke.fromString(e,...n);return s1(r),new at(t,null,new J(r))}{if(!(t instanceof at||t instanceof di))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(ke.fromString(e,...n));return s1(r),new at(t.firestore,t instanceof di?t.converter:null,new J(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gI="AsyncQueue";class yI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Dx(this,"async_queue_retry"),this._c=()=>{const r=vh();r&&W(gI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=vh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=vh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new fr;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ti(e))throw e;W(gI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,mt("INTERNAL UNHANDLED ERROR: ",vI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Mx.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&X(47125,{Pc:vI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function vI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
`+t.stack),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class Vr extends Wx{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new yI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new yI(e),this._firestoreClient=void 0,await e}}}function NO(t,e,n){n||(n=af);const r=nx(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(ss(i,e))return s;throw new Q(B.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(B.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<PP)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&ol(e.host)&&GA(e.host),r.initialize({options:e,instanceIdentifier:n})}function pl(t){if(t._terminated)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||$O(t),t._firestoreClient}function $O(t){var r,s,i;const e=t._freezeSettings(),n=function(a,l,d,h){return new lM(a,l,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,dC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new bO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const l=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(l),_online:l}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new kn(yt.fromBase64String(e))}catch(n){throw new Q(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new kn(yt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:kn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Iu(e,kn._jsonSchema))return kn.fromBase64String(e.bytes)}}kn._jsonSchemaVersion="firestore/bytes/1.0",kn._jsonSchema={type:St("string",kn._jsonSchemaVersion),bytes:St("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ml{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Q(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new it(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gl{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Q(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Q(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return pe(this._lat,e._lat)||pe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:jr._jsonSchemaVersion}}static fromJSON(e){if(Iu(e,jr._jsonSchema))return new jr(e.latitude,e.longitude)}}jr._jsonSchemaVersion="firestore/geoPoint/1.0",jr._jsonSchema={type:St("string",jr._jsonSchemaVersion),latitude:St("number"),longitude:St("number")};/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Dr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Iu(e,Dr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Dr(e.vectorValues);throw new Q(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Dr._jsonSchemaVersion="firestore/vectorValue/1.0",Dr._jsonSchema={type:St("string",Dr._jsonSchemaVersion),vectorValues:St("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VO=/^__.*__$/;class MO{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new fs(e,this.data,this.fieldMask,n,this.fieldTransforms):new cl(e,this.data,n,this.fieldTransforms)}}class hC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new fs(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function fC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw X(40011,{Ac:t})}}class Sp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Sp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return xf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(fC(this.Ac)&&VO.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class OO{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||xp(e)}Cc(e,n,r,s=!1){return new Sp({Ac:e,methodName:n,Dc:r,path:it.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Ap(t){const e=t._freezeSettings(),n=xp(t._databaseId);return new OO(t._databaseId,!!e.ignoreUndefinedProperties,n)}function Hx(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);Xx("Data must be an object, but it was:",o,r);const a=mC(r,o);let l,d;if(i.merge)l=new mn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=zy(e,f,n);if(!o.contains(m))throw new Q(B.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);yC(h,m)||h.push(m)}l=new mn(h),d=o.fieldTransforms.filter(f=>l.covers(f.field))}else l=null,d=o.fieldTransforms;return new MO(new Ut(a),l,d)}class ku extends gl{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof ku}}function pC(t,e,n){return new Sp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class qx extends gl{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=pC(this,e,!0),r=this.vc.map(i=>yl(i,n)),s=new mo(r);return new pp(e.path,s)}isEqual(e){return e instanceof qx&&ss(this.vc,e.vc)}}class Kx extends gl{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=pC(this,e,!0),r=this.vc.map(i=>yl(i,n)),s=new go(r);return new pp(e.path,s)}isEqual(e){return e instanceof Kx&&ss(this.vc,e.vc)}}class Qx extends gl{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new Ha(e.serializer,Jb(e.serializer,this.Fc));return new pp(e.path,n)}isEqual(e){return e instanceof Qx&&this.Fc===e.Fc}}function Yx(t,e,n,r){const s=t.Cc(1,e,n);Xx("Data must be an object, but it was:",s,r);const i=[],o=Ut.empty();Si(r,(l,d)=>{const h=Zx(e,l,n);d=ht(d);const f=s.yc(h);if(d instanceof ku)i.push(h);else{const m=yl(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new mn(i);return new hC(o,a,s.fieldTransforms)}function Jx(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[zy(e,r,n)],l=[s];if(i.length%2!=0)throw new Q(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(zy(e,i[m])),l.push(i[m+1]);const d=[],h=Ut.empty();for(let m=a.length-1;m>=0;--m)if(!yC(d,a[m])){const w=a[m];let x=l[m];x=ht(x);const A=o.yc(w);if(x instanceof ku)d.push(w);else{const T=yl(x,A);T!=null&&(d.push(w),h.set(w,T))}}const f=new mn(d);return new hC(h,f,o.fieldTransforms)}function yl(t,e){if(gC(t=ht(t)))return Xx("Unsupported field value:",e,t),mC(t,e);if(t instanceof gl)return function(r,s){if(!fC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let l=yl(a,s.wc(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=ht(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return Jb(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Ve.fromDate(r);return{timestampValue:qa(s.serializer,i)}}if(r instanceof Ve){const i=new Ve(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:qa(s.serializer,i)}}if(r instanceof jr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof kn)return{bytesValue:lP(s.serializer,r._byteString)};if(r instanceof at){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Tx(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Dr)return function(o,a){return{mapValue:{fields:{[fx]:{stringValue:px},[Ua]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return vx(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${ix(r)}`)}(t,e)}function mC(t,e){const n={};return Ab(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Si(t,(r,s)=>{const i=yl(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function gC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Ve||t instanceof jr||t instanceof kn||t instanceof at||t instanceof gl||t instanceof Dr)}function Xx(t,e,n){if(!gC(n)||!cb(n)){const r=ix(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function zy(t,e,n){if((e=ht(e))instanceof ml)return e._internalPath;if(typeof e=="string")return Zx(t,e);throw xf("Field path arguments must be of type string or ",t,!1,void 0,n)}const LO=new RegExp("[~\\*/\\[\\]]");function Zx(t,e,n){if(e.search(LO)>=0)throw xf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new ml(...e.split("."))._internalPath}catch{throw xf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function xf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new Q(B.INVALID_ARGUMENT,a+t+l)}function yC(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _f{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new at(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new FO(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(vC("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class FO extends _f{data(){return super.data()}}function vC(t,e){return typeof e=="string"?Zx(t,e):e instanceof ml?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zO(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Q(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class xC{convertValue(e,n="none"){switch(pi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return et(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(as(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw X(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Si(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Ua].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>et(o.doubleValue));return new Dr(n)}convertGeoPoint(e){return new jr(et(e.latitude),et(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=cp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(ru(e));default:return null}}convertTimestamp(e){const n=os(e);return new Ve(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=ke.fromString(e);se(vP(r),9688,{name:e});const s=new fo(r.get(1),r.get(3)),i=new J(r.popFirst(5));return s.isEqual(n)||mt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function e_(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class UO extends xC{constructor(e){super(),this.firestore=e}convertBytes(e){return new kn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}class Yi{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Yr extends _f{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new xh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(vC("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Yr._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Yr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Yr._jsonSchema={type:St("string",Yr._jsonSchemaVersion),bundleSource:St("string","DocumentSnapshot"),bundleName:St("string"),bundle:St("string")};class xh extends Yr{data(e={}){return super.data(e)}}class va{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new Yi(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new xh(this._firestore,this._userDataWriter,r.key,r,new Yi(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Q(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const l=new xh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Yi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const l=new xh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Yi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:BO(a.type),doc:l,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=va._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=sx.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function BO(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return X(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GO(t){t=_n(t,at);const e=_n(t.firestore,Vr);return jO(pl(e),t._key).then(n=>_C(e,t,n))}va._jsonSchemaVersion="firestore/querySnapshot/1.0",va._jsonSchema={type:St("string",va._jsonSchemaVersion),bundleSource:St("string","QuerySnapshot"),bundleName:St("string"),bundle:St("string")};class bp extends xC{constructor(e){super(),this.firestore=e}convertBytes(e){return new kn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}function WO(t){t=_n(t,at);const e=_n(t.firestore,Vr),n=pl(e),r=new bp(e);return kO(n,t._key).then(s=>new Yr(e,r,t._key,s,new Yi(s!==null&&s.hasLocalMutations,!0),t.converter))}function Tr(t,e,n){t=_n(t,at);const r=_n(t.firestore,Vr),s=e_(t.converter,e,n);return Pp(r,[Hx(Ap(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,ot.none())])}function rr(t,e,n,...r){t=_n(t,at);const s=_n(t.firestore,Vr),i=Ap(s);let o;return o=typeof(e=ht(e))=="string"||e instanceof ml?Jx(i,"updateDoc",t._key,e,n,r):Yx(i,"updateDoc",t._key,e),Pp(s,[o.toMutation(t._key,ot.exists(!0))])}function ic(t){return Pp(_n(t.firestore,Vr),[new ul(t._key,ot.none())])}function qs(t,...e){var l,d,h;t=ht(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||xI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(xI(e[r])){const f=e[r];e[r]=(l=f.next)==null?void 0:l.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof at)o=_n(t.firestore,Vr),a=Au(t._key.path),i={next:f=>{e[r]&&e[r](_C(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=_n(t,Tp);o=_n(f.firestore,Vr),a=f._query;const m=new bp(o);i={next:w=>{e[r]&&e[r](new va(o,m,f,w))},error:e[r+1],complete:e[r+2]},zO(t._query)}return function(m,w,x,A){const T=new cC(A),I=new tC(w,T,x);return m.asyncQueue.enqueueAndForget(async()=>ZP(await Fy(m),I)),()=>{T.Nu(),m.asyncQueue.enqueueAndForget(async()=>eC(await Fy(m),I))}}(pl(o),a,s,i)}function Pp(t,e){return function(r,s){const i=new fr;return r.asyncQueue.enqueueAndForget(async()=>cO(await CO(r),s,i)),i.promise}(pl(t),e)}function _C(t,e,n){const r=n.docs.get(e._key),s=new bp(t);return new Yr(t,s,e._key,r,new Yi(n.hasPendingWrites,n.fromCache),e.converter)}class HO{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=YO(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function qO(t){return new HO(t)}class KO{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=uu.provider,this._offlineComponentProvider={build:n=>new lC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class QO{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=uu.provider,this._offlineComponentProvider={build:n=>new TO(n,e==null?void 0:e.cacheSizeBytes)}}}function YO(t){return new KO(t==null?void 0:t.forceOwnership)}function JO(){return new QO}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const XO={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZO{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Ap(e)}set(e,n,r){this._verifyNotCommitted();const s=Ks(e,this._firestore),i=e_(s.converter,n,r),o=Hx(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ot.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Ks(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof ml?Jx(this._dataReader,"WriteBatch.update",i._key,n,r,s):Yx(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,ot.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Ks(e,this._firestore);return this._mutations=this._mutations.concat(new ul(n._key,ot.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Q(B.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ks(t,e){if((t=ht(t)).firestore!==e)throw new Q(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=Ap(e)}get(e){const n=Ks(e,this._firestore),r=new UO(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return X(24041);const i=s[0];if(i.isFoundDocument())return new _f(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new _f(this._firestore,r,n._key,null,n.converter);throw X(18433,{doc:i})})}set(e,n,r){const s=Ks(e,this._firestore),i=e_(s.converter,n,r),o=Hx(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Ks(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof ml?Jx(this._dataReader,"Transaction.update",i._key,n,r,s):Yx(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Ks(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tL extends eL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Ks(e,this._firestore),r=new bp(this._firestore);return super.get(e).then(s=>new Yr(this._firestore,r,n._key,s._document,new Yi(!1,!1),n.converter))}}function nL(t,e,n){t=_n(t,Vr);const r={...XO,...n};return function(i){if(i.maxAttempts<1)throw new Q(B.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const l=new fr;return i.asyncQueue.enqueueAndForget(async()=>{const d=await RO(i);new AO(i.asyncQueue,d,a,o,l).ju()}),l.promise}(pl(t),s=>e(new tL(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rL(){return new ku("deleteField")}function Um(...t){return new qx("arrayUnion",t)}function sL(...t){return new Kx("arrayRemove",t)}function _I(t){return new Qx("increment",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iL(t){return pl(t=_n(t,Vr)),new ZO(t,e=>Pp(t,e))}(function(e,n=!0){(function(s){ll=s})(al),$a(new uo("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new Vr(new IV(r.getProvider("auth-internal")),new SV(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Q(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new fo(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),li(e1,t1,e),li(e1,t1,"esm2020")})();var oL="firebase",aL="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */li(oL,aL,"app");function wC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const lL=wC,IC=new _u("auth","Firebase",wC());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wf=new ex("@firebase/auth");function cL(t,...e){wf.logLevel<=Se.WARN&&wf.warn(`Auth (${al}): ${t}`,...e)}function _h(t,...e){wf.logLevel<=Se.ERROR&&wf.error(`Auth (${al}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xn(t,...e){throw n_(t,...e)}function pr(t,...e){return n_(t,...e)}function t_(t,e,n){const r={...lL(),[e]:n};return new _u("auth","Firebase",r).create(e,{appName:t.name})}function Jr(t){return t_(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function uL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Xn(t,"argument-error"),t_(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function n_(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return IC.create(t,...e)}function de(t,e,...n){if(!t)throw n_(e,...n)}function Wr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw _h(e),new Error(e)}function ls(t,e){t||Wr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Uy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function dL(){return wI()==="http:"||wI()==="https:"}function wI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(dL()||e$()||"connection"in navigator)?navigator.onLine:!0}function fL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ju{constructor(e,n){this.shortDelay=e,this.longDelay=n,ls(n>e,"Short delay should be less than long delay!"),this.isMobile=XN()||t$()}get(){return hL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function r_(t,e){ls(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Wr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Wr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Wr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],gL=new ju(3e4,6e4);function ps(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Mr(t,e,n,r,s={}){return TC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=wu({key:t.config.apiKey,...o}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:l,...i};return ZN()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&ol(t.emulatorConfig.host)&&(d.credentials="include"),EC.fetch()(await SC(t,t.config.apiHost,n,a),d)})}async function TC(t,e,n){t._canInitEmulator=!1;const r={...pL,...e};try{const s=new vL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Sd(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[l,d]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Sd(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Sd(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw Sd(t,"user-disabled",o);const h=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw t_(t,h,d);Xn(t,h)}}catch(s){if(s instanceof ds)throw s;Xn(t,"network-request-failed",{message:String(s)})}}async function Du(t,e,n,r,s={}){const i=await Mr(t,e,n,r,s);return"mfaPendingCredential"in i&&Xn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function SC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?r_(t.config,s):`${t.config.apiScheme}://${s}`;return mL.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function yL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class vL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(pr(this.auth,"network-request-failed")),gL.get())})}}function Sd(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=pr(t,e,r);return s.customData._tokenResponse=n,s}function II(t){return t!==void 0&&t.enterprise!==void 0}class xL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return yL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function _L(t,e){return Mr(t,"GET","/v2/recaptchaConfig",ps(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wL(t,e){return Mr(t,"POST","/v1/accounts:delete",e)}async function If(t,e){return Mr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function IL(t,e=!1){const n=ht(t),r=await n.getIdToken(e),s=s_(r);de(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:bc(Bm(s.auth_time)),issuedAtTime:bc(Bm(s.iat)),expirationTime:bc(Bm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Bm(t){return Number(t)*1e3}function s_(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return _h("JWT malformed, contained fewer than 3 sections"),null;try{const s=FA(n);return s?JSON.parse(s):(_h("Failed to decode base64 JWT payload"),null)}catch(s){return _h("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function EI(t){const e=s_(t);return de(e,"internal-error"),de(typeof e.exp<"u","internal-error"),de(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xa(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ds&&EL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function EL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class TL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class By{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=bc(this.lastLoginAt),this.creationTime=bc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ef(t){var f;const e=t.auth,n=await t.getIdToken(),r=await Xa(t,If(e,{idToken:n}));de(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?AC(s.providerUserInfo):[],o=AL(t.providerData,i),a=t.isAnonymous,l=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?l:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new By(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function SL(t){const e=ht(t);await Ef(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function AL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function AC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bL(t,e){const n=await TC(t,{},async()=>{const r=wu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await SC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:r};return t.emulatorConfig&&ol(t.emulatorConfig.host)&&(l.credentials="include"),EC.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function PL(t,e){return Mr(t,"POST","/v2/accounts:revokeToken",ps(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xa{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){de(e.idToken,"internal-error"),de(typeof e.idToken<"u","internal-error"),de(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):EI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){de(e.length!==0,"internal-error");const n=EI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(de(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await bL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new xa;return r&&(de(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(de(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(de(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new xa,this.toJSON())}_performRefresh(){return Wr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ks(t,e){de(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class cr{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new TL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new By(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Xa(this,this.stsTokenManager.getToken(this.auth,e));return de(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return IL(this,e)}reload(){return SL(this)}_assign(e){this!==e&&(de(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new cr({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){de(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Ef(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Rn(this.auth.app))return Promise.reject(Jr(this.auth));const e=await this.getIdToken();return await Xa(this,wL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:w,providerData:x,stsTokenManager:A}=n;de(f&&A,e,"internal-error");const T=xa.fromJSON(this.name,A);de(typeof f=="string",e,"internal-error"),ks(r,e.name),ks(s,e.name),de(typeof m=="boolean",e,"internal-error"),de(typeof w=="boolean",e,"internal-error"),ks(i,e.name),ks(o,e.name),ks(a,e.name),ks(l,e.name),ks(d,e.name),ks(h,e.name);const I=new cr({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:T,createdAt:d,lastLoginAt:h});return x&&Array.isArray(x)&&(I.providerData=x.map(v=>({...v}))),l&&(I._redirectEventId=l),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new xa;s.updateFromServerResponse(n);const i=new cr({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Ef(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];de(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?AC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new xa;a.updateFromIdToken(r);const l=new cr({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new By(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,d),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TI=new Map;function Hr(t){ls(t instanceof Function,"Expected a class definition");let e=TI.get(t);return e?(ls(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,TI.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}bC.type="NONE";const SI=bC;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wh(t,e,n){return`firebase:${t}:${e}:${n}`}class _a{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=wh(this.userKey,s.apiKey,i),this.fullPersistenceKey=wh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await If(this.auth,{idToken:e}).catch(()=>{});return n?cr._fromGetAccountInfoResponse(this.auth,n,e):null}return cr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new _a(Hr(SI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Hr(SI);const o=wh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await If(e,{idToken:h}).catch(()=>{});if(!m)break;f=await cr._fromGetAccountInfoResponse(e,m,h)}else f=cr._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new _a(i,e,r):(i=l[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new _a(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function AI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(kC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(PC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(DC(e))return"Blackberry";if(NC(e))return"Webos";if(CC(e))return"Safari";if((e.includes("chrome/")||RC(e))&&!e.includes("edge/"))return"Chrome";if(jC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function PC(t=Rt()){return/firefox\//i.test(t)}function CC(t=Rt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function RC(t=Rt()){return/crios\//i.test(t)}function kC(t=Rt()){return/iemobile/i.test(t)}function jC(t=Rt()){return/android/i.test(t)}function DC(t=Rt()){return/blackberry/i.test(t)}function NC(t=Rt()){return/webos/i.test(t)}function i_(t=Rt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function CL(t=Rt()){var e;return i_(t)&&!!((e=window.navigator)!=null&&e.standalone)}function RL(){return n$()&&document.documentMode===10}function $C(t=Rt()){return i_(t)||jC(t)||NC(t)||DC(t)||/windows phone/i.test(t)||kC(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VC(t,e=[]){let n;switch(t){case"Browser":n=AI(Rt());break;case"Worker":n=`${AI(Rt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${al}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const l=e(i);o(l)}catch(l){a(l)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jL(t,e={}){return Mr(t,"GET","/v2/passwordPolicy",ps(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DL=6;class NL{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??DL,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $L{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new bI(this),this.idTokenSubscription=new bI(this),this.beforeStateQueue=new kL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=IC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Hr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await _a.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await If(this,{idToken:e}),r=await cr._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Rn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(r=l.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return de(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Ef(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=fL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Rn(this.app))return Promise.reject(Jr(this));const n=e?ht(e):null;return n&&de(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&de(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Rn(this.app)?Promise.reject(Jr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Rn(this.app)?Promise.reject(Jr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Hr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await jL(this),n=new NL(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new _u("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await PL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Hr(e)||this._popupRedirectResolver;de(n,this,"argument-error"),this.redirectPersistenceManager=await _a.create(this,[Hr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(de(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return de(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=VC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Rn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&cL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ms(t){return ht(t)}class bI{constructor(e){this.auth=e,this.observer=null,this.addObserver=l$(n=>this.observer=n)}get next(){return de(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Cp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function VL(t){Cp=t}function MC(t){return Cp.loadJS(t)}function ML(){return Cp.recaptchaEnterpriseScript}function OL(){return Cp.gapiScript}function LL(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class FL{constructor(){this.enterprise=new zL}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class zL{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const UL="recaptcha-enterprise",OC="NO_RECAPTCHA";class BL{constructor(e){this.type=UL,this.auth=ms(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{_L(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new xL(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(l=>{a(l)})})}function s(i,o,a){const l=window.grecaptcha;II(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(OC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new FL().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&II(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=ML();l.length!==0&&(l+=a),MC(l).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function PI(t,e,n,r=!1,s=!1){const i=new BL(t);let o;if(s)o=OC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const l=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const l=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Tf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await PI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await PI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GL(t,e){const n=nx(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(ss(i,e??{}))return s;Xn(s,"already-initialized")}return n.initialize({options:e})}function WL(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Hr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function HL(t,e,n){const r=ms(t);de(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=LC(e),{host:o,port:a}=qL(e),l=a===null?"":`:${a}`,d={url:`${i}//${o}${l}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){de(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),de(ss(d,r.config.emulator)&&ss(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,ol(o)?(GA(`${i}//${o}${l}`),JN("Auth",!0)):KL()}function LC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function qL(t){const e=LC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:CI(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:CI(o)}}}function CI(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function KL(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class o_{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Wr("not implemented")}_getIdTokenResponse(e){return Wr("not implemented")}_linkToIdToken(e,n){return Wr("not implemented")}_getReauthenticationResolver(e){return Wr("not implemented")}}async function QL(t,e){return Mr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YL(t,e){return Du(t,"POST","/v1/accounts:signInWithPassword",ps(t,e))}async function JL(t,e){return Mr(t,"POST","/v1/accounts:sendOobCode",ps(t,e))}async function XL(t,e){return JL(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ZL(t,e){return Du(t,"POST","/v1/accounts:signInWithEmailLink",ps(t,e))}async function e6(t,e){return Du(t,"POST","/v1/accounts:signInWithEmailLink",ps(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class du extends o_{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new du(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new du(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tf(e,n,"signInWithPassword",YL);case"emailLink":return ZL(e,{email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Tf(e,r,"signUpPassword",QL);case"emailLink":return e6(e,{idToken:n,email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wa(t,e){return Du(t,"POST","/v1/accounts:signInWithIdp",ps(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t6="http://localhost";class wo extends o_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new wo(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Xn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new wo(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return wa(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,wa(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,wa(e,n)}buildRequest(){const e={requestUri:t6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=wu(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function r6(t){const e=Zl(ec(t)).link,n=e?Zl(ec(e)).deep_link_id:null,r=Zl(ec(t)).deep_link_id;return(r?Zl(ec(r)).link:null)||r||n||e||t}class a_{constructor(e){const n=Zl(ec(e)),r=n.apiKey??null,s=n.oobCode??null,i=n6(n.mode??null);de(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=r6(e);try{return new a_(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vl{constructor(){this.providerId=vl.PROVIDER_ID}static credential(e,n){return du._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=a_.parseLink(n);return de(r,"argument-error"),du._fromEmailAndCode(e,r.code,r.tenantId)}}vl.PROVIDER_ID="password";vl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";vl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nu extends l_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fs extends Nu{constructor(){super("facebook.com")}static credential(e){return wo._fromParams({providerId:Fs.PROVIDER_ID,signInMethod:Fs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Fs.credentialFromTaggedObject(e)}static credentialFromError(e){return Fs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Fs.credential(e.oauthAccessToken)}catch{return null}}}Fs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Fs.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zr extends Nu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return wo._fromParams({providerId:zr.PROVIDER_ID,signInMethod:zr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return zr.credentialFromTaggedObject(e)}static credentialFromError(e){return zr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return zr.credential(n,r)}catch{return null}}}zr.GOOGLE_SIGN_IN_METHOD="google.com";zr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zs extends Nu{constructor(){super("github.com")}static credential(e){return wo._fromParams({providerId:zs.PROVIDER_ID,signInMethod:zs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return zs.credentialFromTaggedObject(e)}static credentialFromError(e){return zs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return zs.credential(e.oauthAccessToken)}catch{return null}}}zs.GITHUB_SIGN_IN_METHOD="github.com";zs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Us extends Nu{constructor(){super("twitter.com")}static credential(e,n){return wo._fromParams({providerId:Us.PROVIDER_ID,signInMethod:Us.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Us.credentialFromTaggedObject(e)}static credentialFromError(e){return Us.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Us.credential(n,r)}catch{return null}}}Us.TWITTER_SIGN_IN_METHOD="twitter.com";Us.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function s6(t,e){return Du(t,"POST","/v1/accounts:signUp",ps(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Io{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await cr._fromIdTokenResponse(e,r,s),o=RI(r);return new Io({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=RI(r);return new Io({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function RI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sf extends ds{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Sf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Sf(e,n,r,s)}}function FC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Sf._fromErrorAndOperation(t,i,e,r):i})}async function i6(t,e,n=!1){const r=await Xa(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Io._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function o6(t,e,n=!1){const{auth:r}=t;if(Rn(r.app))return Promise.reject(Jr(r));const s="reauthenticate";try{const i=await Xa(t,FC(r,s,e,t),n);de(i.idToken,r,"internal-error");const o=s_(i.idToken);de(o,r,"internal-error");const{sub:a}=o;return de(t.uid===a,r,"user-mismatch"),Io._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Xn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zC(t,e,n=!1){if(Rn(t.app))return Promise.reject(Jr(t));const r="signIn",s=await FC(t,r,e),i=await Io._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function a6(t,e){return zC(ms(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function UC(t){const e=ms(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function l6(t,e,n){const r=ms(t);await Tf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",XL)}async function c6(t,e,n){if(Rn(t.app))return Promise.reject(Jr(t));const r=ms(t),o=await Tf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",s6).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&UC(t),l}),a=await Io._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function u6(t,e,n){return Rn(t.app)?Promise.reject(Jr(t)):a6(ht(t),vl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&UC(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function d6(t,e){return Mr(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function h6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=ht(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await Xa(r,d6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:l})=>l==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function f6(t,e,n,r){return ht(t).onIdTokenChanged(e,n,r)}function p6(t,e,n){return ht(t).beforeAuthStateChanged(e,n)}function m6(t,e,n,r){return ht(t).onAuthStateChanged(e,n,r)}function g6(t){return ht(t).signOut()}const Af="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BC{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Af,"1"),this.storage.removeItem(Af),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y6=1e3,v6=10;class GC extends BC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=$C(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);RL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,v6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},y6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}GC.type="LOCAL";const x6=GC;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WC extends BC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}WC.type="SESSION";const HC=WC;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _6(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Rp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),l=await _6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Rp.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function c_(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,l)=>{const d=c_("",20);s.port1.start();const h=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Nr(){return window}function I6(t){Nr().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qC(){return typeof Nr().WorkerGlobalScope<"u"&&typeof Nr().importScripts=="function"}async function E6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function T6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function S6(){return qC()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KC="firebaseLocalStorageDb",A6=1,bf="firebaseLocalStorage",QC="fbase_key";class $u{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function kp(t,e){return t.transaction([bf],e?"readwrite":"readonly").objectStore(bf)}function b6(){const t=indexedDB.deleteDatabase(KC);return new $u(t).toPromise()}function Gy(){const t=indexedDB.open(KC,A6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(bf,{keyPath:QC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(bf)?e(r):(r.close(),await b6(),e(await Gy()))})})}async function kI(t,e,n){const r=kp(t,!0).put({[QC]:e,value:n});return new $u(r).toPromise()}async function P6(t,e){const n=kp(t,!1).get(e),r=await new $u(n).toPromise();return r===void 0?null:r.value}function jI(t,e){const n=kp(t,!0).delete(e);return new $u(n).toPromise()}const C6=800,R6=3;class YC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Gy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>R6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return qC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Rp._getInstance(S6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await E6(),!this.activeServiceWorker)return;this.sender=new w6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||T6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Gy();return await kI(e,Af,"1"),await jI(e,Af),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>kI(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>P6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>jI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=kp(s,!1).getAll();return new $u(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),C6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}YC.type="LOCAL";const k6=YC;new ju(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JC(t,e){return e?Hr(e):(de(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u_ extends o_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return wa(e,this._buildIdpRequest())}_linkToIdToken(e,n){return wa(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return wa(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function j6(t){return zC(t.auth,new u_(t),t.bypassAuthState)}function D6(t){const{auth:e,user:n}=t;return de(n,e,"internal-error"),o6(n,new u_(t),t.bypassAuthState)}async function N6(t){const{auth:e,user:n}=t;return de(n,e,"internal-error"),i6(n,new u_(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XC{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return j6;case"linkViaPopup":case"linkViaRedirect":return N6;case"reauthViaPopup":case"reauthViaRedirect":return D6;default:Xn(this.auth,"internal-error")}}resolve(e){ls(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ls(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $6=new ju(2e3,1e4);async function V6(t,e,n){if(Rn(t.app))return Promise.reject(pr(t,"operation-not-supported-in-this-environment"));const r=ms(t);uL(t,e,l_);const s=JC(r,n);return new Ji(r,"signInViaPopup",e,s).executeNotNull()}class Ji extends XC{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Ji.currentPopupAction&&Ji.currentPopupAction.cancel(),Ji.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return de(e,this.auth,"internal-error"),e}async onExecution(){ls(this.filter.length===1,"Popup operations only handle one event");const e=c_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(pr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(pr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Ji.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,$6.get())};e()}}Ji.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M6="pendingRedirect",Ih=new Map;class O6 extends XC{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Ih.get(this.auth._key());if(!e){try{const r=await L6(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Ih.set(this.auth._key(),e)}return this.bypassAuthState||Ih.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function L6(t,e){const n=U6(e),r=z6(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function F6(t,e){Ih.set(t._key(),e)}function z6(t){return Hr(t._redirectPersistence)}function U6(t){return wh(M6,t.config.apiKey,t.name)}async function B6(t,e,n=!1){if(Rn(t.app))return Promise.reject(Jr(t));const r=ms(t),s=JC(r,e),o=await new O6(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const G6=10*60*1e3;class W6{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!H6(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!ZC(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(pr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=G6&&this.cachedEventUids.clear(),this.cachedEventUids.has(DI(e))}saveEventToCache(e){this.cachedEventUids.add(DI(e)),this.lastProcessedEventTime=Date.now()}}function DI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function ZC({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function H6(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ZC(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function q6(t,e={}){return Mr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K6=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Q6=/^https?/;async function Y6(t){if(t.config.emulator)return;const{authorizedDomains:e}=await q6(t);for(const n of e)try{if(J6(n))return}catch{}Xn(t,"unauthorized-domain")}function J6(t){const e=Uy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!Q6.test(n))return!1;if(K6.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const X6=new ju(3e4,6e4);function NI(){const t=Nr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Z6(t){return new Promise((e,n)=>{var s,i,o;function r(){NI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{NI(),n(pr(t,"network-request-failed"))},timeout:X6.get()})}if((i=(s=Nr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Nr().gapi)!=null&&o.load)r();else{const a=LL("iframefcb");return Nr()[a]=()=>{gapi.load?r():n(pr(t,"network-request-failed"))},MC(`${OL()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Eh=null,e})}let Eh=null;function e5(t){return Eh=Eh||Z6(t),Eh}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t5=new ju(5e3,15e3),n5="__/auth/iframe",r5="emulator/auth/iframe",s5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},i5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function o5(t){const e=t.config;de(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?r_(e,r5):`https://${t.config.authDomain}/${n5}`,r={apiKey:e.apiKey,appName:t.name,v:al},s=i5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${wu(r).slice(1)}`}async function a5(t){const e=await e5(t),n=Nr().gapi;return de(n,t,"internal-error"),e.open({where:document.body,url:o5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:s5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=pr(t,"network-request-failed"),a=Nr().setTimeout(()=>{i(o)},t5.get());function l(){Nr().clearTimeout(a),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const l5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},c5=500,u5=600,d5="_blank",h5="http://localhost";class $I{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function f5(t,e,n,r=c5,s=u5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const l={...l5,width:r.toString(),height:s.toString(),top:i,left:o},d=Rt().toLowerCase();n&&(a=RC(d)?d5:n),PC(d)&&(e=e||h5,l.scrollbars="yes");const h=Object.entries(l).reduce((m,[w,x])=>`${m}${w}=${x},`,"");if(CL(d)&&a!=="_self")return p5(e||"",a),new $I(null);const f=window.open(e||"",a,h);de(f,t,"popup-blocked");try{f.focus()}catch{}return new $I(f)}function p5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const m5="__/auth/handler",g5="emulator/auth/handler",y5=encodeURIComponent("fac");async function VI(t,e,n,r,s,i){de(t.config.authDomain,t,"auth-domain-config-required"),de(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:al,eventId:s};if(e instanceof l_){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",a$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Nu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const l=await t._getAppCheckToken(),d=l?`#${y5}=${encodeURIComponent(l)}`:"";return`${v5(t)}?${wu(a).slice(1)}${d}`}function v5({config:t}){return t.emulator?r_(t,g5):`https://${t.authDomain}/${m5}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gm="webStorageSupport";class x5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=HC,this._completeRedirectFn=B6,this._overrideRedirectResult=F6}async _openPopup(e,n,r,s){var o;ls((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await VI(e,n,r,Uy(),s);return f5(e,i,c_())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await VI(e,n,r,Uy(),s);return I6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(ls(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await a5(e),r=new W6(e);return n.register("authEvent",s=>(de(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Gm,{type:Gm},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Gm];i!==void 0&&n(!!i),Xn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Y6(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return $C()||CC()||i_()}}const _5=x5;var MI="@firebase/auth",OI="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){de(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function E5(t){$a(new uo("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;de(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:VC(t)},d=new $L(r,s,i,l);return WL(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),$a(new uo("auth-internal",e=>{const n=ms(e.getProvider("auth").getImmediate());return(r=>new w5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),li(MI,OI,I5(t)),li(MI,OI,"esm2020")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T5=5*60,S5=BA("authIdTokenMaxAge")||T5;let LI=null;const A5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>S5)return;const s=n==null?void 0:n.token;LI!==s&&(LI=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function b5(t=cV()){const e=nx(t,"auth");if(e.isInitialized())return e.getImmediate();const n=GL(t,{popupRedirectResolver:_5,persistence:[k6,x6,HC]}),r=BA("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=A5(i.toString());p6(n,o,()=>o(n.currentUser)),f6(n,a=>o(a))}}const s=qN("auth");return s&&HL(n,`http://${s}`),n}function P5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}VL({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=pr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",P5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});E5("Browser");const C5={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},eR=JA(C5),De=NO(eR,{ignoreUndefinedProperties:!0,localCache:qO({tabManager:JO()})}),Uo=b5(eR),bi=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),Vu=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),d_=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},h_=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=d_(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},tR=(t,e)=>t>e?"W":t<e?"L":"D",f_=t=>t==="W"?3:t==="D"?1:0,xl=t=>{const e=[];return bi(t).forEach(n=>{Vu(n.matches).forEach(r=>{const{team1:s,team2:i}=h_(n,r),o=(a,l)=>{const d=l?r.score1:r.score2,h=l?r.score2:r.score1,f=l?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:l?r.team1Id:r.team2Id,opponentTeamId:l?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:tR(d,h),teammates:f.filter(m=>m!==a),opponents:l?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},nR=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const l=i,d=tR(o,a);l.matchesPlayed++,l.goalsFor+=o,l.goalsAgainst+=a,l.goalDifference=l.goalsFor-l.goalsAgainst,l.points+=f_(d),d==="W"?l.wins++:d==="L"?l.losses++:l.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Ad=t=>Math.round(t*100)/100,R5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),rR=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,R5(s)));const r=new Map;return xl(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=f_(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const l=n.get(o.assistPlayerId);l&&l.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Ad(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Ad(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Ad(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Ad(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},p_=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return xl([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=f_(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},k5=t=>{const[e]=p_(t);return e&&e.mvpScore>0?e.playerId:void 0},sR=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},FI={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},zI=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,iR=(t,e)=>Vu(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),j5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=iR(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=zI(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[l,d]=n.filter(([h,f])=>!o.has(zI(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:l,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},D5=(t,e,n,r=s=>s)=>n==="round-robin"?j5(t,e):N5(t,e,r),UI=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},N5=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=iR(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=UI(r,s.team1Id),h=UI(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},l=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:l,reason:o}},Th=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),$5=(t,e)=>Math.floor(Th(t,e)/6e4)+1,Wm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},V5=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),M5=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),O5=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Vs=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,_t={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},L5=[{name:"Зелені",hex:_t.green},{name:"Сині",hex:_t.blue},{name:"Червоні",hex:_t.red},{name:"Жовті",hex:_t.yellow}],F5={"#4caf50":_t.green,"#22c55e":_t.green,"#10b981":_t.green,"#2196f3":_t.blue,"#3b82f6":_t.blue,"#06b6d4":_t.blue,"#f44336":_t.red,"#ef4444":_t.red,"#f59e0b":_t.yellow,"#ffeb3b":_t.yellow},z5=[[/зелен/i,_t.green],[/син|блак/i,_t.blue],[/червон/i,_t.red],[/жовт/i,_t.yellow]],U5=(t,e)=>{const n=z5.find(([r])=>r.test(t));return n?n[1]:F5[e==null?void 0:e.toLowerCase()]??e},Hn=1e3,BI=10,B5=40,G5=24,W5=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),H5=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},GI=t=>t.reduce((e,n)=>e+n,0)/t.length,oR=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:Hn,matches:0,provisional:!0,lastChange:0,peak:Hn}),e[a]),s=()=>{const a=Object.values(e);return a.length?GI(a.map(l=>l.rating)):Hn};let i=0;const o={};return bi(t).forEach(a=>{const l=new Map,d=i;Vu(a.matches).forEach(h=>{const{team1:f,team2:m}=h_(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach($=>{l.has($)||l.set($,r($).rating)});const w=s(),x=$=>$.length?GI($.map(N=>r(N).rating)):w,A=x(f),T=x(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,_=H5(h.score1-h.score2)*(I-W5(A,T)),j=($,N)=>{const E=r($),y=E.matches<BI?B5:G5;E.rating+=y*N,E.matches++,E.provisional=E.matches<BI};f.forEach($=>j($,_)),m.forEach($=>j($,-_))}),l.size!==0&&(i=Hn-s(),l.forEach((h,f)=>{const m=r(f),w=m.rating+i;m.lastChange=w-(h+d),o[f]=Math.max(o[f]??Hn,w),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:w})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??Hn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(l=>l.rating=Math.round(l.rating))),{ratings:e,history:n}},WI=()=>({matches:0,wins:0,draws:0,losses:0}),HI=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,lr=t=>t.matches===0?0:t.wins/t.matches,aR=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:WI(),against:WI()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return xl(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},lR=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},m_=(t,e)=>lr(e)-lr(t)||HI(e)-HI(t)||e.matches-t.matches,cR=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>m_(s.together,i.together))},q5=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>m_(s.against,i.against))},uR=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>m_(r.record,s.record))},Pf={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів",description:"Зіграно 100 матчів",repeatable:!1}},K5=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],Q5=t=>{const e=[],n=bi(t),r=new Map,s=l=>(r.has(l)||r.set(l,{goals:0,assists:0,matches:0}),r.get(l)),i=new Map,o=new Map,a=new Map;return xl(n).forEach(l=>{a.has(l.gameDay.id)||a.set(l.gameDay.id,[]),a.get(l.gameDay.id).push(l)}),n.forEach(l=>{const d={gameDayId:l.id,date:l.date},h=new Map,f=x=>{h.has(x)||h.set(x,{...s(x)})},m=new Map;Vu(l.matches).forEach(x=>{const A=new Map;x.goals.forEach(T=>{f(T.playerId),s(T.playerId).goals++,A.set(T.playerId,(A.get(T.playerId)||0)+1),T.assistPlayerId&&(f(T.assistPlayerId),s(T.assistPlayerId).assists++,m.set(T.assistPlayerId,(m.get(T.assistPlayerId)||0)+1))}),A.forEach((T,I)=>{T>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:x.id}):T===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:x.id})})});const w=a.get(l.id)||[];if(w.forEach(x=>{f(x.playerId),s(x.playerId).matches++;const A=x.result==="W"?(i.get(x.playerId)||0)+1:0;i.set(x.playerId,A),A>0&&A%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:x.playerId,matchId:x.match.id})}),m.forEach((x,A)=>{x>=3&&e.push({...d,achievementId:"playmaker",playerId:A})}),l.matches.length>0){const x=new Set(w.map(T=>T.playerId));new Set([...o.keys(),...x]).forEach(T=>{const I=x.has(T)?(o.get(T)||0)+1:0;o.set(T,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:T})})}l.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:l.mvpPlayerId}),h.forEach((x,A)=>{const T=s(A);K5.forEach(I=>{x[I.kind]<I.at&&T[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:A})})})}),e},Y5=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:Pf[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},dR=V.createContext(void 0),qI="futsal-league:season",J5=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Cf=()=>typeof navigator<"u"&&navigator.onLine===!1,KI=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},Ye=async(t,e)=>{if(Cf()){e().catch(n=>KI(t,n));return}try{await e()}catch(n){throw KI(t,n),n}},bd=async(t,e)=>{const n=rt(De,"gameDays",t);if(Cf()){const r=await WO(n),s={id:r.id,...r.data()};return rr(n,e(s))}return nL(De,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},X5=({children:t})=>{const[e,n]=V.useState([]),[r,s]=V.useState([]),[i,o]=V.useState([]),[a,l]=V.useState([]),[d,h]=V.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=V.useState(()=>{try{return localStorage.getItem(qI)??""}catch{return""}}),w=z=>{m(z);try{localStorage.setItem(qI,z)}catch{}},[x,A]=V.useState(!1),[T,I]=V.useState(()=>!Cf());V.useEffect(()=>{const z=()=>I(!Cf());return window.addEventListener("online",z),window.addEventListener("offline",z),()=>{window.removeEventListener("online",z),window.removeEventListener("offline",z)}},[]),V.useEffect(()=>{const z=Ne=>h(Le=>Le[Ne]?Le:{...Le,[Ne]:!0}),G=Ne=>Le=>{console.error(`Firebase ${Ne} error:`,Le),A(!1),z(Ne)},he=qs(ua(De,"teams"),{includeMetadataChanges:!0},Ne=>{const Le=Ne.empty?J5:Ne.docs.map(Re=>({id:Re.id,...Re.data()}));n(Le.map(Re=>({...Re,color:U5(Re.name,Re.color)}))),A(!Ne.metadata.fromCache),z("teams")},G("teams")),Ge=qs(ua(De,"players"),Ne=>{s(Ne.docs.map(Le=>({id:Le.id,...Le.data()}))),z("players")},G("players")),jt=qs(ua(De,"gameDays"),Ne=>{o(Ne.docs.map(Le=>({id:Le.id,...Le.data()}))),z("gameDays")},G("gameDays")),Wt=qs(ua(De,"seasons"),Ne=>{l(Ne.docs.map(Le=>({id:Le.id,...Le.data()})).sort((Le,Re)=>Le.startDate<Re.startDate?1:-1)),z("seasons")},G("seasons"));return()=>{he(),Ge(),jt(),Wt()}},[]);const v=!(d.teams&&d.players&&d.gameDays&&d.seasons);V.useEffect(()=>{d.seasons&&f&&!a.some(z=>z.id===f)&&m("")},[d.seasons,a,f]);const _=z=>Ye("додавання команди",()=>Tr(rt(De,"teams",Vs()),{name:z.name,color:z.color})),j=async(z,G)=>{const{id:he,...Ge}={...e.find(jt=>jt.id===z),...G};await Ye("оновлення команди",()=>Tr(rt(De,"teams",z),Ge,{merge:!0}))},$=z=>Ye("видалення команди",()=>ic(rt(De,"teams",z))),N=z=>Ye("додавання гравця",()=>Tr(rt(De,"players",Vs()),{name:z.name})),E=(z,G)=>Ye("оновлення гравця",()=>{const{id:he,...Ge}=G;return Tr(rt(De,"players",z),Ge,{merge:!0})}),y=z=>Ye("видалення гравця",()=>ic(rt(De,"players",z))),S=async z=>{const G=Vs();return await Ye("створення ігрового дня",()=>Tr(rt(De,"gameDays",G),z)),{...z,id:G}},C=(z,G)=>{const{id:he,...Ge}=G;return!Ge.playerTeamAssignments&&!Ge.matches?Ye("оновлення ігрового дня",()=>rr(rt(De,"gameDays",z),Ge)):Ye("оновлення ігрового дня",()=>bd(z,jt=>{const{id:Wt,...Ne}=G;return Ne.playerTeamAssignments&&(Ne.playerTeamAssignments=Ne.playerTeamAssignments.map(Le=>{const Re=jt.playerTeamAssignments.find(vt=>vt.playerId===Le.playerId);return Re&&Re.teamId===Le.teamId?Re:Le})),Ne}))},k=z=>Ye("видалення ігрового дня",()=>ic(rt(De,"gameDays",z))),R=z=>i.find(G=>G.id===z),P=z=>Ye("зміна активного дня",()=>{const G=iL(De);return i.forEach(he=>G.update(rt(De,"gameDays",he.id),{isActive:he.id===z})),G.commit()}),Z=()=>i.find(z=>z.isActive),me=(z,G)=>Ye("додавання матчу",()=>rr(rt(De,"gameDays",z),{matches:Um({...G,id:Vs(),gameDayId:z})})),ge=(z,G,he)=>Ye("оновлення матчу",()=>bd(z,Ge=>({matches:Ge.matches.map(jt=>jt.id===G?{...jt,...he}:jt)}))),Ue=(z,G)=>Ye("видалення матчу",()=>bd(z,he=>({matches:he.matches.filter(Ge=>Ge.id!==G)}))),H=z=>rt(De,"gameDays",z),ee={start:(z,G)=>Ye("початок матчу",()=>rr(H(z),{liveMatch:G})),addGoal:(z,G,he)=>Ye("гол",()=>rr(H(z),{"liveMatch.goals":Um(G),[`liveMatch.score${he}`]:_I(1)})),removeGoal:(z,G,he)=>Ye("скасування голу",()=>rr(H(z),{"liveMatch.goals":sL(G),[`liveMatch.score${he}`]:_I(-1)})),pause:(z,G)=>Ye("пауза",()=>rr(H(z),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":G})),resume:(z,G)=>Ye("продовження",()=>rr(H(z),{"liveMatch.runningSince":G})),finish:(z,G)=>Ye("завершення матчу",()=>rr(H(z),{matches:Um(M5(G,Vs(),z)),liveMatch:null})),cancel:z=>Ye("скасування матчу",()=>rr(H(z),{liveMatch:null}))},ie=(z,G,he,Ge)=>Ye("трансфер",()=>bd(z,jt=>({playerTeamAssignments:jt.playerTeamAssignments.map(Wt=>Wt.playerId!==G?Wt:{...Wt,teamId:Ge,transfers:[...Wt.transfers||[],{fromTeamId:he,toTeamId:Ge,timestamp:Date.now()}]})}))),ye=z=>Ye("створення сезону",()=>Tr(rt(De,"seasons",Vs()),z)),ce=(z,G)=>Ye("оновлення сезону",()=>Tr(rt(De,"seasons",z),G)),He=z=>Ye("видалення сезону",()=>ic(rt(De,"seasons",z))),Ae=V.useMemo(()=>rR(r,i),[r,i]),Be=V.useMemo(()=>aR(i),[i]),M=V.useMemo(()=>oR(i),[i]),ue=V.useMemo(()=>Q5(i),[i]),K={isLoading:v,isFirebaseConnected:x&&T,teams:e,addTeam:_,updateTeam:j,deleteTeam:$,players:r,addPlayer:N,updatePlayer:E,deletePlayer:y,gameDays:i,addGameDay:S,updateGameDay:C,deleteGameDay:k,getGameDay:R,setActiveGameDay:P,getActiveGameDay:Z,addMatch:me,updateMatch:ge,deleteMatch:Ue,transferPlayer:ie,live:ee,seasons:a,addSeason:ye,updateSeason:ce,deleteSeason:He,selectedSeasonId:f,setSelectedSeasonId:w,getTeamDayStats:z=>{const G=R(z);return G?nR(G,e):[]},getPlayerStats:()=>Ae,achievementEvents:ue,elo:M,chemistry:Be};return c.jsx(dR.Provider,{value:K,children:t})},tn=()=>{const t=V.useContext(dR);if(!t)throw new Error("useApp must be used within AppProvider");return t},hR=V.createContext(void 0),Z5=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},QI=async(t,e)=>{var i;const n=rt(De,"users",t.uid);if((await GO(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await Tr(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},eF=({children:t})=>{const[e,n]=V.useState(null),[r,s]=V.useState(null),[i,o]=V.useState(!1),[a,l]=V.useState(null),[d,h]=V.useState(null),[f,m]=V.useState(!0);V.useEffect(()=>{let $,N;const E=m6(Uo,async y=>{if($==null||$(),N==null||N(),m(!0),!y){n(null),s(null),o(!1),m(!1);return}n({uid:y.uid,email:y.email});try{await QI(y)}catch(R){console.error("Error creating user profile:",R)}let S=!1,C=!1;const k=()=>S&&C&&m(!1);$=qs(rt(De,"admins",y.uid),R=>{o(R.exists()),S=!0,k()},R=>{console.error("Error checking admin status:",R),o(!1),S=!0,k()}),N=qs(rt(De,"users",y.uid),R=>{s(R.exists()?{uid:R.id,...R.data()}:null),C=!0,k()},R=>{console.error("Error loading profile:",R),C=!0,k()})});return()=>{E(),$==null||$(),N==null||N()}},[]);const w=async $=>{l(null),h(null);try{return await $(),!0}catch(N){const E=Z5(N);return E&&l(E),!1}},j={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:($,N)=>w(()=>u6(Uo,$,N)),signUp:($,N,E)=>w(async()=>{const y=await c6(Uo,$,N);await h6(y.user,{displayName:E}),await QI(y.user,E)}),signInWithGoogle:()=>w(()=>V6(Uo,new zr)),resetPassword:async $=>{const N=await w(()=>l6(Uo,$));return N&&h("Лист для відновлення пароля надіслано на пошту"),N},updateDisplayName:async $=>{e&&await Tr(rt(De,"users",e.uid),{displayName:$.trim().slice(0,60)},{merge:!0})},signOut:async()=>{l(null);try{await g6(Uo)}catch($){console.error("Sign out error:",$)}},error:a,info:d,clearError:()=>{l(null),h(null)}};return c.jsx(hR.Provider,{value:j,children:t})},gs=()=>{const t=V.useContext(hR);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},tF=Fn`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Fn`
  from { opacity: 0; }
  to { opacity: 1; }
`;Fn`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Fn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const g_=64,nF=LN`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
    /* no font inflation / zoom on rotate */
    -webkit-text-size-adjust: 100%;
    text-size-adjust: 100%;
  }

  /* no double-tap zoom (pinch zoom is disabled via the viewport meta tag) */
  html,
  body {
    touch-action: manipulation;
  }

  body {
    font-family: ${({theme:t})=>t.typography.body};
    font-size: 16px;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background:
      radial-gradient(ellipse 80% 40% at 50% 0%, rgba(10, 228, 72, 0.12), transparent 70%) no-repeat,
      ${({theme:t})=>t.colors.background};
    color: ${({theme:t})=>t.colors.text.primary};
    min-height: 100vh;
    line-height: 1.4;
  }

  button, input, select, textarea {
    font-family: inherit;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: ${({theme:t})=>t.typography.heading};
    font-weight: 600;
    letter-spacing: -0.011em;
  }

  a {
    color: ${({theme:t})=>t.colors.text.primary};
  }

  :focus-visible {
    outline: 2px solid ${({theme:t})=>t.colors.text.primary};
    outline-offset: 2px;
  }

  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: transparent;
  }

  ::-webkit-scrollbar-thumb {
    background: ${({theme:t})=>t.colors.border};
    border-radius: 4px;
  }

  ::selection {
    background: rgba(255, 252, 225, 0.25);
    color: inherit;
  }

  @media (prefers-reduced-motion: reduce) {
    *,
    *::before,
    *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      scroll-behavior: auto !important;
    }
  }
`,Bo="#fffce1",rF={colors:{primary:Bo,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:Bo,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:Bo,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:Bo},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${Bo}, ${Bo})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},sF="modulepreload",iF=function(t){return"/futsal-league/"+t},YI={},oF=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=iF(l),l in YI)return;YI[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":sF,d||(f.as="script"),f.crossOrigin="",f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,w)=>{f.addEventListener("load",m),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function aF(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,l,d;const h=async(m=!0)=>{await l,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await oF(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const w=()=>{m=!0,a==null||a.addEventListener("controlling",x=>{x.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",x=>{typeof x.isUpdate>"u"?typeof x.isExternal<"u"&&x.isExternal?w():!m&&(r==null||r()):x.isUpdate||r==null||r()}),a.addEventListener("waiting",w)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return l=f(),h}function lF(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,l]=V.useState(!1),[d,h]=V.useState(!1),[f]=V.useState(()=>aF({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){l(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,l],offlineReady:[d,h],updateServiceWorker:f}}const cF=30*60*1e3,uF=Fn`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,dF=D.div`
  position: fixed;
  /* centred without transform (the slide-in animation owns transform) */
  left: 16px;
  right: 16px;
  margin: 0 auto;
  max-width: 440px;
  bottom: 24px;
  z-index: 1500;
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 12px 12px 20px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: ${({theme:t})=>t.colors.surfaceElevated};
  border: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  animation: ${uF} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${g_+12}px + env(safe-area-inset-bottom, 0px));
  }

  .text {
    flex: 1;
    min-width: 0;
    font-size: 16px;
    line-height: 1.3;

    small {
      display: block;
      font-size: 14px;
      color: ${({theme:t})=>t.colors.text.secondary};
    }
  }
`,hF=D.button`
  min-height: 48px;
  padding: 0 18px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.primary};
  color: ${({theme:t})=>t.colors.onPrimary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  white-space: nowrap;
`,fF=D.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,pF=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=lF({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),cF),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?c.jsxs(dF,{role:"status","aria-live":"polite",children:[c.jsxs("div",{className:"text",children:["Доступна нова версія",c.jsx("small",{children:"Оновлення займе секунду"})]}),c.jsx(fF,{onClick:()=>e(!1),children:"Пізніше"}),c.jsx(hF,{onClick:()=>n(!0),children:"Оновити"})]}):null},mF=()=>{const[t,e]=V.useState(null);return V.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},zn=({size:t=22,strokeWidth:e=1.5,children:n})=>c.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),gF=t=>c.jsxs(zn,{...t,children:[c.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),c.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),yF=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),c.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),vF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),xF=t=>c.jsxs(zn,{...t,children:[c.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),c.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),_F=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"5",cy:"12",r:"1"}),c.jsx("circle",{cx:"12",cy:"12",r:"1"}),c.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),wF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),IF=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"9",cy:"12",r:"5"}),c.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),EF=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"12",cy:"12",r:"3"}),c.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),JI=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"12",cy:"8",r:"4"}),c.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),TF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),SF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),XI=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),ZI=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M9 5l7 7-7 7"})}),ys="(max-width: 767px)",fR="(min-width: 768px)",AF=D.header`
  position: sticky;
  top: 0;
  z-index: 100;
  background: rgba(14, 16, 15, 0.92);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  /* installed iPhone app draws under the status bar / notch */
  padding-top: env(safe-area-inset-top, 0px);
  padding-left: env(safe-area-inset-left, 0px);
  padding-right: env(safe-area-inset-right, 0px);
`,bF=D.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${ys} {
    padding: 12px 20px;
    gap: 12px;
  }
`,PF=D(In)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 600;
  font-style: italic;
  text-transform: uppercase;
  letter-spacing: -0.01em;
  text-decoration: none;
  color: ${({theme:t})=>t.colors.text.primary};
  white-space: nowrap;

  img {
    width: 32px;
    height: 32px;
  }

  @media ${ys} {
    font-size: 17px;
  }
`,CF=D.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${ys} {
    display: none;
  }
`,RF=D(In)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,kF=D.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${ys} {
    margin-left: auto;
  }
`,jF=D.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  &::before {
    content: '';
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({theme:t})=>t.colors.text.secondary};
  }
`,DF=D.button`
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  line-height: 1;
  color: ${({theme:t})=>t.colors.onPrimary};
  padding: 14px 20px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: none;
  background: ${({theme:t})=>t.colors.primary};
  cursor: pointer;

  @media ${ys} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,NF=D.span`
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.secondary};
  color: ${({theme:t})=>t.colors.text.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
`,$F=D(In)`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  color: ${({theme:t})=>t.colors.text.primary};
  font-size: 16px;
  max-width: 220px;

  span:last-child {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media ${ys} {
    span:last-child {
      display: none;
    }
  }
`,VF=D.button`
  background: none;
  border: none;
  padding: 12px 4px;
  font-family: inherit;
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.secondary};
  cursor: pointer;

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }

  @media ${ys} {
    display: none;
  }
`,MF=D.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${ys} {
    display: none;
  }
`,OF=D.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${g_}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${fR} {
    display: none;
  }
`,pR=fn`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  min-height: 48px;
  font-family: inherit;
  font-size: 11px;
  text-decoration: none;
  background: none;
  border: none;
  cursor: pointer;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,Pd=D(In)`
  ${pR}
`,LF=D.button`
  ${pR}
`,eE=D.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${fR} {
    align-items: center;
    padding: 20px;
  }
`,tE=D.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${ys} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,nE=D.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;

  h2 {
    font-size: 33px;
    font-weight: 600;
    font-style: italic;
    letter-spacing: -0.02em;
    line-height: 1;
  }
`,rE=D.button`
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: ${({theme:t})=>t.colors.secondary};
  color: ${({theme:t})=>t.colors.text.primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
`,Cd=D(In)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Hm=D.button`
  display: flex;
  align-items: center;
  gap: 14px;
  width: 100%;
  min-height: 56px;
  padding: 0 4px;
  font-family: inherit;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  background: none;
  border: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  cursor: pointer;
  text-align: left;
`,FF=D.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,sE=D.button`
  flex: 1;
  min-height: 44px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,zF=D.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,qm=D.label`
  display: flex;
  flex-direction: column;
  gap: 8px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  input {
    min-height: 48px;
    padding: 12px 16px;
    border-radius: ${({theme:t})=>t.borderRadius.md};
    border: 1px solid ${({theme:t})=>t.colors.border};
    background: ${({theme:t})=>t.colors.background};
    color: ${({theme:t})=>t.colors.text.primary};
    font-family: inherit;
    font-size: 16px;

    &::placeholder {
      color: ${({theme:t})=>t.colors.text.secondary};
    }
    &:focus {
      outline: none;
      border-color: ${({theme:t})=>t.colors.text.primary};
    }
  }
`,iE=D.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,UF=D.button`
  min-height: 52px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.primary};
  color: ${({theme:t})=>t.colors.onPrimary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;

  &:disabled {
    background: ${({theme:t})=>t.colors.background};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
  }
`,oE=D.button`
  min-height: 52px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.secondary};
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  cursor: pointer;

  &:disabled {
    opacity: 0.6;
  }
`,BF=D.button`
  align-self: flex-start;
  background: none;
  border: none;
  padding: 4px 0;
  font-family: inherit;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: underline;
  text-underline-offset: 4px;
  cursor: pointer;
`,GF=D.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({theme:t})=>t.colors.border};
  }
`,WF=()=>c.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[c.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),c.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),c.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),c.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),HF=()=>{const[t,e]=V.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return V.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},qF=()=>{var Be;const t=So(),e=HF(),n=mF(),[r,s]=V.useState(!1),[i,o]=V.useState(!1),[a,l]=V.useState("login"),[d,h]=V.useState(""),[f,m]=V.useState(""),[w,x]=V.useState(""),[A,T]=V.useState(!1),{user:I,profile:v,isAuthenticated:_,isAdmin:j,signIn:$,signUp:N,signInWithGoogle:E,resetPassword:y,signOut:S,error:C,info:k,clearError:R}=gs();V.useEffect(()=>s(!1),[t.pathname]);const P=M=>M==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(M),Z=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},...j?[{path:"/admin",label:"Адмін"}]:[]],me=["/teams","/duos","/admin"].some(M=>t.pathname.startsWith(M)),ge=M=>{l(M),m(""),R()},Ue=()=>{s(!1),o(!0),l("login"),h(""),m(""),x(""),R()},H=()=>{o(!1),m(""),R()},ee=async M=>{M.preventDefault(),T(!0);let ue=!1;a==="login"?ue=await $(d,f):a==="register"?ue=await N(d,f,w.trim()):await y(d),T(!1),ue&&H()},ie=async()=>{T(!0);const M=await E();T(!1),M&&H()},ye=async()=>{s(!1),await S()},ce=(v==null?void 0:v.displayName)||((Be=I==null?void 0:I.email)==null?void 0:Be.split("@")[0])||"Гравець",He=v!=null&&v.playerId?`/players/${v.playerId}`:void 0,Ae=!!d&&!A&&(a==="reset"||f.length>=6)&&(a!=="register"||w.trim().length>0);return c.jsxs(c.Fragment,{children:[c.jsx(AF,{children:c.jsxs(bF,{children:[c.jsxs(PF,{to:"/","aria-label":"Futsal League — на головну",children:[c.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),c.jsx(CF,{"aria-label":"Основна навігація",children:Z.map(M=>c.jsx(RF,{to:M.path,$active:P(M.path),"aria-current":P(M.path)?"page":void 0,children:M.label},M.path))}),c.jsxs(kF,{children:[!e&&c.jsx(jF,{role:"status",children:"Офлайн"}),_&&I?c.jsxs(c.Fragment,{children:[!j&&!(v!=null&&v.playerId)&&c.jsx(MF,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),c.jsxs($F,{to:He??"#",onClick:M=>!He&&M.preventDefault(),title:I.email??"",children:[c.jsx(NF,{children:ce[0]}),c.jsx("span",{children:ce})]}),c.jsx(VF,{onClick:ye,children:"Вийти"})]}):c.jsx(DF,{onClick:Ue,children:"Увійти"})]})]})}),c.jsxs(OF,{"aria-label":"Основна навігація",children:[c.jsxs(Pd,{to:"/",$active:P("/"),"aria-current":P("/")?"page":void 0,children:[c.jsx(gF,{}),"Ігрові дні"]}),c.jsxs(Pd,{to:"/players",$active:P("/players"),"aria-current":P("/players")?"page":void 0,children:[c.jsx(yF,{}),"Гравці"]}),c.jsxs(Pd,{to:"/stats",$active:P("/stats"),"aria-current":P("/stats")?"page":void 0,children:[c.jsx(vF,{}),"Статистика"]}),c.jsxs(Pd,{to:"/records",$active:P("/records"),"aria-current":P("/records")?"page":void 0,children:[c.jsx(xF,{}),"Рекорди"]}),c.jsxs(LF,{$active:me||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[c.jsx(_F,{}),"Ще"]})]}),r&&c.jsx(eE,{onClick:()=>s(!1),children:c.jsxs(tE,{onClick:M=>M.stopPropagation(),role:"dialog","aria-label":"Ще",children:[c.jsxs(nE,{children:[c.jsx("h2",{children:"Ще"}),c.jsx(rE,{onClick:()=>s(!1),"aria-label":"Закрити",children:c.jsx(XI,{})})]}),c.jsxs(Cd,{to:"/teams",children:[c.jsx(wF,{})," Команди"]}),c.jsxs(Cd,{to:"/duos",children:[c.jsx(IF,{})," Дуети"]}),j&&c.jsxs(Cd,{to:"/admin",children:[c.jsx(EF,{})," Адміністрування"]}),He&&c.jsxs(Cd,{to:He,children:[c.jsx(JI,{})," Мій профіль"]}),n&&c.jsxs(Hm,{onClick:()=>{s(!1),n()},children:[c.jsx(TF,{})," Встановити застосунок"]}),_?c.jsxs(Hm,{onClick:ye,children:[c.jsx(SF,{})," Вийти (",ce,")"]}):c.jsxs(Hm,{onClick:Ue,children:[c.jsx(JI,{})," Увійти або зареєструватися"]})]})}),i&&c.jsx(eE,{$center:!0,onClick:H,children:c.jsxs(tE,{onClick:M=>M.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[c.jsxs(nE,{children:[c.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),c.jsx(rE,{type:"button",onClick:H,"aria-label":"Закрити",children:c.jsx(XI,{})})]}),a!=="reset"&&c.jsxs(FF,{children:[c.jsx(sE,{type:"button",$active:a==="login",onClick:()=>ge("login"),children:"Вхід"}),c.jsx(sE,{type:"button",$active:a==="register",onClick:()=>ge("register"),children:"Реєстрація"})]}),c.jsxs(zF,{onSubmit:ee,children:[C&&c.jsx(iE,{$kind:"error",children:C}),k&&c.jsx(iE,{$kind:"info",children:k}),a==="register"&&c.jsxs(qm,{children:["Імʼя",c.jsx("input",{type:"text",value:w,onChange:M=>x(M.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),c.jsxs(qm,{children:["Email",c.jsx("input",{type:"email",value:d,onChange:M=>h(M.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&c.jsxs(qm,{children:["Пароль",c.jsx("input",{type:"password",value:f,onChange:M=>m(M.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&c.jsx(BF,{type:"button",onClick:()=>ge("reset"),children:"Забули пароль?"}),c.jsx(UF,{type:"submit",disabled:!Ae,children:A?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?c.jsx(oE,{type:"button",onClick:()=>ge("login"),children:"Назад до входу"}):c.jsxs(c.Fragment,{children:[c.jsx(GF,{children:"або"}),c.jsxs(oE,{type:"button",onClick:ie,disabled:A,children:[c.jsx(WF,{}),"Продовжити з Google"]})]})]})]})})]})},on=D.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${tF} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 16px ${({theme:t})=>t.spacing.xl};
  }
`,xe=D.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`,KF={primary:fn`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:fn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:fn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:fn`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},ae=D.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: ${({$size:t})=>t==="sm"?"40px":"48px"};
  padding: ${({$size:t})=>t==="sm"?"10px 14px":t==="lg"?"18px 24px":"16px 20px"};
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-family: inherit;
  font-size: ${({$size:t})=>t==="sm"?"14px":"16px"};
  font-weight: 600;
  line-height: 1;
  cursor: pointer;
  transition: background ${({theme:t})=>t.transitions.fast};
  white-space: nowrap;
  width: ${({$fullWidth:t})=>t?"100%":"auto"};
  touch-action: manipulation;

  ${({$variant:t="primary"})=>KF[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,mR=fn`
  min-height: 48px;
  padding: 12px 16px;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 16px; /* 16px stops iOS zooming into the field */
  color: ${({theme:t})=>t.colors.text.primary};
  width: 100%;
  transition: border-color ${({theme:t})=>t.transitions.fast};
  -webkit-appearance: none;

  &::placeholder {
    color: ${({theme:t})=>t.colors.text.secondary};
  }

  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.text.primary};
  }
`,Xr=D.input`
  ${mR}
`,un=D.select`
  ${mR}
  cursor: pointer;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%238a8a7c' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 18px;
  padding-right: 44px;

  option {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,It=D.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Pt=D.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Pi=D.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Fe=D.h2`
  font-size: 24px;
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.011em;
  margin-bottom: ${({theme:t})=>t.spacing.md};
  color: ${({theme:t})=>t.colors.text.primary};
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};

  @media (max-width: 600px) {
    font-size: 20px;
  }
`,gR=D.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,bo=D.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -16px;
    padding: 0 16px;
  }
`,Mu=D.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,ve=D.th`
  text-align: left;
  padding: 12px;
  font-weight: 400;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  @media (max-width: 600px) {
    padding: 10px 8px;
  }
`,fe=D.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,Po=D.tr`
  &:last-child td {
    border-bottom: none;
  }
`;D.div`
  display: flex;
  gap: ${({$gap:t,theme:e})=>t||e.spacing.md};
  justify-content: ${({$justify:t})=>t||"flex-start"};
  align-items: ${({$align:t})=>t||"stretch"};
  flex-wrap: ${({$wrap:t})=>t||"nowrap"};
  flex-direction: ${({$direction:t})=>t||"row"};
`;const hu=D.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,yR=D.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?fn`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?fn`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:fn`
            background: ${n.colors.secondary};
            color: ${n.colors.text.primary};
          `}
`;D.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.full};

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`;const Zt=D.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  padding: ${({theme:t})=>t.spacing.lg};
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 16px;
  line-height: 1.4;

  p:first-child {
    font-size: 24px;
    font-weight: 600;
    letter-spacing: -0.011em;
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,gn=D.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.sm};
  flex-wrap: wrap;

  @media (max-width: 600px) {
    width: 100%;

    & > button {
      flex: 1 1 auto;
      min-width: 0;
      white-space: normal;
      text-align: center;
    }
  }
`,Co=D.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  flex-wrap: wrap;
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};

  h1 {
    margin-bottom: 0;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
  }
`;D.div`
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;

  .stat-value {
    font-size: 33px;
    font-weight: 600;
    font-style: italic;
    color: ${({theme:t})=>t.colors.text.primary};
    line-height: 1;
    font-variant-numeric: tabular-nums;
  }

  .stat-label {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
    margin-top: ${({theme:t})=>t.spacing.xs};
  }
`;D.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 48px;
  height: 48px;
  flex-shrink: 0;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.secondary};
  border: none;
  color: ${({theme:t})=>t.colors.text.primary};
  cursor: pointer;

  &:hover {
    background: ${({theme:t})=>t.colors.secondaryHover};
  }
`;D.hr`
  border: none;
  height: 1px;
  background: ${({theme:t})=>t.colors.border};
  margin: ${({theme:t})=>t.spacing.lg} 0;
`;const Za="#fffce1",gr="#8a8a7c",Ou="#42433d",aE=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},QF=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),fu=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),y_=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},v_=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},Wy=t=>v_(t,"матч","матчі","матчів"),YF=t=>v_(t,"гравець","гравці","гравців"),JF=t=>v_(t,"ігровий день","ігрові дні","ігрових днів"),vR=D.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,lE=({team:t,muted:e,reverse:n,size:r=17})=>c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?gr:(t==null?void 0:t.color)??Za,minWidth:0},children:[n&&c.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),c.jsx(vR,{$color:(t==null?void 0:t.color)??gr,$size:r<20?10:12}),!n&&c.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),xR=({a:t,b:e,size:n})=>c.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[c.jsx("span",{style:{color:t<e?gr:Za},children:t}),c.jsx("span",{style:{color:Ou,padding:"0 6px"},children:":"}),c.jsx("span",{style:{color:e<t?gr:Za},children:e})]}),XF=D(In)`
  text-decoration: none;
  color: ${Za};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  border-radius: ${({theme:t})=>t.borderRadius.xl};
  border: 1px solid #2a2b27;
  background: linear-gradient(
    110deg,
    ${({$c1:t})=>aE(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>aE(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,cE=D.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  min-width: 0;

  .name {
    font-size: 24px;
    font-weight: 600;
    font-style: italic;
    text-transform: uppercase;
    letter-spacing: 0.01em;
    max-width: 100%;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  @media (max-width: 600px) {
    .name {
      font-size: 15px;
    }
  }
`,uE=D.span`
  width: 88px;
  height: 88px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 36px;
  font-weight: 600;
  font-style: italic;
  color: #0e100f;
  outline: 4px solid rgba(255, 252, 225, 0.08);
  outline-offset: 4px;

  @media (max-width: 600px) {
    width: 56px;
    height: 56px;
    font-size: 24px;
  }
`,ZF=D.span`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;

  .tag {
    font-size: 12px;
    font-weight: 600;
    color: #0e100f;
    background: #abff84;
    padding: 4px 10px;
    border-radius: 9999px;
    white-space: nowrap;
  }
  .when {
    font-size: 14px;
    color: ${gr};
    text-align: center;
  }
  .score {
    font-size: 104px;
  }

  @media (max-width: 600px) {
    .score {
      font-size: 56px;
    }
  }
`,e3=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var l,d;const o=(e==null?void 0:e.color)??gr,a=(n==null?void 0:n.color)??gr;return c.jsxs(XF,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[c.jsxs(cE,{children:[c.jsx(uE,{$color:o,"aria-hidden":"true",children:((l=e==null?void 0:e.name)==null?void 0:l[0])??"?"}),c.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),c.jsxs(ZF,{children:[c.jsx("span",{className:"tag",children:s}),c.jsx("span",{className:"score",children:c.jsx(xR,{a:t.score1,b:t.score2,size:0})}),c.jsx("span",{className:"when",children:i??QF(t.timestamp)})]}),c.jsxs(cE,{children:[c.jsx(uE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),c.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},t3=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${Ou};
  cursor: ${({$clickable:t})=>t?"pointer":"default"};

  .line {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 120px minmax(0, 1fr);
    align-items: center;
    gap: 8px;
  }
  .score {
    text-align: center;
  }
  .when {
    font-size: 14px;
    color: ${gr};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,n3=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>c.jsxs(t3,{$clickable:!!s,onClick:s,children:[c.jsxs("div",{className:"line",children:[c.jsx(lE,{team:e,muted:t.score1<t.score2,reverse:!0}),c.jsx("span",{className:"score",children:c.jsx(s3,{a:t.score1,b:t.score2})}),c.jsx(lE,{team:n,muted:t.score2<t.score1})]}),r&&c.jsx("span",{className:"when",children:r}),i]}),r3=D.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,s3=({a:t,b:e})=>c.jsx(r3,{children:c.jsx(xR,{a:t,b:e,size:0})}),i3=D.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${Ou};
`,o3=D(In)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: #191919;
  color: ${Za};
  transition: background 0.15s ease;

  &:hover {
    background: #1f201e;
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 16px;
  }
  .title {
    font-size: 33px;
    font-weight: 600;
    letter-spacing: -0.011em;
    line-height: 1.1;
  }
  .sub {
    font-size: 16px;
    color: ${gr};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${gr};
    padding: 6px 12px;
    border: 1px dashed ${Ou};
    border-radius: 8px;
    white-space: nowrap;
  }
  .counters {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  @media (max-width: 600px) {
    padding: 20px;

    .title {
      font-size: 28px;
    }
    .sub {
      font-size: 14px;
    }
  }
`,a3=D.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${Ou};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${gr};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,Rf=({value:t,label:e})=>c.jsxs(a3,{children:[c.jsx("b",{children:t}),c.jsx("span",{children:e})]}),l3=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(nR(t,e).map((a,l)=>[a.teamId,a.matchesPlayed>0?l:100+l])),s=e.filter(a=>n.includes(a.id)).sort((a,l)=>(r.get(a.id)??999)-(r.get(l.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return c.jsxs(o3,{to:`/game-day/${t.id}`,children:[c.jsxs("div",{className:"head",children:[c.jsxs("div",{children:[c.jsx("div",{className:"title",children:fu(t.date)}),c.jsx("div",{className:"sub",children:y_(t.date)})]}),o?c.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Za},children:"🔴 Наживо"}):i?c.jsx("span",{className:"tag",children:"Тест"}):c.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,l)=>c.jsx(vR,{$color:a.color,title:`${l+1}. ${a.name}`},a.id))})]}),c.jsxs("div",{className:"counters",children:[c.jsx(Rf,{value:t.matches.length,label:Wy(t.matches.length)}),c.jsx(Rf,{value:t.playerTeamAssignments.length,label:YF(t.playerTeamAssignments.length)})]})]})},c3=D.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 15px;
  font-variant-numeric: tabular-nums;

  th,
  td {
    padding: 10px 6px;
    text-align: center;
    white-space: nowrap;
  }

  th {
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 0.04em;
    color: ${({theme:t})=>t.colors.text.secondary};
    border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  }

  td {
    border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  }

  tbody tr:last-child td {
    border-bottom: none;
  }

  .rank {
    width: 1%;
    color: ${({theme:t})=>t.colors.text.secondary};
  }

  .team {
    text-align: left;
    width: 100%;
    font-weight: 700;
  }

  .win {
    color: ${({theme:t})=>t.colors.success};
    font-weight: 600;
  }

  .loss {
    color: ${({theme:t})=>t.colors.error};
  }

  .goals {
    color: ${({theme:t})=>t.colors.text.secondary};
  }

  .points {
    font-family: ${({theme:t})=>t.typography.heading};
    font-weight: 800;
    font-size: 17px;
    color: ${({theme:t})=>t.colors.primary};
  }

  tr.leader td {
    background: ${({theme:t})=>t.colors.primaryLight};
  }

  @media (max-width: 480px) {
    font-size: 13px;

    th,
    td {
      padding: 8px 3px;
    }

    th {
      font-size: 10px;
    }

    .points {
      font-size: 15px;
    }
  }
`,u3=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,_R=({stats:t})=>c.jsxs(c3,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{className:"rank",children:"#"}),c.jsx("th",{className:"team",children:"Команда"}),c.jsx("th",{title:"Ігри",children:"І"}),c.jsx("th",{title:"Перемоги",children:"В"}),c.jsx("th",{title:"Нічиї",children:"Н"}),c.jsx("th",{title:"Поразки",children:"П"}),c.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),c.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),c.jsx("th",{title:"Очки",children:"О"})]})}),c.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return c.jsxs("tr",{className:r?"leader":void 0,children:[c.jsx("td",{className:"rank",children:r?"👑":n+1}),c.jsxs("td",{className:"team",children:[c.jsx(u3,{$color:e.teamColor}),e.teamName]}),c.jsx("td",{children:e.matchesPlayed}),c.jsx("td",{className:"win",children:e.wins}),c.jsx("td",{children:e.draws}),c.jsx("td",{className:"loss",children:e.losses}),c.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),c.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),c.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),dE=12,d3=D.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,h3=D.span`
  position: absolute;
  left: -12px;
  top: -60px;
  font-size: 300px;
  font-weight: 600;
  font-style: italic;
  line-height: 0.8;
  letter-spacing: -0.04em;
  color: #151816;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;

  @media (max-width: 900px) {
    display: none;
  }
`,f3=D.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,p3=D.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,m3=D(In)`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 24px;
  border-radius: ${({theme:t})=>t.borderRadius.xl};
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid #2a2b27;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  transition: background 0.15s ease, border-color 0.15s ease;

  &:hover {
    background: #1f201e;
    border-color: ${({theme:t})=>t.colors.border};

    .open {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  }

  .head {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    gap: 12px;

    > div {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
  }
  .kicker {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .title {
    font-size: 40px;
    font-weight: 600;
    font-style: italic;
    letter-spacing: -0.02em;
    line-height: 1;
  }
  .sub {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .chevron {
    width: 48px;
    height: 48px;
    flex-shrink: 0;
    border-radius: 50%;
    background: ${({theme:t})=>t.colors.secondary};
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .open {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 48px;
    border-radius: ${({theme:t})=>t.borderRadius.md};
    background: ${({theme:t})=>t.colors.secondary};
    font-size: 16px;
    font-weight: 600;
    transition: background 0.15s ease;
  }

  @media (max-width: 600px) {
    padding: 16px 12px;

    .head {
      padding: 4px 4px 0;
    }
    .title {
      font-size: 33px;
    }
  }
`,g3=D.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,y3=D.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 16px;

  p {
    margin: 0;
  }
  a {
    font-size: 14px;
    font-weight: 600;
    text-underline-offset: 4px;
    padding: 12px 0;
  }
`,v3=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,x3=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=tn(),{isAdmin:r}=gs(),s=Ii(),[i,o]=V.useState(dE),a=w=>e.find(x=>x.id===w),l=V.useMemo(()=>bi(t).reverse(),[t]),d=t.reduce((w,x)=>w+x.matches.length,0),h=l.find(w=>w.liveMatch),f=l.find(w=>w.matches.length>0),m=f?n(f.id).filter(w=>w.matchesPlayed>0):[];return c.jsxs(on,{children:[c.jsxs(d3,{children:[c.jsx(h3,{"aria-hidden":"true",children:"FUTSAL"}),c.jsx(f3,{as:"h1",children:"Ігрові дні"}),f&&m.length>0&&c.jsxs(m3,{to:`/game-day/${f.id}`,"aria-label":`Відкрити ігровий день ${fu(f.date)}`,children:[c.jsxs("div",{className:"head",children:[c.jsxs("div",{children:[c.jsx("span",{className:"kicker",children:"Останній ігровий день"}),c.jsx("span",{className:"title",children:fu(f.date)}),c.jsxs("span",{className:"sub",children:[y_(f.date)," · ",f.matches.length," ",Wy(f.matches.length)]})]}),c.jsx("span",{className:"chevron","aria-hidden":"true",children:c.jsx(ZI,{})})]}),c.jsx(_R,{stats:m}),c.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",c.jsx(ZI,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&c.jsx(e3,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),c.jsxs(g3,{children:[c.jsxs(y3,{children:[c.jsx(gR,{children:"Усі ігрові дні"}),r&&l.length>0&&c.jsx(ae,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),l.length>0&&c.jsxs(p3,{children:[c.jsx(Rf,{value:l.length,label:JF(l.length)}),c.jsx(Rf,{value:d,label:Wy(d)})]}),l.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Перший ігровий день"}),c.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&c.jsx(ae,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):c.jsxs(c.Fragment,{children:[c.jsx(v3,{children:l.slice(0,i).map(w=>c.jsx(l3,{day:w,teams:e},w.id))}),i<l.length&&c.jsxs(ae,{$variant:"secondary",onClick:()=>o(i+dE),style:{alignSelf:"center"},children:["Показати ще (",l.length-i,")"]})]})]})]})},_3=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},w3=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:l=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(S=>[S,n(S)])),m=(S,C)=>{var R;if(!r||o===0)return 0;const k=(R=lR(r,S,C))==null?void 0:R.together;return k&&k.matches>=a?lr(k)-l:0},w=S=>{const C=S.map(P=>P.length?P.reduce((Z,me)=>Z+f.get(me),0)/P.length:0),k=Math.max(...C)-Math.min(...C);if(!r||o===0)return k;const R=S.map(P=>{let Z=0;for(let me=0;me<P.length;me++)for(let ge=me+1;ge<P.length;ge++)Z+=m(P[me],P[ge]);return Z});return k+o*(Math.max(...R)-Math.min(...R))},x=_3(i),A=S=>{const C=e.map(()=>[]);return S.forEach((k,R)=>{const P=Math.floor(R/h),Z=R%h;C[P%2===0?Z:h-1-Z].push(k)}),C},T=S=>{let C=w(S),k=!0;for(;k;){k=!1;for(let R=0;R<h;R++)for(let P=R+1;P<h;P++)for(let Z=0;Z<S[R].length;Z++)for(let me=0;me<S[P].length;me++){[S[R][Z],S[P][me]]=[S[P][me],S[R][Z]];const ge=w(S);ge<C-1e-9?(C=ge,k=!0):[S[R][Z],S[P][me]]=[S[P][me],S[R][Z]]}}return C},I=[...t].sort((S,C)=>f.get(C)-f.get(S)),v=[];for(let S=0;S<d;S++){const C=S===0?I:[...t].sort((R,P)=>f.get(P)+(x()-.5)*120-(f.get(R)+(x()-.5)*120)),k=A(C);v.push({teams:k,cost:T(k)})}const _=Math.min(...v.map(S=>S.cost)),j=v.filter(S=>S.cost<=_+8),$=j[Math.floor(x()*j.length)],N={},E={};$.teams.forEach((S,C)=>{E[e[C]]=S.length?Math.round(S.reduce((k,R)=>k+f.get(R),0)/S.length):0,S.forEach(k=>N[k]=e[C])});const y=Object.values(E);return{assignment:N,strength:E,spread:Math.max(...y)-Math.min(...y)}},wR=3,IR=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=h_(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<wR).map(([s,i])=>({teamId:s,players:i}))}},ER=t=>t.incompleteMatches===0&&t.thinTeams.length===0,I3=t=>bi(t).map(e=>({day:e,report:IR(e)})).filter(({report:e})=>e.matches>0&&!ER(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),E3=(t,e)=>bi(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),T3=Fn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,S3=D.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${T3} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,A3=D.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,b3=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};
  padding: 10px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  font-weight: 700;
  font-size: 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  font-family: ${({theme:t})=>t.typography.heading};
`,P3=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  background: rgba(255, 255, 255, 0.25);
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 600;
`,hE=D.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,Km=D.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,C3=D.div`
  height: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: 2px;
  margin-top: 8px;
  overflow: hidden;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({$percentage:t})=>t}%;
    background: ${({theme:t})=>t.colors.gradients.primary};
    border-radius: 2px;
    transition: width 0.3s ease;
  }
`,R3=D.div`
  margin-top: ${({theme:t})=>t.spacing.lg};
  padding: 12px 16px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px solid rgba(255, 201, 51, 0.4);
  background: rgba(255, 201, 51, 0.08);
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.primary};

  ul {
    margin: 6px 0 6px 18px;
  }
  span {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,k3=D.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,j3=D.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,fE=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,pE=D.button`
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e,$color:n})=>e?n??t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.text.primary:t.colors.text.secondary};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;

  small {
    color: ${({theme:t})=>t.colors.text.secondary};
    font-weight: 500;
    margin-left: 4px;
  }
`,D3=D.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,N3=D(xe)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,mE=()=>{const{id:t}=Jf(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:l,getPlayerStats:d}=tn(),{isAdmin:h,isLoading:f}=gs(),m=Ii(),w=!!t,x=t?o(t):void 0;V.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[A,T]=V.useState(""),[I,v]=V.useState(new Date().toISOString().split("T")[0]),[_,j]=V.useState([]);V.useEffect(()=>{w&&x&&(T(x.name),v(x.date),j(x.playerTeamAssignments.map(K=>({playerId:K.playerId,teamId:K.teamId}))))},[w,x]);const $=K=>{var z;return((z=a.ratings[K])==null?void 0:z.rating)??Hn},N=!x||x.matches.length===0,[E,y]=V.useState(new Set),[S,C]=V.useState([]),[k,R]=V.useState(1);V.useEffect(()=>{x&&y(new Set(x.playerTeamAssignments.map(K=>K.playerId)))},[x]),V.useEffect(()=>{S.length===0&&n.length>0&&C(n.map(K=>K.id))},[n,S.length]);const P=(K,z)=>{const G=new Set(K);return G.has(z)?G.delete(z):G.add(z),G},Z=K=>{if(E.size<S.length){alert("Гравців менше, ніж команд");return}const{assignment:z}=w3(Array.from(E),S,$,l,{seed:K,baselineWinRate:sR(d())});R(K),j(Object.entries(z).map(([G,he])=>({playerId:G,teamId:he})))},me=[...e].sort((K,z)=>$(z.id)-$(K.id)),ge=new Set(_.map(K=>K.playerId)),Ue=()=>{if(n.length===0)return;const K=e.find(z=>!ge.has(z.id));if(!K){alert("Всі гравці вже додані");return}j([..._,{playerId:K.id,teamId:n[0].id}])},H=K=>{j(_.filter((z,G)=>G!==K))},ee=(K,z)=>{if(_.some((Ge,jt)=>jt!==K&&Ge.playerId===z)){alert("Цей гравець вже доданий до іншої команди");return}const he=[..._];he[K].playerId=z,j(he)},ie=(K,z)=>{const G=[..._];G[K].teamId=z,j(G)},ye=async K=>{if(K.preventDefault(),!A.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(w&&t)await i(t,{name:A.trim(),date:I,playerTeamAssignments:_.map(z=>({playerId:z.playerId,teamId:z.teamId}))}),m(`/game-day/${t}`);else{const z=await s({name:A.trim(),date:I,playerTeamAssignments:_.map(G=>({playerId:G.playerId,teamId:G.teamId})),matches:[],isActive:!1});m(`/game-day/${z.id}`)}},ce=E3(r,t),He=()=>{if(!ce||_.length>0&&!window.confirm(`Замінити поточний склад складом з «${ce.name}»?`))return;const K=new Set(e.map(G=>G.id)),z=ce.playerTeamAssignments.filter(G=>K.has(G.playerId)).map(G=>{var he;return{playerId:G.playerId,teamId:(he=G.transfers)!=null&&he.length?G.transfers[0].fromTeamId:G.teamId}});j(z),y(new Set(z.map(G=>G.playerId)))},Ae=n.map(K=>({team:K,size:_.filter(z=>z.teamId===K.id).length})),Be=Ae.filter(K=>K.size>0),M=_.length===0?[]:[...Ae.filter(K=>K.size===0&&Be.length>=2).map(K=>`«${K.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...Ae.filter(K=>K.size>0&&K.size<wR).map(K=>`У «${K.team.name}» лише ${K.size} ${K.size===1?"гравець":"гравці"}`)],ue=n.map(K=>({team:K,players:_.map((z,G)=>({...z,index:G})).filter(z=>z.teamId===K.id)})),_e=e.length-ge.size,ft=e.length>0?_.length/e.length*100:0;return c.jsxs(on,{children:[c.jsx(Co,{children:c.jsx(Pi,{style:{margin:0},children:w?"Склад і назва":"Новий ігровий день"})}),c.jsx(N3,{children:c.jsxs("form",{onSubmit:ye,children:[c.jsxs(Pt,{children:[c.jsx(It,{children:"Назва"}),c.jsx(Xr,{type:"text",value:A,onChange:K=>T(K.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Дата"}),c.jsx(Xr,{type:"date",value:I,onChange:K=>v(K.target.value)})]}),c.jsx(Pt,{children:c.jsxs(hu,{children:[c.jsxs("div",{style:{flex:1},children:[c.jsx(It,{style:{margin:0},children:"👥 Гравці та команди"}),c.jsxs(Km,{children:["Додано: ",_.length," з ",e.length," гравців"]}),c.jsx(C3,{$percentage:ft})]}),c.jsxs(gn,{children:[ce&&c.jsx(ae,{type:"button",$variant:"secondary",onClick:He,title:`Скопіювати склад з «${ce.name}»`,children:"↺ Як минулого разу"}),c.jsx(ae,{type:"button",$variant:"secondary",onClick:Ue,disabled:_e===0,children:"+ Додати гравця"})]})]})}),N&&e.length>0&&n.length>=2&&c.jsxs(k3,{children:[c.jsx(j3,{children:"⚖️ Автоподіл за рейтингом"}),c.jsx(Km,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),c.jsx(fE,{children:me.map(K=>c.jsxs(pE,{type:"button",$active:E.has(K.id),onClick:()=>y(P(E,K.id)),children:[E.has(K.id)?"✓ ":"",K.name,c.jsx("small",{children:$(K.id)})]},K.id))}),c.jsx(Km,{style:{margin:0},children:"Команди:"}),c.jsx(fE,{children:n.map(K=>c.jsx(pE,{type:"button",$color:K.color,$active:S.includes(K.id),onClick:()=>{const z=S.includes(K.id)?S.filter(G=>G!==K.id):n.filter(G=>G.id===K.id||S.includes(G.id)).map(G=>G.id);z.length>=2&&C(z)},children:K.name},K.id))}),c.jsxs(gn,{children:[c.jsxs(ae,{type:"button",onClick:()=>Z(k),disabled:E.size<2,children:["⚖️ Розподілити (",E.size,")"]}),c.jsx(ae,{type:"button",$variant:"secondary",onClick:()=>Z(k+1),disabled:E.size<2||_.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&c.jsx(hE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),ue.map(({team:K,players:z})=>c.jsxs(A3,{children:[c.jsxs(b3,{$color:K.color,children:[K.name,c.jsx(P3,{children:z.length}),z.length>0&&c.jsxs(D3,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(z.reduce((G,he)=>G+$(he.playerId),0)/z.length)]})]}),z.length===0?c.jsx(hE,{children:"Немає гравців у цій команді"}):z.map(G=>c.jsxs(S3,{children:[c.jsx(un,{value:G.playerId,onChange:he=>ee(G.index,he.target.value),style:{flex:2},children:e.map(he=>{const Ge=ge.has(he.id)&&he.id!==G.playerId;return c.jsxs("option",{value:he.id,disabled:Ge,children:[he.name,Ge?" (вже додано)":""]},he.id)})}),c.jsx(un,{value:G.teamId,onChange:he=>ie(G.index,he.target.value),style:{flex:1},children:n.map(he=>c.jsx("option",{value:he.id,children:he.name},he.id))}),c.jsx(ae,{type:"button",$variant:"danger",$size:"sm",onClick:()=>H(G.index),children:"✕"})]},G.index))]},K.id)),M.length>0&&c.jsxs(R3,{role:"status",children:[c.jsx("strong",{children:"⚠️ Неповний склад"}),c.jsx("ul",{children:M.map(K=>c.jsx("li",{children:K},K))}),c.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),c.jsxs(gn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[c.jsx(ae,{type:"submit",children:w?"Зберегти зміни":"Створити ігровий день"}),c.jsx(ae,{type:"button",$variant:"ghost",onClick:()=>m(w?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},$3=1080,V3=1350,M3=D.div`
  width: ${$3}px;
  min-height: ${V3}px;
  padding: 64px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 36px;
  font-family: 'Inter Tight', -apple-system, sans-serif;
  color: #fffce1;
  background:
    radial-gradient(ellipse at 50% -10%, rgba(10, 228, 72, 0.22) 0%, transparent 55%),
    #0e100f;
`,O3=D.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  .brand {
    font-family: 'Inter Tight', sans-serif;
    font-size: 30px;
    font-weight: 800;
    color: #fffce1;
  }
  .title {
    font-style: italic;
    font-family: 'Inter Tight', sans-serif;
    font-size: 60px;
    font-weight: 800;
    line-height: 1.05;
    margin-top: 8px;
  }
  .date {
    font-size: 26px;
    color: #8a8a7c;
    margin-top: 6px;
  }
  .matches {
    text-align: right;
    font-size: 24px;
    color: #8a8a7c;
    b {
      display: block;
      font-family: 'Inter Tight', sans-serif;
      font-size: 56px;
      color: #fffce1;
      line-height: 1;
    }
  }
`,oc=D.div`
  background: #191919;
  border: 1px solid #42433d;
  border-radius: 28px;
  padding: 28px 32px;
`,Rd=D.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8a8a7c;
  margin-bottom: 16px;
`,gE=D.div`
  display: grid;
  grid-template-columns: 48px 1fr 90px 120px 90px;
  align-items: center;
  padding: 12px 0;
  font-size: 30px;
  font-weight: ${({$first:t})=>t?800:600};
  border-top: 1px solid #42433d;

  &:first-of-type {
    border-top: none;
  }

  .num {
    text-align: center;
    color: #8a8a7c;
    font-size: 26px;
  }
  .pts {
    text-align: right;
    font-family: 'Inter Tight', sans-serif;
    font-size: 38px;
  }
`,L3=D.span`
  display: inline-flex;
  align-items: center;
  gap: 14px;

  &::before {
    content: '';
    width: 22px;
    height: 22px;
    border-radius: 6px;
    background: ${({$color:t})=>t};
  }
`,F3=D.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`,Qm=D.div`
  display: flex;
  justify-content: space-between;
  gap: 16px;
  font-size: 28px;
  padding: 8px 0;

  span {
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  b {
    font-family: 'Inter Tight', sans-serif;
  }
`,z3=D(oc)`
  display: flex;
  align-items: center;
  gap: 28px;
  background: #191919;
  border-color: #42433d;

  .medal {
    font-size: 84px;
  }
  .label {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #fffce1;
  }
  .name {
    font-family: 'Inter Tight', sans-serif;
    font-size: 52px;
    font-weight: 800;
  }
  .meta {
    font-size: 26px;
    color: #8a8a7c;
  }
`,U3=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,B3=D.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #42433d;
`,G3=D.div`
  margin-top: auto;
  font-size: 20px;
  color: #8a8a7c;
  text-align: center;
`,TR=V.forwardRef(({gameDay:t,standings:e,dayStats:n,achievements:r,players:s},i)=>{const o=f=>{var m;return((m=s.find(w=>w.id===f))==null?void 0:m.name)??"?"},a=n.filter(f=>f.goals>0).sort((f,m)=>m.goals-f.goals||m.assists-f.assists).slice(0,5),l=n.filter(f=>f.assists>0).sort((f,m)=>m.assists-f.assists).slice(0,5),d=t.mvpPlayerId?n.find(f=>f.playerId===t.mvpPlayerId):void 0,h=e.filter(f=>f.matchesPlayed>0);return c.jsxs(M3,{ref:i,children:[c.jsxs(O3,{children:[c.jsxs("div",{children:[c.jsx("div",{className:"brand",children:"⚽ Futsal League"}),c.jsx("div",{className:"title",children:t.name}),c.jsx("div",{className:"date",children:new Date(t.date).toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),c.jsxs("div",{className:"matches",children:[c.jsx("b",{children:t.matches.length}),"матчів"]})]}),c.jsxs(oc,{children:[c.jsx(Rd,{children:"🏆 Таблиця дня"}),c.jsxs(gE,{$first:!1,style:{fontSize:20,color:"#8a8a7c",padding:"0 0 8px"},children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{className:"num",style:{fontSize:20},children:"І"}),c.jsx("span",{className:"num",style:{fontSize:20},children:"В-Н-П"}),c.jsx("span",{className:"pts",style:{fontSize:20},children:"О"})]}),h.map((f,m)=>c.jsxs(gE,{$first:m===0,children:[c.jsx("span",{children:m===0?"🥇":m===1?"🥈":m===2?"🥉":m+1}),c.jsx(L3,{$color:f.teamColor,children:f.teamName}),c.jsx("span",{className:"num",children:f.matchesPlayed}),c.jsxs("span",{className:"num",children:[f.wins,"-",f.draws,"-",f.losses]}),c.jsx("span",{className:"pts",children:f.points})]},f.teamId))]}),t.mvpPlayerId&&c.jsxs(z3,{children:[c.jsx("div",{className:"medal",children:"🏅"}),c.jsxs("div",{children:[c.jsx("div",{className:"label",children:"MVP дня"}),c.jsx("div",{className:"name",children:o(t.mvpPlayerId)}),d&&c.jsxs("div",{className:"meta",children:["⚽ ",d.goals," · 🅰️ ",d.assists," · ",d.wins,"В ",d.draws,"Н ",d.losses,"П"]})]})]}),c.jsxs(F3,{style:l.length===0?{gridTemplateColumns:"1fr"}:void 0,children:[c.jsxs(oc,{children:[c.jsx(Rd,{children:"⚽ Бомбардири"}),a.length===0&&c.jsx(Qm,{style:{color:"#8a8a7c"},children:"—"}),a.map(f=>c.jsxs(Qm,{children:[c.jsx("span",{children:o(f.playerId)}),c.jsx("b",{children:f.goals})]},f.playerId))]}),l.length>0&&c.jsxs(oc,{children:[c.jsx(Rd,{children:"🅰️ Асистенти"}),l.map(f=>c.jsxs(Qm,{children:[c.jsx("span",{children:o(f.playerId)}),c.jsx("b",{children:f.assists})]},f.playerId))]})]}),r.length>0&&c.jsxs(oc,{children:[c.jsx(Rd,{children:"🎖️ Досягнення дня"}),c.jsx(U3,{children:r.slice(0,8).map((f,m)=>c.jsxs(B3,{children:[Pf[f.achievementId].icon," ",Pf[f.achievementId].title," — ",o(f.playerId)]},m))})]}),c.jsx(G3,{children:`${window.location.host}/futsal-league/`.replace(/\/$/,"")})]})});TR.displayName="ShareCard";function W3(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;const n=document.implementation.createHTMLDocument(),r=n.createElement("base"),s=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(s),e&&(r.href=e),s.href=t,s.href}const H3=(()=>{let t=0;const e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function Zr(t){const e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function kf(t,e){const r=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return r?parseFloat(r.replace("px","")):0}function q3(t){const e=kf(t,"border-left-width"),n=kf(t,"border-right-width");return t.clientWidth+e+n}function K3(t){const e=kf(t,"border-top-width"),n=kf(t,"border-bottom-width");return t.clientHeight+e+n}function SR(t,e={}){const n=e.width||q3(t),r=e.height||K3(t);return{width:n,height:r}}function Q3(){let t,e;try{e=process}catch{}const n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}const Sn=16384;function Y3(t){(t.width>Sn||t.height>Sn)&&(t.width>Sn&&t.height>Sn?t.width>t.height?(t.height*=Sn/t.width,t.width=Sn):(t.width*=Sn/t.height,t.height=Sn):t.width>Sn?(t.height*=Sn/t.width,t.width=Sn):(t.width*=Sn/t.height,t.height=Sn))}function J3(t,e={}){return t.toBlob?new Promise(n=>{t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)}):new Promise(n=>{const r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),s=r.length,i=new Uint8Array(s);for(let o=0;o<s;o+=1)i[o]=r.charCodeAt(o);n(new Blob([i],{type:e.type?e.type:"image/png"}))})}function jf(t){return new Promise((e,n)=>{const r=new Image;r.decode=()=>e(r),r.onload=()=>e(r),r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t})}async function X3(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function Z3(t,e,n){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return s.setAttribute("width",`${e}`),s.setAttribute("height",`${n}`),s.setAttribute("viewBox",`0 0 ${e} ${n}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),s.appendChild(i),i.appendChild(t),X3(s)}const wn=(t,e)=>{if(t instanceof e)return!0;const n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||wn(n,e)};function ez(t){const e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function tz(t){return Zr(t).map(e=>{const n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return`${e}: ${n}${r?" !important":""};`}).join(" ")}function nz(t,e,n){const r=`.${t}:${e}`,s=n.cssText?ez(n):tz(n);return document.createTextNode(`${r}{${s}}`)}function yE(t,e,n){const r=window.getComputedStyle(t,n),s=r.getPropertyValue("content");if(s===""||s==="none")return;const i=H3();try{e.className=`${e.className} ${i}`}catch{return}const o=document.createElement("style");o.appendChild(nz(i,n,r)),e.appendChild(o)}function rz(t,e){yE(t,e,":before"),yE(t,e,":after")}const vE="application/font-woff",xE="image/jpeg",sz={woff:vE,woff2:vE,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:xE,jpeg:xE,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function iz(t){const e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function x_(t){const e=iz(t).toLowerCase();return sz[e]||""}function oz(t){return t.split(/,/)[1]}function Hy(t){return t.search(/^(data:)/)!==-1}function az(t,e){return`data:${e};base64,${t}`}async function AR(t,e,n){const r=await fetch(t,e);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);const s=await r.blob();return new Promise((i,o)=>{const a=new FileReader;a.onerror=o,a.onloadend=()=>{try{i(n({res:r,result:a.result}))}catch(l){o(l)}},a.readAsDataURL(s)})}const Ym={};function lz(t,e,n){let r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?`[${e}]${r}`:r}async function __(t,e,n){const r=lz(t,e,n.includeQueryParams);if(Ym[r]!=null)return Ym[r];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let s;try{const i=await AR(t,n.fetchRequestInit,({res:o,result:a})=>(e||(e=o.headers.get("Content-Type")||""),oz(a)));s=az(i,e)}catch(i){s=n.imagePlaceholder||"";let o=`Failed to fetch resource: ${t}`;i&&(o=typeof i=="string"?i:i.message),o&&console.warn(o)}return Ym[r]=s,s}async function cz(t){const e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):jf(e)}async function uz(t,e){if(t.currentSrc){const i=document.createElement("canvas"),o=i.getContext("2d");i.width=t.clientWidth,i.height=t.clientHeight,o==null||o.drawImage(t,0,0,i.width,i.height);const a=i.toDataURL();return jf(a)}const n=t.poster,r=x_(n),s=await __(n,r,e);return jf(s)}async function dz(t){var e;try{if(!((e=t==null?void 0:t.contentDocument)===null||e===void 0)&&e.body)return await jp(t.contentDocument.body,{},!0)}catch{}return t.cloneNode(!1)}async function hz(t,e){return wn(t,HTMLCanvasElement)?cz(t):wn(t,HTMLVideoElement)?uz(t,e):wn(t,HTMLIFrameElement)?dz(t):t.cloneNode(!1)}const fz=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT";async function pz(t,e,n){var r,s;let i=[];return fz(t)&&t.assignedNodes?i=Zr(t.assignedNodes()):wn(t,HTMLIFrameElement)&&(!((r=t.contentDocument)===null||r===void 0)&&r.body)?i=Zr(t.contentDocument.body.childNodes):i=Zr(((s=t.shadowRoot)!==null&&s!==void 0?s:t).childNodes),i.length===0||wn(t,HTMLVideoElement)||await i.reduce((o,a)=>o.then(()=>jp(a,n)).then(l=>{l&&e.appendChild(l)}),Promise.resolve()),e}function mz(t,e){const n=e.style;if(!n)return;const r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):Zr(r).forEach(s=>{let i=r.getPropertyValue(s);s==="font-size"&&i.endsWith("px")&&(i=`${Math.floor(parseFloat(i.substring(0,i.length-2)))-.1}px`),wn(t,HTMLIFrameElement)&&s==="display"&&i==="inline"&&(i="block"),s==="d"&&e.getAttribute("d")&&(i=`path(${e.getAttribute("d")})`),n.setProperty(s,i,r.getPropertyPriority(s))})}function gz(t,e){wn(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),wn(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function yz(t,e){if(wn(t,HTMLSelectElement)){const n=e,r=Array.from(n.children).find(s=>t.value===s.getAttribute("value"));r&&r.setAttribute("selected","")}}function vz(t,e){return wn(e,Element)&&(mz(t,e),rz(t,e),gz(t,e),yz(t,e)),e}async function xz(t,e){const n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;const r={};for(let i=0;i<n.length;i++){const a=n[i].getAttribute("xlink:href");if(a){const l=t.querySelector(a),d=document.querySelector(a);!l&&d&&!r[a]&&(r[a]=await jp(d,e,!0))}}const s=Object.values(r);if(s.length){const i="http://www.w3.org/1999/xhtml",o=document.createElementNS(i,"svg");o.setAttribute("xmlns",i),o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.style.display="none";const a=document.createElementNS(i,"defs");o.appendChild(a);for(let l=0;l<s.length;l++)a.appendChild(s[l]);t.appendChild(o)}return t}async function jp(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(r=>hz(r,e)).then(r=>pz(t,r,e)).then(r=>vz(t,r)).then(r=>xz(r,e))}const bR=/url\((['"]?)([^'"]+?)\1\)/g,_z=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,wz=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function Iz(t){const e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function Ez(t){const e=[];return t.replace(bR,(n,r,s)=>(e.push(s),n)),e.filter(n=>!Hy(n))}async function Tz(t,e,n,r,s){try{const i=n?W3(e,n):e,o=x_(e);let a;return s||(a=await __(i,o,r)),t.replace(Iz(e),`$1${a}$3`)}catch{}return t}function Sz(t,{preferredFontFormat:e}){return e?t.replace(wz,n=>{for(;;){const[r,,s]=_z.exec(n)||[];if(!s)return"";if(s===e)return`src: ${r};`}}):t}function PR(t){return t.search(bR)!==-1}async function CR(t,e,n){if(!PR(t))return t;const r=Sz(t,n);return Ez(r).reduce((i,o)=>i.then(a=>Tz(a,o,e,n)),Promise.resolve(r))}async function kd(t,e,n){var r;const s=(r=e.style)===null||r===void 0?void 0:r.getPropertyValue(t);if(s){const i=await CR(s,null,n);return e.style.setProperty(t,i,e.style.getPropertyPriority(t)),!0}return!1}async function Az(t,e){await kd("background",t,e)||await kd("background-image",t,e),await kd("mask",t,e)||await kd("mask-image",t,e)}async function bz(t,e){const n=wn(t,HTMLImageElement);if(!(n&&!Hy(t.src))&&!(wn(t,SVGImageElement)&&!Hy(t.href.baseVal)))return;const r=n?t.src:t.href.baseVal,s=await __(r,x_(r),e);await new Promise((i,o)=>{t.onload=i,t.onerror=o;const a=t;a.decode&&(a.decode=i),a.loading==="lazy"&&(a.loading="eager"),n?(t.srcset="",t.src=s):t.href.baseVal=s})}async function Pz(t,e){const r=Zr(t.childNodes).map(s=>RR(s,e));await Promise.all(r).then(()=>t)}async function RR(t,e){wn(t,Element)&&(await Az(t,e),await bz(t,e),await Pz(t,e))}function Cz(t,e){const{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);const r=e.style;return r!=null&&Object.keys(r).forEach(s=>{n[s]=r[s]}),t}const _E={};async function wE(t){let e=_E[t];if(e!=null)return e;const r=await(await fetch(t)).text();return e={url:t,cssText:r},_E[t]=e,e}async function IE(t,e){let n=t.cssText;const r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async o=>{let a=o.replace(r,"$1");return a.startsWith("https://")||(a=new URL(a,t.url).href),AR(a,e.fetchRequestInit,({result:l})=>(n=n.replace(o,`url(${l})`),[o,l]))});return Promise.all(i).then(()=>n)}function EE(t){if(t==null)return[];const e=[],n=/(\/\*[\s\S]*?\*\/)/gi;let r=t.replace(n,"");const s=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){const l=s.exec(r);if(l===null)break;e.push(l[0])}r=r.replace(s,"");const i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",a=new RegExp(o,"gi");for(;;){let l=i.exec(r);if(l===null){if(l=a.exec(r),l===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;e.push(l[0])}return e}async function Rz(t,e){const n=[],r=[];return t.forEach(s=>{if("cssRules"in s)try{Zr(s.cssRules||[]).forEach((i,o)=>{if(i.type===CSSRule.IMPORT_RULE){let a=o+1;const l=i.href,d=wE(l).then(h=>IE(h,e)).then(h=>EE(h).forEach(f=>{try{s.insertRule(f,f.startsWith("@import")?a+=1:s.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(h=>{console.error("Error loading remote css",h.toString())});r.push(d)}})}catch(i){const o=t.find(a=>a.href==null)||document.styleSheets[0];s.href!=null&&r.push(wE(s.href).then(a=>IE(a,e)).then(a=>EE(a).forEach(l=>{o.insertRule(l,s.cssRules.length)})).catch(a=>{console.error("Error loading remote stylesheet",a)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(t.forEach(s=>{if("cssRules"in s)try{Zr(s.cssRules||[]).forEach(i=>{n.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${s.href}`,i)}}),n))}function kz(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>PR(e.style.getPropertyValue("src")))}async function jz(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");const n=Zr(t.ownerDocument.styleSheets),r=await Rz(n,e);return kz(r)}async function Dz(t,e){const n=await jz(t,e);return(await Promise.all(n.map(s=>{const i=s.parentStyleSheet?s.parentStyleSheet.href:null;return CR(s.cssText,i,e)}))).join(`
`)}async function Nz(t,e){const n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await Dz(t,e);if(n){const r=document.createElement("style"),s=document.createTextNode(n);r.appendChild(s),t.firstChild?t.insertBefore(r,t.firstChild):t.appendChild(r)}}async function $z(t,e={}){const{width:n,height:r}=SR(t,e),s=await jp(t,e,!0);return await Nz(s,e),await RR(s,e),Cz(s,e),await Z3(s,n,r)}async function Vz(t,e={}){const{width:n,height:r}=SR(t,e),s=await $z(t,e),i=await jf(s),o=document.createElement("canvas"),a=o.getContext("2d"),l=e.pixelRatio||Q3(),d=e.canvasWidth||n,h=e.canvasHeight||r;return o.width=d*l,o.height=h*l,e.skipAutoScale||Y3(o),o.style.width=`${d}`,o.style.height=`${h}`,e.backgroundColor&&(a.fillStyle=e.backgroundColor,a.fillRect(0,0,o.width,o.height)),a.drawImage(i,0,0,o.width,o.height),o}async function Mz(t,e={}){const n=await Vz(t,e);return await J3(n)}let ql=null;const Oz=t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)}),Lz=()=>ql||(ql=(async()=>{const t=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!t)return;const r=((await(await fetch(t.href)).text()).match(/@font-face\s*{[^}]*}/g)??[]).filter(i=>/U\+0000-00FF|U\+0400-045F|U\+0301/.test(i));return(await Promise.all(r.map(async i=>{var l;const o=(l=i.match(/url\((https:[^)]+)\)/))==null?void 0:l[1];if(!o)return i;const a=await Oz(await(await fetch(o)).blob());return i.replace(o,a)}))).join(`
`)})().catch(t=>{console.warn("Could not embed web fonts",t),ql=null}),ql),Fz=async(t,e,n)=>{var l;const r=await Lz(),s=await Mz(t,{pixelRatio:1,backgroundColor:"#0e100f",...r?{fontEmbedCSS:r}:{skipFonts:!0}});if(!s)throw new Error("Не вдалося створити зображення");const i=new File([s],e,{type:"image/png"});if((l=navigator.canShare)!=null&&l.call(navigator,{files:[i]}))try{return await navigator.share({files:[i],title:n}),"shared"}catch(d){if((d==null?void 0:d.name)==="AbortError")return"cancelled"}const o=URL.createObjectURL(s),a=document.createElement("a");return a.href=o,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"},w_=Fn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,zz=D.div`
  margin-top: ${({theme:t})=>t.spacing.md};
  padding-top: ${({theme:t})=>t.spacing.md};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  
  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }

  @media (max-width: 480px) {
    font-size: 13px;
  }
`,Uz=D.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,Bz=D(xe)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${w_} 0.3s ease;
`,Gz=D.div`
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 10px;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px solid ${({theme:t})=>t.colors.border};
  flex-wrap: wrap;

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
`,Wz=D.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,TE=D.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,Hz=Fn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,qz=D.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${Hz} 1.2s ease-in-out infinite;
`,Kz=D(In)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px solid rgba(255, 138, 122, 0.45);
  background: rgba(255, 138, 122, 0.1);
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  font-size: 15px;

  strong {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 18px;
  }
`,Qz=D.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,Yz=D.div`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 12px;

  .tag {
    font-size: 14px;
    padding: 6px 12px;
    border: 1px dashed ${({theme:t})=>t.colors.border};
    border-radius: 8px;
  }
`,Jz=D.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,Xz=D.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 14px 18px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px solid rgba(255, 201, 51, 0.4);
  background: rgba(255, 201, 51, 0.08);
  font-size: 14px;

  > div {
    flex: 1;
    min-width: 240px;
  }
  span {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,Zz=D.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,e9=D.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,SE=D.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,t9=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,n9=D.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,AE=D.input`
  width: 100%;
  padding: 16px;
  border: 2px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 24px;
  font-weight: 700;
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: ${({theme:t})=>t.typography.heading};
  -webkit-appearance: none;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.primary};
  }
`,bE=D.div`
  color: ${({theme:t})=>t.colors.error};
  font-size: 12px;
  margin-top: 6px;
  display: flex;
  align-items: center;
  gap: 4px;
  
  &::before {
    content: '⚠️';
    font-size: 12px;
  }
`,r9=D.div`
  margin-top: 8px;
  padding-top: 24px;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  @media (max-width: 600px) {
    > button {
      flex: 1 1 calc(50% - 4px);
    }
  }
`,s9=D.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,i9=D.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  padding: ${({theme:t})=>t.spacing.md};
  animation: ${w_} 0.2s ease;
`,o9=D(xe)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${w_} 0.3s ease;
`,a9=D.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,l9=D(xe)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,c9=()=>{const{id:t}=Jf(),e=Ii(),{isAdmin:n}=gs(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:l,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:w}=tn(),[x,A]=V.useState(!1),[T,I]=V.useState(!1),[v,_]=V.useState(null),[j,$]=V.useState(""),[N,E]=V.useState(""),[y,S]=V.useState("0"),[C,k]=V.useState("0"),[R,P]=V.useState([]),[Z,me]=V.useState(null),ge=V.useRef(null),Ue=V.useRef(null),[H,ee]=V.useState(!1),[ie,ye]=V.useState(""),[ce,He]=V.useState(""),[Ae,Be]=V.useState(""),M=r(t||"");if(V.useEffect(()=>{s.length>=2&&!j&&!N&&($(s[0].id),E(s[1].id))},[s,j,N]),V.useEffect(()=>{var U;x&&((U=Ue.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[x,v]),V.useEffect(()=>{if(j&&j===N){const U=s.find(ne=>ne.id!==j);U&&E(U.id)}},[j,N,s]),V.useEffect(()=>{if(ie&&M){const U=M.playerTeamAssignments.find(ne=>ne.playerId===ie);U&&(He(U.teamId),Ae===U.teamId&&Be(""))}},[ie,M,Ae]),!M)return c.jsx(on,{children:c.jsxs(xe,{$variant:"glow",children:[c.jsx(Zt,{children:c.jsx("p",{children:"Ігровий день не знайдено"})}),c.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:c.jsx(ae,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const ue=d(M.id),_e=U=>{var ne;return((ne=s.find(oe=>oe.id===U))==null?void 0:ne.name)||"?"},ft=U=>{var ne;return((ne=s.find(oe=>oe.id===U))==null?void 0:ne.color)||"#8a8a7c"},K=U=>{var ne;return((ne=i.find(oe=>oe.id===U))==null?void 0:ne.name)||"?"},z=U=>{const ne=Z??Number.MAX_SAFE_INTEGER;return M.playerTeamAssignments.filter(oe=>d_(M,oe.playerId,ne)===U).map(oe=>i.find(je=>je.id===oe.playerId)).filter(oe=>!!oe)},G=()=>s.filter(U=>U.id!==j),he=()=>s.filter(U=>U.id!==ce),Ge=U=>{const ne=parseInt(U,10);return isNaN(ne)?0:Math.max(0,ne)},jt=U=>R.filter(ne=>ne.teamId===U).length,Wt=Ge(y),Ne=Ge(C),Le=jt(j),Re=jt(N),vt=Le>Wt,Ci=Re>Ne,Lu=vt||Ci,_l=U=>{const ne=z(U);if(ne.length===0){alert("У цій команді немає гравців");return}P([...R,{playerId:ne[0].id,teamId:U,assistPlayerId:""}])},Np=U=>{P(R.filter((ne,oe)=>oe!==U))},vs=(U,ne,oe)=>{P(R.map((je,En)=>{if(En!==U)return je;const Un={...je,[ne]:oe};return Un.assistPlayerId===Un.playerId&&(Un.assistPlayerId=""),Un}))},wl=()=>{S("0"),k("0"),P([]),A(!1),_(null),me(null),s.length>=2&&($(s[0].id),E(s[1].id))},Fu=async()=>{if(j===N){alert("Виберіть різні команди");return}if(Lu){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=R.map(ne=>({id:Vs(),playerId:ne.playerId,teamId:ne.teamId,...ne.assistPlayerId?{assistPlayerId:ne.assistPlayerId}:{},...ne.minute?{minute:ne.minute}:{}}));v?await a(M.id,v,{team1Id:j,team2Id:N,score1:Wt,score2:Ne,goals:U}):o(M.id,{team1Id:j,team2Id:N,score1:Wt,score2:Ne,goals:U,timestamp:Date.now()}).catch(()=>{}),wl()},Il=U=>{_(U.id),$(U.team1Id),E(U.team2Id),S(U.score1.toString()),k(U.score2.toString()),me(U.timestamp),P(U.goals.map(ne=>({playerId:ne.playerId,teamId:ne.teamId,assistPlayerId:ne.assistPlayerId||"",minute:ne.minute}))),A(!0)},$p=()=>{wl()},Vp=async()=>{if(!ie||!ce||!Ae){alert("Заповніть всі поля");return}if(ce===Ae){alert("Виберіть різні команди");return}await h(M.id,ie,ce,Ae),I(!1),ye(""),He(""),Be("")},zu=U=>{const ne=new Map;return U.forEach(oe=>{const je=`${oe.playerId}|${oe.assistPlayerId||""}`,En=ne.get(je)??{playerId:oe.playerId,assistPlayerId:oe.assistPlayerId,count:0,minutes:[]};En.count++,oe.minute&&En.minutes.push(oe.minute),ne.set(je,En)}),Array.from(ne.values())},Ro=p_(M),Ri=new Map(Ro.map(U=>[U.playerId,U])),xs=k5(M),yr=M.mvpPlayerId?Ri.get(M.mvpPlayerId):void 0,vr=U=>f(M.id,{mvpPlayerId:U}),Zn=IR(M),_s=w.filter(U=>U.gameDayId===M.id),Uu=async()=>{if(ge.current){ee(!0);try{await Fz(ge.current,`futsal-${M.date}.png`,M.name)}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{ee(!1)}}};return c.jsxs(on,{children:[c.jsxs(Qz,{children:[c.jsx(gR,{style:{margin:0},children:"Ігровий день"}),c.jsx(Pi,{style:{margin:0},children:fu(M.date)}),c.jsxs(Yz,{children:[y_(M.date),M.name&&M.name!==fu(M.date)&&c.jsx("span",{className:"tag",children:M.name})]})]}),M.liveMatch&&c.jsxs(Kz,{to:`/game-day/${M.id}/live`,children:[c.jsxs("span",{children:[c.jsx(qz,{})," Наживо: ",_e(M.liveMatch.team1Id)," ",c.jsxs("strong",{children:[M.liveMatch.score1,":",M.liveMatch.score2]})," ",_e(M.liveMatch.team2Id)]}),c.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),c.jsx(l9,{children:ue.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Немає даних"}),c.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):c.jsx(_R,{stats:ue})}),c.jsxs(xe,{children:[c.jsx(Fe,{children:"Матчі"}),M.matches.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Ще немає матчів"}),c.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):c.jsx(i3,{children:M.matches.map((U,ne)=>c.jsxs(n3,{match:U,team1:s.find(oe=>oe.id===U.team1Id),team2:s.find(oe=>oe.id===U.team2Id),caption:`Матч ${ne+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&c.jsx(zz,{children:zu(U.goals).map((oe,je,En)=>c.jsxs(Uz,{children:[K(oe.playerId),oe.count>1&&` ×${oe.count}`,oe.assistPlayerId&&c.jsxs(TE,{children:[" (пас: ",K(oe.assistPlayerId),")"]}),oe.minutes.length>0&&c.jsxs(TE,{children:[" ",oe.minutes.map(Un=>`${Un}'`).join(", ")]}),je<En.length-1&&", "]},je))}),n&&c.jsxs(Jz,{children:[c.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Il(U),disabled:v===U.id,children:"Редагувати"}),c.jsx(ae,{$variant:"danger",$size:"sm",onClick:async()=>{window.confirm("Видалити цей матч?")&&await l(M.id,U.id)},children:"Видалити"})]})]},U.id))}),n&&x&&c.jsxs(Bz,{ref:Ue,children:[c.jsx(Fe,{style:{fontSize:"16px",marginBottom:"20px"},children:v?"✏️ Редагування матчу":"🆕 Новий матч"}),c.jsxs(hu,{style:{marginBottom:"20px"},children:[c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsx(It,{children:"Команда 1"}),c.jsx(un,{value:j,onChange:U=>$(U.target.value),children:s.map(U=>c.jsx("option",{value:U.id,children:U.name},U.id))})]}),c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsx(It,{children:"Команда 2"}),c.jsx(un,{value:N,onChange:U=>E(U.target.value),children:G().map(U=>c.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),c.jsxs(hu,{style:{marginBottom:"20px"},children:[c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsxs(It,{children:["Рахунок ",_e(j)]}),c.jsx(AE,{type:"text",inputMode:"numeric",value:y,onChange:U=>{const ne=U.target.value;(ne===""||/^\d+$/.test(ne))&&S(ne)},onBlur:()=>{y===""&&S("0")}}),vt&&c.jsxs(bE,{children:["Голів (",Le,") більше ніж рахунок (",Wt,")"]})]}),c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsxs(It,{children:["Рахунок ",_e(N)]}),c.jsx(AE,{type:"text",inputMode:"numeric",value:C,onChange:U=>{const ne=U.target.value;(ne===""||/^\d+$/.test(ne))&&k(ne)},onBlur:()=>{C===""&&k("0")}}),Ci&&c.jsxs(bE,{children:["Голів (",Re,") більше ніж рахунок (",Ne,")"]})]})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Голи та асисти (необов'язково)"}),c.jsxs(gn,{children:[c.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>_l(j),children:["⚽ + ",_e(j)]}),c.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>_l(N),children:["⚽ + ",_e(N)]})]})]}),R.map((U,ne)=>{const oe=z(U.teamId);return c.jsxs(Gz,{children:[c.jsx(yR,{$color:ft(U.teamId),children:_e(U.teamId)}),c.jsx(un,{"aria-label":"Автор голу",value:U.playerId,onChange:je=>vs(ne,"playerId",je.target.value),style:{flex:1,minWidth:"140px"},children:oe.map(je=>c.jsxs("option",{value:je.id,children:["⚽ ",je.name]},je.id))}),c.jsx(Wz,{children:"пас"}),c.jsxs(un,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:je=>vs(ne,"assistPlayerId",je.target.value),style:{flex:1,minWidth:"140px"},children:[c.jsx("option",{value:"",children:"— без асиста —"}),oe.filter(je=>je.id!==U.playerId).map(je=>c.jsxs("option",{value:je.id,children:["🅰️ ",je.name]},je.id))]}),c.jsx(a9,{children:c.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>Np(ne),children:"✕"})})]},ne)}),c.jsxs(gn,{style:{marginTop:"20px"},children:[c.jsx(ae,{onClick:Fu,disabled:Lu,children:v?"✓ Зберегти":"+ Додати"}),c.jsx(ae,{$variant:"ghost",onClick:$p,children:"Скасувати"})]})]}),n&&!x&&c.jsxs(s9,{children:[c.jsx(ae,{onClick:()=>e(`/game-day/${M.id}/live`),children:M.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),c.jsx(ae,{$variant:"secondary",onClick:()=>A(!0),children:"Внести зіграний матч"})]})]}),M.matches.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"MVP дня"}),c.jsxs(Zz,{children:[c.jsx("div",{style:{flex:1,minWidth:"200px"},children:M.mvpPlayerId?c.jsxs(c.Fragment,{children:[c.jsx(e9,{children:K(M.mvpPlayerId)}),yr&&c.jsxs(SE,{children:["⚽ ",yr.goals," · 🅰️ ",yr.assists," · ",yr.wins,"В ",yr.draws,"Н ",yr.losses,"П"]})]}):c.jsxs(SE,{children:["Ще не обрано",xs&&c.jsxs(c.Fragment,{children:[" · за статистикою кандидат: ",c.jsx("strong",{children:K(xs)})]})]})}),n&&c.jsxs(gn,{children:[c.jsxs(un,{"aria-label":"MVP дня",value:M.mvpPlayerId||"",onChange:U=>vr(U.target.value),style:{minWidth:"200px"},children:[c.jsx("option",{value:"",children:"— не обрано —"}),Ro.map(U=>c.jsxs("option",{value:U.playerId,children:[K(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!M.mvpPlayerId&&xs&&c.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>vr(xs),children:"Обрати кандидата"})]})]})]}),_s.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"Досягнення дня"}),c.jsx(t9,{children:_s.map((U,ne)=>{const oe=Pf[U.achievementId];return c.jsxs(n9,{title:oe.description,children:[oe.icon," ",oe.title," — ",K(U.playerId)]},ne)})})]}),Zn.matches>0&&!ER(Zn)&&c.jsxs(Xz,{role:"status",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"⚠️ Неповний склад."})," ",Zn.incompleteMatches>0&&c.jsxs(c.Fragment,{children:["У ",Zn.incompleteMatches," з ",Zn.matches," матчів не записано жодного гравця"," ",Zn.missingTeamIds.map(U=>`«${_e(U)}»`).join(", "),"."," "]}),Zn.thinTeams.length>0&&c.jsxs(c.Fragment,{children:["Мало гравців у"," ",Zn.thinTeams.map(U=>`«${_e(U.teamId)}» (${U.players})`).join(", "),"."," "]}),c.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&c.jsx(ae,{$size:"sm",onClick:()=>e(`/game-day/${M.id}/edit`),children:"✏️ Доповнити склад"})]}),c.jsxs(r9,{children:[M.matches.length>0&&c.jsx(ae,{$variant:"secondary",onClick:Uu,disabled:H,children:H?"Готуємо картинку…":"Поділитися"}),n&&c.jsxs(c.Fragment,{children:[c.jsx(ae,{$variant:"secondary",onClick:()=>I(!0),children:"Трансфер"}),c.jsx(ae,{$variant:"secondary",onClick:()=>e(`/game-day/${M.id}/edit`),children:"Склад і назва"}),c.jsx(ae,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${M.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(M.id),e("/"))},children:"Видалити день"})]})]}),M.matches.length>0&&c.jsx("div",{style:{position:"fixed",left:-2e4,top:0,pointerEvents:"none"},"aria-hidden":"true",children:c.jsx(TR,{ref:ge,gameDay:M,standings:ue,dayStats:Ro,achievements:_s,players:i,teams:s})}),n&&T&&c.jsx(i9,{onClick:()=>I(!1),children:c.jsxs(o9,{onClick:U=>U.stopPropagation(),children:[c.jsx(Fe,{children:"Трансфер гравця"}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Гравець"}),c.jsxs(un,{value:ie,onChange:U=>ye(U.target.value),children:[c.jsx("option",{value:"",children:"Виберіть гравця"}),M.playerTeamAssignments.map(U=>{const ne=i.find(je=>je.id===U.playerId),oe=s.find(je=>je.id===U.teamId);return c.jsxs("option",{value:U.playerId,children:[ne==null?void 0:ne.name," (",oe==null?void 0:oe.name,")"]},U.playerId)})]})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"З команди"}),c.jsx(un,{value:ce,disabled:!0,style:{opacity:.7},children:c.jsx("option",{value:"",children:ce?_e(ce):"Автоматично"})})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"До команди"}),c.jsxs(un,{value:Ae,onChange:U=>Be(U.target.value),disabled:!ce,children:[c.jsx("option",{value:"",children:"Виберіть команду"}),he().map(U=>c.jsx("option",{value:U.id,children:U.name},U.id))]})]}),c.jsxs(gn,{children:[c.jsx(ae,{onClick:Vp,disabled:!Ae,children:"✓ Трансфер"}),c.jsx(ae,{$variant:"ghost",onClick:()=>I(!1),children:"Скасувати"})]})]})})]})},u9=D(In)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,qr=({playerId:t,children:e})=>c.jsx(u9,{to:`/players/${t}`,children:e}),Df=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?c.jsx(c.Fragment,{children:n}):c.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[c.jsx("span",{children:n.slice(0,r)}),c.jsx("span",{children:n.slice(r+1)})]})},d9=Fn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,h9=D(xe)`
  animation: ${d9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,f9=D.div`
  width: 36px;
  height: 36px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
`,p9=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,m9=D.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,g9=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  background: ${({theme:t})=>t.colors.primaryLight};
  color: ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 600;
`,y9=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,v9=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=tn(),{isAdmin:s}=gs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState(null),[f,m]=V.useState(""),w=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),l(""),o(!1)},x=(v,_)=>{h(v),m(_)},A=async v=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(v,{name:f.trim()}),h(null),m("")},T=async v=>{window.confirm("Видалити цього гравця?")&&await r(v)},I=v=>v.split(" ").map(_=>_[0]).join("").slice(0,2);return c.jsxs(on,{children:[c.jsxs(Co,{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsx(Pi,{style:{margin:0},children:"Гравці"}),c.jsx(g9,{children:t.length})]}),s&&c.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&c.jsxs(h9,{children:[c.jsx(Fe,{children:"Новий гравець"}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Імʼя гравця"}),c.jsx(Xr,{type:"text",value:a,onChange:v=>l(v.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:v=>v.key==="Enter"&&w(),autoFocus:!0})]}),c.jsxs(gn,{children:[c.jsx(ae,{onClick:w,children:"Додати"}),c.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),c.jsx(xe,{children:t.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Ще немає гравців"}),c.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):c.jsx(bo,{children:c.jsxs(Mu,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{style:{width:"50px"},children:"#"}),c.jsx(ve,{children:"Гравець"}),s&&c.jsx(ve,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map((v,_)=>c.jsxs(Po,{children:[c.jsx(fe,{children:c.jsx(y9,{children:_+1})}),c.jsx(fe,{children:d===v.id?c.jsx(Xr,{type:"text",value:f,onChange:j=>m(j.target.value),onKeyPress:j=>j.key==="Enter"&&A(v.id),autoFocus:!0,style:{maxWidth:"300px"}}):c.jsxs(p9,{children:[c.jsx(f9,{children:I(v.name)}),c.jsx(m9,{children:c.jsx(qr,{playerId:v.id,children:c.jsx(Df,{name:v.name})})})]})}),s&&c.jsx(fe,{style:{textAlign:"right"},children:c.jsx(gn,{style:{justifyContent:"flex-end"},children:d===v.id?c.jsxs(c.Fragment,{children:[c.jsx(ae,{$size:"sm",onClick:()=>A(v.id),children:"✓ Зберегти"}),c.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):c.jsxs(c.Fragment,{children:[c.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>x(v.id,v.name),children:"✎"}),c.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>T(v.id),children:"✕"})]})})})]},v.id))})]})})})]})},x9=Fn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,_9=D(xe)`
  animation: ${x9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,w9=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,PE=D.input`
  width: 60px;
  height: 48px;
  padding: 4px;
  border: 2px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  cursor: pointer;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
  }
  
  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.primary};
  }

  &::-webkit-color-swatch-wrapper {
    padding: 4px;
  }
  
  &::-webkit-color-swatch {
    border: none;
    border-radius: 4px;
  }
`,I9=D.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,E9=D.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,T9=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 24px;
  height: 24px;
  padding: 0 8px;
  background: ${({theme:t})=>t.colors.primaryLight};
  color: ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 600;
`,S9=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,A9=D.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,b9=D.button`
  width: 32px;
  height: 32px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({$color:t})=>t};
  border: 3px solid ${({$isSelected:t})=>t?"#fffce1":"transparent"};
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  box-shadow: ${({$isSelected:t})=>t?"0 0 0 2px #fffce1":"none"};
  
  &:hover {
    transform: scale(1.1);
  }
`,P9=L5.map(t=>t.hex),C9=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=tn(),{isAdmin:s}=gs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState(_t.blue),[f,m]=V.useState(null),[w,x]=V.useState(""),[A,T]=V.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),l(""),h(_t.blue),o(!1)},v=($,N,E)=>{m($),x(N),T(E)},_=async $=>{if(!w.trim()){alert("Введіть назву команди");return}await n($,{name:w.trim(),color:A}),m(null),x(""),T("")},j=async $=>{window.confirm("Видалити цю команду?")&&await r($)};return c.jsxs(on,{children:[c.jsxs(Co,{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsx(Pi,{style:{margin:0},children:"Команди"}),c.jsx(T9,{children:t.length})]}),s&&c.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&c.jsxs(_9,{children:[c.jsx(Fe,{children:"Нова команда"}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Назва команди"}),c.jsx(Xr,{type:"text",value:a,onChange:$=>l($.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Колір команди"}),c.jsxs(w9,{children:[c.jsx(PE,{type:"color",value:d,onChange:$=>h($.target.value)}),c.jsx(I9,{$color:d,children:a||"Нова команда"})]}),c.jsx(A9,{children:P9.map($=>c.jsx(b9,{$color:$,$isSelected:d===$,onClick:()=>h($),type:"button"},$))})]}),c.jsxs(gn,{children:[c.jsx(ae,{onClick:I,children:"Створити команду"}),c.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),c.jsx(xe,{children:t.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Ще немає команд"}),c.jsx("p",{children:"Створіть команди для проведення матчів"})]}):c.jsx(bo,{children:c.jsxs(Mu,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{style:{width:"50px"},children:"#"}),c.jsx(ve,{children:"Команда"}),s&&c.jsx(ve,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map(($,N)=>c.jsxs(Po,{children:[c.jsx(fe,{children:c.jsx(S9,{children:N+1})}),c.jsx(fe,{children:f===$.id?c.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[c.jsx(Xr,{type:"text",value:w,onChange:E=>x(E.target.value),style:{maxWidth:"200px"}}),c.jsx(PE,{type:"color",value:A,onChange:E=>T(E.target.value),style:{width:"48px",height:"40px"}})]}):c.jsx(E9,{$color:$.color,children:$.name})}),s&&c.jsx(fe,{style:{textAlign:"right"},children:c.jsx(gn,{style:{justifyContent:"flex-end"},children:f===$.id?c.jsxs(c.Fragment,{children:[c.jsx(ae,{$size:"sm",onClick:()=>_($.id),children:"✓ Зберегти"}),c.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):c.jsxs(c.Fragment,{children:[c.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>v($.id,$.name,$.color),children:"✎"}),c.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>j($.id),children:"✕"})]})})})]},$.id))})]})})})]})},R9=D.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};

  select {
    padding: 8px 12px;
    border-radius: ${({theme:t})=>t.borderRadius.md};
    border: 1px solid ${({theme:t})=>t.colors.border};
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.primary};
    font-weight: 600;
    font-size: 14px;
  }
`,CE=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),I_=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=tn();if(t.length===0)return null;const r=t.find(s=>s.id===e);return c.jsxs(R9,{title:r?`${CE(r.startDate)} — ${CE(r.endDate)}`:"Уся історія",children:["📅 Сезон",c.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[c.jsx("option",{value:"",children:"Весь час"}),t.map(s=>c.jsx("option",{value:s.id,children:s.name},s.id))]})]})},k9=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,j9=D.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: 14px;

  .head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .icon {
    font-size: 20px;
  }
  .names {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 18px;
    font-weight: 700;
    margin: 6px 0 2px;
  }
  .value {
    font-size: 13px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,D9=({awards:t,title:e,playerName:n})=>t.length===0?null:c.jsxs(xe,{children:[c.jsx(Fe,{children:e}),c.jsx(k9,{children:t.map(r=>c.jsxs(j9,{children:[c.jsxs("div",{className:"head",children:[c.jsx("span",{className:"icon",children:r.icon}),r.title]}),c.jsx("div",{className:"names",children:r.winners.map((s,i)=>c.jsxs(rn.Fragment,{children:[i>0&&", ",s.map((o,a)=>c.jsxs(rn.Fragment,{children:[a>0&&" + ",c.jsx(qr,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),c.jsx("div",{className:"value",children:r.value})]},r.id))})]}),qy=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,Go=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},RE=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},N9=(t,e,n,r)=>{const s=e.filter(_=>_.totalMatches>0);if(s.length===0)return[];const i=[],o=_=>_.map(j=>[j.playerId]),a=Go(s,_=>_.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${RE(a[0].totalGoals,"гол","голи","голів")}`});const l=Go(s,_=>_.totalAssists);l.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(l),value:`${l[0].totalAssists} ${RE(l[0].totalAssists,"асист","асисти","асистів")}`});const d=Go(s,_=>_.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(_=>_.totalMatches)),f=s.filter(_=>_.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=Go(f,_=>_.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const w=Go(s,_=>_.gameDaysPlayed);w.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(w),value:`${w[0].gameDaysPlayed} з ${t.filter(_=>_.matches.length>0).length} днів`});const x=Go(s,_=>_.cleanSheets);x.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(x),value:`${x[0].cleanSheets} сухих матчів`});const[A]=uR(n,5);A&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[A.a,A.b]],value:`${Math.round(lr(A.record)*100)}% перемог разом (${A.record.matches} матчів)`});const T=new Set(t.map(_=>_.id));let I=0,v=[];return Object.entries(r.history).forEach(([_,j])=>{const $=j.findIndex(S=>T.has(S.gameDayId));if($<0)return;let N=$;j.forEach((S,C)=>T.has(S.gameDayId)&&(N=C));const E=$>0?j[$-1].rating:Hn,y=j[N].rating-E;y>I?(I=y,v=[_]):y===I&&y>0&&v.push(_)}),v.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:v.map(_=>[_]),value:`+${I} рейтингу`}),i},E_=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=tn(),i=n.find(h=>h.id===r)??null,o=V.useMemo(()=>qy(t,i),[t,i]),a=V.useMemo(()=>rR(e,o),[e,o]),l=V.useMemo(()=>i?oR(o):s,[i,o,s]),d=V.useMemo(()=>aR(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:l,careerElo:s,chemistry:d}},$9=Fn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,V9=D.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Bn=D.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,M9=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 700;
  font-size: 13px;
  
  background: ${({$rank:t,theme:e})=>t===1?e.colors.primary:"transparent"};
  color: ${({$rank:t,theme:e})=>t===1?e.colors.onPrimary:t<=3?e.colors.text.primary:e.colors.text.secondary};
`,O9=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,L9=D.div`
  width: 40px;
  height: 40px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
  
  ${({$rank:t})=>t===1&&fn`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${$9} 2s ease-in-out infinite;
  `}
`,F9=D(Mu)`
  min-width: 0;

  @media (max-width: 600px) {
    font-size: 14px;

    th,
    td {
      padding: 10px 3px;
    }
    th {
      font-size: 12px;
    }
    .avatar,
    .wide {
      display: none;
    }
    .name {
      font-size: 15px;
      line-height: 1.2;
    }
    .rank {
      width: 28px;
    }
    /* coefficient pills become plain numbers */
    td > span[class] {
      padding-left: 0;
      padding-right: 0;
      background: transparent;
    }
  }
`,z9=D.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,U9=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Wo=D.div`
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  text-align: center;
  
  ${({$variant:t})=>t==="primary"&&`
  `}
  
  .stat-icon {
    font-size: 24px;
    margin-bottom: ${({theme:t})=>t.spacing.xs};
  }
  
  .stat-value {
    font-size: 28px;
    font-weight: 800;
    font-family: ${({theme:t})=>t.typography.heading};
    font-style: italic;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.text.primary};
    line-height: 1;
  }
  
  .stat-label {
    font-size: 11px;
    color: ${({theme:t})=>t.colors.text.secondary};
    margin-top: ${({theme:t})=>t.spacing.xs};
  }
`,kE=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,B9=D.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,jd=D.button`
  min-height: 44px;
  padding: 10px 8px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  font-family: ${({theme:t})=>t.typography.heading};
  
  white-space: nowrap;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }

  .short {
    display: none;
  }

  @media (max-width: 600px) {
    padding: 10px 2px;
    font-size: 14px;

    .full {
      display: none;
    }
    .short {
      display: inline;
    }
  }
`,G9=D.div`
  width: 100%;
  height: 6px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: 3px;
  overflow: hidden;
  margin-top: 4px;
  
  &::after {
    content: '';
    display: block;
    height: 100%;
    width: ${({$value:t})=>Math.min(t,100)}%;
    background: ${({$color:t})=>t};
    border-radius: 3px;
    transition: width 0.5s ease;
  }
`,W9=D.div`
  display: inline-flex;
  justify-content: center;
  gap: 4px;
  font-size: 14px;
  font-weight: 600;
  font-variant-numeric: tabular-nums;

  > span + span::before {
    content: '–';
    margin-right: 4px;
    color: ${({theme:t})=>t.colors.border};
  }
`,Jm=D.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,Dd=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  background: ${({$value:t})=>t>=1?"rgba(255, 252, 225, 0.16)":t>=.5?"rgba(255, 252, 225, 0.08)":"transparent"};
  color: ${({$value:t})=>t>=1?"#fffce1":t>=.5?"#c9c7b4":"#8a8a7c"};
`,H9=()=>{const{teams:t,players:e}=tn(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=E_(),l=V.useMemo(()=>N9(r,s,a,o),[r,s,a,o]),d=y=>{var S;return((S=e.find(C=>C.id===y))==null?void 0:S.name)??"?"},[h,f]=V.useState("rating"),m=y=>i.ratings[y],w=y=>{var S;return((S=t.find(C=>C.id===y))==null?void 0:S.name)||"?"},x=y=>{var S;return((S=t.find(C=>C.id===y))==null?void 0:S.color)||"#8a8a7c"},A=s.filter(y=>y.totalMatches>0||y.totalGoals>0),T=h==="rating"?[...A].sort((y,S)=>{var C,k;return(((C=m(S.playerId))==null?void 0:C.rating)??0)-(((k=m(y.playerId))==null?void 0:k.rating)??0)}):A,I=y=>y.split(" ").map(S=>S[0]).join("").slice(0,2),v=A.reduce((y,S)=>y+S.totalGoals,0),_=A.reduce((y,S)=>y+S.totalAssists,0),j=A.reduce((y,S)=>y+S.totalMatches,0),$=A.length,N=A.length>0?Math.round(A.reduce((y,S)=>y+S.winRate,0)/A.length):0,E=A.reduce((y,S)=>y+S.cleanSheets,0);return c.jsxs(on,{children:[c.jsxs(Co,{children:[c.jsx(Pi,{style:{margin:0},children:"Статистика гравців"}),c.jsx(I_,{})]}),c.jsx(D9,{awards:l,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),A.length>0&&c.jsxs(U9,{children:[c.jsxs(Wo,{$variant:"primary",children:[c.jsx("div",{className:"stat-value",children:v}),c.jsx("div",{className:"stat-label",children:"Голів"})]}),c.jsxs(Wo,{children:[c.jsx("div",{className:"stat-value",children:_}),c.jsx("div",{className:"stat-label",children:"Асистів"})]}),c.jsxs(Wo,{children:[c.jsx("div",{className:"stat-value",children:j}),c.jsx("div",{className:"stat-label",children:"Ігор"})]}),c.jsxs(Wo,{children:[c.jsx("div",{className:"stat-value",children:$}),c.jsx("div",{className:"stat-label",children:"Гравців"})]}),c.jsxs(Wo,{children:[c.jsxs("div",{className:"stat-value",children:[N,"%"]}),c.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),c.jsxs(Wo,{children:[c.jsx("div",{className:"stat-value",children:E}),c.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),c.jsxs(xe,{children:[c.jsxs(B9,{children:[c.jsx(jd,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),c.jsx(jd,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),c.jsxs(jd,{$active:h==="results",onClick:()=>f("results"),children:[c.jsx("span",{className:"full",children:"Результати"}),c.jsx("span",{className:"short",children:"В-Н-П"})]}),c.jsxs(jd,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[c.jsx("span",{className:"full",children:"Коефіцієнти"}),c.jsx("span",{className:"short",children:"Середні"})]})]}),A.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Ще немає статистики"}),c.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):c.jsx(bo,{children:c.jsxs(F9,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{className:"rank",style:{width:"50px"},children:"#"}),c.jsx(ve,{children:"Гравець"}),h==="rating"&&c.jsxs(c.Fragment,{children:[c.jsx(ve,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),c.jsx(ve,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),c.jsx(ve,{style:{textAlign:"center"},children:"Пік"}),c.jsx(ve,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&c.jsxs(c.Fragment,{children:[c.jsx(ve,{style:{textAlign:"center"},children:"Голи"}),c.jsx(ve,{style:{textAlign:"center"},children:"Пас"}),c.jsx(ve,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),c.jsx(ve,{style:{textAlign:"center"},children:"Ігор"}),c.jsx(ve,{style:{textAlign:"center"},children:"Г/гра"}),c.jsx(ve,{className:"wide",children:"По командах"})]}),h==="results"&&c.jsxs(c.Fragment,{children:[c.jsx(ve,{style:{textAlign:"center"},children:"В/Н/П"}),c.jsx(ve,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),c.jsx(ve,{style:{textAlign:"center"},children:"Очки"}),c.jsx(ve,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&c.jsxs(c.Fragment,{children:[c.jsx(ve,{style:{textAlign:"center"},children:"Г/гра"}),c.jsx(ve,{style:{textAlign:"center"},children:"Г/день"}),c.jsx(ve,{style:{textAlign:"center"},children:"Оч/гра"}),c.jsx(ve,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),c.jsx("tbody",{children:T.map((y,S)=>c.jsxs(Po,{children:[c.jsx(fe,{className:"rank",children:c.jsx(M9,{$rank:S+1,children:S+1})}),c.jsx(fe,{children:c.jsxs(O9,{children:[c.jsx(L9,{className:"avatar",$rank:S+1,children:I(y.playerName)}),c.jsxs("div",{children:[c.jsx(z9,{className:"name",children:c.jsx(qr,{playerId:y.playerId,children:c.jsx(Df,{name:y.playerName})})}),c.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[y.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const C=m(y.playerId);return C?c.jsxs(c.Fragment,{children:[c.jsxs(fe,{style:{textAlign:"center"},children:[c.jsx(Bn,{$variant:"goals",children:C.rating}),C.provisional&&c.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$size:"sm",$variant:C.lastChange>0?"wins":C.lastChange<0?"losses":"default",children:C.lastChange>0?`▲ ${C.lastChange}`:C.lastChange<0?`▼ ${-C.lastChange}`:"—"})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$size:"sm",children:C.peak})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"matches",$size:"sm",children:y.totalMatches})})]}):c.jsxs(c.Fragment,{children:[c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(kE,{children:"—"})}),c.jsx(fe,{}),c.jsx(fe,{}),c.jsx(fe,{style:{textAlign:"center"},children:y.totalMatches})]})})(),h==="goals"&&c.jsxs(c.Fragment,{children:[c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"goals",children:y.totalGoals})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{children:y.totalAssists})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"wins",children:y.goalContributions})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"matches",children:y.totalMatches})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Dd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),c.jsx(fe,{className:"wide",children:c.jsx(V9,{children:Object.entries(y.goalsByTeam).length>0?Object.entries(y.goalsByTeam).map(([C,k])=>c.jsxs(yR,{$color:x(C),children:[w(C),": ",k]},C)):c.jsx(kE,{children:"—"})})})]}),h==="results"&&c.jsxs(c.Fragment,{children:[c.jsx(fe,{style:{textAlign:"center"},children:c.jsxs(W9,{title:`${y.wins} перемог, ${y.draws} нічиїх, ${y.losses} поразок`,children:[c.jsx(Jm,{$type:"win",children:y.wins}),c.jsx(Jm,{$type:"draw",children:y.draws}),c.jsx(Jm,{$type:"loss",children:y.losses})]})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsxs("div",{children:[c.jsxs(Bn,{$variant:y.winRate>=50?"wins":"default",$size:"sm",children:[y.winRate,"%"]}),c.jsx(G9,{$value:y.winRate,$color:y.winRate>=50?"#fffce1":"#8a8a7c"})]})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"goals",children:y.points})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Bn,{children:y.cleanSheets})})]}),h==="coefficients"&&c.jsxs(c.Fragment,{children:[c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Dd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Dd,{$value:y.goalsPerGameDay,children:y.goalsPerGameDay.toFixed(2)})}),c.jsx(fe,{style:{textAlign:"center"},children:c.jsx(Dd,{$value:y.pointsPerMatch,children:y.pointsPerMatch.toFixed(2)})}),c.jsxs(fe,{style:{textAlign:"center"},children:[c.jsxs(Bn,{$variant:y.goalDifference>0?"wins":y.goalDifference<0?"losses":"default",children:[y.goalDifference>0?"+":"",y.goalDifference]}),c.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[y.teamGoalsFor,":",y.teamGoalsAgainst]})]})]})]},y.playerId))})]})})]})]})},q9=[3,5,10],K9=D.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Q9=D.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,Y9=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,J9=D.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,X9=D.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,Z9=D.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,eU=D.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,tU=D.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,nU=D.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,rU=D.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,sU=D.th`
  height: 90px;
  vertical-align: bottom;
  padding-bottom: 6px;

  span {
    display: inline-block;
    writing-mode: vertical-rl;
    transform: rotate(180deg);
    white-space: nowrap;
    font-weight: 600;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,kR=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),jE=(t,e)=>{const n=kR(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},iU=(t,e)=>kR(t,e)>.45?"#0e100f":"#fffce1",Xm=D.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,oU=D.div`
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: 12px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};

  .bar {
    width: 140px;
    height: 8px;
    border-radius: 4px;
    background: linear-gradient(90deg, rgba(255, 138, 122, 0.63), rgba(255, 252, 225, 0.08), rgba(255, 252, 225, 0.88));
  }
`,aU=D.div`
  @media (min-width: 768px) {
    display: none;
  }
`,lU=D.div`
  @media (max-width: 767px) {
    display: none;
  }
`,DE=D.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,cU=D.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) 64px 44px;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  .who {
    display: flex;
    flex-direction: column;
    min-width: 0;
    font-size: 16px;
  }
  .meta {
    font-size: 12px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .bar {
    height: 6px;
    border-radius: 3px;
    background: ${({theme:t})=>t.colors.secondary};
    overflow: hidden;

    > span {
      display: block;
      height: 100%;
    }
  }
  .rate {
    text-align: right;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`,Nd=t=>`${Math.round(t*100)}%`,uU=()=>{const{players:t}=tn(),{chemistry:e,playerStats:n}=E_(),[r,s]=V.useState(3),i=T=>{var I;return((I=t.find(v=>v.id===T))==null?void 0:I.name)??"?"},o=V.useMemo(()=>uR(e,r),[e,r]),a=o.slice(0,5),l=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(T=>T.totalMatches>0).sort((T,I)=>I.totalMatches-T.totalMatches).map(T=>T.playerId),[h,f]=V.useState(""),m=h||d[0]||"",w=m?cR(e,m,r):[],x=sR(n),A=T=>c.jsxs(J9,{children:[c.jsxs(X9,{children:[c.jsx(qr,{playerId:T.a,children:i(T.a)})," + ",c.jsx(qr,{playerId:T.b,children:i(T.b)}),c.jsxs(Z9,{children:[T.record.matches," матчів разом · ",T.record.wins,"В ",T.record.draws,"Н ",T.record.losses,"П"]})]}),c.jsx(eU,{$value:lr(T.record)-x+.5,title:"Відсоток перемог разом",children:Nd(lr(T.record))})]},`${T.a}-${T.b}`);return c.jsxs(on,{children:[c.jsxs(Co,{children:[c.jsx(Pi,{style:{margin:0},children:"Дуети"}),c.jsx(I_,{})]}),c.jsx(xe,{children:c.jsxs(K9,{children:["Мінімум матчів разом:",q9.map(T=>c.jsxs(Q9,{$active:r===T,onClick:()=>s(T),children:[T,"+"]},T))]})}),o.length===0?c.jsx(xe,{children:c.jsxs(Zt,{children:[c.jsx("p",{children:"Замало даних"}),c.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):c.jsxs(Y9,{children:[c.jsxs(xe,{children:[c.jsx(Fe,{children:"Найкращі зв'язки"}),a.map(A)]}),l.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"Не складається"}),l.map(A)]})]}),d.length>1&&c.jsx(aU,{children:c.jsxs(xe,{children:[c.jsx(Fe,{children:"З ким виграє"}),c.jsx(un,{"aria-label":"Гравець",value:m,onChange:T=>f(T.target.value),style:{marginBottom:12},children:d.map(T=>c.jsx("option",{value:T,children:i(T)},T))}),w.length===0?c.jsxs(DE,{children:["Немає партнерів з ",r,"+ матчами разом"]}):w.map(T=>{const I=lr(T.together);return c.jsxs(cU,{children:[c.jsxs("div",{className:"who",children:[c.jsx(qr,{playerId:T.otherId,children:c.jsx(Df,{name:i(T.otherId)})}),c.jsxs("span",{className:"meta",children:[T.together.matches," матчів · ",T.together.wins,"В ",T.together.draws,"Н ",T.together.losses,"П"]})]}),c.jsx("span",{className:"bar","aria-hidden":"true",children:c.jsx("span",{style:{width:`${Math.round(I*100)}%`,background:jE(I,x)}})}),c.jsx("span",{className:"rate",children:Nd(I)})]},T.otherId)}),c.jsxs(DE,{children:["Середнє по лізі ",Nd(x),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&c.jsx(lU,{children:c.jsxs(xe,{children:[c.jsx(Fe,{children:"Карта: % перемог разом"}),c.jsx(tU,{children:c.jsxs(nU,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{}),d.map(T=>c.jsx(sU,{children:c.jsx("span",{children:i(T)})},T))]})}),c.jsx("tbody",{children:d.map(T=>c.jsxs("tr",{children:[c.jsx(rU,{children:c.jsx(qr,{playerId:T,children:c.jsx(Df,{name:i(T),align:"end"})})}),d.map(I=>{var _;if(T===I)return c.jsx(Xm,{},I);const v=(_=lR(e,T,I))==null?void 0:_.together;return!v||v.matches<r?c.jsx(Xm,{title:`${i(T)} + ${i(I)}: ${(v==null?void 0:v.matches)??0} матчів`,children:"·"},I):c.jsx(Xm,{$bg:jE(lr(v),x),$ink:iU(lr(v),x),title:`${i(T)} + ${i(I)}: ${v.wins}В ${v.draws}Н ${v.losses}П (${v.matches} матчів)`,children:Math.round(lr(v)*100)},I)})]},T))})]})}),c.jsxs(oU,{children:["гірше ",c.jsx("span",{className:"bar"})," краще · середнє по лізі ",Nd(x)," · «·» — менше ",r," ","матчів разом"]})]})})]})},wt={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},jR=(t=600)=>{const e=V.useRef(null),[n,r]=V.useState(t);return V.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var l;const a=(l=o[0])==null?void 0:l.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},DR=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},Nf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),NR=D.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,$R=D.div`
  position: absolute;
  left: ${({$x:t})=>t}px;
  top: ${({$y:t})=>t}px;
  transform: translate(${({$flip:t})=>t?"calc(-100% - 12px)":"12px"}, -50%);
  pointer-events: none;
  background: ${({theme:t})=>t.colors.surfaceElevated};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.5;
  color: ${({theme:t})=>t.colors.text.primary};
  white-space: nowrap;
  z-index: 2;

  .muted {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,$d=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,dU=D.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,Zm=200,An={top:16,right:44,bottom:26,left:40},hU=({points:t})=>{const{ref:e,width:n}=jR(),[r,s]=V.useState(null),i=[{gameDayId:"start",date:"",rating:Hn},...t],o=i.map(_=>_.rating),a=DR(Math.min(...o),Math.max(...o)),l=a[0],d=a[a.length-1],h=Math.max(n-An.left-An.right,10),f=Zm-An.top-An.bottom,m=_=>An.left+(i.length===1?h/2:_/(i.length-1)*h),w=_=>An.top+f-(_-l)/(d-l||1)*f,x=i.map((_,j)=>`${j===0?"M":"L"}${m(j)},${w(_.rating)}`).join(" "),A=`${x} L${m(i.length-1)},${w(l)} L${m(0)},${w(l)} Z`,T=_=>{const j=_.currentTarget.getBoundingClientRect(),$=_.clientX-j.left,N=Math.round($/j.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,N)))},I=i[i.length-1],v=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return c.jsxs(NR,{ref:e,children:[c.jsxs("svg",{width:n,height:Zm,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(_=>c.jsxs("g",{children:[c.jsx("line",{x1:An.left,x2:An.left+h,y1:w(_),y2:w(_),stroke:wt.grid,strokeWidth:1}),c.jsx("text",{x:An.left-8,y:w(_),dy:"0.32em",textAnchor:"end",fontSize:11,fill:wt.axisText,children:_})]},_)),i.map((_,j)=>j>0&&(j-1)%v===0?c.jsx("text",{x:m(j),y:Zm-6,textAnchor:"middle",fontSize:11,fill:wt.axisText,children:Nf(_.date)},_.gameDayId):null),c.jsx("path",{d:A,fill:wt.line,opacity:.1}),c.jsx("path",{d:x,fill:"none",stroke:wt.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),c.jsx("circle",{cx:m(i.length-1),cy:w(I.rating),r:5,fill:wt.line,stroke:wt.surface,strokeWidth:2}),c.jsx("text",{x:m(i.length-1)+10,y:w(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:I.rating}),r!==null&&c.jsxs("g",{pointerEvents:"none",children:[c.jsx("line",{x1:m(r),x2:m(r),y1:An.top,y2:An.top+f,stroke:wt.axisText,strokeWidth:1}),c.jsx("circle",{cx:m(r),cy:w(i[r].rating),r:5,fill:wt.line,stroke:wt.surface,strokeWidth:2})]}),c.jsx("rect",{x:An.left,y:An.top,width:h,height:f,fill:"transparent",onPointerMove:T,onPointerDown:T,onPointerLeave:()=>s(null)})]}),r!==null&&c.jsxs($R,{$x:m(r),$y:w(i[r].rating),$flip:m(r)>n*.6,children:[c.jsx("div",{className:"muted",children:r===0?"Старт":Nf(i[r].date)}),c.jsxs("div",{children:[c.jsx("strong",{children:i[r].rating}),r>0&&c.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},eg=180,tr={top:16,right:8,bottom:26,left:32},fU=2,NE=4,$E=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},pU=({days:t})=>{const{ref:e,width:n}=jR(),[r,s]=V.useState(null),i=Math.max(1,...t.map(T=>T.goals+T.assists)),o=DR(0,i,3),a=o[o.length-1],l=Math.max(n-tr.left-tr.right,10),d=eg-tr.top-tr.bottom,h=l/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=T=>tr.left+h*T+h/2,w=T=>T/a*d,x=tr.top+d,A=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(l/60))));return c.jsxs(NR,{ref:e,children:[c.jsxs(dU,{children:[c.jsxs("span",{children:[c.jsx($d,{$color:wt.goals}),"Голи"]}),c.jsxs("span",{children:[c.jsx($d,{$color:wt.assists}),"Асисти"]})]}),c.jsxs("svg",{width:n,height:eg,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(T=>c.jsxs("g",{children:[c.jsx("line",{x1:tr.left,x2:tr.left+l,y1:x-w(T),y2:x-w(T),stroke:wt.grid,strokeWidth:1}),c.jsx("text",{x:tr.left-8,y:x-w(T),dy:"0.32em",textAnchor:"end",fontSize:11,fill:wt.axisText,children:T})]},T)),t.map((T,I)=>{const v=m(I)-f/2,_=w(T.goals),j=w(T.assists),$=T.assists===0;return c.jsxs("g",{opacity:r===null||r===I?1:.5,children:[_>0&&($?c.jsx("path",{d:$E(v,x-_,f,_,NE),fill:wt.goals}):c.jsx("rect",{x:v,y:x-_,width:f,height:_,fill:wt.goals})),j>0&&c.jsx("path",{d:$E(v,x-_-j-(_>0?fU:0),f,j,NE),fill:wt.assists}),I%A===0&&c.jsx("text",{x:m(I),y:eg-6,textAnchor:"middle",fontSize:11,fill:wt.axisText,children:Nf(T.date)}),c.jsx("rect",{x:tr.left+h*I,y:tr.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},T.gameDayId)})]}),r!==null&&c.jsxs($R,{$x:m(r),$y:x-w(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[c.jsx("div",{className:"muted",children:Nf(t[r].date)}),c.jsxs("div",{children:[c.jsx($d,{$color:wt.goals}),"Голи: ",c.jsx("strong",{children:t[r].goals})]}),c.jsxs("div",{children:[c.jsx($d,{$color:wt.assists}),"Асисти: ",c.jsx("strong",{children:t[r].assists})]})]})]})},Vd=3,mU=D(xe)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,gU=D.div`
  width: 72px;
  height: 72px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.secondary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: ${({theme:t})=>t.colors.text.primary};
  font-style: italic;
  text-transform: uppercase;
  flex-shrink: 0;
`,yU=D.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,vU=D.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,xU=D.div`
  margin-left: auto;
  text-align: right;

  .value {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 40px;
    font-weight: 800;
    line-height: 1;
  }
  .label {
    font-size: 12px;
    color: ${({theme:t})=>t.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  @media (max-width: 600px) {
    margin-left: 0;
    text-align: left;
  }
`,_U=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,js=D.div`
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;

  .value {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 26px;
    font-weight: 800;
    line-height: 1.1;
  }
  .label {
    font-size: 11px;
    color: ${({theme:t})=>t.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: 4px;
  }
`,wU=D.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,IU=D.span`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: #0e100f;
  background: ${({$r:t,theme:e})=>t==="W"?e.colors.success:t==="L"?e.colors.error:e.colors.text.disabled};
`,VE=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,EU=D.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:last-child {
    border-bottom: none;
  }

  .meta {
    font-size: 12px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .rate {
    font-weight: 800;
    font-family: ${({theme:t})=>t.typography.heading};
  }
`,Md=D.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,TU=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,SU=D.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: 12px;

  .icon {
    font-size: 26px;
  }
  .title {
    font-weight: 700;
    margin-top: 4px;
  }
  .desc {
    font-size: 12px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,Od=D.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,AU=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Ld=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),bU=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,PU=()=>{const{id:t=""}=Jf(),e=Ii(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:l}=tn(),d=n.find(R=>R.id===t),h=l().find(R=>R.playerId===t),f=i.ratings[t],m=i.history[t]??[],w=R=>{var P;return((P=n.find(Z=>Z.id===R))==null?void 0:P.name)??"?"},x=R=>r.find(P=>P.id===R),A=V.useMemo(()=>{const R=Object.values(i.ratings).sort((Z,me)=>me.rating-Z.rating),P=R.findIndex(Z=>Z.playerId===t);return P>=0?{place:P+1,of:R.length}:null},[i,t]),T=V.useMemo(()=>xl(s).filter(R=>R.playerId===t),[s,t]),I=T.slice(-10),v=V.useMemo(()=>{const R=new Map(m.map((P,Z)=>[P.gameDayId,{rating:P.rating,prev:Z>0?m[Z-1].rating:Hn}]));return bi(s).map(P=>{const Z=p_(P).find(Ue=>Ue.playerId===t);if(!Z||Z.matches===0)return null;const me=Array.from(new Set(T.filter(Ue=>Ue.gameDay.id===P.id).map(Ue=>Ue.teamId))),ge=R.get(P.id);return{day:P,s:Z,teamIds:me,rating:ge==null?void 0:ge.rating,change:ge?ge.rating-ge.prev:void 0}}).filter(P=>P!==null)},[s,t,T,m]),_=v.map(R=>({gameDayId:R.day.id,date:R.day.date,goals:R.s.goals,assists:R.s.assists})),j=cR(o,t,Vd),$=q5(o,t,Vd),N=Y5(a,t);if(!d)return c.jsx(on,{children:c.jsxs(xe,{children:[c.jsx(Zt,{children:c.jsx("p",{children:"Гравця не знайдено"})}),c.jsx("div",{style:{textAlign:"center"},children:c.jsx(ae,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const E=(R,P)=>{const Z=R[P],me=lr(Z);return c.jsxs(EU,{children:[c.jsxs("div",{children:[c.jsx(qr,{playerId:R.otherId,children:w(R.otherId)}),c.jsxs("div",{className:"meta",children:[Z.matches," матчів · ",bU(Z)]})]}),c.jsxs("span",{className:"rate",children:[Math.round(me*100),"%"]})]},`${P}-${R.otherId}`)},y=j.slice(0,3),S=j.slice(Math.max(y.length,j.length-3)).reverse(),C=$.slice(0,3),k=$.slice(Math.max(C.length,$.length-3)).reverse();return c.jsxs(on,{children:[c.jsxs(mU,{children:[c.jsx(gU,{children:AU(d.name)}),c.jsxs("div",{children:[c.jsx(yU,{children:d.name}),c.jsxs(vU,{children:[h&&c.jsxs("span",{children:["📅 ",h.gameDaysPlayed," ігрових днів"]}),A&&c.jsxs("span",{children:["🏆 #",A.place," з ",A.of," у рейтингу"]}),h&&h.mvpCount>0&&c.jsxs("span",{children:["🏅 MVP ×",h.mvpCount]})]})]}),c.jsxs(xU,{children:[c.jsx("div",{className:"value",children:(f==null?void 0:f.rating)??Hn}),c.jsxs("div",{className:"label",children:["⭐ Рейтинг",f!=null&&f.provisional?" · калібрування":"",f&&f.lastChange!==0&&c.jsxs(c.Fragment,{children:[" · ",f.lastChange>0?`▲${f.lastChange}`:`▼${-f.lastChange}`]})]})]})]}),h&&h.totalMatches>0?c.jsxs(c.Fragment,{children:[c.jsxs(_U,{children:[c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.totalMatches}),c.jsx("div",{className:"label",children:"Матчів"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.totalGoals}),c.jsx("div",{className:"label",children:"Голів"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.totalAssists}),c.jsx("div",{className:"label",children:"Асистів"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.goalContributions}),c.jsx("div",{className:"label",children:"Гол+пас"})]}),c.jsxs(js,{children:[c.jsxs("div",{className:"value",children:[h.winRate,"%"]}),c.jsx("div",{className:"label",children:"Перемог"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.pointsPerMatch.toFixed(2)}),c.jsx("div",{className:"label",children:"Очок/матч"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:h.cleanSheets}),c.jsx("div",{className:"label",children:"Сухих"})]}),c.jsxs(js,{children:[c.jsx("div",{className:"value",children:(f==null?void 0:f.peak)??Hn}),c.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),c.jsxs(xe,{children:[c.jsxs(Fe,{children:["Форма (останні ",I.length,")"]}),c.jsx(wU,{children:I.map(R=>{var P,Z;return c.jsx(IU,{$r:R.result,title:`${Ld(R.gameDay.date)}: ${((P=x(R.teamId))==null?void 0:P.name)??"?"} ${R.goalsFor}:${R.goalsAgainst} ${((Z=x(R.opponentTeamId))==null?void 0:Z.name)??"?"}`,children:R.result==="W"?"В":R.result==="L"?"П":"Н"},`${R.match.id}`)})})]}),c.jsxs(VE,{children:[c.jsxs(xe,{children:[c.jsx(Fe,{children:"⭐ Рейтинг"}),m.length>0?c.jsx(hU,{points:m}):c.jsx(Od,{children:"Ще немає даних"})]}),c.jsxs(xe,{children:[c.jsx(Fe,{children:"Голи та асисти по днях"}),c.jsx(pU,{days:_})]})]}),c.jsxs(VE,{children:[c.jsxs(xe,{children:[c.jsx(Fe,{children:"Партнери"}),j.length===0?c.jsxs(Od,{children:["Потрібно хоча б ",Vd," матчі разом"]}):c.jsxs(c.Fragment,{children:[c.jsx(Md,{children:"Найкраще разом"}),y.map(R=>E(R,"together")),S.length>0&&c.jsxs(c.Fragment,{children:[c.jsx(Md,{children:"Не складається"}),S.map(R=>E(R,"together"))]})]})]}),c.jsxs(xe,{children:[c.jsx(Fe,{children:"Суперники"}),$.length===0?c.jsxs(Od,{children:["Потрібно хоча б ",Vd," матчі один проти одного"]}):c.jsxs(c.Fragment,{children:[c.jsx(Md,{children:"Найзручніші"}),C.map(R=>E(R,"against")),k.length>0&&c.jsxs(c.Fragment,{children:[c.jsx(Md,{children:"Найнезручніші"}),k.map(R=>E(R,"against"))]})]})]})]}),N.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"Досягнення"}),c.jsx(TU,{children:N.map(R=>c.jsxs(SU,{title:R.def.description,children:[c.jsx("div",{className:"icon",children:R.def.icon}),c.jsxs("div",{className:"title",children:[R.def.title,R.def.repeatable&&R.count>1&&c.jsxs(Od,{children:[" ×",R.count]})]}),c.jsx("div",{className:"desc",children:R.def.description}),c.jsx("div",{className:"desc",children:R.count>1?`Останнє: ${Ld(R.lastDate)}`:Ld(R.firstDate)})]},R.def.id))})]}),c.jsxs(xe,{children:[c.jsx(Fe,{children:"Історія"}),c.jsx(bo,{children:c.jsxs(Mu,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{children:"День"}),c.jsx(ve,{style:{textAlign:"center"},children:"В/Н/П"}),c.jsx(ve,{style:{textAlign:"center"},title:"Голи",children:"Г"}),c.jsx(ve,{style:{textAlign:"center"},title:"Асисти",children:"А"}),c.jsx(ve,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),c.jsx("tbody",{children:[...v].reverse().map(R=>c.jsxs(Po,{children:[c.jsxs(fe,{children:[c.jsx(In,{to:`/game-day/${R.day.id}`,style:{color:"inherit",fontWeight:600},children:R.day.name}),R.day.mvpPlayerId===t&&" 🏅",c.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[c.jsx("span",{children:Ld(R.day.date)}),R.teamIds.map(P=>{var Z,me;return c.jsxs("span",{style:{color:(Z=x(P))==null?void 0:Z.color,whiteSpace:"nowrap"},children:["● ",((me=x(P))==null?void 0:me.name)??"?"]},P)})]})]}),c.jsxs(fe,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[R.s.wins,"/",R.s.draws,"/",R.s.losses]}),c.jsx(fe,{style:{textAlign:"center"},children:R.s.goals||"—"}),c.jsx(fe,{style:{textAlign:"center"},children:R.s.assists||"—"}),c.jsxs(fe,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[R.rating??"—",R.change!==void 0&&R.change!==0&&c.jsx("div",{style:{fontSize:"12px",color:R.change>0?"#fffce1":"#ff8a7a"},children:R.change>0?`+${R.change}`:R.change})]})]},R.day.id))})]})})]})]}):c.jsx(xe,{children:c.jsx(Zt,{children:c.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),c.jsx("div",{children:c.jsx(ae,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},CU=D.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,tg=D.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,Qs=D.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,RU=D.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,Ia=D.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,T_=D(Mu)`
  @media (max-width: 600px) {
    thead {
      display: none;
    }
    tr {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      padding: 14px 0;
      border-bottom: 1px solid ${({theme:t})=>t.colors.border};
    }
    tr:last-child {
      border-bottom: none;
    }
    td {
      display: block;
      padding: 0;
      border: none;
      text-align: left !important;
    }
    /* first cell (name/day) takes the full row */
    td:first-child {
      flex: 1 1 100%;
    }
    select {
      min-width: 0 !important;
    }
  }
`,Ky=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),kU=()=>{const{user:t}=gs(),{players:e}=tn(),[n,r]=V.useState(null),[s,i]=V.useState(new Set),[o,a]=V.useState(null);V.useEffect(()=>{const x=qs(ua(De,"users"),T=>r(T.docs.map(I=>({uid:I.id,...I.data()})).sort((I,v)=>I.displayName.localeCompare(v.displayName,"uk"))),T=>{console.error("Error loading users:",T),r([])}),A=qs(ua(De,"admins"),T=>i(new Set(T.docs.map(I=>I.id))));return()=>{x(),A()}},[]);const l=async(x,A)=>{a(x);try{await A()}catch(T){console.error(T),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(x,A)=>l(x.uid,()=>rr(rt(De,"users",x.uid),{playerId:A||rL()})),h=x=>{if(window.confirm(`Зробити ${x.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return l(x.uid,()=>Tr(rt(De,"admins",x.uid),{email:x.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=x=>{if(window.confirm(`Забрати права адміністратора в ${x.displayName}?`))return l(x.uid,()=>ic(rt(De,"admins",x.uid)))};if(n===null)return c.jsx(Qs,{children:"Завантаження..."});const m=new Map(n.filter(x=>x.playerId).map(x=>[x.playerId,x])),w=x=>{var A;return(A=e.find(T=>T.id===x))==null?void 0:A.name};return c.jsxs(xe,{children:[c.jsxs(Fe,{children:["Користувачі (",n.length,")"]}),c.jsx(Qs,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати не можна."}),n.length===0?c.jsx(Zt,{children:c.jsx("p",{children:"Ще ніхто не зареєструвався"})}):c.jsx(bo,{children:c.jsxs(T_,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{children:"Користувач"}),c.jsx(ve,{children:"Гравець"}),c.jsx(ve,{children:"Роль"}),c.jsx(ve,{style:{textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:n.map(x=>{const A=s.has(x.uid),T=x.uid===(t==null?void 0:t.uid);return c.jsxs(Po,{children:[c.jsxs(fe,{children:[c.jsx("strong",{children:x.displayName}),T&&c.jsx(Ia,{as:"span",children:" (ви)"}),c.jsx(Ia,{children:x.email??"—"})]}),c.jsxs(fe,{children:[c.jsxs(un,{"aria-label":`Гравець для ${x.displayName}`,value:x.playerId??"",disabled:o===x.uid,onChange:I=>d(x,I.target.value),style:{minWidth:"180px"},children:[c.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((I,v)=>I.name.localeCompare(v.name,"uk")).map(I=>{const v=m.get(I.id);return c.jsxs("option",{value:I.id,children:[I.name,v&&v.uid!==x.uid?` (вже: ${v.displayName})`:""]},I.id)})]}),x.playerId&&!w(x.playerId)&&c.jsx(Ia,{children:"Гравця видалено"})]}),c.jsx(fe,{children:c.jsx(RU,{$admin:A,children:A?"⚙️ Адмін":"Гравець"})}),c.jsx(fe,{style:{textAlign:"right"},children:A?c.jsx(ae,{$variant:"ghost",$size:"sm",disabled:T||o===x.uid,title:T?"Свої права забрати не можна":void 0,onClick:()=>f(x),children:"Забрати адміна"}):c.jsx(ae,{$variant:"secondary",$size:"sm",disabled:o===x.uid,onClick:()=>h(x),children:"Зробити адміном"})})]},x.uid)})})]})})]})},jU=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=tn(),[i,o]=V.useState(null),[a,l]=V.useState(""),[d,h]=V.useState(""),[f,m]=V.useState(""),w=e.map(N=>N.date).sort(),x=()=>{o(null),l(""),h(""),m("")},A=N=>{o(N.id),l(N.name),h(N.startDate),m(N.endDate)},T=N=>{l(String(N)),h(`${N}-01-01`),m(`${N}-12-31`)},I=()=>{w.length!==0&&(l(`${w[0].slice(0,4)}/${w[w.length-1].slice(2,4)}`),h(w[0]),m(w[w.length-1]))},v=t.filter(N=>N.id!==i&&d&&f&&N.startDate<=f&&d<=N.endDate),_=a.trim()&&d&&f&&d<=f,j=async()=>{if(!_)return;const N={name:a.trim(),startDate:d,endDate:f};i?await r(i,N):await n(N),x()},$=new Date().getFullYear();return c.jsxs(c.Fragment,{children:[c.jsxs(xe,{children:[c.jsx(Fe,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),c.jsx(Qs,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),c.jsxs(gn,{style:{marginBottom:"16px"},children:[c.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>T($),children:[$," рік"]}),c.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>T($+1),children:[$+1," рік"]}),w.length>0&&c.jsx(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),c.jsxs(Pt,{children:[c.jsx(It,{children:"Назва"}),c.jsx(Xr,{value:a,onChange:N=>l(N.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),c.jsxs(hu,{children:[c.jsxs(Pt,{style:{flex:1},children:[c.jsx(It,{children:"Початок"}),c.jsx(Xr,{type:"date",value:d,onChange:N=>h(N.target.value)})]}),c.jsxs(Pt,{style:{flex:1},children:[c.jsx(It,{children:"Кінець"}),c.jsx(Xr,{type:"date",value:f,onChange:N=>m(N.target.value)})]})]}),d&&f&&d>f&&c.jsx(Qs,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),v.length>0&&c.jsxs(Qs,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",v.map(N=>N.name).join(", ")]}),_&&c.jsxs(Qs,{children:["Ігрових днів у цьому діапазоні: ",qy(e,{startDate:d,endDate:f}).length]}),c.jsxs(gn,{children:[c.jsx(ae,{onClick:j,disabled:!_,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&c.jsx(ae,{$variant:"ghost",onClick:x,children:"Скасувати"})]})]}),c.jsxs(xe,{children:[c.jsxs(Fe,{children:["Сезони (",t.length,")"]}),t.length===0?c.jsxs(Zt,{children:[c.jsx("p",{children:"Сезонів ще немає"}),c.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):c.jsx(bo,{children:c.jsxs(T_,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{children:"Назва"}),c.jsx(ve,{children:"Дати"}),c.jsx(ve,{style:{textAlign:"center"},children:"Днів"}),c.jsx(ve,{style:{textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map(N=>c.jsxs(Po,{children:[c.jsx(fe,{children:c.jsx("strong",{children:N.name})}),c.jsxs(fe,{children:[Ky(N.startDate)," — ",Ky(N.endDate)]}),c.jsx(fe,{style:{textAlign:"center"},children:qy(e,N).length}),c.jsx(fe,{style:{textAlign:"right"},children:c.jsxs(gn,{style:{justifyContent:"flex-end"},children:[c.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>A(N),children:"✎"}),c.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${N.name}»? Ігрові дні залишаться.`)&&s(N.id),children:"✕"})]})})]},N.id))})]})})]})]})},DU=()=>{const{gameDays:t,teams:e}=tn(),n=Ii(),r=I3(t),s=t.filter(l=>l.matches.length>0),i=s.reduce((l,d)=>l+d.matches.length,0),o=r.reduce((l,d)=>l+d.report.incompleteMatches,0),a=l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"};return c.jsxs(xe,{children:[c.jsx(Fe,{children:"Неповні склади"}),c.jsxs(Qs,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?c.jsx(Zt,{children:c.jsx("p",{children:"🎉 Усі склади повні"})}):c.jsx(bo,{children:c.jsxs(T_,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(ve,{children:"День"}),c.jsx(ve,{style:{textAlign:"center"},children:"Матчів без складу"}),c.jsx(ve,{children:"Чого бракує"}),c.jsx(ve,{style:{textAlign:"right"}})]})}),c.jsx("tbody",{children:r.map(({day:l,report:d})=>c.jsxs(Po,{children:[c.jsxs(fe,{children:[c.jsx("strong",{children:l.name}),c.jsx(Ia,{children:Ky(l.date)})]}),c.jsxs(fe,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),c.jsxs(fe,{children:[d.missingTeamIds.length>0&&c.jsxs(Ia,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&c.jsxs(Ia,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),c.jsx(fe,{style:{textAlign:"right"},children:c.jsx(ae,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${l.id}/edit`),children:"✏️ Доповнити"})})]},l.id))})]})}),s.length>0&&c.jsxs(Qs,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},NU=()=>{const{isAdmin:t,isLoading:e}=gs(),n=Ii(),[r,s]=V.useState("users");return V.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?c.jsxs(on,{children:[c.jsx(Co,{children:c.jsx(Pi,{style:{margin:0},children:"Адміністрування"})}),c.jsxs(CU,{children:[c.jsx(tg,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),c.jsx(tg,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),c.jsx(tg,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?c.jsx(kU,{}):r==="seasons"?c.jsx(jU,{}):c.jsx(DU,{})]}):null},$U=3,Dp=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Fd=Dp("гол","голи","голів"),zd=Dp("матч","матчі","матчів"),VU=Dp("день","дні","днів"),MU=Dp("асист","асисти","асистів"),OU=t=>String(t),nr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,$U),ng=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},LU=(t,e,n)=>{const r=bi(t),s=xl(r),i=[],o=[],a=[],l=[],d=[],h=[];r.forEach(x=>{const A={gameDayId:x.id,date:x.date},T=new Map,I=new Map;let v=0;x.matches.forEach(_=>{const j=`${e(_.team1Id)} ${_.score1}:${_.score2} ${e(_.team2Id)}`;i.push({...A,value:Math.abs(_.score1-_.score2),playerIds:[],detail:j}),o.push({...A,value:_.score1+_.score2,playerIds:[],detail:j}),v+=_.score1+_.score2;const $=new Map;_.goals.forEach(N=>{$.set(N.playerId,($.get(N.playerId)??0)+1),T.set(N.playerId,(T.get(N.playerId)??0)+1),N.assistPlayerId&&I.set(N.assistPlayerId,(I.get(N.assistPlayerId)??0)+1)}),$.forEach((N,E)=>l.push({...A,value:N,playerIds:[E],detail:j}))}),a.push({...A,value:v,playerIds:[],detail:zd(x.matches.length)}),T.forEach((_,j)=>d.push({...A,value:_,playerIds:[j]})),I.forEach((_,j)=>h.push({...A,value:_,playerIds:[j]}))});const f=new Map,m=new Map;r.filter(x=>x.matches.length>0).forEach(x=>{const A=new Set(s.filter(T=>T.gameDay.id===x.id).map(T=>T.playerId));new Set([...f.keys(),...A]).forEach(T=>{var v;const I=A.has(T)?(f.get(T)??0)+1:0;f.set(T,I),I>(((v=m.get(T))==null?void 0:v.value)??0)&&m.set(T,{value:I,playerIds:[T],gameDayId:x.id,date:x.date})})});const w=Object.values(n.ratings).map(x=>{var T;const A=(T=n.history[x.playerId])==null?void 0:T.find(I=>I.rating===x.peak);return{value:x.peak,playerIds:[x.playerId],gameDayId:A==null?void 0:A.gameDayId,date:A==null?void 0:A.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:x=>`різниця ${x}`,entries:nr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Fd,entries:nr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Fd,entries:nr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Fd,entries:nr(l)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Fd,entries:nr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:MU,entries:nr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:zd,entries:nr(ng(s,x=>x.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:zd,entries:nr(ng(s,x=>x.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:zd,entries:nr(ng(s,x=>x.match.goals.some(A=>A.playerId===x.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:VU,entries:nr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:OU,entries:nr(w)}].filter(x=>x.entries.length>0)},FU=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,zU=D(xe)`
  margin: 0;
`,UU=D.div`
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 17px;
  font-weight: 700;
  margin-bottom: 12px;

  .icon {
    font-size: 24px;
  }
`,BU=D.div`
  display: flex;
  align-items: baseline;
  gap: 12px;
  padding: 10px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};

  &:first-of-type {
    border-top: none;
  }

  .place {
    width: 22px;
    flex-shrink: 0;
    text-align: center;
  }
  .who {
    flex: 1;
    min-width: 0;
    font-weight: ${({$first:t})=>t?700:500};
    font-size: ${({$first:t})=>t?"16px":"14px"};
  }
  .meta {
    font-size: 12px;
    font-weight: 400;
    color: ${({theme:t})=>t.colors.text.secondary};

    a {
      color: inherit;
    }
  }
  .value {
    font-family: ${({theme:t})=>t.typography.heading};
    font-weight: 800;
    font-size: ${({$first:t})=>t?"20px":"15px"};
    white-space: nowrap;
  }
`,ME=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",GU=["🥇","🥈","🥉"],WU=()=>{const{players:t,teams:e}=tn(),{season:n,gameDays:r,elo:s}=E_(),i=V.useMemo(()=>LU(r,l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var l;return((l=t.find(d=>d.id===a))==null?void 0:l.name)??"?"};return c.jsxs(on,{children:[c.jsxs(Co,{children:[c.jsxs(Pi,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),c.jsx(I_,{})]}),i.length===0?c.jsx(xe,{children:c.jsxs(Zt,{children:[c.jsx("p",{children:"Ще немає рекордів"}),c.jsx("p",{children:"Зіграйте кілька матчів"})]})}):c.jsx(FU,{children:i.map(a=>c.jsxs(zU,{children:[c.jsxs(UU,{children:[c.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((l,d)=>c.jsxs(BU,{$first:d===0,children:[c.jsx("span",{className:"place",children:GU[d]}),c.jsxs("div",{className:"who",children:[l.playerIds.length>0?l.playerIds.map(h=>c.jsx(qr,{playerId:h,children:o(h)},h)):l.detail,c.jsxs("div",{className:"meta",children:[l.playerIds.length>0&&l.detail&&`${l.detail} · `,l.gameDayId?c.jsx(In,{to:`/game-day/${l.gameDayId}`,children:ME(l.date)}):ME(l.date)]})]}),c.jsx("span",{className:"value",children:a.unit(l.value)})]},d))]},a.id))})]})};let Ud=null;const S_=()=>{if(Ud)return Ud;const t=window.AudioContext??window.webkitAudioContext;return t?(Ud=new t,Ud):null},rg=()=>{const t=S_();t&&t.state==="suspended"&&t.resume().catch(()=>{})},Pc=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),l=t.createGain();a.frequency.value=28,l.gain.value=70,a.connect(l).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},VR=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},HU=()=>{VR([200,120,200]);const t=S_();if(!t)return;const e=t.currentTime+.05;Pc(t,e,.15,880),Pc(t,e+.28,.15,880)},qU=()=>{VR([500,150,500,150,1200]);const t=S_();if(!t)return;const e=t.currentTime+.05;Pc(t,e,.35,2100,{trill:!0}),Pc(t,e+.5,.35,2100,{trill:!0}),Pc(t,e+1,1.2,2100,{trill:!0})},KU=[5,6,7,8,10,12,15],OE="futsal-league:live-duration",LE="futsal-league:live-rotation",FE="futsal-league:live-signals",QU=(t,e=250)=>{const[n,r]=V.useState(()=>Date.now());return V.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},YU=t=>{V.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},MR=Fn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,JU=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${MR} 1.2s ease-in-out infinite;
`,zE=D.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};

  h1 {
    font-size: 22px;
  }
  a {
    color: ${({theme:t})=>t.colors.text.secondary};
    font-size: 14px;
    white-space: nowrap;
  }
`,XU=D(xe)`
  text-align: center;
  padding: 24px 16px;
`,ZU=D.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,UE=D.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: clamp(16px, 4vw, 24px);
  font-weight: 800;
  padding: 10px 8px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({$color:t})=>t};
  color: #0e100f;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,e8=D.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: clamp(56px, 16vw, 96px);
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
  font-variant-numeric: tabular-nums;

  span {
    color: ${({theme:t})=>t.colors.text.disabled};
    margin: 0 4px;
  }
`,t8=D.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&fn`
      animation: ${MR} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,n8=D.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Bd=D.button`
  min-height: 72px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: ${({$color:t,theme:e})=>t??e.colors.primary};
  color: #0e100f;
  font-size: 20px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  cursor: pointer;
  touch-action: manipulation;

  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.5;
  }
`,sg=D.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,r8=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,s8=D.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-left: 4px solid ${({$color:t})=>t};
  font-size: 15px;

  .minute {
    font-family: ${({theme:t})=>t.typography.heading};
    font-weight: 800;
    min-width: 36px;
  }
  .assist {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,i8=D.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,o8=D.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,BE=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Gd=D.button`
  min-height: 52px;
  padding: 8px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px solid ${({theme:t})=>t.colors.border};
  background: ${({$muted:t,theme:e})=>t?"transparent":e.colors.backgroundSecondary};
  color: ${({$muted:t,theme:e})=>t?e.colors.text.secondary:e.colors.text.primary};
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;

  &:active {
    background: ${({theme:t})=>t.colors.primaryLight};
  }
`,GE=D.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,a8=D.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,l8=D.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,c8=()=>{const{id:t=""}=Jf(),{getGameDay:e,teams:n,players:r,live:s}=tn(),{isAdmin:i}=gs(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,l=QU(!!a&&a.runningSince!==null);YU(!!a&&i);const[d,h]=V.useState(()=>{try{return localStorage.getItem(FE)!=="off"}catch{return!0}}),f=M=>{h(M),M&&rg();try{localStorage.setItem(FE,M?"on":"off")}catch{}};V.useEffect(()=>{if(i)return document.addEventListener("pointerdown",rg),()=>document.removeEventListener("pointerdown",rg)},[i]);const m=a?a.durationMin*6e4-Th(a,l):null,w=V.useRef(null);V.useEffect(()=>{if(!a||m===null){w.current=null;return}const M=w.current;w.current={startedAt:a.startedAt,ms:m},!(!M||M.startedAt!==a.startedAt||!i||!d)&&O5(M.ms,m,a.durationMin).forEach(ue=>ue==="one-minute"?HU():qU())},[a,m,i,d]);const[x,A]=V.useState(null),[T,I]=V.useState(()=>{try{return localStorage.getItem(LE)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),v=M=>{I(M);try{localStorage.setItem(LE,M)}catch{}},[_,j]=V.useState(()=>{try{return Number(localStorage.getItem(OE))||7}catch{return 7}}),$=M=>n.find(ue=>ue.id===M),N=M=>{var ue;return((ue=$(M))==null?void 0:ue.name)??"?"},E=M=>{var ue;return((ue=$(M))==null?void 0:ue.color)??"#8a8a7c"},y=M=>{var ue;return((ue=r.find(_e=>_e.id===M))==null?void 0:ue.name)??"?"},S=V.useMemo(()=>{if(!o)return[];const M=n.filter(ue=>o.playerTeamAssignments.some(_e=>_e.teamId===ue.id)||o.matches.some(_e=>_e.team1Id===ue.id||_e.team2Id===ue.id)).map(ue=>ue.id);return M.length>=2?M:n.map(ue=>ue.id)},[o,n]),C=o?D5(o,S,T,N):null,[k,R]=V.useState(""),[P,Z]=V.useState(""),me=(o==null?void 0:o.matches.length)??0;if(V.useEffect(()=>{C&&(R(C.team1Id),Z(C.team2Id))},[me,T,C==null?void 0:C.team1Id,C==null?void 0:C.team2Id]),!o)return c.jsx(on,{children:c.jsx(xe,{children:c.jsx(Zt,{children:c.jsx("p",{children:"Ігровий день не знайдено"})})})});const ge=M=>{M.catch(()=>{})},Ue=()=>{if(!a){try{localStorage.setItem(OE,String(_))}catch{}ge(s.start(o.id,V5(k,P,_,Date.now())))}},H=(M,ue,_e)=>{if(A(null),!a)return;const ft={id:Vs(),playerId:ue,teamId:M,minute:$5(a,Date.now()),..._e?{assistPlayerId:_e}:{}};ge(s.addGoal(o.id,ft,M===a.team1Id?1:2))},ee=()=>{const M=a==null?void 0:a.goals[a.goals.length-1];!a||!M||ge(s.removeGoal(o.id,M,M.teamId===a.team1Id?1:2))},ie=(M,ue)=>o.playerTeamAssignments.filter(_e=>d_(o,_e.playerId,M.startedAt)===ue).map(_e=>r.find(ft=>ft.id===_e.playerId)).filter(_e=>!!_e).sort((_e,ft)=>_e.name.localeCompare(ft.name,"uk")),ye=Vu(o.matches).slice(-5).reverse();if(!a)return c.jsxs(on,{children:[c.jsxs(zE,{children:[c.jsxs("h1",{children:["🔴 Live · ",o.name]}),c.jsx(In,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?c.jsxs(xe,{children:[c.jsxs(Fe,{children:["Наступний матч #",o.matches.length+1]}),c.jsx(sg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(FI).map(M=>c.jsx(GE,{role:"radio","aria-checked":T===M,$active:T===M,onClick:()=>v(M),children:FI[M]},M))}),C&&c.jsxs(a8,{children:["💡 ",C.reason]}),c.jsxs(hu,{style:{marginBottom:16},children:[c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsx(It,{children:"Команда 1"}),c.jsx(un,{value:k,onChange:M=>R(M.target.value),"aria-label":"Команда 1",children:n.map(M=>c.jsx("option",{value:M.id,children:M.name},M.id))})]}),c.jsxs(Pt,{style:{flex:1,margin:0},children:[c.jsx(It,{children:"Команда 2"}),c.jsx(un,{value:P,onChange:M=>Z(M.target.value),"aria-label":"Команда 2",children:n.filter(M=>M.id!==k).map(M=>c.jsx("option",{value:M.id,children:M.name},M.id))})]})]}),c.jsx(It,{children:"Тривалість, хв"}),c.jsx(sg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:KU.map(M=>c.jsx(GE,{$active:_===M,onClick:()=>j(M),children:M},M))}),c.jsx(Bd,{style:{width:"100%"},onClick:Ue,disabled:!k||!P||k===P,children:"Почати матч"})]}):c.jsx(xe,{children:c.jsxs(Zt,{children:[c.jsx("p",{children:"Зараз матч не йде"}),c.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),ye.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"Останні матчі"}),ye.map(M=>c.jsxs(l8,{children:[c.jsxs("span",{children:[N(M.team1Id)," — ",N(M.team2Id)]}),c.jsxs("strong",{children:[M.score1,":",M.score2]})]},M.id))]})]});const ce=Th(a,l),He=a.durationMin*6e4-ce,Ae=He<0,Be=a.runningSince===null;return c.jsxs(on,{children:[c.jsxs(zE,{children:[c.jsxs("h1",{children:[c.jsx(JU,{}),"Матч #",o.matches.length+1]}),c.jsx(In,{to:`/game-day/${o.id}`,children:"← До дня"})]}),c.jsxs(XU,{children:[c.jsxs(ZU,{children:[c.jsx(UE,{$color:E(a.team1Id),children:N(a.team1Id)}),c.jsxs(e8,{"aria-live":"polite",children:[a.score1,c.jsx("span",{children:":"}),a.score2]}),c.jsx(UE,{$color:E(a.team2Id),children:N(a.team2Id)})]}),c.jsxs(t8,{$over:Ae,$paused:Be,"aria-label":"Час матчу",children:[Wm(ce),c.jsxs("small",{children:[Be?"⏸ пауза · ":"",Ae?`час вийшов · +${Wm(He)}`:`залишилось ${Wm(He)}`]})]}),i&&c.jsxs(c.Fragment,{children:[c.jsxs(n8,{children:[c.jsxs(Bd,{$color:E(a.team1Id),onClick:()=>A({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",N(a.team1Id)]}),c.jsxs(Bd,{$color:E(a.team2Id),onClick:()=>A({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",N(a.team2Id)]})]}),c.jsxs(sg,{children:[Be?c.jsx(ae,{$variant:"secondary",onClick:()=>ge(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):c.jsx(ae,{$variant:"secondary",onClick:()=>ge(s.pause(o.id,Th(a,Date.now()))),children:"⏸ Пауза"}),c.jsx(ae,{$variant:"ghost",disabled:a.goals.length===0,onClick:ee,children:"↶ Скасувати гол"}),c.jsx(ae,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&c.jsxs(xe,{children:[c.jsx(Fe,{children:"Голи"}),c.jsx(r8,{children:[...a.goals].reverse().map(M=>c.jsxs(s8,{$color:E(M.teamId),children:[c.jsxs("span",{className:"minute",children:[M.minute,"'"]}),c.jsxs("span",{children:["⚽ ",M.playerId?y(M.playerId):"Невідомий автор",M.assistPlayerId&&c.jsxs("span",{className:"assist",children:[" · 🅰️ ",y(M.assistPlayerId)]})]})]},M.id))})]}),i&&c.jsx(xe,{children:c.jsxs(u8,{children:[c.jsx(Bd,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&ge(s.finish(o.id,a)),children:"🏁 Завершити матч"}),c.jsx(ae,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&ge(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),x&&c.jsx(i8,{onClick:()=>A(null),children:c.jsxs(o8,{onClick:M=>M.stopPropagation(),role:"dialog","aria-label":"Гол",children:[x.step==="scorer"?c.jsxs(c.Fragment,{children:[c.jsxs(Fe,{style:{marginBottom:0},children:["Хто забив за «",N(x.teamId),"»?"]}),c.jsxs(BE,{children:[ie(a,x.teamId).map(M=>c.jsx(Gd,{onClick:()=>A({teamId:x.teamId,step:"assist",scorerId:M.id}),children:M.name},M.id)),c.jsx(Gd,{$muted:!0,onClick:()=>H(x.teamId,""),children:"Невідомо"})]})]}):c.jsxs(c.Fragment,{children:[c.jsxs(Fe,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",y(x.scorerId),"?"]}),c.jsxs(BE,{children:[ie(a,x.teamId).filter(M=>M.id!==x.scorerId).map(M=>c.jsx(Gd,{onClick:()=>H(x.teamId,x.scorerId,M.id),children:M.name},M.id)),c.jsx(Gd,{$muted:!0,onClick:()=>H(x.teamId,x.scorerId),children:"Без асиста"})]})]}),c.jsx(ae,{$variant:"ghost",onClick:()=>A(null),style:{width:"100%"},children:"Скасувати"})]})})]})},u8=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,d8=Fn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,h8=D.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 20px;
  height: 100vh;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 16px;

  img {
    width: 96px;
    height: 96px;
    animation: ${d8} 1.6s ease-in-out infinite;
  }
`,f8=D.footer`
  margin-top: 48px;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};

  div {
    max-width: 1280px;
    margin: 0 auto;
    padding: 48px 32px;
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 24px;
    font-size: 20px;
    font-weight: 600;
    letter-spacing: -0.02em;
  }
  span:last-child {
    font-size: 16px;
    font-weight: 400;
    color: ${({theme:t})=>t.colors.text.secondary};
  }

  @media (max-width: 767px) {
    display: none;
  }
`,p8=D.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${g_}px + env(safe-area-inset-bottom, 0px));
  }
`,m8=()=>{const{pathname:t}=So(),e=uD();return V.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},g8=()=>{const{isLoading:t}=tn();return t?c.jsxs(h8,{children:[c.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):c.jsxs($D,{basename:"/futsal-league",children:[c.jsx(m8,{}),c.jsx(qF,{}),c.jsx(p8,{children:c.jsxs(PD,{children:[c.jsx(cn,{path:"/",element:c.jsx(x3,{})}),c.jsx(cn,{path:"/game-day/new",element:c.jsx(mE,{})}),c.jsx(cn,{path:"/game-day/:id",element:c.jsx(c9,{})}),c.jsx(cn,{path:"/game-day/:id/edit",element:c.jsx(mE,{})}),c.jsx(cn,{path:"/game-day/:id/live",element:c.jsx(c8,{})}),c.jsx(cn,{path:"/players",element:c.jsx(v9,{})}),c.jsx(cn,{path:"/players/:id",element:c.jsx(PU,{})}),c.jsx(cn,{path:"/teams",element:c.jsx(C9,{})}),c.jsx(cn,{path:"/stats",element:c.jsx(H9,{})}),c.jsx(cn,{path:"/duos",element:c.jsx(uU,{})}),c.jsx(cn,{path:"/chemistry",element:c.jsx(AD,{to:"/duos",replace:!0})}),c.jsx(cn,{path:"/admin",element:c.jsx(NU,{})}),c.jsx(cn,{path:"/records",element:c.jsx(WU,{})})]})}),c.jsx(f8,{children:c.jsxs("div",{children:[c.jsx("span",{children:"Futsal League"}),c.jsx("span",{children:"{ Ліга друзів }"})]})}),c.jsx(pF,{})]})};function y8(){return c.jsxs(VN,{theme:rF,children:[c.jsx(nF,{}),c.jsx(eF,{children:c.jsx(X5,{children:c.jsx(g8,{})})})]})}ig.createRoot(document.getElementById("root")).render(c.jsx(rn.StrictMode,{children:c.jsx(y8,{})}));
