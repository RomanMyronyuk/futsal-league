function oR(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function aR(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var QE={exports:{}},Uf={},YE={exports:{}},be={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xu=Symbol.for("react.element"),lR=Symbol.for("react.portal"),cR=Symbol.for("react.fragment"),uR=Symbol.for("react.strict_mode"),dR=Symbol.for("react.profiler"),hR=Symbol.for("react.provider"),fR=Symbol.for("react.context"),pR=Symbol.for("react.forward_ref"),mR=Symbol.for("react.suspense"),gR=Symbol.for("react.memo"),yR=Symbol.for("react.lazy"),E_=Symbol.iterator;function vR(t){return t===null||typeof t!="object"?null:(t=E_&&t[E_]||t["@@iterator"],typeof t=="function"?t:null)}var JE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},XE=Object.assign,ZE={};function ul(t,e,n){this.props=t,this.context=e,this.refs=ZE,this.updater=n||JE}ul.prototype.isReactComponent={};ul.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ul.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function eT(){}eT.prototype=ul.prototype;function ev(t,e,n){this.props=t,this.context=e,this.refs=ZE,this.updater=n||JE}var tv=ev.prototype=new eT;tv.constructor=ev;XE(tv,ul.prototype);tv.isPureReactComponent=!0;var T_=Array.isArray,tT=Object.prototype.hasOwnProperty,nv={current:null},nT={key:!0,ref:!0,__self:!0,__source:!0};function rT(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)tT.call(e,r)&&!nT.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];s.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:xu,type:t,key:i,ref:o,props:s,_owner:nv.current}}function xR(t,e){return{$$typeof:xu,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function rv(t){return typeof t=="object"&&t!==null&&t.$$typeof===xu}function _R(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var S_=/\/+/g;function tm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?_R(""+t.key):e.toString(36)}function Zd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case xu:case lR:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+tm(o,0):r,T_(s)?(n="",t!=null&&(n=t.replace(S_,"$&/")+"/"),Zd(s,e,n,"",function(d){return d})):s!=null&&(rv(s)&&(s=xR(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(S_,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",T_(t))for(var a=0;a<t.length;a++){i=t[a];var c=r+tm(i,a);o+=Zd(i,e,n,c,s)}else if(c=vR(t),typeof c=="function")for(t=c.call(t),a=0;!(i=t.next()).done;)i=i.value,c=r+tm(i,a++),o+=Zd(i,e,n,c,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function ld(t,e,n){if(t==null)return t;var r=[],s=0;return Zd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function wR(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var gn={current:null},eh={transition:null},IR={ReactCurrentDispatcher:gn,ReactCurrentBatchConfig:eh,ReactCurrentOwner:nv};function sT(){throw Error("act(...) is not supported in production builds of React.")}be.Children={map:ld,forEach:function(t,e,n){ld(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return ld(t,function(){e++}),e},toArray:function(t){return ld(t,function(e){return e})||[]},only:function(t){if(!rv(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};be.Component=ul;be.Fragment=cR;be.Profiler=dR;be.PureComponent=ev;be.StrictMode=uR;be.Suspense=mR;be.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=IR;be.act=sT;be.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=XE({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=nv.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)tT.call(e,c)&&!nT.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:xu,type:t.type,key:s,ref:i,props:r,_owner:o}};be.createContext=function(t){return t={$$typeof:fR,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hR,_context:t},t.Consumer=t};be.createElement=rT;be.createFactory=function(t){var e=rT.bind(null,t);return e.type=t,e};be.createRef=function(){return{current:null}};be.forwardRef=function(t){return{$$typeof:pR,render:t}};be.isValidElement=rv;be.lazy=function(t){return{$$typeof:yR,_payload:{_status:-1,_result:t},_init:wR}};be.memo=function(t,e){return{$$typeof:gR,type:t,compare:e===void 0?null:e}};be.startTransition=function(t){var e=eh.transition;eh.transition={};try{t()}finally{eh.transition=e}};be.unstable_act=sT;be.useCallback=function(t,e){return gn.current.useCallback(t,e)};be.useContext=function(t){return gn.current.useContext(t)};be.useDebugValue=function(){};be.useDeferredValue=function(t){return gn.current.useDeferredValue(t)};be.useEffect=function(t,e){return gn.current.useEffect(t,e)};be.useId=function(){return gn.current.useId()};be.useImperativeHandle=function(t,e,n){return gn.current.useImperativeHandle(t,e,n)};be.useInsertionEffect=function(t,e){return gn.current.useInsertionEffect(t,e)};be.useLayoutEffect=function(t,e){return gn.current.useLayoutEffect(t,e)};be.useMemo=function(t,e){return gn.current.useMemo(t,e)};be.useReducer=function(t,e,n){return gn.current.useReducer(t,e,n)};be.useRef=function(t){return gn.current.useRef(t)};be.useState=function(t){return gn.current.useState(t)};be.useSyncExternalStore=function(t,e,n){return gn.current.useSyncExternalStore(t,e,n)};be.useTransition=function(){return gn.current.useTransition()};be.version="18.3.1";YE.exports=be;var M=YE.exports;const fn=aR(M),ER=oR({__proto__:null,default:fn},[M]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var TR=M,SR=Symbol.for("react.element"),AR=Symbol.for("react.fragment"),bR=Object.prototype.hasOwnProperty,PR=TR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,CR={key:!0,ref:!0,__self:!0,__source:!0};function iT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)bR.call(e,r)&&!CR.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:SR,type:t,key:i,ref:o,props:s,_owner:PR.current}}Uf.Fragment=AR;Uf.jsx=iT;Uf.jsxs=iT;QE.exports=Uf;var l=QE.exports,ug={},oT={exports:{}},zn={},aT={exports:{}},lT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,Y){var de=H.length;H.push(Y);e:for(;0<de;){var ge=de-1>>>1,ve=H[ge];if(0<s(ve,Y))H[ge]=Y,H[de]=ve,de=ge;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var Y=H[0],de=H.pop();if(de!==Y){H[0]=de;e:for(var ge=0,ve=H.length,De=ve>>>1;ge<De;){var $e=2*(ge+1)-1,K=H[$e],z=$e+1,he=H[z];if(0>s(K,de))z<ve&&0>s(he,K)?(H[ge]=he,H[z]=de,ge=z):(H[ge]=K,H[$e]=de,ge=$e);else if(z<ve&&0>s(he,de))H[ge]=he,H[z]=de,ge=z;else break e}}return Y}function s(H,Y){var de=H.sortIndex-Y.sortIndex;return de!==0?de:H.id-Y.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],d=[],h=1,f=null,m=3,w=!1,E=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var Y=n(d);Y!==null;){if(Y.callback===null)r(d);else if(Y.startTime<=H)r(d),Y.sortIndex=Y.expirationTime,e(c,Y);else break;Y=n(d)}}function j(H){if(S=!1,_(H),!E)if(n(c)!==null)E=!0,ne(k);else{var Y=n(d);Y!==null&&Ie(j,Y.startTime-H)}}function k(H,Y){E=!1,S&&(S=!1,I(y),y=-1),w=!0;var de=m;try{for(_(Y),f=n(c);f!==null&&(!(f.expirationTime>Y)||H&&!N());){var ge=f.callback;if(typeof ge=="function"){f.callback=null,m=f.priorityLevel;var ve=ge(f.expirationTime<=Y);Y=t.unstable_now(),typeof ve=="function"?f.callback=ve:f===n(c)&&r(c),_(Y)}else r(c);f=n(c)}if(f!==null)var De=!0;else{var $e=n(d);$e!==null&&Ie(j,$e.startTime-Y),De=!1}return De}finally{f=null,m=de,w=!1}}var R=!1,x=null,y=-1,T=5,b=-1;function N(){return!(t.unstable_now()-b<T)}function D(){if(x!==null){var H=t.unstable_now();b=H;var Y=!0;try{Y=x(!0,H)}finally{Y?C():(R=!1,x=null)}}else R=!1}var C;if(typeof v=="function")C=function(){v(D)};else if(typeof MessageChannel<"u"){var B=new MessageChannel,te=B.port2;B.port1.onmessage=D,C=function(){te.postMessage(null)}}else C=function(){A(D,0)};function ne(H){x=H,R||(R=!0,C())}function Ie(H,Y){y=A(function(){H(t.unstable_now())},Y)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){E||w||(E=!0,ne(k))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(m){case 1:case 2:case 3:var Y=3;break;default:Y=m}var de=m;m=Y;try{return H()}finally{m=de}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,Y){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var de=m;m=H;try{return Y()}finally{m=de}},t.unstable_scheduleCallback=function(H,Y,de){var ge=t.unstable_now();switch(typeof de=="object"&&de!==null?(de=de.delay,de=typeof de=="number"&&0<de?ge+de:ge):de=ge,H){case 1:var ve=-1;break;case 2:ve=250;break;case 5:ve=1073741823;break;case 4:ve=1e4;break;default:ve=5e3}return ve=de+ve,H={id:h++,callback:Y,priorityLevel:H,startTime:de,expirationTime:ve,sortIndex:-1},de>ge?(H.sortIndex=de,e(d,H),n(c)===null&&H===n(d)&&(S?(I(y),y=-1):S=!0,Ie(j,de-ge))):(H.sortIndex=ve,e(c,H),E||w||(E=!0,ne(k))),H},t.unstable_shouldYield=N,t.unstable_wrapCallback=function(H){var Y=m;return function(){var de=m;m=Y;try{return H.apply(this,arguments)}finally{m=de}}}})(lT);aT.exports=lT;var kR=aT.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var RR=M,Ln=kR;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var cT=new Set,Mc={};function jo(t,e){ja(t,e),ja(t+"Capture",e)}function ja(t,e){for(Mc[t]=e,t=0;t<e.length;t++)cT.add(e[t])}var os=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),dg=Object.prototype.hasOwnProperty,jR=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,A_={},b_={};function NR(t){return dg.call(b_,t)?!0:dg.call(A_,t)?!1:jR.test(t)?b_[t]=!0:(A_[t]=!0,!1)}function DR(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function $R(t,e,n,r){if(e===null||typeof e>"u"||DR(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function yn(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Qt[t]=new yn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Qt[e]=new yn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Qt[t]=new yn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Qt[t]=new yn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Qt[t]=new yn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Qt[t]=new yn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Qt[t]=new yn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Qt[t]=new yn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Qt[t]=new yn(t,5,!1,t.toLowerCase(),null,!1,!1)});var sv=/[\-:]([a-z])/g;function iv(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(sv,iv);Qt[e]=new yn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(sv,iv);Qt[e]=new yn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(sv,iv);Qt[e]=new yn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Qt[t]=new yn(t,1,!1,t.toLowerCase(),null,!1,!1)});Qt.xlinkHref=new yn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Qt[t]=new yn(t,1,!1,t.toLowerCase(),null,!0,!0)});function ov(t,e,n,r){var s=Qt.hasOwnProperty(e)?Qt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&($R(e,n,s,r)&&(n=null),r||s===null?NR(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var ms=RR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,cd=Symbol.for("react.element"),aa=Symbol.for("react.portal"),la=Symbol.for("react.fragment"),av=Symbol.for("react.strict_mode"),hg=Symbol.for("react.profiler"),uT=Symbol.for("react.provider"),dT=Symbol.for("react.context"),lv=Symbol.for("react.forward_ref"),fg=Symbol.for("react.suspense"),pg=Symbol.for("react.suspense_list"),cv=Symbol.for("react.memo"),Vs=Symbol.for("react.lazy"),hT=Symbol.for("react.offscreen"),P_=Symbol.iterator;function Ul(t){return t===null||typeof t!="object"?null:(t=P_&&t[P_]||t["@@iterator"],typeof t=="function"?t:null)}var ft=Object.assign,nm;function rc(t){if(nm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);nm=e&&e[1]||""}return`
`+nm+t}var rm=!1;function sm(t,e){if(!t||rm)return"";rm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{rm=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?rc(t):""}function MR(t){switch(t.tag){case 5:return rc(t.type);case 16:return rc("Lazy");case 13:return rc("Suspense");case 19:return rc("SuspenseList");case 0:case 2:case 15:return t=sm(t.type,!1),t;case 11:return t=sm(t.type.render,!1),t;case 1:return t=sm(t.type,!0),t;default:return""}}function mg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case la:return"Fragment";case aa:return"Portal";case hg:return"Profiler";case av:return"StrictMode";case fg:return"Suspense";case pg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case dT:return(t.displayName||"Context")+".Consumer";case uT:return(t._context.displayName||"Context")+".Provider";case lv:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case cv:return e=t.displayName||null,e!==null?e:mg(t.type)||"Memo";case Vs:e=t._payload,t=t._init;try{return mg(t(e))}catch{}}return null}function VR(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return mg(e);case 8:return e===av?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function yi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function fT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function OR(t){var e=fT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ud(t){t._valueTracker||(t._valueTracker=OR(t))}function pT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=fT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Nh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function gg(t,e){var n=e.checked;return ft({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function C_(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=yi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function mT(t,e){e=e.checked,e!=null&&ov(t,"checked",e,!1)}function yg(t,e){mT(t,e);var n=yi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?vg(t,e.type,n):e.hasOwnProperty("defaultValue")&&vg(t,e.type,yi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function k_(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function vg(t,e,n){(e!=="number"||Nh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var sc=Array.isArray;function wa(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+yi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function xg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return ft({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function R_(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(sc(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:yi(n)}}function gT(t,e){var n=yi(e.value),r=yi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function j_(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function yT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _g(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?yT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var dd,vT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(dd=dd||document.createElement("div"),dd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=dd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Vc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var pc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},LR=["Webkit","ms","Moz","O"];Object.keys(pc).forEach(function(t){LR.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),pc[e]=pc[t]})});function xT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||pc.hasOwnProperty(t)&&pc[t]?(""+e).trim():e+"px"}function _T(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=xT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var FR=ft({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function wg(t,e){if(e){if(FR[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function Ig(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Eg=null;function uv(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Tg=null,Ia=null,Ea=null;function N_(t){if(t=Iu(t)){if(typeof Tg!="function")throw Error(q(280));var e=t.stateNode;e&&(e=qf(e),Tg(t.stateNode,t.type,e))}}function wT(t){Ia?Ea?Ea.push(t):Ea=[t]:Ia=t}function IT(){if(Ia){var t=Ia,e=Ea;if(Ea=Ia=null,N_(t),e)for(t=0;t<e.length;t++)N_(e[t])}}function ET(t,e){return t(e)}function TT(){}var im=!1;function ST(t,e,n){if(im)return t(e,n);im=!0;try{return ET(t,e,n)}finally{im=!1,(Ia!==null||Ea!==null)&&(TT(),IT())}}function Oc(t,e){var n=t.stateNode;if(n===null)return null;var r=qf(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var Sg=!1;if(os)try{var Bl={};Object.defineProperty(Bl,"passive",{get:function(){Sg=!0}}),window.addEventListener("test",Bl,Bl),window.removeEventListener("test",Bl,Bl)}catch{Sg=!1}function zR(t,e,n,r,s,i,o,a,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var mc=!1,Dh=null,$h=!1,Ag=null,UR={onError:function(t){mc=!0,Dh=t}};function BR(t,e,n,r,s,i,o,a,c){mc=!1,Dh=null,zR.apply(UR,arguments)}function GR(t,e,n,r,s,i,o,a,c){if(BR.apply(this,arguments),mc){if(mc){var d=Dh;mc=!1,Dh=null}else throw Error(q(198));$h||($h=!0,Ag=d)}}function No(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function AT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function D_(t){if(No(t)!==t)throw Error(q(188))}function WR(t){var e=t.alternate;if(!e){if(e=No(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return D_(s),t;if(i===r)return D_(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function bT(t){return t=WR(t),t!==null?PT(t):null}function PT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=PT(t);if(e!==null)return e;t=t.sibling}return null}var CT=Ln.unstable_scheduleCallback,$_=Ln.unstable_cancelCallback,HR=Ln.unstable_shouldYield,qR=Ln.unstable_requestPaint,vt=Ln.unstable_now,KR=Ln.unstable_getCurrentPriorityLevel,dv=Ln.unstable_ImmediatePriority,kT=Ln.unstable_UserBlockingPriority,Mh=Ln.unstable_NormalPriority,QR=Ln.unstable_LowPriority,RT=Ln.unstable_IdlePriority,Bf=null,Mr=null;function YR(t){if(Mr&&typeof Mr.onCommitFiberRoot=="function")try{Mr.onCommitFiberRoot(Bf,t,void 0,(t.current.flags&128)===128)}catch{}}var fr=Math.clz32?Math.clz32:ZR,JR=Math.log,XR=Math.LN2;function ZR(t){return t>>>=0,t===0?32:31-(JR(t)/XR|0)|0}var hd=64,fd=4194304;function ic(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Vh(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=ic(a):(i&=o,i!==0&&(r=ic(i)))}else o=n&~s,o!==0?r=ic(o):i!==0&&(r=ic(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-fr(e),s=1<<n,r|=t[n],e&=~s;return r}function e2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function t2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-fr(i),a=1<<o,c=s[o];c===-1?(!(a&n)||a&r)&&(s[o]=e2(a,e)):c<=e&&(t.expiredLanes|=a),i&=~a}}function bg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function jT(){var t=hd;return hd<<=1,!(hd&4194240)&&(hd=64),t}function om(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function _u(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-fr(e),t[e]=n}function n2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-fr(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function hv(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-fr(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var We=0;function NT(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var DT,fv,$T,MT,VT,Pg=!1,pd=[],ti=null,ni=null,ri=null,Lc=new Map,Fc=new Map,Fs=[],r2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function M_(t,e){switch(t){case"focusin":case"focusout":ti=null;break;case"dragenter":case"dragleave":ni=null;break;case"mouseover":case"mouseout":ri=null;break;case"pointerover":case"pointerout":Lc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Fc.delete(e.pointerId)}}function Gl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Iu(e),e!==null&&fv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function s2(t,e,n,r,s){switch(e){case"focusin":return ti=Gl(ti,t,e,n,r,s),!0;case"dragenter":return ni=Gl(ni,t,e,n,r,s),!0;case"mouseover":return ri=Gl(ri,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Lc.set(i,Gl(Lc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Fc.set(i,Gl(Fc.get(i)||null,t,e,n,r,s)),!0}return!1}function OT(t){var e=Xi(t.target);if(e!==null){var n=No(e);if(n!==null){if(e=n.tag,e===13){if(e=AT(n),e!==null){t.blockedOn=e,VT(t.priority,function(){$T(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function th(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Cg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Eg=r,n.target.dispatchEvent(r),Eg=null}else return e=Iu(n),e!==null&&fv(e),t.blockedOn=n,!1;e.shift()}return!0}function V_(t,e,n){th(t)&&n.delete(e)}function i2(){Pg=!1,ti!==null&&th(ti)&&(ti=null),ni!==null&&th(ni)&&(ni=null),ri!==null&&th(ri)&&(ri=null),Lc.forEach(V_),Fc.forEach(V_)}function Wl(t,e){t.blockedOn===e&&(t.blockedOn=null,Pg||(Pg=!0,Ln.unstable_scheduleCallback(Ln.unstable_NormalPriority,i2)))}function zc(t){function e(s){return Wl(s,t)}if(0<pd.length){Wl(pd[0],t);for(var n=1;n<pd.length;n++){var r=pd[n];r.blockedOn===t&&(r.blockedOn=null)}}for(ti!==null&&Wl(ti,t),ni!==null&&Wl(ni,t),ri!==null&&Wl(ri,t),Lc.forEach(e),Fc.forEach(e),n=0;n<Fs.length;n++)r=Fs[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Fs.length&&(n=Fs[0],n.blockedOn===null);)OT(n),n.blockedOn===null&&Fs.shift()}var Ta=ms.ReactCurrentBatchConfig,Oh=!0;function o2(t,e,n,r){var s=We,i=Ta.transition;Ta.transition=null;try{We=1,pv(t,e,n,r)}finally{We=s,Ta.transition=i}}function a2(t,e,n,r){var s=We,i=Ta.transition;Ta.transition=null;try{We=4,pv(t,e,n,r)}finally{We=s,Ta.transition=i}}function pv(t,e,n,r){if(Oh){var s=Cg(t,e,n,r);if(s===null)gm(t,e,r,Lh,n),M_(t,r);else if(s2(s,t,e,n,r))r.stopPropagation();else if(M_(t,r),e&4&&-1<r2.indexOf(t)){for(;s!==null;){var i=Iu(s);if(i!==null&&DT(i),i=Cg(t,e,n,r),i===null&&gm(t,e,r,Lh,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else gm(t,e,r,null,n)}}var Lh=null;function Cg(t,e,n,r){if(Lh=null,t=uv(r),t=Xi(t),t!==null)if(e=No(t),e===null)t=null;else if(n=e.tag,n===13){if(t=AT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Lh=t,null}function LT(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(KR()){case dv:return 1;case kT:return 4;case Mh:case QR:return 16;case RT:return 536870912;default:return 16}default:return 16}}var Hs=null,mv=null,nh=null;function FT(){if(nh)return nh;var t,e=mv,n=e.length,r,s="value"in Hs?Hs.value:Hs.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return nh=s.slice(t,1<r?1-r:void 0)}function rh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function md(){return!0}function O_(){return!1}function Un(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?md:O_,this.isPropagationStopped=O_,this}return ft(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=md)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=md)},persist:function(){},isPersistent:md}),e}var dl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},gv=Un(dl),wu=ft({},dl,{view:0,detail:0}),l2=Un(wu),am,lm,Hl,Gf=ft({},wu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:yv,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Hl&&(Hl&&t.type==="mousemove"?(am=t.screenX-Hl.screenX,lm=t.screenY-Hl.screenY):lm=am=0,Hl=t),am)},movementY:function(t){return"movementY"in t?t.movementY:lm}}),L_=Un(Gf),c2=ft({},Gf,{dataTransfer:0}),u2=Un(c2),d2=ft({},wu,{relatedTarget:0}),cm=Un(d2),h2=ft({},dl,{animationName:0,elapsedTime:0,pseudoElement:0}),f2=Un(h2),p2=ft({},dl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),m2=Un(p2),g2=ft({},dl,{data:0}),F_=Un(g2),y2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},v2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},x2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function _2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=x2[t])?!!e[t]:!1}function yv(){return _2}var w2=ft({},wu,{key:function(t){if(t.key){var e=y2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=rh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?v2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:yv,charCode:function(t){return t.type==="keypress"?rh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?rh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),I2=Un(w2),E2=ft({},Gf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),z_=Un(E2),T2=ft({},wu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:yv}),S2=Un(T2),A2=ft({},dl,{propertyName:0,elapsedTime:0,pseudoElement:0}),b2=Un(A2),P2=ft({},Gf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),C2=Un(P2),k2=[9,13,27,32],vv=os&&"CompositionEvent"in window,gc=null;os&&"documentMode"in document&&(gc=document.documentMode);var R2=os&&"TextEvent"in window&&!gc,zT=os&&(!vv||gc&&8<gc&&11>=gc),U_=" ",B_=!1;function UT(t,e){switch(t){case"keyup":return k2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function BT(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ca=!1;function j2(t,e){switch(t){case"compositionend":return BT(e);case"keypress":return e.which!==32?null:(B_=!0,U_);case"textInput":return t=e.data,t===U_&&B_?null:t;default:return null}}function N2(t,e){if(ca)return t==="compositionend"||!vv&&UT(t,e)?(t=FT(),nh=mv=Hs=null,ca=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return zT&&e.locale!=="ko"?null:e.data;default:return null}}var D2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function G_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!D2[t.type]:e==="textarea"}function GT(t,e,n,r){wT(r),e=Fh(e,"onChange"),0<e.length&&(n=new gv("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var yc=null,Uc=null;function $2(t){tS(t,0)}function Wf(t){var e=ha(t);if(pT(e))return t}function M2(t,e){if(t==="change")return e}var WT=!1;if(os){var um;if(os){var dm="oninput"in document;if(!dm){var W_=document.createElement("div");W_.setAttribute("oninput","return;"),dm=typeof W_.oninput=="function"}um=dm}else um=!1;WT=um&&(!document.documentMode||9<document.documentMode)}function H_(){yc&&(yc.detachEvent("onpropertychange",HT),Uc=yc=null)}function HT(t){if(t.propertyName==="value"&&Wf(Uc)){var e=[];GT(e,Uc,t,uv(t)),ST($2,e)}}function V2(t,e,n){t==="focusin"?(H_(),yc=e,Uc=n,yc.attachEvent("onpropertychange",HT)):t==="focusout"&&H_()}function O2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wf(Uc)}function L2(t,e){if(t==="click")return Wf(e)}function F2(t,e){if(t==="input"||t==="change")return Wf(e)}function z2(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var yr=typeof Object.is=="function"?Object.is:z2;function Bc(t,e){if(yr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!dg.call(e,s)||!yr(t[s],e[s]))return!1}return!0}function q_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function K_(t,e){var n=q_(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=q_(n)}}function qT(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?qT(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function KT(){for(var t=window,e=Nh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Nh(t.document)}return e}function xv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function U2(t){var e=KT(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&qT(n.ownerDocument.documentElement,n)){if(r!==null&&xv(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=K_(n,i);var o=K_(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var B2=os&&"documentMode"in document&&11>=document.documentMode,ua=null,kg=null,vc=null,Rg=!1;function Q_(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Rg||ua==null||ua!==Nh(r)||(r=ua,"selectionStart"in r&&xv(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),vc&&Bc(vc,r)||(vc=r,r=Fh(kg,"onSelect"),0<r.length&&(e=new gv("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=ua)))}function gd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var da={animationend:gd("Animation","AnimationEnd"),animationiteration:gd("Animation","AnimationIteration"),animationstart:gd("Animation","AnimationStart"),transitionend:gd("Transition","TransitionEnd")},hm={},QT={};os&&(QT=document.createElement("div").style,"AnimationEvent"in window||(delete da.animationend.animation,delete da.animationiteration.animation,delete da.animationstart.animation),"TransitionEvent"in window||delete da.transitionend.transition);function Hf(t){if(hm[t])return hm[t];if(!da[t])return t;var e=da[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in QT)return hm[t]=e[n];return t}var YT=Hf("animationend"),JT=Hf("animationiteration"),XT=Hf("animationstart"),ZT=Hf("transitionend"),eS=new Map,Y_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ei(t,e){eS.set(t,e),jo(e,[t])}for(var fm=0;fm<Y_.length;fm++){var pm=Y_[fm],G2=pm.toLowerCase(),W2=pm[0].toUpperCase()+pm.slice(1);Ei(G2,"on"+W2)}Ei(YT,"onAnimationEnd");Ei(JT,"onAnimationIteration");Ei(XT,"onAnimationStart");Ei("dblclick","onDoubleClick");Ei("focusin","onFocus");Ei("focusout","onBlur");Ei(ZT,"onTransitionEnd");ja("onMouseEnter",["mouseout","mouseover"]);ja("onMouseLeave",["mouseout","mouseover"]);ja("onPointerEnter",["pointerout","pointerover"]);ja("onPointerLeave",["pointerout","pointerover"]);jo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));jo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));jo("onBeforeInput",["compositionend","keypress","textInput","paste"]);jo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));jo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),H2=new Set("cancel close invalid load scroll toggle".split(" ").concat(oc));function J_(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,GR(r,e,void 0,t),t.currentTarget=null}function tS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==i&&s.isPropagationStopped())break e;J_(s,a,d),i=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,d=a.currentTarget,a=a.listener,c!==i&&s.isPropagationStopped())break e;J_(s,a,d),i=c}}}if($h)throw t=Ag,$h=!1,Ag=null,t}function tt(t,e){var n=e[Mg];n===void 0&&(n=e[Mg]=new Set);var r=t+"__bubble";n.has(r)||(nS(e,t,2,!1),n.add(r))}function mm(t,e,n){var r=0;e&&(r|=4),nS(n,t,r,e)}var yd="_reactListening"+Math.random().toString(36).slice(2);function Gc(t){if(!t[yd]){t[yd]=!0,cT.forEach(function(n){n!=="selectionchange"&&(H2.has(n)||mm(n,!1,t),mm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[yd]||(e[yd]=!0,mm("selectionchange",!1,e))}}function nS(t,e,n,r){switch(LT(e)){case 1:var s=o2;break;case 4:s=a2;break;default:s=pv}n=s.bind(null,e,n,t),s=void 0,!Sg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function gm(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Xi(a),o===null)return;if(c=o.tag,c===5||c===6){r=i=o;continue e}a=a.parentNode}}r=r.return}ST(function(){var d=i,h=uv(n),f=[];e:{var m=eS.get(t);if(m!==void 0){var w=gv,E=t;switch(t){case"keypress":if(rh(n)===0)break e;case"keydown":case"keyup":w=I2;break;case"focusin":E="focus",w=cm;break;case"focusout":E="blur",w=cm;break;case"beforeblur":case"afterblur":w=cm;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=L_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=u2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=S2;break;case YT:case JT:case XT:w=f2;break;case ZT:w=b2;break;case"scroll":w=l2;break;case"wheel":w=C2;break;case"copy":case"cut":case"paste":w=m2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=z_}var S=(e&4)!==0,A=!S&&t==="scroll",I=S?m!==null?m+"Capture":null:m;S=[];for(var v=d,_;v!==null;){_=v;var j=_.stateNode;if(_.tag===5&&j!==null&&(_=j,I!==null&&(j=Oc(v,I),j!=null&&S.push(Wc(v,j,_)))),A)break;v=v.return}0<S.length&&(m=new w(m,E,null,n,h),f.push({event:m,listeners:S}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",w=t==="mouseout"||t==="pointerout",m&&n!==Eg&&(E=n.relatedTarget||n.fromElement)&&(Xi(E)||E[as]))break e;if((w||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,w?(E=n.relatedTarget||n.toElement,w=d,E=E?Xi(E):null,E!==null&&(A=No(E),E!==A||E.tag!==5&&E.tag!==6)&&(E=null)):(w=null,E=d),w!==E)){if(S=L_,j="onMouseLeave",I="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(S=z_,j="onPointerLeave",I="onPointerEnter",v="pointer"),A=w==null?m:ha(w),_=E==null?m:ha(E),m=new S(j,v+"leave",w,n,h),m.target=A,m.relatedTarget=_,j=null,Xi(h)===d&&(S=new S(I,v+"enter",E,n,h),S.target=_,S.relatedTarget=A,j=S),A=j,w&&E)t:{for(S=w,I=E,v=0,_=S;_;_=Go(_))v++;for(_=0,j=I;j;j=Go(j))_++;for(;0<v-_;)S=Go(S),v--;for(;0<_-v;)I=Go(I),_--;for(;v--;){if(S===I||I!==null&&S===I.alternate)break t;S=Go(S),I=Go(I)}S=null}else S=null;w!==null&&X_(f,m,w,S,!1),E!==null&&A!==null&&X_(f,A,E,S,!0)}}e:{if(m=d?ha(d):window,w=m.nodeName&&m.nodeName.toLowerCase(),w==="select"||w==="input"&&m.type==="file")var k=M2;else if(G_(m))if(WT)k=F2;else{k=O2;var R=V2}else(w=m.nodeName)&&w.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(k=L2);if(k&&(k=k(t,d))){GT(f,k,n,h);break e}R&&R(t,m,d),t==="focusout"&&(R=m._wrapperState)&&R.controlled&&m.type==="number"&&vg(m,"number",m.value)}switch(R=d?ha(d):window,t){case"focusin":(G_(R)||R.contentEditable==="true")&&(ua=R,kg=d,vc=null);break;case"focusout":vc=kg=ua=null;break;case"mousedown":Rg=!0;break;case"contextmenu":case"mouseup":case"dragend":Rg=!1,Q_(f,n,h);break;case"selectionchange":if(B2)break;case"keydown":case"keyup":Q_(f,n,h)}var x;if(vv)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else ca?UT(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(zT&&n.locale!=="ko"&&(ca||y!=="onCompositionStart"?y==="onCompositionEnd"&&ca&&(x=FT()):(Hs=h,mv="value"in Hs?Hs.value:Hs.textContent,ca=!0)),R=Fh(d,y),0<R.length&&(y=new F_(y,t,null,n,h),f.push({event:y,listeners:R}),x?y.data=x:(x=BT(n),x!==null&&(y.data=x)))),(x=R2?j2(t,n):N2(t,n))&&(d=Fh(d,"onBeforeInput"),0<d.length&&(h=new F_("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=x))}tS(f,e)})}function Wc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Fh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Oc(t,n),i!=null&&r.unshift(Wc(t,i,s)),i=Oc(t,e),i!=null&&r.push(Wc(t,i,s))),t=t.return}return r}function Go(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function X_(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,s?(c=Oc(n,i),c!=null&&o.unshift(Wc(n,c,a))):s||(c=Oc(n,i),c!=null&&o.push(Wc(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var q2=/\r\n?/g,K2=/\u0000|\uFFFD/g;function Z_(t){return(typeof t=="string"?t:""+t).replace(q2,`
`).replace(K2,"")}function vd(t,e,n){if(e=Z_(e),Z_(t)!==e&&n)throw Error(q(425))}function zh(){}var jg=null,Ng=null;function Dg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $g=typeof setTimeout=="function"?setTimeout:void 0,Q2=typeof clearTimeout=="function"?clearTimeout:void 0,ew=typeof Promise=="function"?Promise:void 0,Y2=typeof queueMicrotask=="function"?queueMicrotask:typeof ew<"u"?function(t){return ew.resolve(null).then(t).catch(J2)}:$g;function J2(t){setTimeout(function(){throw t})}function ym(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),zc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);zc(e)}function si(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function tw(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var hl=Math.random().toString(36).slice(2),Rr="__reactFiber$"+hl,Hc="__reactProps$"+hl,as="__reactContainer$"+hl,Mg="__reactEvents$"+hl,X2="__reactListeners$"+hl,Z2="__reactHandles$"+hl;function Xi(t){var e=t[Rr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[as]||n[Rr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=tw(t);t!==null;){if(n=t[Rr])return n;t=tw(t)}return e}t=n,n=t.parentNode}return null}function Iu(t){return t=t[Rr]||t[as],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ha(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function qf(t){return t[Hc]||null}var Vg=[],fa=-1;function Ti(t){return{current:t}}function rt(t){0>fa||(t.current=Vg[fa],Vg[fa]=null,fa--)}function Je(t,e){fa++,Vg[fa]=t.current,t.current=e}var vi={},an=Ti(vi),En=Ti(!1),ho=vi;function Na(t,e){var n=t.type.contextTypes;if(!n)return vi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Tn(t){return t=t.childContextTypes,t!=null}function Uh(){rt(En),rt(an)}function nw(t,e,n){if(an.current!==vi)throw Error(q(168));Je(an,e),Je(En,n)}function rS(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,VR(t)||"Unknown",s));return ft({},n,r)}function Bh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||vi,ho=an.current,Je(an,t),Je(En,En.current),!0}function rw(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=rS(t,e,ho),r.__reactInternalMemoizedMergedChildContext=t,rt(En),rt(an),Je(an,t)):rt(En),Je(En,n)}var qr=null,Kf=!1,vm=!1;function sS(t){qr===null?qr=[t]:qr.push(t)}function ej(t){Kf=!0,sS(t)}function Si(){if(!vm&&qr!==null){vm=!0;var t=0,e=We;try{var n=qr;for(We=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}qr=null,Kf=!1}catch(s){throw qr!==null&&(qr=qr.slice(t+1)),CT(dv,Si),s}finally{We=e,vm=!1}}return null}var pa=[],ma=0,Gh=null,Wh=0,Kn=[],Qn=0,fo=null,Yr=1,Jr="";function Ui(t,e){pa[ma++]=Wh,pa[ma++]=Gh,Gh=t,Wh=e}function iS(t,e,n){Kn[Qn++]=Yr,Kn[Qn++]=Jr,Kn[Qn++]=fo,fo=t;var r=Yr;t=Jr;var s=32-fr(r)-1;r&=~(1<<s),n+=1;var i=32-fr(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Yr=1<<32-fr(e)+s|n<<s|r,Jr=i+t}else Yr=1<<i|n<<s|r,Jr=t}function _v(t){t.return!==null&&(Ui(t,1),iS(t,1,0))}function wv(t){for(;t===Gh;)Gh=pa[--ma],pa[ma]=null,Wh=pa[--ma],pa[ma]=null;for(;t===fo;)fo=Kn[--Qn],Kn[Qn]=null,Jr=Kn[--Qn],Kn[Qn]=null,Yr=Kn[--Qn],Kn[Qn]=null}var Vn=null,$n=null,ot=!1,ur=null;function oS(t,e){var n=Yn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function sw(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Vn=t,$n=si(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Vn=t,$n=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=fo!==null?{id:Yr,overflow:Jr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Yn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Vn=t,$n=null,!0):!1;default:return!1}}function Og(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Lg(t){if(ot){var e=$n;if(e){var n=e;if(!sw(t,e)){if(Og(t))throw Error(q(418));e=si(n.nextSibling);var r=Vn;e&&sw(t,e)?oS(r,n):(t.flags=t.flags&-4097|2,ot=!1,Vn=t)}}else{if(Og(t))throw Error(q(418));t.flags=t.flags&-4097|2,ot=!1,Vn=t}}}function iw(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Vn=t}function xd(t){if(t!==Vn)return!1;if(!ot)return iw(t),ot=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Dg(t.type,t.memoizedProps)),e&&(e=$n)){if(Og(t))throw aS(),Error(q(418));for(;e;)oS(t,e),e=si(e.nextSibling)}if(iw(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){$n=si(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}$n=null}}else $n=Vn?si(t.stateNode.nextSibling):null;return!0}function aS(){for(var t=$n;t;)t=si(t.nextSibling)}function Da(){$n=Vn=null,ot=!1}function Iv(t){ur===null?ur=[t]:ur.push(t)}var tj=ms.ReactCurrentBatchConfig;function ql(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function _d(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function ow(t){var e=t._init;return e(t._payload)}function lS(t){function e(I,v){if(t){var _=I.deletions;_===null?(I.deletions=[v],I.flags|=16):_.push(v)}}function n(I,v){if(!t)return null;for(;v!==null;)e(I,v),v=v.sibling;return null}function r(I,v){for(I=new Map;v!==null;)v.key!==null?I.set(v.key,v):I.set(v.index,v),v=v.sibling;return I}function s(I,v){return I=li(I,v),I.index=0,I.sibling=null,I}function i(I,v,_){return I.index=_,t?(_=I.alternate,_!==null?(_=_.index,_<v?(I.flags|=2,v):_):(I.flags|=2,v)):(I.flags|=1048576,v)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,v,_,j){return v===null||v.tag!==6?(v=Sm(_,I.mode,j),v.return=I,v):(v=s(v,_),v.return=I,v)}function c(I,v,_,j){var k=_.type;return k===la?h(I,v,_.props.children,j,_.key):v!==null&&(v.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Vs&&ow(k)===v.type)?(j=s(v,_.props),j.ref=ql(I,v,_),j.return=I,j):(j=uh(_.type,_.key,_.props,null,I.mode,j),j.ref=ql(I,v,_),j.return=I,j)}function d(I,v,_,j){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=Am(_,I.mode,j),v.return=I,v):(v=s(v,_.children||[]),v.return=I,v)}function h(I,v,_,j,k){return v===null||v.tag!==7?(v=oo(_,I.mode,j,k),v.return=I,v):(v=s(v,_),v.return=I,v)}function f(I,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Sm(""+v,I.mode,_),v.return=I,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case cd:return _=uh(v.type,v.key,v.props,null,I.mode,_),_.ref=ql(I,null,v),_.return=I,_;case aa:return v=Am(v,I.mode,_),v.return=I,v;case Vs:var j=v._init;return f(I,j(v._payload),_)}if(sc(v)||Ul(v))return v=oo(v,I.mode,_,null),v.return=I,v;_d(I,v)}return null}function m(I,v,_,j){var k=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return k!==null?null:a(I,v,""+_,j);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case cd:return _.key===k?c(I,v,_,j):null;case aa:return _.key===k?d(I,v,_,j):null;case Vs:return k=_._init,m(I,v,k(_._payload),j)}if(sc(_)||Ul(_))return k!==null?null:h(I,v,_,j,null);_d(I,_)}return null}function w(I,v,_,j,k){if(typeof j=="string"&&j!==""||typeof j=="number")return I=I.get(_)||null,a(v,I,""+j,k);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case cd:return I=I.get(j.key===null?_:j.key)||null,c(v,I,j,k);case aa:return I=I.get(j.key===null?_:j.key)||null,d(v,I,j,k);case Vs:var R=j._init;return w(I,v,_,R(j._payload),k)}if(sc(j)||Ul(j))return I=I.get(_)||null,h(v,I,j,k,null);_d(v,j)}return null}function E(I,v,_,j){for(var k=null,R=null,x=v,y=v=0,T=null;x!==null&&y<_.length;y++){x.index>y?(T=x,x=null):T=x.sibling;var b=m(I,x,_[y],j);if(b===null){x===null&&(x=T);break}t&&x&&b.alternate===null&&e(I,x),v=i(b,v,y),R===null?k=b:R.sibling=b,R=b,x=T}if(y===_.length)return n(I,x),ot&&Ui(I,y),k;if(x===null){for(;y<_.length;y++)x=f(I,_[y],j),x!==null&&(v=i(x,v,y),R===null?k=x:R.sibling=x,R=x);return ot&&Ui(I,y),k}for(x=r(I,x);y<_.length;y++)T=w(x,I,y,_[y],j),T!==null&&(t&&T.alternate!==null&&x.delete(T.key===null?y:T.key),v=i(T,v,y),R===null?k=T:R.sibling=T,R=T);return t&&x.forEach(function(N){return e(I,N)}),ot&&Ui(I,y),k}function S(I,v,_,j){var k=Ul(_);if(typeof k!="function")throw Error(q(150));if(_=k.call(_),_==null)throw Error(q(151));for(var R=k=null,x=v,y=v=0,T=null,b=_.next();x!==null&&!b.done;y++,b=_.next()){x.index>y?(T=x,x=null):T=x.sibling;var N=m(I,x,b.value,j);if(N===null){x===null&&(x=T);break}t&&x&&N.alternate===null&&e(I,x),v=i(N,v,y),R===null?k=N:R.sibling=N,R=N,x=T}if(b.done)return n(I,x),ot&&Ui(I,y),k;if(x===null){for(;!b.done;y++,b=_.next())b=f(I,b.value,j),b!==null&&(v=i(b,v,y),R===null?k=b:R.sibling=b,R=b);return ot&&Ui(I,y),k}for(x=r(I,x);!b.done;y++,b=_.next())b=w(x,I,y,b.value,j),b!==null&&(t&&b.alternate!==null&&x.delete(b.key===null?y:b.key),v=i(b,v,y),R===null?k=b:R.sibling=b,R=b);return t&&x.forEach(function(D){return e(I,D)}),ot&&Ui(I,y),k}function A(I,v,_,j){if(typeof _=="object"&&_!==null&&_.type===la&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case cd:e:{for(var k=_.key,R=v;R!==null;){if(R.key===k){if(k=_.type,k===la){if(R.tag===7){n(I,R.sibling),v=s(R,_.props.children),v.return=I,I=v;break e}}else if(R.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===Vs&&ow(k)===R.type){n(I,R.sibling),v=s(R,_.props),v.ref=ql(I,R,_),v.return=I,I=v;break e}n(I,R);break}else e(I,R);R=R.sibling}_.type===la?(v=oo(_.props.children,I.mode,j,_.key),v.return=I,I=v):(j=uh(_.type,_.key,_.props,null,I.mode,j),j.ref=ql(I,v,_),j.return=I,I=j)}return o(I);case aa:e:{for(R=_.key;v!==null;){if(v.key===R)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(I,v.sibling),v=s(v,_.children||[]),v.return=I,I=v;break e}else{n(I,v);break}else e(I,v);v=v.sibling}v=Am(_,I.mode,j),v.return=I,I=v}return o(I);case Vs:return R=_._init,A(I,v,R(_._payload),j)}if(sc(_))return E(I,v,_,j);if(Ul(_))return S(I,v,_,j);_d(I,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(I,v.sibling),v=s(v,_),v.return=I,I=v):(n(I,v),v=Sm(_,I.mode,j),v.return=I,I=v),o(I)):n(I,v)}return A}var $a=lS(!0),cS=lS(!1),Hh=Ti(null),qh=null,ga=null,Ev=null;function Tv(){Ev=ga=qh=null}function Sv(t){var e=Hh.current;rt(Hh),t._currentValue=e}function Fg(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Sa(t,e){qh=t,Ev=ga=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(xn=!0),t.firstContext=null)}function Zn(t){var e=t._currentValue;if(Ev!==t)if(t={context:t,memoizedValue:e,next:null},ga===null){if(qh===null)throw Error(q(308));ga=t,qh.dependencies={lanes:0,firstContext:t}}else ga=ga.next=t;return e}var Zi=null;function Av(t){Zi===null?Zi=[t]:Zi.push(t)}function uS(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Av(e)):(n.next=s.next,s.next=n),e.interleaved=n,ls(t,r)}function ls(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Os=!1;function bv(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function dS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ts(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ii(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,je&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,ls(t,n)}return s=r.interleaved,s===null?(e.next=e,Av(r)):(e.next=s.next,s.next=e),r.interleaved=e,ls(t,n)}function sh(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,hv(t,n)}}function aw(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Kh(t,e,n,r){var s=t.updateQueue;Os=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var c=a,d=c.next;c.next=null,o===null?i=d:o.next=d,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;o=0,h=d=c=null,a=i;do{var m=a.lane,w=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:w,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var E=t,S=a;switch(m=e,w=n,S.tag){case 1:if(E=S.payload,typeof E=="function"){f=E.call(w,f,m);break e}f=E;break e;case 3:E.flags=E.flags&-65537|128;case 0:if(E=S.payload,m=typeof E=="function"?E.call(w,f,m):E,m==null)break e;f=ft({},f,m);break e;case 2:Os=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else w={eventTime:w,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=w,c=f):h=h.next=w,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);mo|=o,t.lanes=o,t.memoizedState=f}}function lw(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var Eu={},Vr=Ti(Eu),qc=Ti(Eu),Kc=Ti(Eu);function eo(t){if(t===Eu)throw Error(q(174));return t}function Pv(t,e){switch(Je(Kc,e),Je(qc,t),Je(Vr,Eu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_g(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=_g(e,t)}rt(Vr),Je(Vr,e)}function Ma(){rt(Vr),rt(qc),rt(Kc)}function hS(t){eo(Kc.current);var e=eo(Vr.current),n=_g(e,t.type);e!==n&&(Je(qc,t),Je(Vr,n))}function Cv(t){qc.current===t&&(rt(Vr),rt(qc))}var lt=Ti(0);function Qh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var xm=[];function kv(){for(var t=0;t<xm.length;t++)xm[t]._workInProgressVersionPrimary=null;xm.length=0}var ih=ms.ReactCurrentDispatcher,_m=ms.ReactCurrentBatchConfig,po=0,ht=null,Rt=null,Ot=null,Yh=!1,xc=!1,Qc=0,nj=0;function Jt(){throw Error(q(321))}function Rv(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!yr(t[n],e[n]))return!1;return!0}function jv(t,e,n,r,s,i){if(po=i,ht=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,ih.current=t===null||t.memoizedState===null?oj:aj,t=n(r,s),xc){i=0;do{if(xc=!1,Qc=0,25<=i)throw Error(q(301));i+=1,Ot=Rt=null,e.updateQueue=null,ih.current=lj,t=n(r,s)}while(xc)}if(ih.current=Jh,e=Rt!==null&&Rt.next!==null,po=0,Ot=Rt=ht=null,Yh=!1,e)throw Error(q(300));return t}function Nv(){var t=Qc!==0;return Qc=0,t}function br(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ot===null?ht.memoizedState=Ot=t:Ot=Ot.next=t,Ot}function er(){if(Rt===null){var t=ht.alternate;t=t!==null?t.memoizedState:null}else t=Rt.next;var e=Ot===null?ht.memoizedState:Ot.next;if(e!==null)Ot=e,Rt=t;else{if(t===null)throw Error(q(310));Rt=t,t={memoizedState:Rt.memoizedState,baseState:Rt.baseState,baseQueue:Rt.baseQueue,queue:Rt.queue,next:null},Ot===null?ht.memoizedState=Ot=t:Ot=Ot.next=t}return Ot}function Yc(t,e){return typeof e=="function"?e(t):e}function wm(t){var e=er(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=Rt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,c=null,d=i;do{var h=d.lane;if((po&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=f,o=r):c=c.next=f,ht.lanes|=h,mo|=h}d=d.next}while(d!==null&&d!==i);c===null?o=r:c.next=a,yr(r,e.memoizedState)||(xn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,ht.lanes|=i,mo|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Im(t){var e=er(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);yr(i,e.memoizedState)||(xn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function fS(){}function pS(t,e){var n=ht,r=er(),s=e(),i=!yr(r.memoizedState,s);if(i&&(r.memoizedState=s,xn=!0),r=r.queue,Dv(yS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||Ot!==null&&Ot.memoizedState.tag&1){if(n.flags|=2048,Jc(9,gS.bind(null,n,r,s,e),void 0,null),zt===null)throw Error(q(349));po&30||mS(n,e,s)}return s}function mS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ht.updateQueue,e===null?(e={lastEffect:null,stores:null},ht.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function gS(t,e,n,r){e.value=n,e.getSnapshot=r,vS(e)&&xS(t)}function yS(t,e,n){return n(function(){vS(e)&&xS(t)})}function vS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!yr(t,n)}catch{return!0}}function xS(t){var e=ls(t,1);e!==null&&pr(e,t,1,-1)}function cw(t){var e=br();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Yc,lastRenderedState:t},e.queue=t,t=t.dispatch=ij.bind(null,ht,t),[e.memoizedState,t]}function Jc(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=ht.updateQueue,e===null?(e={lastEffect:null,stores:null},ht.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function _S(){return er().memoizedState}function oh(t,e,n,r){var s=br();ht.flags|=t,s.memoizedState=Jc(1|e,n,void 0,r===void 0?null:r)}function Qf(t,e,n,r){var s=er();r=r===void 0?null:r;var i=void 0;if(Rt!==null){var o=Rt.memoizedState;if(i=o.destroy,r!==null&&Rv(r,o.deps)){s.memoizedState=Jc(e,n,i,r);return}}ht.flags|=t,s.memoizedState=Jc(1|e,n,i,r)}function uw(t,e){return oh(8390656,8,t,e)}function Dv(t,e){return Qf(2048,8,t,e)}function wS(t,e){return Qf(4,2,t,e)}function IS(t,e){return Qf(4,4,t,e)}function ES(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function TS(t,e,n){return n=n!=null?n.concat([t]):null,Qf(4,4,ES.bind(null,e,t),n)}function $v(){}function SS(t,e){var n=er();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Rv(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function AS(t,e){var n=er();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Rv(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function bS(t,e,n){return po&21?(yr(n,e)||(n=jT(),ht.lanes|=n,mo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,xn=!0),t.memoizedState=n)}function rj(t,e){var n=We;We=n!==0&&4>n?n:4,t(!0);var r=_m.transition;_m.transition={};try{t(!1),e()}finally{We=n,_m.transition=r}}function PS(){return er().memoizedState}function sj(t,e,n){var r=ai(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},CS(t))kS(e,n);else if(n=uS(t,e,n,r),n!==null){var s=mn();pr(n,t,r,s),RS(n,e,r)}}function ij(t,e,n){var r=ai(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(CS(t))kS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,yr(a,o)){var c=e.interleaved;c===null?(s.next=s,Av(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=uS(t,e,s,r),n!==null&&(s=mn(),pr(n,t,r,s),RS(n,e,r))}}function CS(t){var e=t.alternate;return t===ht||e!==null&&e===ht}function kS(t,e){xc=Yh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function RS(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,hv(t,n)}}var Jh={readContext:Zn,useCallback:Jt,useContext:Jt,useEffect:Jt,useImperativeHandle:Jt,useInsertionEffect:Jt,useLayoutEffect:Jt,useMemo:Jt,useReducer:Jt,useRef:Jt,useState:Jt,useDebugValue:Jt,useDeferredValue:Jt,useTransition:Jt,useMutableSource:Jt,useSyncExternalStore:Jt,useId:Jt,unstable_isNewReconciler:!1},oj={readContext:Zn,useCallback:function(t,e){return br().memoizedState=[t,e===void 0?null:e],t},useContext:Zn,useEffect:uw,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,oh(4194308,4,ES.bind(null,e,t),n)},useLayoutEffect:function(t,e){return oh(4194308,4,t,e)},useInsertionEffect:function(t,e){return oh(4,2,t,e)},useMemo:function(t,e){var n=br();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=br();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=sj.bind(null,ht,t),[r.memoizedState,t]},useRef:function(t){var e=br();return t={current:t},e.memoizedState=t},useState:cw,useDebugValue:$v,useDeferredValue:function(t){return br().memoizedState=t},useTransition:function(){var t=cw(!1),e=t[0];return t=rj.bind(null,t[1]),br().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=ht,s=br();if(ot){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),zt===null)throw Error(q(349));po&30||mS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,uw(yS.bind(null,r,i,t),[t]),r.flags|=2048,Jc(9,gS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=br(),e=zt.identifierPrefix;if(ot){var n=Jr,r=Yr;n=(r&~(1<<32-fr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Qc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=nj++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},aj={readContext:Zn,useCallback:SS,useContext:Zn,useEffect:Dv,useImperativeHandle:TS,useInsertionEffect:wS,useLayoutEffect:IS,useMemo:AS,useReducer:wm,useRef:_S,useState:function(){return wm(Yc)},useDebugValue:$v,useDeferredValue:function(t){var e=er();return bS(e,Rt.memoizedState,t)},useTransition:function(){var t=wm(Yc)[0],e=er().memoizedState;return[t,e]},useMutableSource:fS,useSyncExternalStore:pS,useId:PS,unstable_isNewReconciler:!1},lj={readContext:Zn,useCallback:SS,useContext:Zn,useEffect:Dv,useImperativeHandle:TS,useInsertionEffect:wS,useLayoutEffect:IS,useMemo:AS,useReducer:Im,useRef:_S,useState:function(){return Im(Yc)},useDebugValue:$v,useDeferredValue:function(t){var e=er();return Rt===null?e.memoizedState=t:bS(e,Rt.memoizedState,t)},useTransition:function(){var t=Im(Yc)[0],e=er().memoizedState;return[t,e]},useMutableSource:fS,useSyncExternalStore:pS,useId:PS,unstable_isNewReconciler:!1};function or(t,e){if(t&&t.defaultProps){e=ft({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function zg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:ft({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Yf={isMounted:function(t){return(t=t._reactInternals)?No(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=mn(),s=ai(t),i=ts(r,s);i.payload=e,n!=null&&(i.callback=n),e=ii(t,i,s),e!==null&&(pr(e,t,s,r),sh(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=mn(),s=ai(t),i=ts(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=ii(t,i,s),e!==null&&(pr(e,t,s,r),sh(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=mn(),r=ai(t),s=ts(n,r);s.tag=2,e!=null&&(s.callback=e),e=ii(t,s,r),e!==null&&(pr(e,t,r,n),sh(e,t,r))}};function dw(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Bc(n,r)||!Bc(s,i):!0}function jS(t,e,n){var r=!1,s=vi,i=e.contextType;return typeof i=="object"&&i!==null?i=Zn(i):(s=Tn(e)?ho:an.current,r=e.contextTypes,i=(r=r!=null)?Na(t,s):vi),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Yf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function hw(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Yf.enqueueReplaceState(e,e.state,null)}function Ug(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},bv(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Zn(i):(i=Tn(e)?ho:an.current,s.context=Na(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(zg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Yf.enqueueReplaceState(s,s.state,null),Kh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Va(t,e){try{var n="",r=e;do n+=MR(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Em(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Bg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var cj=typeof WeakMap=="function"?WeakMap:Map;function NS(t,e,n){n=ts(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Zh||(Zh=!0,Zg=r),Bg(t,e)},n}function DS(t,e,n){n=ts(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){Bg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Bg(t,e),typeof r!="function"&&(oi===null?oi=new Set([this]):oi.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function fw(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new cj;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=Ej.bind(null,t,e,n),e.then(t,t))}function pw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function mw(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ts(-1,1),e.tag=2,ii(n,e,1))),n.lanes|=1),t)}var uj=ms.ReactCurrentOwner,xn=!1;function un(t,e,n,r){e.child=t===null?cS(e,null,n,r):$a(e,t.child,n,r)}function gw(t,e,n,r,s){n=n.render;var i=e.ref;return Sa(e,s),r=jv(t,e,n,r,i,s),n=Nv(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,cs(t,e,s)):(ot&&n&&_v(e),e.flags|=1,un(t,e,r,s),e.child)}function yw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Bv(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,$S(t,e,i,r,s)):(t=uh(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Bc,n(o,r)&&t.ref===e.ref)return cs(t,e,s)}return e.flags|=1,t=li(i,r),t.ref=e.ref,t.return=e,e.child=t}function $S(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Bc(i,r)&&t.ref===e.ref)if(xn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(xn=!0);else return e.lanes=t.lanes,cs(t,e,s)}return Gg(t,e,n,r,s)}function MS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Je(va,Rn),Rn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Je(va,Rn),Rn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Je(va,Rn),Rn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Je(va,Rn),Rn|=r;return un(t,e,s,n),e.child}function VS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Gg(t,e,n,r,s){var i=Tn(n)?ho:an.current;return i=Na(e,i),Sa(e,s),n=jv(t,e,n,r,i,s),r=Nv(),t!==null&&!xn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,cs(t,e,s)):(ot&&r&&_v(e),e.flags|=1,un(t,e,n,s),e.child)}function vw(t,e,n,r,s){if(Tn(n)){var i=!0;Bh(e)}else i=!1;if(Sa(e,s),e.stateNode===null)ah(t,e),jS(e,n,r),Ug(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Zn(d):(d=Tn(n)?ho:an.current,d=Na(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==d)&&hw(e,o,r,d),Os=!1;var m=e.memoizedState;o.state=m,Kh(e,r,o,s),c=e.memoizedState,a!==r||m!==c||En.current||Os?(typeof h=="function"&&(zg(e,n,h,r),c=e.memoizedState),(a=Os||dw(e,n,a,r,m,c,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,dS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:or(e.type,a),o.props=d,f=e.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Zn(c):(c=Tn(n)?ho:an.current,c=Na(e,c));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==c)&&hw(e,o,r,c),Os=!1,m=e.memoizedState,o.state=m,Kh(e,r,o,s);var E=e.memoizedState;a!==f||m!==E||En.current||Os?(typeof w=="function"&&(zg(e,n,w,r),E=e.memoizedState),(d=Os||dw(e,n,d,r,m,E,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,E,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,E,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=E),o.props=r,o.state=E,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Wg(t,e,n,r,i,s)}function Wg(t,e,n,r,s,i){VS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&rw(e,n,!1),cs(t,e,i);r=e.stateNode,uj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=$a(e,t.child,null,i),e.child=$a(e,null,a,i)):un(t,e,a,i),e.memoizedState=r.state,s&&rw(e,n,!0),e.child}function OS(t){var e=t.stateNode;e.pendingContext?nw(t,e.pendingContext,e.pendingContext!==e.context):e.context&&nw(t,e.context,!1),Pv(t,e.containerInfo)}function xw(t,e,n,r,s){return Da(),Iv(s),e.flags|=256,un(t,e,n,r),e.child}var Hg={dehydrated:null,treeContext:null,retryLane:0};function qg(t){return{baseLanes:t,cachePool:null,transitions:null}}function LS(t,e,n){var r=e.pendingProps,s=lt.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Je(lt,s&1),t===null)return Lg(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Zf(o,r,0,null),t=oo(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=qg(n),e.memoizedState=Hg,t):Mv(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return dj(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=li(s,c),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=li(a,i):(i=oo(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?qg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Hg,r}return i=t.child,t=i.sibling,r=li(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Mv(t,e){return e=Zf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function wd(t,e,n,r){return r!==null&&Iv(r),$a(e,t.child,null,n),t=Mv(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function dj(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Em(Error(q(422))),wd(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Zf({mode:"visible",children:r.children},s,0,null),i=oo(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&$a(e,t.child,null,o),e.child.memoizedState=qg(o),e.memoizedState=Hg,i);if(!(e.mode&1))return wd(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(q(419)),r=Em(i,r,void 0),wd(t,e,o,r)}if(a=(o&t.childLanes)!==0,xn||a){if(r=zt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,ls(t,s),pr(r,t,s,-1))}return Uv(),r=Em(Error(q(421))),wd(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Tj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,$n=si(s.nextSibling),Vn=e,ot=!0,ur=null,t!==null&&(Kn[Qn++]=Yr,Kn[Qn++]=Jr,Kn[Qn++]=fo,Yr=t.id,Jr=t.overflow,fo=e),e=Mv(e,r.children),e.flags|=4096,e)}function _w(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Fg(t.return,e,n)}function Tm(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function FS(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(un(t,e,r.children,n),r=lt.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&_w(t,n,e);else if(t.tag===19)_w(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Je(lt,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Qh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Tm(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Qh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Tm(e,!0,n,null,i);break;case"together":Tm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ah(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function cs(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),mo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=li(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=li(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function hj(t,e,n){switch(e.tag){case 3:OS(e),Da();break;case 5:hS(e);break;case 1:Tn(e.type)&&Bh(e);break;case 4:Pv(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Je(Hh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Je(lt,lt.current&1),e.flags|=128,null):n&e.child.childLanes?LS(t,e,n):(Je(lt,lt.current&1),t=cs(t,e,n),t!==null?t.sibling:null);Je(lt,lt.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return FS(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Je(lt,lt.current),r)break;return null;case 22:case 23:return e.lanes=0,MS(t,e,n)}return cs(t,e,n)}var zS,Kg,US,BS;zS=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Kg=function(){};US=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,eo(Vr.current);var i=null;switch(n){case"input":s=gg(t,s),r=gg(t,r),i=[];break;case"select":s=ft({},s,{value:void 0}),r=ft({},r,{value:void 0}),i=[];break;case"textarea":s=xg(t,s),r=xg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=zh)}wg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Mc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var c=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Mc.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&tt("scroll",t),i||a===c||(i=[])):(i=i||[]).push(d,c))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};BS=function(t,e,n,r){n!==r&&(e.flags|=4)};function Kl(t,e){if(!ot)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Xt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function fj(t,e,n){var r=e.pendingProps;switch(wv(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Xt(e),null;case 1:return Tn(e.type)&&Uh(),Xt(e),null;case 3:return r=e.stateNode,Ma(),rt(En),rt(an),kv(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(xd(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ur!==null&&(ny(ur),ur=null))),Kg(t,e),Xt(e),null;case 5:Cv(e);var s=eo(Kc.current);if(n=e.type,t!==null&&e.stateNode!=null)US(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return Xt(e),null}if(t=eo(Vr.current),xd(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Rr]=e,r[Hc]=i,t=(e.mode&1)!==0,n){case"dialog":tt("cancel",r),tt("close",r);break;case"iframe":case"object":case"embed":tt("load",r);break;case"video":case"audio":for(s=0;s<oc.length;s++)tt(oc[s],r);break;case"source":tt("error",r);break;case"img":case"image":case"link":tt("error",r),tt("load",r);break;case"details":tt("toggle",r);break;case"input":C_(r,i),tt("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},tt("invalid",r);break;case"textarea":R_(r,i),tt("invalid",r)}wg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&vd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&vd(r.textContent,a,t),s=["children",""+a]):Mc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&tt("scroll",r)}switch(n){case"input":ud(r),k_(r,i,!0);break;case"textarea":ud(r),j_(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=zh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=yT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Rr]=e,t[Hc]=r,zS(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ig(n,r),n){case"dialog":tt("cancel",t),tt("close",t),s=r;break;case"iframe":case"object":case"embed":tt("load",t),s=r;break;case"video":case"audio":for(s=0;s<oc.length;s++)tt(oc[s],t);s=r;break;case"source":tt("error",t),s=r;break;case"img":case"image":case"link":tt("error",t),tt("load",t),s=r;break;case"details":tt("toggle",t),s=r;break;case"input":C_(t,r),s=gg(t,r),tt("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=ft({},r,{value:void 0}),tt("invalid",t);break;case"textarea":R_(t,r),s=xg(t,r),tt("invalid",t);break;default:s=r}wg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?_T(t,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&vT(t,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Vc(t,c):typeof c=="number"&&Vc(t,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Mc.hasOwnProperty(i)?c!=null&&i==="onScroll"&&tt("scroll",t):c!=null&&ov(t,i,c,o))}switch(n){case"input":ud(t),k_(t,r,!1);break;case"textarea":ud(t),j_(t);break;case"option":r.value!=null&&t.setAttribute("value",""+yi(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?wa(t,!!r.multiple,i,!1):r.defaultValue!=null&&wa(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=zh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Xt(e),null;case 6:if(t&&e.stateNode!=null)BS(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=eo(Kc.current),eo(Vr.current),xd(e)){if(r=e.stateNode,n=e.memoizedProps,r[Rr]=e,(i=r.nodeValue!==n)&&(t=Vn,t!==null))switch(t.tag){case 3:vd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&vd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Rr]=e,e.stateNode=r}return Xt(e),null;case 13:if(rt(lt),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ot&&$n!==null&&e.mode&1&&!(e.flags&128))aS(),Da(),e.flags|=98560,i=!1;else if(i=xd(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[Rr]=e}else Da(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Xt(e),i=!1}else ur!==null&&(ny(ur),ur=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||lt.current&1?Nt===0&&(Nt=3):Uv())),e.updateQueue!==null&&(e.flags|=4),Xt(e),null);case 4:return Ma(),Kg(t,e),t===null&&Gc(e.stateNode.containerInfo),Xt(e),null;case 10:return Sv(e.type._context),Xt(e),null;case 17:return Tn(e.type)&&Uh(),Xt(e),null;case 19:if(rt(lt),i=e.memoizedState,i===null)return Xt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Kl(i,!1);else{if(Nt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Qh(t),o!==null){for(e.flags|=128,Kl(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Je(lt,lt.current&1|2),e.child}t=t.sibling}i.tail!==null&&vt()>Oa&&(e.flags|=128,r=!0,Kl(i,!1),e.lanes=4194304)}else{if(!r)if(t=Qh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Kl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!ot)return Xt(e),null}else 2*vt()-i.renderingStartTime>Oa&&n!==1073741824&&(e.flags|=128,r=!0,Kl(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=vt(),e.sibling=null,n=lt.current,Je(lt,r?n&1|2:n&1),e):(Xt(e),null);case 22:case 23:return zv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Rn&1073741824&&(Xt(e),e.subtreeFlags&6&&(e.flags|=8192)):Xt(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function pj(t,e){switch(wv(e),e.tag){case 1:return Tn(e.type)&&Uh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ma(),rt(En),rt(an),kv(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Cv(e),null;case 13:if(rt(lt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));Da()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return rt(lt),null;case 4:return Ma(),null;case 10:return Sv(e.type._context),null;case 22:case 23:return zv(),null;case 24:return null;default:return null}}var Id=!1,nn=!1,mj=typeof WeakSet=="function"?WeakSet:Set,ie=null;function ya(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){gt(t,e,r)}else n.current=null}function Qg(t,e,n){try{n()}catch(r){gt(t,e,r)}}var ww=!1;function gj(t,e){if(jg=Oh,t=KT(),xv(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var w;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(c=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(w=f.firstChild)!==null;)m=f,f=w;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(c=o),(w=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=w}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ng={focusedElem:t,selectionRange:n},Oh=!1,ie=e;ie!==null;)if(e=ie,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ie=t;else for(;ie!==null;){e=ie;try{var E=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(E!==null){var S=E.memoizedProps,A=E.memoizedState,I=e.stateNode,v=I.getSnapshotBeforeUpdate(e.elementType===e.type?S:or(e.type,S),A);I.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(j){gt(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,ie=t;break}ie=e.return}return E=ww,ww=!1,E}function _c(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Qg(e,n,i)}s=s.next}while(s!==r)}}function Jf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Yg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function GS(t){var e=t.alternate;e!==null&&(t.alternate=null,GS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Rr],delete e[Hc],delete e[Mg],delete e[X2],delete e[Z2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function WS(t){return t.tag===5||t.tag===3||t.tag===4}function Iw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||WS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Jg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=zh));else if(r!==4&&(t=t.child,t!==null))for(Jg(t,e,n),t=t.sibling;t!==null;)Jg(t,e,n),t=t.sibling}function Xg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(Xg(t,e,n),t=t.sibling;t!==null;)Xg(t,e,n),t=t.sibling}var Gt=null,ar=!1;function Rs(t,e,n){for(n=n.child;n!==null;)HS(t,e,n),n=n.sibling}function HS(t,e,n){if(Mr&&typeof Mr.onCommitFiberUnmount=="function")try{Mr.onCommitFiberUnmount(Bf,n)}catch{}switch(n.tag){case 5:nn||ya(n,e);case 6:var r=Gt,s=ar;Gt=null,Rs(t,e,n),Gt=r,ar=s,Gt!==null&&(ar?(t=Gt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Gt.removeChild(n.stateNode));break;case 18:Gt!==null&&(ar?(t=Gt,n=n.stateNode,t.nodeType===8?ym(t.parentNode,n):t.nodeType===1&&ym(t,n),zc(t)):ym(Gt,n.stateNode));break;case 4:r=Gt,s=ar,Gt=n.stateNode.containerInfo,ar=!0,Rs(t,e,n),Gt=r,ar=s;break;case 0:case 11:case 14:case 15:if(!nn&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Qg(n,e,o),s=s.next}while(s!==r)}Rs(t,e,n);break;case 1:if(!nn&&(ya(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){gt(n,e,a)}Rs(t,e,n);break;case 21:Rs(t,e,n);break;case 22:n.mode&1?(nn=(r=nn)||n.memoizedState!==null,Rs(t,e,n),nn=r):Rs(t,e,n);break;default:Rs(t,e,n)}}function Ew(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new mj),e.forEach(function(r){var s=Sj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function rr(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Gt=a.stateNode,ar=!1;break e;case 3:Gt=a.stateNode.containerInfo,ar=!0;break e;case 4:Gt=a.stateNode.containerInfo,ar=!0;break e}a=a.return}if(Gt===null)throw Error(q(160));HS(i,o,s),Gt=null,ar=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){gt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)qS(e,t),e=e.sibling}function qS(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(rr(e,t),Sr(t),r&4){try{_c(3,t,t.return),Jf(3,t)}catch(S){gt(t,t.return,S)}try{_c(5,t,t.return)}catch(S){gt(t,t.return,S)}}break;case 1:rr(e,t),Sr(t),r&512&&n!==null&&ya(n,n.return);break;case 5:if(rr(e,t),Sr(t),r&512&&n!==null&&ya(n,n.return),t.flags&32){var s=t.stateNode;try{Vc(s,"")}catch(S){gt(t,t.return,S)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&mT(s,i),Ig(a,o);var d=Ig(a,i);for(o=0;o<c.length;o+=2){var h=c[o],f=c[o+1];h==="style"?_T(s,f):h==="dangerouslySetInnerHTML"?vT(s,f):h==="children"?Vc(s,f):ov(s,h,f,d)}switch(a){case"input":yg(s,i);break;case"textarea":gT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?wa(s,!!i.multiple,w,!1):m!==!!i.multiple&&(i.defaultValue!=null?wa(s,!!i.multiple,i.defaultValue,!0):wa(s,!!i.multiple,i.multiple?[]:"",!1))}s[Hc]=i}catch(S){gt(t,t.return,S)}}break;case 6:if(rr(e,t),Sr(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(S){gt(t,t.return,S)}}break;case 3:if(rr(e,t),Sr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{zc(e.containerInfo)}catch(S){gt(t,t.return,S)}break;case 4:rr(e,t),Sr(t);break;case 13:rr(e,t),Sr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Lv=vt())),r&4&&Ew(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(nn=(d=nn)||h,rr(e,t),nn=d):rr(e,t),Sr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(ie=t,h=t.child;h!==null;){for(f=ie=h;ie!==null;){switch(m=ie,w=m.child,m.tag){case 0:case 11:case 14:case 15:_c(4,m,m.return);break;case 1:ya(m,m.return);var E=m.stateNode;if(typeof E.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,E.props=e.memoizedProps,E.state=e.memoizedState,E.componentWillUnmount()}catch(S){gt(r,n,S)}}break;case 5:ya(m,m.return);break;case 22:if(m.memoizedState!==null){Sw(f);continue}}w!==null?(w.return=m,ie=w):Sw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,c=f.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=xT("display",o))}catch(S){gt(t,t.return,S)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(S){gt(t,t.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:rr(e,t),Sr(t),r&4&&Ew(t);break;case 21:break;default:rr(e,t),Sr(t)}}function Sr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(WS(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Vc(s,""),r.flags&=-33);var i=Iw(t);Xg(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Iw(t);Jg(t,a,o);break;default:throw Error(q(161))}}catch(c){gt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function yj(t,e,n){ie=t,KS(t)}function KS(t,e,n){for(var r=(t.mode&1)!==0;ie!==null;){var s=ie,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||Id;if(!o){var a=s.alternate,c=a!==null&&a.memoizedState!==null||nn;a=Id;var d=nn;if(Id=o,(nn=c)&&!d)for(ie=s;ie!==null;)o=ie,c=o.child,o.tag===22&&o.memoizedState!==null?Aw(s):c!==null?(c.return=o,ie=c):Aw(s);for(;i!==null;)ie=i,KS(i),i=i.sibling;ie=s,Id=a,nn=d}Tw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,ie=i):Tw(t)}}function Tw(t){for(;ie!==null;){var e=ie;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:nn||Jf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!nn)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:or(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&lw(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}lw(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&zc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}nn||e.flags&512&&Yg(e)}catch(m){gt(e,e.return,m)}}if(e===t){ie=null;break}if(n=e.sibling,n!==null){n.return=e.return,ie=n;break}ie=e.return}}function Sw(t){for(;ie!==null;){var e=ie;if(e===t){ie=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ie=n;break}ie=e.return}}function Aw(t){for(;ie!==null;){var e=ie;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Jf(4,e)}catch(c){gt(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(c){gt(e,s,c)}}var i=e.return;try{Yg(e)}catch(c){gt(e,i,c)}break;case 5:var o=e.return;try{Yg(e)}catch(c){gt(e,o,c)}}}catch(c){gt(e,e.return,c)}if(e===t){ie=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ie=a;break}ie=e.return}}var vj=Math.ceil,Xh=ms.ReactCurrentDispatcher,Vv=ms.ReactCurrentOwner,Jn=ms.ReactCurrentBatchConfig,je=0,zt=null,bt=null,qt=0,Rn=0,va=Ti(0),Nt=0,Xc=null,mo=0,Xf=0,Ov=0,wc=null,vn=null,Lv=0,Oa=1/0,Wr=null,Zh=!1,Zg=null,oi=null,Ed=!1,qs=null,ef=0,Ic=0,ey=null,lh=-1,ch=0;function mn(){return je&6?vt():lh!==-1?lh:lh=vt()}function ai(t){return t.mode&1?je&2&&qt!==0?qt&-qt:tj.transition!==null?(ch===0&&(ch=jT()),ch):(t=We,t!==0||(t=window.event,t=t===void 0?16:LT(t.type)),t):1}function pr(t,e,n,r){if(50<Ic)throw Ic=0,ey=null,Error(q(185));_u(t,n,r),(!(je&2)||t!==zt)&&(t===zt&&(!(je&2)&&(Xf|=n),Nt===4&&zs(t,qt)),Sn(t,r),n===1&&je===0&&!(e.mode&1)&&(Oa=vt()+500,Kf&&Si()))}function Sn(t,e){var n=t.callbackNode;t2(t,e);var r=Vh(t,t===zt?qt:0);if(r===0)n!==null&&$_(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&$_(n),e===1)t.tag===0?ej(bw.bind(null,t)):sS(bw.bind(null,t)),Y2(function(){!(je&6)&&Si()}),n=null;else{switch(NT(r)){case 1:n=dv;break;case 4:n=kT;break;case 16:n=Mh;break;case 536870912:n=RT;break;default:n=Mh}n=nA(n,QS.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function QS(t,e){if(lh=-1,ch=0,je&6)throw Error(q(327));var n=t.callbackNode;if(Aa()&&t.callbackNode!==n)return null;var r=Vh(t,t===zt?qt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=tf(t,r);else{e=r;var s=je;je|=2;var i=JS();(zt!==t||qt!==e)&&(Wr=null,Oa=vt()+500,io(t,e));do try{wj();break}catch(a){YS(t,a)}while(!0);Tv(),Xh.current=i,je=s,bt!==null?e=0:(zt=null,qt=0,e=Nt)}if(e!==0){if(e===2&&(s=bg(t),s!==0&&(r=s,e=ty(t,s))),e===1)throw n=Xc,io(t,0),zs(t,r),Sn(t,vt()),n;if(e===6)zs(t,r);else{if(s=t.current.alternate,!(r&30)&&!xj(s)&&(e=tf(t,r),e===2&&(i=bg(t),i!==0&&(r=i,e=ty(t,i))),e===1))throw n=Xc,io(t,0),zs(t,r),Sn(t,vt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Bi(t,vn,Wr);break;case 3:if(zs(t,r),(r&130023424)===r&&(e=Lv+500-vt(),10<e)){if(Vh(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){mn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=$g(Bi.bind(null,t,vn,Wr),e);break}Bi(t,vn,Wr);break;case 4:if(zs(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-fr(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=vt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*vj(r/1960))-r,10<r){t.timeoutHandle=$g(Bi.bind(null,t,vn,Wr),r);break}Bi(t,vn,Wr);break;case 5:Bi(t,vn,Wr);break;default:throw Error(q(329))}}}return Sn(t,vt()),t.callbackNode===n?QS.bind(null,t):null}function ty(t,e){var n=wc;return t.current.memoizedState.isDehydrated&&(io(t,e).flags|=256),t=tf(t,e),t!==2&&(e=vn,vn=n,e!==null&&ny(e)),t}function ny(t){vn===null?vn=t:vn.push.apply(vn,t)}function xj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!yr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zs(t,e){for(e&=~Ov,e&=~Xf,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-fr(e),r=1<<n;t[n]=-1,e&=~r}}function bw(t){if(je&6)throw Error(q(327));Aa();var e=Vh(t,0);if(!(e&1))return Sn(t,vt()),null;var n=tf(t,e);if(t.tag!==0&&n===2){var r=bg(t);r!==0&&(e=r,n=ty(t,r))}if(n===1)throw n=Xc,io(t,0),zs(t,e),Sn(t,vt()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Bi(t,vn,Wr),Sn(t,vt()),null}function Fv(t,e){var n=je;je|=1;try{return t(e)}finally{je=n,je===0&&(Oa=vt()+500,Kf&&Si())}}function go(t){qs!==null&&qs.tag===0&&!(je&6)&&Aa();var e=je;je|=1;var n=Jn.transition,r=We;try{if(Jn.transition=null,We=1,t)return t()}finally{We=r,Jn.transition=n,je=e,!(je&6)&&Si()}}function zv(){Rn=va.current,rt(va)}function io(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Q2(n)),bt!==null)for(n=bt.return;n!==null;){var r=n;switch(wv(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Uh();break;case 3:Ma(),rt(En),rt(an),kv();break;case 5:Cv(r);break;case 4:Ma();break;case 13:rt(lt);break;case 19:rt(lt);break;case 10:Sv(r.type._context);break;case 22:case 23:zv()}n=n.return}if(zt=t,bt=t=li(t.current,null),qt=Rn=e,Nt=0,Xc=null,Ov=Xf=mo=0,vn=wc=null,Zi!==null){for(e=0;e<Zi.length;e++)if(n=Zi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Zi=null}return t}function YS(t,e){do{var n=bt;try{if(Tv(),ih.current=Jh,Yh){for(var r=ht.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Yh=!1}if(po=0,Ot=Rt=ht=null,xc=!1,Qc=0,Vv.current=null,n===null||n.return===null){Nt=1,Xc=e,bt=null;break}e:{var i=t,o=n.return,a=n,c=e;if(e=qt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=pw(o);if(w!==null){w.flags&=-257,mw(w,o,a,i,e),w.mode&1&&fw(i,d,e),e=w,c=d;var E=e.updateQueue;if(E===null){var S=new Set;S.add(c),e.updateQueue=S}else E.add(c);break e}else{if(!(e&1)){fw(i,d,e),Uv();break e}c=Error(q(426))}}else if(ot&&a.mode&1){var A=pw(o);if(A!==null){!(A.flags&65536)&&(A.flags|=256),mw(A,o,a,i,e),Iv(Va(c,a));break e}}i=c=Va(c,a),Nt!==4&&(Nt=2),wc===null?wc=[i]:wc.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=NS(i,c,e);aw(i,I);break e;case 1:a=c;var v=i.type,_=i.stateNode;if(!(i.flags&128)&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(oi===null||!oi.has(_)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=DS(i,a,e);aw(i,j);break e}}i=i.return}while(i!==null)}ZS(n)}catch(k){e=k,bt===n&&n!==null&&(bt=n=n.return);continue}break}while(!0)}function JS(){var t=Xh.current;return Xh.current=Jh,t===null?Jh:t}function Uv(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),zt===null||!(mo&268435455)&&!(Xf&268435455)||zs(zt,qt)}function tf(t,e){var n=je;je|=2;var r=JS();(zt!==t||qt!==e)&&(Wr=null,io(t,e));do try{_j();break}catch(s){YS(t,s)}while(!0);if(Tv(),je=n,Xh.current=r,bt!==null)throw Error(q(261));return zt=null,qt=0,Nt}function _j(){for(;bt!==null;)XS(bt)}function wj(){for(;bt!==null&&!HR();)XS(bt)}function XS(t){var e=tA(t.alternate,t,Rn);t.memoizedProps=t.pendingProps,e===null?ZS(t):bt=e,Vv.current=null}function ZS(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=pj(n,e),n!==null){n.flags&=32767,bt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Nt=6,bt=null;return}}else if(n=fj(n,e,Rn),n!==null){bt=n;return}if(e=e.sibling,e!==null){bt=e;return}bt=e=t}while(e!==null);Nt===0&&(Nt=5)}function Bi(t,e,n){var r=We,s=Jn.transition;try{Jn.transition=null,We=1,Ij(t,e,n,r)}finally{Jn.transition=s,We=r}return null}function Ij(t,e,n,r){do Aa();while(qs!==null);if(je&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(n2(t,i),t===zt&&(bt=zt=null,qt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ed||(Ed=!0,nA(Mh,function(){return Aa(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Jn.transition,Jn.transition=null;var o=We;We=1;var a=je;je|=4,Vv.current=null,gj(t,n),qS(n,t),U2(Ng),Oh=!!jg,Ng=jg=null,t.current=n,yj(n),qR(),je=a,We=o,Jn.transition=i}else t.current=n;if(Ed&&(Ed=!1,qs=t,ef=s),i=t.pendingLanes,i===0&&(oi=null),YR(n.stateNode),Sn(t,vt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Zh)throw Zh=!1,t=Zg,Zg=null,t;return ef&1&&t.tag!==0&&Aa(),i=t.pendingLanes,i&1?t===ey?Ic++:(Ic=0,ey=t):Ic=0,Si(),null}function Aa(){if(qs!==null){var t=NT(ef),e=Jn.transition,n=We;try{if(Jn.transition=null,We=16>t?16:t,qs===null)var r=!1;else{if(t=qs,qs=null,ef=0,je&6)throw Error(q(331));var s=je;for(je|=4,ie=t.current;ie!==null;){var i=ie,o=i.child;if(ie.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(ie=d;ie!==null;){var h=ie;switch(h.tag){case 0:case 11:case 15:_c(8,h,i)}var f=h.child;if(f!==null)f.return=h,ie=f;else for(;ie!==null;){h=ie;var m=h.sibling,w=h.return;if(GS(h),h===d){ie=null;break}if(m!==null){m.return=w,ie=m;break}ie=w}}}var E=i.alternate;if(E!==null){var S=E.child;if(S!==null){E.child=null;do{var A=S.sibling;S.sibling=null,S=A}while(S!==null)}}ie=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,ie=o;else e:for(;ie!==null;){if(i=ie,i.flags&2048)switch(i.tag){case 0:case 11:case 15:_c(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,ie=I;break e}ie=i.return}}var v=t.current;for(ie=v;ie!==null;){o=ie;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,ie=_;else e:for(o=v;ie!==null;){if(a=ie,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Jf(9,a)}}catch(k){gt(a,a.return,k)}if(a===o){ie=null;break e}var j=a.sibling;if(j!==null){j.return=a.return,ie=j;break e}ie=a.return}}if(je=s,Si(),Mr&&typeof Mr.onPostCommitFiberRoot=="function")try{Mr.onPostCommitFiberRoot(Bf,t)}catch{}r=!0}return r}finally{We=n,Jn.transition=e}}return!1}function Pw(t,e,n){e=Va(n,e),e=NS(t,e,1),t=ii(t,e,1),e=mn(),t!==null&&(_u(t,1,e),Sn(t,e))}function gt(t,e,n){if(t.tag===3)Pw(t,t,n);else for(;e!==null;){if(e.tag===3){Pw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(oi===null||!oi.has(r))){t=Va(n,t),t=DS(e,t,1),e=ii(e,t,1),t=mn(),e!==null&&(_u(e,1,t),Sn(e,t));break}}e=e.return}}function Ej(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=mn(),t.pingedLanes|=t.suspendedLanes&n,zt===t&&(qt&n)===n&&(Nt===4||Nt===3&&(qt&130023424)===qt&&500>vt()-Lv?io(t,0):Ov|=n),Sn(t,e)}function eA(t,e){e===0&&(t.mode&1?(e=fd,fd<<=1,!(fd&130023424)&&(fd=4194304)):e=1);var n=mn();t=ls(t,e),t!==null&&(_u(t,e,n),Sn(t,n))}function Tj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),eA(t,n)}function Sj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),eA(t,n)}var tA;tA=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||En.current)xn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return xn=!1,hj(t,e,n);xn=!!(t.flags&131072)}else xn=!1,ot&&e.flags&1048576&&iS(e,Wh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;ah(t,e),t=e.pendingProps;var s=Na(e,an.current);Sa(e,n),s=jv(null,e,r,t,s,n);var i=Nv();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Tn(r)?(i=!0,Bh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,bv(e),s.updater=Yf,e.stateNode=s,s._reactInternals=e,Ug(e,r,t,n),e=Wg(null,e,r,!0,i,n)):(e.tag=0,ot&&i&&_v(e),un(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(ah(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=bj(r),t=or(r,t),s){case 0:e=Gg(null,e,r,t,n);break e;case 1:e=vw(null,e,r,t,n);break e;case 11:e=gw(null,e,r,t,n);break e;case 14:e=yw(null,e,r,or(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:or(r,s),Gg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:or(r,s),vw(t,e,r,s,n);case 3:e:{if(OS(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,dS(t,e),Kh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=Va(Error(q(423)),e),e=xw(t,e,r,n,s);break e}else if(r!==s){s=Va(Error(q(424)),e),e=xw(t,e,r,n,s);break e}else for($n=si(e.stateNode.containerInfo.firstChild),Vn=e,ot=!0,ur=null,n=cS(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Da(),r===s){e=cs(t,e,n);break e}un(t,e,r,n)}e=e.child}return e;case 5:return hS(e),t===null&&Lg(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Dg(r,s)?o=null:i!==null&&Dg(r,i)&&(e.flags|=32),VS(t,e),un(t,e,o,n),e.child;case 6:return t===null&&Lg(e),null;case 13:return LS(t,e,n);case 4:return Pv(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=$a(e,null,r,n):un(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:or(r,s),gw(t,e,r,s,n);case 7:return un(t,e,e.pendingProps,n),e.child;case 8:return un(t,e,e.pendingProps.children,n),e.child;case 12:return un(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Je(Hh,r._currentValue),r._currentValue=o,i!==null)if(yr(i.value,o)){if(i.children===s.children&&!En.current){e=cs(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=ts(-1,n&-n),c.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Fg(i.return,n,e),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(q(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Fg(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}un(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,Sa(e,n),s=Zn(s),r=r(s),e.flags|=1,un(t,e,r,n),e.child;case 14:return r=e.type,s=or(r,e.pendingProps),s=or(r.type,s),yw(t,e,r,s,n);case 15:return $S(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:or(r,s),ah(t,e),e.tag=1,Tn(r)?(t=!0,Bh(e)):t=!1,Sa(e,n),jS(e,r,s),Ug(e,r,s,n),Wg(null,e,r,!0,t,n);case 19:return FS(t,e,n);case 22:return MS(t,e,n)}throw Error(q(156,e.tag))};function nA(t,e){return CT(t,e)}function Aj(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Yn(t,e,n,r){return new Aj(t,e,n,r)}function Bv(t){return t=t.prototype,!(!t||!t.isReactComponent)}function bj(t){if(typeof t=="function")return Bv(t)?1:0;if(t!=null){if(t=t.$$typeof,t===lv)return 11;if(t===cv)return 14}return 2}function li(t,e){var n=t.alternate;return n===null?(n=Yn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function uh(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Bv(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case la:return oo(n.children,s,i,e);case av:o=8,s|=8;break;case hg:return t=Yn(12,n,e,s|2),t.elementType=hg,t.lanes=i,t;case fg:return t=Yn(13,n,e,s),t.elementType=fg,t.lanes=i,t;case pg:return t=Yn(19,n,e,s),t.elementType=pg,t.lanes=i,t;case hT:return Zf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case uT:o=10;break e;case dT:o=9;break e;case lv:o=11;break e;case cv:o=14;break e;case Vs:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=Yn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function oo(t,e,n,r){return t=Yn(7,t,r,e),t.lanes=n,t}function Zf(t,e,n,r){return t=Yn(22,t,r,e),t.elementType=hT,t.lanes=n,t.stateNode={isHidden:!1},t}function Sm(t,e,n){return t=Yn(6,t,null,e),t.lanes=n,t}function Am(t,e,n){return e=Yn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Pj(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=om(0),this.expirationTimes=om(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=om(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Gv(t,e,n,r,s,i,o,a,c){return t=new Pj(t,e,n,a,c),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Yn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},bv(i),t}function Cj(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:aa,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function rA(t){if(!t)return vi;t=t._reactInternals;e:{if(No(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Tn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(Tn(n))return rS(t,n,e)}return e}function sA(t,e,n,r,s,i,o,a,c){return t=Gv(n,r,!0,t,s,i,o,a,c),t.context=rA(null),n=t.current,r=mn(),s=ai(n),i=ts(r,s),i.callback=e??null,ii(n,i,s),t.current.lanes=s,_u(t,s,r),Sn(t,r),t}function ep(t,e,n,r){var s=e.current,i=mn(),o=ai(s);return n=rA(n),e.context===null?e.context=n:e.pendingContext=n,e=ts(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=ii(s,e,o),t!==null&&(pr(t,s,o,i),sh(t,s,o)),o}function nf(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Cw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Wv(t,e){Cw(t,e),(t=t.alternate)&&Cw(t,e)}function kj(){return null}var iA=typeof reportError=="function"?reportError:function(t){console.error(t)};function Hv(t){this._internalRoot=t}tp.prototype.render=Hv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));ep(t,e,null,null)};tp.prototype.unmount=Hv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;go(function(){ep(null,t,null,null)}),e[as]=null}};function tp(t){this._internalRoot=t}tp.prototype.unstable_scheduleHydration=function(t){if(t){var e=MT();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Fs.length&&e!==0&&e<Fs[n].priority;n++);Fs.splice(n,0,t),n===0&&OT(t)}};function qv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function np(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function kw(){}function Rj(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=nf(o);i.call(d)}}var o=sA(e,r,t,0,null,!1,!1,"",kw);return t._reactRootContainer=o,t[as]=o.current,Gc(t.nodeType===8?t.parentNode:t),go(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=nf(c);a.call(d)}}var c=Gv(t,0,!1,null,null,!1,!1,"",kw);return t._reactRootContainer=c,t[as]=c.current,Gc(t.nodeType===8?t.parentNode:t),go(function(){ep(e,c,n,r)}),c}function rp(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var c=nf(o);a.call(c)}}ep(e,o,t,s)}else o=Rj(n,e,t,s,r);return nf(o)}DT=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ic(e.pendingLanes);n!==0&&(hv(e,n|1),Sn(e,vt()),!(je&6)&&(Oa=vt()+500,Si()))}break;case 13:go(function(){var r=ls(t,1);if(r!==null){var s=mn();pr(r,t,1,s)}}),Wv(t,1)}};fv=function(t){if(t.tag===13){var e=ls(t,134217728);if(e!==null){var n=mn();pr(e,t,134217728,n)}Wv(t,134217728)}};$T=function(t){if(t.tag===13){var e=ai(t),n=ls(t,e);if(n!==null){var r=mn();pr(n,t,e,r)}Wv(t,e)}};MT=function(){return We};VT=function(t,e){var n=We;try{return We=t,e()}finally{We=n}};Tg=function(t,e,n){switch(e){case"input":if(yg(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=qf(r);if(!s)throw Error(q(90));pT(r),yg(r,s)}}}break;case"textarea":gT(t,n);break;case"select":e=n.value,e!=null&&wa(t,!!n.multiple,e,!1)}};ET=Fv;TT=go;var jj={usingClientEntryPoint:!1,Events:[Iu,ha,qf,wT,IT,Fv]},Ql={findFiberByHostInstance:Xi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Nj={bundleType:Ql.bundleType,version:Ql.version,rendererPackageName:Ql.rendererPackageName,rendererConfig:Ql.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:ms.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=bT(t),t===null?null:t.stateNode},findFiberByHostInstance:Ql.findFiberByHostInstance||kj,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Td=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Td.isDisabled&&Td.supportsFiber)try{Bf=Td.inject(Nj),Mr=Td}catch{}}zn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=jj;zn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!qv(e))throw Error(q(200));return Cj(t,e,null,n)};zn.createRoot=function(t,e){if(!qv(t))throw Error(q(299));var n=!1,r="",s=iA;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Gv(t,1,!1,null,null,n,!1,r,s),t[as]=e.current,Gc(t.nodeType===8?t.parentNode:t),new Hv(e)};zn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=bT(e),t=t===null?null:t.stateNode,t};zn.flushSync=function(t){return go(t)};zn.hydrate=function(t,e,n){if(!np(e))throw Error(q(200));return rp(null,t,e,!0,n)};zn.hydrateRoot=function(t,e,n){if(!qv(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=iA;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=sA(e,null,t,1,n??null,s,!1,i,o),t[as]=e.current,Gc(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new tp(e)};zn.render=function(t,e,n){if(!np(e))throw Error(q(200));return rp(null,t,e,!1,n)};zn.unmountComponentAtNode=function(t){if(!np(t))throw Error(q(40));return t._reactRootContainer?(go(function(){rp(null,null,t,!1,function(){t._reactRootContainer=null,t[as]=null})}),!0):!1};zn.unstable_batchedUpdates=Fv;zn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!np(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return rp(t,e,n,!1,r)};zn.version="18.3.1-next-f1338f8080-20240426";function oA(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(oA)}catch(t){console.error(t)}}oA(),oT.exports=zn;var Dj=oT.exports,Rw=Dj;ug.createRoot=Rw.createRoot,ug.hydrateRoot=Rw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Zc(){return Zc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Zc.apply(this,arguments)}var Ks;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Ks||(Ks={}));const jw="popstate";function $j(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return ry("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:rf(s)}return Vj(e,n,null,t)}function _t(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Kv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Mj(){return Math.random().toString(36).substr(2,8)}function Nw(t,e){return{usr:t.state,key:t.key,idx:e}}function ry(t,e,n,r){return n===void 0&&(n=null),Zc({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?fl(e):e,{state:n,key:e&&e.key||r||Mj()})}function rf(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function fl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function Vj(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Ks.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(Zc({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Ks.Pop;let A=h(),I=A==null?null:A-d;d=A,c&&c({action:a,location:S.location,delta:I})}function m(A,I){a=Ks.Push;let v=ry(S.location,A,I);d=h()+1;let _=Nw(v,d),j=S.createHref(v);try{o.pushState(_,"",j)}catch(k){if(k instanceof DOMException&&k.name==="DataCloneError")throw k;s.location.assign(j)}i&&c&&c({action:a,location:S.location,delta:1})}function w(A,I){a=Ks.Replace;let v=ry(S.location,A,I);d=h();let _=Nw(v,d),j=S.createHref(v);o.replaceState(_,"",j),i&&c&&c({action:a,location:S.location,delta:0})}function E(A){let I=s.location.origin!=="null"?s.location.origin:s.location.href,v=typeof A=="string"?A:rf(A);return v=v.replace(/ $/,"%20"),_t(I,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,I)}let S={get action(){return a},get location(){return t(s,o)},listen(A){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(jw,f),c=A,()=>{s.removeEventListener(jw,f),c=null}},createHref(A){return e(s,A)},createURL:E,encodeLocation(A){let I=E(A);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:w,go(A){return o.go(A)}};return S}var Dw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Dw||(Dw={}));function Oj(t,e,n){return n===void 0&&(n="/"),Lj(t,e,n)}function Lj(t,e,n,r){let s=typeof e=="string"?fl(e):e,i=Qv(s.pathname||"/",n);if(i==null)return null;let o=aA(t);Fj(o);let a=null;for(let c=0;a==null&&c<o.length;++c){let d=Xj(i);a=Qj(o[c],d)}return a}function aA(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let c={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};c.relativePath.startsWith("/")&&(_t(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=ci([r,c.relativePath]),h=n.concat(c);i.children&&i.children.length>0&&(_t(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),aA(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:qj(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let c of lA(i.path))s(i,o,c)}),e}function lA(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=lA(r.join("/")),a=[];return a.push(...o.map(c=>c===""?i:[i,c].join("/"))),s&&a.push(...o),a.map(c=>t.startsWith("/")&&c===""?"/":c)}function Fj(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:Kj(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const zj=/^:[\w-]+$/,Uj=3,Bj=2,Gj=1,Wj=10,Hj=-2,$w=t=>t==="*";function qj(t,e){let n=t.split("/"),r=n.length;return n.some($w)&&(r+=Hj),e&&(r+=Bj),n.filter(s=>!$w(s)).reduce((s,i)=>s+(zj.test(i)?Uj:i===""?Gj:Wj),r)}function Kj(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function Qj(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=Yj({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:ci([i,f.pathname]),pathnameBase:rN(ci([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=ci([i,f.pathnameBase]))}return o}function Yj(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=Jj(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:w}=h;if(m==="*"){let S=a[f]||"";o=i.slice(0,i.length-S.length).replace(/(.)\/+$/,"$1")}const E=a[f];return w&&!E?d[m]=void 0:d[m]=(E||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function Jj(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Kv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function Xj(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Kv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Qv(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const Zj=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,eN=t=>Zj.test(t);function tN(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?fl(t):t,i;if(n)if(eN(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Kv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=Mw(n.substring(1),"/"):i=Mw(n,e)}else i=e;return{pathname:i,search:sN(r),hash:iN(s)}}function Mw(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function bm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function nN(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Yv(t,e){let n=nN(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Jv(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=fl(t):(s=Zc({},t),_t(!s.pathname||!s.pathname.includes("?"),bm("?","pathname","search",s)),_t(!s.pathname||!s.pathname.includes("#"),bm("#","pathname","hash",s)),_t(!s.search||!s.search.includes("#"),bm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let c=tN(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const ci=t=>t.join("/").replace(/\/\/+/g,"/"),rN=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),sN=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,iN=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function oN(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const cA=["post","put","patch","delete"];new Set(cA);const aN=["get",...cA];new Set(aN);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function eu(){return eu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},eu.apply(this,arguments)}const Xv=M.createContext(null),lN=M.createContext(null),Ai=M.createContext(null),Tu=M.createContext(null),gs=M.createContext({outlet:null,matches:[],isDataRoute:!1}),uA=M.createContext(null);function cN(t,e){let{relative:n}=e===void 0?{}:e;pl()||_t(!1);let{basename:r,navigator:s}=M.useContext(Ai),{hash:i,pathname:o,search:a}=hA(t,{relative:n}),c=o;return r!=="/"&&(c=o==="/"?r:ci([r,o])),s.createHref({pathname:c,search:a,hash:i})}function pl(){return M.useContext(Tu)!=null}function Do(){return pl()||_t(!1),M.useContext(Tu).location}function uN(){return M.useContext(Tu).navigationType}function dA(t){M.useContext(Ai).static||M.useLayoutEffect(t)}function bi(){let{isDataRoute:t}=M.useContext(gs);return t?EN():dN()}function dN(){pl()||_t(!1);let t=M.useContext(Xv),{basename:e,future:n,navigator:r}=M.useContext(Ai),{matches:s}=M.useContext(gs),{pathname:i}=Do(),o=JSON.stringify(Yv(s,n.v7_relativeSplatPath)),a=M.useRef(!1);return dA(()=>{a.current=!0}),M.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=Jv(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:ci([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function sp(){let{matches:t}=M.useContext(gs),e=t[t.length-1];return e?e.params:{}}function hA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=M.useContext(Ai),{matches:s}=M.useContext(gs),{pathname:i}=Do(),o=JSON.stringify(Yv(s,r.v7_relativeSplatPath));return M.useMemo(()=>Jv(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function hN(t,e){return fN(t,e)}function fN(t,e,n,r){pl()||_t(!1);let{navigator:s}=M.useContext(Ai),{matches:i}=M.useContext(gs),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Do(),h;if(e){var f;let A=typeof e=="string"?fl(e):e;c==="/"||(f=A.pathname)!=null&&f.startsWith(c)||_t(!1),h=A}else h=d;let m=h.pathname||"/",w=m;if(c!=="/"){let A=c.replace(/^\//,"").split("/");w="/"+m.replace(/^\//,"").split("/").slice(A.length).join("/")}let E=Oj(t,{pathname:w}),S=vN(E&&E.map(A=>Object.assign({},A,{params:Object.assign({},a,A.params),pathname:ci([c,s.encodeLocation?s.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?c:ci([c,s.encodeLocation?s.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),i,n,r);return e&&S?M.createElement(Tu.Provider,{value:{location:eu({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Ks.Pop}},S):S}function pN(){let t=IN(),e=oN(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},e),n?M.createElement("pre",{style:s},n):null,null)}const mN=M.createElement(pN,null);class gN extends M.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?M.createElement(gs.Provider,{value:this.props.routeContext},M.createElement(uA.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function yN(t){let{routeContext:e,match:n,children:r}=t,s=M.useContext(Xv);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),M.createElement(gs.Provider,{value:e},r)}function vN(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||_t(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:w}=n,E=f.route.loader&&m[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||E){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let w,E=!1,S=null,A=null;n&&(w=a&&f.route.id?a[f.route.id]:void 0,S=f.route.errorElement||mN,c&&(d<0&&m===0?(TN("route-fallback"),E=!0,A=null):d===m&&(E=!0,A=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),v=()=>{let _;return w?_=S:E?_=A:f.route.Component?_=M.createElement(f.route.Component,null):f.route.element?_=f.route.element:_=h,M.createElement(yN,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:_})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?M.createElement(gN,{location:n.location,revalidation:n.revalidation,component:S,error:w,children:v(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):v()},null)}var fA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(fA||{}),pA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(pA||{});function xN(t){let e=M.useContext(Xv);return e||_t(!1),e}function _N(t){let e=M.useContext(lN);return e||_t(!1),e}function wN(t){let e=M.useContext(gs);return e||_t(!1),e}function mA(t){let e=wN(),n=e.matches[e.matches.length-1];return n.route.id||_t(!1),n.route.id}function IN(){var t;let e=M.useContext(uA),n=_N(),r=mA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function EN(){let{router:t}=xN(fA.UseNavigateStable),e=mA(pA.UseNavigateStable),n=M.useRef(!1);return dA(()=>{n.current=!0}),M.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,eu({fromRouteId:e},i)))},[t,e])}const Vw={};function TN(t,e,n){Vw[t]||(Vw[t]=!0)}function SN(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function AN(t){let{to:e,replace:n,state:r,relative:s}=t;pl()||_t(!1);let{future:i,static:o}=M.useContext(Ai),{matches:a}=M.useContext(gs),{pathname:c}=Do(),d=bi(),h=Jv(e,Yv(a,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(h);return M.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function cn(t){_t(!1)}function bN(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Ks.Pop,navigator:i,static:o=!1,future:a}=t;pl()&&_t(!1);let c=e.replace(/^\/*/,"/"),d=M.useMemo(()=>({basename:c,navigator:i,static:o,future:eu({v7_relativeSplatPath:!1},a)}),[c,a,i,o]);typeof r=="string"&&(r=fl(r));let{pathname:h="/",search:f="",hash:m="",state:w=null,key:E="default"}=r,S=M.useMemo(()=>{let A=Qv(h,c);return A==null?null:{location:{pathname:A,search:f,hash:m,state:w,key:E},navigationType:s}},[c,h,f,m,w,E,s]);return S==null?null:M.createElement(Ai.Provider,{value:d},M.createElement(Tu.Provider,{children:n,value:S}))}function PN(t){let{children:e,location:n}=t;return hN(sy(e),n)}new Promise(()=>{});function sy(t,e){e===void 0&&(e=[]);let n=[];return M.Children.forEach(t,(r,s)=>{if(!M.isValidElement(r))return;let i=[...e,s];if(r.type===M.Fragment){n.push.apply(n,sy(r.props.children,i));return}r.type!==cn&&_t(!1),!r.props.index||!r.props.children||_t(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=sy(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function iy(){return iy=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},iy.apply(this,arguments)}function CN(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function kN(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function RN(t,e){return t.button===0&&(!e||e==="_self")&&!kN(t)}const jN=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],NN="6";try{window.__reactRouterVersion=NN}catch{}const DN="startTransition",Ow=ER[DN];function $N(t){let{basename:e,children:n,future:r,window:s}=t,i=M.useRef();i.current==null&&(i.current=$j({window:s,v5Compat:!0}));let o=i.current,[a,c]=M.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=M.useCallback(f=>{d&&Ow?Ow(()=>c(f)):c(f)},[c,d]);return M.useLayoutEffect(()=>o.listen(h),[o,h]),M.useEffect(()=>SN(r),[r]),M.createElement(bN,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const MN=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",VN=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ln=M.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:c,to:d,preventScrollReset:h,viewTransition:f}=e,m=CN(e,jN),{basename:w}=M.useContext(Ai),E,S=!1;if(typeof d=="string"&&VN.test(d)&&(E=d,MN))try{let _=new URL(window.location.href),j=d.startsWith("//")?new URL(_.protocol+d):new URL(d),k=Qv(j.pathname,w);j.origin===_.origin&&k!=null?d=k+j.search+j.hash:S=!0}catch{}let A=cN(d,{relative:s}),I=ON(d,{replace:o,state:a,target:c,preventScrollReset:h,relative:s,viewTransition:f});function v(_){r&&r(_),_.defaultPrevented||I(_)}return M.createElement("a",iy({},m,{href:E||A,onClick:S||i?r:v,ref:n,target:c}))});var Lw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Lw||(Lw={}));var Fw;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Fw||(Fw={}));function ON(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,c=bi(),d=Do(),h=hA(t,{relative:o});return M.useCallback(f=>{if(RN(f,n)){f.preventDefault();let m=r!==void 0?r:rf(d)===rf(h);c(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,c,h,r,s,n,t,i,o,a])}var Ft=function(){return Ft=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Ft.apply(this,arguments)};function La(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var nt="-ms-",Ec="-moz-",Ue="-webkit-",gA="comm",ip="rule",Zv="decl",LN="@import",yA="@keyframes",FN="@layer",vA=Math.abs,ex=String.fromCharCode,oy=Object.assign;function zN(t,e){return Lt(t,0)^45?(((e<<2^Lt(t,0))<<2^Lt(t,1))<<2^Lt(t,2))<<2^Lt(t,3):0}function xA(t){return t.trim()}function Hr(t,e){return(t=e.exec(t))?t[0]:t}function Te(t,e,n){return t.replace(e,n)}function dh(t,e,n){return t.indexOf(e,n)}function Lt(t,e){return t.charCodeAt(e)|0}function Fa(t,e,n){return t.slice(e,n)}function Cr(t){return t.length}function _A(t){return t.length}function ac(t,e){return e.push(t),t}function UN(t,e){return t.map(e).join("")}function zw(t,e){return t.filter(function(n){return!Hr(n,e)})}var op=1,za=1,wA=0,tr=0,At=0,ml="";function ap(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:op,column:za,length:o,return:"",siblings:a}}function Ms(t,e){return oy(ap("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Wo(t){for(;t.root;)t=Ms(t.root,{children:[t]});ac(t,t.siblings)}function BN(){return At}function GN(){return At=tr>0?Lt(ml,--tr):0,za--,At===10&&(za=1,op--),At}function mr(){return At=tr<wA?Lt(ml,tr++):0,za++,At===10&&(za=1,op++),At}function ao(){return Lt(ml,tr)}function hh(){return tr}function lp(t,e){return Fa(ml,t,e)}function ay(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function WN(t){return op=za=1,wA=Cr(ml=t),tr=0,[]}function HN(t){return ml="",t}function Pm(t){return xA(lp(tr-1,ly(t===91?t+2:t===40?t+1:t)))}function qN(t){for(;(At=ao())&&At<33;)mr();return ay(t)>2||ay(At)>3?"":" "}function KN(t,e){for(;--e&&mr()&&!(At<48||At>102||At>57&&At<65||At>70&&At<97););return lp(t,hh()+(e<6&&ao()==32&&mr()==32))}function ly(t){for(;mr();)switch(At){case t:return tr;case 34:case 39:t!==34&&t!==39&&ly(At);break;case 40:t===41&&ly(t);break;case 92:mr();break}return tr}function QN(t,e){for(;mr()&&t+At!==57;)if(t+At===84&&ao()===47)break;return"/*"+lp(e,tr-1)+"*"+ex(t===47?t:mr())}function YN(t){for(;!ay(ao());)mr();return lp(t,tr)}function JN(t){return HN(fh("",null,null,null,[""],t=WN(t),0,[0],t))}function fh(t,e,n,r,s,i,o,a,c){for(var d=0,h=0,f=o,m=0,w=0,E=0,S=1,A=1,I=1,v=0,_="",j=s,k=i,R=r,x=_;A;)switch(E=v,v=mr()){case 40:if(E!=108&&Lt(x,f-1)==58){dh(x+=Te(Pm(v),"&","&\f"),"&\f",vA(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:x+=Pm(v);break;case 9:case 10:case 13:case 32:x+=qN(E);break;case 92:x+=KN(hh()-1,7);continue;case 47:switch(ao()){case 42:case 47:ac(XN(QN(mr(),hh()),e,n,c),c);break;default:x+="/"}break;case 123*S:a[d++]=Cr(x)*I;case 125*S:case 59:case 0:switch(v){case 0:case 125:A=0;case 59+h:I==-1&&(x=Te(x,/\f/g,"")),w>0&&Cr(x)-f&&ac(w>32?Bw(x+";",r,n,f-1,c):Bw(Te(x," ","")+";",r,n,f-2,c),c);break;case 59:x+=";";default:if(ac(R=Uw(x,e,n,d,h,s,a,_,j=[],k=[],f,i),i),v===123)if(h===0)fh(x,e,R,R,j,i,f,a,k);else switch(m===99&&Lt(x,3)===110?100:m){case 100:case 108:case 109:case 115:fh(t,R,R,r&&ac(Uw(t,R,R,0,0,s,a,_,s,j=[],f,k),k),s,k,f,a,r?j:k);break;default:fh(x,R,R,R,[""],k,0,a,k)}}d=h=w=0,S=I=1,_=x="",f=o;break;case 58:f=1+Cr(x),w=E;default:if(S<1){if(v==123)--S;else if(v==125&&S++==0&&GN()==125)continue}switch(x+=ex(v),v*S){case 38:I=h>0?1:(x+="\f",-1);break;case 44:a[d++]=(Cr(x)-1)*I,I=1;break;case 64:ao()===45&&(x+=Pm(mr())),m=ao(),h=f=Cr(_=x+=YN(hh())),v++;break;case 45:E===45&&Cr(x)==2&&(S=0)}}return i}function Uw(t,e,n,r,s,i,o,a,c,d,h,f){for(var m=s-1,w=s===0?i:[""],E=_A(w),S=0,A=0,I=0;S<r;++S)for(var v=0,_=Fa(t,m+1,m=vA(A=o[S])),j=t;v<E;++v)(j=xA(A>0?w[v]+" "+_:Te(_,/&\f/g,w[v])))&&(c[I++]=j);return ap(t,e,n,s===0?ip:a,c,d,h,f)}function XN(t,e,n,r){return ap(t,e,n,gA,ex(BN()),Fa(t,2,-2),0,r)}function Bw(t,e,n,r,s){return ap(t,e,n,Zv,Fa(t,0,r),Fa(t,r+1,-1),r,s)}function IA(t,e,n){switch(zN(t,e)){case 5103:return Ue+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ue+t+t;case 4789:return Ec+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ue+t+Ec+t+nt+t+t;case 5936:switch(Lt(t,e+11)){case 114:return Ue+t+nt+Te(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ue+t+nt+Te(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ue+t+nt+Te(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ue+t+nt+t+t;case 6165:return Ue+t+nt+"flex-"+t+t;case 5187:return Ue+t+Te(t,/(\w+).+(:[^]+)/,Ue+"box-$1$2"+nt+"flex-$1$2")+t;case 5443:return Ue+t+nt+"flex-item-"+Te(t,/flex-|-self/g,"")+(Hr(t,/flex-|baseline/)?"":nt+"grid-row-"+Te(t,/flex-|-self/g,""))+t;case 4675:return Ue+t+nt+"flex-line-pack"+Te(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ue+t+nt+Te(t,"shrink","negative")+t;case 5292:return Ue+t+nt+Te(t,"basis","preferred-size")+t;case 6060:return Ue+"box-"+Te(t,"-grow","")+Ue+t+nt+Te(t,"grow","positive")+t;case 4554:return Ue+Te(t,/([^-])(transform)/g,"$1"+Ue+"$2")+t;case 6187:return Te(Te(Te(t,/(zoom-|grab)/,Ue+"$1"),/(image-set)/,Ue+"$1"),t,"")+t;case 5495:case 3959:return Te(t,/(image-set\([^]*)/,Ue+"$1$`$1");case 4968:return Te(Te(t,/(.+:)(flex-)?(.*)/,Ue+"box-pack:$3"+nt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Ue+t+t;case 4200:if(!Hr(t,/flex-|baseline/))return nt+"grid-column-align"+Fa(t,e)+t;break;case 2592:case 3360:return nt+Te(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Hr(r.props,/grid-\w+-end/)})?~dh(t+(n=n[e].value),"span",0)?t:nt+Te(t,"-start","")+t+nt+"grid-row-span:"+(~dh(n,"span",0)?Hr(n,/\d+/):+Hr(n,/\d+/)-+Hr(t,/\d+/))+";":nt+Te(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Hr(r.props,/grid-\w+-start/)})?t:nt+Te(Te(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Te(t,/(.+)-inline(.+)/,Ue+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Cr(t)-1-e>6)switch(Lt(t,e+1)){case 109:if(Lt(t,e+4)!==45)break;case 102:return Te(t,/(.+:)(.+)-([^]+)/,"$1"+Ue+"$2-$3$1"+Ec+(Lt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~dh(t,"stretch",0)?IA(Te(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Te(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,c,d){return nt+s+":"+i+d+(o?nt+s+"-span:"+(a?c:+c-+i)+d:"")+t});case 4949:if(Lt(t,e+6)===121)return Te(t,":",":"+Ue)+t;break;case 6444:switch(Lt(t,Lt(t,14)===45?18:11)){case 120:return Te(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ue+(Lt(t,14)===45?"inline-":"")+"box$3$1"+Ue+"$2$3$1"+nt+"$2box$3")+t;case 100:return Te(t,":",":"+nt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Te(t,"scroll-","scroll-snap-")+t}return t}function sf(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function ZN(t,e,n,r){switch(t.type){case FN:if(t.children.length)break;case LN:case Zv:return t.return=t.return||t.value;case gA:return"";case yA:return t.return=t.value+"{"+sf(t.children,r)+"}";case ip:if(!Cr(t.value=t.props.join(",")))return""}return Cr(n=sf(t.children,r))?t.return=t.value+"{"+n+"}":""}function eD(t){var e=_A(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function tD(t){return function(e){e.root||(e=e.return)&&t(e)}}function nD(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case Zv:t.return=IA(t.value,t.length,n);return;case yA:return sf([Ms(t,{value:Te(t.value,"@","@"+Ue)})],r);case ip:if(t.length)return UN(n=t.props,function(s){switch(Hr(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Wo(Ms(t,{props:[Te(s,/:(read-\w+)/,":"+Ec+"$1")]})),Wo(Ms(t,{props:[s]})),oy(t,{props:zw(n,r)});break;case"::placeholder":Wo(Ms(t,{props:[Te(s,/:(plac\w+)/,":"+Ue+"input-$1")]})),Wo(Ms(t,{props:[Te(s,/:(plac\w+)/,":"+Ec+"$1")]})),Wo(Ms(t,{props:[Te(s,/:(plac\w+)/,nt+"input-$1")]})),Wo(Ms(t,{props:[s]})),oy(t,{props:zw(n,r)});break}return""})}}var rD={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},kn={},Ua=typeof process<"u"&&kn!==void 0&&(kn.REACT_APP_SC_ATTR||kn.SC_ATTR)||"data-styled",EA="active",TA="data-styled-version",cp="6.1.19",tx=`/*!sc*/
`,of=typeof window<"u"&&typeof document<"u",sD=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&kn!==void 0&&kn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&kn.REACT_APP_SC_DISABLE_SPEEDY!==""?kn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&kn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&kn!==void 0&&kn.SC_DISABLE_SPEEDY!==void 0&&kn.SC_DISABLE_SPEEDY!==""&&kn.SC_DISABLE_SPEEDY!=="false"&&kn.SC_DISABLE_SPEEDY),iD={},up=Object.freeze([]),Ba=Object.freeze({});function SA(t,e,n){return n===void 0&&(n=Ba),t.theme!==n.theme&&t.theme||e||n.theme}var AA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),oD=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,aD=/(^-|-$)/g;function Gw(t){return t.replace(oD,"-").replace(aD,"")}var lD=/(a)(d)/gi,Sd=52,Ww=function(t){return String.fromCharCode(t+(t>25?39:97))};function cy(t){var e,n="";for(e=Math.abs(t);e>Sd;e=e/Sd|0)n=Ww(e%Sd)+n;return(Ww(e%Sd)+n).replace(lD,"$1-$2")}var Cm,bA=5381,xa=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},PA=function(t){return xa(bA,t)};function nx(t){return cy(PA(t)>>>0)}function cD(t){return t.displayName||t.name||"Component"}function km(t){return typeof t=="string"&&!0}var CA=typeof Symbol=="function"&&Symbol.for,kA=CA?Symbol.for("react.memo"):60115,uD=CA?Symbol.for("react.forward_ref"):60112,dD={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},hD={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},RA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},fD=((Cm={})[uD]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Cm[kA]=RA,Cm);function Hw(t){return("type"in(e=t)&&e.type.$$typeof)===kA?RA:"$$typeof"in t?fD[t.$$typeof]:dD;var e}var pD=Object.defineProperty,mD=Object.getOwnPropertyNames,qw=Object.getOwnPropertySymbols,gD=Object.getOwnPropertyDescriptor,yD=Object.getPrototypeOf,Kw=Object.prototype;function jA(t,e,n){if(typeof e!="string"){if(Kw){var r=yD(e);r&&r!==Kw&&jA(t,r,n)}var s=mD(e);qw&&(s=s.concat(qw(e)));for(var i=Hw(t),o=Hw(e),a=0;a<s.length;++a){var c=s[a];if(!(c in hD||n&&n[c]||o&&c in o||i&&c in i)){var d=gD(e,c);try{pD(t,c,d)}catch{}}}}return t}function yo(t){return typeof t=="function"}function rx(t){return typeof t=="object"&&"styledComponentId"in t}function to(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function af(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function tu(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function uy(t,e,n){if(n===void 0&&(n=!1),!n&&!tu(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=uy(t[r],e[r]);else if(tu(e))for(var r in e)t[r]=uy(t[r],e[r]);return t}function sx(t,e){Object.defineProperty(t,"toString",{value:e})}function vo(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var vD=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw vo(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),c=(o=0,n.length);o<c;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(tx);return n},t}(),ph=new Map,lf=new Map,mh=1,Ad=function(t){if(ph.has(t))return ph.get(t);for(;lf.has(mh);)mh++;var e=mh++;return ph.set(t,e),lf.set(e,t),e},xD=function(t,e){mh=e+1,ph.set(t,e),lf.set(e,t)},_D="style[".concat(Ua,"][").concat(TA,'="').concat(cp,'"]'),wD=new RegExp("^".concat(Ua,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),ID=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},ED=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(tx),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var c=a.match(wD);if(c){var d=0|parseInt(c[1],10),h=c[2];d!==0&&(xD(h,d),ID(t,h,c[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},Qw=function(t){for(var e=document.querySelectorAll(_D),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Ua)!==EA&&(ED(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function TD(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var NA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var c=Array.from(a.querySelectorAll("style[".concat(Ua,"]")));return c[c.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Ua,EA),r.setAttribute(TA,cp);var o=TD();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},SD=function(){function t(e){this.element=NA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw vo(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),AD=function(){function t(e){this.element=NA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),bD=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),Yw=of,PD={isServer:!of,useCSSOMInjection:!sD},cf=function(){function t(e,n,r){e===void 0&&(e=Ba),n===void 0&&(n={});var s=this;this.options=Ft(Ft({},PD),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&of&&Yw&&(Yw=!1,Qw(this)),sx(this,function(){return function(i){for(var o=i.getTag(),a=o.length,c="",d=function(f){var m=function(I){return lf.get(I)}(f);if(m===void 0)return"continue";var w=i.names.get(m),E=o.getGroup(f);if(w===void 0||!w.size||E.length===0)return"continue";var S="".concat(Ua,".g").concat(f,'[id="').concat(m,'"]'),A="";w!==void 0&&w.forEach(function(I){I.length>0&&(A+="".concat(I,","))}),c+="".concat(E).concat(S,'{content:"').concat(A,'"}').concat(tx)},h=0;h<a;h++)d(h);return c}(s)})}return t.registerId=function(e){return Ad(e)},t.prototype.rehydrate=function(){!this.server&&of&&Qw(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Ft(Ft({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new bD(s):r?new SD(s):new AD(s)}(this.options),new vD(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(Ad(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(Ad(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(Ad(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),CD=/&/g,kD=/^\s*\/\/.*$/gm;function DA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=DA(n.children,e)),n})}function RD(t){var e,n,r,s=Ba,i=s.options,o=i===void 0?Ba:i,a=s.plugins,c=a===void 0?up:a,d=function(m,w,E){return E.startsWith(n)&&E.endsWith(n)&&E.replaceAll(n,"").length>0?".".concat(e):m},h=c.slice();h.push(function(m){m.type===ip&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(CD,n).replace(r,d))}),o.prefix&&h.push(nD),h.push(ZN);var f=function(m,w,E,S){w===void 0&&(w=""),E===void 0&&(E=""),S===void 0&&(S="&"),e=S,n=w,r=new RegExp("\\".concat(n,"\\b"),"g");var A=m.replace(kD,""),I=JN(E||w?"".concat(E," ").concat(w," { ").concat(A," }"):A);o.namespace&&(I=DA(I,o.namespace));var v=[];return sf(I,eD(h.concat(tD(function(_){return v.push(_)})))),v};return f.hash=c.length?c.reduce(function(m,w){return w.name||vo(15),xa(m,w.name)},bA).toString():"",f}var jD=new cf,dy=RD(),$A=fn.createContext({shouldForwardProp:void 0,styleSheet:jD,stylis:dy});$A.Consumer;fn.createContext(void 0);function hy(){return M.useContext($A)}var MA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=dy);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,sx(this,function(){throw vo(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=dy),this.name+e.hash},t}(),ND=function(t){return t>="A"&&t<="Z"};function Jw(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;ND(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var VA=function(t){return t==null||t===!1||t===""},OA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!VA(i)&&(Array.isArray(i)&&i.isCss||yo(i)?r.push("".concat(Jw(s),":"),i,";"):tu(i)?r.push.apply(r,La(La(["".concat(s," {")],OA(i),!1),["}"],!1)):r.push("".concat(Jw(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in rD||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function ui(t,e,n,r){if(VA(t))return[];if(rx(t))return[".".concat(t.styledComponentId)];if(yo(t)){if(!yo(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return ui(s,e,n,r)}var i;return t instanceof MA?n?(t.inject(n,r),[t.getName(r)]):[t]:tu(t)?OA(t):Array.isArray(t)?Array.prototype.concat.apply(up,t.map(function(o){return ui(o,e,n,r)})):[t.toString()]}function LA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(yo(n)&&!rx(n))return!1}return!0}var DD=PA(cp),$D=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&LA(e),this.componentId=n,this.baseHash=xa(DD,n),this.baseStyle=r,cf.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=to(s,this.staticRulesId);else{var i=af(ui(this.rules,e,n,r)),o=cy(xa(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=to(s,o),this.staticRulesId=o}else{for(var c=xa(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=af(ui(f,e,n,r));c=xa(c,m+h),d+=m}}if(d){var w=cy(c>>>0);n.hasNameForId(this.componentId,w)||n.insertRules(this.componentId,w,r(d,".".concat(w),void 0,this.componentId)),s=to(s,w)}}return s},t}(),nu=fn.createContext(void 0);nu.Consumer;function MD(t){var e=fn.useContext(nu),n=M.useMemo(function(){return function(r,s){if(!r)throw vo(14);if(yo(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw vo(8);return s?Ft(Ft({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?fn.createElement(nu.Provider,{value:n},t.children):null}var Rm={};function VD(t,e,n){var r=rx(t),s=t,i=!km(t),o=e.attrs,a=o===void 0?up:o,c=e.componentId,d=c===void 0?function(j,k){var R=typeof j!="string"?"sc":Gw(j);Rm[R]=(Rm[R]||0)+1;var x="".concat(R,"-").concat(nx(cp+R+Rm[R]));return k?"".concat(k,"-").concat(x):x}(e.displayName,e.parentComponentId):c,h=e.displayName,f=h===void 0?function(j){return km(j)?"styled.".concat(j):"Styled(".concat(cD(j),")")}(t):h,m=e.displayName&&e.componentId?"".concat(Gw(e.displayName),"-").concat(e.componentId):e.componentId||d,w=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,E=e.shouldForwardProp;if(r&&s.shouldForwardProp){var S=s.shouldForwardProp;if(e.shouldForwardProp){var A=e.shouldForwardProp;E=function(j,k){return S(j,k)&&A(j,k)}}else E=S}var I=new $D(n,m,r?s.componentStyle:void 0);function v(j,k){return function(R,x,y){var T=R.attrs,b=R.componentStyle,N=R.defaultProps,D=R.foldedComponentIds,C=R.styledComponentId,B=R.target,te=fn.useContext(nu),ne=hy(),Ie=R.shouldForwardProp||ne.shouldForwardProp,H=SA(x,te,N)||Ba,Y=function(K,z,he){for(var Re,Ye=Ft(Ft({},z),{className:void 0,theme:he}),Q=0;Q<K.length;Q+=1){var pe=yo(Re=K[Q])?Re(Ye):Re;for(var L in pe)Ye[L]=L==="className"?to(Ye[L],pe[L]):L==="style"?Ft(Ft({},Ye[L]),pe[L]):pe[L]}return z.className&&(Ye.className=to(Ye.className,z.className)),Ye}(T,x,H),de=Y.as||B,ge={};for(var ve in Y)Y[ve]===void 0||ve[0]==="$"||ve==="as"||ve==="theme"&&Y.theme===H||(ve==="forwardedAs"?ge.as=Y.forwardedAs:Ie&&!Ie(ve,de)||(ge[ve]=Y[ve]));var De=function(K,z){var he=hy(),Re=K.generateAndInjectStyles(z,he.styleSheet,he.stylis);return Re}(b,Y),$e=to(D,C);return De&&($e+=" "+De),Y.className&&($e+=" "+Y.className),ge[km(de)&&!AA.has(de)?"class":"className"]=$e,y&&(ge.ref=y),M.createElement(de,ge)}(_,j,k)}v.displayName=f;var _=fn.forwardRef(v);return _.attrs=w,_.componentStyle=I,_.displayName=f,_.shouldForwardProp=E,_.foldedComponentIds=r?to(s.foldedComponentIds,s.styledComponentId):"",_.styledComponentId=m,_.target=r?s.target:t,Object.defineProperty(_,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=r?function(k){for(var R=[],x=1;x<arguments.length;x++)R[x-1]=arguments[x];for(var y=0,T=R;y<T.length;y++)uy(k,T[y],!0);return k}({},s.defaultProps,j):j}}),sx(_,function(){return".".concat(_.styledComponentId)}),i&&jA(_,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),_}function Xw(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var Zw=function(t){return Object.assign(t,{isCss:!0})};function _n(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(yo(t)||tu(t))return Zw(ui(Xw(up,La([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?ui(r):Zw(ui(Xw(r,e)))}function fy(t,e,n){if(n===void 0&&(n=Ba),!e)throw vo(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,_n.apply(void 0,La([s],i,!1)))};return r.attrs=function(s){return fy(t,e,Ft(Ft({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return fy(t,e,Ft(Ft({},n),s))},r}var FA=function(t){return fy(VD,t)},$=FA;AA.forEach(function(t){$[t]=FA(t)});var OD=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=LA(e),cf.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(af(ui(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&cf.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function LD(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=_n.apply(void 0,La([t],e,!1)),s="sc-global-".concat(nx(JSON.stringify(r))),i=new OD(r,s),o=function(c){var d=hy(),h=fn.useContext(nu),f=fn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,c,d.styleSheet,h,d.stylis),fn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,c,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,c,d.styleSheet,h,d.stylis]),null};function a(c,d,h,f,m){if(i.isStatic)i.renderStyles(c,iD,h,m);else{var w=Ft(Ft({},d),{theme:SA(d,f,o.defaultProps)});i.renderStyles(c,w,h,m)}}return fn.memo(o)}function Bn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=af(_n.apply(void 0,La([t],e,!1))),s=nx(r);return new MA(s,r)}const FD=()=>{};var e1={};/**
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
 */const zA=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},zD=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},UA={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,d=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,w=d&63;c||(w=64,o||(m=64)),r.push(n[h],n[f],n[m],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(zA(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):zD(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new UD;const m=i<<2|a>>4;if(r.push(m),d!==64){const w=a<<4&240|d>>2;if(r.push(w),f!==64){const E=d<<6&192|f;r.push(E)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class UD extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const BD=function(t){const e=zA(t);return UA.encodeByteArray(e,!0)},BA=function(t){return BD(t).replace(/\./g,"")},GA=function(t){try{return UA.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function WA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const GD=()=>WA().__FIREBASE_DEFAULTS__,WD=()=>{if(typeof process>"u"||typeof e1>"u")return;const t=e1.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},HD=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&GA(t[1]);return e&&JSON.parse(e)},dp=()=>{try{return FD()||GD()||WD()||HD()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},qD=t=>{var e,n;return(n=(e=dp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},HA=()=>{var t;return(t=dp())==null?void 0:t.config},qA=t=>{var e;return(e=dp())==null?void 0:e[`_${t}`]};/**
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
 */class KD{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function gl(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function KA(t){return(await fetch(t,{credentials:"include"})).ok}const Tc={};function QD(){const t={prod:[],emulator:[]};for(const e of Object.keys(Tc))Tc[e]?t.emulator.push(e):t.prod.push(e);return t}function YD(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let t1=!1;function JD(t,e){if(typeof window>"u"||typeof document>"u"||!gl(window.location.host)||Tc[t]===e||Tc[t]||t1)return;Tc[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=QD().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{t1=!0,o()},m}function h(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=YD(r),w=n("text"),E=document.getElementById(w)||document.createElement("span"),S=n("learnmore"),A=document.getElementById(S)||document.createElement("a"),I=n("preprendIcon"),v=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const _=m.element;a(_),h(A,S);const j=d();c(v,I),_.append(v,E,A,j),document.body.appendChild(_)}i?(E.innerText="Preview backend disconnected.",v.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,E.innerText="Preview backend running in this workspace."),E.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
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
 */function Dt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function XD(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Dt())}function QA(){var e;const t=(e=dp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function ZD(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function e$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function t$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function n$(){const t=Dt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function YA(){return!QA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function JA(){return!QA()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function XA(){try{return typeof indexedDB=="object"}catch{return!1}}function r$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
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
 */const s$="FirebaseError";class ys extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=s$,Object.setPrototypeOf(this,ys.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Su.prototype.create)}}class Su{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?i$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ys(s,a,r)}}function i$(t,e){return t.replace(o$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const o$=/\{\$([^}]+)}/g;function a$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function us(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(n1(i)&&n1(o)){if(!us(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function n1(t){return t!==null&&typeof t=="object"}/**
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
 */function Au(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function lc(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function cc(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function l$(t,e){const n=new c$(t,e);return n.subscribe.bind(n)}class c${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");u$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=jm),s.error===void 0&&(s.error=jm),s.complete===void 0&&(s.complete=jm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function u$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function jm(){}/**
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
 */function yt(t){return t&&t._delegate?t._delegate:t}class xo{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Gi="[DEFAULT]";/**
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
 */class d${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new KD;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(f$(e))try{this.getOrInitializeService({instanceIdentifier:Gi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Gi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Gi){return this.instances.has(e)}getOptions(e=Gi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:h$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Gi){return this.component?this.component.multipleInstances?e:Gi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function h$(t){return t===Gi?void 0:t}function f$(t){return t.instantiationMode==="EAGER"}/**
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
 */var Pe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Pe||(Pe={}));const m$={debug:Pe.DEBUG,verbose:Pe.VERBOSE,info:Pe.INFO,warn:Pe.WARN,error:Pe.ERROR,silent:Pe.SILENT},g$=Pe.INFO,y$={[Pe.DEBUG]:"log",[Pe.VERBOSE]:"log",[Pe.INFO]:"info",[Pe.WARN]:"warn",[Pe.ERROR]:"error"},v$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=y$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ix{constructor(e){this.name=e,this._logLevel=g$,this._logHandler=v$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?m$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Pe.DEBUG,...e),this._logHandler(this,Pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Pe.VERBOSE,...e),this._logHandler(this,Pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Pe.INFO,...e),this._logHandler(this,Pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Pe.WARN,...e),this._logHandler(this,Pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Pe.ERROR,...e),this._logHandler(this,Pe.ERROR,...e)}}const x$=(t,e)=>e.some(n=>t instanceof n);let r1,s1;function _$(){return r1||(r1=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function w$(){return s1||(s1=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ZA=new WeakMap,py=new WeakMap,eb=new WeakMap,Nm=new WeakMap,ox=new WeakMap;function I$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(di(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&ZA.set(n,t)}).catch(()=>{}),ox.set(e,t),e}function E$(t){if(py.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});py.set(t,e)}let my={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return py.get(t);if(e==="objectStoreNames")return t.objectStoreNames||eb.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return di(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function T$(t){my=t(my)}function S$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Dm(this),e,...n);return eb.set(r,e.sort?e.sort():[e]),di(r)}:w$().includes(t)?function(...e){return t.apply(Dm(this),e),di(ZA.get(this))}:function(...e){return di(t.apply(Dm(this),e))}}function A$(t){return typeof t=="function"?S$(t):(t instanceof IDBTransaction&&E$(t),x$(t,_$())?new Proxy(t,my):t)}function di(t){if(t instanceof IDBRequest)return I$(t);if(Nm.has(t))return Nm.get(t);const e=A$(t);return e!==t&&(Nm.set(t,e),ox.set(e,t)),e}const Dm=t=>ox.get(t);function b$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=di(o);return r&&o.addEventListener("upgradeneeded",c=>{r(di(o.result),c.oldVersion,c.newVersion,di(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const P$=["get","getKey","getAll","getAllKeys","count"],C$=["put","add","delete","clear"],$m=new Map;function i1(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if($m.get(e))return $m.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=C$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||P$.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&c.done]))[0]};return $m.set(e,i),i}T$(t=>({...t,get:(e,n,r)=>i1(e,n)||t.get(e,n,r),has:(e,n)=>!!i1(e,n)||t.has(e,n)}));/**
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
 */class k${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(R$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function R$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const gy="@firebase/app",o1="0.14.6";/**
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
 */const ds=new ix("@firebase/app"),j$="@firebase/app-compat",N$="@firebase/analytics-compat",D$="@firebase/analytics",$$="@firebase/app-check-compat",M$="@firebase/app-check",V$="@firebase/auth",O$="@firebase/auth-compat",L$="@firebase/database",F$="@firebase/data-connect",z$="@firebase/database-compat",U$="@firebase/functions",B$="@firebase/functions-compat",G$="@firebase/installations",W$="@firebase/installations-compat",H$="@firebase/messaging",q$="@firebase/messaging-compat",K$="@firebase/performance",Q$="@firebase/performance-compat",Y$="@firebase/remote-config",J$="@firebase/remote-config-compat",X$="@firebase/storage",Z$="@firebase/storage-compat",eM="@firebase/firestore",tM="@firebase/ai",nM="@firebase/firestore-compat",rM="firebase",sM="12.6.0";/**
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
 */const yy="[DEFAULT]",iM={[gy]:"fire-core",[j$]:"fire-core-compat",[D$]:"fire-analytics",[N$]:"fire-analytics-compat",[M$]:"fire-app-check",[$$]:"fire-app-check-compat",[V$]:"fire-auth",[O$]:"fire-auth-compat",[L$]:"fire-rtdb",[F$]:"fire-data-connect",[z$]:"fire-rtdb-compat",[U$]:"fire-fn",[B$]:"fire-fn-compat",[G$]:"fire-iid",[W$]:"fire-iid-compat",[H$]:"fire-fcm",[q$]:"fire-fcm-compat",[K$]:"fire-perf",[Q$]:"fire-perf-compat",[Y$]:"fire-rc",[J$]:"fire-rc-compat",[X$]:"fire-gcs",[Z$]:"fire-gcs-compat",[eM]:"fire-fst",[nM]:"fire-fst-compat",[tM]:"fire-vertex","fire-js":"fire-js",[rM]:"fire-js-all"};/**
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
 */const uf=new Map,oM=new Map,vy=new Map;function a1(t,e){try{t.container.addComponent(e)}catch(n){ds.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ga(t){const e=t.name;if(vy.has(e))return ds.debug(`There were multiple attempts to register component ${e}.`),!1;vy.set(e,t);for(const n of uf.values())a1(n,t);for(const n of oM.values())a1(n,t);return!0}function ax(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Nn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const aM={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},hi=new Su("app","Firebase",aM);/**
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
 */class lM{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new xo("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw hi.create("app-deleted",{appName:this._name})}}/**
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
 */const yl=sM;function tb(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:yy,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw hi.create("bad-app-name",{appName:String(s)});if(n||(n=HA()),!n)throw hi.create("no-options");const i=uf.get(s);if(i){if(us(n,i.options)&&us(r,i.config))return i;throw hi.create("duplicate-app",{appName:s})}const o=new p$(s);for(const c of vy.values())o.addComponent(c);const a=new lM(n,r,o);return uf.set(s,a),a}function cM(t=yy){const e=uf.get(t);if(!e&&t===yy&&HA())return tb();if(!e)throw hi.create("no-app",{appName:t});return e}function fi(t,e,n){let r=iM[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ds.warn(o.join(" "));return}Ga(new xo(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const uM="firebase-heartbeat-database",dM=1,ru="firebase-heartbeat-store";let Mm=null;function nb(){return Mm||(Mm=b$(uM,dM,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ru)}catch(n){console.warn(n)}}}}).catch(t=>{throw hi.create("idb-open",{originalErrorMessage:t.message})})),Mm}async function hM(t){try{const n=(await nb()).transaction(ru),r=await n.objectStore(ru).get(rb(t));return await n.done,r}catch(e){if(e instanceof ys)ds.warn(e.message);else{const n=hi.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ds.warn(n.message)}}}async function l1(t,e){try{const r=(await nb()).transaction(ru,"readwrite");await r.objectStore(ru).put(e,rb(t)),await r.done}catch(n){if(n instanceof ys)ds.warn(n.message);else{const r=hi.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ds.warn(r.message)}}}function rb(t){return`${t.name}!${t.options.appId}`}/**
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
 */const fM=1024,pM=30;class mM{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new yM(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=c1();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>pM){const o=vM(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ds.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=c1(),{heartbeatsToSend:r,unsentEntries:s}=gM(this._heartbeatsCache.heartbeats),i=BA(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return ds.warn(n),""}}}function c1(){return new Date().toISOString().substring(0,10)}function gM(t,e=fM){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),u1(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),u1(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class yM{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return XA()?r$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await hM(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return l1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return l1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function u1(t){return BA(JSON.stringify({version:2,heartbeats:t})).length}function vM(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function xM(t){Ga(new xo("platform-logger",e=>new k$(e),"PRIVATE")),Ga(new xo("heartbeat",e=>new mM(e),"PRIVATE")),fi(gy,o1,t),fi(gy,o1,"esm2020"),fi("fire-js","")}xM("");var d1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var pi,sb;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,y){function T(){}T.prototype=y.prototype,x.F=y.prototype,x.prototype=new T,x.prototype.constructor=x,x.D=function(b,N,D){for(var C=Array(arguments.length-2),B=2;B<arguments.length;B++)C[B-2]=arguments[B];return y.prototype[N].apply(b,C)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(x,y,T){T||(T=0);const b=Array(16);if(typeof y=="string")for(var N=0;N<16;++N)b[N]=y.charCodeAt(T++)|y.charCodeAt(T++)<<8|y.charCodeAt(T++)<<16|y.charCodeAt(T++)<<24;else for(N=0;N<16;++N)b[N]=y[T++]|y[T++]<<8|y[T++]<<16|y[T++]<<24;y=x.g[0],T=x.g[1],N=x.g[2];let D=x.g[3],C;C=y+(D^T&(N^D))+b[0]+3614090360&4294967295,y=T+(C<<7&4294967295|C>>>25),C=D+(N^y&(T^N))+b[1]+3905402710&4294967295,D=y+(C<<12&4294967295|C>>>20),C=N+(T^D&(y^T))+b[2]+606105819&4294967295,N=D+(C<<17&4294967295|C>>>15),C=T+(y^N&(D^y))+b[3]+3250441966&4294967295,T=N+(C<<22&4294967295|C>>>10),C=y+(D^T&(N^D))+b[4]+4118548399&4294967295,y=T+(C<<7&4294967295|C>>>25),C=D+(N^y&(T^N))+b[5]+1200080426&4294967295,D=y+(C<<12&4294967295|C>>>20),C=N+(T^D&(y^T))+b[6]+2821735955&4294967295,N=D+(C<<17&4294967295|C>>>15),C=T+(y^N&(D^y))+b[7]+4249261313&4294967295,T=N+(C<<22&4294967295|C>>>10),C=y+(D^T&(N^D))+b[8]+1770035416&4294967295,y=T+(C<<7&4294967295|C>>>25),C=D+(N^y&(T^N))+b[9]+2336552879&4294967295,D=y+(C<<12&4294967295|C>>>20),C=N+(T^D&(y^T))+b[10]+4294925233&4294967295,N=D+(C<<17&4294967295|C>>>15),C=T+(y^N&(D^y))+b[11]+2304563134&4294967295,T=N+(C<<22&4294967295|C>>>10),C=y+(D^T&(N^D))+b[12]+1804603682&4294967295,y=T+(C<<7&4294967295|C>>>25),C=D+(N^y&(T^N))+b[13]+4254626195&4294967295,D=y+(C<<12&4294967295|C>>>20),C=N+(T^D&(y^T))+b[14]+2792965006&4294967295,N=D+(C<<17&4294967295|C>>>15),C=T+(y^N&(D^y))+b[15]+1236535329&4294967295,T=N+(C<<22&4294967295|C>>>10),C=y+(N^D&(T^N))+b[1]+4129170786&4294967295,y=T+(C<<5&4294967295|C>>>27),C=D+(T^N&(y^T))+b[6]+3225465664&4294967295,D=y+(C<<9&4294967295|C>>>23),C=N+(y^T&(D^y))+b[11]+643717713&4294967295,N=D+(C<<14&4294967295|C>>>18),C=T+(D^y&(N^D))+b[0]+3921069994&4294967295,T=N+(C<<20&4294967295|C>>>12),C=y+(N^D&(T^N))+b[5]+3593408605&4294967295,y=T+(C<<5&4294967295|C>>>27),C=D+(T^N&(y^T))+b[10]+38016083&4294967295,D=y+(C<<9&4294967295|C>>>23),C=N+(y^T&(D^y))+b[15]+3634488961&4294967295,N=D+(C<<14&4294967295|C>>>18),C=T+(D^y&(N^D))+b[4]+3889429448&4294967295,T=N+(C<<20&4294967295|C>>>12),C=y+(N^D&(T^N))+b[9]+568446438&4294967295,y=T+(C<<5&4294967295|C>>>27),C=D+(T^N&(y^T))+b[14]+3275163606&4294967295,D=y+(C<<9&4294967295|C>>>23),C=N+(y^T&(D^y))+b[3]+4107603335&4294967295,N=D+(C<<14&4294967295|C>>>18),C=T+(D^y&(N^D))+b[8]+1163531501&4294967295,T=N+(C<<20&4294967295|C>>>12),C=y+(N^D&(T^N))+b[13]+2850285829&4294967295,y=T+(C<<5&4294967295|C>>>27),C=D+(T^N&(y^T))+b[2]+4243563512&4294967295,D=y+(C<<9&4294967295|C>>>23),C=N+(y^T&(D^y))+b[7]+1735328473&4294967295,N=D+(C<<14&4294967295|C>>>18),C=T+(D^y&(N^D))+b[12]+2368359562&4294967295,T=N+(C<<20&4294967295|C>>>12),C=y+(T^N^D)+b[5]+4294588738&4294967295,y=T+(C<<4&4294967295|C>>>28),C=D+(y^T^N)+b[8]+2272392833&4294967295,D=y+(C<<11&4294967295|C>>>21),C=N+(D^y^T)+b[11]+1839030562&4294967295,N=D+(C<<16&4294967295|C>>>16),C=T+(N^D^y)+b[14]+4259657740&4294967295,T=N+(C<<23&4294967295|C>>>9),C=y+(T^N^D)+b[1]+2763975236&4294967295,y=T+(C<<4&4294967295|C>>>28),C=D+(y^T^N)+b[4]+1272893353&4294967295,D=y+(C<<11&4294967295|C>>>21),C=N+(D^y^T)+b[7]+4139469664&4294967295,N=D+(C<<16&4294967295|C>>>16),C=T+(N^D^y)+b[10]+3200236656&4294967295,T=N+(C<<23&4294967295|C>>>9),C=y+(T^N^D)+b[13]+681279174&4294967295,y=T+(C<<4&4294967295|C>>>28),C=D+(y^T^N)+b[0]+3936430074&4294967295,D=y+(C<<11&4294967295|C>>>21),C=N+(D^y^T)+b[3]+3572445317&4294967295,N=D+(C<<16&4294967295|C>>>16),C=T+(N^D^y)+b[6]+76029189&4294967295,T=N+(C<<23&4294967295|C>>>9),C=y+(T^N^D)+b[9]+3654602809&4294967295,y=T+(C<<4&4294967295|C>>>28),C=D+(y^T^N)+b[12]+3873151461&4294967295,D=y+(C<<11&4294967295|C>>>21),C=N+(D^y^T)+b[15]+530742520&4294967295,N=D+(C<<16&4294967295|C>>>16),C=T+(N^D^y)+b[2]+3299628645&4294967295,T=N+(C<<23&4294967295|C>>>9),C=y+(N^(T|~D))+b[0]+4096336452&4294967295,y=T+(C<<6&4294967295|C>>>26),C=D+(T^(y|~N))+b[7]+1126891415&4294967295,D=y+(C<<10&4294967295|C>>>22),C=N+(y^(D|~T))+b[14]+2878612391&4294967295,N=D+(C<<15&4294967295|C>>>17),C=T+(D^(N|~y))+b[5]+4237533241&4294967295,T=N+(C<<21&4294967295|C>>>11),C=y+(N^(T|~D))+b[12]+1700485571&4294967295,y=T+(C<<6&4294967295|C>>>26),C=D+(T^(y|~N))+b[3]+2399980690&4294967295,D=y+(C<<10&4294967295|C>>>22),C=N+(y^(D|~T))+b[10]+4293915773&4294967295,N=D+(C<<15&4294967295|C>>>17),C=T+(D^(N|~y))+b[1]+2240044497&4294967295,T=N+(C<<21&4294967295|C>>>11),C=y+(N^(T|~D))+b[8]+1873313359&4294967295,y=T+(C<<6&4294967295|C>>>26),C=D+(T^(y|~N))+b[15]+4264355552&4294967295,D=y+(C<<10&4294967295|C>>>22),C=N+(y^(D|~T))+b[6]+2734768916&4294967295,N=D+(C<<15&4294967295|C>>>17),C=T+(D^(N|~y))+b[13]+1309151649&4294967295,T=N+(C<<21&4294967295|C>>>11),C=y+(N^(T|~D))+b[4]+4149444226&4294967295,y=T+(C<<6&4294967295|C>>>26),C=D+(T^(y|~N))+b[11]+3174756917&4294967295,D=y+(C<<10&4294967295|C>>>22),C=N+(y^(D|~T))+b[2]+718787259&4294967295,N=D+(C<<15&4294967295|C>>>17),C=T+(D^(N|~y))+b[9]+3951481745&4294967295,x.g[0]=x.g[0]+y&4294967295,x.g[1]=x.g[1]+(N+(C<<21&4294967295|C>>>11))&4294967295,x.g[2]=x.g[2]+N&4294967295,x.g[3]=x.g[3]+D&4294967295}r.prototype.v=function(x,y){y===void 0&&(y=x.length);const T=y-this.blockSize,b=this.C;let N=this.h,D=0;for(;D<y;){if(N==0)for(;D<=T;)s(this,x,D),D+=this.blockSize;if(typeof x=="string"){for(;D<y;)if(b[N++]=x.charCodeAt(D++),N==this.blockSize){s(this,b),N=0;break}}else for(;D<y;)if(b[N++]=x[D++],N==this.blockSize){s(this,b),N=0;break}}this.h=N,this.o+=y},r.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var y=1;y<x.length-8;++y)x[y]=0;y=this.o*8;for(var T=x.length-8;T<x.length;++T)x[T]=y&255,y/=256;for(this.v(x),x=Array(16),y=0,T=0;T<4;++T)for(let b=0;b<32;b+=8)x[y++]=this.g[T]>>>b&255;return x};function i(x,y){var T=a;return Object.prototype.hasOwnProperty.call(T,x)?T[x]:T[x]=y(x)}function o(x,y){this.h=y;const T=[];let b=!0;for(let N=x.length-1;N>=0;N--){const D=x[N]|0;b&&D==y||(T[N]=D,b=!1)}this.g=T}var a={};function c(x){return-128<=x&&x<128?i(x,function(y){return new o([y|0],y<0?-1:0)}):new o([x|0],x<0?-1:0)}function d(x){if(isNaN(x)||!isFinite(x))return f;if(x<0)return A(d(-x));const y=[];let T=1;for(let b=0;x>=T;b++)y[b]=x/T|0,T*=4294967296;return new o(y,0)}function h(x,y){if(x.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(x.charAt(0)=="-")return A(h(x.substring(1),y));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');const T=d(Math.pow(y,8));let b=f;for(let D=0;D<x.length;D+=8){var N=Math.min(8,x.length-D);const C=parseInt(x.substring(D,D+N),y);N<8?(N=d(Math.pow(y,N)),b=b.j(N).add(d(C))):(b=b.j(T),b=b.add(d(C)))}return b}var f=c(0),m=c(1),w=c(16777216);t=o.prototype,t.m=function(){if(S(this))return-A(this).m();let x=0,y=1;for(let T=0;T<this.g.length;T++){const b=this.i(T);x+=(b>=0?b:4294967296+b)*y,y*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(E(this))return"0";if(S(this))return"-"+A(this).toString(x);const y=d(Math.pow(x,6));var T=this;let b="";for(;;){const N=j(T,y).g;T=I(T,N.j(y));let D=((T.g.length>0?T.g[0]:T.h)>>>0).toString(x);if(T=N,E(T))return D+b;for(;D.length<6;)D="0"+D;b=D+b}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function E(x){if(x.h!=0)return!1;for(let y=0;y<x.g.length;y++)if(x.g[y]!=0)return!1;return!0}function S(x){return x.h==-1}t.l=function(x){return x=I(this,x),S(x)?-1:E(x)?0:1};function A(x){const y=x.g.length,T=[];for(let b=0;b<y;b++)T[b]=~x.g[b];return new o(T,~x.h).add(m)}t.abs=function(){return S(this)?A(this):this},t.add=function(x){const y=Math.max(this.g.length,x.g.length),T=[];let b=0;for(let N=0;N<=y;N++){let D=b+(this.i(N)&65535)+(x.i(N)&65535),C=(D>>>16)+(this.i(N)>>>16)+(x.i(N)>>>16);b=C>>>16,D&=65535,C&=65535,T[N]=C<<16|D}return new o(T,T[T.length-1]&-2147483648?-1:0)};function I(x,y){return x.add(A(y))}t.j=function(x){if(E(this)||E(x))return f;if(S(this))return S(x)?A(this).j(A(x)):A(A(this).j(x));if(S(x))return A(this.j(A(x)));if(this.l(w)<0&&x.l(w)<0)return d(this.m()*x.m());const y=this.g.length+x.g.length,T=[];for(var b=0;b<2*y;b++)T[b]=0;for(b=0;b<this.g.length;b++)for(let N=0;N<x.g.length;N++){const D=this.i(b)>>>16,C=this.i(b)&65535,B=x.i(N)>>>16,te=x.i(N)&65535;T[2*b+2*N]+=C*te,v(T,2*b+2*N),T[2*b+2*N+1]+=D*te,v(T,2*b+2*N+1),T[2*b+2*N+1]+=C*B,v(T,2*b+2*N+1),T[2*b+2*N+2]+=D*B,v(T,2*b+2*N+2)}for(x=0;x<y;x++)T[x]=T[2*x+1]<<16|T[2*x];for(x=y;x<2*y;x++)T[x]=0;return new o(T,0)};function v(x,y){for(;(x[y]&65535)!=x[y];)x[y+1]+=x[y]>>>16,x[y]&=65535,y++}function _(x,y){this.g=x,this.h=y}function j(x,y){if(E(y))throw Error("division by zero");if(E(x))return new _(f,f);if(S(x))return y=j(A(x),y),new _(A(y.g),A(y.h));if(S(y))return y=j(x,A(y)),new _(A(y.g),y.h);if(x.g.length>30){if(S(x)||S(y))throw Error("slowDivide_ only works with positive integers.");for(var T=m,b=y;b.l(x)<=0;)T=k(T),b=k(b);var N=R(T,1),D=R(b,1);for(b=R(b,2),T=R(T,2);!E(b);){var C=D.add(b);C.l(x)<=0&&(N=N.add(T),D=C),b=R(b,1),T=R(T,1)}return y=I(x,N.j(y)),new _(N,y)}for(N=f;x.l(y)>=0;){for(T=Math.max(1,Math.floor(x.m()/y.m())),b=Math.ceil(Math.log(T)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),D=d(T),C=D.j(y);S(C)||C.l(x)>0;)T-=b,D=d(T),C=D.j(y);E(D)&&(D=m),N=N.add(D),x=I(x,C)}return new _(N,x)}t.B=function(x){return j(this,x).h},t.and=function(x){const y=Math.max(this.g.length,x.g.length),T=[];for(let b=0;b<y;b++)T[b]=this.i(b)&x.i(b);return new o(T,this.h&x.h)},t.or=function(x){const y=Math.max(this.g.length,x.g.length),T=[];for(let b=0;b<y;b++)T[b]=this.i(b)|x.i(b);return new o(T,this.h|x.h)},t.xor=function(x){const y=Math.max(this.g.length,x.g.length),T=[];for(let b=0;b<y;b++)T[b]=this.i(b)^x.i(b);return new o(T,this.h^x.h)};function k(x){const y=x.g.length+1,T=[];for(let b=0;b<y;b++)T[b]=x.i(b)<<1|x.i(b-1)>>>31;return new o(T,x.h)}function R(x,y){const T=y>>5;y%=32;const b=x.g.length-T,N=[];for(let D=0;D<b;D++)N[D]=y>0?x.i(D+T)>>>y|x.i(D+T+1)<<32-y:x.i(D+T);return new o(N,x.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,sb=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,pi=o}).apply(typeof d1<"u"?d1:typeof self<"u"?self:typeof window<"u"?window:{});var bd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ib,uc,ob,gh,xy,ab,lb,cb;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof bd=="object"&&bd];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var P=0;P<u.length-1;P++){var O=u[P];if(!(O in g))break e;g=g[O]}u=u[u.length-1],P=g[u],p=p(P),p!=P&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],P;for(P in p)Object.prototype.hasOwnProperty.call(p,P)&&g.push([P,p[P]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function c(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=c,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var P=g.slice();return P.push.apply(P,arguments),u.apply(this,P)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(P,O,F){for(var X=Array(arguments.length-2),Ee=2;Ee<arguments.length;Ee++)X[Ee-2]=arguments[Ee];return p.prototype[O].apply(P,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){const p=u.length;if(p>0){const g=Array(p);for(let P=0;P<p;P++)g[P]=u[P];return g}return[]}function E(u,p){for(let P=1;P<arguments.length;P++){const O=arguments[P];var g=typeof O;if(g=g!="object"?g:O?Array.isArray(O)?"array":g:"null",g=="array"||g=="object"&&typeof O.length=="number"){g=u.length||0;const F=O.length||0;u.length=g+F;for(let X=0;X<F;X++)u[g+X]=O[X]}else u.push(O)}}class S{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function A(u){o.setTimeout(()=>{throw u},0)}function I(){var u=x;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class v{constructor(){this.h=this.g=null}add(p,g){const P=_.get();P.set(p,g),this.h?this.h.next=P:this.g=P,this.h=P}}var _=new S(()=>new j,u=>u.reset());class j{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let k,R=!1,x=new v,y=()=>{const u=Promise.resolve(void 0);k=()=>{u.then(T)}};function T(){for(var u;u=I();){try{u.h.call(u.g)}catch(g){A(g)}var p=_;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}R=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function N(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}N.prototype.h=function(){this.defaultPrevented=!0};var D=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function C(u){return/^[\s\xa0]*$/.test(u)}function B(u,p){N.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(B,N),B.prototype.init=function(u,p){const g=this.type=u.type,P=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,P?(this.clientX=P.clientX!==void 0?P.clientX:P.pageX,this.clientY=P.clientY!==void 0?P.clientY:P.pageY,this.screenX=P.screenX||0,this.screenY=P.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&B.Z.h.call(this)},B.prototype.h=function(){B.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var te="closure_listenable_"+(Math.random()*1e6|0),ne=0;function Ie(u,p,g,P,O){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!P,this.ha=O,this.key=++ne,this.da=this.fa=!1}function H(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function Y(u,p,g){for(const P in u)p.call(g,u[P],P,u)}function de(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function ge(u){const p={};for(const g in u)p[g]=u[g];return p}const ve="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function De(u,p){let g,P;for(let O=1;O<arguments.length;O++){P=arguments[O];for(g in P)u[g]=P[g];for(let F=0;F<ve.length;F++)g=ve[F],Object.prototype.hasOwnProperty.call(P,g)&&(u[g]=P[g])}}function $e(u){this.src=u,this.g={},this.h=0}$e.prototype.add=function(u,p,g,P,O){const F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);const X=z(u,p,P,O);return X>-1?(p=u[X],g||(p.fa=!1)):(p=new Ie(p,this.src,F,!!P,O),p.fa=g,u.push(p)),p};function K(u,p){const g=p.type;if(g in u.g){var P=u.g[g],O=Array.prototype.indexOf.call(P,p,void 0),F;(F=O>=0)&&Array.prototype.splice.call(P,O,1),F&&(H(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function z(u,p,g,P){for(let O=0;O<u.length;++O){const F=u[O];if(!F.da&&F.listener==p&&F.capture==!!g&&F.ha==P)return O}return-1}var he="closure_lm_"+(Math.random()*1e6|0),Re={};function Ye(u,p,g,P,O){if(Array.isArray(p)){for(let F=0;F<p.length;F++)Ye(u,p[F],g,P,O);return null}return g=ze(g),u&&u[te]?u.J(p,g,a(P)?!!P.capture:!1,O):Q(u,p,g,!1,P,O)}function Q(u,p,g,P,O,F){if(!p)throw Error("Invalid event type");const X=a(O)?!!O.capture:!!O;let Ee=Ge(u);if(Ee||(u[he]=Ee=new $e(u)),g=Ee.add(p,g,P,X,F),g.proxy)return g;if(P=pe(),g.proxy=P,P.src=u,P.listener=g,u.addEventListener)D||(O=X),O===void 0&&(O=!1),u.addEventListener(p.toString(),P,O);else if(u.attachEvent)u.attachEvent(Me(p.toString()),P);else if(u.addListener&&u.removeListener)u.addListener(P);else throw Error("addEventListener and attachEvent are unavailable.");return g}function pe(){function u(g){return p.call(u.src,u.listener,g)}const p=Fe;return u}function L(u,p,g,P,O){if(Array.isArray(p))for(var F=0;F<p.length;F++)L(u,p[F],g,P,O);else P=a(P)?!!P.capture:!!P,g=ze(g),u&&u[te]?(u=u.i,F=String(p).toString(),F in u.g&&(p=u.g[F],g=z(p,g,P,O),g>-1&&(H(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[F],u.h--)))):u&&(u=Ge(u))&&(p=u.g[p.toString()],u=-1,p&&(u=z(p,g,P,O)),(g=u>-1?p[u]:null)&&Z(g))}function Z(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[te])K(p.i,u);else{var g=u.type,P=u.proxy;p.removeEventListener?p.removeEventListener(g,P,u.capture):p.detachEvent?p.detachEvent(Me(g),P):p.addListener&&p.removeListener&&p.removeListener(P),(g=Ge(p))?(K(g,u),g.h==0&&(g.src=null,p[he]=null)):H(u)}}}function Me(u){return u in Re?Re[u]:Re[u]="on"+u}function Fe(u,p){if(u.da)u=!0;else{p=new B(p,this);const g=u.listener,P=u.ha||u.src;u.fa&&Z(u),u=g.call(P,p)}return u}function Ge(u){return u=u[he],u instanceof $e?u:null}var Ct="__closure_events_fn_"+(Math.random()*1e9>>>0);function ze(u){return typeof u=="function"?u:(u[Ct]||(u[Ct]=function(p){return u.handleEvent(p)}),u[Ct])}function _e(){b.call(this),this.i=new $e(this),this.M=this,this.G=null}f(_e,b),_e.prototype[te]=!0,_e.prototype.removeEventListener=function(u,p,g,P){L(this,u,p,g,P)};function Ve(u,p){var g,P=u.G;if(P)for(g=[];P;P=P.G)g.push(P);if(u=u.M,P=p.type||p,typeof p=="string")p=new N(p,u);else if(p instanceof N)p.target=p.target||u;else{var O=p;p=new N(P,u),De(p,O)}O=!0;let F,X;if(g)for(X=g.length-1;X>=0;X--)F=p.g=g[X],O=Br(F,P,!0,p)&&O;if(F=p.g=u,O=Br(F,P,!0,p)&&O,O=Br(F,P,!1,p)&&O,g)for(X=0;X<g.length;X++)F=p.g=g[X],O=Br(F,P,!1,p)&&O}_e.prototype.N=function(){if(_e.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let P=0;P<g.length;P++)H(g[P]);delete u.g[p],u.h--}}this.G=null},_e.prototype.J=function(u,p,g,P){return this.i.add(String(u),p,!1,g,P)},_e.prototype.K=function(u,p,g,P){return this.i.add(String(u),p,!0,g,P)};function Br(u,p,g,P){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let O=!0;for(let F=0;F<p.length;++F){const X=p[F];if(X&&!X.da&&X.capture==g){const Ee=X.listener,kt=X.ha||X.src;X.fa&&K(u.i,X),O=Ee.call(kt,P)!==!1&&O}}return O&&!P.defaultPrevented}function Wu(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function Hu(u){u.g=Wu(()=>{u.g=null,u.i&&(u.i=!1,Hu(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class qu extends b{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:Hu(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ts(u){b.call(this),this.h=u,this.g={}}f(Ts,b);var Ku=[];function Qu(u){Y(u.g,function(p,g){this.g.hasOwnProperty(g)&&Z(p)},u),u.g={}}Ts.prototype.N=function(){Ts.Z.N.call(this),Qu(this)},Ts.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var kl=o.JSON.stringify,Lp=o.JSON.parse,Fp=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function Oo(){}function Yu(){}var wr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Ir(){N.call(this,"d")}f(Ir,N);function Lo(){N.call(this,"c")}f(Lo,N);var Yt={},Fo=null;function Mi(){return Fo=Fo||new _e}Yt.Ia="serverreachability";function Ju(u){N.call(this,Yt.Ia,u)}f(Ju,N);function U(u){const p=Mi();Ve(p,new Ju(p))}Yt.STAT_EVENT="statevent";function se(u,p){N.call(this,Yt.STAT_EVENT,u),this.stat=p}f(se,N);function ce(u){const p=Mi();Ve(p,new se(p,u))}Yt.Ja="timingevent";function Oe(u,p){N.call(this,Yt.Ja,u),this.size=p}f(Oe,N);function bn(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Gn(){this.g=!0}Gn.prototype.ua=function(){this.g=!1};function Ok(u,p,g,P,O,F){u.info(function(){if(u.g)if(F){var X="",Ee=F.split("&");for(let Qe=0;Qe<Ee.length;Qe++){var kt=Ee[Qe].split("=");if(kt.length>1){const Mt=kt[0];kt=kt[1];const Tr=Mt.split("_");X=Tr.length>=2&&Tr[1]=="type"?X+(Mt+"="+kt+"&"):X+(Mt+"=redacted&")}}}else X=null;else X=F;return"XMLHTTP REQ ("+P+") [attempt "+O+"]: "+p+`
`+g+`
`+X})}function Lk(u,p,g,P,O,F,X){u.info(function(){return"XMLHTTP RESP ("+P+") [ attempt "+O+"]: "+p+`
`+g+`
`+F+" "+X})}function zo(u,p,g,P){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+zk(u,g)+(P?" "+P:"")})}function Fk(u,p){u.info(function(){return"TIMEOUT: "+p})}Gn.prototype.info=function(){};function zk(u,p){if(!u.g)return p;if(!p)return null;try{const F=JSON.parse(p);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var g=F[u];if(!(g.length<2)){var P=g[1];if(Array.isArray(P)&&!(P.length<1)){var O=P[0];if(O!="noop"&&O!="stop"&&O!="close")for(let X=1;X<P.length;X++)P[X]=""}}}}return kl(F)}catch{return p}}var Xu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},O0={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},L0;function zp(){}f(zp,Oo),zp.prototype.g=function(){return new XMLHttpRequest},L0=new zp;function Rl(u){return encodeURIComponent(String(u))}function Uk(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function Ss(u,p,g,P){this.j=u,this.i=p,this.l=g,this.S=P||1,this.V=new Ts(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new F0}function F0(){this.i=null,this.g="",this.h=!1}var z0={},Up={};function Bp(u,p,g){u.M=1,u.A=ed(Er(p)),u.u=g,u.R=!0,U0(u,null)}function U0(u,p){u.F=Date.now(),Zu(u),u.B=Er(u.A);var g=u.B,P=u.S;Array.isArray(P)||(P=[String(P)]),t_(g.i,"t",P),u.C=0,g=u.j.L,u.h=new F0,u.g=x_(u.j,g?p:null,!u.u),u.P>0&&(u.O=new qu(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,P=u.ba;var O="readystatechange";Array.isArray(O)||(O&&(Ku[0]=O.toString()),O=Ku);for(let F=0;F<O.length;F++){const X=Ye(g,O[F],P||p.handleEvent,!1,p.h||p);if(!X)break;p.g[X.key]=X}p=u.J?ge(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),U(),Ok(u.i,u.v,u.B,u.l,u.S,u.u)}Ss.prototype.ba=function(u){u=u.target;const p=this.O;p&&Ps(u)==3?p.j():this.Y(u)},Ss.prototype.Y=function(u){try{if(u==this.g)e:{const Ee=Ps(this.g),kt=this.g.ya(),Qe=this.g.ca();if(!(Ee<3)&&(Ee!=3||this.g&&(this.h.h||this.g.la()||l_(this.g)))){this.K||Ee!=4||kt==7||(kt==8||Qe<=0?U(3):U(2)),Gp(this);var p=this.g.ca();this.X=p;var g=Bk(this);if(this.o=p==200,Lk(this.i,this.v,this.B,this.l,this.S,Ee,p),this.o){if(this.U&&!this.L){t:{if(this.g){var P,O=this.g;if((P=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!C(P)){var F=P;break t}}F=null}if(u=F)zo(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Wp(this,u);else{this.o=!1,this.m=3,ce(12),Vi(this),jl(this);break e}}if(this.R){u=!0;let Mt;for(;!this.K&&this.C<g.length;)if(Mt=Gk(this,g),Mt==Up){Ee==4&&(this.m=4,ce(14),u=!1),zo(this.i,this.l,null,"[Incomplete Response]");break}else if(Mt==z0){this.m=4,ce(15),zo(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else zo(this.i,this.l,Mt,null),Wp(this,Mt);if(B0(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ee!=4||g.length!=0||this.h.h||(this.m=1,ce(16),u=!1),this.o=this.o&&u,!u)zo(this.i,this.l,g,"[Invalid Chunked Response]"),Vi(this),jl(this);else if(g.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),Zp(X),X.P=!0,ce(11))}}else zo(this.i,this.l,g,null),Wp(this,g);Ee==4&&Vi(this),this.o&&!this.K&&(Ee==4?m_(this.j,this):(this.o=!1,Zu(this)))}else sR(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,ce(12)):(this.m=0,ce(13)),Vi(this),jl(this)}}}catch{}finally{}};function Bk(u){if(!B0(u))return u.g.la();const p=l_(u.g);if(p==="")return"";let g="";const P=p.length,O=Ps(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Vi(u),jl(u),"";u.h.i=new o.TextDecoder}for(let F=0;F<P;F++)u.h.h=!0,g+=u.h.i.decode(p[F],{stream:!(O&&F==P-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function B0(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function Gk(u,p){var g=u.C,P=p.indexOf(`
`,g);return P==-1?Up:(g=Number(p.substring(g,P)),isNaN(g)?z0:(P+=1,P+g>p.length?Up:(p=p.slice(P,P+g),u.C=P+g,p)))}Ss.prototype.cancel=function(){this.K=!0,Vi(this)};function Zu(u){u.T=Date.now()+u.H,G0(u,u.H)}function G0(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=bn(d(u.aa,u),p)}function Gp(u){u.D&&(o.clearTimeout(u.D),u.D=null)}Ss.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(Fk(this.i,this.B),this.M!=2&&(U(),ce(17)),Vi(this),this.m=2,jl(this)):G0(this,this.T-u)};function jl(u){u.j.I==0||u.K||m_(u.j,u)}function Vi(u){Gp(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Qu(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function Wp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||Hp(g.h,u))){if(!u.L&&Hp(g.h,u)&&g.I==3){try{var P=g.Ba.g.parse(p)}catch{P=null}if(Array.isArray(P)&&P.length==3){var O=P;if(O[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)id(g),rd(g);else break e;Xp(g),ce(18)}}else g.xa=O[1],0<g.xa-g.K&&O[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=bn(d(g.Va,g),6e3));q0(g.h)<=1&&g.ta&&(g.ta=void 0)}else Li(g,11)}else if((u.L||g.g==u)&&id(g),!C(p))for(O=g.Ba.g.parse(p),p=0;p<O.length;p++){let Qe=O[p];const Mt=Qe[0];if(!(Mt<=g.K))if(g.K=Mt,Qe=Qe[1],g.I==2)if(Qe[0]=="c"){g.M=Qe[1],g.ba=Qe[2];const Tr=Qe[3];Tr!=null&&(g.ka=Tr,g.j.info("VER="+g.ka));const Fi=Qe[4];Fi!=null&&(g.za=Fi,g.j.info("SVER="+g.za));const Cs=Qe[5];Cs!=null&&typeof Cs=="number"&&Cs>0&&(P=1.5*Cs,g.O=P,g.j.info("backChannelRequestTimeoutMs_="+P)),P=g;const ks=u.g;if(ks){const ad=ks.g?ks.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ad){var F=P.h;F.g||ad.indexOf("spdy")==-1&&ad.indexOf("quic")==-1&&ad.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(qp(F,F.h),F.h=null))}if(P.G){const em=ks.g?ks.g.getResponseHeader("X-HTTP-Session-Id"):null;em&&(P.wa=em,Ze(P.J,P.G,em))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),P=g;var X=u;if(P.na=v_(P,P.L?P.ba:null,P.W),X.L){K0(P.h,X);var Ee=X,kt=P.O;kt&&(Ee.H=kt),Ee.D&&(Gp(Ee),Zu(Ee)),P.g=X}else f_(P);g.i.length>0&&sd(g)}else Qe[0]!="stop"&&Qe[0]!="close"||Li(g,7);else g.I==3&&(Qe[0]=="stop"||Qe[0]=="close"?Qe[0]=="stop"?Li(g,7):Jp(g):Qe[0]!="noop"&&g.l&&g.l.qa(Qe),g.A=0)}}U(4)}catch{}}var Wk=class{constructor(u,p){this.g=u,this.map=p}};function W0(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function H0(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function q0(u){return u.h?1:u.g?u.g.size:0}function Hp(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function qp(u,p){u.g?u.g.add(p):u.h=p}function K0(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}W0.prototype.cancel=function(){if(this.i=Q0(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function Q0(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return w(u.i)}var Y0=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Hk(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const P=u[g].indexOf("=");let O,F=null;P>=0?(O=u[g].substring(0,P),F=u[g].substring(P+1)):O=u[g],p(O,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function As(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof As?(this.l=u.l,Nl(this,u.j),this.o=u.o,this.g=u.g,Dl(this,u.u),this.h=u.h,Kp(this,n_(u.i)),this.m=u.m):u&&(p=String(u).match(Y0))?(this.l=!1,Nl(this,p[1]||"",!0),this.o=$l(p[2]||""),this.g=$l(p[3]||"",!0),Dl(this,p[4]),this.h=$l(p[5]||"",!0),Kp(this,p[6]||"",!0),this.m=$l(p[7]||"")):(this.l=!1,this.i=new Vl(null,this.l))}As.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Ml(p,J0,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Ml(p,J0,!0),"@"),u.push(Rl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Ml(g,g.charAt(0)=="/"?Qk:Kk,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Ml(g,Jk)),u.join("")},As.prototype.resolve=function(u){const p=Er(this);let g=!!u.j;g?Nl(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var P=u.h;if(g)Dl(p,u.u);else if(g=!!u.h){if(P.charAt(0)!="/")if(this.g&&!this.h)P="/"+P;else{var O=p.h.lastIndexOf("/");O!=-1&&(P=p.h.slice(0,O+1)+P)}if(O=P,O==".."||O==".")P="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){P=O.lastIndexOf("/",0)==0,O=O.split("/");const F=[];for(let X=0;X<O.length;){const Ee=O[X++];Ee=="."?P&&X==O.length&&F.push(""):Ee==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),P&&X==O.length&&F.push("")):(F.push(Ee),P=!0)}P=F.join("/")}else P=O}return g?p.h=P:g=u.i.toString()!=="",g?Kp(p,n_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function Er(u){return new As(u)}function Nl(u,p,g){u.j=g?$l(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Dl(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Kp(u,p,g){p instanceof Vl?(u.i=p,Xk(u.i,u.l)):(g||(p=Ml(p,Yk)),u.i=new Vl(p,u.l))}function Ze(u,p,g){u.i.set(p,g)}function ed(u){return Ze(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function $l(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Ml(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,qk),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function qk(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var J0=/[#\/\?@]/g,Kk=/[#\?:]/g,Qk=/[#\?]/g,Yk=/[#\?@]/g,Jk=/#/g;function Vl(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Oi(u){u.g||(u.g=new Map,u.h=0,u.i&&Hk(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=Vl.prototype,t.add=function(u,p){Oi(this),this.i=null,u=Uo(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function X0(u,p){Oi(u),p=Uo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function Z0(u,p){return Oi(u),p=Uo(u,p),u.g.has(p)}t.forEach=function(u,p){Oi(this),this.g.forEach(function(g,P){g.forEach(function(O){u.call(p,O,P,this)},this)},this)};function e_(u,p){Oi(u);let g=[];if(typeof p=="string")Z0(u,p)&&(g=g.concat(u.g.get(Uo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return Oi(this),this.i=null,u=Uo(this,u),Z0(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=e_(this,u),u.length>0?String(u[0]):p):p};function t_(u,p,g){X0(u,p),g.length>0&&(u.i=null,u.g.set(Uo(u,p),w(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let P=0;P<p.length;P++){var g=p[P];const O=Rl(g);g=e_(this,g);for(let F=0;F<g.length;F++){let X=O;g[F]!==""&&(X+="="+Rl(g[F])),u.push(X)}}return this.i=u.join("&")};function n_(u){const p=new Vl;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Uo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function Xk(u,p){p&&!u.j&&(Oi(u),u.i=null,u.g.forEach(function(g,P){const O=P.toLowerCase();P!=O&&(X0(this,P),t_(this,O,g))},u)),u.j=p}function Zk(u,p){const g=new Gn;if(o.Image){const P=new Image;P.onload=h(bs,g,"TestLoadImage: loaded",!0,p,P),P.onerror=h(bs,g,"TestLoadImage: error",!1,p,P),P.onabort=h(bs,g,"TestLoadImage: abort",!1,p,P),P.ontimeout=h(bs,g,"TestLoadImage: timeout",!1,p,P),o.setTimeout(function(){P.ontimeout&&P.ontimeout()},1e4),P.src=u}else p(!1)}function eR(u,p){const g=new Gn,P=new AbortController,O=setTimeout(()=>{P.abort(),bs(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:P.signal}).then(F=>{clearTimeout(O),F.ok?bs(g,"TestPingServer: ok",!0,p):bs(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(O),bs(g,"TestPingServer: error",!1,p)})}function bs(u,p,g,P,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),P(g)}catch{}}function tR(){this.g=new Fp}function Qp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Qp,Oo),Qp.prototype.g=function(){return new td(this.i,this.h)};function td(u,p){_e.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(td,_e),t=td.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,Ll(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ol(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Ll(this)),this.g&&(this.readyState=3,Ll(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;r_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function r_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Ol(this):Ll(this),this.readyState==3&&r_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Ol(this))},t.Na=function(u){this.g&&(this.response=u,Ol(this))},t.ga=function(){this.g&&Ol(this)};function Ol(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Ll(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function Ll(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(td.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function s_(u){let p="";return Y(u,function(g,P){p+=P,p+=":",p+=g,p+=`\r
`}),p}function Yp(u,p,g){e:{for(P in g){var P=!1;break e}P=!0}P||(g=s_(g),typeof u=="string"?g!=null&&Rl(g):Ze(u,p,g))}function pt(u){_e.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(pt,_e);var nR=/^https?$/i,rR=["POST","PUT"];t=pt.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,P){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():L0.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(F){i_(this,F);return}if(u=g||"",g=new Map(this.headers),P)if(Object.getPrototypeOf(P)===Object.prototype)for(var O in P)g.set(O,P[O]);else if(typeof P.keys=="function"&&typeof P.get=="function")for(const F of P.keys())g.set(F,P.get(F));else throw Error("Unknown input type for opt_headers: "+String(P));P=Array.from(g.keys()).find(F=>F.toLowerCase()=="content-type"),O=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(rR,p,void 0)>=0)||P||O||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[F,X]of g)this.g.setRequestHeader(F,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){i_(this,F)}};function i_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,o_(u),nd(u)}function o_(u){u.A||(u.A=!0,Ve(u,"complete"),Ve(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,Ve(this,"complete"),Ve(this,"abort"),nd(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),nd(this,!0)),pt.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?a_(this):this.Xa())},t.Xa=function(){a_(this)};function a_(u){if(u.h&&typeof i<"u"){if(u.v&&Ps(u)==4)setTimeout(u.Ca.bind(u),0);else if(Ve(u,"readystatechange"),Ps(u)==4){u.h=!1;try{const F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var P;if(P=F===0){let X=String(u.D).match(Y0)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),P=!nR.test(X?X.toLowerCase():"")}g=P}if(g)Ve(u,"complete"),Ve(u,"success");else{u.o=6;try{var O=Ps(u)>2?u.g.statusText:""}catch{O=""}u.l=O+" ["+u.ca()+"]",o_(u)}}finally{nd(u)}}}}function nd(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||Ve(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Ps(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Ps(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),Lp(p)}};function l_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function sR(u){const p={};u=(u.g&&Ps(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let P=0;P<u.length;P++){if(C(u[P]))continue;var g=Uk(u[P]);const O=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const F=p[O]||[];p[O]=F,F.push(g)}de(p,function(P){return P.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Fl(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function c_(u){this.za=0,this.i=[],this.j=new Gn,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Fl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Fl("baseRetryDelayMs",5e3,u),this.Za=Fl("retryDelaySeedMs",1e4,u),this.Ta=Fl("forwardChannelMaxRetries",2,u),this.va=Fl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new W0(u&&u.concurrentRequestLimit),this.Ba=new tR,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=c_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,P){ce(0),this.W=u,this.H=p||{},g&&P!==void 0&&(this.H.OSID=g,this.H.OAID=P),this.F=this.X,this.J=v_(this,null,this.W),sd(this)};function Jp(u){if(u_(u),u.I==3){var p=u.V++,g=Er(u.J);if(Ze(g,"SID",u.M),Ze(g,"RID",p),Ze(g,"TYPE","terminate"),zl(u,g),p=new Ss(u,u.j,p),p.M=2,p.A=ed(Er(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=x_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),Zu(p)}y_(u)}function rd(u){u.g&&(Zp(u),u.g.cancel(),u.g=null)}function u_(u){rd(u),u.v&&(o.clearTimeout(u.v),u.v=null),id(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function sd(u){if(!H0(u.h)&&!u.m){u.m=!0;var p=u.Ea;k||y(),R||(k(),R=!0),x.add(p,u),u.D=0}}function iR(u,p){return q0(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=bn(d(u.Ea,u,p),g_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const O=new Ss(this,this.j,u);let F=this.o;if(this.U&&(F?(F=ge(F),De(F,this.U)):F=this.U),this.u!==null||this.R||(O.J=F,F=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var P=this.i[g];if("__data__"in P.map&&(P=P.map.__data__,typeof P=="string")){P=P.length;break t}P=void 0}if(P===void 0)break;if(p+=P,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=h_(this,O,p),g=Er(this.J),Ze(g,"RID",u),Ze(g,"CVER",22),this.G&&Ze(g,"X-HTTP-Session-Id",this.G),zl(this,g),F&&(this.R?p="headers="+Rl(s_(F))+"&"+p:this.u&&Yp(g,this.u,F)),qp(this.h,O),this.Ra&&Ze(g,"TYPE","init"),this.S?(Ze(g,"$req",p),Ze(g,"SID","null"),O.U=!0,Bp(O,g,null)):Bp(O,g,p),this.I=2}}else this.I==3&&(u?d_(this,u):this.i.length==0||H0(this.h)||d_(this))};function d_(u,p){var g;p?g=p.l:g=u.V++;const P=Er(u.J);Ze(P,"SID",u.M),Ze(P,"RID",g),Ze(P,"AID",u.K),zl(u,P),u.u&&u.o&&Yp(P,u.u,u.o),g=new Ss(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=h_(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),qp(u.h,g),Bp(g,P,p)}function zl(u,p){u.H&&Y(u.H,function(g,P){Ze(p,P,g)}),u.l&&Y({},function(g,P){Ze(p,P,g)})}function h_(u,p,g){g=Math.min(u.i.length,g);const P=u.l?d(u.l.Ka,u.l,u):null;e:{var O=u.i;let Ee=-1;for(;;){const kt=["count="+g];Ee==-1?g>0?(Ee=O[0].g,kt.push("ofs="+Ee)):Ee=0:kt.push("ofs="+Ee);let Qe=!0;for(let Mt=0;Mt<g;Mt++){var F=O[Mt].g;const Tr=O[Mt].map;if(F-=Ee,F<0)Ee=Math.max(0,O[Mt].g-100),Qe=!1;else try{F="req"+F+"_"||"";try{var X=Tr instanceof Map?Tr:Object.entries(Tr);for(const[Fi,Cs]of X){let ks=Cs;a(Cs)&&(ks=kl(Cs)),kt.push(F+Fi+"="+encodeURIComponent(ks))}}catch(Fi){throw kt.push(F+"type="+encodeURIComponent("_badmap")),Fi}}catch{P&&P(Tr)}}if(Qe){X=kt.join("&");break e}}X=void 0}return u=u.i.splice(0,g),p.G=u,X}function f_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;k||y(),R||(k(),R=!0),x.add(p,u),u.A=0}}function Xp(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=bn(d(u.Da,u),g_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,p_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=bn(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ce(10),rd(this),p_(this))};function Zp(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function p_(u){u.g=new Ss(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=Er(u.na);Ze(p,"RID","rpc"),Ze(p,"SID",u.M),Ze(p,"AID",u.K),Ze(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&Ze(p,"TO",u.ia),Ze(p,"TYPE","xmlhttp"),zl(u,p),u.u&&u.o&&Yp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=ed(Er(p)),g.u=null,g.R=!0,U0(g,u)}t.Va=function(){this.C!=null&&(this.C=null,rd(this),Xp(this),ce(19))};function id(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function m_(u,p){var g=null;if(u.g==p){id(u),Zp(u),u.g=null;var P=2}else if(Hp(u.h,p))g=p.G,K0(u.h,p),P=1;else return;if(u.I!=0){if(p.o)if(P==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var O=u.D;P=Mi(),Ve(P,new Oe(P,g)),sd(u)}else f_(u);else if(O=p.m,O==3||O==0&&p.X>0||!(P==1&&iR(u,p)||P==2&&Xp(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),O){case 1:Li(u,5);break;case 4:Li(u,10);break;case 3:Li(u,6);break;default:Li(u,2)}}}function g_(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Li(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),P=u.Ua;const O=!P;P=new As(P||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Nl(P,"https"),ed(P),O?Zk(P.toString(),g):eR(P.toString(),g)}else ce(2);u.I=0,u.l&&u.l.pa(p),y_(u),u_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),ce(2)):(this.j.info("Failed to ping google.com"),ce(1))};function y_(u){if(u.I=0,u.ja=[],u.l){const p=Q0(u.h);(p.length!=0||u.i.length!=0)&&(E(u.ja,p),E(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function v_(u,p,g){var P=g instanceof As?Er(g):new As(g);if(P.g!="")p&&(P.g=p+"."+P.g),Dl(P,P.u);else{var O=o.location;P=O.protocol,p=p?p+"."+O.hostname:O.hostname,O=+O.port;const F=new As(null);P&&Nl(F,P),p&&(F.g=p),O&&Dl(F,O),g&&(F.h=g),P=F}return g=u.G,p=u.wa,g&&p&&Ze(P,g,p),Ze(P,"VER",u.ka),zl(u,P),P}function x_(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new pt(new Qp({ab:g})):new pt(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function __(){}t=__.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function od(){}od.prototype.g=function(u,p){return new Pn(u,p)};function Pn(u,p){_e.call(this),this.g=new c_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!C(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!C(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Bo(this)}f(Pn,_e),Pn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Pn.prototype.close=function(){Jp(this.g)},Pn.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=kl(u),u=g);p.i.push(new Wk(p.Ya++,u)),p.I==3&&sd(p)},Pn.prototype.N=function(){this.g.l=null,delete this.j,Jp(this.g),delete this.g,Pn.Z.N.call(this)};function w_(u){Ir.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(w_,Ir);function I_(){Lo.call(this),this.status=1}f(I_,Lo);function Bo(u){this.g=u}f(Bo,__),Bo.prototype.ra=function(){Ve(this.g,"a")},Bo.prototype.qa=function(u){Ve(this.g,new w_(u))},Bo.prototype.pa=function(u){Ve(this.g,new I_)},Bo.prototype.oa=function(){Ve(this.g,"b")},od.prototype.createWebChannel=od.prototype.g,Pn.prototype.send=Pn.prototype.o,Pn.prototype.open=Pn.prototype.m,Pn.prototype.close=Pn.prototype.close,cb=function(){return new od},lb=function(){return Mi()},ab=Yt,xy={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Xu.NO_ERROR=0,Xu.TIMEOUT=8,Xu.HTTP_ERROR=6,gh=Xu,O0.COMPLETE="complete",ob=O0,Yu.EventType=wr,wr.OPEN="a",wr.CLOSE="b",wr.ERROR="c",wr.MESSAGE="d",_e.prototype.listen=_e.prototype.J,uc=Yu,pt.prototype.listenOnce=pt.prototype.K,pt.prototype.getLastError=pt.prototype.Ha,pt.prototype.getLastErrorCode=pt.prototype.ya,pt.prototype.getStatus=pt.prototype.ca,pt.prototype.getResponseJson=pt.prototype.La,pt.prototype.getResponseText=pt.prototype.la,pt.prototype.send=pt.prototype.ea,pt.prototype.setWithCredentials=pt.prototype.Fa,ib=pt}).apply(typeof bd<"u"?bd:typeof self<"u"?self:typeof window<"u"?window:{});const h1="@firebase/firestore",f1="4.9.2";/**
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
 */class en{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}en.UNAUTHENTICATED=new en(null),en.GOOGLE_CREDENTIALS=new en("google-credentials-uid"),en.FIRST_PARTY=new en("first-party-uid"),en.MOCK_USER=new en("mock-user");/**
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
 */let vl="12.3.0";/**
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
 */const _o=new ix("@firebase/firestore");function na(){return _o.logLevel}function W(t,...e){if(_o.logLevel<=Pe.DEBUG){const n=e.map(lx);_o.debug(`Firestore (${vl}): ${t}`,...n)}}function xt(t,...e){if(_o.logLevel<=Pe.ERROR){const n=e.map(lx);_o.error(`Firestore (${vl}): ${t}`,...n)}}function su(t,...e){if(_o.logLevel<=Pe.WARN){const n=e.map(lx);_o.warn(`Firestore (${vl}): ${t}`,...n)}}function lx(t){if(typeof t=="string")return t;try{/**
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
 */function re(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,ub(t,r,n)}function ub(t,e,n){let r=`FIRESTORE (${vl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw xt(r),new Error(r)}function le(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||ub(e,s,r)}function oe(t,e){return t}/**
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
 */const G={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class J extends ys{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Xn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class _M{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class wM{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(en.UNAUTHENTICATED))}shutdown(){}}class IM{constructor(e){this.t=e,this.currentUser=en.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){le(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new Xn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Xn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},a=c=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Xn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(le(typeof r.accessToken=="string",31837,{l:r}),new _M(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return le(e===null||typeof e=="string",2055,{h:e}),new en(e)}}class EM{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=en.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class TM{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new EM(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(en.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class p1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class SM{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Nn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){le(this.o===void 0,3512);const r=i=>{i.error!=null&&W("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,W("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new p1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(le(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new p1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function AM(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class cx{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=AM(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function we(t,e){return t<e?-1:t>e?1:0}function _y(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Vm(s)===Vm(i)?we(s,i):Vm(s)?1:-1}return we(t.length,e.length)}const bM=55296,PM=57343;function Vm(t){const e=t.charCodeAt(0);return e>=bM&&e<=PM}function Wa(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function db(t){return t+"\0"}/**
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
 */const m1="__name__";class Pr{constructor(e,n,r){n===void 0?n=0:n>e.length&&re(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&re(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Pr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Pr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Pr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return we(e.length,n.length)}static compareSegments(e,n){const r=Pr.isNumericId(e),s=Pr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Pr.extractNumericId(e).compare(Pr.extractNumericId(n)):_y(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return pi.fromString(e.substring(4,e.length-2))}}class Ne extends Pr{construct(e,n,r){return new Ne(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new J(G.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Ne(n)}static emptyPath(){return new Ne([])}}const CM=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ct extends Pr{construct(e,n,r){return new ct(e,n,r)}static isValidIdentifier(e){return CM.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ct.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===m1}static keyField(){return new ct([m1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new J(G.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new J(G.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new J(G.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new J(G.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ct(n)}static emptyPath(){return new ct([])}}/**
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
 */class ee{constructor(e){this.path=e}static fromPath(e){return new ee(Ne.fromString(e))}static fromName(e){return new ee(Ne.fromString(e).popFirst(5))}static empty(){return new ee(Ne.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ne.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Ne.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ee(new Ne(e.slice()))}}/**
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
 */function hb(t,e,n){if(!n)throw new J(G.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function kM(t,e,n,r){if(e===!0&&r===!0)throw new J(G.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function g1(t){if(!ee.isDocumentKey(t))throw new J(G.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function y1(t){if(ee.isDocumentKey(t))throw new J(G.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function fb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function ux(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":re(12329,{type:typeof t})}function rn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new J(G.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=ux(t);throw new J(G.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Pt(t,e){const n={typeString:t};return e&&(n.value=e),n}function bu(t,e){if(!fb(t))throw new J(G.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new J(G.INVALID_ARGUMENT,n);return!0}/**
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
 */const v1=-62135596800,x1=1e6;class Be{static now(){return Be.fromMillis(Date.now())}static fromDate(e){return Be.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*x1);return new Be(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new J(G.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new J(G.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<v1)throw new J(G.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(G.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/x1}_compareTo(e){return this.seconds===e.seconds?we(this.nanoseconds,e.nanoseconds):we(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Be._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(bu(e,Be._jsonSchema))return new Be(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-v1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Be._jsonSchemaVersion="firestore/timestamp/1.0",Be._jsonSchema={type:Pt("string",Be._jsonSchemaVersion),seconds:Pt("number"),nanoseconds:Pt("number")};/**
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
 */class ue{static fromTimestamp(e){return new ue(e)}static min(){return new ue(new Be(0,0))}static max(){return new ue(new Be(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ha=-1;class df{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function wy(t){return t.fields.find(e=>e.kind===2)}function Wi(t){return t.fields.filter(e=>e.kind!==2)}df.UNKNOWN_ID=-1;class yh{constructor(e,n){this.fieldPath=e,this.kind=n}}class iu{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new iu(0,Fn.min())}}function pb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ue.fromTimestamp(r===1e9?new Be(n+1,0):new Be(n,r));return new Fn(s,ee.empty(),e)}function mb(t){return new Fn(t.readTime,t.key,Ha)}class Fn{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Fn(ue.min(),ee.empty(),Ha)}static max(){return new Fn(ue.max(),ee.empty(),Ha)}}function dx(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ee.comparator(t.documentKey,e.documentKey),n!==0?n:we(t.largestBatchId,e.largestBatchId))}/**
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
 */const gb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class yb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Pi(t){if(t.code!==G.FAILED_PRECONDITION||t.message!==gb)throw t;W("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&re(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new V((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof V?n:V.resolve(n)}catch(n){return V.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):V.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):V.reject(n)}static resolve(e){return new V((n,r)=>{n(e)})}static reject(e){return new V((n,r)=>{r(e)})}static waitFor(e){return new V((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},c=>r(c))}),o=!0,i===s&&n()})}static or(e){let n=V.resolve(!1);for(const r of e)n=n.next(s=>s?V.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new V((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const d=c;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new V((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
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
 */const jn="SimpleDb";class hp{static open(e,n,r,s){try{return new hp(n,e.transaction(s,r))}catch(i){throw new Sc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new Xn,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new Sc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=hx(r.target.error);this.S.reject(new Sc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(W(jn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new jM(n)}}class mi{static delete(e){return W(jn,"Removing database:",e),Ki(WA().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!XA())return!1;if(mi.F())return!0;const e=Dt(),n=mi.M(e),r=0<n&&n<10,s=vb(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,mi.M(Dt())===12.2&&xt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(W(jn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new Sc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new J(G.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new J(G.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Sc(e,o))},s.onupgradeneeded=i=>{W(jn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{W(jn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=hp.open(this.db,e,i?"readonly":"readwrite",r),c=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),V.reject(d))).toPromise();return c.catch(()=>{}),await a.D,c}catch(a){const c=a,d=c.name!=="FirebaseError"&&o<3;if(W(jn,"Transaction failed with error:",c.message,"Retrying:",d),this.close(),!d)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}}function vb(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class RM{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return Ki(this.U.delete())}}class Sc extends J{constructor(e,n){super(G.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function Ci(t){return t.name==="IndexedDbTransactionError"}class jM{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(W(jn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(W(jn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),Ki(r)}add(e){return W(jn,"ADD",this.store.name,e,e),Ki(this.store.add(e))}get(e){return Ki(this.store.get(e)).next(n=>(n===void 0&&(n=null),W(jn,"GET",this.store.name,e,n),n))}delete(e){return W(jn,"DELETE",this.store.name,e),Ki(this.store.delete(e))}count(){return W(jn,"COUNT",this.store.name),Ki(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new V((o,a)=>{i.onerror=c=>{a(c.target.error)},i.onsuccess=c=>{o(c.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,c)=>{o.push(c)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new V((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){W(jn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new V((r,s)=>{n.onerror=i=>{const o=hx(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new V((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const c=new RM(a),d=n(a.primaryKey,a.value,c);if(d instanceof V){const h=d.catch(f=>(c.done(),V.reject(f)));r.push(h)}c.isDone?s():c.G===null?a.continue():a.continue(c.G)}}).next(()=>V.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function Ki(t){return new V((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=hx(r.target.error);n(s)}})}let _1=!1;function hx(t){const e=mi.M(Dt());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new J("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return _1||(_1=!0,setTimeout(()=>{throw r},0)),r}}return t}const Ac="IndexBackfiller";class NM{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){W(Ac,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();W(Ac,`Documents written: ${n}`)}catch(n){Ci(n)?W(Ac,"Ignoring IndexedDB error during index backfill: ",n):await Pi(n)}await this.re(6e4)})}}class DM{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return V.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return W(Ac,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(W(Ac,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=mb(i);dx(o,r)>0&&(r=o)}),new Fn(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class wn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}wn.ce=-1;/**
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
 */const lo=-1;function Pu(t){return t==null}function ou(t){return t===0&&1/t==-1/0}function xb(t){return typeof t=="number"&&Number.isInteger(t)&&!ou(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */const hf="";function sn(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=w1(e)),e=$M(t.get(n),e);return w1(e)}function $M(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case hf:n+="";break;default:n+=i}}return n}function w1(t){return t+hf+""}function jr(t){const e=t.length;if(le(e>=2,64408,{path:t}),e===2)return le(t.charAt(0)===hf&&t.charAt(1)==="",56145,{path:t}),Ne.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(hf,i);switch((o<0||o>n)&&re(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let c;s.length===0?c=a:(s+=a,c=s,s=""),r.push(c);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:re(61167,{path:t})}i=o+2}return new Ne(r)}/**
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
 */const Hi="remoteDocuments",Cu="owner",Ho="owner",au="mutationQueues",MM="userId",lr="mutations",I1="batchId",no="userMutationsIndex",E1=["userId","batchId"];/**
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
 */function vh(t,e){return[t,sn(e)]}function _b(t,e,n){return[t,sn(e),n]}const VM={},qa="documentMutations",ff="remoteDocumentsV14",OM=["prefixPath","collectionGroup","readTime","documentId"],xh="documentKeyIndex",LM=["prefixPath","collectionGroup","documentId"],wb="collectionGroupIndex",FM=["collectionGroup","readTime","prefixPath","documentId"],lu="remoteDocumentGlobal",Iy="remoteDocumentGlobalKey",Ka="targets",Ib="queryTargetsIndex",zM=["canonicalId","targetId"],Qa="targetDocuments",UM=["targetId","path"],fx="documentTargetsIndex",BM=["path","targetId"],pf="targetGlobalKey",co="targetGlobal",cu="collectionParents",GM=["collectionId","parent"],Ya="clientMetadata",WM="clientId",fp="bundles",HM="bundleId",pp="namedQueries",qM="name",px="indexConfiguration",KM="indexId",Ey="collectionGroupIndex",QM="collectionGroup",bc="indexState",YM=["indexId","uid"],Eb="sequenceNumberIndex",JM=["uid","sequenceNumber"],Pc="indexEntries",XM=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Tb="documentKeyIndex",ZM=["indexId","uid","orderedDocumentKey"],mp="documentOverlays",eV=["userId","collectionPath","documentId"],Ty="collectionPathOverlayIndex",tV=["userId","collectionPath","largestBatchId"],Sb="collectionGroupOverlayIndex",nV=["userId","collectionGroup","largestBatchId"],mx="globals",rV="name",Ab=[au,lr,qa,Hi,Ka,Cu,co,Qa,Ya,lu,cu,fp,pp],sV=[...Ab,mp],bb=[au,lr,qa,ff,Ka,Cu,co,Qa,Ya,lu,cu,fp,pp,mp],Pb=bb,gx=[...Pb,px,bc,Pc],iV=gx,Cb=[...gx,mx],oV=Cb;/**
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
 */class Sy extends yb{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function $t(t,e){const n=oe(t);return mi.O(n.le,e)}/**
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
 */function T1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function ki(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function kb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class Xe{constructor(e,n){this.comparator=e,this.root=n||Wt.EMPTY}insert(e,n){return new Xe(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Wt.BLACK,null,null))}remove(e){return new Xe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Wt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Pd(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Pd(this.root,e,this.comparator,!1)}getReverseIterator(){return new Pd(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Pd(this.root,e,this.comparator,!0)}}class Pd{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Wt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??Wt.RED,this.left=s??Wt.EMPTY,this.right=i??Wt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new Wt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Wt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return Wt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Wt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Wt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw re(43730,{key:this.key,value:this.value});if(this.right.isRed())throw re(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw re(27949);return e+(this.isRed()?0:1)}}Wt.EMPTY=null,Wt.RED=!0,Wt.BLACK=!1;Wt.EMPTY=new class{constructor(){this.size=0}get key(){throw re(57766)}get value(){throw re(16141)}get color(){throw re(16727)}get left(){throw re(29726)}get right(){throw re(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new Wt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class He{constructor(e){this.comparator=e,this.data=new Xe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new S1(this.data.getIterator())}getIteratorFrom(e){return new S1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof He)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new He(this.comparator);return n.data=e,n}}class S1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function qo(t){return t.hasNext()?t.getNext():void 0}/**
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
 */class In{constructor(e){this.fields=e,e.sort(ct.comparator)}static empty(){return new In([])}unionWith(e){let n=new He(ct.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new In(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Wa(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Rb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class wt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Rb("Invalid base64 string: "+i):i}}(e);return new wt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new wt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return we(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}wt.EMPTY_BYTE_STRING=new wt("");const aV=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function hs(t){if(le(!!t,39018),typeof t=="string"){let e=0;const n=aV.exec(t);if(le(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:it(t.seconds),nanos:it(t.nanos)}}function it(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function fs(t){return typeof t=="string"?wt.fromBase64String(t):wt.fromUint8Array(t)}/**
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
 */const jb="server_timestamp",Nb="__type__",Db="__previous_value__",$b="__local_write_time__";function yx(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Nb])==null?void 0:r.stringValue)===jb}function gp(t){const e=t.mapValue.fields[Db];return yx(e)?gp(e):e}function uu(t){const e=hs(t.mapValue.fields[$b].timestampValue);return new Be(e.seconds,e.nanos)}/**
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
 */class lV{constructor(e,n,r,s,i,o,a,c,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=h}}const mf="(default)";class wo{constructor(e,n){this.projectId=e,this.database=n||mf}static empty(){return new wo("","")}get isDefaultDatabase(){return this.database===mf}isEqual(e){return e instanceof wo&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const vx="__type__",Mb="__max__",Qs={mapValue:{fields:{__type__:{stringValue:Mb}}}},xx="__vector__",Ja="value",_h={nullValue:"NULL_VALUE"};function xi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?yx(t)?4:Vb(t)?9007199254740991:yp(t)?10:11:re(28295,{value:t})}function zr(t,e){if(t===e)return!0;const n=xi(t);if(n!==xi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return uu(t).isEqual(uu(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=hs(s.timestampValue),a=hs(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return fs(s.bytesValue).isEqual(fs(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return it(s.geoPointValue.latitude)===it(i.geoPointValue.latitude)&&it(s.geoPointValue.longitude)===it(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return it(s.integerValue)===it(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=it(s.doubleValue),a=it(i.doubleValue);return o===a?ou(o)===ou(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return Wa(t.arrayValue.values||[],e.arrayValue.values||[],zr);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(T1(o)!==T1(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!zr(o[c],a[c])))return!1;return!0}(t,e);default:return re(52216,{left:t})}}function du(t,e){return(t.values||[]).find(n=>zr(n,e))!==void 0}function _i(t,e){if(t===e)return 0;const n=xi(t),r=xi(e);if(n!==r)return we(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return we(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=it(i.integerValue||i.doubleValue),c=it(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return A1(t.timestampValue,e.timestampValue);case 4:return A1(uu(t),uu(e));case 5:return _y(t.stringValue,e.stringValue);case 6:return function(i,o){const a=fs(i),c=fs(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),c=o.split("/");for(let d=0;d<a.length&&d<c.length;d++){const h=we(a[d],c[d]);if(h!==0)return h}return we(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=we(it(i.latitude),it(o.latitude));return a!==0?a:we(it(i.longitude),it(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return b1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,w,E,S;const a=i.fields||{},c=o.fields||{},d=(m=a[Ja])==null?void 0:m.arrayValue,h=(w=c[Ja])==null?void 0:w.arrayValue,f=we(((E=d==null?void 0:d.values)==null?void 0:E.length)||0,((S=h==null?void 0:h.values)==null?void 0:S.length)||0);return f!==0?f:b1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Qs.mapValue&&o===Qs.mapValue)return 0;if(i===Qs.mapValue)return 1;if(o===Qs.mapValue)return-1;const a=i.fields||{},c=Object.keys(a),d=o.fields||{},h=Object.keys(d);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const m=_y(c[f],h[f]);if(m!==0)return m;const w=_i(a[c[f]],d[h[f]]);if(w!==0)return w}return we(c.length,h.length)}(t.mapValue,e.mapValue);default:throw re(23264,{he:n})}}function A1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return we(t,e);const n=hs(t),r=hs(e),s=we(n.seconds,r.seconds);return s!==0?s:we(n.nanos,r.nanos)}function b1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=_i(n[s],r[s]);if(i)return i}return we(n.length,r.length)}function Xa(t){return Ay(t)}function Ay(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=hs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return fs(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ee.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Ay(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Ay(n.fields[o])}`;return s+"}"}(t.mapValue):re(61005,{value:t})}function wh(t){switch(xi(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=gp(t);return e?16+wh(e):16;case 5:return 2*t.stringValue.length;case 6:return fs(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+wh(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return ki(r.fields,(i,o)=>{s+=i.length+wh(o)}),s}(t.mapValue);default:throw re(13486,{value:t})}}function _x(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function by(t){return!!t&&"integerValue"in t}function hu(t){return!!t&&"arrayValue"in t}function P1(t){return!!t&&"nullValue"in t}function C1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Ih(t){return!!t&&"mapValue"in t}function yp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[vx])==null?void 0:r.stringValue)===xx}function Cc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return ki(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Cc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Cc(t.arrayValue.values[n]);return e}return{...t}}function Vb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Mb}const Ob={mapValue:{fields:{[vx]:{stringValue:xx},[Ja]:{arrayValue:{}}}}};function cV(t){return"nullValue"in t?_h:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?_x(wo.empty(),ee.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?yp(t)?Ob:{mapValue:{}}:re(35942,{value:t})}function uV(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?_x(wo.empty(),ee.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Ob:"mapValue"in t?yp(t)?{mapValue:{}}:Qs:re(61959,{value:t})}function k1(t,e){const n=_i(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function R1(t,e){const n=_i(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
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
 */class Ht{constructor(e){this.value=e}static empty(){return new Ht({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Ih(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Cc(n)}setAll(e){let n=ct.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=Cc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Ih(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return zr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Ih(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){ki(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ht(Cc(this.value))}}function Lb(t){const e=[];return ki(t.fields,(n,r)=>{const s=new ct([n]);if(Ih(r)){const i=Lb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new In(e)}/**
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
 */class at{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new at(e,0,ue.min(),ue.min(),ue.min(),Ht.empty(),0)}static newFoundDocument(e,n,r,s){return new at(e,1,n,ue.min(),r,s,0)}static newNoDocument(e,n){return new at(e,2,n,ue.min(),ue.min(),Ht.empty(),0)}static newUnknownDocument(e,n){return new at(e,3,n,ue.min(),ue.min(),Ht.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ht.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ht.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof at&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new at(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Za{constructor(e,n){this.position=e,this.inclusive=n}}function j1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=ee.comparator(ee.fromName(o.referenceValue),n.key):r=_i(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function N1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!zr(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class gf{constructor(e,n="asc"){this.field=e,this.dir=n}}function dV(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Fb{}class Ce extends Fb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new hV(e,n,r):n==="array-contains"?new mV(e,r):n==="in"?new Hb(e,r):n==="not-in"?new gV(e,r):n==="array-contains-any"?new yV(e,r):new Ce(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new fV(e,r):new pV(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(_i(n,this.value)):n!==null&&xi(this.value)===xi(n)&&this.matchesComparison(_i(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return re(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ke extends Fb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Ke(e,n)}matches(e){return el(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function el(t){return t.op==="and"}function Py(t){return t.op==="or"}function wx(t){return zb(t)&&el(t)}function zb(t){for(const e of t.filters)if(e instanceof Ke)return!1;return!0}function Cy(t){if(t instanceof Ce)return t.field.canonicalString()+t.op.toString()+Xa(t.value);if(wx(t))return t.filters.map(e=>Cy(e)).join(",");{const e=t.filters.map(n=>Cy(n)).join(",");return`${t.op}(${e})`}}function Ub(t,e){return t instanceof Ce?function(r,s){return s instanceof Ce&&r.op===s.op&&r.field.isEqual(s.field)&&zr(r.value,s.value)}(t,e):t instanceof Ke?function(r,s){return s instanceof Ke&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&Ub(o,s.filters[a]),!0):!1}(t,e):void re(19439)}function Bb(t,e){const n=t.filters.concat(e);return Ke.create(n,t.op)}function Gb(t){return t instanceof Ce?function(n){return`${n.field.canonicalString()} ${n.op} ${Xa(n.value)}`}(t):t instanceof Ke?function(n){return n.op.toString()+" {"+n.getFilters().map(Gb).join(" ,")+"}"}(t):"Filter"}class hV extends Ce{constructor(e,n,r){super(e,n,r),this.key=ee.fromName(r.referenceValue)}matches(e){const n=ee.comparator(e.key,this.key);return this.matchesComparison(n)}}class fV extends Ce{constructor(e,n){super(e,"in",n),this.keys=Wb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class pV extends Ce{constructor(e,n){super(e,"not-in",n),this.keys=Wb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Wb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ee.fromName(r.referenceValue))}class mV extends Ce{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return hu(n)&&du(n.arrayValue,this.value)}}class Hb extends Ce{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&du(this.value.arrayValue,n)}}class gV extends Ce{constructor(e,n){super(e,"not-in",n)}matches(e){if(du(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!du(this.value.arrayValue,n)}}class yV extends Ce{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!hu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>du(this.value.arrayValue,r))}}/**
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
 */class vV{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function ky(t,e=null,n=[],r=[],s=null,i=null,o=null){return new vV(t,e,n,r,s,i,o)}function Io(t){const e=oe(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Cy(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Pu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Xa(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Xa(r)).join(",")),e.Te=n}return e.Te}function ku(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!dV(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Ub(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!N1(t.startAt,e.startAt)&&N1(t.endAt,e.endAt)}function yf(t){return ee.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function vf(t,e){return t.filters.filter(n=>n instanceof Ce&&n.field.isEqual(e))}function D1(t,e,n){let r=_h,s=!0;for(const i of vf(t,e)){let o=_h,a=!0;switch(i.op){case"<":case"<=":o=cV(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=_h}k1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];k1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function $1(t,e,n){let r=Qs,s=!0;for(const i of vf(t,e)){let o=Qs,a=!0;switch(i.op){case">=":case">":o=uV(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Qs}R1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];R1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class vp{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function qb(t,e,n,r,s,i,o,a){return new vp(t,e,n,r,s,i,o,a)}function Ru(t){return new vp(t)}function M1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function xV(t){return t.collectionGroup!==null}function kc(t){const e=oe(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new He(ct.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new gf(i,r))}),n.has(ct.keyField().canonicalString())||e.Ie.push(new gf(ct.keyField(),r))}return e.Ie}function On(t){const e=oe(t);return e.Ee||(e.Ee=_V(e,kc(t))),e.Ee}function _V(t,e){if(t.limitType==="F")return ky(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new gf(s.field,i)});const n=t.endAt?new Za(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Za(t.startAt.position,t.startAt.inclusive):null;return ky(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Ry(t,e,n){return new vp(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function xp(t,e){return ku(On(t),On(e))&&t.limitType===e.limitType}function Kb(t){return`${Io(On(t))}|lt:${t.limitType}`}function ra(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Gb(s)).join(", ")}]`),Pu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Xa(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Xa(s)).join(",")),`Target(${r})`}(On(t))}; limitType=${t.limitType})`}function ju(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ee.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of kc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,c){const d=j1(o,a,c);return o.inclusive?d<=0:d<0}(r.startAt,kc(r),s)||r.endAt&&!function(o,a,c){const d=j1(o,a,c);return o.inclusive?d>=0:d>0}(r.endAt,kc(r),s))}(t,e)}function Qb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Yb(t){return(e,n)=>{let r=!1;for(const s of kc(t)){const i=wV(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function wV(t,e,n){const r=t.field.isKeyField()?ee.comparator(e.key,n.key):function(i,o,a){const c=o.data.field(i),d=a.data.field(i);return c!==null&&d!==null?_i(c,d):re(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return re(19790,{direction:t.dir})}}/**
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
 */class vs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){ki(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return kb(this.inner)}size(){return this.innerSize}}/**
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
 */const IV=new Xe(ee.comparator);function Mn(){return IV}const Jb=new Xe(ee.comparator);function dc(...t){let e=Jb;for(const n of t)e=e.insert(n.key,n);return e}function Xb(t){let e=Jb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Nr(){return Rc()}function Zb(){return Rc()}function Rc(){return new vs(t=>t.toString(),(t,e)=>t.isEqual(e))}const EV=new Xe(ee.comparator),TV=new He(ee.comparator);function Ae(...t){let e=TV;for(const n of t)e=e.add(n);return e}const SV=new He(we);function Ix(){return SV}/**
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
 */function Ex(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:ou(e)?"-0":e}}function eP(t){return{integerValue:""+t}}function tP(t,e){return xb(e)?eP(e):Ex(t,e)}/**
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
 */class _p{constructor(){this._=void 0}}function AV(t,e,n){return t instanceof tl?function(s,i){const o={fields:{[Nb]:{stringValue:jb},[$b]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&yx(i)&&(i=gp(i)),i&&(o.fields[Db]=i),{mapValue:o}}(n,e):t instanceof Eo?rP(t,e):t instanceof To?sP(t,e):function(s,i){const o=nP(s,i),a=V1(o)+V1(s.Ae);return by(o)&&by(s.Ae)?eP(a):Ex(s.serializer,a)}(t,e)}function bV(t,e,n){return t instanceof Eo?rP(t,e):t instanceof To?sP(t,e):n}function nP(t,e){return t instanceof nl?function(r){return by(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class tl extends _p{}class Eo extends _p{constructor(e){super(),this.elements=e}}function rP(t,e){const n=iP(e);for(const r of t.elements)n.some(s=>zr(s,r))||n.push(r);return{arrayValue:{values:n}}}class To extends _p{constructor(e){super(),this.elements=e}}function sP(t,e){let n=iP(e);for(const r of t.elements)n=n.filter(s=>!zr(s,r));return{arrayValue:{values:n}}}class nl extends _p{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function V1(t){return it(t.integerValue||t.doubleValue)}function iP(t){return hu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class Nu{constructor(e,n){this.field=e,this.transform=n}}function PV(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Eo&&s instanceof Eo||r instanceof To&&s instanceof To?Wa(r.elements,s.elements,zr):r instanceof nl&&s instanceof nl?zr(r.Ae,s.Ae):r instanceof tl&&s instanceof tl}(t.transform,e.transform)}class CV{constructor(e,n){this.version=e,this.transformResults=n}}class ut{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ut}static exists(e){return new ut(void 0,e)}static updateTime(e){return new ut(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Eh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class wp{}function oP(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new _l(t.key,ut.none()):new xl(t.key,t.data,ut.none());{const n=t.data,r=Ht.empty();let s=new He(ct.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new xs(t.key,r,new In(s.toArray()),ut.none())}}function kV(t,e,n){t instanceof xl?function(s,i,o){const a=s.value.clone(),c=L1(s.fieldTransforms,i,o.transformResults);a.setAll(c),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof xs?function(s,i,o){if(!Eh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=L1(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(aP(s)),c.setAll(a),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function jc(t,e,n,r){return t instanceof xl?function(i,o,a,c){if(!Eh(i.precondition,o))return a;const d=i.value.clone(),h=F1(i.fieldTransforms,c,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof xs?function(i,o,a,c){if(!Eh(i.precondition,o))return a;const d=F1(i.fieldTransforms,c,o),h=o.data;return h.setAll(aP(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return Eh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function RV(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=nP(r.transform,s||null);i!=null&&(n===null&&(n=Ht.empty()),n.set(r.field,i))}return n||null}function O1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Wa(r,s,(i,o)=>PV(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class xl extends wp{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class xs extends wp{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function aP(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function L1(t,e,n){const r=new Map;le(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,bV(o,a,n[s]))}return r}function F1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,AV(i,o,e))}return r}class _l extends wp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Tx extends wp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Sx{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&kV(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=jc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=jc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Zb();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const c=oP(o,a);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(ue.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ae())}isEqual(e){return this.batchId===e.batchId&&Wa(this.mutations,e.mutations,(n,r)=>O1(n,r))&&Wa(this.baseMutations,e.baseMutations,(n,r)=>O1(n,r))}}class Ax{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){le(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return EV}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Ax(e,n,r,s)}}/**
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
 */let bx=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class jV{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var It,ke;function lP(t){switch(t){case G.OK:return re(64938);case G.CANCELLED:case G.UNKNOWN:case G.DEADLINE_EXCEEDED:case G.RESOURCE_EXHAUSTED:case G.INTERNAL:case G.UNAVAILABLE:case G.UNAUTHENTICATED:return!1;case G.INVALID_ARGUMENT:case G.NOT_FOUND:case G.ALREADY_EXISTS:case G.PERMISSION_DENIED:case G.FAILED_PRECONDITION:case G.ABORTED:case G.OUT_OF_RANGE:case G.UNIMPLEMENTED:case G.DATA_LOSS:return!0;default:return re(15467,{code:t})}}function cP(t){if(t===void 0)return xt("GRPC error has no .code"),G.UNKNOWN;switch(t){case It.OK:return G.OK;case It.CANCELLED:return G.CANCELLED;case It.UNKNOWN:return G.UNKNOWN;case It.DEADLINE_EXCEEDED:return G.DEADLINE_EXCEEDED;case It.RESOURCE_EXHAUSTED:return G.RESOURCE_EXHAUSTED;case It.INTERNAL:return G.INTERNAL;case It.UNAVAILABLE:return G.UNAVAILABLE;case It.UNAUTHENTICATED:return G.UNAUTHENTICATED;case It.INVALID_ARGUMENT:return G.INVALID_ARGUMENT;case It.NOT_FOUND:return G.NOT_FOUND;case It.ALREADY_EXISTS:return G.ALREADY_EXISTS;case It.PERMISSION_DENIED:return G.PERMISSION_DENIED;case It.FAILED_PRECONDITION:return G.FAILED_PRECONDITION;case It.ABORTED:return G.ABORTED;case It.OUT_OF_RANGE:return G.OUT_OF_RANGE;case It.UNIMPLEMENTED:return G.UNIMPLEMENTED;case It.DATA_LOSS:return G.DATA_LOSS;default:return re(39323,{code:t})}}(ke=It||(It={}))[ke.OK=0]="OK",ke[ke.CANCELLED=1]="CANCELLED",ke[ke.UNKNOWN=2]="UNKNOWN",ke[ke.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ke[ke.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ke[ke.NOT_FOUND=5]="NOT_FOUND",ke[ke.ALREADY_EXISTS=6]="ALREADY_EXISTS",ke[ke.PERMISSION_DENIED=7]="PERMISSION_DENIED",ke[ke.UNAUTHENTICATED=16]="UNAUTHENTICATED",ke[ke.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ke[ke.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ke[ke.ABORTED=10]="ABORTED",ke[ke.OUT_OF_RANGE=11]="OUT_OF_RANGE",ke[ke.UNIMPLEMENTED=12]="UNIMPLEMENTED",ke[ke.INTERNAL=13]="INTERNAL",ke[ke.UNAVAILABLE=14]="UNAVAILABLE",ke[ke.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function NV(){return new TextEncoder}/**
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
 */const DV=new pi([4294967295,4294967295],0);function z1(t){const e=NV().encode(t),n=new sb;return n.update(e),new Uint8Array(n.digest())}function U1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new pi([n,r],0),new pi([s,i],0)]}class Px{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new hc(`Invalid padding: ${n}`);if(r<0)throw new hc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new hc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new hc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=pi.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(pi.fromNumber(r)));return s.compare(DV)===1&&(s=new pi([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=z1(e),[r,s]=U1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Px(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=z1(e),[r,s]=U1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class hc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Du{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,$u.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Du(ue.min(),s,new Xe(we),Mn(),Ae())}}class $u{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new $u(r,n,Ae(),Ae(),Ae())}}/**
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
 */class Th{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class uP{constructor(e,n){this.targetId=e,this.Ce=n}}class dP{constructor(e,n,r=wt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class B1{constructor(){this.ve=0,this.Fe=G1(),this.Me=wt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ae(),n=Ae(),r=Ae();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:re(38017,{changeType:i})}}),new $u(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=G1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,le(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class $V{constructor(e){this.Ge=e,this.ze=new Map,this.je=Mn(),this.Je=Cd(),this.He=Cd(),this.Ye=new Xe(we)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:re(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(yf(i))if(r===0){const o=new ee(i.path);this.et(n,o,at.newNoDocument(o,ue.min()))}else le(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),c=a?this.ct(a,e,o):1;if(c!==0){this.it(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=fs(r).toUint8Array()}catch(c){if(c instanceof Rb)return su("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new Px(o,s,i)}catch(c){return su(c instanceof hc?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&yf(a.target)){const c=new ee(a.target.path);this.It(c).has(o)||this.Et(o,c)||this.et(o,c,at.newNoDocument(c,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ae();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Du(e,n,this.Ye,this.je,r);return this.je=Mn(),this.Je=Cd(),this.He=Cd(),this.Ye=new Xe(we),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new B1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new He(we),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new He(we),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||W("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new B1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function Cd(){return new Xe(ee.comparator)}function G1(){return new Xe(ee.comparator)}const MV={asc:"ASCENDING",desc:"DESCENDING"},VV={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},OV={and:"AND",or:"OR"};class LV{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function jy(t,e){return t.useProto3Json||Pu(e)?e:{value:e}}function rl(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function hP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function FV(t,e){return rl(t,e.toTimestamp())}function Ut(t){return le(!!t,49232),ue.fromTimestamp(function(n){const r=hs(n);return new Be(r.seconds,r.nanos)}(t))}function Cx(t,e){return Ny(t,e).canonicalString()}function Ny(t,e){const n=function(s){return new Ne(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function fP(t){const e=Ne.fromString(t);return le(IP(e),10190,{key:e.toString()}),e}function fu(t,e){return Cx(t.databaseId,e.path)}function ns(t,e){const n=fP(e);if(n.get(1)!==t.databaseId.projectId)throw new J(G.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new J(G.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ee(gP(n))}function pP(t,e){return Cx(t.databaseId,e)}function mP(t){const e=fP(t);return e.length===4?Ne.emptyPath():gP(e)}function Dy(t){return new Ne(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function gP(t){return le(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function W1(t,e,n){return{name:fu(t,e),fields:n.value.mapValue.fields}}function zV(t,e,n){const r=ns(t,e.name),s=Ut(e.updateTime),i=e.createTime?Ut(e.createTime):ue.min(),o=new Ht({mapValue:{fields:e.fields}}),a=at.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function UV(t,e){return"found"in e?function(r,s){le(!!s.found,43571),s.found.name,s.found.updateTime;const i=ns(r,s.found.name),o=Ut(s.found.updateTime),a=s.found.createTime?Ut(s.found.createTime):ue.min(),c=new Ht({mapValue:{fields:s.found.fields}});return at.newFoundDocument(i,o,a,c)}(t,e):"missing"in e?function(r,s){le(!!s.missing,3894),le(!!s.readTime,22933);const i=ns(r,s.missing),o=Ut(s.readTime);return at.newNoDocument(i,o)}(t,e):re(7234,{result:e})}function BV(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:re(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(le(h===void 0||typeof h=="string",58123),wt.fromBase64String(h||"")):(le(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),wt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?G.UNKNOWN:cP(d.code);return new J(h,d.message||"")}(o);n=new dP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=ns(t,r.document.name),i=Ut(r.document.updateTime),o=r.document.createTime?Ut(r.document.createTime):ue.min(),a=new Ht({mapValue:{fields:r.document.fields}}),c=at.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new Th(d,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=ns(t,r.document),i=r.readTime?Ut(r.readTime):ue.min(),o=at.newNoDocument(s,i),a=r.removedTargetIds||[];n=new Th([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=ns(t,r.document),i=r.removedTargetIds||[];n=new Th([],i,s,null)}else{if(!("filter"in e))return re(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new jV(s,i),a=r.targetId;n=new uP(a,o)}}return n}function pu(t,e){let n;if(e instanceof xl)n={update:W1(t,e.key,e.value)};else if(e instanceof _l)n={delete:fu(t,e.key)};else if(e instanceof xs)n={update:W1(t,e.key,e.data),updateMask:QV(e.fieldMask)};else{if(!(e instanceof Tx))return re(16599,{Vt:e.type});n={verify:fu(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof tl)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Eo)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof To)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof nl)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw re(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:FV(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:re(27497)}(t,e.precondition)),n}function $y(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?ut.updateTime(Ut(i.updateTime)):i.exists!==void 0?ut.exists(i.exists):ut.none()}(e.currentDocument):ut.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let c=null;if("setToServerValue"in a)le(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),c=new tl;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];c=new Eo(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];c=new To(h)}else"increment"in a?c=new nl(o,a.increment):re(16584,{proto:a});const d=ct.fromServerFormat(a.fieldPath);return new Nu(d,c)}(t,s)):[];if(e.update){e.update.name;const s=ns(t,e.update.name),i=new Ht({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(c){const d=c.fieldPaths||[];return new In(d.map(h=>ct.fromServerFormat(h)))}(e.updateMask);return new xs(s,i,o,n,r)}return new xl(s,i,n,r)}if(e.delete){const s=ns(t,e.delete);return new _l(s,n)}if(e.verify){const s=ns(t,e.verify);return new Tx(s,n)}return re(1463,{proto:e})}function GV(t,e){return t&&t.length>0?(le(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Ut(s.updateTime):Ut(i);return o.isEqual(ue.min())&&(o=Ut(i)),new CV(o,s.transformResults||[])}(n,e))):[]}function yP(t,e){return{documents:[pP(t,e.path)]}}function vP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=pP(t,s);const i=function(d){if(d.length!==0)return wP(Ke.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:sa(m.field),direction:HV(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=jy(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function xP(t){let e=mP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){le(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=_P(f);return m instanceof Ke&&wx(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(E){return new gf(ia(E.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(E.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Pu(m)?null:m}(n.limit));let c=null;n.startAt&&(c=function(f){const m=!!f.before,w=f.values||[];return new Za(w,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,w=f.values||[];return new Za(w,m)}(n.endAt)),qb(e,s,o,i,a,"F",c,d)}function WV(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return re(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function _P(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=ia(n.unaryFilter.field);return Ce.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=ia(n.unaryFilter.field);return Ce.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=ia(n.unaryFilter.field);return Ce.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=ia(n.unaryFilter.field);return Ce.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return re(61313);default:return re(60726)}}(t):t.fieldFilter!==void 0?function(n){return Ce.create(ia(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return re(58110);default:return re(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Ke.create(n.compositeFilter.filters.map(r=>_P(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return re(1026)}}(n.compositeFilter.op))}(t):re(30097,{filter:t})}function HV(t){return MV[t]}function qV(t){return VV[t]}function KV(t){return OV[t]}function sa(t){return{fieldPath:t.canonicalString()}}function ia(t){return ct.fromServerFormat(t.fieldPath)}function wP(t){return t instanceof Ce?function(n){if(n.op==="=="){if(C1(n.value))return{unaryFilter:{field:sa(n.field),op:"IS_NAN"}};if(P1(n.value))return{unaryFilter:{field:sa(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(C1(n.value))return{unaryFilter:{field:sa(n.field),op:"IS_NOT_NAN"}};if(P1(n.value))return{unaryFilter:{field:sa(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:sa(n.field),op:qV(n.op),value:n.value}}}(t):t instanceof Ke?function(n){const r=n.getFilters().map(s=>wP(s));return r.length===1?r[0]:{compositeFilter:{op:KV(n.op),filters:r}}}(t):re(54877,{filter:t})}function QV(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function IP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class Xr{constructor(e,n,r,s,i=ue.min(),o=ue.min(),a=wt.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new Xr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Xr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Xr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Xr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class EP{constructor(e){this.yt=e}}function YV(t,e){let n;if(e.document)n=zV(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=ee.fromSegments(e.noDocument.path),s=Ao(e.noDocument.readTime);n=at.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return re(56709);{const r=ee.fromSegments(e.unknownDocument.path),s=Ao(e.unknownDocument.version);n=at.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Be(s[0],s[1]);return ue.fromTimestamp(i)}(e.readTime)),n}function H1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:xf(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:fu(i,o.key),fields:o.data.value.mapValue.fields,updateTime:rl(i,o.version.toTimestamp()),createTime:rl(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:So(e.version)};else{if(!e.isUnknownDocument())return re(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:So(e.version)}}return r}function xf(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function So(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Ao(t){const e=new Be(t.seconds,t.nanoseconds);return ue.fromTimestamp(e)}function Qi(t,e){const n=(e.baseMutations||[]).map(i=>$y(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>$y(t.yt,i)),s=Be.fromMillis(e.localWriteTimeMs);return new Sx(e.batchId,s,n,r)}function fc(t){const e=Ao(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?Ao(t.lastLimboFreeSnapshotVersion):ue.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return le(o===1,1966,{count:o}),On(Ru(mP(i.documents[0])))}(t.query):function(i){return On(xP(i))}(t.query),new Xr(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,wt.fromBase64String(t.resumeToken))}function TP(t,e){const n=So(e.snapshotVersion),r=So(e.lastLimboFreeSnapshotVersion);let s;s=yf(e.target)?yP(t.yt,e.target):vP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Io(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function SP(t){const e=xP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Ry(e,e.limit,"L"):e}function Om(t,e){return new bx(e.largestBatchId,$y(t.yt,e.overlayMutation))}function q1(t,e){const n=e.path.lastSegment();return[t,sn(e.path.popLast()),n]}function K1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:So(r.readTime),documentKey:sn(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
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
 */class JV{getBundleMetadata(e,n){return Q1(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:Ao(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return Q1(e).put(function(s){return{bundleId:s.id,createTime:So(Ut(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return Y1(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:SP(i.bundledQuery),readTime:Ao(i.readTime)}}(r)})}saveNamedQuery(e,n){return Y1(e).put(function(s){return{name:s.name,readTime:So(Ut(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function Q1(t){return $t(t,fp)}function Y1(t){return $t(t,pp)}/**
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
 */class Ip{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new Ip(e,r)}getOverlay(e,n){return Yl(e).get(q1(this.userId,n)).next(r=>r?Om(this.serializer,r):null)}getOverlays(e,n){const r=Nr();return V.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new bx(n,o);s.push(this.St(e,a))}),V.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(sn(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Yl(e).Z(Ty,a))}),V.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Nr(),i=sn(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Yl(e).J(Ty,o).next(a=>{for(const c of a){const d=Om(this.serializer,c);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Nr();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Yl(e).ee({index:Sb,range:a},(c,d,h)=>{const f=Om(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Yl(e).put(function(s,i,o){const[a,c,d]=q1(i,o.mutation.key);return{userId:i,collectionPath:c,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:pu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Yl(t){return $t(t,mp)}/**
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
 */class XV{bt(e){return $t(e,mx)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?wt.fromUint8Array(r):wt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Yi{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(it(e.integerValue));else if("doubleValue"in e){const r=it(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),ou(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=hs(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(fs(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Vb(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):yp(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):re(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=Ja,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(it(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),ee.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Yi.Kt=new Yi;/**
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
 */const Ko=255;function ZV(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function J1(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=ZV(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class e4{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=J1(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=J1(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Ko),this.sn(255)}_n(){this.an(Ko),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Ko?(this.sn(Ko),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Ko?(this.an(Ko),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class t4{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class n4{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Jl{constructor(){this.cn=new e4,this.ln=new t4(this.cn),this.hn=new n4(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Ji{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Ji(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:Sh(this.En),directionalValue:Sh(this.dn),orderedDocumentKey:Sh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function js(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=X1(t.En,e.En),n!==0?n:(n=X1(t.dn,e.dn),n!==0?n:ee.comparator(t.In,e.In)))}function X1(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function Sh(t){return JA()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function Z1(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class eI{constructor(e){this.mn=new He((n,r)=>ct.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(le(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=wy(e);if(n!==void 0&&!this.wn(n))return!1;const r=Wi(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const c=r[i];if(!this.Sn(a,c)||!this.bn(this.fn[o++],c))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new He(ct.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new yh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new yh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new yh(r.field,r.dir==="asc"?0:1)));return new df(df.UNKNOWN_ID,this.collectionId,n,iu.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function AP(t){var n,r;if(le(t instanceof Ce||t instanceof Ke,20012),t instanceof Ce){if(t instanceof Hb){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>Ce.create(t.field,"==",i)))||[];return Ke.create(s,"or")}return t}const e=t.filters.map(s=>AP(s));return Ke.create(e,t.op)}function r4(t){if(t.getFilters().length===0)return[];const e=Oy(AP(t));return le(bP(e),7391),My(e)||Vy(e)?[e]:e.getFilters()}function My(t){return t instanceof Ce}function Vy(t){return t instanceof Ke&&wx(t)}function bP(t){return My(t)||Vy(t)||function(n){if(n instanceof Ke&&Py(n)){for(const r of n.getFilters())if(!My(r)&&!Vy(r))return!1;return!0}return!1}(t)}function Oy(t){if(le(t instanceof Ce||t instanceof Ke,34018),t instanceof Ce)return t;if(t.filters.length===1)return Oy(t.filters[0]);const e=t.filters.map(r=>Oy(r));let n=Ke.create(e,t.op);return n=_f(n),bP(n)?n:(le(n instanceof Ke,64498),le(el(n),40251),le(n.filters.length>1,57927),n.filters.reduce((r,s)=>kx(r,s)))}function kx(t,e){let n;return le(t instanceof Ce||t instanceof Ke,38388),le(e instanceof Ce||e instanceof Ke,25473),n=t instanceof Ce?e instanceof Ce?function(s,i){return Ke.create([s,i],"and")}(t,e):tI(t,e):e instanceof Ce?tI(e,t):function(s,i){if(le(s.filters.length>0&&i.filters.length>0,48005),el(s)&&el(i))return Bb(s,i.getFilters());const o=Py(s)?s:i,a=Py(s)?i:s,c=o.filters.map(d=>kx(d,a));return Ke.create(c,"or")}(t,e),_f(n)}function tI(t,e){if(el(e))return Bb(e,t.getFilters());{const n=e.filters.map(r=>kx(t,r));return Ke.create(n,"or")}}function _f(t){if(le(t instanceof Ce||t instanceof Ke,11850),t instanceof Ce)return t;const e=t.getFilters();if(e.length===1)return _f(e[0]);if(zb(t))return t;const n=e.map(s=>_f(s)),r=[];return n.forEach(s=>{s instanceof Ce?r.push(s):s instanceof Ke&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Ke.create(r,t.op)}/**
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
 */class s4{constructor(){this.Cn=new Rx}addToCollectionParentIndex(e,n){return this.Cn.add(n),V.resolve()}getCollectionParents(e,n){return V.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return V.resolve()}deleteFieldIndex(e,n){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,n){return V.resolve()}getDocumentsMatchingTarget(e,n){return V.resolve(null)}getIndexType(e,n){return V.resolve(0)}getFieldIndexes(e,n){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,n){return V.resolve(Fn.min())}getMinOffsetFromCollectionGroup(e,n){return V.resolve(Fn.min())}updateCollectionGroup(e,n,r){return V.resolve()}updateIndexEntries(e,n){return V.resolve()}}class Rx{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new He(Ne.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new He(Ne.comparator)).toArray()}}/**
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
 */const nI="IndexedDbIndexManager",kd=new Uint8Array(0);class i4{constructor(e,n){this.databaseId=n,this.vn=new Rx,this.Fn=new vs(r=>Io(r),(r,s)=>ku(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:sn(s)};return rI(e).put(i)}return V.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[db(n),""],!1,!0);return rI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(jr(o.parent))}return r})}addFieldIndex(e,n){const r=Xl(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=Yo(e);return i.next(a=>{o.put(K1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Xl(e),s=Yo(e),i=Qo(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Xl(e),r=Qo(e),s=Yo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return V.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new eI(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Qo(e);let s=!0;const i=new Map;return V.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Ae();const a=[];return V.forEach(i,(c,d)=>{W(nI,`Using index ${function(_){return`id=${_.indexId}|cg=${_.collectionGroup}|f=${_.fields.map(j=>`${j.fieldPath}:${j.kind}`).join(",")}`}(c)} to execute ${Io(n)}`);const h=function(_,j){const k=wy(j);if(k===void 0)return null;for(const R of vf(_,k.fieldPath))switch(R.op){case"array-contains-any":return R.value.arrayValue.values||[];case"array-contains":return[R.value]}return null}(d,c),f=function(_,j){const k=new Map;for(const R of Wi(j))for(const x of vf(_,R.fieldPath))switch(x.op){case"==":case"in":k.set(R.fieldPath.canonicalString(),x.value);break;case"not-in":case"!=":return k.set(R.fieldPath.canonicalString(),x.value),Array.from(k.values())}return null}(d,c),m=function(_,j){const k=[];let R=!0;for(const x of Wi(j)){const y=x.kind===0?D1(_,x.fieldPath,_.startAt):$1(_,x.fieldPath,_.startAt);k.push(y.value),R&&(R=y.inclusive)}return new Za(k,R)}(d,c),w=function(_,j){const k=[];let R=!0;for(const x of Wi(j)){const y=x.kind===0?$1(_,x.fieldPath,_.endAt):D1(_,x.fieldPath,_.endAt);k.push(y.value),R&&(R=y.inclusive)}return new Za(k,R)}(d,c),E=this.On(c,d,m),S=this.On(c,d,w),A=this.Nn(c,d,f),I=this.Bn(c.indexId,h,E,m.inclusive,S,w.inclusive,A);return V.forEach(I,v=>r.Y(v,n.limit).next(_=>{_.forEach(j=>{const k=ee.fromSegments(j.documentKey);o.has(k)||(o=o.add(k),a.push(k))})}))}).next(()=>a)}return V.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=r4(Ke.create(e.filters,"and")).map(r=>ky(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const c=(n!=null?n.length:1)*Math.max(r.length,i.length),d=c/(n!=null?n.length:1),h=[];for(let f=0;f<c;++f){const m=n?this.Ln(n[f/d]):kd,w=this.kn(e,m,r[f%d],s),E=this.qn(e,m,i[f%d],o),S=a.map(A=>this.kn(e,m,A,!0));h.push(...this.createRange(w,E,S))}return h}kn(e,n,r,s){const i=new Ji(e,ee.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Ji(e,ee.empty(),n,r);return s?i.An():i}xn(e,n){const r=new eI(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return V.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(c){let d=new He(ct.comparator),h=!1;for(const f of c.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of c.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new Jl;for(const s of Wi(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Yi.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new Jl;return Yi.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new Jl;return Yi.Kt.Dt(_x(this.databaseId,n),r.Pn(function(i){const o=Wi(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new Jl);let i=0;for(const o of Wi(e)){const a=r[i++];for(const c of s)if(this.Un(n,o.fieldPath)&&hu(a))s=this.Kn(s,o,a);else{const d=c.Pn(o.kind);Yi.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const c=new Jl;c.seed(a.un()),Yi.Kt.Dt(o,c.Pn(n.kind)),i.push(c)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof Ce&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Xl(e),s=Yo(e);return(n?r.J(Ey,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return V.forEach(i,a=>s.get([a.indexId,this.uid]).next(c=>{o.push(function(h,f){const m=f?new iu(f.sequenceNumber,new Fn(Ao(f.readTime),new ee(jr(f.documentKey)),f.largestBatchId)):iu.empty(),w=h.fields.map(([E,S])=>new yh(ct.fromServerFormat(E),S));return new df(h.indexId,h.collectionGroup,w,m)}(a,c))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:we(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Xl(e),i=Yo(e);return this.Gn(e).next(o=>s.J(Ey,IDBKeyRange.bound(n,n)).next(a=>V.forEach(a,c=>i.put(K1(c.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return V.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?V.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),V.forEach(a,c=>this.zn(e,s,c).next(d=>{const h=this.jn(i,c);return d.isEqual(h)?V.resolve():this.Jn(e,i,c,d,h)}))))})}Hn(e,n,r,s){return Qo(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Qo(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Qo(e);let i=new He(js);return s.ee({index:Tb,range:IDBKeyRange.only([r.indexId,this.uid,Sh(this.$n(r,n))])},(o,a)=>{i=i.add(new Ji(r.indexId,n,Z1(a.arrayValue),Z1(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new He(js);const s=this.Qn(n,e);if(s==null)return r;const i=wy(n);if(i!=null){const o=e.data.field(i.fieldPath);if(hu(o))for(const a of o.arrayValue.values||[])r=r.add(new Ji(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Ji(n.indexId,e.key,kd,s));return r}Jn(e,n,r,s,i){W(nI,"Updating index entries for document '%s'",n.key);const o=[];return function(c,d,h,f,m){const w=c.getIterator(),E=d.getIterator();let S=qo(w),A=qo(E);for(;S||A;){let I=!1,v=!1;if(S&&A){const _=h(S,A);_<0?v=!0:_>0&&(I=!0)}else S!=null?v=!0:I=!0;I?(f(A),A=qo(E)):v?(m(S),S=qo(w)):(S=qo(w),A=qo(E))}}(s,i,js,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),V.waitFor(o)}Gn(e){let n=1;return Yo(e).ee({index:Eb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>js(o,a)).filter((o,a,c)=>!a||js(o,c[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=js(o,e),c=js(o,n);if(a===0)s[0]=e.An();else if(a>0&&c<0)s.push(o),s.push(o.An());else if(c>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,kd,ee.empty()),c=s[o+1].Vn(this.uid,kd,ee.empty());i.push(IDBKeyRange.bound(a,c))}return i}Zn(e,n){return js(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(sI)}getMinOffset(e,n){return V.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||re(44426))).next(sI)}}function rI(t){return $t(t,cu)}function Qo(t){return $t(t,Pc)}function Xl(t){return $t(t,px)}function Yo(t){return $t(t,bc)}function sI(t){le(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;dx(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Fn(e.readTime,e.documentKey,n)}/**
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
 */const iI={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},PP=41943040;class tn{static withCacheSize(e){return new tn(e,tn.DEFAULT_COLLECTION_PERCENTILE,tn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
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
 */function CP(t,e,n){const r=t.store(lr),s=t.store(qa),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(c.next(()=>{le(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=_b(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return V.waitFor(i).next(()=>d)}function wf(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw re(14731);e=t.noDocument}return JSON.stringify(e).length}/**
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
 */tn.DEFAULT_COLLECTION_PERCENTILE=10,tn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,tn.DEFAULT=new tn(PP,tn.DEFAULT_COLLECTION_PERCENTILE,tn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),tn.DISABLED=new tn(-1,0,0);class Ep{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){le(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Ep(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).ee({index:no,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=oa(e),o=Ns(e);return o.add({}).next(a=>{le(typeof a=="number",49019);const c=new Sx(a,n,r,s),d=function(w,E,S){const A=S.baseMutations.map(v=>pu(w.yt,v)),I=S.mutations.map(v=>pu(w.yt,v));return{userId:E,batchId:S.batchId,localWriteTimeMs:S.localWriteTime.toMillis(),baseMutations:A,mutations:I}}(this.serializer,this.userId,c),h=[];let f=new He((m,w)=>we(m.canonicalString(),w.canonicalString()));for(const m of s){const w=_b(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(w,VM))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=c.keys()}),V.waitFor(h).next(()=>c)})}lookupMutationBatch(e,n){return Ns(e).get(n).next(r=>r?(le(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Qi(this.serializer,r)):null)}er(e,n){return this.Xn[n]?V.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Ns(e).ee({index:no,range:s},(o,a,c)=>{a.userId===this.userId&&(le(a.batchId>=r,47524,{tr:r}),i=Qi(this.serializer,a)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=lo;return Ns(e).ee({index:no,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,lo],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).J(no,n).next(r=>r.map(s=>Qi(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=vh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return oa(e).ee({range:s},(o,a,c)=>{const[d,h,f]=o,m=jr(h);if(d===this.userId&&n.path.isEqual(m))return Ns(e).get(f).next(w=>{if(!w)throw re(61480,{nr:o,batchId:f});le(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:f}),i.push(Qi(this.serializer,w))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new He(we);const s=[];return n.forEach(i=>{const o=vh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),c=oa(e).ee({range:a},(d,h,f)=>{const[m,w,E]=d,S=jr(w);m===this.userId&&i.path.isEqual(S)?r=r.add(E):f.done()});s.push(c)}),V.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=vh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new He(we);return oa(e).ee({range:o},(c,d,h)=>{const[f,m,w]=c,E=jr(m);f===this.userId&&r.isPrefixOf(E)?E.length===s&&(a=a.add(w)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Ns(e).get(i).next(o=>{if(o===null)throw re(35274,{batchId:i});le(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Qi(this.serializer,o))}))}),V.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return CP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),V.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return V.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return oa(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const c=jr(i[1]);s.push(c)}else a.done()}).next(()=>{le(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return kP(e,this.userId,n)}_r(e){return RP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:lo,lastStreamToken:""})}}function kP(t,e,n){const r=vh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return oa(t).ee({range:i,X:!0},(a,c,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Ns(t){return $t(t,lr)}function oa(t){return $t(t,qa)}function RP(t){return $t(t,au)}/**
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
 */class bo{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new bo(0)}static cr(){return new bo(-1)}}/**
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
 */class o4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new bo(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>ue.fromTimestamp(new Be(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>Jo(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(le(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return Jo(e).ee((o,a)=>{const c=fc(a);c.sequenceNumber<=n&&r.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>V.waitFor(i)).next(()=>s)}forEachTarget(e,n){return Jo(e).ee((r,s)=>{const i=fc(s);n(i)})}lr(e){return oI(e).get(pf).next(n=>(le(n!==null,2888),n))}hr(e,n){return oI(e).put(pf,n)}Pr(e,n){return Jo(e).put(TP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=Io(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Jo(e).ee({range:s,index:Ib},(o,a,c)=>{const d=fc(a);ku(n,d.target)&&(i=d,c.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Us(e);return n.forEach(o=>{const a=sn(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),V.waitFor(s)}removeMatchingKeys(e,n,r){const s=Us(e);return V.forEach(n,i=>{const o=sn(i.path);return V.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Us(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Us(e);let i=Ae();return s.ee({range:r,X:!0},(o,a,c)=>{const d=jr(o[1]),h=new ee(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=sn(n.path),s=IDBKeyRange.bound([r],[db(r)],!1,!0);let i=0;return Us(e).ee({index:fx,X:!0,range:s},([o,a],c,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return Jo(e).get(n).next(r=>r?fc(r):null)}}function Jo(t){return $t(t,Ka)}function oI(t){return $t(t,co)}function Us(t){return $t(t,Qa)}/**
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
 */const aI="LruGarbageCollector",jP=1048576;function lI([t,e],[n,r]){const s=we(t,n);return s===0?we(e,r):s}class a4{constructor(e){this.Ir=e,this.buffer=new He(lI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();lI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class NP{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){W(aI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Ci(n)?W(aI,"Ignoring IndexedDB error during garbage collection: ",n):await Pi(n)}await this.Vr(3e5)})}}class l4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return V.resolve(wn.ce);const r=new a4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(iI)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),iI):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,c,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),na()<=Pe.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(c-a)+`ms
	Removed ${f} documents in `+(d-c)+`ms
Total Duration: ${d-h}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function DP(t,e){return new l4(t,e)}/**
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
 */class c4{constructor(e,n){this.db=e,this.garbageCollector=DP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return Rd(e,r)}removeReference(e,n,r){return Rd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return Rd(e,n)}br(e,n){return function(s,i){let o=!1;return RP(s).te(a=>kP(s,a,i).next(c=>(c&&(o=!0),V.resolve(!c)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const c=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,ue.min()),Us(e).delete(function(f){return[0,sn(f.path)]}(o))))});s.push(c)}}).next(()=>V.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return Rd(e,n)}Sr(e,n){const r=Us(e);let s,i=wn.ce;return r.ee({index:fx},([o,a],{path:c,sequenceNumber:d})=>{o===0?(i!==wn.ce&&n(new ee(jr(s)),i),i=d,s=c):i=wn.ce}).next(()=>{i!==wn.ce&&n(new ee(jr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Rd(t,e){return Us(t).put(function(r,s){return{targetId:0,path:sn(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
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
 */class $P{constructor(){this.changes=new vs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,at.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?V.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class u4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return zi(e).put(r)}removeEntry(e,n,r){return zi(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],xf(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=at.newInvalidDocument(n);return zi(e).ee({index:xh,range:IDBKeyRange.only(Zl(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:at.newInvalidDocument(n)};return zi(e).ee({index:xh,range:IDBKeyRange.only(Zl(n))},(s,i)=>{r={document:this.Cr(n,i),size:wf(i)}}).next(()=>r)}getEntries(e,n){let r=Mn();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=Mn(),s=new Xe(ee.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,wf(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return V.resolve();let s=new He(dI);n.forEach(c=>s=s.add(c));const i=IDBKeyRange.bound(Zl(s.first()),Zl(s.last())),o=s.getIterator();let a=o.getNext();return zi(e).ee({index:xh,range:i},(c,d,h)=>{const f=ee.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&dI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(Zl(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),xf(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],c=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return zi(e).J(IDBKeyRange.bound(a,c,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=Mn();for(const f of d){const m=this.Cr(ee.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(ju(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=Mn();const o=uI(n,r),a=uI(n,Fn.max());return zi(e).ee({index:wb,range:IDBKeyRange.bound(o,a,!0)},(c,d,h)=>{const f=this.Cr(ee.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new d4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return cI(e).get(Iy).next(n=>(le(!!n,20021),n))}Dr(e,n){return cI(e).put(Iy,n)}Cr(e,n){if(n){const r=YV(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(ue.min())))return r}return at.newInvalidDocument(e)}}function MP(t){return new u4(t)}class d4 extends $P{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new vs(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new He((i,o)=>we(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const c=H1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=wf(c);r+=d-a.size,n.push(this.Nr.addEntry(e,i,c))}else if(r-=a.size,this.trackRemovals){const c=H1(this.Nr.serializer,o.convertToNoDocument(ue.min()));n.push(this.Nr.addEntry(e,i,c))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),V.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function cI(t){return $t(t,lu)}function zi(t){return $t(t,ff)}function Zl(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function uI(t,e){const n=e.documentKey.path.toArray();return[t,xf(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function dI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=we(n[i],r[i]),s)return s;return s=we(n.length,r.length),s||(s=we(n[n.length-2],r[r.length-2]),s||we(n[n.length-1],r[r.length-1]))}/**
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
 */class VP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&jc(r.mutation,s,In.empty(),Be.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ae()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ae()){const s=Nr();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=dc();return i.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Nr();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ae()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=Mn();const o=Rc(),a=function(){return Rc()}();return n.forEach((c,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof xs)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),jc(h.mutation,d,h.mutation.getFieldMask(),Be.now())):o.set(d.key,In.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new h4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Rc();let s=new Xe((o,a)=>o-a),i=Ae();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let h=r.get(c)||In.empty();h=a.applyToLocalView(d,h),r.set(c,h);const f=(s.get(a.batchId)||Ae()).add(c);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),d=c.key,h=c.value,f=Zb();h.forEach(m=>{if(!i.has(m)){const w=oP(n.get(m),r.get(m));w!==null&&f.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return V.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return ee.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):xV(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):V.resolve(Nr());let a=Ha,c=i;return o.next(d=>V.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?V.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,c,d,Ae())).next(h=>({batchId:a,changes:Xb(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ee(n)).next(r=>{let s=dc();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=dc();return this.indexManager.getCollectionParents(e,i).next(a=>V.forEach(a,c=>{const d=function(f,m){return new vp(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,at.newInvalidDocument(h)))});let a=dc();return o.forEach((c,d)=>{const h=i.get(c);h!==void 0&&jc(h.mutation,d,In.empty(),Be.now()),ju(n,d)&&(a=a.insert(c,d))}),a})}}/**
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
 */class f4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return V.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Ut(s.createTime)}}(n)),V.resolve()}getNamedQuery(e,n){return V.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:SP(s.bundledQuery),readTime:Ut(s.readTime)}}(n)),V.resolve()}}/**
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
 */class p4{constructor(){this.overlays=new Xe(ee.comparator),this.qr=new Map}getOverlay(e,n){return V.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Nr();return V.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),V.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),V.resolve()}getOverlaysForCollection(e,n,r){const s=Nr(),i=n.length+1,o=new ee(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return V.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Xe((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Nr(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Nr(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return V.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new bx(n,r));let i=this.qr.get(n);i===void 0&&(i=Ae(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class m4{constructor(){this.sessionToken=wt.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,V.resolve()}}/**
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
 */class jx{constructor(){this.Qr=new He(Vt.$r),this.Ur=new He(Vt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new Vt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new Vt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new ee(new Ne([])),r=new Vt(n,e),s=new Vt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new ee(new Ne([])),r=new Vt(n,e),s=new Vt(n,e+1);let i=Ae();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new Vt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Vt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return ee.comparator(e.key,n.key)||we(e.Yr,n.Yr)}static Kr(e,n){return we(e.Yr,n.Yr)||ee.comparator(e.key,n.key)}}/**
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
 */class g4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new He(Vt.$r)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Sx(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new Vt(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return V.resolve(o)}lookupMutationBatch(e,n){return V.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?lo:this.tr-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Vt(n,0),s=new Vt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new He(we);return n.forEach(s=>{const i=new Vt(s,0),o=new Vt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),V.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ee.isDocumentKey(i)||(i=i.child(""));const o=new Vt(new ee(i),0);let a=new He(we);return this.Zr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(c.Yr)),!0)},o),V.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){le(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return V.forEach(n.mutations,s=>{const i=new Vt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new Vt(n,0),s=this.Zr.firstAfterOrEqual(r);return V.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class y4{constructor(e){this.ri=e,this.docs=function(){return new Xe(ee.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return V.resolve(r?r.document.mutableCopy():at.newInvalidDocument(n))}getEntries(e,n){let r=Mn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():at.newInvalidDocument(s))}),V.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Mn();const o=n.path,a=new ee(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:d,value:{document:h}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||dx(mb(h),r)<=0||(s.has(h.key)||ju(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,n,r,s){re(9500)}ii(e,n){return V.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new v4(this)}getSize(e){return V.resolve(this.size)}}class v4 extends $P{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),V.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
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
 */class x4{constructor(e){this.persistence=e,this.si=new vs(n=>Io(n),ku),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new jx,this.targetCount=0,this.ai=bo.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),V.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new bo(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,V.resolve()}updateTargetData(e,n){return this.Pr(n),V.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),V.waitFor(i).next(()=>s)}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return V.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),V.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),V.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),V.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return V.resolve(r)}containsKey(e,n){return V.resolve(this._i.containsKey(n))}}/**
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
 */class Nx{constructor(e,n){this.ui={},this.overlays={},this.ci=new wn(0),this.li=!1,this.li=!0,this.hi=new m4,this.referenceDelegate=e(this),this.Pi=new x4(this),this.indexManager=new s4,this.remoteDocumentCache=function(s){return new y4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new EP(n),this.Ii=new f4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new p4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new g4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){W("MemoryPersistence","Starting transaction:",e);const s=new _4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return V.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class _4 extends yb{constructor(e){super(),this.currentSequenceNumber=e}}class Tp{constructor(e){this.persistence=e,this.Ri=new jx,this.Vi=null}static mi(e){return new Tp(e)}get fi(){if(this.Vi)return this.Vi;throw re(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),V.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),V.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),V.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.fi,r=>{const s=ee.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,ue.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return V.or([()=>V.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class If{constructor(e,n){this.persistence=e,this.pi=new vs(r=>sn(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=DP(this,n)}static mi(e,n){return new If(e,n)}Ei(){}di(e){return V.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return V.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?V.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,ue.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),V.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),V.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),V.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=wh(e.data.value)),n}br(e,n,r){return V.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return V.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class w4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new hp("createOrUpgrade",n);r<1&&s>=1&&(function(c){c.createObjectStore(Cu)}(e),function(c){c.createObjectStore(au,{keyPath:MM}),c.createObjectStore(lr,{keyPath:I1,autoIncrement:!0}).createIndex(no,E1,{unique:!0}),c.createObjectStore(qa)}(e),hI(e),function(c){c.createObjectStore(Hi)}(e));let o=V.resolve();return r<3&&s>=3&&(r!==0&&(function(c){c.deleteObjectStore(Qa),c.deleteObjectStore(Ka),c.deleteObjectStore(co)}(e),hI(e)),o=o.next(()=>function(c){const d=c.store(co),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ue.min().toTimestamp(),targetCount:0};return d.put(pf,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(c,d){return d.store(lr).J().next(f=>{c.deleteObjectStore(lr),c.createObjectStore(lr,{keyPath:I1,autoIncrement:!0}).createIndex(no,E1,{unique:!0});const m=d.store(lr),w=f.map(E=>m.put(E));return V.waitFor(w)})}(e,i))),o=o.next(()=>{(function(c){c.createObjectStore(Ya,{keyPath:WM})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(c){c.createObjectStore(lu)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(c){c.createObjectStore(fp,{keyPath:HM})})(e),function(c){c.createObjectStore(pp,{keyPath:qM})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(c){const d=c.createObjectStore(mp,{keyPath:eV});d.createIndex(Ty,tV,{unique:!1}),d.createIndex(Sb,nV,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(c){const d=c.createObjectStore(ff,{keyPath:OM});d.createIndex(xh,LM),d.createIndex(wb,FM)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Hi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(c){c.createObjectStore(px,{keyPath:KM,autoIncrement:!0}).createIndex(Ey,QM,{unique:!1}),c.createObjectStore(bc,{keyPath:YM}).createIndex(Eb,JM,{unique:!1}),c.createObjectStore(Pc,{keyPath:XM}).createIndex(Tb,ZM,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(bc).clear()}).next(()=>{n.objectStore(Pc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(c){c.createObjectStore(mx,{keyPath:rV})})(e)})),r<18&&s>=18&&JA()&&(o=o.next(()=>{n.objectStore(bc).clear()}).next(()=>{n.objectStore(Pc).clear()})),o}wi(e){let n=0;return e.store(Hi).ee((r,s)=>{n+=wf(s)}).next(()=>{const r={byteSize:n};return e.store(lu).put(Iy,r)})}yi(e){const n=e.store(au),r=e.store(lr);return n.J().next(s=>V.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,lo],[i.userId,i.lastAcknowledgedBatchId]);return r.J(no,o).next(a=>V.forEach(a,c=>{le(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});const d=Qi(this.serializer,c);return CP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(Qa),r=e.store(Hi);return e.store(co).get(pf).next(s=>{const i=[];return r.ee((o,a)=>{const c=new Ne(o),d=function(f){return[0,sn(f)]}(c);i.push(n.get(d).next(h=>h?V.resolve():(f=>n.put({targetId:0,path:sn(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>V.waitFor(i))})}bi(e,n){e.createObjectStore(cu,{keyPath:GM});const r=n.store(cu),s=new Rx,i=o=>{if(s.add(o)){const a=o.lastSegment(),c=o.popLast();return r.put({collectionId:a,parent:sn(c)})}};return n.store(Hi).ee({X:!0},(o,a)=>{const c=new Ne(o);return i(c.popLast())}).next(()=>n.store(qa).ee({X:!0},([o,a,c],d)=>{const h=jr(a);return i(h.popLast())}))}Di(e){const n=e.store(Ka);return n.ee((r,s)=>{const i=fc(s),o=TP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Hi),s=[];return r.ee((i,o)=>{const a=n.store(ff),c=function(f){return f.document?new ee(Ne.fromString(f.document.name).popFirst(5)):f.noDocument?ee.fromSegments(f.noDocument.path):f.unknownDocument?ee.fromSegments(f.unknownDocument.path):re(36783)}(o).path.toArray(),d={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>V.waitFor(s))}Fi(e,n){const r=n.store(lr),s=MP(this.serializer),i=new Nx(Tp.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(c=>{let d=a.get(c.userId)??Ae();Qi(this.serializer,c).keys().forEach(h=>d=d.add(h)),a.set(c.userId,d)}),V.forEach(a,(c,d)=>{const h=new en(d),f=Ip.wt(this.serializer,h),m=i.getIndexManager(h),w=Ep.wt(h,this.serializer,m,i.referenceDelegate);return new VP(s,w,f,m).recalculateAndSaveOverlaysForDocumentKeys(new Sy(n,wn.ce),c).next()})})}}function hI(t){t.createObjectStore(Qa,{keyPath:UM}).createIndex(fx,BM,{unique:!0}),t.createObjectStore(Ka,{keyPath:"targetId"}).createIndex(Ib,zM,{unique:!0}),t.createObjectStore(co)}const Ds="IndexedDbPersistence",Lm=18e5,Fm=5e3,zm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",I4="main";class Dx{constructor(e,n,r,s,i,o,a,c,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Dx.v())throw new J(G.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new c4(this,s),this.$i=n+I4,this.serializer=new EP(c),this.Ui=new mi(this.$i,this.Ni,new w4(this.serializer)),this.hi=new XV,this.Pi=new o4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=MP(this.serializer),this.Ii=new JV,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&xt(Ds,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new J(G.FAILED_PRECONDITION,zm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new wn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>jd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(Ci(e))return W(Ds,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return W(Ds,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return ec(e).get(Ho).next(n=>V.resolve(this.es(n)))}ts(e){return jd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,Lm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=$t(n,Ya);return r.J().next(s=>{const i=this.ss(s,Lm),o=s.filter(a=>i.indexOf(a)===-1);return V.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?V.resolve(!0):ec(e).get(Ho).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Fm)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new J(G.FAILED_PRECONDITION,zm);return!1}}return!(!this.networkEnabled||!this.inForeground)||jd(e).J().next(r=>this.ss(r,Fm).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&W(Ds,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[Cu,Ya],e=>{const n=new Sy(e,wn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>jd(e).J().next(n=>this.ss(n,Lm).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Ep.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new i4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Ip.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){W(Ds,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(c){return c===18?oV:c===17?Cb:c===16?iV:c===15?gx:c===14?Pb:c===13?bb:c===12?sV:c===11?Ab:void re(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new Sy(a,this.ci?this.ci.next():wn.ce),n==="readwrite-primary"?this.Hi(o).next(c=>!!c||this.Yi(o)).next(c=>{if(!c)throw xt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new J(G.FAILED_PRECONDITION,gb);return r(o)}).next(c=>this.Xi(o).next(()=>c)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return ec(e).get(Ho).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Fm)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new J(G.FAILED_PRECONDITION,zm)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return ec(e).put(Ho,n)}static v(){return mi.v()}Zi(e){const n=ec(e);return n.get(Ho).next(r=>this.es(r)?(W(Ds,"Releasing primary lease."),n.delete(Ho)):V.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(xt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;YA()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return W(Ds,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return xt(Ds,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){xt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function ec(t){return $t(t,Cu)}function jd(t){return $t(t,Ya)}function OP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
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
 */class $x{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ae(),s=Ae();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new $x(e,n.fromCache,r,s)}}/**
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
 */class LP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return YA()?8:vb(Dt())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new E4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(na()<=Pe.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",ra(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),V.resolve()):(na()<=Pe.DEBUG&&W("QueryEngine","Query:",ra(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(na()<=Pe.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",ra(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,On(n))):V.resolve())}ys(e,n){if(M1(n))return V.resolve(null);let r=On(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Ry(n,null,"F"),r=On(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ae(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.Ds(n,a);return this.Cs(n,d,o,c.readTime)?this.ys(e,Ry(n,null,"F")):this.vs(e,d,n,c)}))})))}ws(e,n,r,s){return M1(n)||s.isEqual(ue.min())?V.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?V.resolve(null):(na()<=Pe.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ra(n)),this.vs(e,o,n,pb(s,Ha)).next(a=>a))})}Ds(e,n){let r=new He(Yb(e));return n.forEach((s,i)=>{ju(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return na()<=Pe.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",ra(n)),this.ps.getDocumentsMatchingQuery(e,n,Fn.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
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
 */const Mx="LocalStore",T4=3e8;class S4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Xe(we),this.xs=new vs(i=>Io(i),ku),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new VP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function FP(t,e,n,r){return new S4(t,e,n,r)}async function zP(t,e){const n=oe(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let c=Ae();for(const d of s){o.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function A4(t,e){const n=oe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,c,d,h){const f=d.batch,m=f.keys();let w=V.resolve();return m.forEach(E=>{w=w.next(()=>h.getEntry(c,E)).next(S=>{const A=d.docVersions.get(E);le(A!==null,48541),S.version.compareTo(A)<0&&(f.applyToRemoteDocument(S,d),S.isValidDocument()&&(S.setReadTime(d.commitVersion),h.addEntry(S)))})}),w.next(()=>a.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=Ae();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(c=c.add(a.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function UP(t){const e=oe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function b4(t,e){const n=oe(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(wt.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,r)),s=s.insert(f,w),function(S,A,I){return S.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=T4?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,w,h)&&a.push(n.Pi.updateTargetData(i,w))});let c=Mn(),d=Ae();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(P4(i,o,e.documentUpdates).next(h=>{c=h.ks,d=h.qs})),!r.isEqual(ue.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return V.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,d)).next(()=>c)}).then(i=>(n.Ms=s,i))}function P4(t,e,n){let r=Ae(),s=Ae();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Mn();return n.forEach((a,c)=>{const d=i.get(a);c.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),c.isNoDocument()&&c.version.isEqual(ue.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):W(Mx,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",c.version)}),{ks:o,qs:s}})}function C4(t,e){const n=oe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=lo),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Ef(t,e){const n=oe(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,V.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Xr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function sl(t,e,n){const r=oe(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Ci(o))throw o;W(Mx,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function Ly(t,e,n){const r=oe(t);let s=ue.min(),i=Ae();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,h){const f=oe(c),m=f.xs.get(h);return m!==void 0?V.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,On(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(c=>{i=c})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:ue.min(),n?i:Ae())).next(a=>(WP(r,Qb(e),a),{documents:a,Qs:i})))}function BP(t,e){const n=oe(t),r=oe(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function GP(t,e){const n=oe(t),r=n.Os.get(e)||ue.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,pb(r,Ha),Number.MAX_SAFE_INTEGER)).then(s=>(WP(n,e,s),s))}function WP(t,e,n){let r=t.Os.get(e)||ue.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const HP="firestore_clients";function fI(t,e){return`${HP}_${t}_${e}`}const qP="firestore_mutations";function pI(t,e,n){let r=`${qP}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const KP="firestore_targets";function Um(t,e){return`${KP}_${t}_${e}`}/**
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
 */const kr="SharedClientState";class Tf{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new J(s.error.code,s.error.message))),o?new Tf(e,n,s.state,i):(xt(kr,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Nc{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new J(r.error.code,r.error.message))),i?new Nc(e,r.state,s):(xt(kr,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Sf{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Ix();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=xb(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Sf(e,i):(xt(kr,`Failed to parse client data for instance '${e}': ${n}`),null)}}class Vx{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new Vx(n.clientId,n.onlineState):(xt(kr,`Failed to parse online state: ${e}`),null)}}class Fy{constructor(){this.activeTargetIds=Ix()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Bm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Xe(we),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=fI(this.persistenceKey,this.Js),this.no=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Fy),this.ro=new RegExp(`^${HP}_${o}_([^_]*)$`),this.io=new RegExp(`^${qP}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${KP}_${o}_(\\d+)$`),this.oo=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this._o=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(fI(this.persistenceKey,r));if(s){const i=Sf.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Um(this.persistenceKey,e));if(s){const i=Nc.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Um(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return W(kr,"READ",e,n),n}setItem(e,n){W(kr,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){W(kr,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(W(kr,"EVENT",n.key,n.newValue),n.key===this.eo)return void xt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=wn.ce;if(i!=null)try{const a=JSON.parse(i);le(typeof a=="number",30636,{So:i}),o=a}catch(a){xt(kr,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==wn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new Tf(this.currentUser,e,n,r),i=pI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=pI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Um(this.persistenceKey,e),i=new Nc(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Sf.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return Tf.Ws(new en(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return Nc.Ws(s,n)}uo(e){return Vx.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);W(kr,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(c=>{s.has(c)||o.push(c)}),s.forEach(c=>{i.has(c)||a.push(c)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Ix();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class QP{constructor(){this.Mo=new Fy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Fy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class k4{Oo(e){}shutdown(){}}/**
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
 */const mI="ConnectivityMonitor";class gI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){W(mI,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){W(mI,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Nd=null;function zy(){return Nd===null?Nd=function(){return 268435456+Math.round(2147483648*Math.random())}():Nd++,"0x"+Nd.toString(16)}/**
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
 */const Gm="RestConnection",R4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class j4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===mf?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=zy(),a=this.zo(e,n.toUriEncodedString());W(Gm,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,s,i);const{host:d}=new URL(a),h=gl(d);return this.Jo(e,a,c,r,h).then(f=>(W(Gm,`Received RPC '${e}' ${o}: `,f),f),f=>{throw su(Gm,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+vl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=R4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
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
 */class N4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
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
 */const Zt="WebChannelConnection";class D4 extends j4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=zy();return new Promise((a,c)=>{const d=new ib;d.setWithCredentials(!0),d.listenOnce(ob.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case gh.NO_ERROR:const f=d.getResponseJson();W(Zt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case gh.TIMEOUT:W(Zt,`RPC '${e}' ${o} timed out`),c(new J(G.DEADLINE_EXCEEDED,"Request time out"));break;case gh.HTTP_ERROR:const m=d.getStatus();if(W(Zt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const E=w==null?void 0:w.error;if(E&&E.status&&E.message){const S=function(I){const v=I.toLowerCase().replace(/_/g,"-");return Object.values(G).indexOf(v)>=0?v:G.UNKNOWN}(E.status);c(new J(S,E.message))}else c(new J(G.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new J(G.UNAVAILABLE,"Connection failed."));break;default:re(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{W(Zt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);W(Zt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=zy(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=cb(),a=lb(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");W(Zt,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);this.I_(f);let m=!1,w=!1;const E=new N4({Yo:A=>{w?W(Zt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(W(Zt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),W(Zt,`RPC '${e}' stream ${s} sending:`,A),f.send(A))},Zo:()=>f.close()}),S=(A,I,v)=>{A.listen(I,_=>{try{v(_)}catch(j){setTimeout(()=>{throw j},0)}})};return S(f,uc.EventType.OPEN,()=>{w||(W(Zt,`RPC '${e}' stream ${s} transport opened.`),E.o_())}),S(f,uc.EventType.CLOSE,()=>{w||(w=!0,W(Zt,`RPC '${e}' stream ${s} transport closed`),E.a_(),this.E_(f))}),S(f,uc.EventType.ERROR,A=>{w||(w=!0,su(Zt,`RPC '${e}' stream ${s} transport errored. Name:`,A.name,"Message:",A.message),E.a_(new J(G.UNAVAILABLE,"The operation could not be completed")))}),S(f,uc.EventType.MESSAGE,A=>{var I;if(!w){const v=A.data[0];le(!!v,16349);const _=v,j=(_==null?void 0:_.error)||((I=_[0])==null?void 0:I.error);if(j){W(Zt,`RPC '${e}' stream ${s} received error:`,j);const k=j.status;let R=function(T){const b=It[T];if(b!==void 0)return cP(b)}(k),x=j.message;R===void 0&&(R=G.INTERNAL,x="Unknown error status: "+k+" with message "+j.message),w=!0,E.a_(new J(R,x)),f.close()}else W(Zt,`RPC '${e}' stream ${s} received:`,v),E.u_(v)}}),S(a,ab.STAT_EVENT,A=>{A.stat===xy.PROXY?W(Zt,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===xy.NOPROXY&&W(Zt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{E.__()},0),E}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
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
 */function YP(){return typeof window<"u"?window:null}function Ah(){return typeof document<"u"?document:null}/**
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
 */function Sp(t){return new LV(t,!0)}/**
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
 */class Ox{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&W("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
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
 */const yI="PersistentStream";class JP{constructor(e,n,r,s,i,o,a,c){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Ox(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===G.RESOURCE_EXHAUSTED?(xt(n.toString()),xt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===G.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new J(G.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return W(yI,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(W(yI,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class $4 extends JP{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=BV(this.serializer,e),r=function(i){if(!("targetChange"in i))return ue.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ue.min():o.readTime?Ut(o.readTime):ue.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Dy(this.serializer),n.addTarget=function(i,o){let a;const c=o.target;if(a=yf(c)?{documents:yP(i,c)}:{query:vP(i,c).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=hP(i,o.resumeToken);const d=jy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(ue.min())>0){a.readTime=rl(i,o.snapshotVersion.toTimestamp());const d=jy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=WV(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Dy(this.serializer),n.removeTarget=e,this.q_(n)}}class M4 extends JP{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return le(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,le(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){le(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=GV(e.writeResults,e.commitTime),r=Ut(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Dy(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>pu(this.serializer,r))};this.q_(n)}}/**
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
 */class V4{}class O4 extends V4{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new J(G.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Ny(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===G.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new J(G.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,Ny(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===G.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new J(G.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class L4{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(xt(n),this.aa=!1):W("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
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
 */const Po="RemoteStore";class F4{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{$o(this)&&(W(Po,"Restarting streams for network reachability change."),await async function(c){const d=oe(c);d.Ea.add(4),await Mu(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Ap(d)}(this))})}),this.Ra=new L4(r,s)}}async function Ap(t){if($o(t))for(const e of t.da)await e(!0)}async function Mu(t){for(const e of t.da)await e(!1)}function bp(t,e){const n=oe(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),zx(n)?Fx(n):Il(n).O_()&&Lx(n,e))}function il(t,e){const n=oe(t),r=Il(n);n.Ia.delete(e),r.O_()&&XP(n,e),n.Ia.size===0&&(r.O_()?r.L_():$o(n)&&n.Ra.set("Unknown"))}function Lx(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Il(t).Y_(e)}function XP(t,e){t.Va.Ue(e),Il(t).Z_(e)}function Fx(t){t.Va=new $V({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Il(t).start(),t.Ra.ua()}function zx(t){return $o(t)&&!Il(t).x_()&&t.Ia.size>0}function $o(t){return oe(t).Ea.size===0}function ZP(t){t.Va=void 0}async function z4(t){t.Ra.set("Online")}async function U4(t){t.Ia.forEach((e,n)=>{Lx(t,e)})}async function B4(t,e){ZP(t),zx(t)?(t.Ra.ha(e),Fx(t)):t.Ra.set("Unknown")}async function G4(t,e,n){if(t.Ra.set("Online"),e instanceof dP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){W(Po,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Af(t,r)}else if(e instanceof Th?t.Va.Ze(e):e instanceof uP?t.Va.st(e):t.Va.tt(e),!n.isEqual(ue.min()))try{const r=await UP(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(c.resumeToken,o))}}),a.targetMismatches.forEach((c,d)=>{const h=i.Ia.get(c);if(!h)return;i.Ia.set(c,h.withResumeToken(wt.EMPTY_BYTE_STRING,h.snapshotVersion)),XP(i,c);const f=new Xr(h.target,c,d,h.sequenceNumber);Lx(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){W(Po,"Failed to raise snapshot:",r),await Af(t,r)}}async function Af(t,e,n){if(!Ci(e))throw e;t.Ea.add(1),await Mu(t),t.Ra.set("Offline"),n||(n=()=>UP(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{W(Po,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await Ap(t)})}function eC(t,e){return e().catch(n=>Af(t,n,e))}async function wl(t){const e=oe(t),n=wi(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:lo;for(;W4(e);)try{const s=await C4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,H4(e,s)}catch(s){await Af(e,s)}tC(e)&&nC(e)}function W4(t){return $o(t)&&t.Ta.length<10}function H4(t,e){t.Ta.push(e);const n=wi(t);n.O_()&&n.X_&&n.ea(e.mutations)}function tC(t){return $o(t)&&!wi(t).x_()&&t.Ta.length>0}function nC(t){wi(t).start()}async function q4(t){wi(t).ra()}async function K4(t){const e=wi(t);for(const n of t.Ta)e.ea(n.mutations)}async function Q4(t,e,n){const r=t.Ta.shift(),s=Ax.from(r,e,n);await eC(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await wl(t)}async function Y4(t,e){e&&wi(t).X_&&await async function(r,s){if(function(o){return lP(o)&&o!==G.ABORTED}(s.code)){const i=r.Ta.shift();wi(r).B_(),await eC(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await wl(r)}}(t,e),tC(t)&&nC(t)}async function vI(t,e){const n=oe(t);n.asyncQueue.verifyOperationInProgress(),W(Po,"RemoteStore received new credentials");const r=$o(n);n.Ea.add(3),await Mu(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await Ap(n)}async function Uy(t,e){const n=oe(t);e?(n.Ea.delete(2),await Ap(n)):e||(n.Ea.add(2),await Mu(n),n.Ra.set("Unknown"))}function Il(t){return t.ma||(t.ma=function(n,r,s){const i=oe(n);return i.sa(),new $4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:z4.bind(null,t),t_:U4.bind(null,t),r_:B4.bind(null,t),H_:G4.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),zx(t)?Fx(t):t.Ra.set("Unknown")):(await t.ma.stop(),ZP(t))})),t.ma}function wi(t){return t.fa||(t.fa=function(n,r,s){const i=oe(n);return i.sa(),new M4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:q4.bind(null,t),r_:Y4.bind(null,t),ta:K4.bind(null,t),na:Q4.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await wl(t)):(await t.fa.stop(),t.Ta.length>0&&(W(Po,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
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
 */class Ux{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Xn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new Ux(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(G.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Pp(t,e){if(xt("AsyncQueue",`${e}: ${t}`),Ci(t))return new J(G.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class ba{static emptySet(e){return new ba(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ee.comparator(n.key,r.key):(n,r)=>ee.comparator(n.key,r.key),this.keyedMap=dc(),this.sortedSet=new Xe(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof ba)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new ba;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class xI{constructor(){this.ga=new Xe(ee.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):re(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class ol{constructor(e,n,r,s,i,o,a,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new ol(e,n,ba.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&xp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class J4{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class X4{constructor(){this.queries=_I(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=oe(n),i=s.queries;s.queries=_I(),i.forEach((o,a)=>{for(const c of a.Sa)c.onError(r)})})(this,new J(G.ABORTED,"Firestore shutting down"))}}function _I(){return new vs(t=>Kb(t),xp)}async function Bx(t,e){const n=oe(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new J4,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=Pp(o,`Initialization of query '${ra(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&Wx(n)}async function Gx(t,e){const n=oe(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function Z4(t,e){const n=oe(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&Wx(n)}function eO(t,e,n){const r=oe(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function Wx(t){t.Ca.forEach(e=>{e.next()})}var By,wI;(wI=By||(By={})).Ma="default",wI.Cache="cache";class Hx{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ol(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=ol.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==By.Cache}}/**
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
 */class rC{constructor(e){this.key=e}}class sC{constructor(e){this.key=e}}class tO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ae(),this.mutatedKeys=Ae(),this.eu=Yb(e),this.tu=new ba(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new xI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),w=ju(this.query,f)?f:null,E=!!m&&this.mutatedKeys.has(m.key),S=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let A=!1;m&&w?m.data.isEqual(w.data)?E!==S&&(r.track({type:3,doc:w}),A=!0):this.su(m,w)||(r.track({type:2,doc:w}),A=!0,(c&&this.eu(w,c)>0||d&&this.eu(w,d)<0)&&(a=!0)):!m&&w?(r.track({type:0,doc:w}),A=!0):m&&!w&&(r.track({type:1,doc:m}),A=!0,(c||d)&&(a=!0)),A&&(w?(o=o.add(w),i=S?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(w,E){const S=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return re(20277,{Rt:A})}};return S(w)-S(E)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],c=this.Xa.size===0&&this.current&&!s?1:0,d=c!==this.Za;return this.Za=c,o.length!==0||d?{snapshot:new ol(this.query,e.tu,i,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new xI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ae(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new sC(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new rC(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ae();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return ol.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const El="SyncEngine";class nO{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class rO{constructor(e){this.key=e,this.hu=!1}}class sO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new vs(a=>Kb(a),xp),this.Iu=new Map,this.Eu=new Set,this.du=new Xe(ee.comparator),this.Au=new Map,this.Ru=new jx,this.Vu={},this.mu=new Map,this.fu=bo.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function iO(t,e,n=!0){const r=Cp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await iC(r,e,n,!0),s}async function oO(t,e){const n=Cp(t);await iC(n,e,!0,!1)}async function iC(t,e,n,r){const s=await Ef(t.localStore,On(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await qx(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&bp(t.remoteStore,s),a}async function qx(t,e,n,r,s){t.pu=(f,m,w)=>async function(S,A,I,v){let _=A.view.ru(I);_.Cs&&(_=await Ly(S.localStore,A.query,!1).then(({documents:x})=>A.view.ru(x,_)));const j=v&&v.targetChanges.get(A.targetId),k=v&&v.targetMismatches.get(A.targetId)!=null,R=A.view.applyChanges(_,S.isPrimaryClient,j,k);return Gy(S,A.targetId,R.au),R.snapshot}(t,f,m,w);const i=await Ly(t.localStore,e,!0),o=new tO(e,i.Qs),a=o.ru(i.documents),c=$u.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,c);Gy(t,n,d.au);const h=new nO(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function aO(t,e,n){const r=oe(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!xp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await sl(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&il(r.remoteStore,s.targetId),al(r,s.targetId)}).catch(Pi)):(al(r,s.targetId),await sl(r.localStore,s.targetId,!0))}async function lO(t,e){const n=oe(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),il(n.remoteStore,r.targetId))}async function cO(t,e,n){const r=Jx(t);try{const s=await function(o,a){const c=oe(o),d=Be.now(),h=a.reduce((w,E)=>w.add(E.key),Ae());let f,m;return c.persistence.runTransaction("Locally write mutations","readwrite",w=>{let E=Mn(),S=Ae();return c.Ns.getEntries(w,h).next(A=>{E=A,E.forEach((I,v)=>{v.isValidDocument()||(S=S.add(I))})}).next(()=>c.localDocuments.getOverlayedDocuments(w,E)).next(A=>{f=A;const I=[];for(const v of a){const _=RV(v,f.get(v.key).overlayedDocument);_!=null&&I.push(new xs(v.key,_,Lb(_.value.mapValue),ut.exists(!0)))}return c.mutationQueue.addMutationBatch(w,d,I,a)}).next(A=>{m=A;const I=A.applyToLocalDocumentSet(f,S);return c.documentOverlayCache.saveOverlays(w,A.batchId,I)})}).then(()=>({batchId:m.batchId,changes:Xb(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,c){let d=o.Vu[o.currentUser.toKey()];d||(d=new Xe(we)),d=d.insert(a,c),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ri(r,s.changes),await wl(r.remoteStore)}catch(s){const i=Pp(s,"Failed to persist write");n.reject(i)}}async function oC(t,e){const n=oe(t);try{const r=await b4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(le(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?le(o.hu,14607):s.removedDocuments.size>0&&(le(o.hu,42227),o.hu=!1))}),await Ri(n,r,e)}catch(r){await Pi(r)}}function II(t,e,n){const r=oe(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const c=oe(o);c.onlineState=a;let d=!1;c.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&Wx(c)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function uO(t,e,n){const r=oe(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Xe(ee.comparator);o=o.insert(i,at.newNoDocument(i,ue.min()));const a=Ae().add(i),c=new Du(ue.min(),new Map,new Xe(we),o,a);await oC(r,c),r.du=r.du.remove(i),r.Au.delete(e),Yx(r)}else await sl(r.localStore,e,!1).then(()=>al(r,e,n)).catch(Pi)}async function dO(t,e){const n=oe(t),r=e.batch.batchId;try{const s=await A4(n.localStore,e);Qx(n,r,null),Kx(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ri(n,s)}catch(s){await Pi(s)}}async function hO(t,e,n){const r=oe(t);try{const s=await function(o,a){const c=oe(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return c.mutationQueue.lookupMutationBatch(d,a).next(f=>(le(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(d,f))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>c.localDocuments.getDocuments(d,h))})}(r.localStore,e);Qx(r,e,n),Kx(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ri(r,s)}catch(s){await Pi(s)}}function Kx(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function Qx(t,e,n){const r=oe(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function al(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||aC(t,r)})}function aC(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(il(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Yx(t))}function Gy(t,e,n){for(const r of n)r instanceof rC?(t.Ru.addReference(r.key,e),fO(t,r)):r instanceof sC?(W(El,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||aC(t,r.key)):re(19791,{wu:r})}function fO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(W(El,"New document in limbo: "+n),t.Eu.add(r),Yx(t))}function Yx(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ee(Ne.fromString(e)),r=t.fu.next();t.Au.set(r,new rO(n)),t.du=t.du.insert(n,r),bp(t.remoteStore,new Xr(On(Ru(n.path)),r,"TargetPurposeLimboResolution",wn.ce))}}async function Ri(t,e,n){const r=oe(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,c)=>{o.push(r.pu(c,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(d){s.push(d);const f=$x.As(c.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(c,d){const h=oe(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>V.forEach(d,m=>V.forEach(m.Es,w=>h.persistence.referenceDelegate.addReference(f,m.targetId,w)).next(()=>V.forEach(m.ds,w=>h.persistence.referenceDelegate.removeReference(f,m.targetId,w)))))}catch(f){if(!Ci(f))throw f;W(Mx,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const w=h.Ms.get(m),E=w.snapshotVersion,S=w.withLastLimboFreeSnapshotVersion(E);h.Ms=h.Ms.insert(m,S)}}}(r.localStore,i))}async function pO(t,e){const n=oe(t);if(!n.currentUser.isEqual(e)){W(El,"User change. New user:",e.toKey());const r=await zP(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(c=>{c.reject(new J(G.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ri(n,r.Ls)}}function mO(t,e){const n=oe(t),r=n.Au.get(e);if(r&&r.hu)return Ae().add(r.key);{let s=Ae();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function gO(t,e){const n=oe(t),r=await Ly(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Gy(n,e.targetId,s.au),s}async function yO(t,e){const n=oe(t);return GP(n.localStore,e).then(r=>Ri(n,r))}async function vO(t,e,n,r){const s=oe(t),i=await function(a,c){const d=oe(a),h=oe(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,c).next(m=>m?d.localDocuments.getDocuments(f,m):V.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await wl(s.remoteStore):n==="acknowledged"||n==="rejected"?(Qx(s,e,r||null),Kx(s,e),function(a,c){oe(oe(a).mutationQueue).ir(c)}(s.localStore,e)):re(6720,"Unknown batchState",{Su:n}),await Ri(s,i)):W(El,"Cannot apply mutation batch with id: "+e)}async function xO(t,e){const n=oe(t);if(Cp(n),Jx(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await EI(n,r.toArray());n.gu=!0,await Uy(n.remoteStore,!0);for(const i of s)bp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(al(n,o),sl(n.localStore,o,!0))),il(n.remoteStore,o)}),await s,await EI(n,r),function(o){const a=oe(o);a.Au.forEach((c,d)=>{il(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new Xe(ee.comparator)}(n),n.gu=!1,await Uy(n.remoteStore,!1)}}async function EI(t,e,n){const r=oe(t),s=[],i=[];for(const o of e){let a;const c=r.Iu.get(o);if(c&&c.length!==0){a=await Ef(r.localStore,On(c[0]));for(const d of c){const h=r.Tu.get(d),f=await gO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await BP(r.localStore,o);a=await Ef(r.localStore,d),await qx(r,lC(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function lC(t){return qb(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function _O(t){return function(n){return oe(oe(n).persistence).Ts()}(oe(t).localStore)}async function wO(t,e,n,r){const s=oe(t);if(s.gu)return void W(El,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await GP(s.localStore,Qb(i[0])),a=Du.createSynthesizedRemoteEventForCurrentChange(e,n==="current",wt.EMPTY_BYTE_STRING);await Ri(s,o,a);break}case"rejected":await sl(s.localStore,e,!0),al(s,e,r);break;default:re(64155,n)}}async function IO(t,e,n){const r=Cp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){W(El,"Adding an already active target "+s);continue}const i=await BP(r.localStore,s),o=await Ef(r.localStore,i);await qx(r,lC(i),o.targetId,!1,o.resumeToken),bp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await sl(r.localStore,s,!1).then(()=>{il(r.remoteStore,s),al(r,s)}).catch(Pi)}}function Cp(t){const e=oe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=oC.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=mO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=uO.bind(null,e),e.Pu.H_=Z4.bind(null,e.eventManager),e.Pu.yu=eO.bind(null,e.eventManager),e}function Jx(t){const e=oe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=dO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=hO.bind(null,e),e}class mu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Sp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return FP(this.persistence,new LP,e.initialUser,this.serializer)}Cu(e){return new Nx(Tp.mi,this.serializer)}Du(e){return new QP}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}mu.provider={build:()=>new mu};class EO extends mu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){le(this.persistence.referenceDelegate instanceof If,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new NP(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?tn.withCacheSize(this.cacheSizeBytes):tn.DEFAULT;return new Nx(r=>If.mi(r,n),this.serializer)}}class cC extends mu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await Jx(this.xu.syncEngine),await wl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return FP(this.persistence,new LP,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new NP(r,e.asyncQueue,n)}Mu(e,n){const r=new DM(n,this.persistence);return new NM(e.asyncQueue,r)}Cu(e){const n=OP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?tn.withCacheSize(this.cacheSizeBytes):tn.DEFAULT;return new Dx(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,YP(),Ah(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new QP}}class TO extends cC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Bm&&(this.sharedClientState.syncEngine={Co:vO.bind(null,n),vo:wO.bind(null,n),Fo:IO.bind(null,n),Ts:_O.bind(null,n),Do:yO.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await xO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=YP();if(!Bm.v(n))throw new J(G.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=OP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Bm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class gu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>II(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=pO.bind(null,this.syncEngine),await Uy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new X4}()}createDatastore(e){const n=Sp(e.databaseInfo.databaseId),r=function(i){return new D4(i)}(e.databaseInfo);return function(i,o,a,c){return new O4(i,o,a,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new F4(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>II(this.syncEngine,n,0),function(){return gI.v()?new gI:new k4}())}createSyncEngine(e,n){return function(s,i,o,a,c,d,h){const f=new sO(s,i,o,a,c,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=oe(s);W(Po,"RemoteStore shutting down."),i.Ea.add(5),await Mu(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}gu.provider={build:()=>new gu};/**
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
 */class Xx{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):xt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class SO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new J(G.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=oe(s),a={documents:i.map(f=>fu(o.serializer,f))},c=await o.Ho("BatchGetDocuments",o.serializer.databaseId,Ne.emptyPath(),a,i.length),d=new Map;c.forEach(f=>{const m=UV(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());le(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new _l(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=ee.fromPath(r);this.mutations.push(new Tx(s,this.precondition(s)))}),await async function(r,s){const i=oe(r),o={writes:s.map(a=>pu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,Ne.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw re(50498,{Gu:e.constructor.name});n=ue.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new J(G.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(ue.min())?ut.exists(!1):ut.updateTime(n):ut.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(ue.min()))throw new J(G.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ut.updateTime(n)}return ut.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class AO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new Ox(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new SO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Pu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!lP(n)}return!1}}/**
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
 */const Ii="FirestoreClient";class bO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=en.UNAUTHENTICATED,this.clientId=cx.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{W(Ii,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(W(Ii,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Xn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Pp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Wm(t,e){t.asyncQueue.verifyOperationInProgress(),W(Ii,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await zP(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function TI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await uC(t);W(Ii,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>vI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>vI(e.remoteStore,s)),t._onlineComponents=e}async function uC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){W(Ii,"Using user provided OfflineComponentProvider");try{await Wm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===G.FAILED_PRECONDITION||s.code===G.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;su("Error using user provided cache. Falling back to memory cache: "+n),await Wm(t,new mu)}}else W(Ii,"Using default OfflineComponentProvider"),await Wm(t,new EO(void 0));return t._offlineComponents}async function Zx(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(W(Ii,"Using user provided OnlineComponentProvider"),await TI(t,t._uninitializedComponentsProvider._online)):(W(Ii,"Using default OnlineComponentProvider"),await TI(t,new gu))),t._onlineComponents}function PO(t){return uC(t).then(e=>e.localStore)}function CO(t){return Zx(t).then(e=>e.syncEngine)}function kO(t){return Zx(t).then(e=>e.datastore)}async function bf(t){const e=await Zx(t),n=e.eventManager;return n.onListen=iO.bind(null,e.syncEngine),n.onUnlisten=aO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=oO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=lO.bind(null,e.syncEngine),n}function RO(t,e){const n=new Xn;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=oe(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new J(G.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const c=Pp(a,`Failed to get document '${i} from cache`);o.reject(c)}}(await PO(t),e,n)),n.promise}function jO(t,e,n={}){const r=new Xn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new Xx({next:m=>{h.Nu(),o.enqueueAndForget(()=>Gx(i,f));const w=m.docs.has(a);!w&&m.fromCache?d.reject(new J(G.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&c&&c.source==="server"?d.reject(new J(G.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Hx(Ru(a.path),h,{includeMetadataChanges:!0,qa:!0});return Bx(i,f)}(await bf(t),t.asyncQueue,e,n,r)),r.promise}function NO(t,e,n={}){const r=new Xn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new Xx({next:m=>{h.Nu(),o.enqueueAndForget(()=>Gx(i,f)),m.fromCache&&c.source==="server"?d.reject(new J(G.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Hx(a,h,{includeMetadataChanges:!0,qa:!0});return Bx(i,f)}(await bf(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */const SI=new Map;/**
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
 */const DO="firestore.googleapis.com",AI=!0;class bI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(G.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=DO,this.ssl=AI}else this.host=e.host,this.ssl=e.ssl??AI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=PP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jP)throw new J(G.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}kM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=dC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new J(G.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class e0{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new bI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(G.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(G.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new bI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new wM;switch(r.type){case"firstParty":return new TM(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new J(G.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=SI.get(n);r&&(W("ComponentProvider","Removing Datastore"),SI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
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
 */class Vu{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Vu(this.firestore,e,this._query)}}class dt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new gi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new dt(this.firestore,e,this._key)}toJSON(){return{type:dt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(bu(n,dt._jsonSchema))return new dt(e,r||null,new ee(Ne.fromString(n.referencePath)))}}dt._jsonSchemaVersion="firestore/documentReference/1.0",dt._jsonSchema={type:Pt("string",dt._jsonSchemaVersion),referencePath:Pt("string")};class gi extends Vu{constructor(e,n,r){super(e,n,Ru(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new dt(this.firestore,null,new ee(e))}withConverter(e){return new gi(this.firestore,e,this._path)}}function Ys(t,e,...n){if(t=yt(t),hb("collection","path",e),t instanceof e0){const r=Ne.fromString(e,...n);return y1(r),new gi(t,null,r)}{if(!(t instanceof dt||t instanceof gi))throw new J(G.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ne.fromString(e,...n));return y1(r),new gi(t.firestore,null,r)}}function qe(t,e,...n){if(t=yt(t),arguments.length===1&&(e=cx.newId()),hb("doc","path",e),t instanceof e0){const r=Ne.fromString(e,...n);return g1(r),new dt(t,null,new ee(r))}{if(!(t instanceof dt||t instanceof gi))throw new J(G.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ne.fromString(e,...n));return g1(r),new dt(t.firestore,t instanceof gi?t.converter:null,new ee(r))}}/**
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
 */const PI="AsyncQueue";class CI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Ox(this,"async_queue_retry"),this._c=()=>{const r=Ah();r&&W(PI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=Ah();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=Ah();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new Xn;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Ci(e))throw e;W(PI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,xt("INTERNAL UNHANDLED ERROR: ",kI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Ux.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&re(47125,{Pc:kI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function kI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function RI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class vr extends e0{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new CI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new CI(e),this._firestoreClient=void 0,await e}}}function $O(t,e,n){n||(n=mf);const r=ax(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(us(i,e))return s;throw new J(G.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new J(G.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<jP)throw new J(G.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&gl(e.host)&&KA(e.host),r.initialize({options:e,instanceIdentifier:n})}function Mo(t){if(t._terminated)throw new J(G.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||MO(t),t._firestoreClient}function MO(t){var r,s,i;const e=t._freezeSettings(),n=function(a,c,d,h){return new lV(a,c,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,dC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new bO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const c=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(c),_online:c}}(t._componentsProvider))}/**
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
 */class Dn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Dn(wt.fromBase64String(e))}catch(n){throw new J(G.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Dn(wt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Dn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(bu(e,Dn._jsonSchema))return Dn.fromBase64String(e.bytes)}}Dn._jsonSchemaVersion="firestore/bytes/1.0",Dn._jsonSchema={type:Pt("string",Dn._jsonSchemaVersion),bytes:Pt("string")};/**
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
 */class Tl{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new J(G.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ct(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Vo{constructor(e){this._methodName=e}}/**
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
 */class Or{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new J(G.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new J(G.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return we(this._lat,e._lat)||we(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Or._jsonSchemaVersion}}static fromJSON(e){if(bu(e,Or._jsonSchema))return new Or(e.latitude,e.longitude)}}Or._jsonSchemaVersion="firestore/geoPoint/1.0",Or._jsonSchema={type:Pt("string",Or._jsonSchemaVersion),latitude:Pt("number"),longitude:Pt("number")};/**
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
 */class Lr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Lr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(bu(e,Lr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Lr(e.vectorValues);throw new J(G.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Lr._jsonSchemaVersion="firestore/vectorValue/1.0",Lr._jsonSchema={type:Pt("string",Lr._jsonSchemaVersion),vectorValues:Pt("object")};/**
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
 */const VO=/^__.*__$/;class OO{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new xs(e,this.data,this.fieldMask,n,this.fieldTransforms):new xl(e,this.data,n,this.fieldTransforms)}}class hC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new xs(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function fC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw re(40011,{Ac:t})}}class kp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new kp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Pf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(fC(this.Ac)&&VO.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class LO{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Sp(e)}Cc(e,n,r,s=!1){return new kp({Ac:e,methodName:n,Dc:r,path:ct.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Rp(t){const e=t._freezeSettings(),n=Sp(t._databaseId);return new LO(t._databaseId,!!e.ignoreUndefinedProperties,n)}function t0(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);l0("Data must be an object, but it was:",o,r);const a=mC(r,o);let c,d;if(i.merge)c=new In(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=Wy(e,f,n);if(!o.contains(m))throw new J(G.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);yC(h,m)||h.push(m)}c=new In(h),d=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,d=o.fieldTransforms;return new OO(new Ht(a),c,d)}class Ou extends Vo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Ou}}function pC(t,e,n){return new kp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class n0 extends Vo{_toFieldTransform(e){return new Nu(e.path,new tl)}isEqual(e){return e instanceof n0}}class r0 extends Vo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=pC(this,e,!0),r=this.vc.map(i=>Sl(i,n)),s=new Eo(r);return new Nu(e.path,s)}isEqual(e){return e instanceof r0&&us(this.vc,e.vc)}}class s0 extends Vo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=pC(this,e,!0),r=this.vc.map(i=>Sl(i,n)),s=new To(r);return new Nu(e.path,s)}isEqual(e){return e instanceof s0&&us(this.vc,e.vc)}}class i0 extends Vo{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new nl(e.serializer,tP(e.serializer,this.Fc));return new Nu(e.path,n)}isEqual(e){return e instanceof i0&&this.Fc===e.Fc}}function o0(t,e,n,r){const s=t.Cc(1,e,n);l0("Data must be an object, but it was:",s,r);const i=[],o=Ht.empty();ki(r,(c,d)=>{const h=c0(e,c,n);d=yt(d);const f=s.yc(h);if(d instanceof Ou)i.push(h);else{const m=Sl(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new In(i);return new hC(o,a,s.fieldTransforms)}function a0(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[Wy(e,r,n)],c=[s];if(i.length%2!=0)throw new J(G.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(Wy(e,i[m])),c.push(i[m+1]);const d=[],h=Ht.empty();for(let m=a.length-1;m>=0;--m)if(!yC(d,a[m])){const w=a[m];let E=c[m];E=yt(E);const S=o.yc(w);if(E instanceof Ou)d.push(w);else{const A=Sl(E,S);A!=null&&(d.push(w),h.set(w,A))}}const f=new In(d);return new hC(h,f,o.fieldTransforms)}function Sl(t,e){if(gC(t=yt(t)))return l0("Unsupported field value:",e,t),mC(t,e);if(t instanceof Vo)return function(r,s){if(!fC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let c=Sl(a,s.wc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=yt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return tP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Be.fromDate(r);return{timestampValue:rl(s.serializer,i)}}if(r instanceof Be){const i=new Be(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:rl(s.serializer,i)}}if(r instanceof Or)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Dn)return{bytesValue:hP(s.serializer,r._byteString)};if(r instanceof dt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Cx(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Lr)return function(o,a){return{mapValue:{fields:{[vx]:{stringValue:xx},[Ja]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Ex(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${ux(r)}`)}(t,e)}function mC(t,e){const n={};return kb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):ki(t,(r,s)=>{const i=Sl(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function gC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Be||t instanceof Or||t instanceof Dn||t instanceof dt||t instanceof Vo||t instanceof Lr)}function l0(t,e,n){if(!gC(n)||!fb(n)){const r=ux(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Wy(t,e,n){if((e=yt(e))instanceof Tl)return e._internalPath;if(typeof e=="string")return c0(t,e);throw Pf("Field path arguments must be of type string or ",t,!1,void 0,n)}const FO=new RegExp("[~\\*/\\[\\]]");function c0(t,e,n){if(e.search(FO)>=0)throw Pf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Tl(...e.split("."))._internalPath}catch{throw Pf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Pf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new J(G.INVALID_ARGUMENT,a+t+c)}function yC(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class Cf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new dt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new zO(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(vC("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class zO extends Cf{data(){return super.data()}}function vC(t,e){return typeof e=="string"?c0(t,e):e instanceof Tl?e._internalPath:e._delegate._internalPath}/**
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
 */function xC(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new J(G.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class _C{convertValue(e,n="none"){switch(xi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return it(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(fs(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw re(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return ki(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Ja].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>it(o.doubleValue));return new Lr(n)}convertGeoPoint(e){return new Or(it(e.latitude),it(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=gp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(uu(e));default:return null}}convertTimestamp(e){const n=hs(e);return new Be(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Ne.fromString(e);le(IP(r),9688,{name:e});const s=new wo(r.get(1),r.get(3)),i=new ee(r.popFirst(5));return s.isEqual(n)||xt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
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
 */function u0(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class UO extends _C{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new dt(this.firestore,null,n)}}class ro{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class rs extends Cf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new bh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(vC("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(G.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=rs._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}rs._jsonSchemaVersion="firestore/documentSnapshot/1.0",rs._jsonSchema={type:Pt("string",rs._jsonSchemaVersion),bundleSource:Pt("string","DocumentSnapshot"),bundleName:Pt("string"),bundle:Pt("string")};class bh extends rs{data(e={}){return super.data(e)}}class uo{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new ro(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new bh(this._firestore,this._userDataWriter,r.key,r,new ro(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new J(G.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const c=new bh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new ro(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const c=new bh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new ro(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:BO(a.type),doc:c,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(G.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=uo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=cx.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function BO(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return re(61501,{type:t})}}/**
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
 */function GO(t){t=rn(t,dt);const e=rn(t.firestore,vr);return jO(Mo(e),t._key).then(n=>wC(e,t,n))}uo._jsonSchemaVersion="firestore/querySnapshot/1.0",uo._jsonSchema={type:Pt("string",uo._jsonSchemaVersion),bundleSource:Pt("string","QuerySnapshot"),bundleName:Pt("string"),bundle:Pt("string")};class Lu extends _C{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new dt(this.firestore,null,n)}}function WO(t){t=rn(t,dt);const e=rn(t.firestore,vr),n=Mo(e),r=new Lu(e);return RO(n,t._key).then(s=>new rs(e,r,t._key,s,new ro(s!==null&&s.hasLocalMutations,!0),t.converter))}function HO(t){t=rn(t,Vu);const e=rn(t.firestore,vr),n=Mo(e),r=new Lu(e);return xC(t._query),NO(n,t._query).then(s=>new uo(e,r,t,s))}function cr(t,e,n){t=rn(t,dt);const r=rn(t.firestore,vr),s=u0(t.converter,e,n);return jp(r,[t0(Rp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,ut.none())])}function Hn(t,e,n,...r){t=rn(t,dt);const s=rn(t.firestore,vr),i=Rp(s);let o;return o=typeof(e=yt(e))=="string"||e instanceof Tl?a0(i,"updateDoc",t._key,e,n,r):o0(i,"updateDoc",t._key,e),jp(s,[o.toMutation(t._key,ut.exists(!0))])}function _a(t){return jp(rn(t.firestore,vr),[new _l(t._key,ut.none())])}function Dr(t,...e){var c,d,h;t=yt(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||RI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(RI(e[r])){const f=e[r];e[r]=(c=f.next)==null?void 0:c.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof dt)o=rn(t.firestore,vr),a=Ru(t._key.path),i={next:f=>{e[r]&&e[r](wC(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=rn(t,Vu);o=rn(f.firestore,vr),a=f._query;const m=new Lu(o);i={next:w=>{e[r]&&e[r](new uo(o,m,f,w))},error:e[r+1],complete:e[r+2]},xC(t._query)}return function(m,w,E,S){const A=new Xx(S),I=new Hx(w,A,E);return m.asyncQueue.enqueueAndForget(async()=>Bx(await bf(m),I)),()=>{A.Nu(),m.asyncQueue.enqueueAndForget(async()=>Gx(await bf(m),I))}}(Mo(o),a,s,i)}function jp(t,e){return function(r,s){const i=new Xn;return r.asyncQueue.enqueueAndForget(async()=>cO(await CO(r),s,i)),i.promise}(Mo(t),e)}function wC(t,e,n){const r=n.docs.get(e._key),s=new Lu(t);return new rs(t,s,e._key,r,new ro(n.hasPendingWrites,n.fromCache),e.converter)}class qO{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=JO(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function KO(t){return new qO(t)}class QO{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=gu.provider,this._offlineComponentProvider={build:n=>new cC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class YO{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=gu.provider,this._offlineComponentProvider={build:n=>new TO(n,e==null?void 0:e.cacheSizeBytes)}}}function JO(t){return new QO(t==null?void 0:t.forceOwnership)}function XO(){return new YO}/**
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
 */const ZO={maxAttempts:5};/**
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
 */class eL{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Rp(e)}set(e,n,r){this._verifyNotCommitted();const s=Js(e,this._firestore),i=u0(s.converter,n,r),o=t0(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ut.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Js(e,this._firestore);let o;return o=typeof(n=yt(n))=="string"||n instanceof Tl?a0(this._dataReader,"WriteBatch.update",i._key,n,r,s):o0(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,ut.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Js(e,this._firestore);return this._mutations=this._mutations.concat(new _l(n._key,ut.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new J(G.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Js(t,e){if((t=yt(t)).firestore!==e)throw new J(G.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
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
 */class tL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=Rp(e)}get(e){const n=Js(e,this._firestore),r=new UO(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return re(24041);const i=s[0];if(i.isFoundDocument())return new Cf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new Cf(this._firestore,r,n._key,null,n.converter);throw re(18433,{doc:i})})}set(e,n,r){const s=Js(e,this._firestore),i=u0(s.converter,n,r),o=t0(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Js(e,this._firestore);let o;return o=typeof(n=yt(n))=="string"||n instanceof Tl?a0(this._dataReader,"Transaction.update",i._key,n,r,s):o0(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Js(e,this._firestore);return this._transaction.delete(n._key),this}}/**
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
 */class nL extends tL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Js(e,this._firestore),r=new Lu(this._firestore);return super.get(e).then(s=>new rs(this._firestore,r,n._key,s._document,new ro(!1,!1),n.converter))}}function rL(t,e,n){t=rn(t,vr);const r={...ZO,...n};return function(i){if(i.maxAttempts<1)throw new J(G.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const c=new Xn;return i.asyncQueue.enqueueAndForget(async()=>{const d=await kO(i);new AO(i.asyncQueue,d,a,o,c).ju()}),c.promise}(Mo(t),s=>e(new nL(t,s)),r)}/**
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
 */function sL(){return new Ou("deleteField")}function iL(){return new n0("serverTimestamp")}function Dd(...t){return new r0("arrayUnion",t)}function Hm(...t){return new s0("arrayRemove",t)}function jI(t){return new i0("increment",t)}/**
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
 */function Hy(t){return Mo(t=rn(t,vr)),new eL(t,e=>jp(t,e))}(function(e,n=!0){(function(s){vl=s})(yl),Ga(new xo("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new vr(new IM(r.getProvider("auth-internal")),new SM(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new J(G.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new wo(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),fi(h1,f1,e),fi(h1,f1,"esm2020")})();var oL="firebase",aL="12.6.0";/**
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
 */fi(oL,aL,"app");function IC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const lL=IC,EC=new Su("auth","Firebase",IC());/**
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
 */const kf=new ix("@firebase/auth");function cL(t,...e){kf.logLevel<=Pe.WARN&&kf.warn(`Auth (${yl}): ${t}`,...e)}function Ph(t,...e){kf.logLevel<=Pe.ERROR&&kf.error(`Auth (${yl}): ${t}`,...e)}/**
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
 */function nr(t,...e){throw h0(t,...e)}function gr(t,...e){return h0(t,...e)}function d0(t,e,n){const r={...lL(),[e]:n};return new Su("auth","Firebase",r).create(e,{appName:t.name})}function ss(t){return d0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function uL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&nr(t,"argument-error"),d0(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function h0(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return EC.create(t,...e)}function ye(t,e,...n){if(!t)throw h0(e,...n)}function Zr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ph(e),new Error(e)}function ps(t,e){t||Zr(e)}/**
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
 */function qy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function dL(){return NI()==="http:"||NI()==="https:"}function NI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */class Fu{constructor(e,n){this.shortDelay=e,this.longDelay=n,ps(n>e,"Short delay should be less than long delay!"),this.isMobile=XD()||t$()}get(){return hL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function f0(t,e){ps(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class TC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const mL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],gL=new Fu(3e4,6e4);function _s(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Ur(t,e,n,r,s={}){return SC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Au({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...i};return ZD()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&gl(t.emulatorConfig.host)&&(d.credentials="include"),TC.fetch()(await AC(t,t.config.apiHost,n,a),d)})}async function SC(t,e,n){t._canInitEmulator=!1;const r={...pL,...e};try{const s=new vL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw $d(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,d]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw $d(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw $d(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw $d(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw d0(t,h,d);nr(t,h)}}catch(s){if(s instanceof ys)throw s;nr(t,"network-request-failed",{message:String(s)})}}async function zu(t,e,n,r,s={}){const i=await Ur(t,e,n,r,s);return"mfaPendingCredential"in i&&nr(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function AC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?f0(t.config,s):`${t.config.apiScheme}://${s}`;return mL.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function yL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class vL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(gr(this.auth,"network-request-failed")),gL.get())})}}function $d(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=gr(t,e,r);return s.customData._tokenResponse=n,s}function DI(t){return t!==void 0&&t.enterprise!==void 0}class xL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return yL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function _L(t,e){return Ur(t,"GET","/v2/recaptchaConfig",_s(t,e))}/**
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
 */async function wL(t,e){return Ur(t,"POST","/v1/accounts:delete",e)}async function Rf(t,e){return Ur(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Dc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function IL(t,e=!1){const n=yt(t),r=await n.getIdToken(e),s=p0(r);ye(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Dc(qm(s.auth_time)),issuedAtTime:Dc(qm(s.iat)),expirationTime:Dc(qm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function qm(t){return Number(t)*1e3}function p0(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Ph("JWT malformed, contained fewer than 3 sections"),null;try{const s=GA(n);return s?JSON.parse(s):(Ph("Failed to decode base64 JWT payload"),null)}catch(s){return Ph("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function $I(t){const e=p0(t);return ye(e,"internal-error"),ye(typeof e.exp<"u","internal-error"),ye(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ll(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ys&&EL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function EL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class Ky{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Dc(this.lastLoginAt),this.creationTime=Dc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function jf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await ll(t,Rf(e,{idToken:n}));ye(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?bC(s.providerUserInfo):[],o=AL(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Ky(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function SL(t){const e=yt(t);await jf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function AL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function bC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function bL(t,e){const n=await SC(t,{},async()=>{const r=Au({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await AC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&gl(t.emulatorConfig.host)&&(c.credentials="include"),TC.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function PL(t,e){return Ur(t,"POST","/v2/accounts:revokeToken",_s(t,e))}/**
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
 */class Pa{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ye(e.idToken,"internal-error"),ye(typeof e.idToken<"u","internal-error"),ye(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):$I(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ye(e.length!==0,"internal-error");const n=$I(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ye(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await bL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Pa;return r&&(ye(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ye(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ye(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Pa,this.toJSON())}_performRefresh(){return Zr("not implemented")}}/**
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
 */function $s(t,e){ye(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class hr{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new TL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Ky(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ll(this,this.stsTokenManager.getToken(this.auth,e));return ye(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return IL(this,e)}reload(){return SL(this)}_assign(e){this!==e&&(ye(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new hr({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ye(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await jf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Nn(this.auth.app))return Promise.reject(ss(this.auth));const e=await this.getIdToken();return await ll(this,wL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:w,providerData:E,stsTokenManager:S}=n;ye(f&&S,e,"internal-error");const A=Pa.fromJSON(this.name,S);ye(typeof f=="string",e,"internal-error"),$s(r,e.name),$s(s,e.name),ye(typeof m=="boolean",e,"internal-error"),ye(typeof w=="boolean",e,"internal-error"),$s(i,e.name),$s(o,e.name),$s(a,e.name),$s(c,e.name),$s(d,e.name),$s(h,e.name);const I=new hr({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:A,createdAt:d,lastLoginAt:h});return E&&Array.isArray(E)&&(I.providerData=E.map(v=>({...v}))),c&&(I._redirectEventId=c),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new Pa;s.updateFromServerResponse(n);const i=new hr({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await jf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];ye(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?bC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new Pa;a.updateFromIdToken(r);const c=new hr({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Ky(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,d),c}}/**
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
 */const MI=new Map;function es(t){ps(t instanceof Function,"Expected a class definition");let e=MI.get(t);return e?(ps(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,MI.set(t,e),e)}/**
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
 */class PC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}PC.type="NONE";const VI=PC;/**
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
 */function Ch(t,e,n){return`firebase:${t}:${e}:${n}`}class Ca{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Ch(this.userKey,s.apiKey,i),this.fullPersistenceKey=Ch("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Rf(this.auth,{idToken:e}).catch(()=>{});return n?hr._fromGetAccountInfoResponse(this.auth,n,e):null}return hr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Ca(es(VI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||es(VI);const o=Ch(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await Rf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await hr._fromGetAccountInfoResponse(e,m,h)}else f=hr._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const c=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Ca(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Ca(i,e,r))}}/**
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
 */function OI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(jC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(CC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(DC(e))return"Blackberry";if($C(e))return"Webos";if(kC(e))return"Safari";if((e.includes("chrome/")||RC(e))&&!e.includes("edge/"))return"Chrome";if(NC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function CC(t=Dt()){return/firefox\//i.test(t)}function kC(t=Dt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function RC(t=Dt()){return/crios\//i.test(t)}function jC(t=Dt()){return/iemobile/i.test(t)}function NC(t=Dt()){return/android/i.test(t)}function DC(t=Dt()){return/blackberry/i.test(t)}function $C(t=Dt()){return/webos/i.test(t)}function m0(t=Dt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function CL(t=Dt()){var e;return m0(t)&&!!((e=window.navigator)!=null&&e.standalone)}function kL(){return n$()&&document.documentMode===10}function MC(t=Dt()){return m0(t)||NC(t)||$C(t)||DC(t)||/windows phone/i.test(t)||jC(t)}/**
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
 */function VC(t,e=[]){let n;switch(t){case"Browser":n=OI(Dt());break;case"Worker":n=`${OI(Dt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${yl}/${r}`}/**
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
 */class RL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function jL(t,e={}){return Ur(t,"GET","/v2/passwordPolicy",_s(t,e))}/**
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
 */const NL=6;class DL{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??NL,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class $L{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new LI(this),this.idTokenSubscription=new LI(this),this.beforeStateQueue=new RL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=EC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=es(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Ca.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Rf(this,{idToken:e}),r=await hr._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Nn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ye(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await jf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=fL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Nn(this.app))return Promise.reject(ss(this));const n=e?yt(e):null;return n&&ye(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ye(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Nn(this.app)?Promise.reject(ss(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Nn(this.app)?Promise.reject(ss(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(es(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await jL(this),n=new DL(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Su("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await PL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&es(e)||this._popupRedirectResolver;ye(n,this,"argument-error"),this.redirectPersistenceManager=await Ca.create(this,[es(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ye(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ye(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=VC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Nn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&cL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ws(t){return yt(t)}class LI{constructor(e){this.auth=e,this.observer=null,this.addObserver=l$(n=>this.observer=n)}get next(){return ye(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let Np={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function ML(t){Np=t}function OC(t){return Np.loadJS(t)}function VL(){return Np.recaptchaEnterpriseScript}function OL(){return Np.gapiScript}function LL(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class FL{constructor(){this.enterprise=new zL}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class zL{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const UL="recaptcha-enterprise",LC="NO_RECAPTCHA";class BL{constructor(e){this.type=UL,this.auth=ws(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{_L(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new xL(c);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;DI(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(LC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new FL().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&DI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=VL();c.length!==0&&(c+=a),OC(c).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function FI(t,e,n,r=!1,s=!1){const i=new BL(t);let o;if(s)o=LC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Nf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await FI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await FI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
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
 */function GL(t,e){const n=ax(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(us(i,e??{}))return s;nr(s,"already-initialized")}return n.initialize({options:e})}function WL(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(es);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function HL(t,e,n){const r=ws(t);ye(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=FC(e),{host:o,port:a}=qL(e),c=a===null?"":`:${a}`,d={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){ye(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ye(us(d,r.config.emulator)&&us(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,gl(o)?(KA(`${i}//${o}${c}`),JD("Auth",!0)):KL()}function FC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function qL(t){const e=FC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:zI(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:zI(o)}}}function zI(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function KL(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class g0{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Zr("not implemented")}_getIdTokenResponse(e){return Zr("not implemented")}_linkToIdToken(e,n){return Zr("not implemented")}_getReauthenticationResolver(e){return Zr("not implemented")}}async function QL(t,e){return Ur(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function YL(t,e){return zu(t,"POST","/v1/accounts:signInWithPassword",_s(t,e))}async function JL(t,e){return Ur(t,"POST","/v1/accounts:sendOobCode",_s(t,e))}async function XL(t,e){return JL(t,e)}/**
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
 */async function ZL(t,e){return zu(t,"POST","/v1/accounts:signInWithEmailLink",_s(t,e))}async function e6(t,e){return zu(t,"POST","/v1/accounts:signInWithEmailLink",_s(t,e))}/**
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
 */class yu extends g0{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new yu(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new yu(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Nf(e,n,"signInWithPassword",YL);case"emailLink":return ZL(e,{email:this._email,oobCode:this._password});default:nr(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Nf(e,r,"signUpPassword",QL);case"emailLink":return e6(e,{idToken:n,email:this._email,oobCode:this._password});default:nr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function ka(t,e){return zu(t,"POST","/v1/accounts:signInWithIdp",_s(t,e))}/**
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
 */const t6="http://localhost";class Co extends g0{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Co(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):nr("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Co(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ka(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,ka(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ka(e,n)}buildRequest(){const e={requestUri:t6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Au(n)}return e}}/**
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
 */function n6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function r6(t){const e=lc(cc(t)).link,n=e?lc(cc(e)).deep_link_id:null,r=lc(cc(t)).deep_link_id;return(r?lc(cc(r)).link:null)||r||n||e||t}class y0{constructor(e){const n=lc(cc(e)),r=n.apiKey??null,s=n.oobCode??null,i=n6(n.mode??null);ye(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=r6(e);try{return new y0(n)}catch{return null}}}/**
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
 */class Al{constructor(){this.providerId=Al.PROVIDER_ID}static credential(e,n){return yu._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=y0.parseLink(n);return ye(r,"argument-error"),yu._fromEmailAndCode(e,r.code,r.tenantId)}}Al.PROVIDER_ID="password";Al.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Al.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class v0{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Uu extends v0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Bs extends Uu{constructor(){super("facebook.com")}static credential(e){return Co._fromParams({providerId:Bs.PROVIDER_ID,signInMethod:Bs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Bs.credentialFromTaggedObject(e)}static credentialFromError(e){return Bs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Bs.credential(e.oauthAccessToken)}catch{return null}}}Bs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Bs.PROVIDER_ID="facebook.com";/**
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
 */class Kr extends Uu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Co._fromParams({providerId:Kr.PROVIDER_ID,signInMethod:Kr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Kr.credentialFromTaggedObject(e)}static credentialFromError(e){return Kr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Kr.credential(n,r)}catch{return null}}}Kr.GOOGLE_SIGN_IN_METHOD="google.com";Kr.PROVIDER_ID="google.com";/**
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
 */class Gs extends Uu{constructor(){super("github.com")}static credential(e){return Co._fromParams({providerId:Gs.PROVIDER_ID,signInMethod:Gs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gs.credentialFromTaggedObject(e)}static credentialFromError(e){return Gs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gs.credential(e.oauthAccessToken)}catch{return null}}}Gs.GITHUB_SIGN_IN_METHOD="github.com";Gs.PROVIDER_ID="github.com";/**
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
 */class Ws extends Uu{constructor(){super("twitter.com")}static credential(e,n){return Co._fromParams({providerId:Ws.PROVIDER_ID,signInMethod:Ws.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Ws.credentialFromTaggedObject(e)}static credentialFromError(e){return Ws.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Ws.credential(n,r)}catch{return null}}}Ws.TWITTER_SIGN_IN_METHOD="twitter.com";Ws.PROVIDER_ID="twitter.com";/**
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
 */async function s6(t,e){return zu(t,"POST","/v1/accounts:signUp",_s(t,e))}/**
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
 */class ko{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await hr._fromIdTokenResponse(e,r,s),o=UI(r);return new ko({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=UI(r);return new ko({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function UI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class Df extends ys{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Df.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Df(e,n,r,s)}}function zC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Df._fromErrorAndOperation(t,i,e,r):i})}async function i6(t,e,n=!1){const r=await ll(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return ko._forOperation(t,"link",r)}/**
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
 */async function o6(t,e,n=!1){const{auth:r}=t;if(Nn(r.app))return Promise.reject(ss(r));const s="reauthenticate";try{const i=await ll(t,zC(r,s,e,t),n);ye(i.idToken,r,"internal-error");const o=p0(i.idToken);ye(o,r,"internal-error");const{sub:a}=o;return ye(t.uid===a,r,"user-mismatch"),ko._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&nr(r,"user-mismatch"),i}}/**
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
 */async function UC(t,e,n=!1){if(Nn(t.app))return Promise.reject(ss(t));const r="signIn",s=await zC(t,r,e),i=await ko._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function a6(t,e){return UC(ws(t),e)}/**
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
 */async function BC(t){const e=ws(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function l6(t,e,n){const r=ws(t);await Nf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",XL)}async function c6(t,e,n){if(Nn(t.app))return Promise.reject(ss(t));const r=ws(t),o=await Nf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",s6).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&BC(t),c}),a=await ko._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function u6(t,e,n){return Nn(t.app)?Promise.reject(ss(t)):a6(yt(t),Al.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&BC(t),r})}/**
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
 */async function d6(t,e){return Ur(t,"POST","/v1/accounts:update",e)}/**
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
 */async function h6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=yt(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await ll(r,d6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:c})=>c==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function f6(t,e,n,r){return yt(t).onIdTokenChanged(e,n,r)}function p6(t,e,n){return yt(t).beforeAuthStateChanged(e,n)}function m6(t,e,n,r){return yt(t).onAuthStateChanged(e,n,r)}function g6(t){return yt(t).signOut()}const $f="__sak";/**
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
 */class GC{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem($f,"1"),this.storage.removeItem($f),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const y6=1e3,v6=10;class WC extends GC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=MC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);kL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,v6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},y6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}WC.type="LOCAL";const x6=WC;/**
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
 */class HC extends GC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}HC.type="SESSION";const qC=HC;/**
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
 */class Dp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Dp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),c=await _6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Dp.receivers=[];/**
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
 */function x0(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class w6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const d=x0("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Fr(){return window}function I6(t){Fr().location.href=t}/**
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
 */function KC(){return typeof Fr().WorkerGlobalScope<"u"&&typeof Fr().importScripts=="function"}async function E6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function T6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function S6(){return KC()?self:null}/**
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
 */const QC="firebaseLocalStorageDb",A6=1,Mf="firebaseLocalStorage",YC="fbase_key";class Bu{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function $p(t,e){return t.transaction([Mf],e?"readwrite":"readonly").objectStore(Mf)}function b6(){const t=indexedDB.deleteDatabase(QC);return new Bu(t).toPromise()}function Qy(){const t=indexedDB.open(QC,A6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Mf,{keyPath:YC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Mf)?e(r):(r.close(),await b6(),e(await Qy()))})})}async function BI(t,e,n){const r=$p(t,!0).put({[YC]:e,value:n});return new Bu(r).toPromise()}async function P6(t,e){const n=$p(t,!1).get(e),r=await new Bu(n).toPromise();return r===void 0?null:r.value}function GI(t,e){const n=$p(t,!0).delete(e);return new Bu(n).toPromise()}const C6=800,k6=3;class JC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Qy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>k6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return KC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Dp._getInstance(S6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await E6(),!this.activeServiceWorker)return;this.sender=new w6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||T6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Qy();return await BI(e,$f,"1"),await GI(e,$f),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>BI(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>P6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>GI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=$p(s,!1).getAll();return new Bu(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),C6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}JC.type="LOCAL";const R6=JC;new Fu(3e4,6e4);/**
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
 */function XC(t,e){return e?es(e):(ye(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class _0 extends g0{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ka(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ka(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ka(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function j6(t){return UC(t.auth,new _0(t),t.bypassAuthState)}function N6(t){const{auth:e,user:n}=t;return ye(n,e,"internal-error"),o6(n,new _0(t),t.bypassAuthState)}async function D6(t){const{auth:e,user:n}=t;return ye(n,e,"internal-error"),i6(n,new _0(t),t.bypassAuthState)}/**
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
 */class ZC{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return j6;case"linkViaPopup":case"linkViaRedirect":return D6;case"reauthViaPopup":case"reauthViaRedirect":return N6;default:nr(this.auth,"internal-error")}}resolve(e){ps(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ps(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const $6=new Fu(2e3,1e4);async function M6(t,e,n){if(Nn(t.app))return Promise.reject(gr(t,"operation-not-supported-in-this-environment"));const r=ws(t);uL(t,e,v0);const s=XC(r,n);return new so(r,"signInViaPopup",e,s).executeNotNull()}class so extends ZC{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,so.currentPopupAction&&so.currentPopupAction.cancel(),so.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ye(e,this.auth,"internal-error"),e}async onExecution(){ps(this.filter.length===1,"Popup operations only handle one event");const e=x0();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(gr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(gr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,so.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(gr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,$6.get())};e()}}so.currentPopupAction=null;/**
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
 */const V6="pendingRedirect",kh=new Map;class O6 extends ZC{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=kh.get(this.auth._key());if(!e){try{const r=await L6(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}kh.set(this.auth._key(),e)}return this.bypassAuthState||kh.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function L6(t,e){const n=U6(e),r=z6(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function F6(t,e){kh.set(t._key(),e)}function z6(t){return es(t._redirectPersistence)}function U6(t){return Ch(V6,t.config.apiKey,t.name)}async function B6(t,e,n=!1){if(Nn(t.app))return Promise.reject(ss(t));const r=ws(t),s=XC(r,e),o=await new O6(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const G6=10*60*1e3;class W6{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!H6(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!ek(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(gr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=G6&&this.cachedEventUids.clear(),this.cachedEventUids.has(WI(e))}saveEventToCache(e){this.cachedEventUids.add(WI(e)),this.lastProcessedEventTime=Date.now()}}function WI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function ek({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function H6(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return ek(t);default:return!1}}/**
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
 */async function q6(t,e={}){return Ur(t,"GET","/v1/projects",e)}/**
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
 */const K6=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Q6=/^https?/;async function Y6(t){if(t.config.emulator)return;const{authorizedDomains:e}=await q6(t);for(const n of e)try{if(J6(n))return}catch{}nr(t,"unauthorized-domain")}function J6(t){const e=qy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!Q6.test(n))return!1;if(K6.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const X6=new Fu(3e4,6e4);function HI(){const t=Fr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Z6(t){return new Promise((e,n)=>{var s,i,o;function r(){HI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{HI(),n(gr(t,"network-request-failed"))},timeout:X6.get()})}if((i=(s=Fr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Fr().gapi)!=null&&o.load)r();else{const a=LL("iframefcb");return Fr()[a]=()=>{gapi.load?r():n(gr(t,"network-request-failed"))},OC(`${OL()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Rh=null,e})}let Rh=null;function e5(t){return Rh=Rh||Z6(t),Rh}/**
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
 */const t5=new Fu(5e3,15e3),n5="__/auth/iframe",r5="emulator/auth/iframe",s5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},i5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function o5(t){const e=t.config;ye(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?f0(e,r5):`https://${t.config.authDomain}/${n5}`,r={apiKey:e.apiKey,appName:t.name,v:yl},s=i5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Au(r).slice(1)}`}async function a5(t){const e=await e5(t),n=Fr().gapi;return ye(n,t,"internal-error"),e.open({where:document.body,url:o5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:s5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=gr(t,"network-request-failed"),a=Fr().setTimeout(()=>{i(o)},t5.get());function c(){Fr().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const l5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},c5=500,u5=600,d5="_blank",h5="http://localhost";class qI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function f5(t,e,n,r=c5,s=u5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...l5,width:r.toString(),height:s.toString(),top:i,left:o},d=Dt().toLowerCase();n&&(a=RC(d)?d5:n),CC(d)&&(e=e||h5,c.scrollbars="yes");const h=Object.entries(c).reduce((m,[w,E])=>`${m}${w}=${E},`,"");if(CL(d)&&a!=="_self")return p5(e||"",a),new qI(null);const f=window.open(e||"",a,h);ye(f,t,"popup-blocked");try{f.focus()}catch{}return new qI(f)}function p5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const m5="__/auth/handler",g5="emulator/auth/handler",y5=encodeURIComponent("fac");async function KI(t,e,n,r,s,i){ye(t.config.authDomain,t,"auth-domain-config-required"),ye(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:yl,eventId:s};if(e instanceof v0){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",a$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Uu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const c=await t._getAppCheckToken(),d=c?`#${y5}=${encodeURIComponent(c)}`:"";return`${v5(t)}?${Au(a).slice(1)}${d}`}function v5({config:t}){return t.emulator?f0(t,g5):`https://${t.authDomain}/${m5}`}/**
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
 */const Km="webStorageSupport";class x5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=qC,this._completeRedirectFn=B6,this._overrideRedirectResult=F6}async _openPopup(e,n,r,s){var o;ps((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await KI(e,n,r,qy(),s);return f5(e,i,x0())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await KI(e,n,r,qy(),s);return I6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(ps(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await a5(e),r=new W6(e);return n.register("authEvent",s=>(ye(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Km,{type:Km},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Km];i!==void 0&&n(!!i),nr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Y6(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return MC()||kC()||m0()}}const _5=x5;var QI="@firebase/auth",YI="1.11.1";/**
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
 */class w5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ye(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function I5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function E5(t){Ga(new xo("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;ye(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:VC(t)},d=new $L(r,s,i,c);return WL(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ga(new xo("auth-internal",e=>{const n=ws(e.getProvider("auth").getImmediate());return(r=>new w5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),fi(QI,YI,I5(t)),fi(QI,YI,"esm2020")}/**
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
 */const T5=5*60,S5=qA("authIdTokenMaxAge")||T5;let JI=null;const A5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>S5)return;const s=n==null?void 0:n.token;JI!==s&&(JI=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function b5(t=cM()){const e=ax(t,"auth");if(e.isInitialized())return e.getImmediate();const n=GL(t,{popupRedirectResolver:_5,persistence:[R6,x6,qC]}),r=qA("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=A5(i.toString());p6(n,o,()=>o(n.currentUser)),f6(n,a=>o(a))}}const s=qD("auth");return s&&HL(n,`http://${s}`),n}function P5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}ML({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=gr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",P5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});E5("Browser");const C5={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},tk=tb(C5),Se=$O(tk,{ignoreUndefinedProperties:!0,localCache:KO({tabManager:XO()})}),Xo=b5(tk),ji=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),bl=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),w0=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},I0=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=w0(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},nk=(t,e)=>t>e?"W":t<e?"L":"D",E0=t=>t==="W"?3:t==="D"?1:0,Pl=t=>{const e=[];return ji(t).forEach(n=>{bl(n.matches).forEach(r=>{const{team1:s,team2:i}=I0(n,r),o=(a,c)=>{const d=c?r.score1:r.score2,h=c?r.score2:r.score1,f=c?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:c?r.team1Id:r.team2Id,opponentTeamId:c?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:nk(d,h),teammates:f.filter(m=>m!==a),opponents:c?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},T0=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const c=i,d=nk(o,a);c.matchesPlayed++,c.goalsFor+=o,c.goalsAgainst+=a,c.goalDifference=c.goalsFor-c.goalsAgainst,c.points+=E0(d),d==="W"?c.wins++:d==="L"?c.losses++:c.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Md=t=>Math.round(t*100)/100,k5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),rk=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,k5(s)));const r=new Map;return Pl(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=E0(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const c=n.get(o.assistPlayerId);c&&c.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Md(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Md(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Md(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Md(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},S0=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return Pl([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=E0(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},R5=t=>{const[e]=S0(t);return e&&e.mvpScore>0?e.playerId:void 0},sk=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},XI={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},ZI=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,ik=(t,e)=>bl(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),j5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=ik(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=ZI(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[c,d]=n.filter(([h,f])=>!o.has(ZI(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:c,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},N5=(t,e,n,r=s=>s)=>n==="round-robin"?j5(t,e):D5(t,e,r),eE=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},D5=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=ik(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=eE(r,s.team1Id),h=eE(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},c=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:c,reason:o}},jh=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),$5=(t,e)=>Math.floor(jh(t,e)/6e4)+1,Qm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},M5=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),V5=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),O5=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Ls=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,Et={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},L5=[{name:"Зелені",hex:Et.green},{name:"Сині",hex:Et.blue},{name:"Червоні",hex:Et.red},{name:"Жовті",hex:Et.yellow}],F5={"#4caf50":Et.green,"#22c55e":Et.green,"#10b981":Et.green,"#2196f3":Et.blue,"#3b82f6":Et.blue,"#06b6d4":Et.blue,"#f44336":Et.red,"#ef4444":Et.red,"#f59e0b":Et.yellow,"#ffeb3b":Et.yellow},z5=[[/зелен/i,Et.green],[/син|блак/i,Et.blue],[/червон/i,Et.red],[/жовт/i,Et.yellow]],U5=(t,e)=>{const n=z5.find(([r])=>r.test(t));return n?n[1]:F5[e==null?void 0:e.toLowerCase()]??e},hn=1e3,tE=10,B5=40,G5=24,ok=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),W5=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},nE=t=>t.reduce((e,n)=>e+n,0)/t.length,ak=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:hn,matches:0,provisional:!0,lastChange:0,peak:hn}),e[a]),s=()=>{const a=Object.values(e);return a.length?nE(a.map(c=>c.rating)):hn};let i=0;const o={};return ji(t).forEach(a=>{const c=new Map,d=i;bl(a.matches).forEach(h=>{const{team1:f,team2:m}=I0(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(k=>{c.has(k)||c.set(k,r(k).rating)});const w=s(),E=k=>k.length?nE(k.map(R=>r(R).rating)):w,S=E(f),A=E(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,_=W5(h.score1-h.score2)*(I-ok(S,A)),j=(k,R)=>{const x=r(k),y=x.matches<tE?B5:G5;x.rating+=y*R,x.matches++,x.provisional=x.matches<tE};f.forEach(k=>j(k,_)),m.forEach(k=>j(k,-_))}),c.size!==0&&(i=hn-s(),c.forEach((h,f)=>{const m=r(f),w=m.rating+i;m.lastChange=w-(h+d),o[f]=Math.max(o[f]??hn,w),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:w})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??hn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(c=>c.rating=Math.round(c.rating))),{ratings:e,history:n}},rE=()=>({matches:0,wins:0,draws:0,losses:0}),sE=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,dr=t=>t.matches===0?0:t.wins/t.matches,lk=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:rE(),against:rE()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return Pl(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},ck=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},A0=(t,e)=>dr(e)-dr(t)||sE(e)-sE(t)||e.matches-t.matches,uk=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>A0(s.together,i.together))},H5=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>A0(s.against,i.against))},dk=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>A0(r.record,s.record))},b0={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів у лізі",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів у лізі",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів у лізі",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів у лізі",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів у лізі",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів у лізі",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів у лізі",description:"Зіграно 100 матчів",repeatable:!1}},q5=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],K5=t=>{const e=[],n=ji(t),r=new Map,s=c=>(r.has(c)||r.set(c,{goals:0,assists:0,matches:0}),r.get(c)),i=new Map,o=new Map,a=new Map;return Pl(n).forEach(c=>{a.has(c.gameDay.id)||a.set(c.gameDay.id,[]),a.get(c.gameDay.id).push(c)}),n.forEach(c=>{const d={gameDayId:c.id,date:c.date},h=new Map,f=E=>{h.has(E)||h.set(E,{...s(E)})},m=new Map;bl(c.matches).forEach(E=>{const S=new Map;E.goals.forEach(A=>{f(A.playerId),s(A.playerId).goals++,S.set(A.playerId,(S.get(A.playerId)||0)+1),A.assistPlayerId&&(f(A.assistPlayerId),s(A.assistPlayerId).assists++,m.set(A.assistPlayerId,(m.get(A.assistPlayerId)||0)+1))}),S.forEach((A,I)=>{A>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:E.id}):A===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:E.id})})});const w=a.get(c.id)||[];if(w.forEach(E=>{f(E.playerId),s(E.playerId).matches++;const S=E.result==="W"?(i.get(E.playerId)||0)+1:0;i.set(E.playerId,S),S>0&&S%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:E.playerId,matchId:E.match.id})}),m.forEach((E,S)=>{E>=3&&e.push({...d,achievementId:"playmaker",playerId:S})}),c.matches.length>0){const E=new Set(w.map(A=>A.playerId));new Set([...o.keys(),...E]).forEach(A=>{const I=E.has(A)?(o.get(A)||0)+1:0;o.set(A,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:A})})}c.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:c.mvpPlayerId}),h.forEach((E,S)=>{const A=s(S);q5.forEach(I=>{E[I.kind]<I.at&&A[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:S})})})}),e},Q5=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:b0[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},hk=M.createContext(void 0),iE="futsal-league:season",Y5=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Vf=()=>typeof navigator<"u"&&navigator.onLine===!1,oE=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},et=async(t,e)=>{if(Vf()){e().catch(n=>oE(t,n));return}try{await e()}catch(n){throw oE(t,n),n}},J5=async(t,e)=>{const n=qe(Se,"gameDays",t);if(Vf()){const r=await WO(n),s={id:r.id,...r.data()};return Hn(n,e(s))}return rL(Se,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},X5=({children:t})=>{const[e,n]=M.useState([]),[r,s]=M.useState([]),[i,o]=M.useState([]),[a,c]=M.useState([]),[d,h]=M.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=M.useState(()=>{try{return localStorage.getItem(iE)??""}catch{return""}}),w=L=>{m(L);try{localStorage.setItem(iE,L)}catch{}},[E,S]=M.useState(!1),[A,I]=M.useState(()=>!Vf());M.useEffect(()=>{const L=()=>I(!Vf());return window.addEventListener("online",L),window.addEventListener("offline",L),()=>{window.removeEventListener("online",L),window.removeEventListener("offline",L)}},[]),M.useEffect(()=>{const L=ze=>h(_e=>_e[ze]?_e:{..._e,[ze]:!0}),Z=ze=>_e=>{console.error(`Firebase ${ze} error:`,_e),S(!1),L(ze)},Me=Dr(Ys(Se,"teams"),{includeMetadataChanges:!0},ze=>{const _e=ze.empty?Y5:ze.docs.map(Ve=>({id:Ve.id,...Ve.data()}));n(_e.map(Ve=>({...Ve,color:U5(Ve.name,Ve.color)}))),S(!ze.metadata.fromCache),L("teams")},Z("teams")),Fe=Dr(Ys(Se,"players"),ze=>{s(ze.docs.map(_e=>({id:_e.id,..._e.data()}))),L("players")},Z("players")),Ge=Dr(Ys(Se,"gameDays"),ze=>{o(ze.docs.map(_e=>({id:_e.id,..._e.data()}))),L("gameDays")},Z("gameDays")),Ct=Dr(Ys(Se,"seasons"),ze=>{c(ze.docs.map(_e=>({id:_e.id,..._e.data()})).sort((_e,Ve)=>_e.startDate<Ve.startDate?1:-1)),L("seasons")},Z("seasons"));return()=>{Me(),Fe(),Ge(),Ct()}},[]);const v=!(d.teams&&d.players&&d.gameDays&&d.seasons);M.useEffect(()=>{d.seasons&&f&&!a.some(L=>L.id===f)&&m("")},[d.seasons,a,f]);const _=L=>et("додавання команди",()=>cr(qe(Se,"teams",Ls()),{name:L.name,color:L.color})),j=async(L,Z)=>{const{id:Me,...Fe}={...e.find(Ge=>Ge.id===L),...Z};await et("оновлення команди",()=>cr(qe(Se,"teams",L),Fe,{merge:!0}))},k=L=>et("видалення команди",()=>_a(qe(Se,"teams",L))),R=L=>et("додавання гравця",()=>cr(qe(Se,"players",Ls()),{name:L.name})),x=(L,Z)=>et("оновлення гравця",()=>{const{id:Me,...Fe}=Z;return cr(qe(Se,"players",L),Fe,{merge:!0})}),y=L=>et("видалення гравця",()=>_a(qe(Se,"players",L))),T=async L=>{const Z=Ls();return await et("створення ігрового дня",()=>cr(qe(Se,"gameDays",Z),L)),{...L,id:Z}},b=(L,Z)=>{const{id:Me,...Fe}=Z;return!Fe.playerTeamAssignments&&!Fe.matches?et("оновлення ігрового дня",()=>Hn(qe(Se,"gameDays",L),Fe)):et("оновлення ігрового дня",()=>J5(L,Ge=>{const{id:Ct,...ze}=Z;return ze.playerTeamAssignments&&(ze.playerTeamAssignments=ze.playerTeamAssignments.map(_e=>{const Ve=Ge.playerTeamAssignments.find(Br=>Br.playerId===_e.playerId);return Ve&&Ve.teamId===_e.teamId?Ve:_e})),ze}))},N=L=>et("видалення ігрового дня",()=>_a(qe(Se,"gameDays",L))),D=L=>i.find(Z=>Z.id===L),C=L=>et("зміна активного дня",()=>{const Z=Hy(Se);return i.forEach(Me=>Z.update(qe(Se,"gameDays",Me.id),{isActive:Me.id===L})),Z.commit()}),B=()=>i.find(L=>L.isActive),te=(L,Z)=>et("додавання матчу",()=>Hn(qe(Se,"gameDays",L),{matches:Dd({...Z,id:Ls(),gameDayId:L})})),ne=(L,Z,Me,Fe)=>{const Ge=qe(Se,"gameDays",L),Ct=Hy(Se);return Ct.update(Ge,{[Z]:Hm(Me)}),Ct.update(Ge,{[Z]:Dd(Fe)}),Ct.commit()},Ie=(L,Z,Me)=>{var Ge;const Fe=(Ge=i.find(Ct=>Ct.id===L))==null?void 0:Ge.matches.find(Ct=>Ct.id===Z);return Fe?et("оновлення матчу",()=>ne(L,"matches",Fe,{...Fe,...Me})):Promise.resolve()},H=(L,Z)=>{var Fe;const Me=(Fe=i.find(Ge=>Ge.id===L))==null?void 0:Fe.matches.find(Ge=>Ge.id===Z);return Me?et("видалення матчу",()=>Hn(qe(Se,"gameDays",L),{matches:Hm(Me)})):Promise.resolve()},Y=L=>qe(Se,"gameDays",L),de={start:(L,Z)=>et("початок матчу",()=>Hn(Y(L),{liveMatch:Z})),addGoal:(L,Z,Me)=>et("гол",()=>Hn(Y(L),{"liveMatch.goals":Dd(Z),[`liveMatch.score${Me}`]:jI(1)})),removeGoal:(L,Z,Me)=>et("скасування голу",()=>Hn(Y(L),{"liveMatch.goals":Hm(Z),[`liveMatch.score${Me}`]:jI(-1)})),pause:(L,Z)=>et("пауза",()=>Hn(Y(L),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":Z})),resume:(L,Z)=>et("продовження",()=>Hn(Y(L),{"liveMatch.runningSince":Z})),finish:(L,Z)=>et("завершення матчу",()=>Hn(Y(L),{matches:Dd(V5(Z,Ls(),L)),liveMatch:null})),cancel:L=>et("скасування матчу",()=>Hn(Y(L),{liveMatch:null}))},ge=(L,Z,Me,Fe)=>{var ze;const Ge=(ze=i.find(_e=>_e.id===L))==null?void 0:ze.playerTeamAssignments.find(_e=>_e.playerId===Z);if(!Ge)return Promise.resolve();const Ct={...Ge,teamId:Fe,transfers:[...Ge.transfers||[],{fromTeamId:Me,toTeamId:Fe,timestamp:Date.now()}]};return et("трансфер",()=>ne(L,"playerTeamAssignments",Ge,Ct))},ve=L=>et("створення сезону",()=>cr(qe(Se,"seasons",Ls()),L)),De=(L,Z)=>et("оновлення сезону",()=>cr(qe(Se,"seasons",L),Z)),$e=L=>et("видалення сезону",()=>_a(qe(Se,"seasons",L))),K=M.useMemo(()=>rk(r,i),[r,i]),z=M.useMemo(()=>lk(i),[i]),he=M.useMemo(()=>ak(i),[i]),Re=M.useMemo(()=>K5(i),[i]),pe={isLoading:v,isFirebaseConnected:E&&A,teams:e,addTeam:_,updateTeam:j,deleteTeam:k,players:r,addPlayer:R,updatePlayer:x,deletePlayer:y,gameDays:i,addGameDay:T,updateGameDay:b,deleteGameDay:N,getGameDay:D,setActiveGameDay:C,getActiveGameDay:B,addMatch:te,updateMatch:Ie,deleteMatch:H,transferPlayer:ge,live:de,seasons:a,addSeason:ve,updateSeason:De,deleteSeason:$e,selectedSeasonId:f,setSelectedSeasonId:w,getTeamDayStats:L=>{const Z=D(L);return Z?T0(Z,e):[]},getPlayerStats:()=>K,achievementEvents:Re,elo:he,chemistry:z};return l.jsx(hk.Provider,{value:pe,children:t})},Bt=()=>{const t=M.useContext(hk);if(!t)throw new Error("useApp must be used within AppProvider");return t},fk=M.createContext(void 0),Z5=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},aE=async(t,e)=>{var i;const n=qe(Se,"users",t.uid);if((await GO(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await cr(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},e3=({children:t})=>{const[e,n]=M.useState(null),[r,s]=M.useState(null),[i,o]=M.useState(!1),[a,c]=M.useState(null),[d,h]=M.useState(null),[f,m]=M.useState(!0);M.useEffect(()=>{let k,R;const x=m6(Xo,async y=>{if(k==null||k(),R==null||R(),m(!0),!y){n(null),s(null),o(!1),m(!1);return}n({uid:y.uid,email:y.email});try{await aE(y)}catch(D){console.error("Error creating user profile:",D)}let T=!1,b=!1;const N=()=>T&&b&&m(!1);k=Dr(qe(Se,"admins",y.uid),D=>{o(D.exists()),T=!0,N()},D=>{console.error("Error checking admin status:",D),o(!1),T=!0,N()}),R=Dr(qe(Se,"users",y.uid),D=>{s(D.exists()?{uid:D.id,...D.data()}:null),b=!0,N()},D=>{console.error("Error loading profile:",D),b=!0,N()})});return()=>{x(),k==null||k(),R==null||R()}},[]);const w=async k=>{c(null),h(null);try{return await k(),!0}catch(R){const x=Z5(R);return x&&c(x),!1}},j={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(k,R)=>w(()=>u6(Xo,k,R)),signUp:(k,R,x)=>w(async()=>{const y=await c6(Xo,k,R);await h6(y.user,{displayName:x}),await aE(y.user,x)}),signInWithGoogle:()=>w(()=>M6(Xo,new Kr)),resetPassword:async k=>{const R=await w(()=>l6(Xo,k));return R&&h("Лист для відновлення пароля надіслано на пошту"),R},updateDisplayName:async k=>{e&&await cr(qe(Se,"users",e.uid),{displayName:k.trim().slice(0,60)},{merge:!0})},signOut:async()=>{c(null);try{await g6(Xo)}catch(k){console.error("Sign out error:",k)}},error:a,info:d,clearError:()=>{c(null),h(null)}};return l.jsx(fk.Provider,{value:j,children:t})},_r=()=>{const t=M.useContext(fk);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},t3=Bn`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Bn`
  from { opacity: 0; }
  to { opacity: 1; }
`;Bn`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Bn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const P0=64,n3=LD`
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
`,Zo="#fffce1",r3={colors:{primary:Zo,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:Zo,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:Zo,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:Zo},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${Zo}, ${Zo})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},s3="modulepreload",i3=function(t){return"/futsal-league/"+t},lE={},o3=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=i3(c),c in lE)return;lE[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":s3,d||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,w)=>{f.addEventListener("load",m),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function a3(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,c,d;const h=async(m=!0)=>{await c,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await o3(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const w=()=>{m=!0,a==null||a.addEventListener("controlling",E=>{E.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",E=>{typeof E.isUpdate>"u"?typeof E.isExternal<"u"&&E.isExternal?w():!m&&(r==null||r()):E.isUpdate||r==null||r()}),a.addEventListener("waiting",w)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return c=f(),h}function l3(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,c]=M.useState(!1),[d,h]=M.useState(!1),[f]=M.useState(()=>a3({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){c(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,c],offlineReady:[d,h],updateServiceWorker:f}}const c3=30*60*1e3,u3=Bn`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,d3=$.div`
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
  animation: ${u3} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${P0+12}px + env(safe-area-inset-bottom, 0px));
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
`,h3=$.button`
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
`,f3=$.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,p3=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=l3({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),c3),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?l.jsxs(d3,{role:"status","aria-live":"polite",children:[l.jsxs("div",{className:"text",children:["Доступна нова версія",l.jsx("small",{children:"Оновлення займе секунду"})]}),l.jsx(f3,{onClick:()=>e(!1),children:"Пізніше"}),l.jsx(h3,{onClick:()=>n(!0),children:"Оновити"})]}):null},m3=()=>{const[t,e]=M.useState(null);return M.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},An=({size:t=22,strokeWidth:e=1.5,children:n})=>l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),g3=t=>l.jsxs(An,{...t,children:[l.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),l.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),y3=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),l.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),v3=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),x3=t=>l.jsxs(An,{...t,children:[l.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),l.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),_3=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"5",cy:"12",r:"1"}),l.jsx("circle",{cx:"12",cy:"12",r:"1"}),l.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),w3=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),I3=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"9",cy:"12",r:"5"}),l.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),E3=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),cE=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"12",cy:"8",r:"4"}),l.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),T3=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),S3=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),uE=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Ym=t=>l.jsx(An,{...t,children:l.jsx("path",{d:"M9 5l7 7-7 7"})}),A3=t=>l.jsxs(An,{...t,children:[l.jsx("circle",{cx:"12",cy:"10",r:"6"}),l.jsx("path",{d:"M7 20h10M9 16.5l-1 3.5M15 16.5l1 3.5M10 8a2.5 2.5 0 0 1 2-2"})]}),Is="(max-width: 767px)",pk="(min-width: 768px)",b3=$.header`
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
`,P3=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${Is} {
    padding: 12px 20px;
    gap: 12px;
  }
`,C3=$(ln)`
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

  @media ${Is} {
    font-size: 17px;
  }
`,k3=$.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${Is} {
    display: none;
  }
`,R3=$(ln)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,j3=$.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${Is} {
    margin-left: auto;
  }
`,N3=$.span`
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
`,D3=$.button`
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

  @media ${Is} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,$3=$.span`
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
`,M3=$(ln)`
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

  @media ${Is} {
    span:last-child {
      display: none;
    }
  }
`,V3=$.button`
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

  @media ${Is} {
    display: none;
  }
`,O3=$.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${Is} {
    display: none;
  }
`,L3=$.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${P0}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${pk} {
    display: none;
  }
`,mk=_n`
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
`,Vd=$(ln)`
  ${mk}
`,F3=$.button`
  ${mk}
`,dE=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${pk} {
    align-items: center;
    padding: 20px;
  }
`,hE=$.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${Is} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,fE=$.div`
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
`,pE=$.button`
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
`,tc=$(ln)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Jm=$.button`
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
`,z3=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,mE=$.button`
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
`,U3=$.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Xm=$.label`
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
`,gE=$.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,B3=$.button`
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
`,yE=$.button`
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
`,G3=$.button`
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
`,W3=$.div`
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
`,H3=()=>l.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[l.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),l.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),l.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),l.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),q3=()=>{const[t,e]=M.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return M.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},K3=()=>{var K;const t=Do(),e=q3(),n=m3(),[r,s]=M.useState(!1),[i,o]=M.useState(!1),[a,c]=M.useState("login"),[d,h]=M.useState(""),[f,m]=M.useState(""),[w,E]=M.useState(""),[S,A]=M.useState(!1),{user:I,profile:v,isAuthenticated:_,isAdmin:j,signIn:k,signUp:R,signInWithGoogle:x,resetPassword:y,signOut:T,error:b,info:N,clearError:D}=_r();M.useEffect(()=>s(!1),[t.pathname]);const C=z=>z==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(z),B=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},{path:"/predictions",label:"Прогнози"},...j?[{path:"/admin",label:"Адмін"}]:[]],te=["/teams","/duos","/predictions","/admin"].some(z=>t.pathname.startsWith(z)),ne=z=>{c(z),m(""),D()},Ie=()=>{s(!1),o(!0),c("login"),h(""),m(""),E(""),D()},H=()=>{o(!1),m(""),D()},Y=async z=>{z.preventDefault(),A(!0);let he=!1;a==="login"?he=await k(d,f):a==="register"?he=await R(d,f,w.trim()):await y(d),A(!1),he&&H()},de=async()=>{A(!0);const z=await x();A(!1),z&&H()},ge=async()=>{s(!1),await T()},ve=(v==null?void 0:v.displayName)||((K=I==null?void 0:I.email)==null?void 0:K.split("@")[0])||"Гравець",De=v!=null&&v.playerId?`/players/${v.playerId}`:void 0,$e=!!d&&!S&&(a==="reset"||f.length>=6)&&(a!=="register"||w.trim().length>0);return l.jsxs(l.Fragment,{children:[l.jsx(b3,{children:l.jsxs(P3,{children:[l.jsxs(C3,{to:"/","aria-label":"Futsal League — на головну",children:[l.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),l.jsx(k3,{"aria-label":"Основна навігація",children:B.map(z=>l.jsx(R3,{to:z.path,$active:C(z.path),"aria-current":C(z.path)?"page":void 0,children:z.label},z.path))}),l.jsxs(j3,{children:[!e&&l.jsx(N3,{role:"status",children:"Офлайн"}),_&&I?l.jsxs(l.Fragment,{children:[!j&&!(v!=null&&v.playerId)&&l.jsx(O3,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),l.jsxs(M3,{to:De??"#",onClick:z=>!De&&z.preventDefault(),title:I.email??"",children:[l.jsx($3,{children:ve[0]}),l.jsx("span",{children:ve})]}),l.jsx(V3,{onClick:ge,children:"Вийти"})]}):l.jsx(D3,{onClick:Ie,children:"Увійти"})]})]})}),l.jsxs(L3,{"aria-label":"Основна навігація",children:[l.jsxs(Vd,{to:"/",$active:C("/"),"aria-current":C("/")?"page":void 0,children:[l.jsx(g3,{}),"Ігрові дні"]}),l.jsxs(Vd,{to:"/players",$active:C("/players"),"aria-current":C("/players")?"page":void 0,children:[l.jsx(y3,{}),"Гравці"]}),l.jsxs(Vd,{to:"/stats",$active:C("/stats"),"aria-current":C("/stats")?"page":void 0,children:[l.jsx(v3,{}),"Статистика"]}),l.jsxs(Vd,{to:"/records",$active:C("/records"),"aria-current":C("/records")?"page":void 0,children:[l.jsx(x3,{}),"Рекорди"]}),l.jsxs(F3,{$active:te||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[l.jsx(_3,{}),"Ще"]})]}),r&&l.jsx(dE,{onClick:()=>s(!1),children:l.jsxs(hE,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Ще",children:[l.jsxs(fE,{children:[l.jsx("h2",{children:"Ще"}),l.jsx(pE,{onClick:()=>s(!1),"aria-label":"Закрити",children:l.jsx(uE,{})})]}),l.jsxs(tc,{to:"/teams",children:[l.jsx(w3,{})," Команди"]}),l.jsxs(tc,{to:"/duos",children:[l.jsx(I3,{})," Дуети"]}),l.jsxs(tc,{to:"/predictions",children:[l.jsx(A3,{})," Прогнози"]}),j&&l.jsxs(tc,{to:"/admin",children:[l.jsx(E3,{})," Адміністрування"]}),De&&l.jsxs(tc,{to:De,children:[l.jsx(cE,{})," Мій профіль"]}),n&&l.jsxs(Jm,{onClick:()=>{s(!1),n()},children:[l.jsx(T3,{})," Встановити застосунок"]}),_?l.jsxs(Jm,{onClick:ge,children:[l.jsx(S3,{})," Вийти (",ve,")"]}):l.jsxs(Jm,{onClick:Ie,children:[l.jsx(cE,{})," Увійти або зареєструватися"]})]})}),i&&l.jsx(dE,{$center:!0,onClick:H,children:l.jsxs(hE,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[l.jsxs(fE,{children:[l.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),l.jsx(pE,{type:"button",onClick:H,"aria-label":"Закрити",children:l.jsx(uE,{})})]}),a!=="reset"&&l.jsxs(z3,{children:[l.jsx(mE,{type:"button",$active:a==="login",onClick:()=>ne("login"),children:"Вхід"}),l.jsx(mE,{type:"button",$active:a==="register",onClick:()=>ne("register"),children:"Реєстрація"})]}),l.jsxs(U3,{onSubmit:Y,children:[b&&l.jsx(gE,{$kind:"error",children:b}),N&&l.jsx(gE,{$kind:"info",children:N}),a==="register"&&l.jsxs(Xm,{children:["Імʼя",l.jsx("input",{type:"text",value:w,onChange:z=>E(z.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),l.jsxs(Xm,{children:["Email",l.jsx("input",{type:"email",value:d,onChange:z=>h(z.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&l.jsxs(Xm,{children:["Пароль",l.jsx("input",{type:"password",value:f,onChange:z=>m(z.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&l.jsx(G3,{type:"button",onClick:()=>ne("reset"),children:"Забули пароль?"}),l.jsx(B3,{type:"submit",disabled:!$e,children:S?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?l.jsx(yE,{type:"button",onClick:()=>ne("login"),children:"Назад до входу"}):l.jsxs(l.Fragment,{children:[l.jsx(W3,{children:"або"}),l.jsxs(yE,{type:"button",onClick:de,disabled:S,children:[l.jsx(H3,{}),"Продовжити з Google"]})]})]})]})})]})},on=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${t3} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 16px ${({theme:t})=>t.spacing.xl};
  }
`,xe=$.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`,Q3={primary:_n`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:_n`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:_n`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:_n`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},ae=$.button`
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

  ${({$variant:t="primary"})=>Q3[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,gk=_n`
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
`,is=$.input`
  ${gk}
`,dn=$.select`
  ${gk}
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
`,St=$.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,jt=$.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Es=$.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Le=$.h2`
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
`,yk=$.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,Ni=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -16px;
    padding: 0 16px;
  }
`,Cl=$.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,me=$.th`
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
`,fe=$.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,Di=$.tr`
  &:last-child td {
    border-bottom: none;
  }
`;$.div`
  display: flex;
  gap: ${({$gap:t,theme:e})=>t||e.spacing.md};
  justify-content: ${({$justify:t})=>t||"flex-start"};
  align-items: ${({$align:t})=>t||"stretch"};
  flex-wrap: ${({$wrap:t})=>t||"nowrap"};
  flex-direction: ${({$direction:t})=>t||"row"};
`;const vu=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,vk=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?_n`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?_n`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:_n`
            background: ${n.colors.secondary};
            color: ${n.colors.text.primary};
          `}
`;$.span`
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
`;const Kt=$.div`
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
`,pn=$.div`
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
`,$i=$.div`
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
`;$.div`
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
`;$.button`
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
`;$.hr`
  border: none;
  height: 1px;
  background: ${({theme:t})=>t.colors.border};
  margin: ${({theme:t})=>t.spacing.lg} 0;
`;const C0=3,k0=2,Qr=3,R0=t=>t.matches.length<Qr&&!t.finishedAt,j0=(t,e=new Date().toISOString().slice(0,10))=>t.date>=e&&R0(t)&&t.playerTeamAssignments.length>0,xk=(t,e=new Date().toISOString().slice(0,10))=>t.matches.length>0&&(!!t.finishedAt||t.date<e),Y3=(t,e)=>{const n=T0(t,e).filter(s=>s.matchesPlayed>0);if(n.length===0)return[];const[r]=n;return n.filter(s=>s.points===r.points&&s.goalDifference===r.goalDifference&&s.goalsFor===r.goalsFor).map(s=>s.teamId)},J3=t=>{const e=new Map;t.matches.forEach(r=>r.goals.forEach(s=>s.playerId&&e.set(s.playerId,(e.get(s.playerId)??0)+1)));const n=Math.max(0,...e.values());return n>0?[...e.entries()].filter(([,r])=>r===n).map(([r])=>r):[]},_k=(t,e,n)=>{const r=Y3(e,n).includes(t.winnerTeamId),s=J3(e),i=t.topScorerId&&s.length>0?s.includes(t.topScorerId):null;return{winnerHit:r,scorerHit:i,points:(r?C0:0)+(i?k0:0)}},wk=(t,e,n)=>{const r=new Map;return[...t].filter(s=>{var i;return xk(s)&&((i=e[s.id])==null?void 0:i.length)}).sort((s,i)=>s.date<i.date?-1:1).forEach(s=>{e[s.id].forEach(i=>{const o=r.get(i.playerId)??{playerId:i.playerId,predictions:0,winnerHits:0,scorerHits:0,points:0,streak:0,bestStreak:0},a=_k(i,s,n);o.predictions++,o.points+=a.points,a.scorerHit&&o.scorerHits++,a.winnerHit?(o.winnerHits++,o.streak++,o.bestStreak=Math.max(o.bestStreak,o.streak)):o.streak=0,r.set(i.playerId,o)})}),[...r.values()].sort((s,i)=>i.points-s.points||i.winnerHits-s.winnerHits||s.predictions-i.predictions)},Ro="#fffce1",xr="#8a8a7c",Gu="#42433d",vE=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},X3=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),Xs=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),Of=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},N0=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},Yy=t=>N0(t,"матч","матчі","матчів"),Z3=t=>N0(t,"гравець","гравці","гравців"),eF=t=>N0(t,"ігровий день","ігрові дні","ігрових днів"),Ik=$.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,xE=({team:t,muted:e,reverse:n,size:r=17})=>l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?xr:(t==null?void 0:t.color)??Ro,minWidth:0},children:[n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),l.jsx(Ik,{$color:(t==null?void 0:t.color)??xr,$size:r<20?10:12}),!n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),Ek=({a:t,b:e,size:n})=>l.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[l.jsx("span",{style:{color:t<e?xr:Ro},children:t}),l.jsx("span",{style:{color:Gu,padding:"0 6px"},children:":"}),l.jsx("span",{style:{color:e<t?xr:Ro},children:e})]}),tF=$(ln)`
  text-decoration: none;
  color: ${Ro};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  border-radius: ${({theme:t})=>t.borderRadius.xl};
  border: 1px solid #2a2b27;
  background: linear-gradient(
    110deg,
    ${({$c1:t})=>vE(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>vE(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,_E=$.span`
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
`,wE=$.span`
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
`,nF=$.span`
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
    color: ${xr};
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
`,rF=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var c,d;const o=(e==null?void 0:e.color)??xr,a=(n==null?void 0:n.color)??xr;return l.jsxs(tF,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[l.jsxs(_E,{children:[l.jsx(wE,{$color:o,"aria-hidden":"true",children:((c=e==null?void 0:e.name)==null?void 0:c[0])??"?"}),l.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),l.jsxs(nF,{children:[l.jsx("span",{className:"tag",children:s}),l.jsx("span",{className:"score",children:l.jsx(Ek,{a:t.score1,b:t.score2,size:0})}),l.jsx("span",{className:"when",children:i??X3(t.timestamp)})]}),l.jsxs(_E,{children:[l.jsx(wE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),l.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},sF=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${Gu};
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
    color: ${xr};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,iF=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>l.jsxs(sF,{$clickable:!!s,onClick:s,children:[l.jsxs("div",{className:"line",children:[l.jsx(xE,{team:e,muted:t.score1<t.score2,reverse:!0}),l.jsx("span",{className:"score",children:l.jsx(aF,{a:t.score1,b:t.score2})}),l.jsx(xE,{team:n,muted:t.score2<t.score1})]}),r&&l.jsx("span",{className:"when",children:r}),i]}),oF=$.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,aF=({a:t,b:e})=>l.jsx(oF,{children:l.jsx(Ek,{a:t,b:e,size:0})}),lF=$.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${Gu};
`,cF=$(ln)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: #191919;
  color: ${Ro};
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
    color: ${xr};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${xr};
    padding: 6px 12px;
    border: 1px dashed ${Gu};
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
`,uF=$.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${Gu};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${xr};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,Lf=({value:t,label:e})=>l.jsxs(uF,{children:[l.jsx("b",{children:t}),l.jsx("span",{children:e})]}),dF=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(T0(t,e).map((a,c)=>[a.teamId,a.matchesPlayed>0?c:100+c])),s=e.filter(a=>n.includes(a.id)).sort((a,c)=>(r.get(a.id)??999)-(r.get(c.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return l.jsxs(cF,{to:`/game-day/${t.id}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("div",{className:"title",children:Xs(t.date)}),l.jsx("div",{className:"sub",children:Of(t.date)})]}),o?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},children:"🔴 Наживо"}):j0(t)?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},title:"Прогноз можна зробити до кінця 3-го матчу",children:"Прогноз відкрито"}):i?l.jsx("span",{className:"tag",children:"Тест"}):l.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,c)=>l.jsx(Ik,{$color:a.color,title:`${c+1}. ${a.name}`},a.id))})]}),l.jsxs("div",{className:"counters",children:[l.jsx(Lf,{value:t.matches.length,label:Yy(t.matches.length)}),l.jsx(Lf,{value:t.playerTeamAssignments.length,label:Z3(t.playerTeamAssignments.length)})]})]})},hF=$.table`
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
`,fF=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,Tk=({stats:t})=>l.jsxs(hF,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"rank",children:"#"}),l.jsx("th",{className:"team",children:"Команда"}),l.jsx("th",{title:"Ігри",children:"І"}),l.jsx("th",{title:"Перемоги",children:"В"}),l.jsx("th",{title:"Нічиї",children:"Н"}),l.jsx("th",{title:"Поразки",children:"П"}),l.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),l.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),l.jsx("th",{title:"Очки",children:"О"})]})}),l.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return l.jsxs("tr",{className:r?"leader":void 0,children:[l.jsx("td",{className:"rank",children:r?"👑":n+1}),l.jsxs("td",{className:"team",children:[l.jsx(fF,{$color:e.teamColor}),e.teamName]}),l.jsx("td",{children:e.matchesPlayed}),l.jsx("td",{className:"win",children:e.wins}),l.jsx("td",{children:e.draws}),l.jsx("td",{className:"loss",children:e.losses}),l.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),l.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),l.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),IE=12,pF=$.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,mF=$.span`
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
`,gF=$.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,yF=$.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,vF=$(ln)`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 16px 20px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px dashed ${({theme:t})=>t.colors.text.secondary};
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;

  span {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  strong {
    font-size: 17px;
  }
  small {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }

  &:hover {
    border-style: solid;
  }
`,xF=$(ln)`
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
`,_F=$.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,wF=$.div`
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
`,IF=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,EF=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=Bt(),{isAdmin:r}=_r(),s=bi(),[i,o]=M.useState(IE),a=E=>e.find(S=>S.id===E),c=M.useMemo(()=>ji(t).reverse(),[t]),d=t.reduce((E,S)=>E+S.matches.length,0),h=c.find(E=>E.liveMatch),f=[...c].reverse().find(E=>j0(E)),m=c.find(E=>E.matches.length>0),w=m?n(m.id).filter(E=>E.matchesPlayed>0):[];return l.jsxs(on,{children:[l.jsxs(pF,{children:[l.jsx(mF,{"aria-hidden":"true",children:"FUTSAL"}),l.jsx(gF,{as:"h1",children:"Ігрові дні"}),f&&l.jsxs(vF,{to:`/game-day/${f.id}`,children:[l.jsxs("span",{children:[l.jsxs("strong",{children:["Прогноз на ",Xs(f.date)]}),l.jsxs("small",{children:["Хто виграє день і хто заб'є найбільше · відкрито до кінця 3-го матчу (зіграно ",f.matches.length," з 3)"]})]}),l.jsx(Ym,{})]}),m&&w.length>0&&l.jsxs(xF,{to:`/game-day/${m.id}`,"aria-label":`Відкрити ігровий день ${Xs(m.date)}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("span",{className:"kicker",children:"Останній ігровий день"}),l.jsx("span",{className:"title",children:Xs(m.date)}),l.jsxs("span",{className:"sub",children:[Of(m.date)," · ",m.matches.length," ",Yy(m.matches.length)]})]}),l.jsx("span",{className:"chevron","aria-hidden":"true",children:l.jsx(Ym,{})})]}),l.jsx(Tk,{stats:w}),l.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",l.jsx(Ym,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&l.jsx(rF,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),l.jsxs(_F,{children:[l.jsxs(wF,{children:[l.jsx(yk,{children:"Усі ігрові дні"}),r&&c.length>0&&l.jsx(ae,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),c.length>0&&l.jsxs(yF,{children:[l.jsx(Lf,{value:c.length,label:eF(c.length)}),l.jsx(Lf,{value:d,label:Yy(d)})]}),c.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Перший ігровий день"}),l.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&l.jsx(ae,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):l.jsxs(l.Fragment,{children:[l.jsx(IF,{children:c.slice(0,i).map(E=>l.jsx(dF,{day:E,teams:e},E.id))}),i<c.length&&l.jsxs(ae,{$variant:"secondary",onClick:()=>o(i+IE),style:{alignSelf:"center"},children:["Показати ще (",c.length-i,")"]})]})]})]})},TF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},SF=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:c=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(T=>[T,n(T)])),m=(T,b)=>{var D;if(!r||o===0)return 0;const N=(D=ck(r,T,b))==null?void 0:D.together;return N&&N.matches>=a?dr(N)-c:0},w=T=>{const b=T.map(C=>C.length?C.reduce((B,te)=>B+f.get(te),0)/C.length:0),N=Math.max(...b)-Math.min(...b);if(!r||o===0)return N;const D=T.map(C=>{let B=0;for(let te=0;te<C.length;te++)for(let ne=te+1;ne<C.length;ne++)B+=m(C[te],C[ne]);return B});return N+o*(Math.max(...D)-Math.min(...D))},E=TF(i),S=T=>{const b=e.map(()=>[]);return T.forEach((N,D)=>{const C=Math.floor(D/h),B=D%h;b[C%2===0?B:h-1-B].push(N)}),b},A=T=>{let b=w(T),N=!0;for(;N;){N=!1;for(let D=0;D<h;D++)for(let C=D+1;C<h;C++)for(let B=0;B<T[D].length;B++)for(let te=0;te<T[C].length;te++){[T[D][B],T[C][te]]=[T[C][te],T[D][B]];const ne=w(T);ne<b-1e-9?(b=ne,N=!0):[T[D][B],T[C][te]]=[T[C][te],T[D][B]]}}return b},I=[...t].sort((T,b)=>f.get(b)-f.get(T)),v=[];for(let T=0;T<d;T++){const b=T===0?I:[...t].sort((D,C)=>f.get(C)+(E()-.5)*120-(f.get(D)+(E()-.5)*120)),N=S(b);v.push({teams:N,cost:A(N)})}const _=Math.min(...v.map(T=>T.cost)),j=v.filter(T=>T.cost<=_+8),k=j[Math.floor(E()*j.length)],R={},x={};k.teams.forEach((T,b)=>{x[e[b]]=T.length?Math.round(T.reduce((N,D)=>N+f.get(D),0)/T.length):0,T.forEach(N=>R[N]=e[b])});const y=Object.values(x);return{assignment:R,strength:x,spread:Math.max(...y)-Math.min(...y)}},Sk=3,Ak=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=I0(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<Sk).map(([s,i])=>({teamId:s,players:i}))}},bk=t=>t.incompleteMatches===0&&t.thinTeams.length===0,AF=t=>ji(t).map(e=>({day:e,report:Ak(e)})).filter(({report:e})=>e.matches>0&&!bk(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),bF=(t,e)=>ji(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),PF=Bn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,CF=$.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${PF} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,kF=$.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,RF=$.div`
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
`,jF=$.span`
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
`,EE=$.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,Zm=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,NF=$.div`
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
`,DF=$.div`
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
`,$F=$.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,MF=$.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,TE=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,SE=$.button`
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
`,VF=$.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,OF=$(xe)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,AE=()=>{const{id:t}=sp(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:c,getPlayerStats:d}=Bt(),{isAdmin:h,isLoading:f}=_r(),m=bi(),w=!!t,E=t?o(t):void 0;M.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[S,A]=M.useState(""),[I,v]=M.useState(new Date().toISOString().split("T")[0]),[_,j]=M.useState([]);M.useEffect(()=>{w&&E&&(A(E.name),v(E.date),j(E.playerTeamAssignments.map(Q=>({playerId:Q.playerId,teamId:Q.teamId}))))},[w,E]);const k=Q=>{var pe;return((pe=a.ratings[Q])==null?void 0:pe.rating)??hn},R=!E||E.matches.length===0,[x,y]=M.useState(new Set),[T,b]=M.useState([]),[N,D]=M.useState(1);M.useEffect(()=>{E&&y(new Set(E.playerTeamAssignments.map(Q=>Q.playerId)))},[E]),M.useEffect(()=>{T.length===0&&n.length>0&&b(n.map(Q=>Q.id))},[n,T.length]);const C=(Q,pe)=>{const L=new Set(Q);return L.has(pe)?L.delete(pe):L.add(pe),L},B=Q=>{if(x.size<T.length){alert("Гравців менше, ніж команд");return}const{assignment:pe}=SF(Array.from(x),T,k,c,{seed:Q,baselineWinRate:sk(d())});D(Q),j(Object.entries(pe).map(([L,Z])=>({playerId:L,teamId:Z})))},te=[...e].sort((Q,pe)=>k(pe.id)-k(Q.id)),ne=new Set(_.map(Q=>Q.playerId)),Ie=()=>{if(n.length===0)return;const Q=e.find(pe=>!ne.has(pe.id));if(!Q){alert("Всі гравці вже додані");return}j([..._,{playerId:Q.id,teamId:n[0].id}])},H=Q=>{j(_.filter((pe,L)=>L!==Q))},Y=(Q,pe)=>{if(_.some((Me,Fe)=>Fe!==Q&&Me.playerId===pe)){alert("Цей гравець вже доданий до іншої команди");return}const Z=[..._];Z[Q].playerId=pe,j(Z)},de=(Q,pe)=>{const L=[..._];L[Q].teamId=pe,j(L)},ge=async Q=>{if(Q.preventDefault(),!S.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(w&&t)await i(t,{name:S.trim(),date:I,playerTeamAssignments:_.map(pe=>({playerId:pe.playerId,teamId:pe.teamId}))}),m(`/game-day/${t}`);else{const pe=await s({name:S.trim(),date:I,playerTeamAssignments:_.map(L=>({playerId:L.playerId,teamId:L.teamId})),matches:[],isActive:!1});m(`/game-day/${pe.id}`)}},ve=bF(r,t),De=()=>{if(!ve||_.length>0&&!window.confirm(`Замінити поточний склад складом з «${ve.name}»?`))return;const Q=new Set(e.map(L=>L.id)),pe=ve.playerTeamAssignments.filter(L=>Q.has(L.playerId)).map(L=>{var Z;return{playerId:L.playerId,teamId:(Z=L.transfers)!=null&&Z.length?L.transfers[0].fromTeamId:L.teamId}});j(pe),y(new Set(pe.map(L=>L.playerId)))},$e=n.map(Q=>({team:Q,size:_.filter(pe=>pe.teamId===Q.id).length})),K=$e.filter(Q=>Q.size>0),z=_.length===0?[]:[...$e.filter(Q=>Q.size===0&&K.length>=2).map(Q=>`«${Q.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...$e.filter(Q=>Q.size>0&&Q.size<Sk).map(Q=>`У «${Q.team.name}» лише ${Q.size} ${Q.size===1?"гравець":"гравці"}`)],he=n.map(Q=>({team:Q,players:_.map((pe,L)=>({...pe,index:L})).filter(pe=>pe.teamId===Q.id)})),Re=e.length-ne.size,Ye=e.length>0?_.length/e.length*100:0;return l.jsxs(on,{children:[l.jsx($i,{children:l.jsx(Es,{style:{margin:0},children:w?"Склад і назва":"Новий ігровий день"})}),l.jsx(OF,{children:l.jsxs("form",{onSubmit:ge,children:[l.jsxs(jt,{children:[l.jsx(St,{children:"Назва"}),l.jsx(is,{type:"text",value:S,onChange:Q=>A(Q.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"Дата"}),l.jsx(is,{type:"date",value:I,onChange:Q=>v(Q.target.value)})]}),l.jsx(jt,{children:l.jsxs(vu,{children:[l.jsxs("div",{style:{flex:1},children:[l.jsx(St,{style:{margin:0},children:"👥 Гравці та команди"}),l.jsxs(Zm,{children:["Додано: ",_.length," з ",e.length," гравців"]}),l.jsx(NF,{$percentage:Ye})]}),l.jsxs(pn,{children:[ve&&l.jsx(ae,{type:"button",$variant:"secondary",onClick:De,title:`Скопіювати склад з «${ve.name}»`,children:"↺ Як минулого разу"}),l.jsx(ae,{type:"button",$variant:"secondary",onClick:Ie,disabled:Re===0,children:"+ Додати гравця"})]})]})}),R&&e.length>0&&n.length>=2&&l.jsxs($F,{children:[l.jsx(MF,{children:"⚖️ Автоподіл за рейтингом"}),l.jsx(Zm,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),l.jsx(TE,{children:te.map(Q=>l.jsxs(SE,{type:"button",$active:x.has(Q.id),onClick:()=>y(C(x,Q.id)),children:[x.has(Q.id)?"✓ ":"",Q.name,l.jsx("small",{children:k(Q.id)})]},Q.id))}),l.jsx(Zm,{style:{margin:0},children:"Команди:"}),l.jsx(TE,{children:n.map(Q=>l.jsx(SE,{type:"button",$color:Q.color,$active:T.includes(Q.id),onClick:()=>{const pe=T.includes(Q.id)?T.filter(L=>L!==Q.id):n.filter(L=>L.id===Q.id||T.includes(L.id)).map(L=>L.id);pe.length>=2&&b(pe)},children:Q.name},Q.id))}),l.jsxs(pn,{children:[l.jsxs(ae,{type:"button",onClick:()=>B(N),disabled:x.size<2,children:["⚖️ Розподілити (",x.size,")"]}),l.jsx(ae,{type:"button",$variant:"secondary",onClick:()=>B(N+1),disabled:x.size<2||_.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&l.jsx(EE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),he.map(({team:Q,players:pe})=>l.jsxs(kF,{children:[l.jsxs(RF,{$color:Q.color,children:[Q.name,l.jsx(jF,{children:pe.length}),pe.length>0&&l.jsxs(VF,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(pe.reduce((L,Z)=>L+k(Z.playerId),0)/pe.length)]})]}),pe.length===0?l.jsx(EE,{children:"Немає гравців у цій команді"}):pe.map(L=>l.jsxs(CF,{children:[l.jsx(dn,{value:L.playerId,onChange:Z=>Y(L.index,Z.target.value),style:{flex:2},children:e.map(Z=>{const Me=ne.has(Z.id)&&Z.id!==L.playerId;return l.jsxs("option",{value:Z.id,disabled:Me,children:[Z.name,Me?" (вже додано)":""]},Z.id)})}),l.jsx(dn,{value:L.teamId,onChange:Z=>de(L.index,Z.target.value),style:{flex:1},children:n.map(Z=>l.jsx("option",{value:Z.id,children:Z.name},Z.id))}),l.jsx(ae,{type:"button",$variant:"danger",$size:"sm",onClick:()=>H(L.index),children:"✕"})]},L.index))]},Q.id)),z.length>0&&l.jsxs(DF,{role:"status",children:[l.jsx("strong",{children:"⚠️ Неповний склад"}),l.jsx("ul",{children:z.map(Q=>l.jsx("li",{children:Q},Q))}),l.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),l.jsxs(pn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[l.jsx(ae,{type:"submit",children:w?"Зберегти зміни":"Створити ігровий день"}),l.jsx(ae,{type:"button",$variant:"ghost",onClick:()=>m(w?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},LF=$(ln)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,$r=({playerId:t,children:e})=>l.jsx(LF,{to:`/players/${t}`,children:e}),cl=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?l.jsx(l.Fragment,{children:n}):l.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[l.jsx("span",{children:n.slice(0,r)}),l.jsx("span",{children:n.slice(r+1)})]})},FF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},zF=t=>{let e=0,n=0;return t.forEach(r=>r.matches.forEach(s=>{n++,s.score1===s.score2&&e++})),n>=20?e/n:.25},UF=t=>{const e=t.filter(n=>n.matches.length>0);return e.length===0?12:Math.round(e.reduce((n,r)=>n+r.matches.length,0)/e.length)},BF=(t,e)=>{const n=new Map;return t.playerTeamAssignments.forEach(r=>{var i;const s=n.get(r.teamId)??[];s.push(((i=e.ratings[r.playerId])==null?void 0:i.rating)??hn),n.set(r.teamId,s)}),new Map([...n].map(([r,s])=>[r,s.reduce((i,o)=>i+o,0)/s.length]))},GF=(t,e,n={})=>{const{matches:r=12,drawRate:s=.25,simulations:i=4e3,seed:o=7}=n;if(t.length<2)return t.map(f=>({teamId:f,rating:e.get(f)??hn,chance:1,odds:1}));const a=[];t.forEach((f,m)=>t.slice(m+1).forEach((w,E)=>a.push([m,m+1+E])));const c=t.map(f=>e.get(f)??hn),d=new Array(t.length).fill(0),h=FF(o);for(let f=0;f<i;f++){const m=new Array(t.length).fill(0);for(let S=0;S<r;S++){const[A,I]=a[S%a.length],v=h();v<s?(m[A]+=1,m[I]+=1):(v-s)/(1-s)<ok(c[A],c[I])?m[A]+=3:m[I]+=3}const w=Math.max(...m),E=m.map((S,A)=>S===w?A:-1).filter(S=>S>=0);E.forEach(S=>d[S]+=1/E.length)}return t.map((f,m)=>{const w=d[m]/i;return{teamId:f,rating:Math.round(c[m]),chance:w,odds:w>0?1/w:1/0}})},WF=t=>Number.isFinite(t)?t.toFixed(t>=10?0:1).replace(".",","):"—",Pk="2026-11-25",D0=(t,e)=>({uid:t,playerId:e.playerId,winnerTeamId:e.winnerTeamId,topScorerId:e.topScorerId||void 0,updatedAt:e.updatedAt instanceof Be?e.updatedAt.toMillis():void 0}),eg=(t,e)=>qe(Se,"gameDays",t,"predictions",e),HF=t=>{const{user:e,profile:n}=_r(),[r,s]=M.useState(null),[i,o]=M.useState(!1);return M.useEffect(()=>{if(s(null),o(!1),!t||!e){o(!0);return}return Dr(eg(t,e.uid),d=>{s(d.exists()?D0(d.id,d.data()):null),o(!0)},()=>o(!0))},[t,e]),{prediction:r,loaded:i,save:(d,h)=>!t||!e||!(n!=null&&n.playerId)?Promise.resolve():cr(eg(t,e.uid),{playerId:n.playerId,winnerTeamId:d,...h?{topScorerId:h}:{},updatedAt:iL()}),remove:()=>t&&e?_a(eg(t,e.uid)):Promise.resolve(),canPredict:!!(n!=null&&n.playerId)}},qF=t=>{const[e,n]=M.useState([]),r=!!t&&!R0(t)&&t.date>=Pk;return M.useEffect(()=>{if(n([]),!(!t||!r))return Dr(Ys(Se,"gameDays",t.id,"predictions"),s=>n(s.docs.map(i=>D0(i.id,i.data()))),()=>n([]))},[t==null?void 0:t.id,r]),e},Ck=t=>{const[e,n]=M.useState({}),[r,s]=M.useState(!0),i=t.filter(o=>o.date>=Pk&&!R0(o)).map(o=>o.id).sort().join(",");return M.useEffect(()=>{let o=!1;const a=i?i.split(","):[];return s(!0),Promise.all(a.map(async c=>{try{const d=await HO(Ys(Se,"gameDays",c,"predictions"));return[c,d.docs.map(h=>D0(h.id,h.data()))]}catch{return[c,[]]}})).then(c=>{o||(n(Object.fromEntries(c)),s(!1))}),()=>{o=!0}},[i]),{byDay:e,loading:r}},KF=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 12px 14px;
  margin: 4px 0 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({theme:t})=>t.colors.border};

  .head {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 15px;
    font-weight: 600;
  }
  .dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: ${({$open:t,theme:e})=>t?e.colors.online:e.colors.text.secondary};
  }
  .steps {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 4px;
  }
  .step {
    height: 6px;
    border-radius: 3px;
    background: ${({theme:t})=>t.colors.secondary};
  }
  .step.done {
    background: ${({theme:t})=>t.colors.text.secondary};
  }
  .note {
    font-size: 13px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,kk=({played:t})=>{const e=Math.max(0,Qr-t),n=e>0;return l.jsxs(KF,{$open:n,role:"status",children:[l.jsxs("span",{className:"head",children:[l.jsx("span",{className:"dot","aria-hidden":"true"}),n?`Прогнози відкриті · ще ${e} ${e===1?"матч":"матчі"} до закриття`:`Прогнози закрито після ${Qr}-го матчу`]}),l.jsx("span",{className:"steps","aria-hidden":"true",children:Array.from({length:Qr},(r,s)=>l.jsx("span",{className:s<t?"step done":"step"},s))}),l.jsx("span",{className:"note",children:n?`Прогноз можна зробити або змінити, доки не записано ${Qr}-й матч дня (зараз ${t} з ${Qr}).`:"Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня)."})]})},Ff=$.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({theme:t})=>t.colors.text.secondary};
`,bE=$.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`,QF=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`,YF=$.button`
  min-height: 56px;
  padding: 8px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 2px solid ${({$color:t})=>t};
  background: ${({$active:t,$color:e})=>t?e:"transparent"};
  color: ${({$active:t,$color:e})=>t?"#0e100f":e};
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;

  small {
    font-size: 12px;
    font-weight: 400;
    opacity: 0.8;
  }
  .odds {
    font-size: 13px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
  }
`,tg=$.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,JF=$.div`
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto 40px;
  align-items: center;
  gap: 10px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 15px;

  &:last-child {
    border-bottom: none;
  }

  .picks {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    gap: 2px;
    font-size: 13px;
    text-align: right;
  }
  .miss {
    color: ${({theme:t})=>t.colors.text.secondary};
    text-decoration: line-through;
  }
  .points {
    text-align: right;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
  }
`,XF=$.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`,ZF=(t,e,n)=>n.map(r=>({team:r,players:t.playerTeamAssignments.filter(s=>s.teamId===r.id).map(s=>e.find(i=>i.id===s.playerId)).filter(s=>!!s).sort((s,i)=>s.name.localeCompare(i.name,"uk"))})).filter(r=>r.players.length>0),ez=({day:t,teams:e,players:n})=>{var v,_;const{isAuthenticated:r}=_r(),{prediction:s,loaded:i,save:o,canPredict:a}=HF(t.id),[c,d]=M.useState(null),h=ZF(t,n,e),f=h.map(j=>j.team),m=t.matches.length,{elo:w,gameDays:E}=Bt(),S=f.map(j=>j.id).join(","),A=M.useMemo(()=>new Map(GF(S.split(","),BF(t,w),{matches:UF(E),drawRate:zF(E)}).map(j=>[j.teamId,j])),[S,t,w,E]),I=(j,k)=>{d(null),o(j,k).catch(()=>d("Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі)."))};return l.jsxs(xe,{children:[l.jsx(Le,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(Ff,{style:{marginBottom:12},children:[C0," очки за переможця дня, ",k0," за бомбардира."]}),l.jsx(kk,{played:m}),r?a?i?l.jsxs(l.Fragment,{children:[l.jsx(bE,{children:"Хто виграє день?"}),l.jsx(Ff,{style:{marginTop:-4,marginBottom:10},children:"Шанси й коефіцієнти — за рейтингом гравців у сьогоднішніх складах."}),l.jsx(QF,{role:"radiogroup","aria-label":"Переможець дня",children:f.map(j=>{var x;const k=((x=h.find(y=>y.team.id===j.id))==null?void 0:x.players.length)??0,R=A.get(j.id);return l.jsxs(YF,{role:"radio","aria-checked":(s==null?void 0:s.winnerTeamId)===j.id,$color:j.color,$active:(s==null?void 0:s.winnerTeamId)===j.id,onClick:()=>I(j.id,s==null?void 0:s.topScorerId),children:[j.name,R&&l.jsxs("span",{className:"odds",title:`Середній рейтинг гравців: ${R.rating}`,children:[Math.round(R.chance*100),"% · кф ",WF(R.odds)]}),l.jsxs("small",{children:[k," гравців"]})]},j.id)})}),l.jsx(bE,{children:"Бомбардир дня"}),l.jsxs(dn,{"aria-label":"Бомбардир дня",value:(s==null?void 0:s.topScorerId)??"",disabled:!s,onChange:j=>s&&I(s.winnerTeamId,j.target.value||void 0),children:[l.jsx("option",{value:"",children:s?"— не вибрано —":"Спершу обери переможця"}),h.map(j=>l.jsx("optgroup",{label:j.team.name,children:j.players.map(k=>l.jsx("option",{value:k.id,children:k.name},k.id))},j.team.id))]}),l.jsx(tg,{role:"status",children:c??(s?l.jsxs(l.Fragment,{children:["Твій прогноз: ",l.jsx("strong",{children:(v=e.find(j=>j.id===s.winnerTeamId))==null?void 0:v.name}),s.topScorerId&&l.jsxs(l.Fragment,{children:[" ","· бомбардир ",l.jsx("strong",{children:(_=n.find(j=>j.id===s.topScorerId))==null?void 0:_.name})]}),". Чужі прогнози відкриються після ",Qr,"-го матчу."]}):"Ти ще не зробив прогноз.")})]}):null:l.jsx(tg,{children:"Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця."}):l.jsx(tg,{children:"Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз."})]})},tz=({day:t,teams:e,players:n})=>{const r=qF(t);if(r.length===0)return null;const s=xk(t),i=d=>{var h;return((h=n.find(f=>f.id===d))==null?void 0:h.name)??"?"},o=d=>e.find(h=>h.id===d),a=r.map(d=>({p:d,s:_k(d,t,e)})).sort((d,h)=>h.s.points-d.s.points||i(d.p.playerId).localeCompare(i(h.p.playerId),"uk")),c=e.map(d=>({t:d,n:r.filter(h=>h.winnerTeamId===d.id).length})).filter(d=>d.n>0).sort((d,h)=>h.n-d.n);return l.jsxs(xe,{children:[l.jsxs(Le,{style:{marginBottom:6},children:["Прогнози (",r.length,")"]}),!s&&l.jsx(kk,{played:t.matches.length}),l.jsx(XF,{"aria-hidden":"true",children:c.map(d=>l.jsx("span",{style:{flex:d.n,background:d.t.color}},d.t.id))}),l.jsx(Ff,{children:c.map(d=>`${d.t.name} ${d.n}`).join(" · ")}),l.jsx("div",{style:{marginTop:8},children:a.map(({p:d,s:h})=>{var f,m;return l.jsxs(JF,{children:[l.jsx(ln,{to:`/players/${d.playerId}`,style:{color:"inherit",textDecoration:"none",fontWeight:600},children:l.jsx(cl,{name:i(d.playerId)})}),l.jsxs("span",{className:"picks",children:[l.jsxs("span",{className:s&&!h.winnerHit?"miss":void 0,style:{color:(f=o(d.winnerTeamId))==null?void 0:f.color},children:["● ",((m=o(d.winnerTeamId))==null?void 0:m.name)??"?"]}),d.topScorerId&&l.jsxs("span",{className:s&&h.scorerHit===!1?"miss":void 0,children:["⚽ ",i(d.topScorerId)]})]}),l.jsx("span",{className:"points",children:s?`+${h.points}`:"—"})]},d.uid)})})]})},nz=()=>l.jsxs(xe,{children:[l.jsx(Le,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(Ff,{children:["Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця"," ",Qr,"-го матчу."]})]}),rz=async(t,e,n)=>{var o;const r=new File([t],e,{type:"image/png"});if((o=navigator.canShare)!=null&&o.call(navigator,{files:[r]}))try{return await navigator.share({files:[r],title:n}),"shared"}catch(a){if((a==null?void 0:a.name)==="AbortError")return"cancelled"}const s=URL.createObjectURL(t),i=document.createElement("a");return i.href=s,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3),"downloaded"},Ar=1080,qn=64,qi=Ar-qn*2,Zs=32,mt={wall:"#0e100f",panel:"#191919",line:"#42433d",cream:"#fffce1",dust:"#8a8a7c",chip:"#0e100f",green:"rgba(10, 228, 72, 0.22)"},sz="'Inter Tight', 'Segoe UI', system-ui, -apple-system, sans-serif",st=(t,e=400,n=!1)=>`${n?"italic ":""}${e} ${t}px ${sz}`,iz=async()=>{if("fonts"in document)try{await Promise.all([document.fonts.load(st(64,600,!0),"Аа0"),document.fonts.load(st(28,600),"Аа0"),document.fonts.load(st(28,400),"Аа0")])}catch{}},Jy=(t,e,n,r,s,i)=>{t.beginPath(),t.moveTo(e+i,n),t.arcTo(e+r,n,e+r,n+s,i),t.arcTo(e+r,n+s,e,n+s,i),t.arcTo(e,n+s,e,n,i),t.arcTo(e,n,e+r,n,i),t.closePath()},nc=(t,e,n,r,s=400,i=!1,o=r)=>{for(let c=r;c>=o;c-=2)if(t.font=st(c,s,i),t.measureText(e).width<=n)return{text:e,size:c};t.font=st(o,s,i);let a=e;for(;a.length>1&&t.measureText(`${a}…`).width>n;)a=a.slice(0,-1);return{text:`${a.trimEnd()}…`,size:o}},Od=(t,e,n=qi,r=qn)=>({height:t+Zs*2,draw:(s,i)=>{s.fillStyle=mt.panel,Jy(s,r,i,n,t+Zs*2,28),s.fill(),s.strokeStyle=mt.line,s.lineWidth=1,s.stroke(),e(s,r+Zs,i+Zs)}}),Ld=(t,e,n,r)=>{t.font=st(22,600),t.fillStyle=mt.dust,t.textBaseline="top",t.textAlign="left";const s=e.toUpperCase().split("").join(" ");t.fillText(s,n,r)},oz=async t=>{await iz();const e=document.createElement("canvas").getContext("2d"),n=k=>{var R;return((R=t.players.find(x=>x.id===k))==null?void 0:R.name)??"?"},r=[],s=32,i=String(t.gameDay.matches.length);e.font=st(56,600);const o=Math.max(e.measureText(i).width,(e.font=st(24,400),e.measureText("матчів").width))+24,a=nc(e,t.title,qi-o,72,600,!0,44);r.push({height:52+a.size+16+30,draw:(k,R)=>{k.textBaseline="top",k.textAlign="left",k.fillStyle=mt.cream,k.font=st(30,600,!0),k.fillText("FUTSAL LEAGUE",qn,R),k.font=st(a.size,600,!0),k.fillText(a.text,qn,R+52),k.font=st(26,400),k.fillStyle=mt.dust,k.fillText(t.subtitle,qn,R+52+a.size+16),k.textAlign="right",k.fillStyle=mt.cream,k.font=st(56,600,!0),k.fillText(i,Ar-qn,R+40),k.font=st(24,400),k.fillStyle=mt.dust,k.fillText("матчів",Ar-qn,R+104)}});const c=t.standings.filter(k=>k.matchesPlayed>0);if(c.length){const R=qi-Zs*2;r.push(Od(76+c.length*76,(x,y,T)=>{Ld(x,"Таблиця дня",y,T);const b=y+R,N=b-150,D=N-120;x.font=st(20,600),x.fillStyle=mt.dust,x.textAlign="center",x.fillText("І",D,T+48),x.fillText("В-Н-П",N,T+48),x.textAlign="right",x.fillText("О",b,T+48),c.forEach((C,B)=>{const te=T+76+B*76;x.strokeStyle=mt.line,x.beginPath(),x.moveTo(y,te),x.lineTo(y+R,te),x.stroke();const ne=te+76/2;x.textBaseline="middle",x.textAlign="left",x.font=st(30,600),x.fillStyle=B===0?mt.cream:mt.dust,x.fillText(String(B+1),y,ne),x.fillStyle=C.teamColor,Jy(x,y+44,ne-11,22,22,6),x.fill();const Ie=nc(x,C.teamName,D-60-(y+82),32,B===0?700:600);x.fillStyle=mt.cream,x.fillText(Ie.text,y+82,ne),x.font=st(28,400),x.fillStyle=mt.dust,x.textAlign="center",x.fillText(String(C.matchesPlayed),D,ne),x.fillText(`${C.wins}-${C.draws}-${C.losses}`,N,ne),x.textAlign="right",x.fillStyle=mt.cream,x.font=st(38,700,!0),x.fillText(String(C.points),b,ne)}),x.textBaseline="top"}))}const d=t.gameDay.mvpPlayerId;if(d){const k=t.dayStats.find(y=>y.playerId===d),R=qi-Zs*2,x=nc(e,n(d),R,52,700,!0,34);r.push(Od(42+x.size+(k?44:0),(y,T,b)=>{Ld(y,"MVP дня",T,b),y.font=st(x.size,700,!0),y.fillStyle=mt.cream,y.fillText(x.text,T,b+42),k&&(y.font=st(26,400),y.fillStyle=mt.dust,y.fillText(`${k.goals} гол. · ${k.assists} пас · ${k.wins}В ${k.draws}Н ${k.losses}П`,T,b+42+x.size+14))}))}const h=t.dayStats.filter(k=>k.goals>0).sort((k,R)=>R.goals-k.goals||R.assists-k.assists).slice(0,5),f=t.dayStats.filter(k=>k.assists>0).sort((k,R)=>R.assists-k.assists).slice(0,5),m=50,w=(k,R,x,y)=>Od(40+R.length*m,(T,b,N)=>{Ld(T,k,b,N);const D=x-Zs*2;R.forEach((C,B)=>{const te=N+48+B*m;T.textBaseline="top",T.font=st(28,700),T.textAlign="right",T.fillStyle=mt.cream,T.fillText(String(C.n),b+D,te);const ne=T.measureText(String(C.n)).width+24,Ie=nc(T,n(C.id),D-ne,28,400,!1,22);T.font=st(Ie.size,400),T.textAlign="left",T.fillText(Ie.text,b,te+(28-Ie.size)/2)})},x,y);if(h.length||f.length){const k=h.length>0&&f.length>0,R=k?(qi-24)/2:qi,x=h.length?w("Бомбардири",h.map(b=>({id:b.playerId,n:b.goals})),R,qn):null,y=f.length?w("Асистенти",f.map(b=>({id:b.playerId,n:b.assists})),R,k?qn+R+24:qn):null,T=Math.max((x==null?void 0:x.height)??0,(y==null?void 0:y.height)??0);r.push({height:T,draw:(b,N)=>{x==null||x.draw(b,N),y==null||y.draw(b,N)}})}if(t.achievements.length){const k=qi-Zs*2,R=56,x=t.achievements.slice(0,8).map(b=>{const N=b0[b.achievementId],D=nc(e,`${N.icon} ${N.title} — ${n(b.playerId)}`,k-40,24,600,!1,20);return e.font=st(D.size,600),{...D,w:e.measureText(D.text).width+40}}),y=[[]];let T=0;x.forEach(b=>{T>0&&T+12+b.w>k&&(y.push([]),T=0),y[y.length-1].push(b),T+=(T?12:0)+b.w}),r.push(Od(40+y.length*(R+12)-12,(b,N,D)=>{Ld(b,"Досягнення дня",N,D),y.forEach((C,B)=>{let te=N;const ne=D+40+B*(R+12);C.forEach(Ie=>{b.fillStyle=mt.chip,Jy(b,te,ne,Ie.w,R,R/2),b.fill(),b.strokeStyle=mt.line,b.stroke(),b.font=st(Ie.size,600),b.fillStyle=mt.cream,b.textBaseline="middle",b.textAlign="left",b.fillText(Ie.text,te+20,ne+R/2),te+=Ie.w+12})}),b.textBaseline="top"}))}const E=70,S=r.reduce((k,R)=>k+R.height,0)+s*(r.length-1),A=Math.max(1350,qn+S+s+E),I=document.createElement("canvas");I.width=Ar,I.height=A;const v=I.getContext("2d");v.fillStyle=mt.wall,v.fillRect(0,0,Ar,A);const _=v.createRadialGradient(Ar/2,-80,0,Ar/2,-80,Ar*.75);_.addColorStop(0,mt.green),_.addColorStop(1,"rgba(10, 228, 72, 0)"),v.fillStyle=_,v.fillRect(0,0,Ar,A*.5);let j=qn;return r.forEach(k=>{v.textBaseline="top",k.draw(v,j),j+=k.height+s}),v.font=st(20,400),v.fillStyle="#5d5d53",v.textAlign="center",v.textBaseline="bottom",v.fillText(t.footer,Ar/2,A-28),new Promise((k,R)=>I.toBlob(x=>x?k(x):R(new Error("Не вдалося створити зображення")),"image/png"))},$0=Bn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,az=$.div`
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
`,lz=$.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,cz=$(xe)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${$0} 0.3s ease;
`,uz=$.div`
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
`,dz=$.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,PE=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,hz=Bn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,fz=$.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${hz} 1.2s ease-in-out infinite;
`,pz=$(ln)`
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
`,mz=$.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,gz=$.div`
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
`,yz=$.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,vz=$.div`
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
`,xz=$.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,_z=$.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,CE=$.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,wz=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Iz=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,kE=$.input`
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
`,RE=$.div`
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
`,Ez=$.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 14px 18px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px solid ${({theme:t})=>t.colors.border};
  background: ${({theme:t})=>t.colors.surface};

  > div {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }
  strong {
    font-size: 16px;
  }
  span {
    font-size: 14px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  a {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,Tz=$.div`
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
`,Sz=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,Az=$.div`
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
  animation: ${$0} 0.2s ease;
`,bz=$(xe)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${$0} 0.3s ease;
`,Pz=$.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,Cz=$(xe)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,kz=()=>{const{id:t}=sp(),e=bi(),{isAdmin:n}=_r(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:c,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:w}=Bt(),[E,S]=M.useState(!1),[A,I]=M.useState(!1),[v,_]=M.useState(null),[j,k]=M.useState(""),[R,x]=M.useState(""),[y,T]=M.useState("0"),[b,N]=M.useState("0"),[D,C]=M.useState([]),[B,te]=M.useState(null),ne=M.useRef(null),[Ie,H]=M.useState(!1),[Y,de]=M.useState(""),[ge,ve]=M.useState(""),[De,$e]=M.useState(""),K=r(t||"");if(M.useEffect(()=>{s.length>=2&&!j&&!R&&(k(s[0].id),x(s[1].id))},[s,j,R]),M.useEffect(()=>{var U;E&&((U=ne.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[E,v]),M.useEffect(()=>{if(j&&j===R){const U=s.find(se=>se.id!==j);U&&x(U.id)}},[j,R,s]),M.useEffect(()=>{if(Y&&K){const U=K.playerTeamAssignments.find(se=>se.playerId===Y);U&&(ve(U.teamId),De===U.teamId&&$e(""))}},[Y,K,De]),!K)return l.jsx(on,{children:l.jsxs(xe,{$variant:"glow",children:[l.jsx(Kt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx(ae,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const z=d(K.id),he=U=>{var se;return((se=s.find(ce=>ce.id===U))==null?void 0:se.name)||"?"},Re=U=>{var se;return((se=s.find(ce=>ce.id===U))==null?void 0:se.color)||"#8a8a7c"},Ye=U=>{var se;return((se=i.find(ce=>ce.id===U))==null?void 0:se.name)||"?"},Q=U=>{const se=B??Number.MAX_SAFE_INTEGER;return K.playerTeamAssignments.filter(ce=>w0(K,ce.playerId,se)===U).map(ce=>i.find(Oe=>Oe.id===ce.playerId)).filter(ce=>!!ce)},pe=()=>s.filter(U=>U.id!==j),L=()=>s.filter(U=>U.id!==ge),Z=U=>{const se=parseInt(U,10);return isNaN(se)?0:Math.max(0,se)},Me=U=>D.filter(se=>se.teamId===U).length,Fe=Z(y),Ge=Z(b),Ct=Me(j),ze=Me(R),_e=Ct>Fe,Ve=ze>Ge,Br=_e||Ve,Wu=U=>{const se=Q(U);if(se.length===0){alert("У цій команді немає гравців");return}C([...D,{playerId:se[0].id,teamId:U,assistPlayerId:""}])},Hu=U=>{C(D.filter((se,ce)=>ce!==U))},qu=(U,se,ce)=>{C(D.map((Oe,bn)=>{if(bn!==U)return Oe;const Gn={...Oe,[se]:ce};return Gn.assistPlayerId===Gn.playerId&&(Gn.assistPlayerId=""),Gn}))},Ts=()=>{T("0"),N("0"),C([]),S(!1),_(null),te(null),s.length>=2&&(k(s[0].id),x(s[1].id))},Ku=async()=>{if(j===R){alert("Виберіть різні команди");return}if(Br){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=D.map(se=>({id:Ls(),playerId:se.playerId,teamId:se.teamId,...se.assistPlayerId?{assistPlayerId:se.assistPlayerId}:{},...se.minute?{minute:se.minute}:{}}));v?a(K.id,v,{team1Id:j,team2Id:R,score1:Fe,score2:Ge,goals:U}).catch(()=>{}):o(K.id,{team1Id:j,team2Id:R,score1:Fe,score2:Ge,goals:U,timestamp:Date.now()}).catch(()=>{}),Ts()},Qu=U=>{_(U.id),k(U.team1Id),x(U.team2Id),T(U.score1.toString()),N(U.score2.toString()),te(U.timestamp),C(U.goals.map(se=>({playerId:se.playerId,teamId:se.teamId,assistPlayerId:se.assistPlayerId||"",minute:se.minute}))),S(!0)},kl=()=>{Ts()},Lp=async()=>{if(!Y||!ge||!De){alert("Заповніть всі поля");return}if(ge===De){alert("Виберіть різні команди");return}h(K.id,Y,ge,De).catch(()=>{}),I(!1),de(""),ve(""),$e("")},Fp=U=>{const se=new Map;return U.forEach(ce=>{const Oe=`${ce.playerId}|${ce.assistPlayerId||""}`,bn=se.get(Oe)??{playerId:ce.playerId,assistPlayerId:ce.assistPlayerId,count:0,minutes:[]};bn.count++,ce.minute&&bn.minutes.push(ce.minute),se.set(Oe,bn)}),Array.from(se.values())},Oo=S0(K),Yu=new Map(Oo.map(U=>[U.playerId,U])),wr=R5(K),Ir=K.mvpPlayerId?Yu.get(K.mvpPlayerId):void 0,Lo=U=>f(K.id,{mvpPlayerId:U}),Yt=Ak(K),Fo=w.filter(U=>U.gameDayId===K.id),Mi=U=>f(K.id,{finishedAt:U?Date.now():null}).catch(()=>{}),Ju=async()=>{H(!0);try{const U=await oz({gameDay:K,title:Xs(K.date),subtitle:Of(K.date),standings:z,dayStats:Oo,achievements:Fo,players:i,teams:s,footer:`${window.location.host}/futsal-league/`.replace(/\/$/,"")});await rz(U,`futsal-${K.date}.png`,Xs(K.date))}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{H(!1)}};return l.jsxs(on,{children:[l.jsxs(mz,{children:[l.jsx(yk,{style:{margin:0},children:"Ігровий день"}),l.jsx(Es,{style:{margin:0},children:Xs(K.date)}),l.jsxs(gz,{children:[Of(K.date),K.name&&K.name!==Xs(K.date)&&l.jsx("span",{className:"tag",children:K.name})]})]}),K.finishedAt&&l.jsxs(Ez,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"✓ Ігровий день завершено"}),l.jsxs("span",{children:[new Date(K.finishedAt).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})," · результати прогнозів опубліковано",n&&!K.mvpPlayerId&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("a",{href:"#mvp",onClick:U=>{var se;U.preventDefault(),(se=document.getElementById("mvp"))==null||se.scrollIntoView({behavior:"smooth"})},children:"обери MVP дня"})]})]})]}),n&&l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Mi(!1),children:"Відновити день"})]}),K.liveMatch&&l.jsxs(pz,{to:`/game-day/${K.id}/live`,children:[l.jsxs("span",{children:[l.jsx(fz,{})," Наживо: ",he(K.liveMatch.team1Id)," ",l.jsxs("strong",{children:[K.liveMatch.score1,":",K.liveMatch.score2]})," ",he(K.liveMatch.team2Id)]}),l.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),j0(K)&&l.jsx(ez,{day:K,teams:s,players:i}),K.playerTeamAssignments.length===0&&K.matches.length===0&&K.date>=new Date().toISOString().slice(0,10)&&l.jsx(nz,{}),l.jsx(Cz,{children:z.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Немає даних"}),l.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):l.jsx(Tk,{stats:z})}),l.jsxs(xe,{children:[l.jsx(Le,{children:"Матчі"}),K.matches.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає матчів"}),l.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):l.jsx(lF,{children:bl(K.matches).map((U,se)=>l.jsxs(iF,{match:U,team1:s.find(ce=>ce.id===U.team1Id),team2:s.find(ce=>ce.id===U.team2Id),caption:`Матч ${se+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&l.jsx(az,{children:Fp(U.goals).map((ce,Oe,bn)=>l.jsxs(lz,{children:[Ye(ce.playerId),ce.count>1&&` ×${ce.count}`,ce.assistPlayerId&&l.jsxs(PE,{children:[" (пас: ",Ye(ce.assistPlayerId),")"]}),ce.minutes.length>0&&l.jsxs(PE,{children:[" ",ce.minutes.map(Gn=>`${Gn}'`).join(", ")]}),Oe<bn.length-1&&", "]},Oe))}),n&&l.jsxs(yz,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Qu(U),disabled:v===U.id,children:"Редагувати"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>{window.confirm("Видалити цей матч?")&&c(K.id,U.id).catch(()=>{})},children:"Видалити"})]})]},U.id))}),n&&E&&l.jsxs(cz,{ref:ne,children:[l.jsx(Le,{style:{fontSize:"16px",marginBottom:"20px"},children:v?"✏️ Редагування матчу":"🆕 Новий матч"}),l.jsxs(vu,{style:{marginBottom:"20px"},children:[l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsx(St,{children:"Команда 1"}),l.jsx(dn,{value:j,onChange:U=>k(U.target.value),children:s.map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]}),l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsx(St,{children:"Команда 2"}),l.jsx(dn,{value:R,onChange:U=>x(U.target.value),children:pe().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),l.jsxs(vu,{style:{marginBottom:"20px"},children:[l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsxs(St,{children:["Рахунок ",he(j)]}),l.jsx(kE,{type:"text",inputMode:"numeric",value:y,onChange:U=>{const se=U.target.value;(se===""||/^\d+$/.test(se))&&T(se)},onBlur:()=>{y===""&&T("0")}}),_e&&l.jsxs(RE,{children:["Голів (",Ct,") більше ніж рахунок (",Fe,")"]})]}),l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsxs(St,{children:["Рахунок ",he(R)]}),l.jsx(kE,{type:"text",inputMode:"numeric",value:b,onChange:U=>{const se=U.target.value;(se===""||/^\d+$/.test(se))&&N(se)},onBlur:()=>{b===""&&N("0")}}),Ve&&l.jsxs(RE,{children:["Голів (",ze,") більше ніж рахунок (",Ge,")"]})]})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"Голи та асисти (необов'язково)"}),l.jsxs(pn,{children:[l.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Wu(j),children:["⚽ + ",he(j)]}),l.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Wu(R),children:["⚽ + ",he(R)]})]})]}),D.map((U,se)=>{const ce=Q(U.teamId);return l.jsxs(uz,{children:[l.jsx(vk,{$color:Re(U.teamId),children:he(U.teamId)}),l.jsx(dn,{"aria-label":"Автор голу",value:U.playerId,onChange:Oe=>qu(se,"playerId",Oe.target.value),style:{flex:1,minWidth:"140px"},children:ce.map(Oe=>l.jsxs("option",{value:Oe.id,children:["⚽ ",Oe.name]},Oe.id))}),l.jsx(dz,{children:"пас"}),l.jsxs(dn,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:Oe=>qu(se,"assistPlayerId",Oe.target.value),style:{flex:1,minWidth:"140px"},children:[l.jsx("option",{value:"",children:"— без асиста —"}),ce.filter(Oe=>Oe.id!==U.playerId).map(Oe=>l.jsxs("option",{value:Oe.id,children:["🅰️ ",Oe.name]},Oe.id))]}),l.jsx(Pz,{children:l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>Hu(se),children:"✕"})})]},se)}),l.jsxs(pn,{style:{marginTop:"20px"},children:[l.jsx(ae,{onClick:Ku,disabled:Br,children:v?"✓ Зберегти":"+ Додати"}),l.jsx(ae,{$variant:"ghost",onClick:kl,children:"Скасувати"})]})]}),n&&!E&&l.jsxs(Sz,{children:[l.jsx(ae,{onClick:()=>e(`/game-day/${K.id}/live`),children:K.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),l.jsx(ae,{$variant:"secondary",onClick:()=>S(!0),children:"Внести зіграний матч"})]})]}),K.matches.length>0&&l.jsxs(xe,{id:"mvp",children:[l.jsx(Le,{children:"MVP дня"}),l.jsxs(xz,{children:[l.jsx("div",{style:{flex:1,minWidth:"200px"},children:K.mvpPlayerId?l.jsxs(l.Fragment,{children:[l.jsx(_z,{children:Ye(K.mvpPlayerId)}),Ir&&l.jsxs(CE,{children:["⚽ ",Ir.goals," · 🅰️ ",Ir.assists," · ",Ir.wins,"В ",Ir.draws,"Н ",Ir.losses,"П"]})]}):l.jsxs(CE,{children:["Ще не обрано",wr&&l.jsxs(l.Fragment,{children:[" · за статистикою кандидат: ",l.jsx("strong",{children:Ye(wr)})]})]})}),n&&l.jsxs(pn,{children:[l.jsxs(dn,{"aria-label":"MVP дня",value:K.mvpPlayerId||"",onChange:U=>Lo(U.target.value),style:{minWidth:"200px"},children:[l.jsx("option",{value:"",children:"— не обрано —"}),Oo.map(U=>l.jsxs("option",{value:U.playerId,children:[Ye(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!K.mvpPlayerId&&wr&&l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Lo(wr),children:"Обрати кандидата"})]})]})]}),Fo.length>0&&l.jsxs(xe,{children:[l.jsx(Le,{children:"Досягнення дня"}),l.jsx(wz,{children:Fo.map((U,se)=>{const ce=b0[U.achievementId];return l.jsxs(Iz,{title:ce.description,children:[ce.icon," ",ce.title," — ",Ye(U.playerId)]},se)})})]}),l.jsx(tz,{day:K,teams:s,players:i}),Yt.matches>0&&!bk(Yt)&&l.jsxs(vz,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"⚠️ Неповний склад."})," ",Yt.incompleteMatches>0&&l.jsxs(l.Fragment,{children:["У ",Yt.incompleteMatches," з ",Yt.matches," матчів не записано жодного гравця"," ",Yt.missingTeamIds.map(U=>`«${he(U)}»`).join(", "),"."," "]}),Yt.thinTeams.length>0&&l.jsxs(l.Fragment,{children:["Мало гравців у"," ",Yt.thinTeams.map(U=>`«${he(U.teamId)}» (${U.players})`).join(", "),"."," "]}),l.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&l.jsx(ae,{$size:"sm",onClick:()=>e(`/game-day/${K.id}/edit`),children:"✏️ Доповнити склад"})]}),l.jsxs(Tz,{children:[n&&!K.finishedAt&&K.matches.length>0&&l.jsx(ae,{$variant:"secondary",onClick:()=>Mi(!0),disabled:!!K.liveMatch,title:K.liveMatch?"Спершу заверши матч, що йде наживо":"Опублікувати результати дня і прогнозів",children:K.liveMatch?"Спершу заверши матч наживо":"Завершити ігровий день"}),K.matches.length>0&&l.jsx(ae,{$variant:"secondary",onClick:Ju,disabled:Ie,children:Ie?"Готуємо картинку…":"Поділитися"}),n&&l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",onClick:()=>I(!0),children:"Трансфер"}),l.jsx(ae,{$variant:"secondary",onClick:()=>e(`/game-day/${K.id}/edit`),children:"Склад і назва"}),l.jsx(ae,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${K.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(K.id),e("/"))},children:"Видалити день"})]})]}),n&&A&&l.jsx(Az,{onClick:()=>I(!1),children:l.jsxs(bz,{onClick:U=>U.stopPropagation(),children:[l.jsx(Le,{children:"Трансфер гравця"}),l.jsxs(jt,{children:[l.jsx(St,{children:"Гравець"}),l.jsxs(dn,{value:Y,onChange:U=>de(U.target.value),children:[l.jsx("option",{value:"",children:"Виберіть гравця"}),K.playerTeamAssignments.map(U=>{const se=i.find(Oe=>Oe.id===U.playerId),ce=s.find(Oe=>Oe.id===U.teamId);return l.jsxs("option",{value:U.playerId,children:[se==null?void 0:se.name," (",ce==null?void 0:ce.name,")"]},U.playerId)})]})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"З команди"}),l.jsx(dn,{value:ge,disabled:!0,style:{opacity:.7},children:l.jsx("option",{value:"",children:ge?he(ge):"Автоматично"})})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"До команди"}),l.jsxs(dn,{value:De,onChange:U=>$e(U.target.value),disabled:!ge,children:[l.jsx("option",{value:"",children:"Виберіть команду"}),L().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))]})]}),l.jsxs(pn,{children:[l.jsx(ae,{onClick:Lp,disabled:!De,children:"✓ Трансфер"}),l.jsx(ae,{$variant:"ghost",onClick:()=>I(!1),children:"Скасувати"})]})]})})]})},Rz=Bn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,jz=$(xe)`
  animation: ${Rz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,Nz=$.div`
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
`,Dz=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,$z=$.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,Mz=$.span`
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
`,Vz=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,Oz=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=Bt(),{isAdmin:s}=_r(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(null),[f,m]=M.useState(""),w=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),c(""),o(!1)},E=(v,_)=>{h(v),m(_)},S=async v=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(v,{name:f.trim()}),h(null),m("")},A=async v=>{window.confirm("Видалити цього гравця?")&&await r(v)},I=v=>v.split(" ").map(_=>_[0]).join("").slice(0,2);return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Es,{style:{margin:0},children:"Гравці"}),l.jsx(Mz,{children:t.length})]}),s&&l.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&l.jsxs(jz,{children:[l.jsx(Le,{children:"Новий гравець"}),l.jsxs(jt,{children:[l.jsx(St,{children:"Імʼя гравця"}),l.jsx(is,{type:"text",value:a,onChange:v=>c(v.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:v=>v.key==="Enter"&&w(),autoFocus:!0})]}),l.jsxs(pn,{children:[l.jsx(ae,{onClick:w,children:"Додати"}),l.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(xe,{children:t.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає гравців"}),l.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):l.jsx(Ni,{children:l.jsxs(Cl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{style:{width:"50px"},children:"#"}),l.jsx(me,{children:"Гравець"}),s&&l.jsx(me,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((v,_)=>l.jsxs(Di,{children:[l.jsx(fe,{children:l.jsx(Vz,{children:_+1})}),l.jsx(fe,{children:d===v.id?l.jsx(is,{type:"text",value:f,onChange:j=>m(j.target.value),onKeyPress:j=>j.key==="Enter"&&S(v.id),autoFocus:!0,style:{maxWidth:"300px"}}):l.jsxs(Dz,{children:[l.jsx(Nz,{children:I(v.name)}),l.jsx($z,{children:l.jsx($r,{playerId:v.id,children:l.jsx(cl,{name:v.name})})})]})}),s&&l.jsx(fe,{style:{textAlign:"right"},children:l.jsx(pn,{style:{justifyContent:"flex-end"},children:d===v.id?l.jsxs(l.Fragment,{children:[l.jsx(ae,{$size:"sm",onClick:()=>S(v.id),children:"✓ Зберегти"}),l.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>E(v.id,v.name),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>A(v.id),children:"✕"})]})})})]},v.id))})]})})})]})},Lz=Bn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,Fz=$(xe)`
  animation: ${Lz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,zz=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,jE=$.input`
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
`,Uz=$.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,Bz=$.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,Gz=$.span`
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
`,Wz=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,Hz=$.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,qz=$.button`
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
`,Kz=L5.map(t=>t.hex),Qz=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=Bt(),{isAdmin:s}=_r(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(Et.blue),[f,m]=M.useState(null),[w,E]=M.useState(""),[S,A]=M.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),c(""),h(Et.blue),o(!1)},v=(k,R,x)=>{m(k),E(R),A(x)},_=async k=>{if(!w.trim()){alert("Введіть назву команди");return}await n(k,{name:w.trim(),color:S}),m(null),E(""),A("")},j=async k=>{window.confirm("Видалити цю команду?")&&await r(k)};return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Es,{style:{margin:0},children:"Команди"}),l.jsx(Gz,{children:t.length})]}),s&&l.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&l.jsxs(Fz,{children:[l.jsx(Le,{children:"Нова команда"}),l.jsxs(jt,{children:[l.jsx(St,{children:"Назва команди"}),l.jsx(is,{type:"text",value:a,onChange:k=>c(k.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"Колір команди"}),l.jsxs(zz,{children:[l.jsx(jE,{type:"color",value:d,onChange:k=>h(k.target.value)}),l.jsx(Uz,{$color:d,children:a||"Нова команда"})]}),l.jsx(Hz,{children:Kz.map(k=>l.jsx(qz,{$color:k,$isSelected:d===k,onClick:()=>h(k),type:"button"},k))})]}),l.jsxs(pn,{children:[l.jsx(ae,{onClick:I,children:"Створити команду"}),l.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(xe,{children:t.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає команд"}),l.jsx("p",{children:"Створіть команди для проведення матчів"})]}):l.jsx(Ni,{children:l.jsxs(Cl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{style:{width:"50px"},children:"#"}),l.jsx(me,{children:"Команда"}),s&&l.jsx(me,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((k,R)=>l.jsxs(Di,{children:[l.jsx(fe,{children:l.jsx(Wz,{children:R+1})}),l.jsx(fe,{children:f===k.id?l.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[l.jsx(is,{type:"text",value:w,onChange:x=>E(x.target.value),style:{maxWidth:"200px"}}),l.jsx(jE,{type:"color",value:S,onChange:x=>A(x.target.value),style:{width:"48px",height:"40px"}})]}):l.jsx(Bz,{$color:k.color,children:k.name})}),s&&l.jsx(fe,{style:{textAlign:"right"},children:l.jsx(pn,{style:{justifyContent:"flex-end"},children:f===k.id?l.jsxs(l.Fragment,{children:[l.jsx(ae,{$size:"sm",onClick:()=>_(k.id),children:"✓ Зберегти"}),l.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>v(k.id,k.name,k.color),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>j(k.id),children:"✕"})]})})})]},k.id))})]})})})]})},Yz=$.label`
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
`,NE=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Mp=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=Bt();if(t.length===0)return null;const r=t.find(s=>s.id===e);return l.jsxs(Yz,{title:r?`${NE(r.startDate)} — ${NE(r.endDate)}`:"Уся історія",children:["📅 Сезон",l.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[l.jsx("option",{value:"",children:"Весь час"}),t.map(s=>l.jsx("option",{value:s.id,children:s.name},s.id))]})]})},Jz=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,Xz=$.div`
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
`,Zz=({awards:t,title:e,playerName:n})=>t.length===0?null:l.jsxs(xe,{children:[l.jsx(Le,{children:e}),l.jsx(Jz,{children:t.map(r=>l.jsxs(Xz,{children:[l.jsxs("div",{className:"head",children:[l.jsx("span",{className:"icon",children:r.icon}),r.title]}),l.jsx("div",{className:"names",children:r.winners.map((s,i)=>l.jsxs(fn.Fragment,{children:[i>0&&", ",s.map((o,a)=>l.jsxs(fn.Fragment,{children:[a>0&&" + ",l.jsx($r,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),l.jsx("div",{className:"value",children:r.value})]},r.id))})]}),Xy=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,ea=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},DE=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},e9=(t,e,n,r)=>{const s=e.filter(_=>_.totalMatches>0);if(s.length===0)return[];const i=[],o=_=>_.map(j=>[j.playerId]),a=ea(s,_=>_.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${DE(a[0].totalGoals,"гол","голи","голів")}`});const c=ea(s,_=>_.totalAssists);c.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(c),value:`${c[0].totalAssists} ${DE(c[0].totalAssists,"асист","асисти","асистів")}`});const d=ea(s,_=>_.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(_=>_.totalMatches)),f=s.filter(_=>_.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=ea(f,_=>_.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const w=ea(s,_=>_.gameDaysPlayed);w.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(w),value:`${w[0].gameDaysPlayed} з ${t.filter(_=>_.matches.length>0).length} днів`});const E=ea(s,_=>_.cleanSheets);E.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(E),value:`${E[0].cleanSheets} сухих матчів`});const[S]=dk(n,5);S&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[S.a,S.b]],value:`${Math.round(dr(S.record)*100)}% перемог разом (${S.record.matches} матчів)`});const A=new Set(t.map(_=>_.id));let I=0,v=[];return Object.entries(r.history).forEach(([_,j])=>{const k=j.findIndex(T=>A.has(T.gameDayId));if(k<0)return;let R=k;j.forEach((T,b)=>A.has(T.gameDayId)&&(R=b));const x=k>0?j[k-1].rating:hn,y=j[R].rating-x;y>I?(I=y,v=[_]):y===I&&y>0&&v.push(_)}),v.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:v.map(_=>[_]),value:`+${I} рейтингу`}),i},Vp=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=Bt(),i=n.find(h=>h.id===r)??null,o=M.useMemo(()=>Xy(t,i),[t,i]),a=M.useMemo(()=>rk(e,o),[e,o]),c=M.useMemo(()=>i?ak(o):s,[i,o,s]),d=M.useMemo(()=>lk(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:c,careerElo:s,chemistry:d}},t9=Bn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,n9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Wn=$.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,r9=$.span`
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
`,s9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,i9=$.div`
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
  
  ${({$rank:t})=>t===1&&_n`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${t9} 2s ease-in-out infinite;
  `}
`,o9=$(Cl)`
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
`,a9=$.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,l9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,ta=$.div`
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
`,$E=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,c9=$.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Fd=$.button`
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
`,u9=$.div`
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
`,d9=$.div`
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
`,ng=$.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,zd=$.span`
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
`,h9=()=>{const{teams:t,players:e}=Bt(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=Vp(),c=M.useMemo(()=>e9(r,s,a,o),[r,s,a,o]),d=y=>{var T;return((T=e.find(b=>b.id===y))==null?void 0:T.name)??"?"},[h,f]=M.useState("rating"),m=y=>i.ratings[y],w=y=>{var T;return((T=t.find(b=>b.id===y))==null?void 0:T.name)||"?"},E=y=>{var T;return((T=t.find(b=>b.id===y))==null?void 0:T.color)||"#8a8a7c"},S=s.filter(y=>y.totalMatches>0||y.totalGoals>0),A=h==="rating"?[...S].sort((y,T)=>{var b,N;return(((b=m(T.playerId))==null?void 0:b.rating)??0)-(((N=m(y.playerId))==null?void 0:N.rating)??0)}):S,I=y=>y.split(" ").map(T=>T[0]).join("").slice(0,2),v=S.reduce((y,T)=>y+T.totalGoals,0),_=S.reduce((y,T)=>y+T.totalAssists,0),j=S.reduce((y,T)=>y+T.totalMatches,0),k=S.length,R=S.length>0?Math.round(S.reduce((y,T)=>y+T.winRate,0)/S.length):0,x=S.reduce((y,T)=>y+T.cleanSheets,0);return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsx(Es,{style:{margin:0},children:"Статистика гравців"}),l.jsx(Mp,{})]}),l.jsx(Zz,{awards:c,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),S.length>0&&l.jsxs(l9,{children:[l.jsxs(ta,{$variant:"primary",children:[l.jsx("div",{className:"stat-value",children:v}),l.jsx("div",{className:"stat-label",children:"Голів"})]}),l.jsxs(ta,{children:[l.jsx("div",{className:"stat-value",children:_}),l.jsx("div",{className:"stat-label",children:"Асистів"})]}),l.jsxs(ta,{children:[l.jsx("div",{className:"stat-value",children:j}),l.jsx("div",{className:"stat-label",children:"Ігор"})]}),l.jsxs(ta,{children:[l.jsx("div",{className:"stat-value",children:k}),l.jsx("div",{className:"stat-label",children:"Гравців"})]}),l.jsxs(ta,{children:[l.jsxs("div",{className:"stat-value",children:[R,"%"]}),l.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),l.jsxs(ta,{children:[l.jsx("div",{className:"stat-value",children:x}),l.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),l.jsxs(xe,{children:[l.jsxs(c9,{children:[l.jsx(Fd,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),l.jsx(Fd,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),l.jsxs(Fd,{$active:h==="results",onClick:()=>f("results"),children:[l.jsx("span",{className:"full",children:"Результати"}),l.jsx("span",{className:"short",children:"В-Н-П"})]}),l.jsxs(Fd,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[l.jsx("span",{className:"full",children:"Коефіцієнти"}),l.jsx("span",{className:"short",children:"Середні"})]})]}),S.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає статистики"}),l.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):l.jsx(Ni,{children:l.jsxs(o9,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{className:"rank",style:{width:"50px"},children:"#"}),l.jsx(me,{children:"Гравець"}),h==="rating"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),l.jsx(me,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),l.jsx(me,{style:{textAlign:"center"},children:"Пік"}),l.jsx(me,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:"Голи"}),l.jsx(me,{style:{textAlign:"center"},children:"Пас"}),l.jsx(me,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),l.jsx(me,{style:{textAlign:"center"},children:"Ігор"}),l.jsx(me,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(me,{className:"wide",children:"По командах"})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(me,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),l.jsx(me,{style:{textAlign:"center"},children:"Очки"}),l.jsx(me,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(me,{style:{textAlign:"center"},children:"Г/день"}),l.jsx(me,{style:{textAlign:"center"},children:"Оч/гра"}),l.jsx(me,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),l.jsx("tbody",{children:A.map((y,T)=>l.jsxs(Di,{children:[l.jsx(fe,{className:"rank",children:l.jsx(r9,{$rank:T+1,children:T+1})}),l.jsx(fe,{children:l.jsxs(s9,{children:[l.jsx(i9,{className:"avatar",$rank:T+1,children:I(y.playerName)}),l.jsxs("div",{children:[l.jsx(a9,{className:"name",children:l.jsx($r,{playerId:y.playerId,children:l.jsx(cl,{name:y.playerName})})}),l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[y.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const b=m(y.playerId);return b?l.jsxs(l.Fragment,{children:[l.jsxs(fe,{style:{textAlign:"center"},children:[l.jsx(Wn,{$variant:"goals",children:b.rating}),b.provisional&&l.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$size:"sm",$variant:b.lastChange>0?"wins":b.lastChange<0?"losses":"default",children:b.lastChange>0?`▲ ${b.lastChange}`:b.lastChange<0?`▼ ${-b.lastChange}`:"—"})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$size:"sm",children:b.peak})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$variant:"matches",$size:"sm",children:y.totalMatches})})]}):l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:l.jsx($E,{children:"—"})}),l.jsx(fe,{}),l.jsx(fe,{}),l.jsx(fe,{style:{textAlign:"center"},children:y.totalMatches})]})})(),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$variant:"goals",children:y.totalGoals})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{children:y.totalAssists})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$variant:"wins",children:y.goalContributions})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$variant:"matches",children:y.totalMatches})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(zd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),l.jsx(fe,{className:"wide",children:l.jsx(n9,{children:Object.entries(y.goalsByTeam).length>0?Object.entries(y.goalsByTeam).map(([b,N])=>l.jsxs(vk,{$color:E(b),children:[w(b),": ",N]},b)):l.jsx($E,{children:"—"})})})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:l.jsxs(d9,{title:`${y.wins} перемог, ${y.draws} нічиїх, ${y.losses} поразок`,children:[l.jsx(ng,{$type:"win",children:y.wins}),l.jsx(ng,{$type:"draw",children:y.draws}),l.jsx(ng,{$type:"loss",children:y.losses})]})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsxs("div",{children:[l.jsxs(Wn,{$variant:y.winRate>=50?"wins":"default",$size:"sm",children:[y.winRate,"%"]}),l.jsx(u9,{$value:y.winRate,$color:y.winRate>=50?"#fffce1":"#8a8a7c"})]})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{$variant:"goals",children:y.points})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(Wn,{children:y.cleanSheets})})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(zd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(zd,{$value:y.goalsPerGameDay,children:y.goalsPerGameDay.toFixed(2)})}),l.jsx(fe,{style:{textAlign:"center"},children:l.jsx(zd,{$value:y.pointsPerMatch,children:y.pointsPerMatch.toFixed(2)})}),l.jsxs(fe,{style:{textAlign:"center"},children:[l.jsxs(Wn,{$variant:y.goalDifference>0?"wins":y.goalDifference<0?"losses":"default",children:[y.goalDifference>0?"+":"",y.goalDifference]}),l.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[y.teamGoalsFor,":",y.teamGoalsAgainst]})]})]})]},y.playerId))})]})})]})]})},f9=[3,5,10],p9=$.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,m9=$.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,g9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,y9=$.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,v9=$.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,x9=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,_9=$.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,w9=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,I9=$.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,E9=$.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,T9=$.th`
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
`,Rk=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),ME=(t,e)=>{const n=Rk(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},S9=(t,e)=>Rk(t,e)>.45?"#0e100f":"#fffce1",rg=$.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,A9=$.div`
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
`,b9=$.div`
  @media (min-width: 768px) {
    display: none;
  }
`,P9=$.div`
  @media (max-width: 767px) {
    display: none;
  }
`,VE=$.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,C9=$.div`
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
`,Ud=t=>`${Math.round(t*100)}%`,k9=()=>{const{players:t}=Bt(),{chemistry:e,playerStats:n}=Vp(),[r,s]=M.useState(3),i=A=>{var I;return((I=t.find(v=>v.id===A))==null?void 0:I.name)??"?"},o=M.useMemo(()=>dk(e,r),[e,r]),a=o.slice(0,5),c=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(A=>A.totalMatches>0).sort((A,I)=>I.totalMatches-A.totalMatches).map(A=>A.playerId),[h,f]=M.useState(""),m=h||d[0]||"",w=m?uk(e,m,r):[],E=sk(n),S=A=>l.jsxs(y9,{children:[l.jsxs(v9,{children:[l.jsx($r,{playerId:A.a,children:i(A.a)})," + ",l.jsx($r,{playerId:A.b,children:i(A.b)}),l.jsxs(x9,{children:[A.record.matches," матчів разом · ",A.record.wins,"В ",A.record.draws,"Н ",A.record.losses,"П"]})]}),l.jsx(_9,{$value:dr(A.record)-E+.5,title:"Відсоток перемог разом",children:Ud(dr(A.record))})]},`${A.a}-${A.b}`);return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsx(Es,{style:{margin:0},children:"Дуети"}),l.jsx(Mp,{})]}),l.jsx(xe,{children:l.jsxs(p9,{children:["Мінімум матчів разом:",f9.map(A=>l.jsxs(m9,{$active:r===A,onClick:()=>s(A),children:[A,"+"]},A))]})}),o.length===0?l.jsx(xe,{children:l.jsxs(Kt,{children:[l.jsx("p",{children:"Замало даних"}),l.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):l.jsxs(g9,{children:[l.jsxs(xe,{children:[l.jsx(Le,{children:"Найкращі зв'язки"}),a.map(S)]}),c.length>0&&l.jsxs(xe,{children:[l.jsx(Le,{children:"Не складається"}),c.map(S)]})]}),d.length>1&&l.jsx(b9,{children:l.jsxs(xe,{children:[l.jsx(Le,{children:"З ким виграє"}),l.jsx(dn,{"aria-label":"Гравець",value:m,onChange:A=>f(A.target.value),style:{marginBottom:12},children:d.map(A=>l.jsx("option",{value:A,children:i(A)},A))}),w.length===0?l.jsxs(VE,{children:["Немає партнерів з ",r,"+ матчами разом"]}):w.map(A=>{const I=dr(A.together);return l.jsxs(C9,{children:[l.jsxs("div",{className:"who",children:[l.jsx($r,{playerId:A.otherId,children:l.jsx(cl,{name:i(A.otherId)})}),l.jsxs("span",{className:"meta",children:[A.together.matches," матчів · ",A.together.wins,"В ",A.together.draws,"Н ",A.together.losses,"П"]})]}),l.jsx("span",{className:"bar","aria-hidden":"true",children:l.jsx("span",{style:{width:`${Math.round(I*100)}%`,background:ME(I,E)}})}),l.jsx("span",{className:"rate",children:Ud(I)})]},A.otherId)}),l.jsxs(VE,{children:["Середнє по лізі ",Ud(E),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&l.jsx(P9,{children:l.jsxs(xe,{children:[l.jsx(Le,{children:"Карта: % перемог разом"}),l.jsx(w9,{children:l.jsxs(I9,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),d.map(A=>l.jsx(T9,{children:l.jsx("span",{children:i(A)})},A))]})}),l.jsx("tbody",{children:d.map(A=>l.jsxs("tr",{children:[l.jsx(E9,{children:l.jsx($r,{playerId:A,children:l.jsx(cl,{name:i(A),align:"end"})})}),d.map(I=>{var _;if(A===I)return l.jsx(rg,{},I);const v=(_=ck(e,A,I))==null?void 0:_.together;return!v||v.matches<r?l.jsx(rg,{title:`${i(A)} + ${i(I)}: ${(v==null?void 0:v.matches)??0} матчів`,children:"·"},I):l.jsx(rg,{$bg:ME(dr(v),E),$ink:S9(dr(v),E),title:`${i(A)} + ${i(I)}: ${v.wins}В ${v.draws}Н ${v.losses}П (${v.matches} матчів)`,children:Math.round(dr(v)*100)},I)})]},A))})]})}),l.jsxs(A9,{children:["гірше ",l.jsx("span",{className:"bar"})," краще · середнє по лізі ",Ud(E)," · «·» — менше ",r," ","матчів разом"]})]})})]})},Tt={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},jk=(t=600)=>{const e=M.useRef(null),[n,r]=M.useState(t);return M.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var c;const a=(c=o[0])==null?void 0:c.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},Nk=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},zf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),Dk=$.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,$k=$.div`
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
`,Bd=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,R9=$.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,sg=200,Cn={top:16,right:44,bottom:26,left:40},j9=({points:t})=>{const{ref:e,width:n}=jk(),[r,s]=M.useState(null),i=[{gameDayId:"start",date:"",rating:hn},...t],o=i.map(_=>_.rating),a=Nk(Math.min(...o),Math.max(...o)),c=a[0],d=a[a.length-1],h=Math.max(n-Cn.left-Cn.right,10),f=sg-Cn.top-Cn.bottom,m=_=>Cn.left+(i.length===1?h/2:_/(i.length-1)*h),w=_=>Cn.top+f-(_-c)/(d-c||1)*f,E=i.map((_,j)=>`${j===0?"M":"L"}${m(j)},${w(_.rating)}`).join(" "),S=`${E} L${m(i.length-1)},${w(c)} L${m(0)},${w(c)} Z`,A=_=>{const j=_.currentTarget.getBoundingClientRect(),k=_.clientX-j.left,R=Math.round(k/j.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,R)))},I=i[i.length-1],v=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return l.jsxs(Dk,{ref:e,children:[l.jsxs("svg",{width:n,height:sg,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(_=>l.jsxs("g",{children:[l.jsx("line",{x1:Cn.left,x2:Cn.left+h,y1:w(_),y2:w(_),stroke:Tt.grid,strokeWidth:1}),l.jsx("text",{x:Cn.left-8,y:w(_),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Tt.axisText,children:_})]},_)),i.map((_,j)=>j>0&&(j-1)%v===0?l.jsx("text",{x:m(j),y:sg-6,textAnchor:"middle",fontSize:11,fill:Tt.axisText,children:zf(_.date)},_.gameDayId):null),l.jsx("path",{d:S,fill:Tt.line,opacity:.1}),l.jsx("path",{d:E,fill:"none",stroke:Tt.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),l.jsx("circle",{cx:m(i.length-1),cy:w(I.rating),r:5,fill:Tt.line,stroke:Tt.surface,strokeWidth:2}),l.jsx("text",{x:m(i.length-1)+10,y:w(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:I.rating}),r!==null&&l.jsxs("g",{pointerEvents:"none",children:[l.jsx("line",{x1:m(r),x2:m(r),y1:Cn.top,y2:Cn.top+f,stroke:Tt.axisText,strokeWidth:1}),l.jsx("circle",{cx:m(r),cy:w(i[r].rating),r:5,fill:Tt.line,stroke:Tt.surface,strokeWidth:2})]}),l.jsx("rect",{x:Cn.left,y:Cn.top,width:h,height:f,fill:"transparent",onPointerMove:A,onPointerDown:A,onPointerLeave:()=>s(null)})]}),r!==null&&l.jsxs($k,{$x:m(r),$y:w(i[r].rating),$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:r===0?"Старт":zf(i[r].date)}),l.jsxs("div",{children:[l.jsx("strong",{children:i[r].rating}),r>0&&l.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},ig=180,sr={top:16,right:8,bottom:26,left:32},N9=2,OE=4,LE=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},D9=({days:t})=>{const{ref:e,width:n}=jk(),[r,s]=M.useState(null),i=Math.max(1,...t.map(A=>A.goals+A.assists)),o=Nk(0,i,3),a=o[o.length-1],c=Math.max(n-sr.left-sr.right,10),d=ig-sr.top-sr.bottom,h=c/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=A=>sr.left+h*A+h/2,w=A=>A/a*d,E=sr.top+d,S=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(c/60))));return l.jsxs(Dk,{ref:e,children:[l.jsxs(R9,{children:[l.jsxs("span",{children:[l.jsx(Bd,{$color:Tt.goals}),"Голи"]}),l.jsxs("span",{children:[l.jsx(Bd,{$color:Tt.assists}),"Асисти"]})]}),l.jsxs("svg",{width:n,height:ig,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(A=>l.jsxs("g",{children:[l.jsx("line",{x1:sr.left,x2:sr.left+c,y1:E-w(A),y2:E-w(A),stroke:Tt.grid,strokeWidth:1}),l.jsx("text",{x:sr.left-8,y:E-w(A),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Tt.axisText,children:A})]},A)),t.map((A,I)=>{const v=m(I)-f/2,_=w(A.goals),j=w(A.assists),k=A.assists===0;return l.jsxs("g",{opacity:r===null||r===I?1:.5,children:[_>0&&(k?l.jsx("path",{d:LE(v,E-_,f,_,OE),fill:Tt.goals}):l.jsx("rect",{x:v,y:E-_,width:f,height:_,fill:Tt.goals})),j>0&&l.jsx("path",{d:LE(v,E-_-j-(_>0?N9:0),f,j,OE),fill:Tt.assists}),I%S===0&&l.jsx("text",{x:m(I),y:ig-6,textAnchor:"middle",fontSize:11,fill:Tt.axisText,children:zf(A.date)}),l.jsx("rect",{x:sr.left+h*I,y:sr.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},A.gameDayId)})]}),r!==null&&l.jsxs($k,{$x:m(r),$y:E-w(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:zf(t[r].date)}),l.jsxs("div",{children:[l.jsx(Bd,{$color:Tt.goals}),"Голи: ",l.jsx("strong",{children:t[r].goals})]}),l.jsxs("div",{children:[l.jsx(Bd,{$color:Tt.assists}),"Асисти: ",l.jsx("strong",{children:t[r].assists})]})]})]})},Gd=3,$9=$(xe)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,M9=$.div`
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
`,V9=$.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,O9=$.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,L9=$.div`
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
`,F9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Gr=$.div`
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
`,z9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,U9=$.span`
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
`,FE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,B9=$.div`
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
`,Wd=$.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,G9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,W9=$.div`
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
`,Hd=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,H9=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),qd=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),q9=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,K9=()=>{const{id:t=""}=sp(),e=bi(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:c}=Bt(),{byDay:d}=Ck(s),h=M.useMemo(()=>wk(s,d,r).find(B=>B.playerId===t),[s,d,r,t]),f=n.find(B=>B.id===t),m=c().find(B=>B.playerId===t),w=i.ratings[t],E=i.history[t]??[],S=B=>{var te;return((te=n.find(ne=>ne.id===B))==null?void 0:te.name)??"?"},A=B=>r.find(te=>te.id===B),I=M.useMemo(()=>{const B=Object.values(i.ratings).sort((ne,Ie)=>Ie.rating-ne.rating),te=B.findIndex(ne=>ne.playerId===t);return te>=0?{place:te+1,of:B.length}:null},[i,t]),v=M.useMemo(()=>Pl(s).filter(B=>B.playerId===t),[s,t]),_=v.slice(-10),j=M.useMemo(()=>{const B=new Map(E.map((te,ne)=>[te.gameDayId,{rating:te.rating,prev:ne>0?E[ne-1].rating:hn}]));return ji(s).map(te=>{const ne=S0(te).find(Y=>Y.playerId===t);if(!ne||ne.matches===0)return null;const Ie=Array.from(new Set(v.filter(Y=>Y.gameDay.id===te.id).map(Y=>Y.teamId))),H=B.get(te.id);return{day:te,s:ne,teamIds:Ie,rating:H==null?void 0:H.rating,change:H?H.rating-H.prev:void 0}}).filter(te=>te!==null)},[s,t,v,E]),k=j.map(B=>({gameDayId:B.day.id,date:B.day.date,goals:B.s.goals,assists:B.s.assists})),R=uk(o,t,Gd),x=H5(o,t,Gd),y=Q5(a,t);if(!f)return l.jsx(on,{children:l.jsxs(xe,{children:[l.jsx(Kt,{children:l.jsx("p",{children:"Гравця не знайдено"})}),l.jsx("div",{style:{textAlign:"center"},children:l.jsx(ae,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const T=(B,te)=>{const ne=B[te],Ie=dr(ne);return l.jsxs(B9,{children:[l.jsxs("div",{children:[l.jsx($r,{playerId:B.otherId,children:S(B.otherId)}),l.jsxs("div",{className:"meta",children:[ne.matches," матчів · ",q9(ne)]})]}),l.jsxs("span",{className:"rate",children:[Math.round(Ie*100),"%"]})]},`${te}-${B.otherId}`)},b=R.slice(0,3),N=R.slice(Math.max(b.length,R.length-3)).reverse(),D=x.slice(0,3),C=x.slice(Math.max(D.length,x.length-3)).reverse();return l.jsxs(on,{children:[l.jsxs($9,{children:[l.jsx(M9,{children:H9(f.name)}),l.jsxs("div",{children:[l.jsx(V9,{children:f.name}),l.jsxs(O9,{children:[m&&l.jsxs("span",{children:["📅 ",m.gameDaysPlayed," ігрових днів"]}),I&&l.jsxs("span",{children:["🏆 #",I.place," з ",I.of," у рейтингу"]}),m&&m.mvpCount>0&&l.jsxs("span",{children:["🏅 MVP ×",m.mvpCount]})]})]}),l.jsxs(L9,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.rating)??hn}),l.jsxs("div",{className:"label",children:["⭐ Рейтинг",w!=null&&w.provisional?" · калібрування":"",w&&w.lastChange!==0&&l.jsxs(l.Fragment,{children:[" · ",w.lastChange>0?`▲${w.lastChange}`:`▼${-w.lastChange}`]})]})]})]}),m&&m.totalMatches>0?l.jsxs(l.Fragment,{children:[l.jsxs(F9,{children:[l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.totalMatches}),l.jsx("div",{className:"label",children:"Матчів"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.totalGoals}),l.jsx("div",{className:"label",children:"Голів"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.totalAssists}),l.jsx("div",{className:"label",children:"Асистів"})]}),h&&l.jsxs(Gr,{title:`${h.winnerHits} з ${h.predictions} переможців вгадано`,children:[l.jsx("div",{className:"value",children:h.points}),l.jsx("div",{className:"label",children:"Очок за прогнози"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.goalContributions}),l.jsx("div",{className:"label",children:"Гол+пас"})]}),l.jsxs(Gr,{children:[l.jsxs("div",{className:"value",children:[m.winRate,"%"]}),l.jsx("div",{className:"label",children:"Перемог"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.pointsPerMatch.toFixed(2)}),l.jsx("div",{className:"label",children:"Очок/матч"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:m.cleanSheets}),l.jsx("div",{className:"label",children:"Сухих"})]}),l.jsxs(Gr,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.peak)??hn}),l.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),l.jsxs(xe,{children:[l.jsxs(Le,{children:["Форма (останні ",_.length,")"]}),l.jsx(z9,{children:_.map(B=>{var te,ne;return l.jsx(U9,{$r:B.result,title:`${qd(B.gameDay.date)}: ${((te=A(B.teamId))==null?void 0:te.name)??"?"} ${B.goalsFor}:${B.goalsAgainst} ${((ne=A(B.opponentTeamId))==null?void 0:ne.name)??"?"}`,children:B.result==="W"?"В":B.result==="L"?"П":"Н"},`${B.match.id}`)})})]}),l.jsxs(FE,{children:[l.jsxs(xe,{children:[l.jsx(Le,{children:"⭐ Рейтинг"}),E.length>0?l.jsx(j9,{points:E}):l.jsx(Hd,{children:"Ще немає даних"})]}),l.jsxs(xe,{children:[l.jsx(Le,{children:"Голи та асисти по днях"}),l.jsx(D9,{days:k})]})]}),l.jsxs(FE,{children:[l.jsxs(xe,{children:[l.jsx(Le,{children:"Партнери"}),R.length===0?l.jsxs(Hd,{children:["Потрібно хоча б ",Gd," матчі разом"]}):l.jsxs(l.Fragment,{children:[l.jsx(Wd,{children:"Найкраще разом"}),b.map(B=>T(B,"together")),N.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Wd,{children:"Не складається"}),N.map(B=>T(B,"together"))]})]})]}),l.jsxs(xe,{children:[l.jsx(Le,{children:"Суперники"}),x.length===0?l.jsxs(Hd,{children:["Потрібно хоча б ",Gd," матчі один проти одного"]}):l.jsxs(l.Fragment,{children:[l.jsx(Wd,{children:"Найзручніші"}),D.map(B=>T(B,"against")),C.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Wd,{children:"Найнезручніші"}),C.map(B=>T(B,"against"))]})]})]})]}),y.length>0&&l.jsxs(xe,{children:[l.jsx(Le,{children:"Досягнення"}),l.jsx(G9,{children:y.map(B=>l.jsxs(W9,{title:B.def.description,children:[l.jsx("div",{className:"icon",children:B.def.icon}),l.jsxs("div",{className:"title",children:[B.def.title,B.def.repeatable&&B.count>1&&l.jsxs(Hd,{children:[" ×",B.count]})]}),l.jsx("div",{className:"desc",children:B.def.description}),l.jsx("div",{className:"desc",children:B.count>1?`Останнє: ${qd(B.lastDate)}`:qd(B.firstDate)})]},B.def.id))})]}),l.jsxs(xe,{children:[l.jsx(Le,{children:"Історія"}),l.jsx(Ni,{children:l.jsxs(Cl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{children:"День"}),l.jsx(me,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(me,{style:{textAlign:"center"},title:"Голи",children:"Г"}),l.jsx(me,{style:{textAlign:"center"},title:"Асисти",children:"А"}),l.jsx(me,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),l.jsx("tbody",{children:[...j].reverse().map(B=>l.jsxs(Di,{children:[l.jsxs(fe,{children:[l.jsx(ln,{to:`/game-day/${B.day.id}`,style:{color:"inherit",fontWeight:600},children:B.day.name}),B.day.mvpPlayerId===t&&" 🏅",l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[l.jsx("span",{children:qd(B.day.date)}),B.teamIds.map(te=>{var ne,Ie;return l.jsxs("span",{style:{color:(ne=A(te))==null?void 0:ne.color,whiteSpace:"nowrap"},children:["● ",((Ie=A(te))==null?void 0:Ie.name)??"?"]},te)})]})]}),l.jsxs(fe,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[B.s.wins,"/",B.s.draws,"/",B.s.losses]}),l.jsx(fe,{style:{textAlign:"center"},children:B.s.goals||"—"}),l.jsx(fe,{style:{textAlign:"center"},children:B.s.assists||"—"}),l.jsxs(fe,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[B.rating??"—",B.change!==void 0&&B.change!==0&&l.jsx("div",{style:{fontSize:"12px",color:B.change>0?"#fffce1":"#ff8a7a"},children:B.change>0?`+${B.change}`:B.change})]})]},B.day.id))})]})})]})]}):l.jsx(xe,{children:l.jsx(Kt,{children:l.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),l.jsx("div",{children:l.jsx(ae,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},Q9=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,og=$.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,ei=$.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,Y9=$.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,Ra=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,M0=$(Cl)`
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
`,Zy=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),J9=()=>{const{user:t}=_r(),{players:e}=Bt(),[n,r]=M.useState(null),[s,i]=M.useState(new Set),[o,a]=M.useState(null);M.useEffect(()=>{const S=Dr(Ys(Se,"users"),I=>r(I.docs.map(v=>({uid:v.id,...v.data()})).sort((v,_)=>v.displayName.localeCompare(_.displayName,"uk"))),I=>{console.error("Error loading users:",I),r([])}),A=Dr(Ys(Se,"admins"),I=>i(new Set(I.docs.map(v=>v.id))));return()=>{S(),A()}},[]);const c=async(S,A)=>{a(S);try{await A()}catch(I){console.error(I),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(S,A)=>c(S.uid,()=>Hn(qe(Se,"users",S.uid),{playerId:A||sL()})),h=S=>{if(window.confirm(`Зробити ${S.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return c(S.uid,()=>cr(qe(Se,"admins",S.uid),{email:S.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=S=>{if(window.confirm(`Забрати права адміністратора в ${S.displayName}?`))return c(S.uid,()=>_a(qe(Se,"admins",S.uid)))},m=(S,A)=>{const I=`Видалити користувача ${S.displayName}${S.email?` (${S.email})`:""}?`+(A?`
Він також втратить права адміністратора.`:"")+(S.playerId?`
Прив'язку до гравця буде знято; сам гравець і його статистика залишаться.`:"")+`

Якщо він знову увійде, акаунт з'явиться в списку заново (без прив'язки та прав).`;if(window.confirm(I))return c(S.uid,()=>{const v=Hy(Se);return A&&v.delete(qe(Se,"admins",S.uid)),v.delete(qe(Se,"users",S.uid)),v.commit()})};if(n===null)return l.jsx(ei,{children:"Завантаження..."});const w=new Map(n.filter(S=>S.playerId).map(S=>[S.playerId,S])),E=S=>{var A;return(A=e.find(I=>I.id===S))==null?void 0:A.name};return l.jsxs(xe,{children:[l.jsxs(Le,{children:["Користувачі (",n.length,")"]}),l.jsx(ei,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати (і себе видалити) не можна."}),n.length===0?l.jsx(Kt,{children:l.jsx("p",{children:"Ще ніхто не зареєструвався"})}):l.jsx(Ni,{children:l.jsxs(M0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{children:"Користувач"}),l.jsx(me,{children:"Гравець"}),l.jsx(me,{children:"Роль"}),l.jsx(me,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:n.map(S=>{const A=s.has(S.uid),I=S.uid===(t==null?void 0:t.uid);return l.jsxs(Di,{children:[l.jsxs(fe,{children:[l.jsx("strong",{children:S.displayName}),I&&l.jsx(Ra,{as:"span",children:" (ви)"}),l.jsx(Ra,{children:S.email??"—"})]}),l.jsxs(fe,{children:[l.jsxs(dn,{"aria-label":`Гравець для ${S.displayName}`,value:S.playerId??"",disabled:o===S.uid,onChange:v=>d(S,v.target.value),style:{minWidth:"180px"},children:[l.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((v,_)=>v.name.localeCompare(_.name,"uk")).map(v=>{const _=w.get(v.id);return l.jsxs("option",{value:v.id,children:[v.name,_&&_.uid!==S.uid?` (вже: ${_.displayName})`:""]},v.id)})]}),S.playerId&&!E(S.playerId)&&l.jsx(Ra,{children:"Гравця видалено"})]}),l.jsx(fe,{children:l.jsx(Y9,{$admin:A,children:A?"⚙️ Адмін":"Гравець"})}),l.jsx(fe,{style:{textAlign:"right"},children:l.jsxs(pn,{style:{justifyContent:"flex-end",flexWrap:"nowrap"},children:[A?l.jsx(ae,{$variant:"ghost",$size:"sm",disabled:I||o===S.uid,title:I?"Свої права забрати не можна":void 0,onClick:()=>f(S),children:"Забрати адміна"}):l.jsx(ae,{$variant:"secondary",$size:"sm",disabled:o===S.uid,onClick:()=>h(S),children:"Зробити адміном"}),l.jsx(ae,{$variant:"danger",$size:"sm","aria-label":`Видалити ${S.displayName}`,disabled:I||o===S.uid,title:I?"Себе видалити не можна":"Видалити користувача",onClick:()=>m(S,A),children:"✕"})]})})]},S.uid)})})]})})]})},X9=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=Bt(),[i,o]=M.useState(null),[a,c]=M.useState(""),[d,h]=M.useState(""),[f,m]=M.useState(""),w=e.map(R=>R.date).sort(),E=()=>{o(null),c(""),h(""),m("")},S=R=>{o(R.id),c(R.name),h(R.startDate),m(R.endDate)},A=R=>{c(String(R)),h(`${R}-01-01`),m(`${R}-12-31`)},I=()=>{w.length!==0&&(c(`${w[0].slice(0,4)}/${w[w.length-1].slice(2,4)}`),h(w[0]),m(w[w.length-1]))},v=t.filter(R=>R.id!==i&&d&&f&&R.startDate<=f&&d<=R.endDate),_=a.trim()&&d&&f&&d<=f,j=async()=>{if(!_)return;const R={name:a.trim(),startDate:d,endDate:f};i?await r(i,R):await n(R),E()},k=new Date().getFullYear();return l.jsxs(l.Fragment,{children:[l.jsxs(xe,{children:[l.jsx(Le,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),l.jsx(ei,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),l.jsxs(pn,{style:{marginBottom:"16px"},children:[l.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A(k),children:[k," рік"]}),l.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A(k+1),children:[k+1," рік"]}),w.length>0&&l.jsx(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),l.jsxs(jt,{children:[l.jsx(St,{children:"Назва"}),l.jsx(is,{value:a,onChange:R=>c(R.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),l.jsxs(vu,{children:[l.jsxs(jt,{style:{flex:1},children:[l.jsx(St,{children:"Початок"}),l.jsx(is,{type:"date",value:d,onChange:R=>h(R.target.value)})]}),l.jsxs(jt,{style:{flex:1},children:[l.jsx(St,{children:"Кінець"}),l.jsx(is,{type:"date",value:f,onChange:R=>m(R.target.value)})]})]}),d&&f&&d>f&&l.jsx(ei,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),v.length>0&&l.jsxs(ei,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",v.map(R=>R.name).join(", ")]}),_&&l.jsxs(ei,{children:["Ігрових днів у цьому діапазоні: ",Xy(e,{startDate:d,endDate:f}).length]}),l.jsxs(pn,{children:[l.jsx(ae,{onClick:j,disabled:!_,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&l.jsx(ae,{$variant:"ghost",onClick:E,children:"Скасувати"})]})]}),l.jsxs(xe,{children:[l.jsxs(Le,{children:["Сезони (",t.length,")"]}),t.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Сезонів ще немає"}),l.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):l.jsx(Ni,{children:l.jsxs(M0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{children:"Назва"}),l.jsx(me,{children:"Дати"}),l.jsx(me,{style:{textAlign:"center"},children:"Днів"}),l.jsx(me,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map(R=>l.jsxs(Di,{children:[l.jsx(fe,{children:l.jsx("strong",{children:R.name})}),l.jsxs(fe,{children:[Zy(R.startDate)," — ",Zy(R.endDate)]}),l.jsx(fe,{style:{textAlign:"center"},children:Xy(e,R).length}),l.jsx(fe,{style:{textAlign:"right"},children:l.jsxs(pn,{style:{justifyContent:"flex-end"},children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>S(R),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${R.name}»? Ігрові дні залишаться.`)&&s(R.id),children:"✕"})]})})]},R.id))})]})})]})]})},Z9=()=>{const{gameDays:t,teams:e}=Bt(),n=bi(),r=AF(t),s=t.filter(c=>c.matches.length>0),i=s.reduce((c,d)=>c+d.matches.length,0),o=r.reduce((c,d)=>c+d.report.incompleteMatches,0),a=c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(xe,{children:[l.jsx(Le,{children:"Неповні склади"}),l.jsxs(ei,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?l.jsx(Kt,{children:l.jsx("p",{children:"🎉 Усі склади повні"})}):l.jsx(Ni,{children:l.jsxs(M0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{children:"День"}),l.jsx(me,{style:{textAlign:"center"},children:"Матчів без складу"}),l.jsx(me,{children:"Чого бракує"}),l.jsx(me,{style:{textAlign:"right"}})]})}),l.jsx("tbody",{children:r.map(({day:c,report:d})=>l.jsxs(Di,{children:[l.jsxs(fe,{children:[l.jsx("strong",{children:c.name}),l.jsx(Ra,{children:Zy(c.date)})]}),l.jsxs(fe,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),l.jsxs(fe,{children:[d.missingTeamIds.length>0&&l.jsxs(Ra,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&l.jsxs(Ra,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),l.jsx(fe,{style:{textAlign:"right"},children:l.jsx(ae,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${c.id}/edit`),children:"✏️ Доповнити"})})]},c.id))})]})}),s.length>0&&l.jsxs(ei,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},e8=()=>{const{isAdmin:t,isLoading:e}=_r(),n=bi(),[r,s]=M.useState("users");return M.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?l.jsxs(on,{children:[l.jsx($i,{children:l.jsx(Es,{style:{margin:0},children:"Адміністрування"})}),l.jsxs(Q9,{children:[l.jsx(og,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),l.jsx(og,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),l.jsx(og,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?l.jsx(J9,{}):r==="seasons"?l.jsx(X9,{}):l.jsx(Z9,{})]}):null},t8=3,Op=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Kd=Op("гол","голи","голів"),Qd=Op("матч","матчі","матчів"),n8=Op("день","дні","днів"),r8=Op("асист","асисти","асистів"),s8=t=>String(t),ir=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,t8),ag=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},i8=(t,e,n)=>{const r=ji(t),s=Pl(r),i=[],o=[],a=[],c=[],d=[],h=[];r.forEach(E=>{const S={gameDayId:E.id,date:E.date},A=new Map,I=new Map;let v=0;E.matches.forEach(_=>{const j=`${e(_.team1Id)} ${_.score1}:${_.score2} ${e(_.team2Id)}`;i.push({...S,value:Math.abs(_.score1-_.score2),playerIds:[],detail:j}),o.push({...S,value:_.score1+_.score2,playerIds:[],detail:j}),v+=_.score1+_.score2;const k=new Map;_.goals.forEach(R=>{k.set(R.playerId,(k.get(R.playerId)??0)+1),A.set(R.playerId,(A.get(R.playerId)??0)+1),R.assistPlayerId&&I.set(R.assistPlayerId,(I.get(R.assistPlayerId)??0)+1)}),k.forEach((R,x)=>c.push({...S,value:R,playerIds:[x],detail:j}))}),a.push({...S,value:v,playerIds:[],detail:Qd(E.matches.length)}),A.forEach((_,j)=>d.push({...S,value:_,playerIds:[j]})),I.forEach((_,j)=>h.push({...S,value:_,playerIds:[j]}))});const f=new Map,m=new Map;r.filter(E=>E.matches.length>0).forEach(E=>{const S=new Set(s.filter(A=>A.gameDay.id===E.id).map(A=>A.playerId));new Set([...f.keys(),...S]).forEach(A=>{var v;const I=S.has(A)?(f.get(A)??0)+1:0;f.set(A,I),I>(((v=m.get(A))==null?void 0:v.value)??0)&&m.set(A,{value:I,playerIds:[A],gameDayId:E.id,date:E.date})})});const w=Object.values(n.ratings).map(E=>{var A;const S=(A=n.history[E.playerId])==null?void 0:A.find(I=>I.rating===E.peak);return{value:E.peak,playerIds:[E.playerId],gameDayId:S==null?void 0:S.gameDayId,date:S==null?void 0:S.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:E=>`різниця ${E}`,entries:ir(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Kd,entries:ir(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Kd,entries:ir(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Kd,entries:ir(c)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Kd,entries:ir(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:r8,entries:ir(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:Qd,entries:ir(ag(s,E=>E.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:Qd,entries:ir(ag(s,E=>E.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:Qd,entries:ir(ag(s,E=>E.match.goals.some(S=>S.playerId===E.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:n8,entries:ir(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:s8,entries:ir(w)}].filter(E=>E.entries.length>0)},o8=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,a8=$(xe)`
  margin: 0;
`,l8=$.div`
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
`,c8=$.div`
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
`,zE=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",u8=["🥇","🥈","🥉"],d8=()=>{const{players:t,teams:e}=Bt(),{season:n,gameDays:r,elo:s}=Vp(),i=M.useMemo(()=>i8(r,c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var c;return((c=t.find(d=>d.id===a))==null?void 0:c.name)??"?"};return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsxs(Es,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),l.jsx(Mp,{})]}),i.length===0?l.jsx(xe,{children:l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає рекордів"}),l.jsx("p",{children:"Зіграйте кілька матчів"})]})}):l.jsx(o8,{children:i.map(a=>l.jsxs(a8,{children:[l.jsxs(l8,{children:[l.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((c,d)=>l.jsxs(c8,{$first:d===0,children:[l.jsx("span",{className:"place",children:u8[d]}),l.jsxs("div",{className:"who",children:[c.playerIds.length>0?c.playerIds.map(h=>l.jsx($r,{playerId:h,children:o(h)},h)):c.detail,l.jsxs("div",{className:"meta",children:[c.playerIds.length>0&&c.detail&&`${c.detail} · `,c.gameDayId?l.jsx(ln,{to:`/game-day/${c.gameDayId}`,children:zE(c.date)}):zE(c.date)]})]}),l.jsx("span",{className:"value",children:a.unit(c.value)})]},d))]},a.id))})]})};let Yd=null;const V0=()=>{if(Yd)return Yd;const t=window.AudioContext??window.webkitAudioContext;return t?(Yd=new t,Yd):null},lg=()=>{const t=V0();t&&t.state==="suspended"&&t.resume().catch(()=>{})},$c=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),c=t.createGain();a.frequency.value=28,c.gain.value=70,a.connect(c).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},Mk=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},h8=()=>{Mk([200,120,200]);const t=V0();if(!t)return;const e=t.currentTime+.05;$c(t,e,.15,880),$c(t,e+.28,.15,880)},f8=()=>{Mk([500,150,500,150,1200]);const t=V0();if(!t)return;const e=t.currentTime+.05;$c(t,e,.35,2100,{trill:!0}),$c(t,e+.5,.35,2100,{trill:!0}),$c(t,e+1,1.2,2100,{trill:!0})},p8=[5,6,7,8,10,12,15],UE="futsal-league:live-duration",BE="futsal-league:live-rotation",GE="futsal-league:live-signals",m8=(t,e=250)=>{const[n,r]=M.useState(()=>Date.now());return M.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},g8=t=>{M.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},Vk=Bn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,y8=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${Vk} 1.2s ease-in-out infinite;
`,WE=$.div`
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
`,v8=$(xe)`
  text-align: center;
  padding: 24px 16px;
`,x8=$.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,HE=$.div`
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
`,_8=$.div`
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
`,w8=$.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&_n`
      animation: ${Vk} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,I8=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Jd=$.button`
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
`,cg=$.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,E8=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,T8=$.div`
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
`,S8=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,A8=$.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,qE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Xd=$.button`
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
`,KE=$.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,b8=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,P8=$.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,C8=()=>{const{id:t=""}=sp(),{getGameDay:e,teams:n,players:r,live:s}=Bt(),{isAdmin:i}=_r(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,c=m8(!!a&&a.runningSince!==null);g8(!!a&&i);const[d,h]=M.useState(()=>{try{return localStorage.getItem(GE)!=="off"}catch{return!0}}),f=z=>{h(z),z&&lg();try{localStorage.setItem(GE,z?"on":"off")}catch{}};M.useEffect(()=>{if(i)return document.addEventListener("pointerdown",lg),()=>document.removeEventListener("pointerdown",lg)},[i]);const m=a?a.durationMin*6e4-jh(a,c):null,w=M.useRef(null);M.useEffect(()=>{if(!a||m===null){w.current=null;return}const z=w.current;w.current={startedAt:a.startedAt,ms:m},!(!z||z.startedAt!==a.startedAt||!i||!d)&&O5(z.ms,m,a.durationMin).forEach(he=>he==="one-minute"?h8():f8())},[a,m,i,d]);const[E,S]=M.useState(null),[A,I]=M.useState(()=>{try{return localStorage.getItem(BE)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),v=z=>{I(z);try{localStorage.setItem(BE,z)}catch{}},[_,j]=M.useState(()=>{try{return Number(localStorage.getItem(UE))||7}catch{return 7}}),k=z=>n.find(he=>he.id===z),R=z=>{var he;return((he=k(z))==null?void 0:he.name)??"?"},x=z=>{var he;return((he=k(z))==null?void 0:he.color)??"#8a8a7c"},y=z=>{var he;return((he=r.find(Re=>Re.id===z))==null?void 0:he.name)??"?"},T=M.useMemo(()=>{if(!o)return[];const z=n.filter(he=>o.playerTeamAssignments.some(Re=>Re.teamId===he.id)||o.matches.some(Re=>Re.team1Id===he.id||Re.team2Id===he.id)).map(he=>he.id);return z.length>=2?z:n.map(he=>he.id)},[o,n]),b=o?N5(o,T,A,R):null,[N,D]=M.useState(""),[C,B]=M.useState(""),te=(o==null?void 0:o.matches.length)??0;if(M.useEffect(()=>{b&&(D(b.team1Id),B(b.team2Id))},[te,A,b==null?void 0:b.team1Id,b==null?void 0:b.team2Id]),!o)return l.jsx(on,{children:l.jsx(xe,{children:l.jsx(Kt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})})})});const ne=z=>{z.catch(()=>{})},Ie=()=>{if(!a){try{localStorage.setItem(UE,String(_))}catch{}ne(s.start(o.id,M5(N,C,_,Date.now())))}},H=(z,he,Re)=>{if(S(null),!a)return;const Ye={id:Ls(),playerId:he,teamId:z,minute:$5(a,Date.now()),...Re?{assistPlayerId:Re}:{}};ne(s.addGoal(o.id,Ye,z===a.team1Id?1:2))},Y=()=>{const z=a==null?void 0:a.goals[a.goals.length-1];!a||!z||ne(s.removeGoal(o.id,z,z.teamId===a.team1Id?1:2))},de=(z,he)=>o.playerTeamAssignments.filter(Re=>w0(o,Re.playerId,z.startedAt)===he).map(Re=>r.find(Ye=>Ye.id===Re.playerId)).filter(Re=>!!Re).sort((Re,Ye)=>Re.name.localeCompare(Ye.name,"uk")),ge=bl(o.matches).slice(-5).reverse();if(!a)return l.jsxs(on,{children:[l.jsxs(WE,{children:[l.jsxs("h1",{children:["🔴 Live · ",o.name]}),l.jsx(ln,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?l.jsxs(xe,{children:[l.jsxs(Le,{children:["Наступний матч #",o.matches.length+1]}),l.jsx(cg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(XI).map(z=>l.jsx(KE,{role:"radio","aria-checked":A===z,$active:A===z,onClick:()=>v(z),children:XI[z]},z))}),b&&l.jsxs(b8,{children:["💡 ",b.reason]}),l.jsxs(vu,{style:{marginBottom:16},children:[l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsx(St,{children:"Команда 1"}),l.jsx(dn,{value:N,onChange:z=>D(z.target.value),"aria-label":"Команда 1",children:n.map(z=>l.jsx("option",{value:z.id,children:z.name},z.id))})]}),l.jsxs(jt,{style:{flex:1,margin:0},children:[l.jsx(St,{children:"Команда 2"}),l.jsx(dn,{value:C,onChange:z=>B(z.target.value),"aria-label":"Команда 2",children:n.filter(z=>z.id!==N).map(z=>l.jsx("option",{value:z.id,children:z.name},z.id))})]})]}),l.jsx(St,{children:"Тривалість, хв"}),l.jsx(cg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:p8.map(z=>l.jsx(KE,{$active:_===z,onClick:()=>j(z),children:z},z))}),l.jsx(Jd,{style:{width:"100%"},onClick:Ie,disabled:!N||!C||N===C,children:"Почати матч"})]}):l.jsx(xe,{children:l.jsxs(Kt,{children:[l.jsx("p",{children:"Зараз матч не йде"}),l.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),ge.length>0&&l.jsxs(xe,{children:[l.jsx(Le,{children:"Останні матчі"}),ge.map(z=>l.jsxs(P8,{children:[l.jsxs("span",{children:[R(z.team1Id)," — ",R(z.team2Id)]}),l.jsxs("strong",{children:[z.score1,":",z.score2]})]},z.id))]})]});const ve=jh(a,c),De=a.durationMin*6e4-ve,$e=De<0,K=a.runningSince===null;return l.jsxs(on,{children:[l.jsxs(WE,{children:[l.jsxs("h1",{children:[l.jsx(y8,{}),"Матч #",o.matches.length+1]}),l.jsx(ln,{to:`/game-day/${o.id}`,children:"← До дня"})]}),l.jsxs(v8,{children:[l.jsxs(x8,{children:[l.jsx(HE,{$color:x(a.team1Id),children:R(a.team1Id)}),l.jsxs(_8,{"aria-live":"polite",children:[a.score1,l.jsx("span",{children:":"}),a.score2]}),l.jsx(HE,{$color:x(a.team2Id),children:R(a.team2Id)})]}),l.jsxs(w8,{$over:$e,$paused:K,"aria-label":"Час матчу",children:[Qm(ve),l.jsxs("small",{children:[K?"⏸ пауза · ":"",$e?`час вийшов · +${Qm(De)}`:`залишилось ${Qm(De)}`]})]}),i&&l.jsxs(l.Fragment,{children:[l.jsxs(I8,{children:[l.jsxs(Jd,{$color:x(a.team1Id),onClick:()=>S({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",R(a.team1Id)]}),l.jsxs(Jd,{$color:x(a.team2Id),onClick:()=>S({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",R(a.team2Id)]})]}),l.jsxs(cg,{children:[K?l.jsx(ae,{$variant:"secondary",onClick:()=>ne(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):l.jsx(ae,{$variant:"secondary",onClick:()=>ne(s.pause(o.id,jh(a,Date.now()))),children:"⏸ Пауза"}),l.jsx(ae,{$variant:"ghost",disabled:a.goals.length===0,onClick:Y,children:"↶ Скасувати гол"}),l.jsx(ae,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&l.jsxs(xe,{children:[l.jsx(Le,{children:"Голи"}),l.jsx(E8,{children:[...a.goals].reverse().map(z=>l.jsxs(T8,{$color:x(z.teamId),children:[l.jsxs("span",{className:"minute",children:[z.minute,"'"]}),l.jsxs("span",{children:["⚽ ",z.playerId?y(z.playerId):"Невідомий автор",z.assistPlayerId&&l.jsxs("span",{className:"assist",children:[" · 🅰️ ",y(z.assistPlayerId)]})]})]},z.id))})]}),i&&l.jsx(xe,{children:l.jsxs(k8,{children:[l.jsx(Jd,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&ne(s.finish(o.id,a)),children:"🏁 Завершити матч"}),l.jsx(ae,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&ne(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),E&&l.jsx(S8,{onClick:()=>S(null),children:l.jsxs(A8,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Гол",children:[E.step==="scorer"?l.jsxs(l.Fragment,{children:[l.jsxs(Le,{style:{marginBottom:0},children:["Хто забив за «",R(E.teamId),"»?"]}),l.jsxs(qE,{children:[de(a,E.teamId).map(z=>l.jsx(Xd,{onClick:()=>S({teamId:E.teamId,step:"assist",scorerId:z.id}),children:z.name},z.id)),l.jsx(Xd,{$muted:!0,onClick:()=>H(E.teamId,""),children:"Невідомо"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(Le,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",y(E.scorerId),"?"]}),l.jsxs(qE,{children:[de(a,E.teamId).filter(z=>z.id!==E.scorerId).map(z=>l.jsx(Xd,{onClick:()=>H(E.teamId,E.scorerId,z.id),children:z.name},z.id)),l.jsx(Xd,{$muted:!0,onClick:()=>H(E.teamId,E.scorerId),children:"Без асиста"})]})]}),l.jsx(ae,{$variant:"ghost",onClick:()=>S(null),style:{width:"100%"},children:"Скасувати"})]})})]})},k8=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,R8=$.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({theme:t})=>t.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`,j8=$(Cl)`
  td,
  th {
    text-align: center;
  }
  td:nth-child(2),
  th:nth-child(2) {
    text-align: left;
  }
  .points {
    font-weight: 700;
    font-size: 18px;
  }

  @media (max-width: 600px) {
    th,
    td {
      padding: 10px 3px;
    }
  }
`,N8=()=>{const{players:t,teams:e}=Bt(),{gameDays:n,season:r}=Vp(),{byDay:s,loading:i}=Ck(n),o=M.useMemo(()=>wk(n,s,e),[n,s,e]),a=c=>{var d;return((d=t.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(on,{children:[l.jsxs($i,{children:[l.jsxs(Es,{children:["Прогнози",r?` · ${r.name}`:""]}),l.jsx(Mp,{})]}),l.jsxs(R8,{children:["Перед ігровим днем гравці ліги вгадують, яка команда виграє день (",C0," очки) і хто стане бомбардиром дня (",k0," очки). Прогноз можна змінювати до кінця ",Qr,"-го матчу. Очки нараховуються, коли день завершився."]}),l.jsx(xe,{children:i?l.jsx("p",{style:{color:"#8a8a7c"},children:"Завантаження…"}):o.length===0?l.jsxs(Kt,{children:[l.jsx("p",{children:"Ще немає результатів"}),l.jsx("span",{children:"Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення."})]}):l.jsx(Ni,{children:l.jsxs(j8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(me,{children:"#"}),l.jsx(me,{children:"Гравець"}),l.jsx(me,{title:"Очки",children:"О"}),l.jsx(me,{title:"Скільки разів вгадав переможця дня",children:"Перем."}),l.jsx(me,{title:"Скільки разів вгадав бомбардира",children:"Бомб."}),l.jsx(me,{title:"Прогнозів зроблено",children:"Прогн."}),l.jsx(me,{title:"Найдовша серія вгаданих переможців",children:"Серія"})]})}),l.jsx("tbody",{children:o.map((c,d)=>l.jsxs(Di,{children:[l.jsx(fe,{children:d+1}),l.jsx(fe,{children:l.jsx($r,{playerId:c.playerId,children:l.jsx(cl,{name:a(c.playerId)})})}),l.jsx(fe,{className:"points",children:c.points}),l.jsx(fe,{children:c.winnerHits}),l.jsx(fe,{children:c.scorerHits}),l.jsx(fe,{children:c.predictions}),l.jsx(fe,{children:c.bestStreak})]},c.playerId))})]})})})]})},D8=Bn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,$8=$.div`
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
    animation: ${D8} 1.6s ease-in-out infinite;
  }
`,M8=$.footer`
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
`,V8=$.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${P0}px + env(safe-area-inset-bottom, 0px));
  }
`,O8=()=>{const{pathname:t}=Do(),e=uN();return M.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},L8=()=>{const{isLoading:t}=Bt();return t?l.jsxs($8,{children:[l.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):l.jsxs($N,{basename:"/futsal-league",children:[l.jsx(O8,{}),l.jsx(K3,{}),l.jsx(V8,{children:l.jsxs(PN,{children:[l.jsx(cn,{path:"/",element:l.jsx(EF,{})}),l.jsx(cn,{path:"/game-day/new",element:l.jsx(AE,{})}),l.jsx(cn,{path:"/game-day/:id",element:l.jsx(kz,{})}),l.jsx(cn,{path:"/game-day/:id/edit",element:l.jsx(AE,{})}),l.jsx(cn,{path:"/game-day/:id/live",element:l.jsx(C8,{})}),l.jsx(cn,{path:"/players",element:l.jsx(Oz,{})}),l.jsx(cn,{path:"/players/:id",element:l.jsx(K9,{})}),l.jsx(cn,{path:"/teams",element:l.jsx(Qz,{})}),l.jsx(cn,{path:"/stats",element:l.jsx(h9,{})}),l.jsx(cn,{path:"/duos",element:l.jsx(k9,{})}),l.jsx(cn,{path:"/chemistry",element:l.jsx(AN,{to:"/duos",replace:!0})}),l.jsx(cn,{path:"/admin",element:l.jsx(e8,{})}),l.jsx(cn,{path:"/records",element:l.jsx(d8,{})}),l.jsx(cn,{path:"/predictions",element:l.jsx(N8,{})})]})}),l.jsx(M8,{children:l.jsxs("div",{children:[l.jsx("span",{children:"Futsal League"}),l.jsx("span",{children:"{ Ліга друзів }"})]})}),l.jsx(p3,{})]})};function F8(){return l.jsxs(MD,{theme:r3,children:[l.jsx(n3,{}),l.jsx(e3,{children:l.jsx(X5,{children:l.jsx(L8,{})})})]})}ug.createRoot(document.getElementById("root")).render(l.jsx(fn.StrictMode,{children:l.jsx(F8,{})}));
