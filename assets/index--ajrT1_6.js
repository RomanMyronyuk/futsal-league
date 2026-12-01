function cR(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function uR(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var JE={exports:{}},Gf={},XE={exports:{}},Pe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Iu=Symbol.for("react.element"),dR=Symbol.for("react.portal"),hR=Symbol.for("react.fragment"),fR=Symbol.for("react.strict_mode"),pR=Symbol.for("react.profiler"),mR=Symbol.for("react.provider"),gR=Symbol.for("react.context"),yR=Symbol.for("react.forward_ref"),vR=Symbol.for("react.suspense"),xR=Symbol.for("react.memo"),_R=Symbol.for("react.lazy"),S_=Symbol.iterator;function wR(t){return t===null||typeof t!="object"?null:(t=S_&&t[S_]||t["@@iterator"],typeof t=="function"?t:null)}var ZE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},eT=Object.assign,tT={};function hl(t,e,n){this.props=t,this.context=e,this.refs=tT,this.updater=n||ZE}hl.prototype.isReactComponent={};hl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};hl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function nT(){}nT.prototype=hl.prototype;function nv(t,e,n){this.props=t,this.context=e,this.refs=tT,this.updater=n||ZE}var rv=nv.prototype=new nT;rv.constructor=nv;eT(rv,hl.prototype);rv.isPureReactComponent=!0;var A_=Array.isArray,rT=Object.prototype.hasOwnProperty,sv={current:null},sT={key:!0,ref:!0,__self:!0,__source:!0};function iT(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)rT.call(e,r)&&!sT.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];s.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:Iu,type:t,key:i,ref:o,props:s,_owner:sv.current}}function IR(t,e){return{$$typeof:Iu,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function iv(t){return typeof t=="object"&&t!==null&&t.$$typeof===Iu}function ER(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var b_=/\/+/g;function rm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?ER(""+t.key):e.toString(36)}function eh(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Iu:case dR:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+rm(o,0):r,A_(s)?(n="",t!=null&&(n=t.replace(b_,"$&/")+"/"),eh(s,e,n,"",function(d){return d})):s!=null&&(iv(s)&&(s=IR(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(b_,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",A_(t))for(var a=0;a<t.length;a++){i=t[a];var c=r+rm(i,a);o+=eh(i,e,n,c,s)}else if(c=wR(t),typeof c=="function")for(t=c.call(t),a=0;!(i=t.next()).done;)i=i.value,c=r+rm(i,a++),o+=eh(i,e,n,c,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function cd(t,e,n){if(t==null)return t;var r=[],s=0;return eh(t,r,"","",function(i){return e.call(n,i,s++)}),r}function TR(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var vn={current:null},th={transition:null},SR={ReactCurrentDispatcher:vn,ReactCurrentBatchConfig:th,ReactCurrentOwner:sv};function oT(){throw Error("act(...) is not supported in production builds of React.")}Pe.Children={map:cd,forEach:function(t,e,n){cd(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return cd(t,function(){e++}),e},toArray:function(t){return cd(t,function(e){return e})||[]},only:function(t){if(!iv(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Pe.Component=hl;Pe.Fragment=hR;Pe.Profiler=pR;Pe.PureComponent=nv;Pe.StrictMode=fR;Pe.Suspense=vR;Pe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=SR;Pe.act=oT;Pe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=eT({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=sv.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)rT.call(e,c)&&!sT.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:Iu,type:t.type,key:s,ref:i,props:r,_owner:o}};Pe.createContext=function(t){return t={$$typeof:gR,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:mR,_context:t},t.Consumer=t};Pe.createElement=iT;Pe.createFactory=function(t){var e=iT.bind(null,t);return e.type=t,e};Pe.createRef=function(){return{current:null}};Pe.forwardRef=function(t){return{$$typeof:yR,render:t}};Pe.isValidElement=iv;Pe.lazy=function(t){return{$$typeof:_R,_payload:{_status:-1,_result:t},_init:TR}};Pe.memo=function(t,e){return{$$typeof:xR,type:t,compare:e===void 0?null:e}};Pe.startTransition=function(t){var e=th.transition;th.transition={};try{t()}finally{th.transition=e}};Pe.unstable_act=oT;Pe.useCallback=function(t,e){return vn.current.useCallback(t,e)};Pe.useContext=function(t){return vn.current.useContext(t)};Pe.useDebugValue=function(){};Pe.useDeferredValue=function(t){return vn.current.useDeferredValue(t)};Pe.useEffect=function(t,e){return vn.current.useEffect(t,e)};Pe.useId=function(){return vn.current.useId()};Pe.useImperativeHandle=function(t,e,n){return vn.current.useImperativeHandle(t,e,n)};Pe.useInsertionEffect=function(t,e){return vn.current.useInsertionEffect(t,e)};Pe.useLayoutEffect=function(t,e){return vn.current.useLayoutEffect(t,e)};Pe.useMemo=function(t,e){return vn.current.useMemo(t,e)};Pe.useReducer=function(t,e,n){return vn.current.useReducer(t,e,n)};Pe.useRef=function(t){return vn.current.useRef(t)};Pe.useState=function(t){return vn.current.useState(t)};Pe.useSyncExternalStore=function(t,e,n){return vn.current.useSyncExternalStore(t,e,n)};Pe.useTransition=function(){return vn.current.useTransition()};Pe.version="18.3.1";XE.exports=Pe;var M=XE.exports;const mn=uR(M),AR=cR({__proto__:null,default:mn},[M]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bR=M,PR=Symbol.for("react.element"),CR=Symbol.for("react.fragment"),kR=Object.prototype.hasOwnProperty,RR=bR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,jR={key:!0,ref:!0,__self:!0,__source:!0};function aT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)kR.call(e,r)&&!jR.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:PR,type:t,key:i,ref:o,props:s,_owner:RR.current}}Gf.Fragment=CR;Gf.jsx=aT;Gf.jsxs=aT;JE.exports=Gf;var l=JE.exports,hg={},lT={exports:{}},Bn={},cT={exports:{}},uT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,X){var de=H.length;H.push(X);e:for(;0<de;){var pe=de-1>>>1,xe=H[pe];if(0<s(xe,X))H[pe]=X,H[de]=xe,de=pe;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var X=H[0],de=H.pop();if(de!==X){H[0]=de;e:for(var pe=0,xe=H.length,Oe=xe>>>1;pe<Oe;){var Le=2*(pe+1)-1,K=H[Le],F=Le+1,he=H[F];if(0>s(K,de))F<xe&&0>s(he,K)?(H[pe]=he,H[F]=de,pe=F):(H[pe]=K,H[Le]=de,pe=Le);else if(F<xe&&0>s(he,de))H[pe]=he,H[F]=de,pe=F;else break e}}return X}function s(H,X){var de=H.sortIndex-X.sortIndex;return de!==0?de:H.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],d=[],h=1,f=null,m=3,w=!1,I=!1,P=!1,S=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,y=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(H){for(var X=n(d);X!==null;){if(X.callback===null)r(d);else if(X.startTime<=H)r(d),X.sortIndex=X.expirationTime,e(c,X);else break;X=n(d)}}function R(H){if(P=!1,_(H),!I)if(n(c)!==null)I=!0,te(A);else{var X=n(d);X!==null&&Ee(R,X.startTime-H)}}function A(H,X){I=!1,P&&(P=!1,T(v),v=-1),w=!0;var de=m;try{for(_(X),f=n(c);f!==null&&(!(f.expirationTime>X)||H&&!D());){var pe=f.callback;if(typeof pe=="function"){f.callback=null,m=f.priorityLevel;var xe=pe(f.expirationTime<=X);X=t.unstable_now(),typeof xe=="function"?f.callback=xe:f===n(c)&&r(c),_(X)}else r(c);f=n(c)}if(f!==null)var Oe=!0;else{var Le=n(d);Le!==null&&Ee(R,Le.startTime-X),Oe=!1}return Oe}finally{f=null,m=de,w=!1}}var j=!1,x=null,v=-1,E=5,b=-1;function D(){return!(t.unstable_now()-b<E)}function N(){if(x!==null){var H=t.unstable_now();b=H;var X=!0;try{X=x(!0,H)}finally{X?k():(j=!1,x=null)}}else j=!1}var k;if(typeof y=="function")k=function(){y(N)};else if(typeof MessageChannel<"u"){var z=new MessageChannel,ee=z.port2;z.port1.onmessage=N,k=function(){ee.postMessage(null)}}else k=function(){S(N,0)};function te(H){x=H,j||(j=!0,k())}function Ee(H,X){v=S(function(){H(t.unstable_now())},X)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){I||w||(I=!0,te(A))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):E=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(m){case 1:case 2:case 3:var X=3;break;default:X=m}var de=m;m=X;try{return H()}finally{m=de}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,X){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var de=m;m=H;try{return X()}finally{m=de}},t.unstable_scheduleCallback=function(H,X,de){var pe=t.unstable_now();switch(typeof de=="object"&&de!==null?(de=de.delay,de=typeof de=="number"&&0<de?pe+de:pe):de=pe,H){case 1:var xe=-1;break;case 2:xe=250;break;case 5:xe=1073741823;break;case 4:xe=1e4;break;default:xe=5e3}return xe=de+xe,H={id:h++,callback:X,priorityLevel:H,startTime:de,expirationTime:xe,sortIndex:-1},de>pe?(H.sortIndex=de,e(d,H),n(c)===null&&H===n(d)&&(P?(T(v),v=-1):P=!0,Ee(R,de-pe))):(H.sortIndex=xe,e(c,H),I||w||(I=!0,te(A))),H},t.unstable_shouldYield=D,t.unstable_wrapCallback=function(H){var X=m;return function(){var de=m;m=X;try{return H.apply(this,arguments)}finally{m=de}}}})(uT);cT.exports=uT;var DR=cT.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var NR=M,zn=DR;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var dT=new Set,Lc={};function No(t,e){Na(t,e),Na(t+"Capture",e)}function Na(t,e){for(Lc[t]=e,t=0;t<e.length;t++)dT.add(e[t])}var as=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),fg=Object.prototype.hasOwnProperty,$R=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,P_={},C_={};function MR(t){return fg.call(C_,t)?!0:fg.call(P_,t)?!1:$R.test(t)?C_[t]=!0:(P_[t]=!0,!1)}function VR(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function OR(t,e,n,r){if(e===null||typeof e>"u"||VR(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function xn(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Xt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Xt[t]=new xn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Xt[e]=new xn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Xt[t]=new xn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Xt[t]=new xn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Xt[t]=new xn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Xt[t]=new xn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Xt[t]=new xn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Xt[t]=new xn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Xt[t]=new xn(t,5,!1,t.toLowerCase(),null,!1,!1)});var ov=/[\-:]([a-z])/g;function av(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ov,av);Xt[e]=new xn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ov,av);Xt[e]=new xn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ov,av);Xt[e]=new xn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Xt[t]=new xn(t,1,!1,t.toLowerCase(),null,!1,!1)});Xt.xlinkHref=new xn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Xt[t]=new xn(t,1,!1,t.toLowerCase(),null,!0,!0)});function lv(t,e,n,r){var s=Xt.hasOwnProperty(e)?Xt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(OR(e,n,s,r)&&(n=null),r||s===null?MR(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var gs=NR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ud=Symbol.for("react.element"),ua=Symbol.for("react.portal"),da=Symbol.for("react.fragment"),cv=Symbol.for("react.strict_mode"),pg=Symbol.for("react.profiler"),hT=Symbol.for("react.provider"),fT=Symbol.for("react.context"),uv=Symbol.for("react.forward_ref"),mg=Symbol.for("react.suspense"),gg=Symbol.for("react.suspense_list"),dv=Symbol.for("react.memo"),Os=Symbol.for("react.lazy"),pT=Symbol.for("react.offscreen"),k_=Symbol.iterator;function Gl(t){return t===null||typeof t!="object"?null:(t=k_&&t[k_]||t["@@iterator"],typeof t=="function"?t:null)}var mt=Object.assign,sm;function ic(t){if(sm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);sm=e&&e[1]||""}return`
`+sm+t}var im=!1;function om(t,e){if(!t||im)return"";im=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{im=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?ic(t):""}function LR(t){switch(t.tag){case 5:return ic(t.type);case 16:return ic("Lazy");case 13:return ic("Suspense");case 19:return ic("SuspenseList");case 0:case 2:case 15:return t=om(t.type,!1),t;case 11:return t=om(t.type.render,!1),t;case 1:return t=om(t.type,!0),t;default:return""}}function yg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case da:return"Fragment";case ua:return"Portal";case pg:return"Profiler";case cv:return"StrictMode";case mg:return"Suspense";case gg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case fT:return(t.displayName||"Context")+".Consumer";case hT:return(t._context.displayName||"Context")+".Provider";case uv:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dv:return e=t.displayName||null,e!==null?e:yg(t.type)||"Memo";case Os:e=t._payload,t=t._init;try{return yg(t(e))}catch{}}return null}function FR(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return yg(e);case 8:return e===cv?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function vi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function mT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function zR(t){var e=mT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function dd(t){t._valueTracker||(t._valueTracker=zR(t))}function gT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=mT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Nh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vg(t,e){var n=e.checked;return mt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function R_(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=vi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function yT(t,e){e=e.checked,e!=null&&lv(t,"checked",e,!1)}function xg(t,e){yT(t,e);var n=vi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?_g(t,e.type,n):e.hasOwnProperty("defaultValue")&&_g(t,e.type,vi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function j_(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function _g(t,e,n){(e!=="number"||Nh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var oc=Array.isArray;function Ta(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+vi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function wg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return mt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function D_(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(oc(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:vi(n)}}function vT(t,e){var n=vi(e.value),r=vi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function N_(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function xT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ig(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?xT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var hd,_T=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(hd=hd||document.createElement("div"),hd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=hd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Fc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var gc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},UR=["Webkit","ms","Moz","O"];Object.keys(gc).forEach(function(t){UR.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),gc[e]=gc[t]})});function wT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||gc.hasOwnProperty(t)&&gc[t]?(""+e).trim():e+"px"}function IT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=wT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var BR=mt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Eg(t,e){if(e){if(BR[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function Tg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sg=null;function hv(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ag=null,Sa=null,Aa=null;function $_(t){if(t=Su(t)){if(typeof Ag!="function")throw Error(q(280));var e=t.stateNode;e&&(e=Qf(e),Ag(t.stateNode,t.type,e))}}function ET(t){Sa?Aa?Aa.push(t):Aa=[t]:Sa=t}function TT(){if(Sa){var t=Sa,e=Aa;if(Aa=Sa=null,$_(t),e)for(t=0;t<e.length;t++)$_(e[t])}}function ST(t,e){return t(e)}function AT(){}var am=!1;function bT(t,e,n){if(am)return t(e,n);am=!0;try{return ST(t,e,n)}finally{am=!1,(Sa!==null||Aa!==null)&&(AT(),TT())}}function zc(t,e){var n=t.stateNode;if(n===null)return null;var r=Qf(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var bg=!1;if(as)try{var Wl={};Object.defineProperty(Wl,"passive",{get:function(){bg=!0}}),window.addEventListener("test",Wl,Wl),window.removeEventListener("test",Wl,Wl)}catch{bg=!1}function GR(t,e,n,r,s,i,o,a,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var yc=!1,$h=null,Mh=!1,Pg=null,WR={onError:function(t){yc=!0,$h=t}};function HR(t,e,n,r,s,i,o,a,c){yc=!1,$h=null,GR.apply(WR,arguments)}function qR(t,e,n,r,s,i,o,a,c){if(HR.apply(this,arguments),yc){if(yc){var d=$h;yc=!1,$h=null}else throw Error(q(198));Mh||(Mh=!0,Pg=d)}}function $o(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function PT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function M_(t){if($o(t)!==t)throw Error(q(188))}function KR(t){var e=t.alternate;if(!e){if(e=$o(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return M_(s),t;if(i===r)return M_(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function CT(t){return t=KR(t),t!==null?kT(t):null}function kT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=kT(t);if(e!==null)return e;t=t.sibling}return null}var RT=zn.unstable_scheduleCallback,V_=zn.unstable_cancelCallback,QR=zn.unstable_shouldYield,YR=zn.unstable_requestPaint,_t=zn.unstable_now,JR=zn.unstable_getCurrentPriorityLevel,fv=zn.unstable_ImmediatePriority,jT=zn.unstable_UserBlockingPriority,Vh=zn.unstable_NormalPriority,XR=zn.unstable_LowPriority,DT=zn.unstable_IdlePriority,Wf=null,Or=null;function ZR(t){if(Or&&typeof Or.onCommitFiberRoot=="function")try{Or.onCommitFiberRoot(Wf,t,void 0,(t.current.flags&128)===128)}catch{}}var gr=Math.clz32?Math.clz32:nj,ej=Math.log,tj=Math.LN2;function nj(t){return t>>>=0,t===0?32:31-(ej(t)/tj|0)|0}var fd=64,pd=4194304;function ac(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Oh(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=ac(a):(i&=o,i!==0&&(r=ac(i)))}else o=n&~s,o!==0?r=ac(o):i!==0&&(r=ac(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-gr(e),s=1<<n,r|=t[n],e&=~s;return r}function rj(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function sj(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-gr(i),a=1<<o,c=s[o];c===-1?(!(a&n)||a&r)&&(s[o]=rj(a,e)):c<=e&&(t.expiredLanes|=a),i&=~a}}function Cg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function NT(){var t=fd;return fd<<=1,!(fd&4194240)&&(fd=64),t}function lm(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Eu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gr(e),t[e]=n}function ij(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-gr(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function pv(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-gr(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var He=0;function $T(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var MT,mv,VT,OT,LT,kg=!1,md=[],ni=null,ri=null,si=null,Uc=new Map,Bc=new Map,zs=[],oj="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function O_(t,e){switch(t){case"focusin":case"focusout":ni=null;break;case"dragenter":case"dragleave":ri=null;break;case"mouseover":case"mouseout":si=null;break;case"pointerover":case"pointerout":Uc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Bc.delete(e.pointerId)}}function Hl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Su(e),e!==null&&mv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function aj(t,e,n,r,s){switch(e){case"focusin":return ni=Hl(ni,t,e,n,r,s),!0;case"dragenter":return ri=Hl(ri,t,e,n,r,s),!0;case"mouseover":return si=Hl(si,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Uc.set(i,Hl(Uc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Bc.set(i,Hl(Bc.get(i)||null,t,e,n,r,s)),!0}return!1}function FT(t){var e=Zi(t.target);if(e!==null){var n=$o(e);if(n!==null){if(e=n.tag,e===13){if(e=PT(n),e!==null){t.blockedOn=e,LT(t.priority,function(){VT(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function nh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Rg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Sg=r,n.target.dispatchEvent(r),Sg=null}else return e=Su(n),e!==null&&mv(e),t.blockedOn=n,!1;e.shift()}return!0}function L_(t,e,n){nh(t)&&n.delete(e)}function lj(){kg=!1,ni!==null&&nh(ni)&&(ni=null),ri!==null&&nh(ri)&&(ri=null),si!==null&&nh(si)&&(si=null),Uc.forEach(L_),Bc.forEach(L_)}function ql(t,e){t.blockedOn===e&&(t.blockedOn=null,kg||(kg=!0,zn.unstable_scheduleCallback(zn.unstable_NormalPriority,lj)))}function Gc(t){function e(s){return ql(s,t)}if(0<md.length){ql(md[0],t);for(var n=1;n<md.length;n++){var r=md[n];r.blockedOn===t&&(r.blockedOn=null)}}for(ni!==null&&ql(ni,t),ri!==null&&ql(ri,t),si!==null&&ql(si,t),Uc.forEach(e),Bc.forEach(e),n=0;n<zs.length;n++)r=zs[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<zs.length&&(n=zs[0],n.blockedOn===null);)FT(n),n.blockedOn===null&&zs.shift()}var ba=gs.ReactCurrentBatchConfig,Lh=!0;function cj(t,e,n,r){var s=He,i=ba.transition;ba.transition=null;try{He=1,gv(t,e,n,r)}finally{He=s,ba.transition=i}}function uj(t,e,n,r){var s=He,i=ba.transition;ba.transition=null;try{He=4,gv(t,e,n,r)}finally{He=s,ba.transition=i}}function gv(t,e,n,r){if(Lh){var s=Rg(t,e,n,r);if(s===null)vm(t,e,r,Fh,n),O_(t,r);else if(aj(s,t,e,n,r))r.stopPropagation();else if(O_(t,r),e&4&&-1<oj.indexOf(t)){for(;s!==null;){var i=Su(s);if(i!==null&&MT(i),i=Rg(t,e,n,r),i===null&&vm(t,e,r,Fh,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else vm(t,e,r,null,n)}}var Fh=null;function Rg(t,e,n,r){if(Fh=null,t=hv(r),t=Zi(t),t!==null)if(e=$o(t),e===null)t=null;else if(n=e.tag,n===13){if(t=PT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Fh=t,null}function zT(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(JR()){case fv:return 1;case jT:return 4;case Vh:case XR:return 16;case DT:return 536870912;default:return 16}default:return 16}}var qs=null,yv=null,rh=null;function UT(){if(rh)return rh;var t,e=yv,n=e.length,r,s="value"in qs?qs.value:qs.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return rh=s.slice(t,1<r?1-r:void 0)}function sh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function gd(){return!0}function F_(){return!1}function Gn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?gd:F_,this.isPropagationStopped=F_,this}return mt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=gd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=gd)},persist:function(){},isPersistent:gd}),e}var fl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vv=Gn(fl),Tu=mt({},fl,{view:0,detail:0}),dj=Gn(Tu),cm,um,Kl,Hf=mt({},Tu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:xv,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Kl&&(Kl&&t.type==="mousemove"?(cm=t.screenX-Kl.screenX,um=t.screenY-Kl.screenY):um=cm=0,Kl=t),cm)},movementY:function(t){return"movementY"in t?t.movementY:um}}),z_=Gn(Hf),hj=mt({},Hf,{dataTransfer:0}),fj=Gn(hj),pj=mt({},Tu,{relatedTarget:0}),dm=Gn(pj),mj=mt({},fl,{animationName:0,elapsedTime:0,pseudoElement:0}),gj=Gn(mj),yj=mt({},fl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),vj=Gn(yj),xj=mt({},fl,{data:0}),U_=Gn(xj),_j={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},wj={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ij={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ej(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Ij[t])?!!e[t]:!1}function xv(){return Ej}var Tj=mt({},Tu,{key:function(t){if(t.key){var e=_j[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=sh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?wj[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:xv,charCode:function(t){return t.type==="keypress"?sh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?sh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Sj=Gn(Tj),Aj=mt({},Hf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),B_=Gn(Aj),bj=mt({},Tu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:xv}),Pj=Gn(bj),Cj=mt({},fl,{propertyName:0,elapsedTime:0,pseudoElement:0}),kj=Gn(Cj),Rj=mt({},Hf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jj=Gn(Rj),Dj=[9,13,27,32],_v=as&&"CompositionEvent"in window,vc=null;as&&"documentMode"in document&&(vc=document.documentMode);var Nj=as&&"TextEvent"in window&&!vc,BT=as&&(!_v||vc&&8<vc&&11>=vc),G_=" ",W_=!1;function GT(t,e){switch(t){case"keyup":return Dj.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function WT(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ha=!1;function $j(t,e){switch(t){case"compositionend":return WT(e);case"keypress":return e.which!==32?null:(W_=!0,G_);case"textInput":return t=e.data,t===G_&&W_?null:t;default:return null}}function Mj(t,e){if(ha)return t==="compositionend"||!_v&&GT(t,e)?(t=UT(),rh=yv=qs=null,ha=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return BT&&e.locale!=="ko"?null:e.data;default:return null}}var Vj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function H_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Vj[t.type]:e==="textarea"}function HT(t,e,n,r){ET(r),e=zh(e,"onChange"),0<e.length&&(n=new vv("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var xc=null,Wc=null;function Oj(t){rS(t,0)}function qf(t){var e=ma(t);if(gT(e))return t}function Lj(t,e){if(t==="change")return e}var qT=!1;if(as){var hm;if(as){var fm="oninput"in document;if(!fm){var q_=document.createElement("div");q_.setAttribute("oninput","return;"),fm=typeof q_.oninput=="function"}hm=fm}else hm=!1;qT=hm&&(!document.documentMode||9<document.documentMode)}function K_(){xc&&(xc.detachEvent("onpropertychange",KT),Wc=xc=null)}function KT(t){if(t.propertyName==="value"&&qf(Wc)){var e=[];HT(e,Wc,t,hv(t)),bT(Oj,e)}}function Fj(t,e,n){t==="focusin"?(K_(),xc=e,Wc=n,xc.attachEvent("onpropertychange",KT)):t==="focusout"&&K_()}function zj(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return qf(Wc)}function Uj(t,e){if(t==="click")return qf(e)}function Bj(t,e){if(t==="input"||t==="change")return qf(e)}function Gj(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _r=typeof Object.is=="function"?Object.is:Gj;function Hc(t,e){if(_r(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!fg.call(e,s)||!_r(t[s],e[s]))return!1}return!0}function Q_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Y_(t,e){var n=Q_(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Q_(n)}}function QT(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?QT(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function YT(){for(var t=window,e=Nh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Nh(t.document)}return e}function wv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Wj(t){var e=YT(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&QT(n.ownerDocument.documentElement,n)){if(r!==null&&wv(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Y_(n,i);var o=Y_(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Hj=as&&"documentMode"in document&&11>=document.documentMode,fa=null,jg=null,_c=null,Dg=!1;function J_(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Dg||fa==null||fa!==Nh(r)||(r=fa,"selectionStart"in r&&wv(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_c&&Hc(_c,r)||(_c=r,r=zh(jg,"onSelect"),0<r.length&&(e=new vv("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=fa)))}function yd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var pa={animationend:yd("Animation","AnimationEnd"),animationiteration:yd("Animation","AnimationIteration"),animationstart:yd("Animation","AnimationStart"),transitionend:yd("Transition","TransitionEnd")},pm={},JT={};as&&(JT=document.createElement("div").style,"AnimationEvent"in window||(delete pa.animationend.animation,delete pa.animationiteration.animation,delete pa.animationstart.animation),"TransitionEvent"in window||delete pa.transitionend.transition);function Kf(t){if(pm[t])return pm[t];if(!pa[t])return t;var e=pa[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in JT)return pm[t]=e[n];return t}var XT=Kf("animationend"),ZT=Kf("animationiteration"),eS=Kf("animationstart"),tS=Kf("transitionend"),nS=new Map,X_="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ti(t,e){nS.set(t,e),No(e,[t])}for(var mm=0;mm<X_.length;mm++){var gm=X_[mm],qj=gm.toLowerCase(),Kj=gm[0].toUpperCase()+gm.slice(1);Ti(qj,"on"+Kj)}Ti(XT,"onAnimationEnd");Ti(ZT,"onAnimationIteration");Ti(eS,"onAnimationStart");Ti("dblclick","onDoubleClick");Ti("focusin","onFocus");Ti("focusout","onBlur");Ti(tS,"onTransitionEnd");Na("onMouseEnter",["mouseout","mouseover"]);Na("onMouseLeave",["mouseout","mouseover"]);Na("onPointerEnter",["pointerout","pointerover"]);Na("onPointerLeave",["pointerout","pointerover"]);No("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));No("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));No("onBeforeInput",["compositionend","keypress","textInput","paste"]);No("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));No("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));No("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var lc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Qj=new Set("cancel close invalid load scroll toggle".split(" ").concat(lc));function Z_(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,qR(r,e,void 0,t),t.currentTarget=null}function rS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==i&&s.isPropagationStopped())break e;Z_(s,a,d),i=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,d=a.currentTarget,a=a.listener,c!==i&&s.isPropagationStopped())break e;Z_(s,a,d),i=c}}}if(Mh)throw t=Pg,Mh=!1,Pg=null,t}function rt(t,e){var n=e[Og];n===void 0&&(n=e[Og]=new Set);var r=t+"__bubble";n.has(r)||(sS(e,t,2,!1),n.add(r))}function ym(t,e,n){var r=0;e&&(r|=4),sS(n,t,r,e)}var vd="_reactListening"+Math.random().toString(36).slice(2);function qc(t){if(!t[vd]){t[vd]=!0,dT.forEach(function(n){n!=="selectionchange"&&(Qj.has(n)||ym(n,!1,t),ym(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[vd]||(e[vd]=!0,ym("selectionchange",!1,e))}}function sS(t,e,n,r){switch(zT(e)){case 1:var s=cj;break;case 4:s=uj;break;default:s=gv}n=s.bind(null,e,n,t),s=void 0,!bg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function vm(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Zi(a),o===null)return;if(c=o.tag,c===5||c===6){r=i=o;continue e}a=a.parentNode}}r=r.return}bT(function(){var d=i,h=hv(n),f=[];e:{var m=nS.get(t);if(m!==void 0){var w=vv,I=t;switch(t){case"keypress":if(sh(n)===0)break e;case"keydown":case"keyup":w=Sj;break;case"focusin":I="focus",w=dm;break;case"focusout":I="blur",w=dm;break;case"beforeblur":case"afterblur":w=dm;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=z_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=fj;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=Pj;break;case XT:case ZT:case eS:w=gj;break;case tS:w=kj;break;case"scroll":w=dj;break;case"wheel":w=jj;break;case"copy":case"cut":case"paste":w=vj;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=B_}var P=(e&4)!==0,S=!P&&t==="scroll",T=P?m!==null?m+"Capture":null:m;P=[];for(var y=d,_;y!==null;){_=y;var R=_.stateNode;if(_.tag===5&&R!==null&&(_=R,T!==null&&(R=zc(y,T),R!=null&&P.push(Kc(y,R,_)))),S)break;y=y.return}0<P.length&&(m=new w(m,I,null,n,h),f.push({event:m,listeners:P}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",w=t==="mouseout"||t==="pointerout",m&&n!==Sg&&(I=n.relatedTarget||n.fromElement)&&(Zi(I)||I[ls]))break e;if((w||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,w?(I=n.relatedTarget||n.toElement,w=d,I=I?Zi(I):null,I!==null&&(S=$o(I),I!==S||I.tag!==5&&I.tag!==6)&&(I=null)):(w=null,I=d),w!==I)){if(P=z_,R="onMouseLeave",T="onMouseEnter",y="mouse",(t==="pointerout"||t==="pointerover")&&(P=B_,R="onPointerLeave",T="onPointerEnter",y="pointer"),S=w==null?m:ma(w),_=I==null?m:ma(I),m=new P(R,y+"leave",w,n,h),m.target=S,m.relatedTarget=_,R=null,Zi(h)===d&&(P=new P(T,y+"enter",I,n,h),P.target=_,P.relatedTarget=S,R=P),S=R,w&&I)t:{for(P=w,T=I,y=0,_=P;_;_=qo(_))y++;for(_=0,R=T;R;R=qo(R))_++;for(;0<y-_;)P=qo(P),y--;for(;0<_-y;)T=qo(T),_--;for(;y--;){if(P===T||T!==null&&P===T.alternate)break t;P=qo(P),T=qo(T)}P=null}else P=null;w!==null&&ew(f,m,w,P,!1),I!==null&&S!==null&&ew(f,S,I,P,!0)}}e:{if(m=d?ma(d):window,w=m.nodeName&&m.nodeName.toLowerCase(),w==="select"||w==="input"&&m.type==="file")var A=Lj;else if(H_(m))if(qT)A=Bj;else{A=zj;var j=Fj}else(w=m.nodeName)&&w.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(A=Uj);if(A&&(A=A(t,d))){HT(f,A,n,h);break e}j&&j(t,m,d),t==="focusout"&&(j=m._wrapperState)&&j.controlled&&m.type==="number"&&_g(m,"number",m.value)}switch(j=d?ma(d):window,t){case"focusin":(H_(j)||j.contentEditable==="true")&&(fa=j,jg=d,_c=null);break;case"focusout":_c=jg=fa=null;break;case"mousedown":Dg=!0;break;case"contextmenu":case"mouseup":case"dragend":Dg=!1,J_(f,n,h);break;case"selectionchange":if(Hj)break;case"keydown":case"keyup":J_(f,n,h)}var x;if(_v)e:{switch(t){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else ha?GT(t,n)&&(v="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(v="onCompositionStart");v&&(BT&&n.locale!=="ko"&&(ha||v!=="onCompositionStart"?v==="onCompositionEnd"&&ha&&(x=UT()):(qs=h,yv="value"in qs?qs.value:qs.textContent,ha=!0)),j=zh(d,v),0<j.length&&(v=new U_(v,t,null,n,h),f.push({event:v,listeners:j}),x?v.data=x:(x=WT(n),x!==null&&(v.data=x)))),(x=Nj?$j(t,n):Mj(t,n))&&(d=zh(d,"onBeforeInput"),0<d.length&&(h=new U_("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=x))}rS(f,e)})}function Kc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function zh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=zc(t,n),i!=null&&r.unshift(Kc(t,i,s)),i=zc(t,e),i!=null&&r.push(Kc(t,i,s))),t=t.return}return r}function qo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function ew(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,s?(c=zc(n,i),c!=null&&o.unshift(Kc(n,c,a))):s||(c=zc(n,i),c!=null&&o.push(Kc(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Yj=/\r\n?/g,Jj=/\u0000|\uFFFD/g;function tw(t){return(typeof t=="string"?t:""+t).replace(Yj,`
`).replace(Jj,"")}function xd(t,e,n){if(e=tw(e),tw(t)!==e&&n)throw Error(q(425))}function Uh(){}var Ng=null,$g=null;function Mg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Vg=typeof setTimeout=="function"?setTimeout:void 0,Xj=typeof clearTimeout=="function"?clearTimeout:void 0,nw=typeof Promise=="function"?Promise:void 0,Zj=typeof queueMicrotask=="function"?queueMicrotask:typeof nw<"u"?function(t){return nw.resolve(null).then(t).catch(e2)}:Vg;function e2(t){setTimeout(function(){throw t})}function xm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Gc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Gc(e)}function ii(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function rw(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var pl=Math.random().toString(36).slice(2),Dr="__reactFiber$"+pl,Qc="__reactProps$"+pl,ls="__reactContainer$"+pl,Og="__reactEvents$"+pl,t2="__reactListeners$"+pl,n2="__reactHandles$"+pl;function Zi(t){var e=t[Dr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ls]||n[Dr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=rw(t);t!==null;){if(n=t[Dr])return n;t=rw(t)}return e}t=n,n=t.parentNode}return null}function Su(t){return t=t[Dr]||t[ls],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ma(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function Qf(t){return t[Qc]||null}var Lg=[],ga=-1;function Si(t){return{current:t}}function it(t){0>ga||(t.current=Lg[ga],Lg[ga]=null,ga--)}function Ze(t,e){ga++,Lg[ga]=t.current,t.current=e}var xi={},un=Si(xi),Sn=Si(!1),po=xi;function $a(t,e){var n=t.type.contextTypes;if(!n)return xi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function An(t){return t=t.childContextTypes,t!=null}function Bh(){it(Sn),it(un)}function sw(t,e,n){if(un.current!==xi)throw Error(q(168));Ze(un,e),Ze(Sn,n)}function iS(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,FR(t)||"Unknown",s));return mt({},n,r)}function Gh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||xi,po=un.current,Ze(un,t),Ze(Sn,Sn.current),!0}function iw(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=iS(t,e,po),r.__reactInternalMemoizedMergedChildContext=t,it(Sn),it(un),Ze(un,t)):it(Sn),Ze(Sn,n)}var Kr=null,Yf=!1,_m=!1;function oS(t){Kr===null?Kr=[t]:Kr.push(t)}function r2(t){Yf=!0,oS(t)}function Ai(){if(!_m&&Kr!==null){_m=!0;var t=0,e=He;try{var n=Kr;for(He=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Kr=null,Yf=!1}catch(s){throw Kr!==null&&(Kr=Kr.slice(t+1)),RT(fv,Ai),s}finally{He=e,_m=!1}}return null}var ya=[],va=0,Wh=null,Hh=0,Yn=[],Jn=0,mo=null,Jr=1,Xr="";function Bi(t,e){ya[va++]=Hh,ya[va++]=Wh,Wh=t,Hh=e}function aS(t,e,n){Yn[Jn++]=Jr,Yn[Jn++]=Xr,Yn[Jn++]=mo,mo=t;var r=Jr;t=Xr;var s=32-gr(r)-1;r&=~(1<<s),n+=1;var i=32-gr(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Jr=1<<32-gr(e)+s|n<<s|r,Xr=i+t}else Jr=1<<i|n<<s|r,Xr=t}function Iv(t){t.return!==null&&(Bi(t,1),aS(t,1,0))}function Ev(t){for(;t===Wh;)Wh=ya[--va],ya[va]=null,Hh=ya[--va],ya[va]=null;for(;t===mo;)mo=Yn[--Jn],Yn[Jn]=null,Xr=Yn[--Jn],Yn[Jn]=null,Jr=Yn[--Jn],Yn[Jn]=null}var Ln=null,Vn=null,lt=!1,fr=null;function lS(t,e){var n=Xn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ow(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Ln=t,Vn=ii(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Ln=t,Vn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=mo!==null?{id:Jr,overflow:Xr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Xn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Ln=t,Vn=null,!0):!1;default:return!1}}function Fg(t){return(t.mode&1)!==0&&(t.flags&128)===0}function zg(t){if(lt){var e=Vn;if(e){var n=e;if(!ow(t,e)){if(Fg(t))throw Error(q(418));e=ii(n.nextSibling);var r=Ln;e&&ow(t,e)?lS(r,n):(t.flags=t.flags&-4097|2,lt=!1,Ln=t)}}else{if(Fg(t))throw Error(q(418));t.flags=t.flags&-4097|2,lt=!1,Ln=t}}}function aw(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Ln=t}function _d(t){if(t!==Ln)return!1;if(!lt)return aw(t),lt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Mg(t.type,t.memoizedProps)),e&&(e=Vn)){if(Fg(t))throw cS(),Error(q(418));for(;e;)lS(t,e),e=ii(e.nextSibling)}if(aw(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Vn=ii(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Vn=null}}else Vn=Ln?ii(t.stateNode.nextSibling):null;return!0}function cS(){for(var t=Vn;t;)t=ii(t.nextSibling)}function Ma(){Vn=Ln=null,lt=!1}function Tv(t){fr===null?fr=[t]:fr.push(t)}var s2=gs.ReactCurrentBatchConfig;function Ql(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function wd(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function lw(t){var e=t._init;return e(t._payload)}function uS(t){function e(T,y){if(t){var _=T.deletions;_===null?(T.deletions=[y],T.flags|=16):_.push(y)}}function n(T,y){if(!t)return null;for(;y!==null;)e(T,y),y=y.sibling;return null}function r(T,y){for(T=new Map;y!==null;)y.key!==null?T.set(y.key,y):T.set(y.index,y),y=y.sibling;return T}function s(T,y){return T=ci(T,y),T.index=0,T.sibling=null,T}function i(T,y,_){return T.index=_,t?(_=T.alternate,_!==null?(_=_.index,_<y?(T.flags|=2,y):_):(T.flags|=2,y)):(T.flags|=1048576,y)}function o(T){return t&&T.alternate===null&&(T.flags|=2),T}function a(T,y,_,R){return y===null||y.tag!==6?(y=bm(_,T.mode,R),y.return=T,y):(y=s(y,_),y.return=T,y)}function c(T,y,_,R){var A=_.type;return A===da?h(T,y,_.props.children,R,_.key):y!==null&&(y.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Os&&lw(A)===y.type)?(R=s(y,_.props),R.ref=Ql(T,y,_),R.return=T,R):(R=dh(_.type,_.key,_.props,null,T.mode,R),R.ref=Ql(T,y,_),R.return=T,R)}function d(T,y,_,R){return y===null||y.tag!==4||y.stateNode.containerInfo!==_.containerInfo||y.stateNode.implementation!==_.implementation?(y=Pm(_,T.mode,R),y.return=T,y):(y=s(y,_.children||[]),y.return=T,y)}function h(T,y,_,R,A){return y===null||y.tag!==7?(y=lo(_,T.mode,R,A),y.return=T,y):(y=s(y,_),y.return=T,y)}function f(T,y,_){if(typeof y=="string"&&y!==""||typeof y=="number")return y=bm(""+y,T.mode,_),y.return=T,y;if(typeof y=="object"&&y!==null){switch(y.$$typeof){case ud:return _=dh(y.type,y.key,y.props,null,T.mode,_),_.ref=Ql(T,null,y),_.return=T,_;case ua:return y=Pm(y,T.mode,_),y.return=T,y;case Os:var R=y._init;return f(T,R(y._payload),_)}if(oc(y)||Gl(y))return y=lo(y,T.mode,_,null),y.return=T,y;wd(T,y)}return null}function m(T,y,_,R){var A=y!==null?y.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return A!==null?null:a(T,y,""+_,R);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ud:return _.key===A?c(T,y,_,R):null;case ua:return _.key===A?d(T,y,_,R):null;case Os:return A=_._init,m(T,y,A(_._payload),R)}if(oc(_)||Gl(_))return A!==null?null:h(T,y,_,R,null);wd(T,_)}return null}function w(T,y,_,R,A){if(typeof R=="string"&&R!==""||typeof R=="number")return T=T.get(_)||null,a(y,T,""+R,A);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case ud:return T=T.get(R.key===null?_:R.key)||null,c(y,T,R,A);case ua:return T=T.get(R.key===null?_:R.key)||null,d(y,T,R,A);case Os:var j=R._init;return w(T,y,_,j(R._payload),A)}if(oc(R)||Gl(R))return T=T.get(_)||null,h(y,T,R,A,null);wd(y,R)}return null}function I(T,y,_,R){for(var A=null,j=null,x=y,v=y=0,E=null;x!==null&&v<_.length;v++){x.index>v?(E=x,x=null):E=x.sibling;var b=m(T,x,_[v],R);if(b===null){x===null&&(x=E);break}t&&x&&b.alternate===null&&e(T,x),y=i(b,y,v),j===null?A=b:j.sibling=b,j=b,x=E}if(v===_.length)return n(T,x),lt&&Bi(T,v),A;if(x===null){for(;v<_.length;v++)x=f(T,_[v],R),x!==null&&(y=i(x,y,v),j===null?A=x:j.sibling=x,j=x);return lt&&Bi(T,v),A}for(x=r(T,x);v<_.length;v++)E=w(x,T,v,_[v],R),E!==null&&(t&&E.alternate!==null&&x.delete(E.key===null?v:E.key),y=i(E,y,v),j===null?A=E:j.sibling=E,j=E);return t&&x.forEach(function(D){return e(T,D)}),lt&&Bi(T,v),A}function P(T,y,_,R){var A=Gl(_);if(typeof A!="function")throw Error(q(150));if(_=A.call(_),_==null)throw Error(q(151));for(var j=A=null,x=y,v=y=0,E=null,b=_.next();x!==null&&!b.done;v++,b=_.next()){x.index>v?(E=x,x=null):E=x.sibling;var D=m(T,x,b.value,R);if(D===null){x===null&&(x=E);break}t&&x&&D.alternate===null&&e(T,x),y=i(D,y,v),j===null?A=D:j.sibling=D,j=D,x=E}if(b.done)return n(T,x),lt&&Bi(T,v),A;if(x===null){for(;!b.done;v++,b=_.next())b=f(T,b.value,R),b!==null&&(y=i(b,y,v),j===null?A=b:j.sibling=b,j=b);return lt&&Bi(T,v),A}for(x=r(T,x);!b.done;v++,b=_.next())b=w(x,T,v,b.value,R),b!==null&&(t&&b.alternate!==null&&x.delete(b.key===null?v:b.key),y=i(b,y,v),j===null?A=b:j.sibling=b,j=b);return t&&x.forEach(function(N){return e(T,N)}),lt&&Bi(T,v),A}function S(T,y,_,R){if(typeof _=="object"&&_!==null&&_.type===da&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ud:e:{for(var A=_.key,j=y;j!==null;){if(j.key===A){if(A=_.type,A===da){if(j.tag===7){n(T,j.sibling),y=s(j,_.props.children),y.return=T,T=y;break e}}else if(j.elementType===A||typeof A=="object"&&A!==null&&A.$$typeof===Os&&lw(A)===j.type){n(T,j.sibling),y=s(j,_.props),y.ref=Ql(T,j,_),y.return=T,T=y;break e}n(T,j);break}else e(T,j);j=j.sibling}_.type===da?(y=lo(_.props.children,T.mode,R,_.key),y.return=T,T=y):(R=dh(_.type,_.key,_.props,null,T.mode,R),R.ref=Ql(T,y,_),R.return=T,T=R)}return o(T);case ua:e:{for(j=_.key;y!==null;){if(y.key===j)if(y.tag===4&&y.stateNode.containerInfo===_.containerInfo&&y.stateNode.implementation===_.implementation){n(T,y.sibling),y=s(y,_.children||[]),y.return=T,T=y;break e}else{n(T,y);break}else e(T,y);y=y.sibling}y=Pm(_,T.mode,R),y.return=T,T=y}return o(T);case Os:return j=_._init,S(T,y,j(_._payload),R)}if(oc(_))return I(T,y,_,R);if(Gl(_))return P(T,y,_,R);wd(T,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,y!==null&&y.tag===6?(n(T,y.sibling),y=s(y,_),y.return=T,T=y):(n(T,y),y=bm(_,T.mode,R),y.return=T,T=y),o(T)):n(T,y)}return S}var Va=uS(!0),dS=uS(!1),qh=Si(null),Kh=null,xa=null,Sv=null;function Av(){Sv=xa=Kh=null}function bv(t){var e=qh.current;it(qh),t._currentValue=e}function Ug(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Pa(t,e){Kh=t,Sv=xa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(wn=!0),t.firstContext=null)}function tr(t){var e=t._currentValue;if(Sv!==t)if(t={context:t,memoizedValue:e,next:null},xa===null){if(Kh===null)throw Error(q(308));xa=t,Kh.dependencies={lanes:0,firstContext:t}}else xa=xa.next=t;return e}var eo=null;function Pv(t){eo===null?eo=[t]:eo.push(t)}function hS(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Pv(e)):(n.next=s.next,s.next=n),e.interleaved=n,cs(t,r)}function cs(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ls=!1;function Cv(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function fS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function ns(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function oi(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ne&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,cs(t,n)}return s=r.interleaved,s===null?(e.next=e,Pv(r)):(e.next=s.next,s.next=e),r.interleaved=e,cs(t,n)}function ih(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,pv(t,n)}}function cw(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Qh(t,e,n,r){var s=t.updateQueue;Ls=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var c=a,d=c.next;c.next=null,o===null?i=d:o.next=d,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;o=0,h=d=c=null,a=i;do{var m=a.lane,w=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:w,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var I=t,P=a;switch(m=e,w=n,P.tag){case 1:if(I=P.payload,typeof I=="function"){f=I.call(w,f,m);break e}f=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=P.payload,m=typeof I=="function"?I.call(w,f,m):I,m==null)break e;f=mt({},f,m);break e;case 2:Ls=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else w={eventTime:w,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=w,c=f):h=h.next=w,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);yo|=o,t.lanes=o,t.memoizedState=f}}function uw(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var Au={},Lr=Si(Au),Yc=Si(Au),Jc=Si(Au);function to(t){if(t===Au)throw Error(q(174));return t}function kv(t,e){switch(Ze(Jc,e),Ze(Yc,t),Ze(Lr,Au),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ig(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ig(e,t)}it(Lr),Ze(Lr,e)}function Oa(){it(Lr),it(Yc),it(Jc)}function pS(t){to(Jc.current);var e=to(Lr.current),n=Ig(e,t.type);e!==n&&(Ze(Yc,t),Ze(Lr,n))}function Rv(t){Yc.current===t&&(it(Lr),it(Yc))}var ut=Si(0);function Yh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var wm=[];function jv(){for(var t=0;t<wm.length;t++)wm[t]._workInProgressVersionPrimary=null;wm.length=0}var oh=gs.ReactCurrentDispatcher,Im=gs.ReactCurrentBatchConfig,go=0,pt=null,jt=null,Lt=null,Jh=!1,wc=!1,Xc=0,i2=0;function en(){throw Error(q(321))}function Dv(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_r(t[n],e[n]))return!1;return!0}function Nv(t,e,n,r,s,i){if(go=i,pt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,oh.current=t===null||t.memoizedState===null?c2:u2,t=n(r,s),wc){i=0;do{if(wc=!1,Xc=0,25<=i)throw Error(q(301));i+=1,Lt=jt=null,e.updateQueue=null,oh.current=d2,t=n(r,s)}while(wc)}if(oh.current=Xh,e=jt!==null&&jt.next!==null,go=0,Lt=jt=pt=null,Jh=!1,e)throw Error(q(300));return t}function $v(){var t=Xc!==0;return Xc=0,t}function Cr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Lt===null?pt.memoizedState=Lt=t:Lt=Lt.next=t,Lt}function nr(){if(jt===null){var t=pt.alternate;t=t!==null?t.memoizedState:null}else t=jt.next;var e=Lt===null?pt.memoizedState:Lt.next;if(e!==null)Lt=e,jt=t;else{if(t===null)throw Error(q(310));jt=t,t={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},Lt===null?pt.memoizedState=Lt=t:Lt=Lt.next=t}return Lt}function Zc(t,e){return typeof e=="function"?e(t):e}function Em(t){var e=nr(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=jt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,c=null,d=i;do{var h=d.lane;if((go&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=f,o=r):c=c.next=f,pt.lanes|=h,yo|=h}d=d.next}while(d!==null&&d!==i);c===null?o=r:c.next=a,_r(r,e.memoizedState)||(wn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,pt.lanes|=i,yo|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Tm(t){var e=nr(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);_r(i,e.memoizedState)||(wn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function mS(){}function gS(t,e){var n=pt,r=nr(),s=e(),i=!_r(r.memoizedState,s);if(i&&(r.memoizedState=s,wn=!0),r=r.queue,Mv(xS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||Lt!==null&&Lt.memoizedState.tag&1){if(n.flags|=2048,eu(9,vS.bind(null,n,r,s,e),void 0,null),Ut===null)throw Error(q(349));go&30||yS(n,e,s)}return s}function yS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=pt.updateQueue,e===null?(e={lastEffect:null,stores:null},pt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function vS(t,e,n,r){e.value=n,e.getSnapshot=r,_S(e)&&wS(t)}function xS(t,e,n){return n(function(){_S(e)&&wS(t)})}function _S(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_r(t,n)}catch{return!0}}function wS(t){var e=cs(t,1);e!==null&&yr(e,t,1,-1)}function dw(t){var e=Cr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Zc,lastRenderedState:t},e.queue=t,t=t.dispatch=l2.bind(null,pt,t),[e.memoizedState,t]}function eu(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=pt.updateQueue,e===null?(e={lastEffect:null,stores:null},pt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function IS(){return nr().memoizedState}function ah(t,e,n,r){var s=Cr();pt.flags|=t,s.memoizedState=eu(1|e,n,void 0,r===void 0?null:r)}function Jf(t,e,n,r){var s=nr();r=r===void 0?null:r;var i=void 0;if(jt!==null){var o=jt.memoizedState;if(i=o.destroy,r!==null&&Dv(r,o.deps)){s.memoizedState=eu(e,n,i,r);return}}pt.flags|=t,s.memoizedState=eu(1|e,n,i,r)}function hw(t,e){return ah(8390656,8,t,e)}function Mv(t,e){return Jf(2048,8,t,e)}function ES(t,e){return Jf(4,2,t,e)}function TS(t,e){return Jf(4,4,t,e)}function SS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function AS(t,e,n){return n=n!=null?n.concat([t]):null,Jf(4,4,SS.bind(null,e,t),n)}function Vv(){}function bS(t,e){var n=nr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Dv(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function PS(t,e){var n=nr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Dv(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function CS(t,e,n){return go&21?(_r(n,e)||(n=NT(),pt.lanes|=n,yo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,wn=!0),t.memoizedState=n)}function o2(t,e){var n=He;He=n!==0&&4>n?n:4,t(!0);var r=Im.transition;Im.transition={};try{t(!1),e()}finally{He=n,Im.transition=r}}function kS(){return nr().memoizedState}function a2(t,e,n){var r=li(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},RS(t))jS(e,n);else if(n=hS(t,e,n,r),n!==null){var s=yn();yr(n,t,r,s),DS(n,e,r)}}function l2(t,e,n){var r=li(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(RS(t))jS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,_r(a,o)){var c=e.interleaved;c===null?(s.next=s,Pv(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=hS(t,e,s,r),n!==null&&(s=yn(),yr(n,t,r,s),DS(n,e,r))}}function RS(t){var e=t.alternate;return t===pt||e!==null&&e===pt}function jS(t,e){wc=Jh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function DS(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,pv(t,n)}}var Xh={readContext:tr,useCallback:en,useContext:en,useEffect:en,useImperativeHandle:en,useInsertionEffect:en,useLayoutEffect:en,useMemo:en,useReducer:en,useRef:en,useState:en,useDebugValue:en,useDeferredValue:en,useTransition:en,useMutableSource:en,useSyncExternalStore:en,useId:en,unstable_isNewReconciler:!1},c2={readContext:tr,useCallback:function(t,e){return Cr().memoizedState=[t,e===void 0?null:e],t},useContext:tr,useEffect:hw,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,ah(4194308,4,SS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ah(4194308,4,t,e)},useInsertionEffect:function(t,e){return ah(4,2,t,e)},useMemo:function(t,e){var n=Cr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Cr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=a2.bind(null,pt,t),[r.memoizedState,t]},useRef:function(t){var e=Cr();return t={current:t},e.memoizedState=t},useState:dw,useDebugValue:Vv,useDeferredValue:function(t){return Cr().memoizedState=t},useTransition:function(){var t=dw(!1),e=t[0];return t=o2.bind(null,t[1]),Cr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=pt,s=Cr();if(lt){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),Ut===null)throw Error(q(349));go&30||yS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,hw(xS.bind(null,r,i,t),[t]),r.flags|=2048,eu(9,vS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Cr(),e=Ut.identifierPrefix;if(lt){var n=Xr,r=Jr;n=(r&~(1<<32-gr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Xc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=i2++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},u2={readContext:tr,useCallback:bS,useContext:tr,useEffect:Mv,useImperativeHandle:AS,useInsertionEffect:ES,useLayoutEffect:TS,useMemo:PS,useReducer:Em,useRef:IS,useState:function(){return Em(Zc)},useDebugValue:Vv,useDeferredValue:function(t){var e=nr();return CS(e,jt.memoizedState,t)},useTransition:function(){var t=Em(Zc)[0],e=nr().memoizedState;return[t,e]},useMutableSource:mS,useSyncExternalStore:gS,useId:kS,unstable_isNewReconciler:!1},d2={readContext:tr,useCallback:bS,useContext:tr,useEffect:Mv,useImperativeHandle:AS,useInsertionEffect:ES,useLayoutEffect:TS,useMemo:PS,useReducer:Tm,useRef:IS,useState:function(){return Tm(Zc)},useDebugValue:Vv,useDeferredValue:function(t){var e=nr();return jt===null?e.memoizedState=t:CS(e,jt.memoizedState,t)},useTransition:function(){var t=Tm(Zc)[0],e=nr().memoizedState;return[t,e]},useMutableSource:mS,useSyncExternalStore:gS,useId:kS,unstable_isNewReconciler:!1};function cr(t,e){if(t&&t.defaultProps){e=mt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:mt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Xf={isMounted:function(t){return(t=t._reactInternals)?$o(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=yn(),s=li(t),i=ns(r,s);i.payload=e,n!=null&&(i.callback=n),e=oi(t,i,s),e!==null&&(yr(e,t,s,r),ih(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=yn(),s=li(t),i=ns(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=oi(t,i,s),e!==null&&(yr(e,t,s,r),ih(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=yn(),r=li(t),s=ns(n,r);s.tag=2,e!=null&&(s.callback=e),e=oi(t,s,r),e!==null&&(yr(e,t,r,n),ih(e,t,r))}};function fw(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Hc(n,r)||!Hc(s,i):!0}function NS(t,e,n){var r=!1,s=xi,i=e.contextType;return typeof i=="object"&&i!==null?i=tr(i):(s=An(e)?po:un.current,r=e.contextTypes,i=(r=r!=null)?$a(t,s):xi),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Xf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function pw(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Xf.enqueueReplaceState(e,e.state,null)}function Gg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Cv(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=tr(i):(i=An(e)?po:un.current,s.context=$a(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Bg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Xf.enqueueReplaceState(s,s.state,null),Qh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function La(t,e){try{var n="",r=e;do n+=LR(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Sm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Wg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var h2=typeof WeakMap=="function"?WeakMap:Map;function $S(t,e,n){n=ns(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){ef||(ef=!0,ty=r),Wg(t,e)},n}function MS(t,e,n){n=ns(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){Wg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Wg(t,e),typeof r!="function"&&(ai===null?ai=new Set([this]):ai.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function mw(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new h2;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=A2.bind(null,t,e,n),e.then(t,t))}function gw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function yw(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=ns(-1,1),e.tag=2,oi(n,e,1))),n.lanes|=1),t)}var f2=gs.ReactCurrentOwner,wn=!1;function fn(t,e,n,r){e.child=t===null?dS(e,null,n,r):Va(e,t.child,n,r)}function vw(t,e,n,r,s){n=n.render;var i=e.ref;return Pa(e,s),r=Nv(t,e,n,r,i,s),n=$v(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,us(t,e,s)):(lt&&n&&Iv(e),e.flags|=1,fn(t,e,r,s),e.child)}function xw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Wv(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,VS(t,e,i,r,s)):(t=dh(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Hc,n(o,r)&&t.ref===e.ref)return us(t,e,s)}return e.flags|=1,t=ci(i,r),t.ref=e.ref,t.return=e,e.child=t}function VS(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Hc(i,r)&&t.ref===e.ref)if(wn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(wn=!0);else return e.lanes=t.lanes,us(t,e,s)}return Hg(t,e,n,r,s)}function OS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ze(wa,Dn),Dn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ze(wa,Dn),Dn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ze(wa,Dn),Dn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Ze(wa,Dn),Dn|=r;return fn(t,e,s,n),e.child}function LS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Hg(t,e,n,r,s){var i=An(n)?po:un.current;return i=$a(e,i),Pa(e,s),n=Nv(t,e,n,r,i,s),r=$v(),t!==null&&!wn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,us(t,e,s)):(lt&&r&&Iv(e),e.flags|=1,fn(t,e,n,s),e.child)}function _w(t,e,n,r,s){if(An(n)){var i=!0;Gh(e)}else i=!1;if(Pa(e,s),e.stateNode===null)lh(t,e),NS(e,n,r),Gg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=tr(d):(d=An(n)?po:un.current,d=$a(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==d)&&pw(e,o,r,d),Ls=!1;var m=e.memoizedState;o.state=m,Qh(e,r,o,s),c=e.memoizedState,a!==r||m!==c||Sn.current||Ls?(typeof h=="function"&&(Bg(e,n,h,r),c=e.memoizedState),(a=Ls||fw(e,n,a,r,m,c,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,fS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:cr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=tr(c):(c=An(n)?po:un.current,c=$a(e,c));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==c)&&pw(e,o,r,c),Ls=!1,m=e.memoizedState,o.state=m,Qh(e,r,o,s);var I=e.memoizedState;a!==f||m!==I||Sn.current||Ls?(typeof w=="function"&&(Bg(e,n,w,r),I=e.memoizedState),(d=Ls||fw(e,n,d,r,m,I,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,I,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,I,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=I),o.props=r,o.state=I,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return qg(t,e,n,r,i,s)}function qg(t,e,n,r,s,i){LS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&iw(e,n,!1),us(t,e,i);r=e.stateNode,f2.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Va(e,t.child,null,i),e.child=Va(e,null,a,i)):fn(t,e,a,i),e.memoizedState=r.state,s&&iw(e,n,!0),e.child}function FS(t){var e=t.stateNode;e.pendingContext?sw(t,e.pendingContext,e.pendingContext!==e.context):e.context&&sw(t,e.context,!1),kv(t,e.containerInfo)}function ww(t,e,n,r,s){return Ma(),Tv(s),e.flags|=256,fn(t,e,n,r),e.child}var Kg={dehydrated:null,treeContext:null,retryLane:0};function Qg(t){return{baseLanes:t,cachePool:null,transitions:null}}function zS(t,e,n){var r=e.pendingProps,s=ut.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Ze(ut,s&1),t===null)return zg(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=tp(o,r,0,null),t=lo(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Qg(n),e.memoizedState=Kg,t):Ov(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return p2(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=ci(s,c),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=ci(a,i):(i=lo(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Qg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Kg,r}return i=t.child,t=i.sibling,r=ci(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Ov(t,e){return e=tp({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Id(t,e,n,r){return r!==null&&Tv(r),Va(e,t.child,null,n),t=Ov(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function p2(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Sm(Error(q(422))),Id(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=tp({mode:"visible",children:r.children},s,0,null),i=lo(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Va(e,t.child,null,o),e.child.memoizedState=Qg(o),e.memoizedState=Kg,i);if(!(e.mode&1))return Id(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(q(419)),r=Sm(i,r,void 0),Id(t,e,o,r)}if(a=(o&t.childLanes)!==0,wn||a){if(r=Ut,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,cs(t,s),yr(r,t,s,-1))}return Gv(),r=Sm(Error(q(421))),Id(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=b2.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Vn=ii(s.nextSibling),Ln=e,lt=!0,fr=null,t!==null&&(Yn[Jn++]=Jr,Yn[Jn++]=Xr,Yn[Jn++]=mo,Jr=t.id,Xr=t.overflow,mo=e),e=Ov(e,r.children),e.flags|=4096,e)}function Iw(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Ug(t.return,e,n)}function Am(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function US(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(fn(t,e,r.children,n),r=ut.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Iw(t,n,e);else if(t.tag===19)Iw(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Ze(ut,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Yh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Am(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Yh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Am(e,!0,n,null,i);break;case"together":Am(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function lh(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function us(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),yo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=ci(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ci(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function m2(t,e,n){switch(e.tag){case 3:FS(e),Ma();break;case 5:pS(e);break;case 1:An(e.type)&&Gh(e);break;case 4:kv(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Ze(qh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Ze(ut,ut.current&1),e.flags|=128,null):n&e.child.childLanes?zS(t,e,n):(Ze(ut,ut.current&1),t=us(t,e,n),t!==null?t.sibling:null);Ze(ut,ut.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return US(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ze(ut,ut.current),r)break;return null;case 22:case 23:return e.lanes=0,OS(t,e,n)}return us(t,e,n)}var BS,Yg,GS,WS;BS=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Yg=function(){};GS=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,to(Lr.current);var i=null;switch(n){case"input":s=vg(t,s),r=vg(t,r),i=[];break;case"select":s=mt({},s,{value:void 0}),r=mt({},r,{value:void 0}),i=[];break;case"textarea":s=wg(t,s),r=wg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Uh)}Eg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Lc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var c=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Lc.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&rt("scroll",t),i||a===c||(i=[])):(i=i||[]).push(d,c))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};WS=function(t,e,n,r){n!==r&&(e.flags|=4)};function Yl(t,e){if(!lt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function tn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function g2(t,e,n){var r=e.pendingProps;switch(Ev(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(e),null;case 1:return An(e.type)&&Bh(),tn(e),null;case 3:return r=e.stateNode,Oa(),it(Sn),it(un),jv(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(_d(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,fr!==null&&(sy(fr),fr=null))),Yg(t,e),tn(e),null;case 5:Rv(e);var s=to(Jc.current);if(n=e.type,t!==null&&e.stateNode!=null)GS(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return tn(e),null}if(t=to(Lr.current),_d(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Dr]=e,r[Qc]=i,t=(e.mode&1)!==0,n){case"dialog":rt("cancel",r),rt("close",r);break;case"iframe":case"object":case"embed":rt("load",r);break;case"video":case"audio":for(s=0;s<lc.length;s++)rt(lc[s],r);break;case"source":rt("error",r);break;case"img":case"image":case"link":rt("error",r),rt("load",r);break;case"details":rt("toggle",r);break;case"input":R_(r,i),rt("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},rt("invalid",r);break;case"textarea":D_(r,i),rt("invalid",r)}Eg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&xd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&xd(r.textContent,a,t),s=["children",""+a]):Lc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&rt("scroll",r)}switch(n){case"input":dd(r),j_(r,i,!0);break;case"textarea":dd(r),N_(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Uh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=xT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Dr]=e,t[Qc]=r,BS(t,e,!1,!1),e.stateNode=t;e:{switch(o=Tg(n,r),n){case"dialog":rt("cancel",t),rt("close",t),s=r;break;case"iframe":case"object":case"embed":rt("load",t),s=r;break;case"video":case"audio":for(s=0;s<lc.length;s++)rt(lc[s],t);s=r;break;case"source":rt("error",t),s=r;break;case"img":case"image":case"link":rt("error",t),rt("load",t),s=r;break;case"details":rt("toggle",t),s=r;break;case"input":R_(t,r),s=vg(t,r),rt("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=mt({},r,{value:void 0}),rt("invalid",t);break;case"textarea":D_(t,r),s=wg(t,r),rt("invalid",t);break;default:s=r}Eg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?IT(t,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&_T(t,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Fc(t,c):typeof c=="number"&&Fc(t,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Lc.hasOwnProperty(i)?c!=null&&i==="onScroll"&&rt("scroll",t):c!=null&&lv(t,i,c,o))}switch(n){case"input":dd(t),j_(t,r,!1);break;case"textarea":dd(t),N_(t);break;case"option":r.value!=null&&t.setAttribute("value",""+vi(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?Ta(t,!!r.multiple,i,!1):r.defaultValue!=null&&Ta(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Uh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return tn(e),null;case 6:if(t&&e.stateNode!=null)WS(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=to(Jc.current),to(Lr.current),_d(e)){if(r=e.stateNode,n=e.memoizedProps,r[Dr]=e,(i=r.nodeValue!==n)&&(t=Ln,t!==null))switch(t.tag){case 3:xd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&xd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Dr]=e,e.stateNode=r}return tn(e),null;case 13:if(it(ut),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(lt&&Vn!==null&&e.mode&1&&!(e.flags&128))cS(),Ma(),e.flags|=98560,i=!1;else if(i=_d(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[Dr]=e}else Ma(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;tn(e),i=!1}else fr!==null&&(sy(fr),fr=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ut.current&1?Nt===0&&(Nt=3):Gv())),e.updateQueue!==null&&(e.flags|=4),tn(e),null);case 4:return Oa(),Yg(t,e),t===null&&qc(e.stateNode.containerInfo),tn(e),null;case 10:return bv(e.type._context),tn(e),null;case 17:return An(e.type)&&Bh(),tn(e),null;case 19:if(it(ut),i=e.memoizedState,i===null)return tn(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Yl(i,!1);else{if(Nt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Yh(t),o!==null){for(e.flags|=128,Yl(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ze(ut,ut.current&1|2),e.child}t=t.sibling}i.tail!==null&&_t()>Fa&&(e.flags|=128,r=!0,Yl(i,!1),e.lanes=4194304)}else{if(!r)if(t=Yh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Yl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!lt)return tn(e),null}else 2*_t()-i.renderingStartTime>Fa&&n!==1073741824&&(e.flags|=128,r=!0,Yl(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=_t(),e.sibling=null,n=ut.current,Ze(ut,r?n&1|2:n&1),e):(tn(e),null);case 22:case 23:return Bv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Dn&1073741824&&(tn(e),e.subtreeFlags&6&&(e.flags|=8192)):tn(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function y2(t,e){switch(Ev(e),e.tag){case 1:return An(e.type)&&Bh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Oa(),it(Sn),it(un),jv(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Rv(e),null;case 13:if(it(ut),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));Ma()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return it(ut),null;case 4:return Oa(),null;case 10:return bv(e.type._context),null;case 22:case 23:return Bv(),null;case 24:return null;default:return null}}var Ed=!1,on=!1,v2=typeof WeakSet=="function"?WeakSet:Set,se=null;function _a(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){vt(t,e,r)}else n.current=null}function Jg(t,e,n){try{n()}catch(r){vt(t,e,r)}}var Ew=!1;function x2(t,e){if(Ng=Lh,t=YT(),wv(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var w;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(c=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(w=f.firstChild)!==null;)m=f,f=w;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(c=o),(w=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=w}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for($g={focusedElem:t,selectionRange:n},Lh=!1,se=e;se!==null;)if(e=se,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,se=t;else for(;se!==null;){e=se;try{var I=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(I!==null){var P=I.memoizedProps,S=I.memoizedState,T=e.stateNode,y=T.getSnapshotBeforeUpdate(e.elementType===e.type?P:cr(e.type,P),S);T.__reactInternalSnapshotBeforeUpdate=y}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(R){vt(e,e.return,R)}if(t=e.sibling,t!==null){t.return=e.return,se=t;break}se=e.return}return I=Ew,Ew=!1,I}function Ic(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Jg(e,n,i)}s=s.next}while(s!==r)}}function Zf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Xg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function HS(t){var e=t.alternate;e!==null&&(t.alternate=null,HS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Dr],delete e[Qc],delete e[Og],delete e[t2],delete e[n2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function qS(t){return t.tag===5||t.tag===3||t.tag===4}function Tw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||qS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Zg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Uh));else if(r!==4&&(t=t.child,t!==null))for(Zg(t,e,n),t=t.sibling;t!==null;)Zg(t,e,n),t=t.sibling}function ey(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(ey(t,e,n),t=t.sibling;t!==null;)ey(t,e,n),t=t.sibling}var Ht=null,ur=!1;function js(t,e,n){for(n=n.child;n!==null;)KS(t,e,n),n=n.sibling}function KS(t,e,n){if(Or&&typeof Or.onCommitFiberUnmount=="function")try{Or.onCommitFiberUnmount(Wf,n)}catch{}switch(n.tag){case 5:on||_a(n,e);case 6:var r=Ht,s=ur;Ht=null,js(t,e,n),Ht=r,ur=s,Ht!==null&&(ur?(t=Ht,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ht.removeChild(n.stateNode));break;case 18:Ht!==null&&(ur?(t=Ht,n=n.stateNode,t.nodeType===8?xm(t.parentNode,n):t.nodeType===1&&xm(t,n),Gc(t)):xm(Ht,n.stateNode));break;case 4:r=Ht,s=ur,Ht=n.stateNode.containerInfo,ur=!0,js(t,e,n),Ht=r,ur=s;break;case 0:case 11:case 14:case 15:if(!on&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Jg(n,e,o),s=s.next}while(s!==r)}js(t,e,n);break;case 1:if(!on&&(_a(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){vt(n,e,a)}js(t,e,n);break;case 21:js(t,e,n);break;case 22:n.mode&1?(on=(r=on)||n.memoizedState!==null,js(t,e,n),on=r):js(t,e,n);break;default:js(t,e,n)}}function Sw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new v2),e.forEach(function(r){var s=P2.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function or(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ht=a.stateNode,ur=!1;break e;case 3:Ht=a.stateNode.containerInfo,ur=!0;break e;case 4:Ht=a.stateNode.containerInfo,ur=!0;break e}a=a.return}if(Ht===null)throw Error(q(160));KS(i,o,s),Ht=null,ur=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){vt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)QS(e,t),e=e.sibling}function QS(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(or(e,t),br(t),r&4){try{Ic(3,t,t.return),Zf(3,t)}catch(P){vt(t,t.return,P)}try{Ic(5,t,t.return)}catch(P){vt(t,t.return,P)}}break;case 1:or(e,t),br(t),r&512&&n!==null&&_a(n,n.return);break;case 5:if(or(e,t),br(t),r&512&&n!==null&&_a(n,n.return),t.flags&32){var s=t.stateNode;try{Fc(s,"")}catch(P){vt(t,t.return,P)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&yT(s,i),Tg(a,o);var d=Tg(a,i);for(o=0;o<c.length;o+=2){var h=c[o],f=c[o+1];h==="style"?IT(s,f):h==="dangerouslySetInnerHTML"?_T(s,f):h==="children"?Fc(s,f):lv(s,h,f,d)}switch(a){case"input":xg(s,i);break;case"textarea":vT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?Ta(s,!!i.multiple,w,!1):m!==!!i.multiple&&(i.defaultValue!=null?Ta(s,!!i.multiple,i.defaultValue,!0):Ta(s,!!i.multiple,i.multiple?[]:"",!1))}s[Qc]=i}catch(P){vt(t,t.return,P)}}break;case 6:if(or(e,t),br(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(P){vt(t,t.return,P)}}break;case 3:if(or(e,t),br(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Gc(e.containerInfo)}catch(P){vt(t,t.return,P)}break;case 4:or(e,t),br(t);break;case 13:or(e,t),br(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(zv=_t())),r&4&&Sw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(on=(d=on)||h,or(e,t),on=d):or(e,t),br(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(se=t,h=t.child;h!==null;){for(f=se=h;se!==null;){switch(m=se,w=m.child,m.tag){case 0:case 11:case 14:case 15:Ic(4,m,m.return);break;case 1:_a(m,m.return);var I=m.stateNode;if(typeof I.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,I.props=e.memoizedProps,I.state=e.memoizedState,I.componentWillUnmount()}catch(P){vt(r,n,P)}}break;case 5:_a(m,m.return);break;case 22:if(m.memoizedState!==null){bw(f);continue}}w!==null?(w.return=m,se=w):bw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,c=f.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=wT("display",o))}catch(P){vt(t,t.return,P)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(P){vt(t,t.return,P)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:or(e,t),br(t),r&4&&Sw(t);break;case 21:break;default:or(e,t),br(t)}}function br(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(qS(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Fc(s,""),r.flags&=-33);var i=Tw(t);ey(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Tw(t);Zg(t,a,o);break;default:throw Error(q(161))}}catch(c){vt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function _2(t,e,n){se=t,YS(t)}function YS(t,e,n){for(var r=(t.mode&1)!==0;se!==null;){var s=se,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||Ed;if(!o){var a=s.alternate,c=a!==null&&a.memoizedState!==null||on;a=Ed;var d=on;if(Ed=o,(on=c)&&!d)for(se=s;se!==null;)o=se,c=o.child,o.tag===22&&o.memoizedState!==null?Pw(s):c!==null?(c.return=o,se=c):Pw(s);for(;i!==null;)se=i,YS(i),i=i.sibling;se=s,Ed=a,on=d}Aw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,se=i):Aw(t)}}function Aw(t){for(;se!==null;){var e=se;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:on||Zf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!on)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:cr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&uw(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}uw(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Gc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}on||e.flags&512&&Xg(e)}catch(m){vt(e,e.return,m)}}if(e===t){se=null;break}if(n=e.sibling,n!==null){n.return=e.return,se=n;break}se=e.return}}function bw(t){for(;se!==null;){var e=se;if(e===t){se=null;break}var n=e.sibling;if(n!==null){n.return=e.return,se=n;break}se=e.return}}function Pw(t){for(;se!==null;){var e=se;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Zf(4,e)}catch(c){vt(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(c){vt(e,s,c)}}var i=e.return;try{Xg(e)}catch(c){vt(e,i,c)}break;case 5:var o=e.return;try{Xg(e)}catch(c){vt(e,o,c)}}}catch(c){vt(e,e.return,c)}if(e===t){se=null;break}var a=e.sibling;if(a!==null){a.return=e.return,se=a;break}se=e.return}}var w2=Math.ceil,Zh=gs.ReactCurrentDispatcher,Lv=gs.ReactCurrentOwner,Zn=gs.ReactCurrentBatchConfig,Ne=0,Ut=null,Ct=null,Yt=0,Dn=0,wa=Si(0),Nt=0,tu=null,yo=0,ep=0,Fv=0,Ec=null,_n=null,zv=0,Fa=1/0,Hr=null,ef=!1,ty=null,ai=null,Td=!1,Ks=null,tf=0,Tc=0,ny=null,ch=-1,uh=0;function yn(){return Ne&6?_t():ch!==-1?ch:ch=_t()}function li(t){return t.mode&1?Ne&2&&Yt!==0?Yt&-Yt:s2.transition!==null?(uh===0&&(uh=NT()),uh):(t=He,t!==0||(t=window.event,t=t===void 0?16:zT(t.type)),t):1}function yr(t,e,n,r){if(50<Tc)throw Tc=0,ny=null,Error(q(185));Eu(t,n,r),(!(Ne&2)||t!==Ut)&&(t===Ut&&(!(Ne&2)&&(ep|=n),Nt===4&&Us(t,Yt)),bn(t,r),n===1&&Ne===0&&!(e.mode&1)&&(Fa=_t()+500,Yf&&Ai()))}function bn(t,e){var n=t.callbackNode;sj(t,e);var r=Oh(t,t===Ut?Yt:0);if(r===0)n!==null&&V_(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&V_(n),e===1)t.tag===0?r2(Cw.bind(null,t)):oS(Cw.bind(null,t)),Zj(function(){!(Ne&6)&&Ai()}),n=null;else{switch($T(r)){case 1:n=fv;break;case 4:n=jT;break;case 16:n=Vh;break;case 536870912:n=DT;break;default:n=Vh}n=sA(n,JS.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function JS(t,e){if(ch=-1,uh=0,Ne&6)throw Error(q(327));var n=t.callbackNode;if(Ca()&&t.callbackNode!==n)return null;var r=Oh(t,t===Ut?Yt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=nf(t,r);else{e=r;var s=Ne;Ne|=2;var i=ZS();(Ut!==t||Yt!==e)&&(Hr=null,Fa=_t()+500,ao(t,e));do try{T2();break}catch(a){XS(t,a)}while(!0);Av(),Zh.current=i,Ne=s,Ct!==null?e=0:(Ut=null,Yt=0,e=Nt)}if(e!==0){if(e===2&&(s=Cg(t),s!==0&&(r=s,e=ry(t,s))),e===1)throw n=tu,ao(t,0),Us(t,r),bn(t,_t()),n;if(e===6)Us(t,r);else{if(s=t.current.alternate,!(r&30)&&!I2(s)&&(e=nf(t,r),e===2&&(i=Cg(t),i!==0&&(r=i,e=ry(t,i))),e===1))throw n=tu,ao(t,0),Us(t,r),bn(t,_t()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Gi(t,_n,Hr);break;case 3:if(Us(t,r),(r&130023424)===r&&(e=zv+500-_t(),10<e)){if(Oh(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){yn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Vg(Gi.bind(null,t,_n,Hr),e);break}Gi(t,_n,Hr);break;case 4:if(Us(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-gr(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=_t()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*w2(r/1960))-r,10<r){t.timeoutHandle=Vg(Gi.bind(null,t,_n,Hr),r);break}Gi(t,_n,Hr);break;case 5:Gi(t,_n,Hr);break;default:throw Error(q(329))}}}return bn(t,_t()),t.callbackNode===n?JS.bind(null,t):null}function ry(t,e){var n=Ec;return t.current.memoizedState.isDehydrated&&(ao(t,e).flags|=256),t=nf(t,e),t!==2&&(e=_n,_n=n,e!==null&&sy(e)),t}function sy(t){_n===null?_n=t:_n.push.apply(_n,t)}function I2(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!_r(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Us(t,e){for(e&=~Fv,e&=~ep,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gr(e),r=1<<n;t[n]=-1,e&=~r}}function Cw(t){if(Ne&6)throw Error(q(327));Ca();var e=Oh(t,0);if(!(e&1))return bn(t,_t()),null;var n=nf(t,e);if(t.tag!==0&&n===2){var r=Cg(t);r!==0&&(e=r,n=ry(t,r))}if(n===1)throw n=tu,ao(t,0),Us(t,e),bn(t,_t()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Gi(t,_n,Hr),bn(t,_t()),null}function Uv(t,e){var n=Ne;Ne|=1;try{return t(e)}finally{Ne=n,Ne===0&&(Fa=_t()+500,Yf&&Ai())}}function vo(t){Ks!==null&&Ks.tag===0&&!(Ne&6)&&Ca();var e=Ne;Ne|=1;var n=Zn.transition,r=He;try{if(Zn.transition=null,He=1,t)return t()}finally{He=r,Zn.transition=n,Ne=e,!(Ne&6)&&Ai()}}function Bv(){Dn=wa.current,it(wa)}function ao(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Xj(n)),Ct!==null)for(n=Ct.return;n!==null;){var r=n;switch(Ev(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Bh();break;case 3:Oa(),it(Sn),it(un),jv();break;case 5:Rv(r);break;case 4:Oa();break;case 13:it(ut);break;case 19:it(ut);break;case 10:bv(r.type._context);break;case 22:case 23:Bv()}n=n.return}if(Ut=t,Ct=t=ci(t.current,null),Yt=Dn=e,Nt=0,tu=null,Fv=ep=yo=0,_n=Ec=null,eo!==null){for(e=0;e<eo.length;e++)if(n=eo[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}eo=null}return t}function XS(t,e){do{var n=Ct;try{if(Av(),oh.current=Xh,Jh){for(var r=pt.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Jh=!1}if(go=0,Lt=jt=pt=null,wc=!1,Xc=0,Lv.current=null,n===null||n.return===null){Nt=1,tu=e,Ct=null;break}e:{var i=t,o=n.return,a=n,c=e;if(e=Yt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=gw(o);if(w!==null){w.flags&=-257,yw(w,o,a,i,e),w.mode&1&&mw(i,d,e),e=w,c=d;var I=e.updateQueue;if(I===null){var P=new Set;P.add(c),e.updateQueue=P}else I.add(c);break e}else{if(!(e&1)){mw(i,d,e),Gv();break e}c=Error(q(426))}}else if(lt&&a.mode&1){var S=gw(o);if(S!==null){!(S.flags&65536)&&(S.flags|=256),yw(S,o,a,i,e),Tv(La(c,a));break e}}i=c=La(c,a),Nt!==4&&(Nt=2),Ec===null?Ec=[i]:Ec.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var T=$S(i,c,e);cw(i,T);break e;case 1:a=c;var y=i.type,_=i.stateNode;if(!(i.flags&128)&&(typeof y.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(ai===null||!ai.has(_)))){i.flags|=65536,e&=-e,i.lanes|=e;var R=MS(i,a,e);cw(i,R);break e}}i=i.return}while(i!==null)}tA(n)}catch(A){e=A,Ct===n&&n!==null&&(Ct=n=n.return);continue}break}while(!0)}function ZS(){var t=Zh.current;return Zh.current=Xh,t===null?Xh:t}function Gv(){(Nt===0||Nt===3||Nt===2)&&(Nt=4),Ut===null||!(yo&268435455)&&!(ep&268435455)||Us(Ut,Yt)}function nf(t,e){var n=Ne;Ne|=2;var r=ZS();(Ut!==t||Yt!==e)&&(Hr=null,ao(t,e));do try{E2();break}catch(s){XS(t,s)}while(!0);if(Av(),Ne=n,Zh.current=r,Ct!==null)throw Error(q(261));return Ut=null,Yt=0,Nt}function E2(){for(;Ct!==null;)eA(Ct)}function T2(){for(;Ct!==null&&!QR();)eA(Ct)}function eA(t){var e=rA(t.alternate,t,Dn);t.memoizedProps=t.pendingProps,e===null?tA(t):Ct=e,Lv.current=null}function tA(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=y2(n,e),n!==null){n.flags&=32767,Ct=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Nt=6,Ct=null;return}}else if(n=g2(n,e,Dn),n!==null){Ct=n;return}if(e=e.sibling,e!==null){Ct=e;return}Ct=e=t}while(e!==null);Nt===0&&(Nt=5)}function Gi(t,e,n){var r=He,s=Zn.transition;try{Zn.transition=null,He=1,S2(t,e,n,r)}finally{Zn.transition=s,He=r}return null}function S2(t,e,n,r){do Ca();while(Ks!==null);if(Ne&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(ij(t,i),t===Ut&&(Ct=Ut=null,Yt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Td||(Td=!0,sA(Vh,function(){return Ca(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Zn.transition,Zn.transition=null;var o=He;He=1;var a=Ne;Ne|=4,Lv.current=null,x2(t,n),QS(n,t),Wj($g),Lh=!!Ng,$g=Ng=null,t.current=n,_2(n),YR(),Ne=a,He=o,Zn.transition=i}else t.current=n;if(Td&&(Td=!1,Ks=t,tf=s),i=t.pendingLanes,i===0&&(ai=null),ZR(n.stateNode),bn(t,_t()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(ef)throw ef=!1,t=ty,ty=null,t;return tf&1&&t.tag!==0&&Ca(),i=t.pendingLanes,i&1?t===ny?Tc++:(Tc=0,ny=t):Tc=0,Ai(),null}function Ca(){if(Ks!==null){var t=$T(tf),e=Zn.transition,n=He;try{if(Zn.transition=null,He=16>t?16:t,Ks===null)var r=!1;else{if(t=Ks,Ks=null,tf=0,Ne&6)throw Error(q(331));var s=Ne;for(Ne|=4,se=t.current;se!==null;){var i=se,o=i.child;if(se.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(se=d;se!==null;){var h=se;switch(h.tag){case 0:case 11:case 15:Ic(8,h,i)}var f=h.child;if(f!==null)f.return=h,se=f;else for(;se!==null;){h=se;var m=h.sibling,w=h.return;if(HS(h),h===d){se=null;break}if(m!==null){m.return=w,se=m;break}se=w}}}var I=i.alternate;if(I!==null){var P=I.child;if(P!==null){I.child=null;do{var S=P.sibling;P.sibling=null,P=S}while(P!==null)}}se=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,se=o;else e:for(;se!==null;){if(i=se,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ic(9,i,i.return)}var T=i.sibling;if(T!==null){T.return=i.return,se=T;break e}se=i.return}}var y=t.current;for(se=y;se!==null;){o=se;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,se=_;else e:for(o=y;se!==null;){if(a=se,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Zf(9,a)}}catch(A){vt(a,a.return,A)}if(a===o){se=null;break e}var R=a.sibling;if(R!==null){R.return=a.return,se=R;break e}se=a.return}}if(Ne=s,Ai(),Or&&typeof Or.onPostCommitFiberRoot=="function")try{Or.onPostCommitFiberRoot(Wf,t)}catch{}r=!0}return r}finally{He=n,Zn.transition=e}}return!1}function kw(t,e,n){e=La(n,e),e=$S(t,e,1),t=oi(t,e,1),e=yn(),t!==null&&(Eu(t,1,e),bn(t,e))}function vt(t,e,n){if(t.tag===3)kw(t,t,n);else for(;e!==null;){if(e.tag===3){kw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ai===null||!ai.has(r))){t=La(n,t),t=MS(e,t,1),e=oi(e,t,1),t=yn(),e!==null&&(Eu(e,1,t),bn(e,t));break}}e=e.return}}function A2(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=yn(),t.pingedLanes|=t.suspendedLanes&n,Ut===t&&(Yt&n)===n&&(Nt===4||Nt===3&&(Yt&130023424)===Yt&&500>_t()-zv?ao(t,0):Fv|=n),bn(t,e)}function nA(t,e){e===0&&(t.mode&1?(e=pd,pd<<=1,!(pd&130023424)&&(pd=4194304)):e=1);var n=yn();t=cs(t,e),t!==null&&(Eu(t,e,n),bn(t,n))}function b2(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),nA(t,n)}function P2(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),nA(t,n)}var rA;rA=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Sn.current)wn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return wn=!1,m2(t,e,n);wn=!!(t.flags&131072)}else wn=!1,lt&&e.flags&1048576&&aS(e,Hh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;lh(t,e),t=e.pendingProps;var s=$a(e,un.current);Pa(e,n),s=Nv(null,e,r,t,s,n);var i=$v();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,An(r)?(i=!0,Gh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Cv(e),s.updater=Xf,e.stateNode=s,s._reactInternals=e,Gg(e,r,t,n),e=qg(null,e,r,!0,i,n)):(e.tag=0,lt&&i&&Iv(e),fn(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(lh(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=k2(r),t=cr(r,t),s){case 0:e=Hg(null,e,r,t,n);break e;case 1:e=_w(null,e,r,t,n);break e;case 11:e=vw(null,e,r,t,n);break e;case 14:e=xw(null,e,r,cr(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:cr(r,s),Hg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:cr(r,s),_w(t,e,r,s,n);case 3:e:{if(FS(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,fS(t,e),Qh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=La(Error(q(423)),e),e=ww(t,e,r,n,s);break e}else if(r!==s){s=La(Error(q(424)),e),e=ww(t,e,r,n,s);break e}else for(Vn=ii(e.stateNode.containerInfo.firstChild),Ln=e,lt=!0,fr=null,n=dS(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ma(),r===s){e=us(t,e,n);break e}fn(t,e,r,n)}e=e.child}return e;case 5:return pS(e),t===null&&zg(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Mg(r,s)?o=null:i!==null&&Mg(r,i)&&(e.flags|=32),LS(t,e),fn(t,e,o,n),e.child;case 6:return t===null&&zg(e),null;case 13:return zS(t,e,n);case 4:return kv(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Va(e,null,r,n):fn(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:cr(r,s),vw(t,e,r,s,n);case 7:return fn(t,e,e.pendingProps,n),e.child;case 8:return fn(t,e,e.pendingProps.children,n),e.child;case 12:return fn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Ze(qh,r._currentValue),r._currentValue=o,i!==null)if(_r(i.value,o)){if(i.children===s.children&&!Sn.current){e=us(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=ns(-1,n&-n),c.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Ug(i.return,n,e),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(q(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Ug(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}fn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,Pa(e,n),s=tr(s),r=r(s),e.flags|=1,fn(t,e,r,n),e.child;case 14:return r=e.type,s=cr(r,e.pendingProps),s=cr(r.type,s),xw(t,e,r,s,n);case 15:return VS(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:cr(r,s),lh(t,e),e.tag=1,An(r)?(t=!0,Gh(e)):t=!1,Pa(e,n),NS(e,r,s),Gg(e,r,s,n),qg(null,e,r,!0,t,n);case 19:return US(t,e,n);case 22:return OS(t,e,n)}throw Error(q(156,e.tag))};function sA(t,e){return RT(t,e)}function C2(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Xn(t,e,n,r){return new C2(t,e,n,r)}function Wv(t){return t=t.prototype,!(!t||!t.isReactComponent)}function k2(t){if(typeof t=="function")return Wv(t)?1:0;if(t!=null){if(t=t.$$typeof,t===uv)return 11;if(t===dv)return 14}return 2}function ci(t,e){var n=t.alternate;return n===null?(n=Xn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function dh(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Wv(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case da:return lo(n.children,s,i,e);case cv:o=8,s|=8;break;case pg:return t=Xn(12,n,e,s|2),t.elementType=pg,t.lanes=i,t;case mg:return t=Xn(13,n,e,s),t.elementType=mg,t.lanes=i,t;case gg:return t=Xn(19,n,e,s),t.elementType=gg,t.lanes=i,t;case pT:return tp(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case hT:o=10;break e;case fT:o=9;break e;case uv:o=11;break e;case dv:o=14;break e;case Os:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=Xn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function lo(t,e,n,r){return t=Xn(7,t,r,e),t.lanes=n,t}function tp(t,e,n,r){return t=Xn(22,t,r,e),t.elementType=pT,t.lanes=n,t.stateNode={isHidden:!1},t}function bm(t,e,n){return t=Xn(6,t,null,e),t.lanes=n,t}function Pm(t,e,n){return e=Xn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function R2(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lm(0),this.expirationTimes=lm(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lm(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Hv(t,e,n,r,s,i,o,a,c){return t=new R2(t,e,n,a,c),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Xn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cv(i),t}function j2(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:ua,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function iA(t){if(!t)return xi;t=t._reactInternals;e:{if($o(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(An(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(An(n))return iS(t,n,e)}return e}function oA(t,e,n,r,s,i,o,a,c){return t=Hv(n,r,!0,t,s,i,o,a,c),t.context=iA(null),n=t.current,r=yn(),s=li(n),i=ns(r,s),i.callback=e??null,oi(n,i,s),t.current.lanes=s,Eu(t,s,r),bn(t,r),t}function np(t,e,n,r){var s=e.current,i=yn(),o=li(s);return n=iA(n),e.context===null?e.context=n:e.pendingContext=n,e=ns(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=oi(s,e,o),t!==null&&(yr(t,s,o,i),ih(t,s,o)),o}function rf(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Rw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function qv(t,e){Rw(t,e),(t=t.alternate)&&Rw(t,e)}function D2(){return null}var aA=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kv(t){this._internalRoot=t}rp.prototype.render=Kv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));np(t,e,null,null)};rp.prototype.unmount=Kv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;vo(function(){np(null,t,null,null)}),e[ls]=null}};function rp(t){this._internalRoot=t}rp.prototype.unstable_scheduleHydration=function(t){if(t){var e=OT();t={blockedOn:null,target:t,priority:e};for(var n=0;n<zs.length&&e!==0&&e<zs[n].priority;n++);zs.splice(n,0,t),n===0&&FT(t)}};function Qv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function sp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function jw(){}function N2(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=rf(o);i.call(d)}}var o=oA(e,r,t,0,null,!1,!1,"",jw);return t._reactRootContainer=o,t[ls]=o.current,qc(t.nodeType===8?t.parentNode:t),vo(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=rf(c);a.call(d)}}var c=Hv(t,0,!1,null,null,!1,!1,"",jw);return t._reactRootContainer=c,t[ls]=c.current,qc(t.nodeType===8?t.parentNode:t),vo(function(){np(e,c,n,r)}),c}function ip(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var c=rf(o);a.call(c)}}np(e,o,t,s)}else o=N2(n,e,t,s,r);return rf(o)}MT=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ac(e.pendingLanes);n!==0&&(pv(e,n|1),bn(e,_t()),!(Ne&6)&&(Fa=_t()+500,Ai()))}break;case 13:vo(function(){var r=cs(t,1);if(r!==null){var s=yn();yr(r,t,1,s)}}),qv(t,1)}};mv=function(t){if(t.tag===13){var e=cs(t,134217728);if(e!==null){var n=yn();yr(e,t,134217728,n)}qv(t,134217728)}};VT=function(t){if(t.tag===13){var e=li(t),n=cs(t,e);if(n!==null){var r=yn();yr(n,t,e,r)}qv(t,e)}};OT=function(){return He};LT=function(t,e){var n=He;try{return He=t,e()}finally{He=n}};Ag=function(t,e,n){switch(e){case"input":if(xg(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Qf(r);if(!s)throw Error(q(90));gT(r),xg(r,s)}}}break;case"textarea":vT(t,n);break;case"select":e=n.value,e!=null&&Ta(t,!!n.multiple,e,!1)}};ST=Uv;AT=vo;var $2={usingClientEntryPoint:!1,Events:[Su,ma,Qf,ET,TT,Uv]},Jl={findFiberByHostInstance:Zi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},M2={bundleType:Jl.bundleType,version:Jl.version,rendererPackageName:Jl.rendererPackageName,rendererConfig:Jl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:gs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=CT(t),t===null?null:t.stateNode},findFiberByHostInstance:Jl.findFiberByHostInstance||D2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sd.isDisabled&&Sd.supportsFiber)try{Wf=Sd.inject(M2),Or=Sd}catch{}}Bn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$2;Bn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qv(e))throw Error(q(200));return j2(t,e,null,n)};Bn.createRoot=function(t,e){if(!Qv(t))throw Error(q(299));var n=!1,r="",s=aA;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Hv(t,1,!1,null,null,n,!1,r,s),t[ls]=e.current,qc(t.nodeType===8?t.parentNode:t),new Kv(e)};Bn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=CT(e),t=t===null?null:t.stateNode,t};Bn.flushSync=function(t){return vo(t)};Bn.hydrate=function(t,e,n){if(!sp(e))throw Error(q(200));return ip(null,t,e,!0,n)};Bn.hydrateRoot=function(t,e,n){if(!Qv(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=aA;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=oA(e,null,t,1,n??null,s,!1,i,o),t[ls]=e.current,qc(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new rp(e)};Bn.render=function(t,e,n){if(!sp(e))throw Error(q(200));return ip(null,t,e,!1,n)};Bn.unmountComponentAtNode=function(t){if(!sp(t))throw Error(q(40));return t._reactRootContainer?(vo(function(){ip(null,null,t,!1,function(){t._reactRootContainer=null,t[ls]=null})}),!0):!1};Bn.unstable_batchedUpdates=Uv;Bn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!sp(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return ip(t,e,n,!1,r)};Bn.version="18.3.1-next-f1338f8080-20240426";function lA(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(lA)}catch(t){console.error(t)}}lA(),lT.exports=Bn;var V2=lT.exports,Dw=V2;hg.createRoot=Dw.createRoot,hg.hydrateRoot=Dw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function nu(){return nu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},nu.apply(this,arguments)}var Qs;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Qs||(Qs={}));const Nw="popstate";function O2(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return iy("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:sf(s)}return F2(e,n,null,t)}function It(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Yv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function L2(){return Math.random().toString(36).substr(2,8)}function $w(t,e){return{usr:t.state,key:t.key,idx:e}}function iy(t,e,n,r){return n===void 0&&(n=null),nu({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?ml(e):e,{state:n,key:e&&e.key||r||L2()})}function sf(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function ml(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function F2(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Qs.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(nu({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Qs.Pop;let S=h(),T=S==null?null:S-d;d=S,c&&c({action:a,location:P.location,delta:T})}function m(S,T){a=Qs.Push;let y=iy(P.location,S,T);d=h()+1;let _=$w(y,d),R=P.createHref(y);try{o.pushState(_,"",R)}catch(A){if(A instanceof DOMException&&A.name==="DataCloneError")throw A;s.location.assign(R)}i&&c&&c({action:a,location:P.location,delta:1})}function w(S,T){a=Qs.Replace;let y=iy(P.location,S,T);d=h();let _=$w(y,d),R=P.createHref(y);o.replaceState(_,"",R),i&&c&&c({action:a,location:P.location,delta:0})}function I(S){let T=s.location.origin!=="null"?s.location.origin:s.location.href,y=typeof S=="string"?S:sf(S);return y=y.replace(/ $/,"%20"),It(T,"No window.location.(origin|href) available to create URL for href: "+y),new URL(y,T)}let P={get action(){return a},get location(){return t(s,o)},listen(S){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(Nw,f),c=S,()=>{s.removeEventListener(Nw,f),c=null}},createHref(S){return e(s,S)},createURL:I,encodeLocation(S){let T=I(S);return{pathname:T.pathname,search:T.search,hash:T.hash}},push:m,replace:w,go(S){return o.go(S)}};return P}var Mw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Mw||(Mw={}));function z2(t,e,n){return n===void 0&&(n="/"),U2(t,e,n)}function U2(t,e,n,r){let s=typeof e=="string"?ml(e):e,i=Jv(s.pathname||"/",n);if(i==null)return null;let o=cA(t);B2(o);let a=null;for(let c=0;a==null&&c<o.length;++c){let d=tD(i);a=X2(o[c],d)}return a}function cA(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let c={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};c.relativePath.startsWith("/")&&(It(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=ui([r,c.relativePath]),h=n.concat(c);i.children&&i.children.length>0&&(It(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),cA(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:Y2(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let c of uA(i.path))s(i,o,c)}),e}function uA(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=uA(r.join("/")),a=[];return a.push(...o.map(c=>c===""?i:[i,c].join("/"))),s&&a.push(...o),a.map(c=>t.startsWith("/")&&c===""?"/":c)}function B2(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:J2(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const G2=/^:[\w-]+$/,W2=3,H2=2,q2=1,K2=10,Q2=-2,Vw=t=>t==="*";function Y2(t,e){let n=t.split("/"),r=n.length;return n.some(Vw)&&(r+=Q2),e&&(r+=H2),n.filter(s=>!Vw(s)).reduce((s,i)=>s+(G2.test(i)?W2:i===""?q2:K2),r)}function J2(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function X2(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=Z2({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:ui([i,f.pathname]),pathnameBase:oD(ui([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=ui([i,f.pathnameBase]))}return o}function Z2(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=eD(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:w}=h;if(m==="*"){let P=a[f]||"";o=i.slice(0,i.length-P.length).replace(/(.)\/+$/,"$1")}const I=a[f];return w&&!I?d[m]=void 0:d[m]=(I||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function eD(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Yv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function tD(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Yv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Jv(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const nD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,rD=t=>nD.test(t);function sD(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?ml(t):t,i;if(n)if(rD(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Yv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=Ow(n.substring(1),"/"):i=Ow(n,e)}else i=e;return{pathname:i,search:aD(r),hash:lD(s)}}function Ow(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Cm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function iD(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Xv(t,e){let n=iD(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Zv(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=ml(t):(s=nu({},t),It(!s.pathname||!s.pathname.includes("?"),Cm("?","pathname","search",s)),It(!s.pathname||!s.pathname.includes("#"),Cm("#","pathname","hash",s)),It(!s.search||!s.search.includes("#"),Cm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let c=sD(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const ui=t=>t.join("/").replace(/\/\/+/g,"/"),oD=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),aD=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,lD=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function cD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const dA=["post","put","patch","delete"];new Set(dA);const uD=["get",...dA];new Set(uD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ru(){return ru=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},ru.apply(this,arguments)}const ex=M.createContext(null),dD=M.createContext(null),bi=M.createContext(null),bu=M.createContext(null),ys=M.createContext({outlet:null,matches:[],isDataRoute:!1}),hA=M.createContext(null);function hD(t,e){let{relative:n}=e===void 0?{}:e;gl()||It(!1);let{basename:r,navigator:s}=M.useContext(bi),{hash:i,pathname:o,search:a}=pA(t,{relative:n}),c=o;return r!=="/"&&(c=o==="/"?r:ui([r,o])),s.createHref({pathname:c,search:a,hash:i})}function gl(){return M.useContext(bu)!=null}function Mo(){return gl()||It(!1),M.useContext(bu).location}function fD(){return M.useContext(bu).navigationType}function fA(t){M.useContext(bi).static||M.useLayoutEffect(t)}function Pi(){let{isDataRoute:t}=M.useContext(ys);return t?AD():pD()}function pD(){gl()||It(!1);let t=M.useContext(ex),{basename:e,future:n,navigator:r}=M.useContext(bi),{matches:s}=M.useContext(ys),{pathname:i}=Mo(),o=JSON.stringify(Xv(s,n.v7_relativeSplatPath)),a=M.useRef(!1);return fA(()=>{a.current=!0}),M.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=Zv(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:ui([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function op(){let{matches:t}=M.useContext(ys),e=t[t.length-1];return e?e.params:{}}function pA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=M.useContext(bi),{matches:s}=M.useContext(ys),{pathname:i}=Mo(),o=JSON.stringify(Xv(s,r.v7_relativeSplatPath));return M.useMemo(()=>Zv(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function mD(t,e){return gD(t,e)}function gD(t,e,n,r){gl()||It(!1);let{navigator:s}=M.useContext(bi),{matches:i}=M.useContext(ys),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Mo(),h;if(e){var f;let S=typeof e=="string"?ml(e):e;c==="/"||(f=S.pathname)!=null&&f.startsWith(c)||It(!1),h=S}else h=d;let m=h.pathname||"/",w=m;if(c!=="/"){let S=c.replace(/^\//,"").split("/");w="/"+m.replace(/^\//,"").split("/").slice(S.length).join("/")}let I=z2(t,{pathname:w}),P=wD(I&&I.map(S=>Object.assign({},S,{params:Object.assign({},a,S.params),pathname:ui([c,s.encodeLocation?s.encodeLocation(S.pathname).pathname:S.pathname]),pathnameBase:S.pathnameBase==="/"?c:ui([c,s.encodeLocation?s.encodeLocation(S.pathnameBase).pathname:S.pathnameBase])})),i,n,r);return e&&P?M.createElement(bu.Provider,{value:{location:ru({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Qs.Pop}},P):P}function yD(){let t=SD(),e=cD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},e),n?M.createElement("pre",{style:s},n):null,null)}const vD=M.createElement(yD,null);class xD extends M.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?M.createElement(ys.Provider,{value:this.props.routeContext},M.createElement(hA.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function _D(t){let{routeContext:e,match:n,children:r}=t,s=M.useContext(ex);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),M.createElement(ys.Provider,{value:e},r)}function wD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||It(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:w}=n,I=f.route.loader&&m[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||I){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let w,I=!1,P=null,S=null;n&&(w=a&&f.route.id?a[f.route.id]:void 0,P=f.route.errorElement||vD,c&&(d<0&&m===0?(bD("route-fallback"),I=!0,S=null):d===m&&(I=!0,S=f.route.hydrateFallbackElement||null)));let T=e.concat(o.slice(0,m+1)),y=()=>{let _;return w?_=P:I?_=S:f.route.Component?_=M.createElement(f.route.Component,null):f.route.element?_=f.route.element:_=h,M.createElement(_D,{match:f,routeContext:{outlet:h,matches:T,isDataRoute:n!=null},children:_})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?M.createElement(xD,{location:n.location,revalidation:n.revalidation,component:P,error:w,children:y(),routeContext:{outlet:null,matches:T,isDataRoute:!0}}):y()},null)}var mA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(mA||{}),gA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(gA||{});function ID(t){let e=M.useContext(ex);return e||It(!1),e}function ED(t){let e=M.useContext(dD);return e||It(!1),e}function TD(t){let e=M.useContext(ys);return e||It(!1),e}function yA(t){let e=TD(),n=e.matches[e.matches.length-1];return n.route.id||It(!1),n.route.id}function SD(){var t;let e=M.useContext(hA),n=ED(),r=yA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function AD(){let{router:t}=ID(mA.UseNavigateStable),e=yA(gA.UseNavigateStable),n=M.useRef(!1);return fA(()=>{n.current=!0}),M.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,ru({fromRouteId:e},i)))},[t,e])}const Lw={};function bD(t,e,n){Lw[t]||(Lw[t]=!0)}function PD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function CD(t){let{to:e,replace:n,state:r,relative:s}=t;gl()||It(!1);let{future:i,static:o}=M.useContext(bi),{matches:a}=M.useContext(ys),{pathname:c}=Mo(),d=Pi(),h=Zv(e,Xv(a,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(h);return M.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function hn(t){It(!1)}function kD(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Qs.Pop,navigator:i,static:o=!1,future:a}=t;gl()&&It(!1);let c=e.replace(/^\/*/,"/"),d=M.useMemo(()=>({basename:c,navigator:i,static:o,future:ru({v7_relativeSplatPath:!1},a)}),[c,a,i,o]);typeof r=="string"&&(r=ml(r));let{pathname:h="/",search:f="",hash:m="",state:w=null,key:I="default"}=r,P=M.useMemo(()=>{let S=Jv(h,c);return S==null?null:{location:{pathname:S,search:f,hash:m,state:w,key:I},navigationType:s}},[c,h,f,m,w,I,s]);return P==null?null:M.createElement(bi.Provider,{value:d},M.createElement(bu.Provider,{children:n,value:P}))}function RD(t){let{children:e,location:n}=t;return mD(oy(e),n)}new Promise(()=>{});function oy(t,e){e===void 0&&(e=[]);let n=[];return M.Children.forEach(t,(r,s)=>{if(!M.isValidElement(r))return;let i=[...e,s];if(r.type===M.Fragment){n.push.apply(n,oy(r.props.children,i));return}r.type!==hn&&It(!1),!r.props.index||!r.props.children||It(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=oy(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ay(){return ay=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},ay.apply(this,arguments)}function jD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function DD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function ND(t,e){return t.button===0&&(!e||e==="_self")&&!DD(t)}const $D=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],MD="6";try{window.__reactRouterVersion=MD}catch{}const VD="startTransition",Fw=AR[VD];function OD(t){let{basename:e,children:n,future:r,window:s}=t,i=M.useRef();i.current==null&&(i.current=O2({window:s,v5Compat:!0}));let o=i.current,[a,c]=M.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=M.useCallback(f=>{d&&Fw?Fw(()=>c(f)):c(f)},[c,d]);return M.useLayoutEffect(()=>o.listen(h),[o,h]),M.useEffect(()=>PD(r),[r]),M.createElement(kD,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const LD=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",FD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,dn=M.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:c,to:d,preventScrollReset:h,viewTransition:f}=e,m=jD(e,$D),{basename:w}=M.useContext(bi),I,P=!1;if(typeof d=="string"&&FD.test(d)&&(I=d,LD))try{let _=new URL(window.location.href),R=d.startsWith("//")?new URL(_.protocol+d):new URL(d),A=Jv(R.pathname,w);R.origin===_.origin&&A!=null?d=A+R.search+R.hash:P=!0}catch{}let S=hD(d,{relative:s}),T=zD(d,{replace:o,state:a,target:c,preventScrollReset:h,relative:s,viewTransition:f});function y(_){r&&r(_),_.defaultPrevented||T(_)}return M.createElement("a",ay({},m,{href:I||S,onClick:P||i?r:y,ref:n,target:c}))});var zw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(zw||(zw={}));var Uw;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Uw||(Uw={}));function zD(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,c=Pi(),d=Mo(),h=pA(t,{relative:o});return M.useCallback(f=>{if(ND(f,n)){f.preventDefault();let m=r!==void 0?r:sf(d)===sf(h);c(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,c,h,r,s,n,t,i,o,a])}var zt=function(){return zt=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},zt.apply(this,arguments)};function za(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var st="-ms-",Sc="-moz-",Ue="-webkit-",vA="comm",ap="rule",tx="decl",UD="@import",xA="@keyframes",BD="@layer",_A=Math.abs,nx=String.fromCharCode,ly=Object.assign;function GD(t,e){return Ft(t,0)^45?(((e<<2^Ft(t,0))<<2^Ft(t,1))<<2^Ft(t,2))<<2^Ft(t,3):0}function wA(t){return t.trim()}function qr(t,e){return(t=e.exec(t))?t[0]:t}function Ae(t,e,n){return t.replace(e,n)}function hh(t,e,n){return t.indexOf(e,n)}function Ft(t,e){return t.charCodeAt(e)|0}function Ua(t,e,n){return t.slice(e,n)}function Rr(t){return t.length}function IA(t){return t.length}function cc(t,e){return e.push(t),t}function WD(t,e){return t.map(e).join("")}function Bw(t,e){return t.filter(function(n){return!qr(n,e)})}var lp=1,Ba=1,EA=0,rr=0,Pt=0,yl="";function cp(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:lp,column:Ba,length:o,return:"",siblings:a}}function Vs(t,e){return ly(cp("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Ko(t){for(;t.root;)t=Vs(t.root,{children:[t]});cc(t,t.siblings)}function HD(){return Pt}function qD(){return Pt=rr>0?Ft(yl,--rr):0,Ba--,Pt===10&&(Ba=1,lp--),Pt}function vr(){return Pt=rr<EA?Ft(yl,rr++):0,Ba++,Pt===10&&(Ba=1,lp++),Pt}function co(){return Ft(yl,rr)}function fh(){return rr}function up(t,e){return Ua(yl,t,e)}function cy(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function KD(t){return lp=Ba=1,EA=Rr(yl=t),rr=0,[]}function QD(t){return yl="",t}function km(t){return wA(up(rr-1,uy(t===91?t+2:t===40?t+1:t)))}function YD(t){for(;(Pt=co())&&Pt<33;)vr();return cy(t)>2||cy(Pt)>3?"":" "}function JD(t,e){for(;--e&&vr()&&!(Pt<48||Pt>102||Pt>57&&Pt<65||Pt>70&&Pt<97););return up(t,fh()+(e<6&&co()==32&&vr()==32))}function uy(t){for(;vr();)switch(Pt){case t:return rr;case 34:case 39:t!==34&&t!==39&&uy(Pt);break;case 40:t===41&&uy(t);break;case 92:vr();break}return rr}function XD(t,e){for(;vr()&&t+Pt!==57;)if(t+Pt===84&&co()===47)break;return"/*"+up(e,rr-1)+"*"+nx(t===47?t:vr())}function ZD(t){for(;!cy(co());)vr();return up(t,rr)}function eN(t){return QD(ph("",null,null,null,[""],t=KD(t),0,[0],t))}function ph(t,e,n,r,s,i,o,a,c){for(var d=0,h=0,f=o,m=0,w=0,I=0,P=1,S=1,T=1,y=0,_="",R=s,A=i,j=r,x=_;S;)switch(I=y,y=vr()){case 40:if(I!=108&&Ft(x,f-1)==58){hh(x+=Ae(km(y),"&","&\f"),"&\f",_A(d?a[d-1]:0))!=-1&&(T=-1);break}case 34:case 39:case 91:x+=km(y);break;case 9:case 10:case 13:case 32:x+=YD(I);break;case 92:x+=JD(fh()-1,7);continue;case 47:switch(co()){case 42:case 47:cc(tN(XD(vr(),fh()),e,n,c),c);break;default:x+="/"}break;case 123*P:a[d++]=Rr(x)*T;case 125*P:case 59:case 0:switch(y){case 0:case 125:S=0;case 59+h:T==-1&&(x=Ae(x,/\f/g,"")),w>0&&Rr(x)-f&&cc(w>32?Ww(x+";",r,n,f-1,c):Ww(Ae(x," ","")+";",r,n,f-2,c),c);break;case 59:x+=";";default:if(cc(j=Gw(x,e,n,d,h,s,a,_,R=[],A=[],f,i),i),y===123)if(h===0)ph(x,e,j,j,R,i,f,a,A);else switch(m===99&&Ft(x,3)===110?100:m){case 100:case 108:case 109:case 115:ph(t,j,j,r&&cc(Gw(t,j,j,0,0,s,a,_,s,R=[],f,A),A),s,A,f,a,r?R:A);break;default:ph(x,j,j,j,[""],A,0,a,A)}}d=h=w=0,P=T=1,_=x="",f=o;break;case 58:f=1+Rr(x),w=I;default:if(P<1){if(y==123)--P;else if(y==125&&P++==0&&qD()==125)continue}switch(x+=nx(y),y*P){case 38:T=h>0?1:(x+="\f",-1);break;case 44:a[d++]=(Rr(x)-1)*T,T=1;break;case 64:co()===45&&(x+=km(vr())),m=co(),h=f=Rr(_=x+=ZD(fh())),y++;break;case 45:I===45&&Rr(x)==2&&(P=0)}}return i}function Gw(t,e,n,r,s,i,o,a,c,d,h,f){for(var m=s-1,w=s===0?i:[""],I=IA(w),P=0,S=0,T=0;P<r;++P)for(var y=0,_=Ua(t,m+1,m=_A(S=o[P])),R=t;y<I;++y)(R=wA(S>0?w[y]+" "+_:Ae(_,/&\f/g,w[y])))&&(c[T++]=R);return cp(t,e,n,s===0?ap:a,c,d,h,f)}function tN(t,e,n,r){return cp(t,e,n,vA,nx(HD()),Ua(t,2,-2),0,r)}function Ww(t,e,n,r,s){return cp(t,e,n,tx,Ua(t,0,r),Ua(t,r+1,-1),r,s)}function TA(t,e,n){switch(GD(t,e)){case 5103:return Ue+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ue+t+t;case 4789:return Sc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ue+t+Sc+t+st+t+t;case 5936:switch(Ft(t,e+11)){case 114:return Ue+t+st+Ae(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ue+t+st+Ae(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ue+t+st+Ae(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ue+t+st+t+t;case 6165:return Ue+t+st+"flex-"+t+t;case 5187:return Ue+t+Ae(t,/(\w+).+(:[^]+)/,Ue+"box-$1$2"+st+"flex-$1$2")+t;case 5443:return Ue+t+st+"flex-item-"+Ae(t,/flex-|-self/g,"")+(qr(t,/flex-|baseline/)?"":st+"grid-row-"+Ae(t,/flex-|-self/g,""))+t;case 4675:return Ue+t+st+"flex-line-pack"+Ae(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ue+t+st+Ae(t,"shrink","negative")+t;case 5292:return Ue+t+st+Ae(t,"basis","preferred-size")+t;case 6060:return Ue+"box-"+Ae(t,"-grow","")+Ue+t+st+Ae(t,"grow","positive")+t;case 4554:return Ue+Ae(t,/([^-])(transform)/g,"$1"+Ue+"$2")+t;case 6187:return Ae(Ae(Ae(t,/(zoom-|grab)/,Ue+"$1"),/(image-set)/,Ue+"$1"),t,"")+t;case 5495:case 3959:return Ae(t,/(image-set\([^]*)/,Ue+"$1$`$1");case 4968:return Ae(Ae(t,/(.+:)(flex-)?(.*)/,Ue+"box-pack:$3"+st+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Ue+t+t;case 4200:if(!qr(t,/flex-|baseline/))return st+"grid-column-align"+Ua(t,e)+t;break;case 2592:case 3360:return st+Ae(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,qr(r.props,/grid-\w+-end/)})?~hh(t+(n=n[e].value),"span",0)?t:st+Ae(t,"-start","")+t+st+"grid-row-span:"+(~hh(n,"span",0)?qr(n,/\d+/):+qr(n,/\d+/)-+qr(t,/\d+/))+";":st+Ae(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return qr(r.props,/grid-\w+-start/)})?t:st+Ae(Ae(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Ae(t,/(.+)-inline(.+)/,Ue+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Rr(t)-1-e>6)switch(Ft(t,e+1)){case 109:if(Ft(t,e+4)!==45)break;case 102:return Ae(t,/(.+:)(.+)-([^]+)/,"$1"+Ue+"$2-$3$1"+Sc+(Ft(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~hh(t,"stretch",0)?TA(Ae(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Ae(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,c,d){return st+s+":"+i+d+(o?st+s+"-span:"+(a?c:+c-+i)+d:"")+t});case 4949:if(Ft(t,e+6)===121)return Ae(t,":",":"+Ue)+t;break;case 6444:switch(Ft(t,Ft(t,14)===45?18:11)){case 120:return Ae(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ue+(Ft(t,14)===45?"inline-":"")+"box$3$1"+Ue+"$2$3$1"+st+"$2box$3")+t;case 100:return Ae(t,":",":"+st)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ae(t,"scroll-","scroll-snap-")+t}return t}function of(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function nN(t,e,n,r){switch(t.type){case BD:if(t.children.length)break;case UD:case tx:return t.return=t.return||t.value;case vA:return"";case xA:return t.return=t.value+"{"+of(t.children,r)+"}";case ap:if(!Rr(t.value=t.props.join(",")))return""}return Rr(n=of(t.children,r))?t.return=t.value+"{"+n+"}":""}function rN(t){var e=IA(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function sN(t){return function(e){e.root||(e=e.return)&&t(e)}}function iN(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case tx:t.return=TA(t.value,t.length,n);return;case xA:return of([Vs(t,{value:Ae(t.value,"@","@"+Ue)})],r);case ap:if(t.length)return WD(n=t.props,function(s){switch(qr(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Ko(Vs(t,{props:[Ae(s,/:(read-\w+)/,":"+Sc+"$1")]})),Ko(Vs(t,{props:[s]})),ly(t,{props:Bw(n,r)});break;case"::placeholder":Ko(Vs(t,{props:[Ae(s,/:(plac\w+)/,":"+Ue+"input-$1")]})),Ko(Vs(t,{props:[Ae(s,/:(plac\w+)/,":"+Sc+"$1")]})),Ko(Vs(t,{props:[Ae(s,/:(plac\w+)/,st+"input-$1")]})),Ko(Vs(t,{props:[s]})),ly(t,{props:Bw(n,r)});break}return""})}}var oN={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},jn={},Ga=typeof process<"u"&&jn!==void 0&&(jn.REACT_APP_SC_ATTR||jn.SC_ATTR)||"data-styled",SA="active",AA="data-styled-version",dp="6.1.19",rx=`/*!sc*/
`,af=typeof window<"u"&&typeof document<"u",aN=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&jn!==void 0&&jn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&jn.REACT_APP_SC_DISABLE_SPEEDY!==""?jn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&jn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&jn!==void 0&&jn.SC_DISABLE_SPEEDY!==void 0&&jn.SC_DISABLE_SPEEDY!==""&&jn.SC_DISABLE_SPEEDY!=="false"&&jn.SC_DISABLE_SPEEDY),lN={},hp=Object.freeze([]),Wa=Object.freeze({});function bA(t,e,n){return n===void 0&&(n=Wa),t.theme!==n.theme&&t.theme||e||n.theme}var PA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),cN=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,uN=/(^-|-$)/g;function Hw(t){return t.replace(cN,"-").replace(uN,"")}var dN=/(a)(d)/gi,Ad=52,qw=function(t){return String.fromCharCode(t+(t>25?39:97))};function dy(t){var e,n="";for(e=Math.abs(t);e>Ad;e=e/Ad|0)n=qw(e%Ad)+n;return(qw(e%Ad)+n).replace(dN,"$1-$2")}var Rm,CA=5381,Ia=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},kA=function(t){return Ia(CA,t)};function sx(t){return dy(kA(t)>>>0)}function hN(t){return t.displayName||t.name||"Component"}function jm(t){return typeof t=="string"&&!0}var RA=typeof Symbol=="function"&&Symbol.for,jA=RA?Symbol.for("react.memo"):60115,fN=RA?Symbol.for("react.forward_ref"):60112,pN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},mN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},DA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},gN=((Rm={})[fN]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Rm[jA]=DA,Rm);function Kw(t){return("type"in(e=t)&&e.type.$$typeof)===jA?DA:"$$typeof"in t?gN[t.$$typeof]:pN;var e}var yN=Object.defineProperty,vN=Object.getOwnPropertyNames,Qw=Object.getOwnPropertySymbols,xN=Object.getOwnPropertyDescriptor,_N=Object.getPrototypeOf,Yw=Object.prototype;function NA(t,e,n){if(typeof e!="string"){if(Yw){var r=_N(e);r&&r!==Yw&&NA(t,r,n)}var s=vN(e);Qw&&(s=s.concat(Qw(e)));for(var i=Kw(t),o=Kw(e),a=0;a<s.length;++a){var c=s[a];if(!(c in mN||n&&n[c]||o&&c in o||i&&c in i)){var d=xN(e,c);try{yN(t,c,d)}catch{}}}}return t}function xo(t){return typeof t=="function"}function ix(t){return typeof t=="object"&&"styledComponentId"in t}function no(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function lf(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function su(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function hy(t,e,n){if(n===void 0&&(n=!1),!n&&!su(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=hy(t[r],e[r]);else if(su(e))for(var r in e)t[r]=hy(t[r],e[r]);return t}function ox(t,e){Object.defineProperty(t,"toString",{value:e})}function _o(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var wN=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw _o(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),c=(o=0,n.length);o<c;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(rx);return n},t}(),mh=new Map,cf=new Map,gh=1,bd=function(t){if(mh.has(t))return mh.get(t);for(;cf.has(gh);)gh++;var e=gh++;return mh.set(t,e),cf.set(e,t),e},IN=function(t,e){gh=e+1,mh.set(t,e),cf.set(e,t)},EN="style[".concat(Ga,"][").concat(AA,'="').concat(dp,'"]'),TN=new RegExp("^".concat(Ga,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),SN=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},AN=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(rx),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var c=a.match(TN);if(c){var d=0|parseInt(c[1],10),h=c[2];d!==0&&(IN(h,d),SN(t,h,c[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},Jw=function(t){for(var e=document.querySelectorAll(EN),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Ga)!==SA&&(AN(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function bN(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var $A=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var c=Array.from(a.querySelectorAll("style[".concat(Ga,"]")));return c[c.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Ga,SA),r.setAttribute(AA,dp);var o=bN();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},PN=function(){function t(e){this.element=$A(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw _o(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),CN=function(){function t(e){this.element=$A(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),kN=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),Xw=af,RN={isServer:!af,useCSSOMInjection:!aN},uf=function(){function t(e,n,r){e===void 0&&(e=Wa),n===void 0&&(n={});var s=this;this.options=zt(zt({},RN),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&af&&Xw&&(Xw=!1,Jw(this)),ox(this,function(){return function(i){for(var o=i.getTag(),a=o.length,c="",d=function(f){var m=function(T){return cf.get(T)}(f);if(m===void 0)return"continue";var w=i.names.get(m),I=o.getGroup(f);if(w===void 0||!w.size||I.length===0)return"continue";var P="".concat(Ga,".g").concat(f,'[id="').concat(m,'"]'),S="";w!==void 0&&w.forEach(function(T){T.length>0&&(S+="".concat(T,","))}),c+="".concat(I).concat(P,'{content:"').concat(S,'"}').concat(rx)},h=0;h<a;h++)d(h);return c}(s)})}return t.registerId=function(e){return bd(e)},t.prototype.rehydrate=function(){!this.server&&af&&Jw(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(zt(zt({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new kN(s):r?new PN(s):new CN(s)}(this.options),new wN(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(bd(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(bd(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(bd(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),jN=/&/g,DN=/^\s*\/\/.*$/gm;function MA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=MA(n.children,e)),n})}function NN(t){var e,n,r,s=Wa,i=s.options,o=i===void 0?Wa:i,a=s.plugins,c=a===void 0?hp:a,d=function(m,w,I){return I.startsWith(n)&&I.endsWith(n)&&I.replaceAll(n,"").length>0?".".concat(e):m},h=c.slice();h.push(function(m){m.type===ap&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(jN,n).replace(r,d))}),o.prefix&&h.push(iN),h.push(nN);var f=function(m,w,I,P){w===void 0&&(w=""),I===void 0&&(I=""),P===void 0&&(P="&"),e=P,n=w,r=new RegExp("\\".concat(n,"\\b"),"g");var S=m.replace(DN,""),T=eN(I||w?"".concat(I," ").concat(w," { ").concat(S," }"):S);o.namespace&&(T=MA(T,o.namespace));var y=[];return of(T,rN(h.concat(sN(function(_){return y.push(_)})))),y};return f.hash=c.length?c.reduce(function(m,w){return w.name||_o(15),Ia(m,w.name)},CA).toString():"",f}var $N=new uf,fy=NN(),VA=mn.createContext({shouldForwardProp:void 0,styleSheet:$N,stylis:fy});VA.Consumer;mn.createContext(void 0);function py(){return M.useContext(VA)}var OA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=fy);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,ox(this,function(){throw _o(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=fy),this.name+e.hash},t}(),MN=function(t){return t>="A"&&t<="Z"};function Zw(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;MN(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var LA=function(t){return t==null||t===!1||t===""},FA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!LA(i)&&(Array.isArray(i)&&i.isCss||xo(i)?r.push("".concat(Zw(s),":"),i,";"):su(i)?r.push.apply(r,za(za(["".concat(s," {")],FA(i),!1),["}"],!1)):r.push("".concat(Zw(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in oN||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function di(t,e,n,r){if(LA(t))return[];if(ix(t))return[".".concat(t.styledComponentId)];if(xo(t)){if(!xo(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return di(s,e,n,r)}var i;return t instanceof OA?n?(t.inject(n,r),[t.getName(r)]):[t]:su(t)?FA(t):Array.isArray(t)?Array.prototype.concat.apply(hp,t.map(function(o){return di(o,e,n,r)})):[t.toString()]}function zA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(xo(n)&&!ix(n))return!1}return!0}var VN=kA(dp),ON=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&zA(e),this.componentId=n,this.baseHash=Ia(VN,n),this.baseStyle=r,uf.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=no(s,this.staticRulesId);else{var i=lf(di(this.rules,e,n,r)),o=dy(Ia(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=no(s,o),this.staticRulesId=o}else{for(var c=Ia(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=lf(di(f,e,n,r));c=Ia(c,m+h),d+=m}}if(d){var w=dy(c>>>0);n.hasNameForId(this.componentId,w)||n.insertRules(this.componentId,w,r(d,".".concat(w),void 0,this.componentId)),s=no(s,w)}}return s},t}(),iu=mn.createContext(void 0);iu.Consumer;function LN(t){var e=mn.useContext(iu),n=M.useMemo(function(){return function(r,s){if(!r)throw _o(14);if(xo(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw _o(8);return s?zt(zt({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?mn.createElement(iu.Provider,{value:n},t.children):null}var Dm={};function FN(t,e,n){var r=ix(t),s=t,i=!jm(t),o=e.attrs,a=o===void 0?hp:o,c=e.componentId,d=c===void 0?function(R,A){var j=typeof R!="string"?"sc":Hw(R);Dm[j]=(Dm[j]||0)+1;var x="".concat(j,"-").concat(sx(dp+j+Dm[j]));return A?"".concat(A,"-").concat(x):x}(e.displayName,e.parentComponentId):c,h=e.displayName,f=h===void 0?function(R){return jm(R)?"styled.".concat(R):"Styled(".concat(hN(R),")")}(t):h,m=e.displayName&&e.componentId?"".concat(Hw(e.displayName),"-").concat(e.componentId):e.componentId||d,w=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,I=e.shouldForwardProp;if(r&&s.shouldForwardProp){var P=s.shouldForwardProp;if(e.shouldForwardProp){var S=e.shouldForwardProp;I=function(R,A){return P(R,A)&&S(R,A)}}else I=P}var T=new ON(n,m,r?s.componentStyle:void 0);function y(R,A){return function(j,x,v){var E=j.attrs,b=j.componentStyle,D=j.defaultProps,N=j.foldedComponentIds,k=j.styledComponentId,z=j.target,ee=mn.useContext(iu),te=py(),Ee=j.shouldForwardProp||te.shouldForwardProp,H=bA(x,ee,D)||Wa,X=function(K,F,he){for(var De,Ye=zt(zt({},F),{className:void 0,theme:he}),Q=0;Q<K.length;Q+=1){var ge=xo(De=K[Q])?De(Ye):De;for(var ce in ge)Ye[ce]=ce==="className"?no(Ye[ce],ge[ce]):ce==="style"?zt(zt({},Ye[ce]),ge[ce]):ge[ce]}return F.className&&(Ye.className=no(Ye.className,F.className)),Ye}(E,x,H),de=X.as||z,pe={};for(var xe in X)X[xe]===void 0||xe[0]==="$"||xe==="as"||xe==="theme"&&X.theme===H||(xe==="forwardedAs"?pe.as=X.forwardedAs:Ee&&!Ee(xe,de)||(pe[xe]=X[xe]));var Oe=function(K,F){var he=py(),De=K.generateAndInjectStyles(F,he.styleSheet,he.stylis);return De}(b,X),Le=no(N,k);return Oe&&(Le+=" "+Oe),X.className&&(Le+=" "+X.className),pe[jm(de)&&!PA.has(de)?"class":"className"]=Le,v&&(pe.ref=v),M.createElement(de,pe)}(_,R,A)}y.displayName=f;var _=mn.forwardRef(y);return _.attrs=w,_.componentStyle=T,_.displayName=f,_.shouldForwardProp=I,_.foldedComponentIds=r?no(s.foldedComponentIds,s.styledComponentId):"",_.styledComponentId=m,_.target=r?s.target:t,Object.defineProperty(_,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(R){this._foldedDefaultProps=r?function(A){for(var j=[],x=1;x<arguments.length;x++)j[x-1]=arguments[x];for(var v=0,E=j;v<E.length;v++)hy(A,E[v],!0);return A}({},s.defaultProps,R):R}}),ox(_,function(){return".".concat(_.styledComponentId)}),i&&NA(_,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),_}function e1(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var t1=function(t){return Object.assign(t,{isCss:!0})};function In(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(xo(t)||su(t))return t1(di(e1(hp,za([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?di(r):t1(di(e1(r,e)))}function my(t,e,n){if(n===void 0&&(n=Wa),!e)throw _o(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,In.apply(void 0,za([s],i,!1)))};return r.attrs=function(s){return my(t,e,zt(zt({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return my(t,e,zt(zt({},n),s))},r}var UA=function(t){return my(FN,t)},$=UA;PA.forEach(function(t){$[t]=UA(t)});var zN=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=zA(e),uf.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(lf(di(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&uf.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function UN(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=In.apply(void 0,za([t],e,!1)),s="sc-global-".concat(sx(JSON.stringify(r))),i=new zN(r,s),o=function(c){var d=py(),h=mn.useContext(iu),f=mn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,c,d.styleSheet,h,d.stylis),mn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,c,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,c,d.styleSheet,h,d.stylis]),null};function a(c,d,h,f,m){if(i.isStatic)i.renderStyles(c,lN,h,m);else{var w=zt(zt({},d),{theme:bA(d,f,o.defaultProps)});i.renderStyles(c,w,h,m)}}return mn.memo(o)}function Wn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=lf(In.apply(void 0,za([t],e,!1))),s=sx(r);return new OA(s,r)}const BN=()=>{};var n1={};/**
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
 */const BA=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},GN=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},GA={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,d=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,w=d&63;c||(w=64,o||(m=64)),r.push(n[h],n[f],n[m],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(BA(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):GN(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new WN;const m=i<<2|a>>4;if(r.push(m),d!==64){const w=a<<4&240|d>>2;if(r.push(w),f!==64){const I=d<<6&192|f;r.push(I)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class WN extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const HN=function(t){const e=BA(t);return GA.encodeByteArray(e,!0)},WA=function(t){return HN(t).replace(/\./g,"")},HA=function(t){try{return GA.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function qA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const qN=()=>qA().__FIREBASE_DEFAULTS__,KN=()=>{if(typeof process>"u"||typeof n1>"u")return;const t=n1.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},QN=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&HA(t[1]);return e&&JSON.parse(e)},fp=()=>{try{return BN()||qN()||KN()||QN()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},YN=t=>{var e,n;return(n=(e=fp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},KA=()=>{var t;return(t=fp())==null?void 0:t.config},QA=t=>{var e;return(e=fp())==null?void 0:e[`_${t}`]};/**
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
 */class JN{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function vl(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function YA(t){return(await fetch(t,{credentials:"include"})).ok}const Ac={};function XN(){const t={prod:[],emulator:[]};for(const e of Object.keys(Ac))Ac[e]?t.emulator.push(e):t.prod.push(e);return t}function ZN(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let r1=!1;function e$(t,e){if(typeof window>"u"||typeof document>"u"||!vl(window.location.host)||Ac[t]===e||Ac[t]||r1)return;Ac[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=XN().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{r1=!0,o()},m}function h(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=ZN(r),w=n("text"),I=document.getElementById(w)||document.createElement("span"),P=n("learnmore"),S=document.getElementById(P)||document.createElement("a"),T=n("preprendIcon"),y=document.getElementById(T)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const _=m.element;a(_),h(S,P);const R=d();c(y,T),_.append(y,I,S,R),document.body.appendChild(_)}i?(I.innerText="Preview backend disconnected.",y.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(y.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,I.innerText="Preview backend running in this workspace."),I.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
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
 */function $t(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function t$(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($t())}function JA(){var e;const t=(e=fp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function n$(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function r$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function s$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function i$(){const t=$t();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function XA(){return!JA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ZA(){return!JA()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function eb(){try{return typeof indexedDB=="object"}catch{return!1}}function o$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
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
 */const a$="FirebaseError";class vs extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=a$,Object.setPrototypeOf(this,vs.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Pu.prototype.create)}}class Pu{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?l$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new vs(s,a,r)}}function l$(t,e){return t.replace(c$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const c$=/\{\$([^}]+)}/g;function u$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ds(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(s1(i)&&s1(o)){if(!ds(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function s1(t){return t!==null&&typeof t=="object"}/**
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
 */function Cu(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function uc(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function dc(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function d$(t,e){const n=new h$(t,e);return n.subscribe.bind(n)}class h${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");f$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Nm),s.error===void 0&&(s.error=Nm),s.complete===void 0&&(s.complete=Nm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function f$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Nm(){}/**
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
 */function xt(t){return t&&t._delegate?t._delegate:t}class wo{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Wi="[DEFAULT]";/**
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
 */class p${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new JN;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(g$(e))try{this.getOrInitializeService({instanceIdentifier:Wi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Wi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Wi){return this.instances.has(e)}getOptions(e=Wi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:m$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Wi){return this.component?this.component.multipleInstances?e:Wi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function m$(t){return t===Wi?void 0:t}function g$(t){return t.instantiationMode==="EAGER"}/**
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
 */class y${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new p$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var Ce;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ce||(Ce={}));const v$={debug:Ce.DEBUG,verbose:Ce.VERBOSE,info:Ce.INFO,warn:Ce.WARN,error:Ce.ERROR,silent:Ce.SILENT},x$=Ce.INFO,_$={[Ce.DEBUG]:"log",[Ce.VERBOSE]:"log",[Ce.INFO]:"info",[Ce.WARN]:"warn",[Ce.ERROR]:"error"},w$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=_$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ax{constructor(e){this.name=e,this._logLevel=x$,this._logHandler=w$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ce))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?v$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ce.DEBUG,...e),this._logHandler(this,Ce.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ce.VERBOSE,...e),this._logHandler(this,Ce.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ce.INFO,...e),this._logHandler(this,Ce.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ce.WARN,...e),this._logHandler(this,Ce.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ce.ERROR,...e),this._logHandler(this,Ce.ERROR,...e)}}const I$=(t,e)=>e.some(n=>t instanceof n);let i1,o1;function E$(){return i1||(i1=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function T$(){return o1||(o1=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const tb=new WeakMap,gy=new WeakMap,nb=new WeakMap,$m=new WeakMap,lx=new WeakMap;function S$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(hi(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&tb.set(n,t)}).catch(()=>{}),lx.set(e,t),e}function A$(t){if(gy.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});gy.set(t,e)}let yy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return gy.get(t);if(e==="objectStoreNames")return t.objectStoreNames||nb.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return hi(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function b$(t){yy=t(yy)}function P$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Mm(this),e,...n);return nb.set(r,e.sort?e.sort():[e]),hi(r)}:T$().includes(t)?function(...e){return t.apply(Mm(this),e),hi(tb.get(this))}:function(...e){return hi(t.apply(Mm(this),e))}}function C$(t){return typeof t=="function"?P$(t):(t instanceof IDBTransaction&&A$(t),I$(t,E$())?new Proxy(t,yy):t)}function hi(t){if(t instanceof IDBRequest)return S$(t);if($m.has(t))return $m.get(t);const e=C$(t);return e!==t&&($m.set(t,e),lx.set(e,t)),e}const Mm=t=>lx.get(t);function k$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=hi(o);return r&&o.addEventListener("upgradeneeded",c=>{r(hi(o.result),c.oldVersion,c.newVersion,hi(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const R$=["get","getKey","getAll","getAllKeys","count"],j$=["put","add","delete","clear"],Vm=new Map;function a1(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Vm.get(e))return Vm.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=j$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||R$.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&c.done]))[0]};return Vm.set(e,i),i}b$(t=>({...t,get:(e,n,r)=>a1(e,n)||t.get(e,n,r),has:(e,n)=>!!a1(e,n)||t.has(e,n)}));/**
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
 */class D${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(N$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function N$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const vy="@firebase/app",l1="0.14.6";/**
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
 */const hs=new ax("@firebase/app"),$$="@firebase/app-compat",M$="@firebase/analytics-compat",V$="@firebase/analytics",O$="@firebase/app-check-compat",L$="@firebase/app-check",F$="@firebase/auth",z$="@firebase/auth-compat",U$="@firebase/database",B$="@firebase/data-connect",G$="@firebase/database-compat",W$="@firebase/functions",H$="@firebase/functions-compat",q$="@firebase/installations",K$="@firebase/installations-compat",Q$="@firebase/messaging",Y$="@firebase/messaging-compat",J$="@firebase/performance",X$="@firebase/performance-compat",Z$="@firebase/remote-config",eM="@firebase/remote-config-compat",tM="@firebase/storage",nM="@firebase/storage-compat",rM="@firebase/firestore",sM="@firebase/ai",iM="@firebase/firestore-compat",oM="firebase",aM="12.6.0";/**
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
 */const xy="[DEFAULT]",lM={[vy]:"fire-core",[$$]:"fire-core-compat",[V$]:"fire-analytics",[M$]:"fire-analytics-compat",[L$]:"fire-app-check",[O$]:"fire-app-check-compat",[F$]:"fire-auth",[z$]:"fire-auth-compat",[U$]:"fire-rtdb",[B$]:"fire-data-connect",[G$]:"fire-rtdb-compat",[W$]:"fire-fn",[H$]:"fire-fn-compat",[q$]:"fire-iid",[K$]:"fire-iid-compat",[Q$]:"fire-fcm",[Y$]:"fire-fcm-compat",[J$]:"fire-perf",[X$]:"fire-perf-compat",[Z$]:"fire-rc",[eM]:"fire-rc-compat",[tM]:"fire-gcs",[nM]:"fire-gcs-compat",[rM]:"fire-fst",[iM]:"fire-fst-compat",[sM]:"fire-vertex","fire-js":"fire-js",[oM]:"fire-js-all"};/**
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
 */const df=new Map,cM=new Map,_y=new Map;function c1(t,e){try{t.container.addComponent(e)}catch(n){hs.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ha(t){const e=t.name;if(_y.has(e))return hs.debug(`There were multiple attempts to register component ${e}.`),!1;_y.set(e,t);for(const n of df.values())c1(n,t);for(const n of cM.values())c1(n,t);return!0}function cx(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function $n(t){return t==null?!1:t.settings!==void 0}/**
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
 */const uM={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},fi=new Pu("app","Firebase",uM);/**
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
 */class dM{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new wo("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw fi.create("app-deleted",{appName:this._name})}}/**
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
 */const xl=aM;function rb(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:xy,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw fi.create("bad-app-name",{appName:String(s)});if(n||(n=KA()),!n)throw fi.create("no-options");const i=df.get(s);if(i){if(ds(n,i.options)&&ds(r,i.config))return i;throw fi.create("duplicate-app",{appName:s})}const o=new y$(s);for(const c of _y.values())o.addComponent(c);const a=new dM(n,r,o);return df.set(s,a),a}function hM(t=xy){const e=df.get(t);if(!e&&t===xy&&KA())return rb();if(!e)throw fi.create("no-app",{appName:t});return e}function pi(t,e,n){let r=lM[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),hs.warn(o.join(" "));return}Ha(new wo(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const fM="firebase-heartbeat-database",pM=1,ou="firebase-heartbeat-store";let Om=null;function sb(){return Om||(Om=k$(fM,pM,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(ou)}catch(n){console.warn(n)}}}}).catch(t=>{throw fi.create("idb-open",{originalErrorMessage:t.message})})),Om}async function mM(t){try{const n=(await sb()).transaction(ou),r=await n.objectStore(ou).get(ib(t));return await n.done,r}catch(e){if(e instanceof vs)hs.warn(e.message);else{const n=fi.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});hs.warn(n.message)}}}async function u1(t,e){try{const r=(await sb()).transaction(ou,"readwrite");await r.objectStore(ou).put(e,ib(t)),await r.done}catch(n){if(n instanceof vs)hs.warn(n.message);else{const r=fi.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});hs.warn(r.message)}}}function ib(t){return`${t.name}!${t.options.appId}`}/**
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
 */const gM=1024,yM=30;class vM{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new _M(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=d1();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>yM){const o=wM(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){hs.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=d1(),{heartbeatsToSend:r,unsentEntries:s}=xM(this._heartbeatsCache.heartbeats),i=WA(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return hs.warn(n),""}}}function d1(){return new Date().toISOString().substring(0,10)}function xM(t,e=gM){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),h1(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),h1(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class _M{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return eb()?o$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await mM(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return u1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return u1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function h1(t){return WA(JSON.stringify({version:2,heartbeats:t})).length}function wM(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function IM(t){Ha(new wo("platform-logger",e=>new D$(e),"PRIVATE")),Ha(new wo("heartbeat",e=>new vM(e),"PRIVATE")),pi(vy,l1,t),pi(vy,l1,"esm2020"),pi("fire-js","")}IM("");var f1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var mi,ob;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(x,v){function E(){}E.prototype=v.prototype,x.F=v.prototype,x.prototype=new E,x.prototype.constructor=x,x.D=function(b,D,N){for(var k=Array(arguments.length-2),z=2;z<arguments.length;z++)k[z-2]=arguments[z];return v.prototype[D].apply(b,k)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(x,v,E){E||(E=0);const b=Array(16);if(typeof v=="string")for(var D=0;D<16;++D)b[D]=v.charCodeAt(E++)|v.charCodeAt(E++)<<8|v.charCodeAt(E++)<<16|v.charCodeAt(E++)<<24;else for(D=0;D<16;++D)b[D]=v[E++]|v[E++]<<8|v[E++]<<16|v[E++]<<24;v=x.g[0],E=x.g[1],D=x.g[2];let N=x.g[3],k;k=v+(N^E&(D^N))+b[0]+3614090360&4294967295,v=E+(k<<7&4294967295|k>>>25),k=N+(D^v&(E^D))+b[1]+3905402710&4294967295,N=v+(k<<12&4294967295|k>>>20),k=D+(E^N&(v^E))+b[2]+606105819&4294967295,D=N+(k<<17&4294967295|k>>>15),k=E+(v^D&(N^v))+b[3]+3250441966&4294967295,E=D+(k<<22&4294967295|k>>>10),k=v+(N^E&(D^N))+b[4]+4118548399&4294967295,v=E+(k<<7&4294967295|k>>>25),k=N+(D^v&(E^D))+b[5]+1200080426&4294967295,N=v+(k<<12&4294967295|k>>>20),k=D+(E^N&(v^E))+b[6]+2821735955&4294967295,D=N+(k<<17&4294967295|k>>>15),k=E+(v^D&(N^v))+b[7]+4249261313&4294967295,E=D+(k<<22&4294967295|k>>>10),k=v+(N^E&(D^N))+b[8]+1770035416&4294967295,v=E+(k<<7&4294967295|k>>>25),k=N+(D^v&(E^D))+b[9]+2336552879&4294967295,N=v+(k<<12&4294967295|k>>>20),k=D+(E^N&(v^E))+b[10]+4294925233&4294967295,D=N+(k<<17&4294967295|k>>>15),k=E+(v^D&(N^v))+b[11]+2304563134&4294967295,E=D+(k<<22&4294967295|k>>>10),k=v+(N^E&(D^N))+b[12]+1804603682&4294967295,v=E+(k<<7&4294967295|k>>>25),k=N+(D^v&(E^D))+b[13]+4254626195&4294967295,N=v+(k<<12&4294967295|k>>>20),k=D+(E^N&(v^E))+b[14]+2792965006&4294967295,D=N+(k<<17&4294967295|k>>>15),k=E+(v^D&(N^v))+b[15]+1236535329&4294967295,E=D+(k<<22&4294967295|k>>>10),k=v+(D^N&(E^D))+b[1]+4129170786&4294967295,v=E+(k<<5&4294967295|k>>>27),k=N+(E^D&(v^E))+b[6]+3225465664&4294967295,N=v+(k<<9&4294967295|k>>>23),k=D+(v^E&(N^v))+b[11]+643717713&4294967295,D=N+(k<<14&4294967295|k>>>18),k=E+(N^v&(D^N))+b[0]+3921069994&4294967295,E=D+(k<<20&4294967295|k>>>12),k=v+(D^N&(E^D))+b[5]+3593408605&4294967295,v=E+(k<<5&4294967295|k>>>27),k=N+(E^D&(v^E))+b[10]+38016083&4294967295,N=v+(k<<9&4294967295|k>>>23),k=D+(v^E&(N^v))+b[15]+3634488961&4294967295,D=N+(k<<14&4294967295|k>>>18),k=E+(N^v&(D^N))+b[4]+3889429448&4294967295,E=D+(k<<20&4294967295|k>>>12),k=v+(D^N&(E^D))+b[9]+568446438&4294967295,v=E+(k<<5&4294967295|k>>>27),k=N+(E^D&(v^E))+b[14]+3275163606&4294967295,N=v+(k<<9&4294967295|k>>>23),k=D+(v^E&(N^v))+b[3]+4107603335&4294967295,D=N+(k<<14&4294967295|k>>>18),k=E+(N^v&(D^N))+b[8]+1163531501&4294967295,E=D+(k<<20&4294967295|k>>>12),k=v+(D^N&(E^D))+b[13]+2850285829&4294967295,v=E+(k<<5&4294967295|k>>>27),k=N+(E^D&(v^E))+b[2]+4243563512&4294967295,N=v+(k<<9&4294967295|k>>>23),k=D+(v^E&(N^v))+b[7]+1735328473&4294967295,D=N+(k<<14&4294967295|k>>>18),k=E+(N^v&(D^N))+b[12]+2368359562&4294967295,E=D+(k<<20&4294967295|k>>>12),k=v+(E^D^N)+b[5]+4294588738&4294967295,v=E+(k<<4&4294967295|k>>>28),k=N+(v^E^D)+b[8]+2272392833&4294967295,N=v+(k<<11&4294967295|k>>>21),k=D+(N^v^E)+b[11]+1839030562&4294967295,D=N+(k<<16&4294967295|k>>>16),k=E+(D^N^v)+b[14]+4259657740&4294967295,E=D+(k<<23&4294967295|k>>>9),k=v+(E^D^N)+b[1]+2763975236&4294967295,v=E+(k<<4&4294967295|k>>>28),k=N+(v^E^D)+b[4]+1272893353&4294967295,N=v+(k<<11&4294967295|k>>>21),k=D+(N^v^E)+b[7]+4139469664&4294967295,D=N+(k<<16&4294967295|k>>>16),k=E+(D^N^v)+b[10]+3200236656&4294967295,E=D+(k<<23&4294967295|k>>>9),k=v+(E^D^N)+b[13]+681279174&4294967295,v=E+(k<<4&4294967295|k>>>28),k=N+(v^E^D)+b[0]+3936430074&4294967295,N=v+(k<<11&4294967295|k>>>21),k=D+(N^v^E)+b[3]+3572445317&4294967295,D=N+(k<<16&4294967295|k>>>16),k=E+(D^N^v)+b[6]+76029189&4294967295,E=D+(k<<23&4294967295|k>>>9),k=v+(E^D^N)+b[9]+3654602809&4294967295,v=E+(k<<4&4294967295|k>>>28),k=N+(v^E^D)+b[12]+3873151461&4294967295,N=v+(k<<11&4294967295|k>>>21),k=D+(N^v^E)+b[15]+530742520&4294967295,D=N+(k<<16&4294967295|k>>>16),k=E+(D^N^v)+b[2]+3299628645&4294967295,E=D+(k<<23&4294967295|k>>>9),k=v+(D^(E|~N))+b[0]+4096336452&4294967295,v=E+(k<<6&4294967295|k>>>26),k=N+(E^(v|~D))+b[7]+1126891415&4294967295,N=v+(k<<10&4294967295|k>>>22),k=D+(v^(N|~E))+b[14]+2878612391&4294967295,D=N+(k<<15&4294967295|k>>>17),k=E+(N^(D|~v))+b[5]+4237533241&4294967295,E=D+(k<<21&4294967295|k>>>11),k=v+(D^(E|~N))+b[12]+1700485571&4294967295,v=E+(k<<6&4294967295|k>>>26),k=N+(E^(v|~D))+b[3]+2399980690&4294967295,N=v+(k<<10&4294967295|k>>>22),k=D+(v^(N|~E))+b[10]+4293915773&4294967295,D=N+(k<<15&4294967295|k>>>17),k=E+(N^(D|~v))+b[1]+2240044497&4294967295,E=D+(k<<21&4294967295|k>>>11),k=v+(D^(E|~N))+b[8]+1873313359&4294967295,v=E+(k<<6&4294967295|k>>>26),k=N+(E^(v|~D))+b[15]+4264355552&4294967295,N=v+(k<<10&4294967295|k>>>22),k=D+(v^(N|~E))+b[6]+2734768916&4294967295,D=N+(k<<15&4294967295|k>>>17),k=E+(N^(D|~v))+b[13]+1309151649&4294967295,E=D+(k<<21&4294967295|k>>>11),k=v+(D^(E|~N))+b[4]+4149444226&4294967295,v=E+(k<<6&4294967295|k>>>26),k=N+(E^(v|~D))+b[11]+3174756917&4294967295,N=v+(k<<10&4294967295|k>>>22),k=D+(v^(N|~E))+b[2]+718787259&4294967295,D=N+(k<<15&4294967295|k>>>17),k=E+(N^(D|~v))+b[9]+3951481745&4294967295,x.g[0]=x.g[0]+v&4294967295,x.g[1]=x.g[1]+(D+(k<<21&4294967295|k>>>11))&4294967295,x.g[2]=x.g[2]+D&4294967295,x.g[3]=x.g[3]+N&4294967295}r.prototype.v=function(x,v){v===void 0&&(v=x.length);const E=v-this.blockSize,b=this.C;let D=this.h,N=0;for(;N<v;){if(D==0)for(;N<=E;)s(this,x,N),N+=this.blockSize;if(typeof x=="string"){for(;N<v;)if(b[D++]=x.charCodeAt(N++),D==this.blockSize){s(this,b),D=0;break}}else for(;N<v;)if(b[D++]=x[N++],D==this.blockSize){s(this,b),D=0;break}}this.h=D,this.o+=v},r.prototype.A=function(){var x=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);x[0]=128;for(var v=1;v<x.length-8;++v)x[v]=0;v=this.o*8;for(var E=x.length-8;E<x.length;++E)x[E]=v&255,v/=256;for(this.v(x),x=Array(16),v=0,E=0;E<4;++E)for(let b=0;b<32;b+=8)x[v++]=this.g[E]>>>b&255;return x};function i(x,v){var E=a;return Object.prototype.hasOwnProperty.call(E,x)?E[x]:E[x]=v(x)}function o(x,v){this.h=v;const E=[];let b=!0;for(let D=x.length-1;D>=0;D--){const N=x[D]|0;b&&N==v||(E[D]=N,b=!1)}this.g=E}var a={};function c(x){return-128<=x&&x<128?i(x,function(v){return new o([v|0],v<0?-1:0)}):new o([x|0],x<0?-1:0)}function d(x){if(isNaN(x)||!isFinite(x))return f;if(x<0)return S(d(-x));const v=[];let E=1;for(let b=0;x>=E;b++)v[b]=x/E|0,E*=4294967296;return new o(v,0)}function h(x,v){if(x.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(x.charAt(0)=="-")return S(h(x.substring(1),v));if(x.indexOf("-")>=0)throw Error('number format error: interior "-" character');const E=d(Math.pow(v,8));let b=f;for(let N=0;N<x.length;N+=8){var D=Math.min(8,x.length-N);const k=parseInt(x.substring(N,N+D),v);D<8?(D=d(Math.pow(v,D)),b=b.j(D).add(d(k))):(b=b.j(E),b=b.add(d(k)))}return b}var f=c(0),m=c(1),w=c(16777216);t=o.prototype,t.m=function(){if(P(this))return-S(this).m();let x=0,v=1;for(let E=0;E<this.g.length;E++){const b=this.i(E);x+=(b>=0?b:4294967296+b)*v,v*=4294967296}return x},t.toString=function(x){if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(I(this))return"0";if(P(this))return"-"+S(this).toString(x);const v=d(Math.pow(x,6));var E=this;let b="";for(;;){const D=R(E,v).g;E=T(E,D.j(v));let N=((E.g.length>0?E.g[0]:E.h)>>>0).toString(x);if(E=D,I(E))return N+b;for(;N.length<6;)N="0"+N;b=N+b}},t.i=function(x){return x<0?0:x<this.g.length?this.g[x]:this.h};function I(x){if(x.h!=0)return!1;for(let v=0;v<x.g.length;v++)if(x.g[v]!=0)return!1;return!0}function P(x){return x.h==-1}t.l=function(x){return x=T(this,x),P(x)?-1:I(x)?0:1};function S(x){const v=x.g.length,E=[];for(let b=0;b<v;b++)E[b]=~x.g[b];return new o(E,~x.h).add(m)}t.abs=function(){return P(this)?S(this):this},t.add=function(x){const v=Math.max(this.g.length,x.g.length),E=[];let b=0;for(let D=0;D<=v;D++){let N=b+(this.i(D)&65535)+(x.i(D)&65535),k=(N>>>16)+(this.i(D)>>>16)+(x.i(D)>>>16);b=k>>>16,N&=65535,k&=65535,E[D]=k<<16|N}return new o(E,E[E.length-1]&-2147483648?-1:0)};function T(x,v){return x.add(S(v))}t.j=function(x){if(I(this)||I(x))return f;if(P(this))return P(x)?S(this).j(S(x)):S(S(this).j(x));if(P(x))return S(this.j(S(x)));if(this.l(w)<0&&x.l(w)<0)return d(this.m()*x.m());const v=this.g.length+x.g.length,E=[];for(var b=0;b<2*v;b++)E[b]=0;for(b=0;b<this.g.length;b++)for(let D=0;D<x.g.length;D++){const N=this.i(b)>>>16,k=this.i(b)&65535,z=x.i(D)>>>16,ee=x.i(D)&65535;E[2*b+2*D]+=k*ee,y(E,2*b+2*D),E[2*b+2*D+1]+=N*ee,y(E,2*b+2*D+1),E[2*b+2*D+1]+=k*z,y(E,2*b+2*D+1),E[2*b+2*D+2]+=N*z,y(E,2*b+2*D+2)}for(x=0;x<v;x++)E[x]=E[2*x+1]<<16|E[2*x];for(x=v;x<2*v;x++)E[x]=0;return new o(E,0)};function y(x,v){for(;(x[v]&65535)!=x[v];)x[v+1]+=x[v]>>>16,x[v]&=65535,v++}function _(x,v){this.g=x,this.h=v}function R(x,v){if(I(v))throw Error("division by zero");if(I(x))return new _(f,f);if(P(x))return v=R(S(x),v),new _(S(v.g),S(v.h));if(P(v))return v=R(x,S(v)),new _(S(v.g),v.h);if(x.g.length>30){if(P(x)||P(v))throw Error("slowDivide_ only works with positive integers.");for(var E=m,b=v;b.l(x)<=0;)E=A(E),b=A(b);var D=j(E,1),N=j(b,1);for(b=j(b,2),E=j(E,2);!I(b);){var k=N.add(b);k.l(x)<=0&&(D=D.add(E),N=k),b=j(b,1),E=j(E,1)}return v=T(x,D.j(v)),new _(D,v)}for(D=f;x.l(v)>=0;){for(E=Math.max(1,Math.floor(x.m()/v.m())),b=Math.ceil(Math.log(E)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),N=d(E),k=N.j(v);P(k)||k.l(x)>0;)E-=b,N=d(E),k=N.j(v);I(N)&&(N=m),D=D.add(N),x=T(x,k)}return new _(D,x)}t.B=function(x){return R(this,x).h},t.and=function(x){const v=Math.max(this.g.length,x.g.length),E=[];for(let b=0;b<v;b++)E[b]=this.i(b)&x.i(b);return new o(E,this.h&x.h)},t.or=function(x){const v=Math.max(this.g.length,x.g.length),E=[];for(let b=0;b<v;b++)E[b]=this.i(b)|x.i(b);return new o(E,this.h|x.h)},t.xor=function(x){const v=Math.max(this.g.length,x.g.length),E=[];for(let b=0;b<v;b++)E[b]=this.i(b)^x.i(b);return new o(E,this.h^x.h)};function A(x){const v=x.g.length+1,E=[];for(let b=0;b<v;b++)E[b]=x.i(b)<<1|x.i(b-1)>>>31;return new o(E,x.h)}function j(x,v){const E=v>>5;v%=32;const b=x.g.length-E,D=[];for(let N=0;N<b;N++)D[N]=v>0?x.i(N+E)>>>v|x.i(N+E+1)<<32-v:x.i(N+E);return new o(D,x.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,ob=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,mi=o}).apply(typeof f1<"u"?f1:typeof self<"u"?self:typeof window<"u"?window:{});var Pd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ab,hc,lb,yh,wy,cb,ub,db;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Pd=="object"&&Pd];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var C=0;C<u.length-1;C++){var O=u[C];if(!(O in g))break e;g=g[O]}u=u[u.length-1],C=g[u],p=p(C),p!=C&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],C;for(C in p)Object.prototype.hasOwnProperty.call(p,C)&&g.push([C,p[C]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function c(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=c,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var C=g.slice();return C.push.apply(C,arguments),u.apply(this,C)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(C,O,L){for(var J=Array(arguments.length-2),Se=2;Se<arguments.length;Se++)J[Se-2]=arguments[Se];return p.prototype[O].apply(C,J)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){const p=u.length;if(p>0){const g=Array(p);for(let C=0;C<p;C++)g[C]=u[C];return g}return[]}function I(u,p){for(let C=1;C<arguments.length;C++){const O=arguments[C];var g=typeof O;if(g=g!="object"?g:O?Array.isArray(O)?"array":g:"null",g=="array"||g=="object"&&typeof O.length=="number"){g=u.length||0;const L=O.length||0;u.length=g+L;for(let J=0;J<L;J++)u[g+J]=O[J]}else u.push(O)}}class P{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function S(u){o.setTimeout(()=>{throw u},0)}function T(){var u=x;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class y{constructor(){this.h=this.g=null}add(p,g){const C=_.get();C.set(p,g),this.h?this.h.next=C:this.g=C,this.h=C}}var _=new P(()=>new R,u=>u.reset());class R{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let A,j=!1,x=new y,v=()=>{const u=Promise.resolve(void 0);A=()=>{u.then(E)}};function E(){for(var u;u=T();){try{u.h.call(u.g)}catch(g){S(g)}var p=_;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}j=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function D(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}D.prototype.h=function(){this.defaultPrevented=!0};var N=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function k(u){return/^[\s\xa0]*$/.test(u)}function z(u,p){D.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(z,D),z.prototype.init=function(u,p){const g=this.type=u.type,C=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&z.Z.h.call(this)},z.prototype.h=function(){z.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var ee="closure_listenable_"+(Math.random()*1e6|0),te=0;function Ee(u,p,g,C,O){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!C,this.ha=O,this.key=++te,this.da=this.fa=!1}function H(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function X(u,p,g){for(const C in u)p.call(g,u[C],C,u)}function de(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function pe(u){const p={};for(const g in u)p[g]=u[g];return p}const xe="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Oe(u,p){let g,C;for(let O=1;O<arguments.length;O++){C=arguments[O];for(g in C)u[g]=C[g];for(let L=0;L<xe.length;L++)g=xe[L],Object.prototype.hasOwnProperty.call(C,g)&&(u[g]=C[g])}}function Le(u){this.src=u,this.g={},this.h=0}Le.prototype.add=function(u,p,g,C,O){const L=u.toString();u=this.g[L],u||(u=this.g[L]=[],this.h++);const J=F(u,p,C,O);return J>-1?(p=u[J],g||(p.fa=!1)):(p=new Ee(p,this.src,L,!!C,O),p.fa=g,u.push(p)),p};function K(u,p){const g=p.type;if(g in u.g){var C=u.g[g],O=Array.prototype.indexOf.call(C,p,void 0),L;(L=O>=0)&&Array.prototype.splice.call(C,O,1),L&&(H(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function F(u,p,g,C){for(let O=0;O<u.length;++O){const L=u[O];if(!L.da&&L.listener==p&&L.capture==!!g&&L.ha==C)return O}return-1}var he="closure_lm_"+(Math.random()*1e6|0),De={};function Ye(u,p,g,C,O){if(Array.isArray(p)){for(let L=0;L<p.length;L++)Ye(u,p[L],g,C,O);return null}return g=Xe(g),u&&u[ee]?u.J(p,g,a(C)?!!C.capture:!1,O):Q(u,p,g,!1,C,O)}function Q(u,p,g,C,O,L){if(!p)throw Error("Invalid event type");const J=a(O)?!!O.capture:!!O;let Se=Ge(u);if(Se||(u[he]=Se=new Le(u)),g=Se.add(p,g,C,J,L),g.proxy)return g;if(C=ge(),g.proxy=C,C.src=u,C.listener=g,u.addEventListener)N||(O=J),O===void 0&&(O=!1),u.addEventListener(p.toString(),C,O);else if(u.attachEvent)u.attachEvent(W(p.toString()),C);else if(u.addListener&&u.removeListener)u.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return g}function ge(){function u(g){return p.call(u.src,u.listener,g)}const p=fe;return u}function ce(u,p,g,C,O){if(Array.isArray(p))for(var L=0;L<p.length;L++)ce(u,p[L],g,C,O);else C=a(C)?!!C.capture:!!C,g=Xe(g),u&&u[ee]?(u=u.i,L=String(p).toString(),L in u.g&&(p=u.g[L],g=F(p,g,C,O),g>-1&&(H(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[L],u.h--)))):u&&(u=Ge(u))&&(p=u.g[p.toString()],u=-1,p&&(u=F(p,g,C,O)),(g=u>-1?p[u]:null)&&$e(g))}function $e(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[ee])K(p.i,u);else{var g=u.type,C=u.proxy;p.removeEventListener?p.removeEventListener(g,C,u.capture):p.detachEvent?p.detachEvent(W(g),C):p.addListener&&p.removeListener&&p.removeListener(C),(g=Ge(p))?(K(g,u),g.h==0&&(g.src=null,p[he]=null)):H(u)}}}function W(u){return u in De?De[u]:De[u]="on"+u}function fe(u,p){if(u.da)u=!0;else{p=new z(p,this);const g=u.listener,C=u.ha||u.src;u.fa&&$e(u),u=g.call(C,p)}return u}function Ge(u){return u=u[he],u instanceof Le?u:null}var Ke="__closure_events_fn_"+(Math.random()*1e9>>>0);function Xe(u){return typeof u=="function"?u:(u[Ke]||(u[Ke]=function(p){return u.handleEvent(p)}),u[Ke])}function Me(){b.call(this),this.i=new Le(this),this.M=this,this.G=null}f(Me,b),Me.prototype[ee]=!0,Me.prototype.removeEventListener=function(u,p,g,C){ce(this,u,p,g,C)};function Ie(u,p){var g,C=u.G;if(C)for(g=[];C;C=C.G)g.push(C);if(u=u.M,C=p.type||p,typeof p=="string")p=new D(p,u);else if(p instanceof D)p.target=p.target||u;else{var O=p;p=new D(C,u),Oe(p,O)}O=!0;let L,J;if(g)for(J=g.length-1;J>=0;J--)L=p.g=g[J],O=Re(L,C,!0,p)&&O;if(L=p.g=u,O=Re(L,C,!0,p)&&O,O=Re(L,C,!1,p)&&O,g)for(J=0;J<g.length;J++)L=p.g=g[J],O=Re(L,C,!1,p)&&O}Me.prototype.N=function(){if(Me.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let C=0;C<g.length;C++)H(g[C]);delete u.g[p],u.h--}}this.G=null},Me.prototype.J=function(u,p,g,C){return this.i.add(String(u),p,!1,g,C)},Me.prototype.K=function(u,p,g,C){return this.i.add(String(u),p,!0,g,C)};function Re(u,p,g,C){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let O=!0;for(let L=0;L<p.length;++L){const J=p[L];if(J&&!J.da&&J.capture==g){const Se=J.listener,Rt=J.ha||J.src;J.fa&&K(u.i,J),O=Se.call(Rt,C)!==!1&&O}}return O&&!C.defaultPrevented}function Wt(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function Fo(u){u.g=Wt(()=>{u.g=null,u.i&&(u.i=!1,Fo(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Ku extends b{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:Fo(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ss(u){b.call(this),this.h=u,this.g={}}f(Ss,b);var Qu=[];function Yu(u){X(u.g,function(p,g){this.g.hasOwnProperty(g)&&$e(p)},u),u.g={}}Ss.prototype.N=function(){Ss.Z.N.call(this),Yu(this)},Ss.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var jl=o.JSON.stringify,zp=o.JSON.parse,Up=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function zo(){}function Ju(){}var Er={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Tr(){D.call(this,"d")}f(Tr,D);function Uo(){D.call(this,"c")}f(Uo,D);var Zt={},Bo=null;function Vi(){return Bo=Bo||new Me}Zt.Ia="serverreachability";function Xu(u){D.call(this,Zt.Ia,u)}f(Xu,D);function U(u){const p=Vi();Ie(p,new Xu(p))}Zt.STAT_EVENT="statevent";function re(u,p){D.call(this,Zt.STAT_EVENT,u),this.stat=p}f(re,D);function le(u){const p=Vi();Ie(p,new re(p,u))}Zt.Ja="timingevent";function Fe(u,p){D.call(this,Zt.Ja,u),this.size=p}f(Fe,D);function Cn(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Hn(){this.g=!0}Hn.prototype.ua=function(){this.g=!1};function zk(u,p,g,C,O,L){u.info(function(){if(u.g)if(L){var J="",Se=L.split("&");for(let Je=0;Je<Se.length;Je++){var Rt=Se[Je].split("=");if(Rt.length>1){const Vt=Rt[0];Rt=Rt[1];const Ar=Vt.split("_");J=Ar.length>=2&&Ar[1]=="type"?J+(Vt+"="+Rt+"&"):J+(Vt+"=redacted&")}}}else J=null;else J=L;return"XMLHTTP REQ ("+C+") [attempt "+O+"]: "+p+`
`+g+`
`+J})}function Uk(u,p,g,C,O,L,J){u.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+O+"]: "+p+`
`+g+`
`+L+" "+J})}function Go(u,p,g,C){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+Gk(u,g)+(C?" "+C:"")})}function Bk(u,p){u.info(function(){return"TIMEOUT: "+p})}Hn.prototype.info=function(){};function Gk(u,p){if(!u.g)return p;if(!p)return null;try{const L=JSON.parse(p);if(L){for(u=0;u<L.length;u++)if(Array.isArray(L[u])){var g=L[u];if(!(g.length<2)){var C=g[1];if(Array.isArray(C)&&!(C.length<1)){var O=C[0];if(O!="noop"&&O!="stop"&&O!="close")for(let J=1;J<C.length;J++)C[J]=""}}}}return jl(L)}catch{return p}}var Zu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},F0={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},z0;function Bp(){}f(Bp,zo),Bp.prototype.g=function(){return new XMLHttpRequest},z0=new Bp;function Dl(u){return encodeURIComponent(String(u))}function Wk(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function As(u,p,g,C){this.j=u,this.i=p,this.l=g,this.S=C||1,this.V=new Ss(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new U0}function U0(){this.i=null,this.g="",this.h=!1}var B0={},Gp={};function Wp(u,p,g){u.M=1,u.A=td(Sr(p)),u.u=g,u.R=!0,G0(u,null)}function G0(u,p){u.F=Date.now(),ed(u),u.B=Sr(u.A);var g=u.B,C=u.S;Array.isArray(C)||(C=[String(C)]),r_(g.i,"t",C),u.C=0,g=u.j.L,u.h=new U0,u.g=w_(u.j,g?p:null,!u.u),u.P>0&&(u.O=new Ku(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,C=u.ba;var O="readystatechange";Array.isArray(O)||(O&&(Qu[0]=O.toString()),O=Qu);for(let L=0;L<O.length;L++){const J=Ye(g,O[L],C||p.handleEvent,!1,p.h||p);if(!J)break;p.g[J.key]=J}p=u.J?pe(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),U(),zk(u.i,u.v,u.B,u.l,u.S,u.u)}As.prototype.ba=function(u){u=u.target;const p=this.O;p&&Cs(u)==3?p.j():this.Y(u)},As.prototype.Y=function(u){try{if(u==this.g)e:{const Se=Cs(this.g),Rt=this.g.ya(),Je=this.g.ca();if(!(Se<3)&&(Se!=3||this.g&&(this.h.h||this.g.la()||u_(this.g)))){this.K||Se!=4||Rt==7||(Rt==8||Je<=0?U(3):U(2)),Hp(this);var p=this.g.ca();this.X=p;var g=Hk(this);if(this.o=p==200,Uk(this.i,this.v,this.B,this.l,this.S,Se,p),this.o){if(this.U&&!this.L){t:{if(this.g){var C,O=this.g;if((C=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!k(C)){var L=C;break t}}L=null}if(u=L)Go(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,qp(this,u);else{this.o=!1,this.m=3,le(12),Oi(this),Nl(this);break e}}if(this.R){u=!0;let Vt;for(;!this.K&&this.C<g.length;)if(Vt=qk(this,g),Vt==Gp){Se==4&&(this.m=4,le(14),u=!1),Go(this.i,this.l,null,"[Incomplete Response]");break}else if(Vt==B0){this.m=4,le(15),Go(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else Go(this.i,this.l,Vt,null),qp(this,Vt);if(W0(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Se!=4||g.length!=0||this.h.h||(this.m=1,le(16),u=!1),this.o=this.o&&u,!u)Go(this.i,this.l,g,"[Invalid Chunked Response]"),Oi(this),Nl(this);else if(g.length>0&&!this.W){this.W=!0;var J=this.j;J.g==this&&J.aa&&!J.P&&(J.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),tm(J),J.P=!0,le(11))}}else Go(this.i,this.l,g,null),qp(this,g);Se==4&&Oi(this),this.o&&!this.K&&(Se==4?y_(this.j,this):(this.o=!1,ed(this)))}else aR(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,le(12)):(this.m=0,le(13)),Oi(this),Nl(this)}}}catch{}finally{}};function Hk(u){if(!W0(u))return u.g.la();const p=u_(u.g);if(p==="")return"";let g="";const C=p.length,O=Cs(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Oi(u),Nl(u),"";u.h.i=new o.TextDecoder}for(let L=0;L<C;L++)u.h.h=!0,g+=u.h.i.decode(p[L],{stream:!(O&&L==C-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function W0(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function qk(u,p){var g=u.C,C=p.indexOf(`
`,g);return C==-1?Gp:(g=Number(p.substring(g,C)),isNaN(g)?B0:(C+=1,C+g>p.length?Gp:(p=p.slice(C,C+g),u.C=C+g,p)))}As.prototype.cancel=function(){this.K=!0,Oi(this)};function ed(u){u.T=Date.now()+u.H,H0(u,u.H)}function H0(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Cn(d(u.aa,u),p)}function Hp(u){u.D&&(o.clearTimeout(u.D),u.D=null)}As.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(Bk(this.i,this.B),this.M!=2&&(U(),le(17)),Oi(this),this.m=2,Nl(this)):H0(this,this.T-u)};function Nl(u){u.j.I==0||u.K||y_(u.j,u)}function Oi(u){Hp(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Yu(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function qp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||Kp(g.h,u))){if(!u.L&&Kp(g.h,u)&&g.I==3){try{var C=g.Ba.g.parse(p)}catch{C=null}if(Array.isArray(C)&&C.length==3){var O=C;if(O[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)od(g),sd(g);else break e;em(g),le(18)}}else g.xa=O[1],0<g.xa-g.K&&O[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=Cn(d(g.Va,g),6e3));Q0(g.h)<=1&&g.ta&&(g.ta=void 0)}else Fi(g,11)}else if((u.L||g.g==u)&&od(g),!k(p))for(O=g.Ba.g.parse(p),p=0;p<O.length;p++){let Je=O[p];const Vt=Je[0];if(!(Vt<=g.K))if(g.K=Vt,Je=Je[1],g.I==2)if(Je[0]=="c"){g.M=Je[1],g.ba=Je[2];const Ar=Je[3];Ar!=null&&(g.ka=Ar,g.j.info("VER="+g.ka));const zi=Je[4];zi!=null&&(g.za=zi,g.j.info("SVER="+g.za));const ks=Je[5];ks!=null&&typeof ks=="number"&&ks>0&&(C=1.5*ks,g.O=C,g.j.info("backChannelRequestTimeoutMs_="+C)),C=g;const Rs=u.g;if(Rs){const ld=Rs.g?Rs.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(ld){var L=C.h;L.g||ld.indexOf("spdy")==-1&&ld.indexOf("quic")==-1&&ld.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(Qp(L,L.h),L.h=null))}if(C.G){const nm=Rs.g?Rs.g.getResponseHeader("X-HTTP-Session-Id"):null;nm&&(C.wa=nm,tt(C.J,C.G,nm))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),C=g;var J=u;if(C.na=__(C,C.L?C.ba:null,C.W),J.L){Y0(C.h,J);var Se=J,Rt=C.O;Rt&&(Se.H=Rt),Se.D&&(Hp(Se),ed(Se)),C.g=J}else m_(C);g.i.length>0&&id(g)}else Je[0]!="stop"&&Je[0]!="close"||Fi(g,7);else g.I==3&&(Je[0]=="stop"||Je[0]=="close"?Je[0]=="stop"?Fi(g,7):Zp(g):Je[0]!="noop"&&g.l&&g.l.qa(Je),g.A=0)}}U(4)}catch{}}var Kk=class{constructor(u,p){this.g=u,this.map=p}};function q0(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function K0(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function Q0(u){return u.h?1:u.g?u.g.size:0}function Kp(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function Qp(u,p){u.g?u.g.add(p):u.h=p}function Y0(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}q0.prototype.cancel=function(){if(this.i=J0(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function J0(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return w(u.i)}var X0=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Qk(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const C=u[g].indexOf("=");let O,L=null;C>=0?(O=u[g].substring(0,C),L=u[g].substring(C+1)):O=u[g],p(O,L?decodeURIComponent(L.replace(/\+/g," ")):"")}}}function bs(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof bs?(this.l=u.l,$l(this,u.j),this.o=u.o,this.g=u.g,Ml(this,u.u),this.h=u.h,Yp(this,s_(u.i)),this.m=u.m):u&&(p=String(u).match(X0))?(this.l=!1,$l(this,p[1]||"",!0),this.o=Vl(p[2]||""),this.g=Vl(p[3]||"",!0),Ml(this,p[4]),this.h=Vl(p[5]||"",!0),Yp(this,p[6]||"",!0),this.m=Vl(p[7]||"")):(this.l=!1,this.i=new Ll(null,this.l))}bs.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Ol(p,Z0,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Ol(p,Z0,!0),"@"),u.push(Dl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Ol(g,g.charAt(0)=="/"?Xk:Jk,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Ol(g,eR)),u.join("")},bs.prototype.resolve=function(u){const p=Sr(this);let g=!!u.j;g?$l(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var C=u.h;if(g)Ml(p,u.u);else if(g=!!u.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var O=p.h.lastIndexOf("/");O!=-1&&(C=p.h.slice(0,O+1)+C)}if(O=C,O==".."||O==".")C="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){C=O.lastIndexOf("/",0)==0,O=O.split("/");const L=[];for(let J=0;J<O.length;){const Se=O[J++];Se=="."?C&&J==O.length&&L.push(""):Se==".."?((L.length>1||L.length==1&&L[0]!="")&&L.pop(),C&&J==O.length&&L.push("")):(L.push(Se),C=!0)}C=L.join("/")}else C=O}return g?p.h=C:g=u.i.toString()!=="",g?Yp(p,s_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function Sr(u){return new bs(u)}function $l(u,p,g){u.j=g?Vl(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Ml(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Yp(u,p,g){p instanceof Ll?(u.i=p,tR(u.i,u.l)):(g||(p=Ol(p,Zk)),u.i=new Ll(p,u.l))}function tt(u,p,g){u.i.set(p,g)}function td(u){return tt(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Vl(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Ol(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,Yk),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function Yk(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var Z0=/[#\/\?@]/g,Jk=/[#\?:]/g,Xk=/[#\?]/g,Zk=/[#\?@]/g,eR=/#/g;function Ll(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Li(u){u.g||(u.g=new Map,u.h=0,u.i&&Qk(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=Ll.prototype,t.add=function(u,p){Li(this),this.i=null,u=Wo(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function e_(u,p){Li(u),p=Wo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function t_(u,p){return Li(u),p=Wo(u,p),u.g.has(p)}t.forEach=function(u,p){Li(this),this.g.forEach(function(g,C){g.forEach(function(O){u.call(p,O,C,this)},this)},this)};function n_(u,p){Li(u);let g=[];if(typeof p=="string")t_(u,p)&&(g=g.concat(u.g.get(Wo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return Li(this),this.i=null,u=Wo(this,u),t_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=n_(this,u),u.length>0?String(u[0]):p):p};function r_(u,p,g){e_(u,p),g.length>0&&(u.i=null,u.g.set(Wo(u,p),w(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let C=0;C<p.length;C++){var g=p[C];const O=Dl(g);g=n_(this,g);for(let L=0;L<g.length;L++){let J=O;g[L]!==""&&(J+="="+Dl(g[L])),u.push(J)}}return this.i=u.join("&")};function s_(u){const p=new Ll;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Wo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function tR(u,p){p&&!u.j&&(Li(u),u.i=null,u.g.forEach(function(g,C){const O=C.toLowerCase();C!=O&&(e_(this,C),r_(this,O,g))},u)),u.j=p}function nR(u,p){const g=new Hn;if(o.Image){const C=new Image;C.onload=h(Ps,g,"TestLoadImage: loaded",!0,p,C),C.onerror=h(Ps,g,"TestLoadImage: error",!1,p,C),C.onabort=h(Ps,g,"TestLoadImage: abort",!1,p,C),C.ontimeout=h(Ps,g,"TestLoadImage: timeout",!1,p,C),o.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=u}else p(!1)}function rR(u,p){const g=new Hn,C=new AbortController,O=setTimeout(()=>{C.abort(),Ps(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:C.signal}).then(L=>{clearTimeout(O),L.ok?Ps(g,"TestPingServer: ok",!0,p):Ps(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(O),Ps(g,"TestPingServer: error",!1,p)})}function Ps(u,p,g,C,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),C(g)}catch{}}function sR(){this.g=new Up}function Jp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Jp,zo),Jp.prototype.g=function(){return new nd(this.i,this.h)};function nd(u,p){Me.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(nd,Me),t=nd.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,zl(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Fl(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,zl(this)),this.g&&(this.readyState=3,zl(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;i_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function i_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Fl(this):zl(this),this.readyState==3&&i_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Fl(this))},t.Na=function(u){this.g&&(this.response=u,Fl(this))},t.ga=function(){this.g&&Fl(this)};function Fl(u){u.readyState=4,u.l=null,u.j=null,u.B=null,zl(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function zl(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(nd.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function o_(u){let p="";return X(u,function(g,C){p+=C,p+=":",p+=g,p+=`\r
`}),p}function Xp(u,p,g){e:{for(C in g){var C=!1;break e}C=!0}C||(g=o_(g),typeof u=="string"?g!=null&&Dl(g):tt(u,p,g))}function gt(u){Me.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(gt,Me);var iR=/^https?$/i,oR=["POST","PUT"];t=gt.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():z0.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(L){a_(this,L);return}if(u=g||"",g=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var O in C)g.set(O,C[O]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(const L of C.keys())g.set(L,C.get(L));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(g.keys()).find(L=>L.toLowerCase()=="content-type"),O=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(oR,p,void 0)>=0)||C||O||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,J]of g)this.g.setRequestHeader(L,J);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(L){a_(this,L)}};function a_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,l_(u),rd(u)}function l_(u){u.A||(u.A=!0,Ie(u,"complete"),Ie(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,Ie(this,"complete"),Ie(this,"abort"),rd(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),rd(this,!0)),gt.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?c_(this):this.Xa())},t.Xa=function(){c_(this)};function c_(u){if(u.h&&typeof i<"u"){if(u.v&&Cs(u)==4)setTimeout(u.Ca.bind(u),0);else if(Ie(u,"readystatechange"),Cs(u)==4){u.h=!1;try{const L=u.ca();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var C;if(C=L===0){let J=String(u.D).match(X0)[1]||null;!J&&o.self&&o.self.location&&(J=o.self.location.protocol.slice(0,-1)),C=!iR.test(J?J.toLowerCase():"")}g=C}if(g)Ie(u,"complete"),Ie(u,"success");else{u.o=6;try{var O=Cs(u)>2?u.g.statusText:""}catch{O=""}u.l=O+" ["+u.ca()+"]",l_(u)}}finally{rd(u)}}}}function rd(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||Ie(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Cs(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Cs(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),zp(p)}};function u_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function aR(u){const p={};u=(u.g&&Cs(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<u.length;C++){if(k(u[C]))continue;var g=Wk(u[C]);const O=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const L=p[O]||[];p[O]=L,L.push(g)}de(p,function(C){return C.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Ul(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function d_(u){this.za=0,this.i=[],this.j=new Hn,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Ul("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Ul("baseRetryDelayMs",5e3,u),this.Za=Ul("retryDelaySeedMs",1e4,u),this.Ta=Ul("forwardChannelMaxRetries",2,u),this.va=Ul("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new q0(u&&u.concurrentRequestLimit),this.Ba=new sR,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=d_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,C){le(0),this.W=u,this.H=p||{},g&&C!==void 0&&(this.H.OSID=g,this.H.OAID=C),this.F=this.X,this.J=__(this,null,this.W),id(this)};function Zp(u){if(h_(u),u.I==3){var p=u.V++,g=Sr(u.J);if(tt(g,"SID",u.M),tt(g,"RID",p),tt(g,"TYPE","terminate"),Bl(u,g),p=new As(u,u.j,p),p.M=2,p.A=td(Sr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=w_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),ed(p)}x_(u)}function sd(u){u.g&&(tm(u),u.g.cancel(),u.g=null)}function h_(u){sd(u),u.v&&(o.clearTimeout(u.v),u.v=null),od(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function id(u){if(!K0(u.h)&&!u.m){u.m=!0;var p=u.Ea;A||v(),j||(A(),j=!0),x.add(p,u),u.D=0}}function lR(u,p){return Q0(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Cn(d(u.Ea,u,p),v_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const O=new As(this,this.j,u);let L=this.o;if(this.U&&(L?(L=pe(L),Oe(L,this.U)):L=this.U),this.u!==null||this.R||(O.J=L,L=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var C=this.i[g];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(p+=C,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=p_(this,O,p),g=Sr(this.J),tt(g,"RID",u),tt(g,"CVER",22),this.G&&tt(g,"X-HTTP-Session-Id",this.G),Bl(this,g),L&&(this.R?p="headers="+Dl(o_(L))+"&"+p:this.u&&Xp(g,this.u,L)),Qp(this.h,O),this.Ra&&tt(g,"TYPE","init"),this.S?(tt(g,"$req",p),tt(g,"SID","null"),O.U=!0,Wp(O,g,null)):Wp(O,g,p),this.I=2}}else this.I==3&&(u?f_(this,u):this.i.length==0||K0(this.h)||f_(this))};function f_(u,p){var g;p?g=p.l:g=u.V++;const C=Sr(u.J);tt(C,"SID",u.M),tt(C,"RID",g),tt(C,"AID",u.K),Bl(u,C),u.u&&u.o&&Xp(C,u.u,u.o),g=new As(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=p_(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Qp(u.h,g),Wp(g,C,p)}function Bl(u,p){u.H&&X(u.H,function(g,C){tt(p,C,g)}),u.l&&X({},function(g,C){tt(p,C,g)})}function p_(u,p,g){g=Math.min(u.i.length,g);const C=u.l?d(u.l.Ka,u.l,u):null;e:{var O=u.i;let Se=-1;for(;;){const Rt=["count="+g];Se==-1?g>0?(Se=O[0].g,Rt.push("ofs="+Se)):Se=0:Rt.push("ofs="+Se);let Je=!0;for(let Vt=0;Vt<g;Vt++){var L=O[Vt].g;const Ar=O[Vt].map;if(L-=Se,L<0)Se=Math.max(0,O[Vt].g-100),Je=!1;else try{L="req"+L+"_"||"";try{var J=Ar instanceof Map?Ar:Object.entries(Ar);for(const[zi,ks]of J){let Rs=ks;a(ks)&&(Rs=jl(ks)),Rt.push(L+zi+"="+encodeURIComponent(Rs))}}catch(zi){throw Rt.push(L+"type="+encodeURIComponent("_badmap")),zi}}catch{C&&C(Ar)}}if(Je){J=Rt.join("&");break e}}J=void 0}return u=u.i.splice(0,g),p.G=u,J}function m_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;A||v(),j||(A(),j=!0),x.add(p,u),u.A=0}}function em(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Cn(d(u.Da,u),v_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,g_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Cn(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,le(10),sd(this),g_(this))};function tm(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function g_(u){u.g=new As(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=Sr(u.na);tt(p,"RID","rpc"),tt(p,"SID",u.M),tt(p,"AID",u.K),tt(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&tt(p,"TO",u.ia),tt(p,"TYPE","xmlhttp"),Bl(u,p),u.u&&u.o&&Xp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=td(Sr(p)),g.u=null,g.R=!0,G0(g,u)}t.Va=function(){this.C!=null&&(this.C=null,sd(this),em(this),le(19))};function od(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function y_(u,p){var g=null;if(u.g==p){od(u),tm(u),u.g=null;var C=2}else if(Kp(u.h,p))g=p.G,Y0(u.h,p),C=1;else return;if(u.I!=0){if(p.o)if(C==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var O=u.D;C=Vi(),Ie(C,new Fe(C,g)),id(u)}else m_(u);else if(O=p.m,O==3||O==0&&p.X>0||!(C==1&&lR(u,p)||C==2&&em(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),O){case 1:Fi(u,5);break;case 4:Fi(u,10);break;case 3:Fi(u,6);break;default:Fi(u,2)}}}function v_(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Fi(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),C=u.Ua;const O=!C;C=new bs(C||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||$l(C,"https"),td(C),O?nR(C.toString(),g):rR(C.toString(),g)}else le(2);u.I=0,u.l&&u.l.pa(p),x_(u),h_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),le(2)):(this.j.info("Failed to ping google.com"),le(1))};function x_(u){if(u.I=0,u.ja=[],u.l){const p=J0(u.h);(p.length!=0||u.i.length!=0)&&(I(u.ja,p),I(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function __(u,p,g){var C=g instanceof bs?Sr(g):new bs(g);if(C.g!="")p&&(C.g=p+"."+C.g),Ml(C,C.u);else{var O=o.location;C=O.protocol,p=p?p+"."+O.hostname:O.hostname,O=+O.port;const L=new bs(null);C&&$l(L,C),p&&(L.g=p),O&&Ml(L,O),g&&(L.h=g),C=L}return g=u.G,p=u.wa,g&&p&&tt(C,g,p),tt(C,"VER",u.ka),Bl(u,C),C}function w_(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new gt(new Jp({ab:g})):new gt(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function I_(){}t=I_.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function ad(){}ad.prototype.g=function(u,p){return new kn(u,p)};function kn(u,p){Me.call(this),this.g=new d_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!k(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!k(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Ho(this)}f(kn,Me),kn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},kn.prototype.close=function(){Zp(this.g)},kn.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=jl(u),u=g);p.i.push(new Kk(p.Ya++,u)),p.I==3&&id(p)},kn.prototype.N=function(){this.g.l=null,delete this.j,Zp(this.g),delete this.g,kn.Z.N.call(this)};function E_(u){Tr.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(E_,Tr);function T_(){Uo.call(this),this.status=1}f(T_,Uo);function Ho(u){this.g=u}f(Ho,I_),Ho.prototype.ra=function(){Ie(this.g,"a")},Ho.prototype.qa=function(u){Ie(this.g,new E_(u))},Ho.prototype.pa=function(u){Ie(this.g,new T_)},Ho.prototype.oa=function(){Ie(this.g,"b")},ad.prototype.createWebChannel=ad.prototype.g,kn.prototype.send=kn.prototype.o,kn.prototype.open=kn.prototype.m,kn.prototype.close=kn.prototype.close,db=function(){return new ad},ub=function(){return Vi()},cb=Zt,wy={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Zu.NO_ERROR=0,Zu.TIMEOUT=8,Zu.HTTP_ERROR=6,yh=Zu,F0.COMPLETE="complete",lb=F0,Ju.EventType=Er,Er.OPEN="a",Er.CLOSE="b",Er.ERROR="c",Er.MESSAGE="d",Me.prototype.listen=Me.prototype.J,hc=Ju,gt.prototype.listenOnce=gt.prototype.K,gt.prototype.getLastError=gt.prototype.Ha,gt.prototype.getLastErrorCode=gt.prototype.ya,gt.prototype.getStatus=gt.prototype.ca,gt.prototype.getResponseJson=gt.prototype.La,gt.prototype.getResponseText=gt.prototype.la,gt.prototype.send=gt.prototype.ea,gt.prototype.setWithCredentials=gt.prototype.Fa,ab=gt}).apply(typeof Pd<"u"?Pd:typeof self<"u"?self:typeof window<"u"?window:{});const p1="@firebase/firestore",m1="4.9.2";/**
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
 */class rn{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}rn.UNAUTHENTICATED=new rn(null),rn.GOOGLE_CREDENTIALS=new rn("google-credentials-uid"),rn.FIRST_PARTY=new rn("first-party-uid"),rn.MOCK_USER=new rn("mock-user");/**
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
 */let _l="12.3.0";/**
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
 */const Io=new ax("@firebase/firestore");function ia(){return Io.logLevel}function G(t,...e){if(Io.logLevel<=Ce.DEBUG){const n=e.map(ux);Io.debug(`Firestore (${_l}): ${t}`,...n)}}function wt(t,...e){if(Io.logLevel<=Ce.ERROR){const n=e.map(ux);Io.error(`Firestore (${_l}): ${t}`,...n)}}function au(t,...e){if(Io.logLevel<=Ce.WARN){const n=e.map(ux);Io.warn(`Firestore (${_l}): ${t}`,...n)}}function ux(t){if(typeof t=="string")return t;try{/**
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
 */function ne(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,hb(t,r,n)}function hb(t,e,n){let r=`FIRESTORE (${_l}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw wt(r),new Error(r)}function ae(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||hb(e,s,r)}function ie(t,e){return t}/**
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
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Y extends vs{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class er{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class EM{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class TM{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(rn.UNAUTHENTICATED))}shutdown(){}}class SM{constructor(e){this.t=e,this.currentUser=rn.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ae(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new er;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new er,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},a=c=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new er)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ae(typeof r.accessToken=="string",31837,{l:r}),new EM(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ae(e===null||typeof e=="string",2055,{h:e}),new rn(e)}}class AM{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=rn.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class bM{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new AM(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(rn.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class g1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class PM{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,$n(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){ae(this.o===void 0,3512);const r=i=>{i.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,G("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new g1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ae(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new g1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function CM(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class dx{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=CM(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function we(t,e){return t<e?-1:t>e?1:0}function Iy(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Lm(s)===Lm(i)?we(s,i):Lm(s)?1:-1}return we(t.length,e.length)}const kM=55296,RM=57343;function Lm(t){const e=t.charCodeAt(0);return e>=kM&&e<=RM}function qa(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function fb(t){return t+"\0"}/**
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
 */const y1="__name__";class kr{constructor(e,n,r){n===void 0?n=0:n>e.length&&ne(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ne(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return kr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof kr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=kr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return we(e.length,n.length)}static compareSegments(e,n){const r=kr.isNumericId(e),s=kr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?kr.extractNumericId(e).compare(kr.extractNumericId(n)):Iy(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return mi.fromString(e.substring(4,e.length-2))}}class Ve extends kr{construct(e,n,r){return new Ve(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Y(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Ve(n)}static emptyPath(){return new Ve([])}}const jM=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class dt extends kr{construct(e,n,r){return new dt(e,n,r)}static isValidIdentifier(e){return jM.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),dt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===y1}static keyField(){return new dt([y1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Y(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Y(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Y(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Y(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new dt(n)}static emptyPath(){return new dt([])}}/**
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
 */class Z{constructor(e){this.path=e}static fromPath(e){return new Z(Ve.fromString(e))}static fromName(e){return new Z(Ve.fromString(e).popFirst(5))}static empty(){return new Z(Ve.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ve.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Ve.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Z(new Ve(e.slice()))}}/**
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
 */function pb(t,e,n){if(!n)throw new Y(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function DM(t,e,n,r){if(e===!0&&r===!0)throw new Y(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function v1(t){if(!Z.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function x1(t){if(Z.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function mb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function hx(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ne(12329,{type:typeof t})}function an(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=hx(t);throw new Y(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function kt(t,e){const n={typeString:t};return e&&(n.value=e),n}function ku(t,e){if(!mb(t))throw new Y(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Y(B.INVALID_ARGUMENT,n);return!0}/**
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
 */const _1=-62135596800,w1=1e6;class Be{static now(){return Be.fromMillis(Date.now())}static fromDate(e){return Be.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*w1);return new Be(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<_1)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/w1}_compareTo(e){return this.seconds===e.seconds?we(this.nanoseconds,e.nanoseconds):we(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Be._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(ku(e,Be._jsonSchema))return new Be(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-_1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Be._jsonSchemaVersion="firestore/timestamp/1.0",Be._jsonSchema={type:kt("string",Be._jsonSchemaVersion),seconds:kt("number"),nanoseconds:kt("number")};/**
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
 */const Ka=-1;class hf{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function Ey(t){return t.fields.find(e=>e.kind===2)}function Hi(t){return t.fields.filter(e=>e.kind!==2)}hf.UNKNOWN_ID=-1;class vh{constructor(e,n){this.fieldPath=e,this.kind=n}}class lu{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new lu(0,Un.min())}}function gb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ue.fromTimestamp(r===1e9?new Be(n+1,0):new Be(n,r));return new Un(s,Z.empty(),e)}function yb(t){return new Un(t.readTime,t.key,Ka)}class Un{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Un(ue.min(),Z.empty(),Ka)}static max(){return new Un(ue.max(),Z.empty(),Ka)}}function fx(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=Z.comparator(t.documentKey,e.documentKey),n!==0?n:we(t.largestBatchId,e.largestBatchId))}/**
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
 */const vb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class xb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Ci(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==vb)throw t;G("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class V{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ne(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new V((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof V?n:V.resolve(n)}catch(n){return V.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):V.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):V.reject(n)}static resolve(e){return new V((n,r)=>{n(e)})}static reject(e){return new V((n,r)=>{r(e)})}static waitFor(e){return new V((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},c=>r(c))}),o=!0,i===s&&n()})}static or(e){let n=V.resolve(!1);for(const r of e)n=n.next(s=>s?V.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new V((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const d=c;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new V((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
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
 */const Nn="SimpleDb";class pp{static open(e,n,r,s){try{return new pp(n,e.transaction(s,r))}catch(i){throw new bc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new er,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new bc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=px(r.target.error);this.S.reject(new bc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(G(Nn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new $M(n)}}class gi{static delete(e){return G(Nn,"Removing database:",e),Qi(qA().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!eb())return!1;if(gi.F())return!0;const e=$t(),n=gi.M(e),r=0<n&&n<10,s=_b(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,gi.M($t())===12.2&&wt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(G(Nn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new bc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Y(B.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Y(B.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new bc(e,o))},s.onupgradeneeded=i=>{G(Nn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{G(Nn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=pp.open(this.db,e,i?"readonly":"readwrite",r),c=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),V.reject(d))).toPromise();return c.catch(()=>{}),await a.D,c}catch(a){const c=a,d=c.name!=="FirebaseError"&&o<3;if(G(Nn,"Transaction failed with error:",c.message,"Retrying:",d),this.close(),!d)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}}function _b(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class NM{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return Qi(this.U.delete())}}class bc extends Y{constructor(e,n){super(B.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function ki(t){return t.name==="IndexedDbTransactionError"}class $M{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(G(Nn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(G(Nn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),Qi(r)}add(e){return G(Nn,"ADD",this.store.name,e,e),Qi(this.store.add(e))}get(e){return Qi(this.store.get(e)).next(n=>(n===void 0&&(n=null),G(Nn,"GET",this.store.name,e,n),n))}delete(e){return G(Nn,"DELETE",this.store.name,e),Qi(this.store.delete(e))}count(){return G(Nn,"COUNT",this.store.name),Qi(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new V((o,a)=>{i.onerror=c=>{a(c.target.error)},i.onsuccess=c=>{o(c.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,c)=>{o.push(c)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new V((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){G(Nn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new V((r,s)=>{n.onerror=i=>{const o=px(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new V((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const c=new NM(a),d=n(a.primaryKey,a.value,c);if(d instanceof V){const h=d.catch(f=>(c.done(),V.reject(f)));r.push(h)}c.isDone?s():c.G===null?a.continue():a.continue(c.G)}}).next(()=>V.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function Qi(t){return new V((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=px(r.target.error);n(s)}})}let I1=!1;function px(t){const e=gi.M($t());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Y("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return I1||(I1=!0,setTimeout(()=>{throw r},0)),r}}return t}const Pc="IndexBackfiller";class MM{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){G(Pc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();G(Pc,`Documents written: ${n}`)}catch(n){ki(n)?G(Pc,"Ignoring IndexedDB error during index backfill: ",n):await Ci(n)}await this.re(6e4)})}}class VM{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return V.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return G(Pc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(G(Pc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=yb(i);fx(o,r)>0&&(r=o)}),new Un(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class En{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}En.ce=-1;/**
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
 */const uo=-1;function Ru(t){return t==null}function cu(t){return t===0&&1/t==-1/0}function wb(t){return typeof t=="number"&&Number.isInteger(t)&&!cu(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */const ff="";function ln(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=E1(e)),e=OM(t.get(n),e);return E1(e)}function OM(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case ff:n+="";break;default:n+=i}}return n}function E1(t){return t+ff+""}function Nr(t){const e=t.length;if(ae(e>=2,64408,{path:t}),e===2)return ae(t.charAt(0)===ff&&t.charAt(1)==="",56145,{path:t}),Ve.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(ff,i);switch((o<0||o>n)&&ne(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let c;s.length===0?c=a:(s+=a,c=s,s=""),r.push(c);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:ne(61167,{path:t})}i=o+2}return new Ve(r)}/**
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
 */const qi="remoteDocuments",ju="owner",Qo="owner",uu="mutationQueues",LM="userId",dr="mutations",T1="batchId",ro="userMutationsIndex",S1=["userId","batchId"];/**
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
 */function xh(t,e){return[t,ln(e)]}function Ib(t,e,n){return[t,ln(e),n]}const FM={},Qa="documentMutations",pf="remoteDocumentsV14",zM=["prefixPath","collectionGroup","readTime","documentId"],_h="documentKeyIndex",UM=["prefixPath","collectionGroup","documentId"],Eb="collectionGroupIndex",BM=["collectionGroup","readTime","prefixPath","documentId"],du="remoteDocumentGlobal",Ty="remoteDocumentGlobalKey",Ya="targets",Tb="queryTargetsIndex",GM=["canonicalId","targetId"],Ja="targetDocuments",WM=["targetId","path"],mx="documentTargetsIndex",HM=["path","targetId"],mf="targetGlobalKey",ho="targetGlobal",hu="collectionParents",qM=["collectionId","parent"],Xa="clientMetadata",KM="clientId",mp="bundles",QM="bundleId",gp="namedQueries",YM="name",gx="indexConfiguration",JM="indexId",Sy="collectionGroupIndex",XM="collectionGroup",Cc="indexState",ZM=["indexId","uid"],Sb="sequenceNumberIndex",eV=["uid","sequenceNumber"],kc="indexEntries",tV=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Ab="documentKeyIndex",nV=["indexId","uid","orderedDocumentKey"],yp="documentOverlays",rV=["userId","collectionPath","documentId"],Ay="collectionPathOverlayIndex",sV=["userId","collectionPath","largestBatchId"],bb="collectionGroupOverlayIndex",iV=["userId","collectionGroup","largestBatchId"],yx="globals",oV="name",Pb=[uu,dr,Qa,qi,Ya,ju,ho,Ja,Xa,du,hu,mp,gp],aV=[...Pb,yp],Cb=[uu,dr,Qa,pf,Ya,ju,ho,Ja,Xa,du,hu,mp,gp,yp],kb=Cb,vx=[...kb,gx,Cc,kc],lV=vx,Rb=[...vx,yx],cV=Rb;/**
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
 */class by extends xb{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function Mt(t,e){const n=ie(t);return gi.O(n.le,e)}/**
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
 */function A1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Ri(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function jb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class et{constructor(e,n){this.comparator=e,this.root=n||qt.EMPTY}insert(e,n){return new et(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,qt.BLACK,null,null))}remove(e){return new et(this.comparator,this.root.remove(e,this.comparator).copy(null,null,qt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Cd(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Cd(this.root,e,this.comparator,!1)}getReverseIterator(){return new Cd(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Cd(this.root,e,this.comparator,!0)}}class Cd{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class qt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??qt.RED,this.left=s??qt.EMPTY,this.right=i??qt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new qt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return qt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return qt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,qt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,qt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ne(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ne(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ne(27949);return e+(this.isRed()?0:1)}}qt.EMPTY=null,qt.RED=!0,qt.BLACK=!1;qt.EMPTY=new class{constructor(){this.size=0}get key(){throw ne(57766)}get value(){throw ne(16141)}get color(){throw ne(16727)}get left(){throw ne(29726)}get right(){throw ne(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new qt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class qe{constructor(e){this.comparator=e,this.data=new et(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new b1(this.data.getIterator())}getIteratorFrom(e){return new b1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof qe)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new qe(this.comparator);return n.data=e,n}}class b1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Yo(t){return t.hasNext()?t.getNext():void 0}/**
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
 */class Tn{constructor(e){this.fields=e,e.sort(dt.comparator)}static empty(){return new Tn([])}unionWith(e){let n=new qe(dt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Tn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return qa(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Db extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class Et{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Db("Invalid base64 string: "+i):i}}(e);return new Et(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new Et(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return we(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Et.EMPTY_BYTE_STRING=new Et("");const uV=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function fs(t){if(ae(!!t,39018),typeof t=="string"){let e=0;const n=uV.exec(t);if(ae(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:at(t.seconds),nanos:at(t.nanos)}}function at(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ps(t){return typeof t=="string"?Et.fromBase64String(t):Et.fromUint8Array(t)}/**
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
 */const Nb="server_timestamp",$b="__type__",Mb="__previous_value__",Vb="__local_write_time__";function xx(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[$b])==null?void 0:r.stringValue)===Nb}function vp(t){const e=t.mapValue.fields[Mb];return xx(e)?vp(e):e}function fu(t){const e=fs(t.mapValue.fields[Vb].timestampValue);return new Be(e.seconds,e.nanos)}/**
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
 */class dV{constructor(e,n,r,s,i,o,a,c,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=h}}const gf="(default)";class Eo{constructor(e,n){this.projectId=e,this.database=n||gf}static empty(){return new Eo("","")}get isDefaultDatabase(){return this.database===gf}isEqual(e){return e instanceof Eo&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const _x="__type__",Ob="__max__",Ys={mapValue:{fields:{__type__:{stringValue:Ob}}}},wx="__vector__",Za="value",wh={nullValue:"NULL_VALUE"};function _i(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?xx(t)?4:Lb(t)?9007199254740991:xp(t)?10:11:ne(28295,{value:t})}function Br(t,e){if(t===e)return!0;const n=_i(t);if(n!==_i(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return fu(t).isEqual(fu(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=fs(s.timestampValue),a=fs(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ps(s.bytesValue).isEqual(ps(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return at(s.geoPointValue.latitude)===at(i.geoPointValue.latitude)&&at(s.geoPointValue.longitude)===at(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return at(s.integerValue)===at(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=at(s.doubleValue),a=at(i.doubleValue);return o===a?cu(o)===cu(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return qa(t.arrayValue.values||[],e.arrayValue.values||[],Br);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(A1(o)!==A1(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!Br(o[c],a[c])))return!1;return!0}(t,e);default:return ne(52216,{left:t})}}function pu(t,e){return(t.values||[]).find(n=>Br(n,e))!==void 0}function wi(t,e){if(t===e)return 0;const n=_i(t),r=_i(e);if(n!==r)return we(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return we(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=at(i.integerValue||i.doubleValue),c=at(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return P1(t.timestampValue,e.timestampValue);case 4:return P1(fu(t),fu(e));case 5:return Iy(t.stringValue,e.stringValue);case 6:return function(i,o){const a=ps(i),c=ps(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),c=o.split("/");for(let d=0;d<a.length&&d<c.length;d++){const h=we(a[d],c[d]);if(h!==0)return h}return we(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=we(at(i.latitude),at(o.latitude));return a!==0?a:we(at(i.longitude),at(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return C1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,w,I,P;const a=i.fields||{},c=o.fields||{},d=(m=a[Za])==null?void 0:m.arrayValue,h=(w=c[Za])==null?void 0:w.arrayValue,f=we(((I=d==null?void 0:d.values)==null?void 0:I.length)||0,((P=h==null?void 0:h.values)==null?void 0:P.length)||0);return f!==0?f:C1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Ys.mapValue&&o===Ys.mapValue)return 0;if(i===Ys.mapValue)return 1;if(o===Ys.mapValue)return-1;const a=i.fields||{},c=Object.keys(a),d=o.fields||{},h=Object.keys(d);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const m=Iy(c[f],h[f]);if(m!==0)return m;const w=wi(a[c[f]],d[h[f]]);if(w!==0)return w}return we(c.length,h.length)}(t.mapValue,e.mapValue);default:throw ne(23264,{he:n})}}function P1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return we(t,e);const n=fs(t),r=fs(e),s=we(n.seconds,r.seconds);return s!==0?s:we(n.nanos,r.nanos)}function C1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=wi(n[s],r[s]);if(i)return i}return we(n.length,r.length)}function el(t){return Py(t)}function Py(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=fs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ps(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return Z.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Py(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Py(n.fields[o])}`;return s+"}"}(t.mapValue):ne(61005,{value:t})}function Ih(t){switch(_i(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=vp(t);return e?16+Ih(e):16;case 5:return 2*t.stringValue.length;case 6:return ps(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Ih(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Ri(r.fields,(i,o)=>{s+=i.length+Ih(o)}),s}(t.mapValue);default:throw ne(13486,{value:t})}}function Ix(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Cy(t){return!!t&&"integerValue"in t}function mu(t){return!!t&&"arrayValue"in t}function k1(t){return!!t&&"nullValue"in t}function R1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Eh(t){return!!t&&"mapValue"in t}function xp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[_x])==null?void 0:r.stringValue)===wx}function Rc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Ri(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Rc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Rc(t.arrayValue.values[n]);return e}return{...t}}function Lb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Ob}const Fb={mapValue:{fields:{[_x]:{stringValue:wx},[Za]:{arrayValue:{}}}}};function hV(t){return"nullValue"in t?wh:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?Ix(Eo.empty(),Z.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?xp(t)?Fb:{mapValue:{}}:ne(35942,{value:t})}function fV(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?Ix(Eo.empty(),Z.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Fb:"mapValue"in t?xp(t)?{mapValue:{}}:Ys:ne(61959,{value:t})}function j1(t,e){const n=wi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function D1(t,e){const n=wi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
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
 */class Qt{constructor(e){this.value=e}static empty(){return new Qt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Eh(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Rc(n)}setAll(e){let n=dt.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=Rc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Eh(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Br(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Eh(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Ri(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Qt(Rc(this.value))}}function zb(t){const e=[];return Ri(t.fields,(n,r)=>{const s=new dt([n]);if(Eh(r)){const i=zb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new Tn(e)}/**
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
 */class ct{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new ct(e,0,ue.min(),ue.min(),ue.min(),Qt.empty(),0)}static newFoundDocument(e,n,r,s){return new ct(e,1,n,ue.min(),r,s,0)}static newNoDocument(e,n){return new ct(e,2,n,ue.min(),ue.min(),Qt.empty(),0)}static newUnknownDocument(e,n){return new ct(e,3,n,ue.min(),ue.min(),Qt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ue.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Qt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Qt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ue.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof ct&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new ct(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class tl{constructor(e,n){this.position=e,this.inclusive=n}}function N1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=Z.comparator(Z.fromName(o.referenceValue),n.key):r=wi(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function $1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Br(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class yf{constructor(e,n="asc"){this.field=e,this.dir=n}}function pV(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Ub{}class ke extends Ub{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new mV(e,n,r):n==="array-contains"?new vV(e,r):n==="in"?new Kb(e,r):n==="not-in"?new xV(e,r):n==="array-contains-any"?new _V(e,r):new ke(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new gV(e,r):new yV(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(wi(n,this.value)):n!==null&&_i(this.value)===_i(n)&&this.matchesComparison(wi(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ne(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Qe extends Ub{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Qe(e,n)}matches(e){return nl(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function nl(t){return t.op==="and"}function ky(t){return t.op==="or"}function Ex(t){return Bb(t)&&nl(t)}function Bb(t){for(const e of t.filters)if(e instanceof Qe)return!1;return!0}function Ry(t){if(t instanceof ke)return t.field.canonicalString()+t.op.toString()+el(t.value);if(Ex(t))return t.filters.map(e=>Ry(e)).join(",");{const e=t.filters.map(n=>Ry(n)).join(",");return`${t.op}(${e})`}}function Gb(t,e){return t instanceof ke?function(r,s){return s instanceof ke&&r.op===s.op&&r.field.isEqual(s.field)&&Br(r.value,s.value)}(t,e):t instanceof Qe?function(r,s){return s instanceof Qe&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&Gb(o,s.filters[a]),!0):!1}(t,e):void ne(19439)}function Wb(t,e){const n=t.filters.concat(e);return Qe.create(n,t.op)}function Hb(t){return t instanceof ke?function(n){return`${n.field.canonicalString()} ${n.op} ${el(n.value)}`}(t):t instanceof Qe?function(n){return n.op.toString()+" {"+n.getFilters().map(Hb).join(" ,")+"}"}(t):"Filter"}class mV extends ke{constructor(e,n,r){super(e,n,r),this.key=Z.fromName(r.referenceValue)}matches(e){const n=Z.comparator(e.key,this.key);return this.matchesComparison(n)}}class gV extends ke{constructor(e,n){super(e,"in",n),this.keys=qb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class yV extends ke{constructor(e,n){super(e,"not-in",n),this.keys=qb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function qb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>Z.fromName(r.referenceValue))}class vV extends ke{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return mu(n)&&pu(n.arrayValue,this.value)}}class Kb extends ke{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&pu(this.value.arrayValue,n)}}class xV extends ke{constructor(e,n){super(e,"not-in",n)}matches(e){if(pu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!pu(this.value.arrayValue,n)}}class _V extends ke{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!mu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>pu(this.value.arrayValue,r))}}/**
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
 */class wV{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function jy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new wV(t,e,n,r,s,i,o)}function To(t){const e=ie(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Ry(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Ru(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>el(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>el(r)).join(",")),e.Te=n}return e.Te}function Du(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!pV(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Gb(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!$1(t.startAt,e.startAt)&&$1(t.endAt,e.endAt)}function vf(t){return Z.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function xf(t,e){return t.filters.filter(n=>n instanceof ke&&n.field.isEqual(e))}function M1(t,e,n){let r=wh,s=!0;for(const i of xf(t,e)){let o=wh,a=!0;switch(i.op){case"<":case"<=":o=hV(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=wh}j1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];j1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function V1(t,e,n){let r=Ys,s=!0;for(const i of xf(t,e)){let o=Ys,a=!0;switch(i.op){case">=":case">":o=fV(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Ys}D1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];D1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class _p{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function Qb(t,e,n,r,s,i,o,a){return new _p(t,e,n,r,s,i,o,a)}function Nu(t){return new _p(t)}function O1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function IV(t){return t.collectionGroup!==null}function jc(t){const e=ie(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new qe(dt.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new yf(i,r))}),n.has(dt.keyField().canonicalString())||e.Ie.push(new yf(dt.keyField(),r))}return e.Ie}function Fn(t){const e=ie(t);return e.Ee||(e.Ee=EV(e,jc(t))),e.Ee}function EV(t,e){if(t.limitType==="F")return jy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new yf(s.field,i)});const n=t.endAt?new tl(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new tl(t.startAt.position,t.startAt.inclusive):null;return jy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Dy(t,e,n){return new _p(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function wp(t,e){return Du(Fn(t),Fn(e))&&t.limitType===e.limitType}function Yb(t){return`${To(Fn(t))}|lt:${t.limitType}`}function oa(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Hb(s)).join(", ")}]`),Ru(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>el(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>el(s)).join(",")),`Target(${r})`}(Fn(t))}; limitType=${t.limitType})`}function $u(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):Z.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of jc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,c){const d=N1(o,a,c);return o.inclusive?d<=0:d<0}(r.startAt,jc(r),s)||r.endAt&&!function(o,a,c){const d=N1(o,a,c);return o.inclusive?d>=0:d>0}(r.endAt,jc(r),s))}(t,e)}function Jb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Xb(t){return(e,n)=>{let r=!1;for(const s of jc(t)){const i=TV(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function TV(t,e,n){const r=t.field.isKeyField()?Z.comparator(e.key,n.key):function(i,o,a){const c=o.data.field(i),d=a.data.field(i);return c!==null&&d!==null?wi(c,d):ne(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ne(19790,{direction:t.dir})}}/**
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
 */class xs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Ri(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return jb(this.inner)}size(){return this.innerSize}}/**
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
 */const SV=new et(Z.comparator);function On(){return SV}const Zb=new et(Z.comparator);function fc(...t){let e=Zb;for(const n of t)e=e.insert(n.key,n);return e}function eP(t){let e=Zb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function $r(){return Dc()}function tP(){return Dc()}function Dc(){return new xs(t=>t.toString(),(t,e)=>t.isEqual(e))}const AV=new et(Z.comparator),bV=new qe(Z.comparator);function be(...t){let e=bV;for(const n of t)e=e.add(n);return e}const PV=new qe(we);function Tx(){return PV}/**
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
 */function Sx(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:cu(e)?"-0":e}}function nP(t){return{integerValue:""+t}}function rP(t,e){return wb(e)?nP(e):Sx(t,e)}/**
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
 */class Ip{constructor(){this._=void 0}}function CV(t,e,n){return t instanceof rl?function(s,i){const o={fields:{[$b]:{stringValue:Nb},[Vb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&xx(i)&&(i=vp(i)),i&&(o.fields[Mb]=i),{mapValue:o}}(n,e):t instanceof So?iP(t,e):t instanceof Ao?oP(t,e):function(s,i){const o=sP(s,i),a=L1(o)+L1(s.Ae);return Cy(o)&&Cy(s.Ae)?nP(a):Sx(s.serializer,a)}(t,e)}function kV(t,e,n){return t instanceof So?iP(t,e):t instanceof Ao?oP(t,e):n}function sP(t,e){return t instanceof sl?function(r){return Cy(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class rl extends Ip{}class So extends Ip{constructor(e){super(),this.elements=e}}function iP(t,e){const n=aP(e);for(const r of t.elements)n.some(s=>Br(s,r))||n.push(r);return{arrayValue:{values:n}}}class Ao extends Ip{constructor(e){super(),this.elements=e}}function oP(t,e){let n=aP(e);for(const r of t.elements)n=n.filter(s=>!Br(s,r));return{arrayValue:{values:n}}}class sl extends Ip{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function L1(t){return at(t.integerValue||t.doubleValue)}function aP(t){return mu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class Mu{constructor(e,n){this.field=e,this.transform=n}}function RV(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof So&&s instanceof So||r instanceof Ao&&s instanceof Ao?qa(r.elements,s.elements,Br):r instanceof sl&&s instanceof sl?Br(r.Ae,s.Ae):r instanceof rl&&s instanceof rl}(t.transform,e.transform)}class jV{constructor(e,n){this.version=e,this.transformResults=n}}class ht{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ht}static exists(e){return new ht(void 0,e)}static updateTime(e){return new ht(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Th(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Ep{}function lP(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Il(t.key,ht.none()):new wl(t.key,t.data,ht.none());{const n=t.data,r=Qt.empty();let s=new qe(dt.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new _s(t.key,r,new Tn(s.toArray()),ht.none())}}function DV(t,e,n){t instanceof wl?function(s,i,o){const a=s.value.clone(),c=z1(s.fieldTransforms,i,o.transformResults);a.setAll(c),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof _s?function(s,i,o){if(!Th(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=z1(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(cP(s)),c.setAll(a),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Nc(t,e,n,r){return t instanceof wl?function(i,o,a,c){if(!Th(i.precondition,o))return a;const d=i.value.clone(),h=U1(i.fieldTransforms,c,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof _s?function(i,o,a,c){if(!Th(i.precondition,o))return a;const d=U1(i.fieldTransforms,c,o),h=o.data;return h.setAll(cP(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return Th(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function NV(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=sP(r.transform,s||null);i!=null&&(n===null&&(n=Qt.empty()),n.set(r.field,i))}return n||null}function F1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&qa(r,s,(i,o)=>RV(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class wl extends Ep{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class _s extends Ep{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function cP(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function z1(t,e,n){const r=new Map;ae(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,kV(o,a,n[s]))}return r}function U1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,CV(i,o,e))}return r}class Il extends Ep{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Ax extends Ep{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class bx{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&DV(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Nc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Nc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=tP();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const c=lP(o,a);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(ue.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),be())}isEqual(e){return this.batchId===e.batchId&&qa(this.mutations,e.mutations,(n,r)=>F1(n,r))&&qa(this.baseMutations,e.baseMutations,(n,r)=>F1(n,r))}}class Px{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){ae(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return AV}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Px(e,n,r,s)}}/**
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
 */let Cx=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class $V{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var Tt,je;function uP(t){switch(t){case B.OK:return ne(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return ne(15467,{code:t})}}function dP(t){if(t===void 0)return wt("GRPC error has no .code"),B.UNKNOWN;switch(t){case Tt.OK:return B.OK;case Tt.CANCELLED:return B.CANCELLED;case Tt.UNKNOWN:return B.UNKNOWN;case Tt.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case Tt.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case Tt.INTERNAL:return B.INTERNAL;case Tt.UNAVAILABLE:return B.UNAVAILABLE;case Tt.UNAUTHENTICATED:return B.UNAUTHENTICATED;case Tt.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case Tt.NOT_FOUND:return B.NOT_FOUND;case Tt.ALREADY_EXISTS:return B.ALREADY_EXISTS;case Tt.PERMISSION_DENIED:return B.PERMISSION_DENIED;case Tt.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case Tt.ABORTED:return B.ABORTED;case Tt.OUT_OF_RANGE:return B.OUT_OF_RANGE;case Tt.UNIMPLEMENTED:return B.UNIMPLEMENTED;case Tt.DATA_LOSS:return B.DATA_LOSS;default:return ne(39323,{code:t})}}(je=Tt||(Tt={}))[je.OK=0]="OK",je[je.CANCELLED=1]="CANCELLED",je[je.UNKNOWN=2]="UNKNOWN",je[je.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",je[je.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",je[je.NOT_FOUND=5]="NOT_FOUND",je[je.ALREADY_EXISTS=6]="ALREADY_EXISTS",je[je.PERMISSION_DENIED=7]="PERMISSION_DENIED",je[je.UNAUTHENTICATED=16]="UNAUTHENTICATED",je[je.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",je[je.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",je[je.ABORTED=10]="ABORTED",je[je.OUT_OF_RANGE=11]="OUT_OF_RANGE",je[je.UNIMPLEMENTED=12]="UNIMPLEMENTED",je[je.INTERNAL=13]="INTERNAL",je[je.UNAVAILABLE=14]="UNAVAILABLE",je[je.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function MV(){return new TextEncoder}/**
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
 */const VV=new mi([4294967295,4294967295],0);function B1(t){const e=MV().encode(t),n=new ob;return n.update(e),new Uint8Array(n.digest())}function G1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new mi([n,r],0),new mi([s,i],0)]}class kx{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new pc(`Invalid padding: ${n}`);if(r<0)throw new pc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new pc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new pc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=mi.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(mi.fromNumber(r)));return s.compare(VV)===1&&(s=new mi([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=B1(e),[r,s]=G1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new kx(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=B1(e),[r,s]=G1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class pc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Vu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Ou.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Vu(ue.min(),s,new et(we),On(),be())}}class Ou{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Ou(r,n,be(),be(),be())}}/**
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
 */class Sh{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class hP{constructor(e,n){this.targetId=e,this.Ce=n}}class fP{constructor(e,n,r=Et.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class W1{constructor(){this.ve=0,this.Fe=H1(),this.Me=Et.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=be(),n=be(),r=be();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ne(38017,{changeType:i})}}),new Ou(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=H1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ae(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class OV{constructor(e){this.Ge=e,this.ze=new Map,this.je=On(),this.Je=kd(),this.He=kd(),this.Ye=new et(we)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ne(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(vf(i))if(r===0){const o=new Z(i.path);this.et(n,o,ct.newNoDocument(o,ue.min()))}else ae(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),c=a?this.ct(a,e,o):1;if(c!==0){this.it(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=ps(r).toUint8Array()}catch(c){if(c instanceof Db)return au("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new kx(o,s,i)}catch(c){return au(c instanceof pc?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&vf(a.target)){const c=new Z(a.target.path);this.It(c).has(o)||this.Et(o,c)||this.et(o,c,ct.newNoDocument(c,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=be();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Vu(e,n,this.Ye,this.je,r);return this.je=On(),this.Je=kd(),this.He=kd(),this.Ye=new et(we),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new W1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new qe(we),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new qe(we),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||G("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new W1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function kd(){return new et(Z.comparator)}function H1(){return new et(Z.comparator)}const LV={asc:"ASCENDING",desc:"DESCENDING"},FV={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},zV={and:"AND",or:"OR"};class UV{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function Ny(t,e){return t.useProto3Json||Ru(e)?e:{value:e}}function il(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function pP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function BV(t,e){return il(t,e.toTimestamp())}function Bt(t){return ae(!!t,49232),ue.fromTimestamp(function(n){const r=fs(n);return new Be(r.seconds,r.nanos)}(t))}function Rx(t,e){return $y(t,e).canonicalString()}function $y(t,e){const n=function(s){return new Ve(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function mP(t){const e=Ve.fromString(t);return ae(TP(e),10190,{key:e.toString()}),e}function gu(t,e){return Rx(t.databaseId,e.path)}function rs(t,e){const n=mP(e);if(n.get(1)!==t.databaseId.projectId)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new Z(vP(n))}function gP(t,e){return Rx(t.databaseId,e)}function yP(t){const e=mP(t);return e.length===4?Ve.emptyPath():vP(e)}function My(t){return new Ve(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function vP(t){return ae(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function q1(t,e,n){return{name:gu(t,e),fields:n.value.mapValue.fields}}function GV(t,e,n){const r=rs(t,e.name),s=Bt(e.updateTime),i=e.createTime?Bt(e.createTime):ue.min(),o=new Qt({mapValue:{fields:e.fields}}),a=ct.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function WV(t,e){return"found"in e?function(r,s){ae(!!s.found,43571),s.found.name,s.found.updateTime;const i=rs(r,s.found.name),o=Bt(s.found.updateTime),a=s.found.createTime?Bt(s.found.createTime):ue.min(),c=new Qt({mapValue:{fields:s.found.fields}});return ct.newFoundDocument(i,o,a,c)}(t,e):"missing"in e?function(r,s){ae(!!s.missing,3894),ae(!!s.readTime,22933);const i=rs(r,s.missing),o=Bt(s.readTime);return ct.newNoDocument(i,o)}(t,e):ne(7234,{result:e})}function HV(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ne(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(ae(h===void 0||typeof h=="string",58123),Et.fromBase64String(h||"")):(ae(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Et.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?B.UNKNOWN:dP(d.code);return new Y(h,d.message||"")}(o);n=new fP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=rs(t,r.document.name),i=Bt(r.document.updateTime),o=r.document.createTime?Bt(r.document.createTime):ue.min(),a=new Qt({mapValue:{fields:r.document.fields}}),c=ct.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new Sh(d,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=rs(t,r.document),i=r.readTime?Bt(r.readTime):ue.min(),o=ct.newNoDocument(s,i),a=r.removedTargetIds||[];n=new Sh([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=rs(t,r.document),i=r.removedTargetIds||[];n=new Sh([],i,s,null)}else{if(!("filter"in e))return ne(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new $V(s,i),a=r.targetId;n=new hP(a,o)}}return n}function yu(t,e){let n;if(e instanceof wl)n={update:q1(t,e.key,e.value)};else if(e instanceof Il)n={delete:gu(t,e.key)};else if(e instanceof _s)n={update:q1(t,e.key,e.data),updateMask:XV(e.fieldMask)};else{if(!(e instanceof Ax))return ne(16599,{Vt:e.type});n={verify:gu(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof rl)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof So)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Ao)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof sl)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw ne(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:BV(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ne(27497)}(t,e.precondition)),n}function Vy(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?ht.updateTime(Bt(i.updateTime)):i.exists!==void 0?ht.exists(i.exists):ht.none()}(e.currentDocument):ht.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let c=null;if("setToServerValue"in a)ae(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),c=new rl;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];c=new So(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];c=new Ao(h)}else"increment"in a?c=new sl(o,a.increment):ne(16584,{proto:a});const d=dt.fromServerFormat(a.fieldPath);return new Mu(d,c)}(t,s)):[];if(e.update){e.update.name;const s=rs(t,e.update.name),i=new Qt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(c){const d=c.fieldPaths||[];return new Tn(d.map(h=>dt.fromServerFormat(h)))}(e.updateMask);return new _s(s,i,o,n,r)}return new wl(s,i,n,r)}if(e.delete){const s=rs(t,e.delete);return new Il(s,n)}if(e.verify){const s=rs(t,e.verify);return new Ax(s,n)}return ne(1463,{proto:e})}function qV(t,e){return t&&t.length>0?(ae(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Bt(s.updateTime):Bt(i);return o.isEqual(ue.min())&&(o=Bt(i)),new jV(o,s.transformResults||[])}(n,e))):[]}function xP(t,e){return{documents:[gP(t,e.path)]}}function _P(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=gP(t,s);const i=function(d){if(d.length!==0)return EP(Qe.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:aa(m.field),direction:QV(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=Ny(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function wP(t){let e=yP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){ae(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=IP(f);return m instanceof Qe&&Ex(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(I){return new yf(la(I.field),function(S){switch(S){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(I.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Ru(m)?null:m}(n.limit));let c=null;n.startAt&&(c=function(f){const m=!!f.before,w=f.values||[];return new tl(w,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,w=f.values||[];return new tl(w,m)}(n.endAt)),Qb(e,s,o,i,a,"F",c,d)}function KV(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ne(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function IP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=la(n.unaryFilter.field);return ke.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=la(n.unaryFilter.field);return ke.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=la(n.unaryFilter.field);return ke.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=la(n.unaryFilter.field);return ke.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ne(61313);default:return ne(60726)}}(t):t.fieldFilter!==void 0?function(n){return ke.create(la(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ne(58110);default:return ne(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Qe.create(n.compositeFilter.filters.map(r=>IP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ne(1026)}}(n.compositeFilter.op))}(t):ne(30097,{filter:t})}function QV(t){return LV[t]}function YV(t){return FV[t]}function JV(t){return zV[t]}function aa(t){return{fieldPath:t.canonicalString()}}function la(t){return dt.fromServerFormat(t.fieldPath)}function EP(t){return t instanceof ke?function(n){if(n.op==="=="){if(R1(n.value))return{unaryFilter:{field:aa(n.field),op:"IS_NAN"}};if(k1(n.value))return{unaryFilter:{field:aa(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(R1(n.value))return{unaryFilter:{field:aa(n.field),op:"IS_NOT_NAN"}};if(k1(n.value))return{unaryFilter:{field:aa(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:aa(n.field),op:YV(n.op),value:n.value}}}(t):t instanceof Qe?function(n){const r=n.getFilters().map(s=>EP(s));return r.length===1?r[0]:{compositeFilter:{op:JV(n.op),filters:r}}}(t):ne(54877,{filter:t})}function XV(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function TP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class Zr{constructor(e,n,r,s,i=ue.min(),o=ue.min(),a=Et.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new Zr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Zr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Zr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Zr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class SP{constructor(e){this.yt=e}}function ZV(t,e){let n;if(e.document)n=GV(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=Z.fromSegments(e.noDocument.path),s=Po(e.noDocument.readTime);n=ct.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return ne(56709);{const r=Z.fromSegments(e.unknownDocument.path),s=Po(e.unknownDocument.version);n=ct.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Be(s[0],s[1]);return ue.fromTimestamp(i)}(e.readTime)),n}function K1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:_f(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:gu(i,o.key),fields:o.data.value.mapValue.fields,updateTime:il(i,o.version.toTimestamp()),createTime:il(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:bo(e.version)};else{if(!e.isUnknownDocument())return ne(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:bo(e.version)}}return r}function _f(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function bo(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Po(t){const e=new Be(t.seconds,t.nanoseconds);return ue.fromTimestamp(e)}function Yi(t,e){const n=(e.baseMutations||[]).map(i=>Vy(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>Vy(t.yt,i)),s=Be.fromMillis(e.localWriteTimeMs);return new bx(e.batchId,s,n,r)}function mc(t){const e=Po(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?Po(t.lastLimboFreeSnapshotVersion):ue.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return ae(o===1,1966,{count:o}),Fn(Nu(yP(i.documents[0])))}(t.query):function(i){return Fn(wP(i))}(t.query),new Zr(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,Et.fromBase64String(t.resumeToken))}function AP(t,e){const n=bo(e.snapshotVersion),r=bo(e.lastLimboFreeSnapshotVersion);let s;s=vf(e.target)?xP(t.yt,e.target):_P(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:To(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function bP(t){const e=wP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Dy(e,e.limit,"L"):e}function Fm(t,e){return new Cx(e.largestBatchId,Vy(t.yt,e.overlayMutation))}function Q1(t,e){const n=e.path.lastSegment();return[t,ln(e.path.popLast()),n]}function Y1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:bo(r.readTime),documentKey:ln(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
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
 */class e4{getBundleMetadata(e,n){return J1(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:Po(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return J1(e).put(function(s){return{bundleId:s.id,createTime:bo(Bt(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return X1(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:bP(i.bundledQuery),readTime:Po(i.readTime)}}(r)})}saveNamedQuery(e,n){return X1(e).put(function(s){return{name:s.name,readTime:bo(Bt(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function J1(t){return Mt(t,mp)}function X1(t){return Mt(t,gp)}/**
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
 */class Tp{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new Tp(e,r)}getOverlay(e,n){return Xl(e).get(Q1(this.userId,n)).next(r=>r?Fm(this.serializer,r):null)}getOverlays(e,n){const r=$r();return V.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new Cx(n,o);s.push(this.St(e,a))}),V.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(ln(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Xl(e).Z(Ay,a))}),V.waitFor(i)}getOverlaysForCollection(e,n,r){const s=$r(),i=ln(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Xl(e).J(Ay,o).next(a=>{for(const c of a){const d=Fm(this.serializer,c);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=$r();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Xl(e).ee({index:bb,range:a},(c,d,h)=>{const f=Fm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Xl(e).put(function(s,i,o){const[a,c,d]=Q1(i,o.mutation.key);return{userId:i,collectionPath:c,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:yu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Xl(t){return Mt(t,yp)}/**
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
 */class t4{bt(e){return Mt(e,yx)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?Et.fromUint8Array(r):Et.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Ji{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(at(e.integerValue));else if("doubleValue"in e){const r=at(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),cu(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=fs(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(ps(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Lb(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):xp(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):ne(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=Za,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(at(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),Z.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Ji.Kt=new Ji;/**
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
 */const Jo=255;function n4(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function Z1(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=n4(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class r4{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=Z1(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=Z1(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Jo),this.sn(255)}_n(){this.an(Jo),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Jo?(this.sn(Jo),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Jo?(this.an(Jo),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class s4{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class i4{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Zl{constructor(){this.cn=new r4,this.ln=new s4(this.cn),this.hn=new i4(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Xi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Xi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:Ah(this.En),directionalValue:Ah(this.dn),orderedDocumentKey:Ah(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function Ds(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=eI(t.En,e.En),n!==0?n:(n=eI(t.dn,e.dn),n!==0?n:Z.comparator(t.In,e.In)))}function eI(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function Ah(t){return ZA()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function tI(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class nI{constructor(e){this.mn=new qe((n,r)=>dt.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(ae(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=Ey(e);if(n!==void 0&&!this.wn(n))return!1;const r=Hi(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const c=r[i];if(!this.Sn(a,c)||!this.bn(this.fn[o++],c))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new qe(dt.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new vh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new vh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new vh(r.field,r.dir==="asc"?0:1)));return new hf(hf.UNKNOWN_ID,this.collectionId,n,lu.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function PP(t){var n,r;if(ae(t instanceof ke||t instanceof Qe,20012),t instanceof ke){if(t instanceof Kb){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>ke.create(t.field,"==",i)))||[];return Qe.create(s,"or")}return t}const e=t.filters.map(s=>PP(s));return Qe.create(e,t.op)}function o4(t){if(t.getFilters().length===0)return[];const e=Fy(PP(t));return ae(CP(e),7391),Oy(e)||Ly(e)?[e]:e.getFilters()}function Oy(t){return t instanceof ke}function Ly(t){return t instanceof Qe&&Ex(t)}function CP(t){return Oy(t)||Ly(t)||function(n){if(n instanceof Qe&&ky(n)){for(const r of n.getFilters())if(!Oy(r)&&!Ly(r))return!1;return!0}return!1}(t)}function Fy(t){if(ae(t instanceof ke||t instanceof Qe,34018),t instanceof ke)return t;if(t.filters.length===1)return Fy(t.filters[0]);const e=t.filters.map(r=>Fy(r));let n=Qe.create(e,t.op);return n=wf(n),CP(n)?n:(ae(n instanceof Qe,64498),ae(nl(n),40251),ae(n.filters.length>1,57927),n.filters.reduce((r,s)=>jx(r,s)))}function jx(t,e){let n;return ae(t instanceof ke||t instanceof Qe,38388),ae(e instanceof ke||e instanceof Qe,25473),n=t instanceof ke?e instanceof ke?function(s,i){return Qe.create([s,i],"and")}(t,e):rI(t,e):e instanceof ke?rI(e,t):function(s,i){if(ae(s.filters.length>0&&i.filters.length>0,48005),nl(s)&&nl(i))return Wb(s,i.getFilters());const o=ky(s)?s:i,a=ky(s)?i:s,c=o.filters.map(d=>jx(d,a));return Qe.create(c,"or")}(t,e),wf(n)}function rI(t,e){if(nl(e))return Wb(e,t.getFilters());{const n=e.filters.map(r=>jx(t,r));return Qe.create(n,"or")}}function wf(t){if(ae(t instanceof ke||t instanceof Qe,11850),t instanceof ke)return t;const e=t.getFilters();if(e.length===1)return wf(e[0]);if(Bb(t))return t;const n=e.map(s=>wf(s)),r=[];return n.forEach(s=>{s instanceof ke?r.push(s):s instanceof Qe&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Qe.create(r,t.op)}/**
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
 */class a4{constructor(){this.Cn=new Dx}addToCollectionParentIndex(e,n){return this.Cn.add(n),V.resolve()}getCollectionParents(e,n){return V.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return V.resolve()}deleteFieldIndex(e,n){return V.resolve()}deleteAllFieldIndexes(e){return V.resolve()}createTargetIndexes(e,n){return V.resolve()}getDocumentsMatchingTarget(e,n){return V.resolve(null)}getIndexType(e,n){return V.resolve(0)}getFieldIndexes(e,n){return V.resolve([])}getNextCollectionGroupToUpdate(e){return V.resolve(null)}getMinOffset(e,n){return V.resolve(Un.min())}getMinOffsetFromCollectionGroup(e,n){return V.resolve(Un.min())}updateCollectionGroup(e,n,r){return V.resolve()}updateIndexEntries(e,n){return V.resolve()}}class Dx{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new qe(Ve.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new qe(Ve.comparator)).toArray()}}/**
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
 */const sI="IndexedDbIndexManager",Rd=new Uint8Array(0);class l4{constructor(e,n){this.databaseId=n,this.vn=new Dx,this.Fn=new xs(r=>To(r),(r,s)=>Du(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:ln(s)};return iI(e).put(i)}return V.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[fb(n),""],!1,!0);return iI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(Nr(o.parent))}return r})}addFieldIndex(e,n){const r=ec(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=Zo(e);return i.next(a=>{o.put(Y1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=ec(e),s=Zo(e),i=Xo(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=ec(e),r=Xo(e),s=Zo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return V.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new nI(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Xo(e);let s=!0;const i=new Map;return V.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=be();const a=[];return V.forEach(i,(c,d)=>{G(sI,`Using index ${function(_){return`id=${_.indexId}|cg=${_.collectionGroup}|f=${_.fields.map(R=>`${R.fieldPath}:${R.kind}`).join(",")}`}(c)} to execute ${To(n)}`);const h=function(_,R){const A=Ey(R);if(A===void 0)return null;for(const j of xf(_,A.fieldPath))switch(j.op){case"array-contains-any":return j.value.arrayValue.values||[];case"array-contains":return[j.value]}return null}(d,c),f=function(_,R){const A=new Map;for(const j of Hi(R))for(const x of xf(_,j.fieldPath))switch(x.op){case"==":case"in":A.set(j.fieldPath.canonicalString(),x.value);break;case"not-in":case"!=":return A.set(j.fieldPath.canonicalString(),x.value),Array.from(A.values())}return null}(d,c),m=function(_,R){const A=[];let j=!0;for(const x of Hi(R)){const v=x.kind===0?M1(_,x.fieldPath,_.startAt):V1(_,x.fieldPath,_.startAt);A.push(v.value),j&&(j=v.inclusive)}return new tl(A,j)}(d,c),w=function(_,R){const A=[];let j=!0;for(const x of Hi(R)){const v=x.kind===0?V1(_,x.fieldPath,_.endAt):M1(_,x.fieldPath,_.endAt);A.push(v.value),j&&(j=v.inclusive)}return new tl(A,j)}(d,c),I=this.On(c,d,m),P=this.On(c,d,w),S=this.Nn(c,d,f),T=this.Bn(c.indexId,h,I,m.inclusive,P,w.inclusive,S);return V.forEach(T,y=>r.Y(y,n.limit).next(_=>{_.forEach(R=>{const A=Z.fromSegments(R.documentKey);o.has(A)||(o=o.add(A),a.push(A))})}))}).next(()=>a)}return V.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=o4(Qe.create(e.filters,"and")).map(r=>jy(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const c=(n!=null?n.length:1)*Math.max(r.length,i.length),d=c/(n!=null?n.length:1),h=[];for(let f=0;f<c;++f){const m=n?this.Ln(n[f/d]):Rd,w=this.kn(e,m,r[f%d],s),I=this.qn(e,m,i[f%d],o),P=a.map(S=>this.kn(e,m,S,!0));h.push(...this.createRange(w,I,P))}return h}kn(e,n,r,s){const i=new Xi(e,Z.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Xi(e,Z.empty(),n,r);return s?i.An():i}xn(e,n){const r=new nI(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return V.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(c){let d=new qe(dt.comparator),h=!1;for(const f of c.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of c.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new Zl;for(const s of Hi(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Ji.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new Zl;return Ji.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new Zl;return Ji.Kt.Dt(Ix(this.databaseId,n),r.Pn(function(i){const o=Hi(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new Zl);let i=0;for(const o of Hi(e)){const a=r[i++];for(const c of s)if(this.Un(n,o.fieldPath)&&mu(a))s=this.Kn(s,o,a);else{const d=c.Pn(o.kind);Ji.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const c=new Zl;c.seed(a.un()),Ji.Kt.Dt(o,c.Pn(n.kind)),i.push(c)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof ke&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=ec(e),s=Zo(e);return(n?r.J(Sy,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return V.forEach(i,a=>s.get([a.indexId,this.uid]).next(c=>{o.push(function(h,f){const m=f?new lu(f.sequenceNumber,new Un(Po(f.readTime),new Z(Nr(f.documentKey)),f.largestBatchId)):lu.empty(),w=h.fields.map(([I,P])=>new vh(dt.fromServerFormat(I),P));return new hf(h.indexId,h.collectionGroup,w,m)}(a,c))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:we(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=ec(e),i=Zo(e);return this.Gn(e).next(o=>s.J(Sy,IDBKeyRange.bound(n,n)).next(a=>V.forEach(a,c=>i.put(Y1(c.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return V.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?V.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),V.forEach(a,c=>this.zn(e,s,c).next(d=>{const h=this.jn(i,c);return d.isEqual(h)?V.resolve():this.Jn(e,i,c,d,h)}))))})}Hn(e,n,r,s){return Xo(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Xo(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Xo(e);let i=new qe(Ds);return s.ee({index:Ab,range:IDBKeyRange.only([r.indexId,this.uid,Ah(this.$n(r,n))])},(o,a)=>{i=i.add(new Xi(r.indexId,n,tI(a.arrayValue),tI(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new qe(Ds);const s=this.Qn(n,e);if(s==null)return r;const i=Ey(n);if(i!=null){const o=e.data.field(i.fieldPath);if(mu(o))for(const a of o.arrayValue.values||[])r=r.add(new Xi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Xi(n.indexId,e.key,Rd,s));return r}Jn(e,n,r,s,i){G(sI,"Updating index entries for document '%s'",n.key);const o=[];return function(c,d,h,f,m){const w=c.getIterator(),I=d.getIterator();let P=Yo(w),S=Yo(I);for(;P||S;){let T=!1,y=!1;if(P&&S){const _=h(P,S);_<0?y=!0:_>0&&(T=!0)}else P!=null?y=!0:T=!0;T?(f(S),S=Yo(I)):y?(m(P),P=Yo(w)):(P=Yo(w),S=Yo(I))}}(s,i,Ds,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),V.waitFor(o)}Gn(e){let n=1;return Zo(e).ee({index:Sb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>Ds(o,a)).filter((o,a,c)=>!a||Ds(o,c[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=Ds(o,e),c=Ds(o,n);if(a===0)s[0]=e.An();else if(a>0&&c<0)s.push(o),s.push(o.An());else if(c>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,Rd,Z.empty()),c=s[o+1].Vn(this.uid,Rd,Z.empty());i.push(IDBKeyRange.bound(a,c))}return i}Zn(e,n){return Ds(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(oI)}getMinOffset(e,n){return V.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||ne(44426))).next(oI)}}function iI(t){return Mt(t,hu)}function Xo(t){return Mt(t,kc)}function ec(t){return Mt(t,gx)}function Zo(t){return Mt(t,Cc)}function oI(t){ae(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;fx(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Un(e.readTime,e.documentKey,n)}/**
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
 */const aI={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},kP=41943040;class sn{static withCacheSize(e){return new sn(e,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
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
 */function RP(t,e,n){const r=t.store(dr),s=t.store(Qa),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(c.next(()=>{ae(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=Ib(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return V.waitFor(i).next(()=>d)}function If(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw ne(14731);e=t.noDocument}return JSON.stringify(e).length}/**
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
 */sn.DEFAULT_COLLECTION_PERCENTILE=10,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,sn.DEFAULT=new sn(kP,sn.DEFAULT_COLLECTION_PERCENTILE,sn.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),sn.DISABLED=new sn(-1,0,0);class Sp{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){ae(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Sp(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).ee({index:ro,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=ca(e),o=Ns(e);return o.add({}).next(a=>{ae(typeof a=="number",49019);const c=new bx(a,n,r,s),d=function(w,I,P){const S=P.baseMutations.map(y=>yu(w.yt,y)),T=P.mutations.map(y=>yu(w.yt,y));return{userId:I,batchId:P.batchId,localWriteTimeMs:P.localWriteTime.toMillis(),baseMutations:S,mutations:T}}(this.serializer,this.userId,c),h=[];let f=new qe((m,w)=>we(m.canonicalString(),w.canonicalString()));for(const m of s){const w=Ib(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(w,FM))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=c.keys()}),V.waitFor(h).next(()=>c)})}lookupMutationBatch(e,n){return Ns(e).get(n).next(r=>r?(ae(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Yi(this.serializer,r)):null)}er(e,n){return this.Xn[n]?V.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Ns(e).ee({index:ro,range:s},(o,a,c)=>{a.userId===this.userId&&(ae(a.batchId>=r,47524,{tr:r}),i=Yi(this.serializer,a)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=uo;return Ns(e).ee({index:ro,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,uo],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).J(ro,n).next(r=>r.map(s=>Yi(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=xh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return ca(e).ee({range:s},(o,a,c)=>{const[d,h,f]=o,m=Nr(h);if(d===this.userId&&n.path.isEqual(m))return Ns(e).get(f).next(w=>{if(!w)throw ne(61480,{nr:o,batchId:f});ae(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:f}),i.push(Yi(this.serializer,w))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new qe(we);const s=[];return n.forEach(i=>{const o=xh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),c=ca(e).ee({range:a},(d,h,f)=>{const[m,w,I]=d,P=Nr(w);m===this.userId&&i.path.isEqual(P)?r=r.add(I):f.done()});s.push(c)}),V.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=xh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new qe(we);return ca(e).ee({range:o},(c,d,h)=>{const[f,m,w]=c,I=Nr(m);f===this.userId&&r.isPrefixOf(I)?I.length===s&&(a=a.add(w)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Ns(e).get(i).next(o=>{if(o===null)throw ne(35274,{batchId:i});ae(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Yi(this.serializer,o))}))}),V.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return RP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),V.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return V.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return ca(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const c=Nr(i[1]);s.push(c)}else a.done()}).next(()=>{ae(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return jP(e,this.userId,n)}_r(e){return DP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:uo,lastStreamToken:""})}}function jP(t,e,n){const r=xh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ca(t).ee({range:i,X:!0},(a,c,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Ns(t){return Mt(t,dr)}function ca(t){return Mt(t,Qa)}function DP(t){return Mt(t,uu)}/**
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
 */class Co{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Co(0)}static cr(){return new Co(-1)}}/**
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
 */class c4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new Co(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>ue.fromTimestamp(new Be(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>ea(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(ae(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return ea(e).ee((o,a)=>{const c=mc(a);c.sequenceNumber<=n&&r.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>V.waitFor(i)).next(()=>s)}forEachTarget(e,n){return ea(e).ee((r,s)=>{const i=mc(s);n(i)})}lr(e){return lI(e).get(mf).next(n=>(ae(n!==null,2888),n))}hr(e,n){return lI(e).put(mf,n)}Pr(e,n){return ea(e).put(AP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=To(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return ea(e).ee({range:s,index:Tb},(o,a,c)=>{const d=mc(a);Du(n,d.target)&&(i=d,c.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Bs(e);return n.forEach(o=>{const a=ln(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),V.waitFor(s)}removeMatchingKeys(e,n,r){const s=Bs(e);return V.forEach(n,i=>{const o=ln(i.path);return V.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Bs(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Bs(e);let i=be();return s.ee({range:r,X:!0},(o,a,c)=>{const d=Nr(o[1]),h=new Z(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=ln(n.path),s=IDBKeyRange.bound([r],[fb(r)],!1,!0);let i=0;return Bs(e).ee({index:mx,X:!0,range:s},([o,a],c,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return ea(e).get(n).next(r=>r?mc(r):null)}}function ea(t){return Mt(t,Ya)}function lI(t){return Mt(t,ho)}function Bs(t){return Mt(t,Ja)}/**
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
 */const cI="LruGarbageCollector",NP=1048576;function uI([t,e],[n,r]){const s=we(t,n);return s===0?we(e,r):s}class u4{constructor(e){this.Ir=e,this.buffer=new qe(uI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();uI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class $P{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){G(cI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){ki(n)?G(cI,"Ignoring IndexedDB error during garbage collection: ",n):await Ci(n)}await this.Vr(3e5)})}}class d4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return V.resolve(En.ce);const r=new u4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),V.resolve(aI)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),aI):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,c,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),ia()<=Ce.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(c-a)+`ms
	Removed ${f} documents in `+(d-c)+`ms
Total Duration: ${d-h}ms`),V.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function MP(t,e){return new d4(t,e)}/**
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
 */class h4{constructor(e,n){this.db=e,this.garbageCollector=MP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return jd(e,r)}removeReference(e,n,r){return jd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return jd(e,n)}br(e,n){return function(s,i){let o=!1;return DP(s).te(a=>jP(s,a,i).next(c=>(c&&(o=!0),V.resolve(!c)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const c=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,ue.min()),Bs(e).delete(function(f){return[0,ln(f.path)]}(o))))});s.push(c)}}).next(()=>V.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return jd(e,n)}Sr(e,n){const r=Bs(e);let s,i=En.ce;return r.ee({index:mx},([o,a],{path:c,sequenceNumber:d})=>{o===0?(i!==En.ce&&n(new Z(Nr(s)),i),i=d,s=c):i=En.ce}).next(()=>{i!==En.ce&&n(new Z(Nr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function jd(t,e){return Bs(t).put(function(r,s){return{targetId:0,path:ln(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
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
 */class VP{constructor(){this.changes=new xs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,ct.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?V.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class f4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return Ui(e).put(r)}removeEntry(e,n,r){return Ui(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],_f(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=ct.newInvalidDocument(n);return Ui(e).ee({index:_h,range:IDBKeyRange.only(tc(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:ct.newInvalidDocument(n)};return Ui(e).ee({index:_h,range:IDBKeyRange.only(tc(n))},(s,i)=>{r={document:this.Cr(n,i),size:If(i)}}).next(()=>r)}getEntries(e,n){let r=On();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=On(),s=new et(Z.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,If(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return V.resolve();let s=new qe(fI);n.forEach(c=>s=s.add(c));const i=IDBKeyRange.bound(tc(s.first()),tc(s.last())),o=s.getIterator();let a=o.getNext();return Ui(e).ee({index:_h,range:i},(c,d,h)=>{const f=Z.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&fI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(tc(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),_f(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],c=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Ui(e).J(IDBKeyRange.bound(a,c,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=On();for(const f of d){const m=this.Cr(Z.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&($u(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=On();const o=hI(n,r),a=hI(n,Un.max());return Ui(e).ee({index:Eb,range:IDBKeyRange.bound(o,a,!0)},(c,d,h)=>{const f=this.Cr(Z.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new p4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return dI(e).get(Ty).next(n=>(ae(!!n,20021),n))}Dr(e,n){return dI(e).put(Ty,n)}Cr(e,n){if(n){const r=ZV(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(ue.min())))return r}return ct.newInvalidDocument(e)}}function OP(t){return new f4(t)}class p4 extends VP{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new xs(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new qe((i,o)=>we(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const c=K1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=If(c);r+=d-a.size,n.push(this.Nr.addEntry(e,i,c))}else if(r-=a.size,this.trackRemovals){const c=K1(this.Nr.serializer,o.convertToNoDocument(ue.min()));n.push(this.Nr.addEntry(e,i,c))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),V.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function dI(t){return Mt(t,du)}function Ui(t){return Mt(t,pf)}function tc(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function hI(t,e){const n=e.documentKey.path.toArray();return[t,_f(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function fI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=we(n[i],r[i]),s)return s;return s=we(n.length,r.length),s||(s=we(n[n.length-2],r[r.length-2]),s||we(n[n.length-1],r[r.length-1]))}/**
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
 */class m4{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class LP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Nc(r.mutation,s,Tn.empty(),Be.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,be()).next(()=>r))}getLocalViewOfDocuments(e,n,r=be()){const s=$r();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=fc();return i.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=$r();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,be()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=On();const o=Dc(),a=function(){return Dc()}();return n.forEach((c,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof _s)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Nc(h.mutation,d,h.mutation.getFieldMask(),Be.now())):o.set(d.key,Tn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new m4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Dc();let s=new et((o,a)=>o-a),i=be();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let h=r.get(c)||Tn.empty();h=a.applyToLocalView(d,h),r.set(c,h);const f=(s.get(a.batchId)||be()).add(c);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),d=c.key,h=c.value,f=tP();h.forEach(m=>{if(!i.has(m)){const w=lP(n.get(m),r.get(m));w!==null&&f.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return V.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return Z.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):IV(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):V.resolve($r());let a=Ka,c=i;return o.next(d=>V.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?V.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,c,d,be())).next(h=>({batchId:a,changes:eP(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new Z(n)).next(r=>{let s=fc();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=fc();return this.indexManager.getCollectionParents(e,i).next(a=>V.forEach(a,c=>{const d=function(f,m){return new _p(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,ct.newInvalidDocument(h)))});let a=fc();return o.forEach((c,d)=>{const h=i.get(c);h!==void 0&&Nc(h.mutation,d,Tn.empty(),Be.now()),$u(n,d)&&(a=a.insert(c,d))}),a})}}/**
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
 */class g4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return V.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Bt(s.createTime)}}(n)),V.resolve()}getNamedQuery(e,n){return V.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:bP(s.bundledQuery),readTime:Bt(s.readTime)}}(n)),V.resolve()}}/**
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
 */class y4{constructor(){this.overlays=new et(Z.comparator),this.qr=new Map}getOverlay(e,n){return V.resolve(this.overlays.get(n))}getOverlays(e,n){const r=$r();return V.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),V.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),V.resolve()}getOverlaysForCollection(e,n,r){const s=$r(),i=n.length+1,o=new Z(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return V.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new et((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=$r(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=$r(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return V.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Cx(n,r));let i=this.qr.get(n);i===void 0&&(i=be(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class v4{constructor(){this.sessionToken=Et.EMPTY_BYTE_STRING}getSessionToken(e){return V.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,V.resolve()}}/**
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
 */class Nx{constructor(){this.Qr=new qe(Ot.$r),this.Ur=new qe(Ot.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new Ot(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new Ot(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new Z(new Ve([])),r=new Ot(n,e),s=new Ot(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new Z(new Ve([])),r=new Ot(n,e),s=new Ot(n,e+1);let i=be();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new Ot(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Ot{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return Z.comparator(e.key,n.key)||we(e.Yr,n.Yr)}static Kr(e,n){return we(e.Yr,n.Yr)||Z.comparator(e.key,n.key)}}/**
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
 */class x4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new qe(Ot.$r)}checkEmpty(e){return V.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new bx(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new Ot(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return V.resolve(o)}lookupMutationBatch(e,n){return V.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return V.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return V.resolve(this.mutationQueue.length===0?uo:this.tr-1)}getAllMutationBatches(e){return V.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Ot(n,0),s=new Ot(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),V.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new qe(we);return n.forEach(s=>{const i=new Ot(s,0),o=new Ot(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),V.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;Z.isDocumentKey(i)||(i=i.child(""));const o=new Ot(new Z(i),0);let a=new qe(we);return this.Zr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(c.Yr)),!0)},o),V.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){ae(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return V.forEach(n.mutations,s=>{const i=new Ot(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new Ot(n,0),s=this.Zr.firstAfterOrEqual(r);return V.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,V.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class _4{constructor(e){this.ri=e,this.docs=function(){return new et(Z.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return V.resolve(r?r.document.mutableCopy():ct.newInvalidDocument(n))}getEntries(e,n){let r=On();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():ct.newInvalidDocument(s))}),V.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=On();const o=n.path,a=new Z(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:d,value:{document:h}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||fx(yb(h),r)<=0||(s.has(h.key)||$u(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return V.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ne(9500)}ii(e,n){return V.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new w4(this)}getSize(e){return V.resolve(this.size)}}class w4 extends VP{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),V.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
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
 */class I4{constructor(e){this.persistence=e,this.si=new xs(n=>To(n),Du),this.lastRemoteSnapshotVersion=ue.min(),this.highestTargetId=0,this.oi=0,this._i=new Nx,this.targetCount=0,this.ai=Co.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),V.resolve()}getLastRemoteSnapshotVersion(e){return V.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return V.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),V.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),V.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new Co(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,V.resolve()}updateTargetData(e,n){return this.Pr(n),V.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,V.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),V.waitFor(i).next(()=>s)}getTargetCount(e){return V.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return V.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),V.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),V.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),V.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return V.resolve(r)}containsKey(e,n){return V.resolve(this._i.containsKey(n))}}/**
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
 */class $x{constructor(e,n){this.ui={},this.overlays={},this.ci=new En(0),this.li=!1,this.li=!0,this.hi=new v4,this.referenceDelegate=e(this),this.Pi=new I4(this),this.indexManager=new a4,this.remoteDocumentCache=function(s){return new _4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new SP(n),this.Ii=new g4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new y4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new x4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){G("MemoryPersistence","Starting transaction:",e);const s=new E4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return V.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class E4 extends xb{constructor(e){super(),this.currentSequenceNumber=e}}class Ap{constructor(e){this.persistence=e,this.Ri=new Nx,this.Vi=null}static mi(e){return new Ap(e)}get fi(){if(this.Vi)return this.Vi;throw ne(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),V.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),V.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),V.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return V.forEach(this.fi,r=>{const s=Z.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,ue.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return V.or([()=>V.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class Ef{constructor(e,n){this.persistence=e,this.pi=new xs(r=>ln(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=MP(this,n)}static mi(e,n){return new Ef(e,n)}Ei(){}di(e){return V.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return V.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?V.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,ue.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),V.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),V.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),V.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),V.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Ih(e.data.value)),n}br(e,n,r){return V.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return V.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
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
 */class T4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new pp("createOrUpgrade",n);r<1&&s>=1&&(function(c){c.createObjectStore(ju)}(e),function(c){c.createObjectStore(uu,{keyPath:LM}),c.createObjectStore(dr,{keyPath:T1,autoIncrement:!0}).createIndex(ro,S1,{unique:!0}),c.createObjectStore(Qa)}(e),pI(e),function(c){c.createObjectStore(qi)}(e));let o=V.resolve();return r<3&&s>=3&&(r!==0&&(function(c){c.deleteObjectStore(Ja),c.deleteObjectStore(Ya),c.deleteObjectStore(ho)}(e),pI(e)),o=o.next(()=>function(c){const d=c.store(ho),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ue.min().toTimestamp(),targetCount:0};return d.put(mf,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(c,d){return d.store(dr).J().next(f=>{c.deleteObjectStore(dr),c.createObjectStore(dr,{keyPath:T1,autoIncrement:!0}).createIndex(ro,S1,{unique:!0});const m=d.store(dr),w=f.map(I=>m.put(I));return V.waitFor(w)})}(e,i))),o=o.next(()=>{(function(c){c.createObjectStore(Xa,{keyPath:KM})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(c){c.createObjectStore(du)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(c){c.createObjectStore(mp,{keyPath:QM})})(e),function(c){c.createObjectStore(gp,{keyPath:YM})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(c){const d=c.createObjectStore(yp,{keyPath:rV});d.createIndex(Ay,sV,{unique:!1}),d.createIndex(bb,iV,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(c){const d=c.createObjectStore(pf,{keyPath:zM});d.createIndex(_h,UM),d.createIndex(Eb,BM)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(qi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(c){c.createObjectStore(gx,{keyPath:JM,autoIncrement:!0}).createIndex(Sy,XM,{unique:!1}),c.createObjectStore(Cc,{keyPath:ZM}).createIndex(Sb,eV,{unique:!1}),c.createObjectStore(kc,{keyPath:tV}).createIndex(Ab,nV,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(Cc).clear()}).next(()=>{n.objectStore(kc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(c){c.createObjectStore(yx,{keyPath:oV})})(e)})),r<18&&s>=18&&ZA()&&(o=o.next(()=>{n.objectStore(Cc).clear()}).next(()=>{n.objectStore(kc).clear()})),o}wi(e){let n=0;return e.store(qi).ee((r,s)=>{n+=If(s)}).next(()=>{const r={byteSize:n};return e.store(du).put(Ty,r)})}yi(e){const n=e.store(uu),r=e.store(dr);return n.J().next(s=>V.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,uo],[i.userId,i.lastAcknowledgedBatchId]);return r.J(ro,o).next(a=>V.forEach(a,c=>{ae(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});const d=Yi(this.serializer,c);return RP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(Ja),r=e.store(qi);return e.store(ho).get(mf).next(s=>{const i=[];return r.ee((o,a)=>{const c=new Ve(o),d=function(f){return[0,ln(f)]}(c);i.push(n.get(d).next(h=>h?V.resolve():(f=>n.put({targetId:0,path:ln(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>V.waitFor(i))})}bi(e,n){e.createObjectStore(hu,{keyPath:qM});const r=n.store(hu),s=new Dx,i=o=>{if(s.add(o)){const a=o.lastSegment(),c=o.popLast();return r.put({collectionId:a,parent:ln(c)})}};return n.store(qi).ee({X:!0},(o,a)=>{const c=new Ve(o);return i(c.popLast())}).next(()=>n.store(Qa).ee({X:!0},([o,a,c],d)=>{const h=Nr(a);return i(h.popLast())}))}Di(e){const n=e.store(Ya);return n.ee((r,s)=>{const i=mc(s),o=AP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(qi),s=[];return r.ee((i,o)=>{const a=n.store(pf),c=function(f){return f.document?new Z(Ve.fromString(f.document.name).popFirst(5)):f.noDocument?Z.fromSegments(f.noDocument.path):f.unknownDocument?Z.fromSegments(f.unknownDocument.path):ne(36783)}(o).path.toArray(),d={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>V.waitFor(s))}Fi(e,n){const r=n.store(dr),s=OP(this.serializer),i=new $x(Ap.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(c=>{let d=a.get(c.userId)??be();Yi(this.serializer,c).keys().forEach(h=>d=d.add(h)),a.set(c.userId,d)}),V.forEach(a,(c,d)=>{const h=new rn(d),f=Tp.wt(this.serializer,h),m=i.getIndexManager(h),w=Sp.wt(h,this.serializer,m,i.referenceDelegate);return new LP(s,w,f,m).recalculateAndSaveOverlaysForDocumentKeys(new by(n,En.ce),c).next()})})}}function pI(t){t.createObjectStore(Ja,{keyPath:WM}).createIndex(mx,HM,{unique:!0}),t.createObjectStore(Ya,{keyPath:"targetId"}).createIndex(Tb,GM,{unique:!0}),t.createObjectStore(ho)}const $s="IndexedDbPersistence",zm=18e5,Um=5e3,Bm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",S4="main";class Mx{constructor(e,n,r,s,i,o,a,c,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Mx.v())throw new Y(B.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new h4(this,s),this.$i=n+S4,this.serializer=new SP(c),this.Ui=new gi(this.$i,this.Ni,new T4(this.serializer)),this.hi=new t4,this.Pi=new c4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=OP(this.serializer),this.Ii=new e4,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&wt($s,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Y(B.FAILED_PRECONDITION,Bm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new En(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Dd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(ki(e))return G($s,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return G($s,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return nc(e).get(Qo).next(n=>V.resolve(this.es(n)))}ts(e){return Dd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,zm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=Mt(n,Xa);return r.J().next(s=>{const i=this.ss(s,zm),o=s.filter(a=>i.indexOf(a)===-1);return V.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?V.resolve(!0):nc(e).get(Qo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Um)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Y(B.FAILED_PRECONDITION,Bm);return!1}}return!(!this.networkEnabled||!this.inForeground)||Dd(e).J().next(r=>this.ss(r,Um).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&G($s,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[ju,Xa],e=>{const n=new by(e,En.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Dd(e).J().next(n=>this.ss(n,zm).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Sp.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new l4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Tp.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){G($s,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(c){return c===18?cV:c===17?Rb:c===16?lV:c===15?vx:c===14?kb:c===13?Cb:c===12?aV:c===11?Pb:void ne(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new by(a,this.ci?this.ci.next():En.ce),n==="readwrite-primary"?this.Hi(o).next(c=>!!c||this.Yi(o)).next(c=>{if(!c)throw wt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Y(B.FAILED_PRECONDITION,vb);return r(o)}).next(c=>this.Xi(o).next(()=>c)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return nc(e).get(Qo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Um)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Y(B.FAILED_PRECONDITION,Bm)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return nc(e).put(Qo,n)}static v(){return gi.v()}Zi(e){const n=nc(e);return n.get(Qo).next(r=>this.es(r)?(G($s,"Releasing primary lease."),n.delete(Qo)):V.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(wt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;XA()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return G($s,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return wt($s,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){wt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function nc(t){return Mt(t,ju)}function Dd(t){return Mt(t,Xa)}function FP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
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
 */class Vx{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=be(),s=be();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Vx(e,n.fromCache,r,s)}}/**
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
 */class A4{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class zP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return XA()?8:_b($t())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new A4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(ia()<=Ce.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",oa(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),V.resolve()):(ia()<=Ce.DEBUG&&G("QueryEngine","Query:",oa(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(ia()<=Ce.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",oa(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Fn(n))):V.resolve())}ys(e,n){if(O1(n))return V.resolve(null);let r=Fn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Dy(n,null,"F"),r=Fn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=be(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.Ds(n,a);return this.Cs(n,d,o,c.readTime)?this.ys(e,Dy(n,null,"F")):this.vs(e,d,n,c)}))})))}ws(e,n,r,s){return O1(n)||s.isEqual(ue.min())?V.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?V.resolve(null):(ia()<=Ce.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),oa(n)),this.vs(e,o,n,gb(s,Ka)).next(a=>a))})}Ds(e,n){let r=new qe(Xb(e));return n.forEach((s,i)=>{$u(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return ia()<=Ce.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",oa(n)),this.ps.getDocumentsMatchingQuery(e,n,Un.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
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
 */const Ox="LocalStore",b4=3e8;class P4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new et(we),this.xs=new xs(i=>To(i),Du),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new LP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function UP(t,e,n,r){return new P4(t,e,n,r)}async function BP(t,e){const n=ie(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let c=be();for(const d of s){o.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function C4(t,e){const n=ie(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,c,d,h){const f=d.batch,m=f.keys();let w=V.resolve();return m.forEach(I=>{w=w.next(()=>h.getEntry(c,I)).next(P=>{const S=d.docVersions.get(I);ae(S!==null,48541),P.version.compareTo(S)<0&&(f.applyToRemoteDocument(P,d),P.isValidDocument()&&(P.setReadTime(d.commitVersion),h.addEntry(P)))})}),w.next(()=>a.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=be();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(c=c.add(a.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function GP(t){const e=ie(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function k4(t,e){const n=ie(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(Et.EMPTY_BYTE_STRING,ue.min()).withLastLimboFreeSnapshotVersion(ue.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,r)),s=s.insert(f,w),function(P,S,T){return P.resumeToken.approximateByteSize()===0||S.snapshotVersion.toMicroseconds()-P.snapshotVersion.toMicroseconds()>=b4?!0:T.addedDocuments.size+T.modifiedDocuments.size+T.removedDocuments.size>0}(m,w,h)&&a.push(n.Pi.updateTargetData(i,w))});let c=On(),d=be();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(R4(i,o,e.documentUpdates).next(h=>{c=h.ks,d=h.qs})),!r.isEqual(ue.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return V.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,d)).next(()=>c)}).then(i=>(n.Ms=s,i))}function R4(t,e,n){let r=be(),s=be();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=On();return n.forEach((a,c)=>{const d=i.get(a);c.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),c.isNoDocument()&&c.version.isEqual(ue.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):G(Ox,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",c.version)}),{ks:o,qs:s}})}function j4(t,e){const n=ie(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=uo),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Tf(t,e){const n=ie(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,V.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Zr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function ol(t,e,n){const r=ie(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ki(o))throw o;G(Ox,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function zy(t,e,n){const r=ie(t);let s=ue.min(),i=be();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,h){const f=ie(c),m=f.xs.get(h);return m!==void 0?V.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,Fn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(c=>{i=c})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:ue.min(),n?i:be())).next(a=>(qP(r,Jb(e),a),{documents:a,Qs:i})))}function WP(t,e){const n=ie(t),r=ie(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function HP(t,e){const n=ie(t),r=n.Os.get(e)||ue.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,gb(r,Ka),Number.MAX_SAFE_INTEGER)).then(s=>(qP(n,e,s),s))}function qP(t,e,n){let r=t.Os.get(e)||ue.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const KP="firestore_clients";function mI(t,e){return`${KP}_${t}_${e}`}const QP="firestore_mutations";function gI(t,e,n){let r=`${QP}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const YP="firestore_targets";function Gm(t,e){return`${YP}_${t}_${e}`}/**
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
 */const jr="SharedClientState";class Sf{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Y(s.error.code,s.error.message))),o?new Sf(e,n,s.state,i):(wt(jr,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class $c{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Y(r.error.code,r.error.message))),i?new $c(e,r.state,s):(wt(jr,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Af{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Tx();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=wb(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Af(e,i):(wt(jr,`Failed to parse client data for instance '${e}': ${n}`),null)}}class Lx{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new Lx(n.clientId,n.onlineState):(wt(jr,`Failed to parse online state: ${e}`),null)}}class Uy{constructor(){this.activeTargetIds=Tx()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Wm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new et(we),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=mI(this.persistenceKey,this.Js),this.no=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Uy),this.ro=new RegExp(`^${KP}_${o}_([^_]*)$`),this.io=new RegExp(`^${QP}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${YP}_${o}_(\\d+)$`),this.oo=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this._o=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(mI(this.persistenceKey,r));if(s){const i=Af.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Gm(this.persistenceKey,e));if(s){const i=$c.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Gm(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return G(jr,"READ",e,n),n}setItem(e,n){G(jr,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){G(jr,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(G(jr,"EVENT",n.key,n.newValue),n.key===this.eo)return void wt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=En.ce;if(i!=null)try{const a=JSON.parse(i);ae(typeof a=="number",30636,{So:i}),o=a}catch(a){wt(jr,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==En.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new Sf(this.currentUser,e,n,r),i=gI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=gI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Gm(this.persistenceKey,e),i=new $c(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Af.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return Sf.Ws(new rn(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return $c.Ws(s,n)}uo(e){return Lx.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);G(jr,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(c=>{s.has(c)||o.push(c)}),s.forEach(c=>{i.has(c)||a.push(c)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Tx();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class JP{constructor(){this.Mo=new Uy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Uy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class D4{Oo(e){}shutdown(){}}/**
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
 */const yI="ConnectivityMonitor";class vI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){G(yI,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){G(yI,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let Nd=null;function By(){return Nd===null?Nd=function(){return 268435456+Math.round(2147483648*Math.random())}():Nd++,"0x"+Nd.toString(16)}/**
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
 */const Hm="RestConnection",N4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class $4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===gf?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=By(),a=this.zo(e,n.toUriEncodedString());G(Hm,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,s,i);const{host:d}=new URL(a),h=vl(d);return this.Jo(e,a,c,r,h).then(f=>(G(Hm,`Received RPC '${e}' ${o}: `,f),f),f=>{throw au(Hm,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+_l}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=N4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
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
 */class M4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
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
 */const nn="WebChannelConnection";class V4 extends $4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=By();return new Promise((a,c)=>{const d=new ab;d.setWithCredentials(!0),d.listenOnce(lb.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case yh.NO_ERROR:const f=d.getResponseJson();G(nn,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case yh.TIMEOUT:G(nn,`RPC '${e}' ${o} timed out`),c(new Y(B.DEADLINE_EXCEEDED,"Request time out"));break;case yh.HTTP_ERROR:const m=d.getStatus();if(G(nn,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const I=w==null?void 0:w.error;if(I&&I.status&&I.message){const P=function(T){const y=T.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(y)>=0?y:B.UNKNOWN}(I.status);c(new Y(P,I.message))}else c(new Y(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new Y(B.UNAVAILABLE,"Connection failed."));break;default:ne(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{G(nn,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);G(nn,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=By(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=db(),a=ub(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");G(nn,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);this.I_(f);let m=!1,w=!1;const I=new M4({Yo:S=>{w?G(nn,`Not sending because RPC '${e}' stream ${s} is closed:`,S):(m||(G(nn,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),G(nn,`RPC '${e}' stream ${s} sending:`,S),f.send(S))},Zo:()=>f.close()}),P=(S,T,y)=>{S.listen(T,_=>{try{y(_)}catch(R){setTimeout(()=>{throw R},0)}})};return P(f,hc.EventType.OPEN,()=>{w||(G(nn,`RPC '${e}' stream ${s} transport opened.`),I.o_())}),P(f,hc.EventType.CLOSE,()=>{w||(w=!0,G(nn,`RPC '${e}' stream ${s} transport closed`),I.a_(),this.E_(f))}),P(f,hc.EventType.ERROR,S=>{w||(w=!0,au(nn,`RPC '${e}' stream ${s} transport errored. Name:`,S.name,"Message:",S.message),I.a_(new Y(B.UNAVAILABLE,"The operation could not be completed")))}),P(f,hc.EventType.MESSAGE,S=>{var T;if(!w){const y=S.data[0];ae(!!y,16349);const _=y,R=(_==null?void 0:_.error)||((T=_[0])==null?void 0:T.error);if(R){G(nn,`RPC '${e}' stream ${s} received error:`,R);const A=R.status;let j=function(E){const b=Tt[E];if(b!==void 0)return dP(b)}(A),x=R.message;j===void 0&&(j=B.INTERNAL,x="Unknown error status: "+A+" with message "+R.message),w=!0,I.a_(new Y(j,x)),f.close()}else G(nn,`RPC '${e}' stream ${s} received:`,y),I.u_(y)}}),P(a,cb.STAT_EVENT,S=>{S.stat===wy.PROXY?G(nn,`RPC '${e}' stream ${s} detected buffering proxy`):S.stat===wy.NOPROXY&&G(nn,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{I.__()},0),I}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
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
 */function XP(){return typeof window<"u"?window:null}function bh(){return typeof document<"u"?document:null}/**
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
 */function bp(t){return new UV(t,!0)}/**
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
 */class Fx{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&G("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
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
 */const xI="PersistentStream";class ZP{constructor(e,n,r,s,i,o,a,c){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Fx(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(wt(n.toString()),wt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Y(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return G(xI,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(G(xI,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class O4 extends ZP{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=HV(this.serializer,e),r=function(i){if(!("targetChange"in i))return ue.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ue.min():o.readTime?Bt(o.readTime):ue.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=My(this.serializer),n.addTarget=function(i,o){let a;const c=o.target;if(a=vf(c)?{documents:xP(i,c)}:{query:_P(i,c).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=pP(i,o.resumeToken);const d=Ny(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(ue.min())>0){a.readTime=il(i,o.snapshotVersion.toTimestamp());const d=Ny(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=KV(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=My(this.serializer),n.removeTarget=e,this.q_(n)}}class L4 extends ZP{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return ae(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ae(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ae(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=qV(e.writeResults,e.commitTime),r=Bt(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=My(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>yu(this.serializer,r))};this.q_(n)}}/**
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
 */class F4{}class z4 extends F4{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,$y(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(B.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,$y(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Y(B.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class U4{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(wt(n),this.aa=!1):G("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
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
 */const ko="RemoteStore";class B4{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{Vo(this)&&(G(ko,"Restarting streams for network reachability change."),await async function(c){const d=ie(c);d.Ea.add(4),await Lu(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Pp(d)}(this))})}),this.Ra=new U4(r,s)}}async function Pp(t){if(Vo(t))for(const e of t.da)await e(!0)}async function Lu(t){for(const e of t.da)await e(!1)}function Cp(t,e){const n=ie(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Bx(n)?Ux(n):Tl(n).O_()&&zx(n,e))}function al(t,e){const n=ie(t),r=Tl(n);n.Ia.delete(e),r.O_()&&eC(n,e),n.Ia.size===0&&(r.O_()?r.L_():Vo(n)&&n.Ra.set("Unknown"))}function zx(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ue.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Tl(t).Y_(e)}function eC(t,e){t.Va.Ue(e),Tl(t).Z_(e)}function Ux(t){t.Va=new OV({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Tl(t).start(),t.Ra.ua()}function Bx(t){return Vo(t)&&!Tl(t).x_()&&t.Ia.size>0}function Vo(t){return ie(t).Ea.size===0}function tC(t){t.Va=void 0}async function G4(t){t.Ra.set("Online")}async function W4(t){t.Ia.forEach((e,n)=>{zx(t,e)})}async function H4(t,e){tC(t),Bx(t)?(t.Ra.ha(e),Ux(t)):t.Ra.set("Unknown")}async function q4(t,e,n){if(t.Ra.set("Online"),e instanceof fP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){G(ko,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await bf(t,r)}else if(e instanceof Sh?t.Va.Ze(e):e instanceof hP?t.Va.st(e):t.Va.tt(e),!n.isEqual(ue.min()))try{const r=await GP(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(c.resumeToken,o))}}),a.targetMismatches.forEach((c,d)=>{const h=i.Ia.get(c);if(!h)return;i.Ia.set(c,h.withResumeToken(Et.EMPTY_BYTE_STRING,h.snapshotVersion)),eC(i,c);const f=new Zr(h.target,c,d,h.sequenceNumber);zx(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){G(ko,"Failed to raise snapshot:",r),await bf(t,r)}}async function bf(t,e,n){if(!ki(e))throw e;t.Ea.add(1),await Lu(t),t.Ra.set("Offline"),n||(n=()=>GP(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{G(ko,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await Pp(t)})}function nC(t,e){return e().catch(n=>bf(t,n,e))}async function El(t){const e=ie(t),n=Ii(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:uo;for(;K4(e);)try{const s=await j4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,Q4(e,s)}catch(s){await bf(e,s)}rC(e)&&sC(e)}function K4(t){return Vo(t)&&t.Ta.length<10}function Q4(t,e){t.Ta.push(e);const n=Ii(t);n.O_()&&n.X_&&n.ea(e.mutations)}function rC(t){return Vo(t)&&!Ii(t).x_()&&t.Ta.length>0}function sC(t){Ii(t).start()}async function Y4(t){Ii(t).ra()}async function J4(t){const e=Ii(t);for(const n of t.Ta)e.ea(n.mutations)}async function X4(t,e,n){const r=t.Ta.shift(),s=Px.from(r,e,n);await nC(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await El(t)}async function Z4(t,e){e&&Ii(t).X_&&await async function(r,s){if(function(o){return uP(o)&&o!==B.ABORTED}(s.code)){const i=r.Ta.shift();Ii(r).B_(),await nC(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await El(r)}}(t,e),rC(t)&&sC(t)}async function _I(t,e){const n=ie(t);n.asyncQueue.verifyOperationInProgress(),G(ko,"RemoteStore received new credentials");const r=Vo(n);n.Ea.add(3),await Lu(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await Pp(n)}async function Gy(t,e){const n=ie(t);e?(n.Ea.delete(2),await Pp(n)):e||(n.Ea.add(2),await Lu(n),n.Ra.set("Unknown"))}function Tl(t){return t.ma||(t.ma=function(n,r,s){const i=ie(n);return i.sa(),new O4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:G4.bind(null,t),t_:W4.bind(null,t),r_:H4.bind(null,t),H_:q4.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),Bx(t)?Ux(t):t.Ra.set("Unknown")):(await t.ma.stop(),tC(t))})),t.ma}function Ii(t){return t.fa||(t.fa=function(n,r,s){const i=ie(n);return i.sa(),new L4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:Y4.bind(null,t),r_:Z4.bind(null,t),ta:J4.bind(null,t),na:X4.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await El(t)):(await t.fa.stop(),t.Ta.length>0&&(G(ko,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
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
 */class Gx{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new er,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new Gx(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function kp(t,e){if(wt("AsyncQueue",`${e}: ${t}`),ki(t))return new Y(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class ka{static emptySet(e){return new ka(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||Z.comparator(n.key,r.key):(n,r)=>Z.comparator(n.key,r.key),this.keyedMap=fc(),this.sortedSet=new et(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof ka)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new ka;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class wI{constructor(){this.ga=new et(Z.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ne(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class ll{constructor(e,n,r,s,i,o,a,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new ll(e,n,ka.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&wp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class eO{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class tO{constructor(){this.queries=II(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=ie(n),i=s.queries;s.queries=II(),i.forEach((o,a)=>{for(const c of a.Sa)c.onError(r)})})(this,new Y(B.ABORTED,"Firestore shutting down"))}}function II(){return new xs(t=>Yb(t),wp)}async function Wx(t,e){const n=ie(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new eO,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=kp(o,`Initialization of query '${oa(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&qx(n)}async function Hx(t,e){const n=ie(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function nO(t,e){const n=ie(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&qx(n)}function rO(t,e,n){const r=ie(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function qx(t){t.Ca.forEach(e=>{e.next()})}var Wy,EI;(EI=Wy||(Wy={})).Ma="default",EI.Cache="cache";class Kx{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new ll(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=ll.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Wy.Cache}}/**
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
 */class iC{constructor(e){this.key=e}}class oC{constructor(e){this.key=e}}class sO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=be(),this.mutatedKeys=be(),this.eu=Xb(e),this.tu=new ka(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new wI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),w=$u(this.query,f)?f:null,I=!!m&&this.mutatedKeys.has(m.key),P=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let S=!1;m&&w?m.data.isEqual(w.data)?I!==P&&(r.track({type:3,doc:w}),S=!0):this.su(m,w)||(r.track({type:2,doc:w}),S=!0,(c&&this.eu(w,c)>0||d&&this.eu(w,d)<0)&&(a=!0)):!m&&w?(r.track({type:0,doc:w}),S=!0):m&&!w&&(r.track({type:1,doc:m}),S=!0,(c||d)&&(a=!0)),S&&(w?(o=o.add(w),i=P?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(w,I){const P=S=>{switch(S){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ne(20277,{Rt:S})}};return P(w)-P(I)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],c=this.Xa.size===0&&this.current&&!s?1:0,d=c!==this.Za;return this.Za=c,o.length!==0||d?{snapshot:new ll(this.query,e.tu,i,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new wI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=be(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new oC(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new iC(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=be();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return ll.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const Sl="SyncEngine";class iO{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class oO{constructor(e){this.key=e,this.hu=!1}}class aO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new xs(a=>Yb(a),wp),this.Iu=new Map,this.Eu=new Set,this.du=new et(Z.comparator),this.Au=new Map,this.Ru=new Nx,this.Vu={},this.mu=new Map,this.fu=Co.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function lO(t,e,n=!0){const r=Rp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await aC(r,e,n,!0),s}async function cO(t,e){const n=Rp(t);await aC(n,e,!0,!1)}async function aC(t,e,n,r){const s=await Tf(t.localStore,Fn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await Qx(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&Cp(t.remoteStore,s),a}async function Qx(t,e,n,r,s){t.pu=(f,m,w)=>async function(P,S,T,y){let _=S.view.ru(T);_.Cs&&(_=await zy(P.localStore,S.query,!1).then(({documents:x})=>S.view.ru(x,_)));const R=y&&y.targetChanges.get(S.targetId),A=y&&y.targetMismatches.get(S.targetId)!=null,j=S.view.applyChanges(_,P.isPrimaryClient,R,A);return Hy(P,S.targetId,j.au),j.snapshot}(t,f,m,w);const i=await zy(t.localStore,e,!0),o=new sO(e,i.Qs),a=o.ru(i.documents),c=Ou.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,c);Hy(t,n,d.au);const h=new iO(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function uO(t,e,n){const r=ie(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!wp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await ol(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&al(r.remoteStore,s.targetId),cl(r,s.targetId)}).catch(Ci)):(cl(r,s.targetId),await ol(r.localStore,s.targetId,!0))}async function dO(t,e){const n=ie(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),al(n.remoteStore,r.targetId))}async function hO(t,e,n){const r=Zx(t);try{const s=await function(o,a){const c=ie(o),d=Be.now(),h=a.reduce((w,I)=>w.add(I.key),be());let f,m;return c.persistence.runTransaction("Locally write mutations","readwrite",w=>{let I=On(),P=be();return c.Ns.getEntries(w,h).next(S=>{I=S,I.forEach((T,y)=>{y.isValidDocument()||(P=P.add(T))})}).next(()=>c.localDocuments.getOverlayedDocuments(w,I)).next(S=>{f=S;const T=[];for(const y of a){const _=NV(y,f.get(y.key).overlayedDocument);_!=null&&T.push(new _s(y.key,_,zb(_.value.mapValue),ht.exists(!0)))}return c.mutationQueue.addMutationBatch(w,d,T,a)}).next(S=>{m=S;const T=S.applyToLocalDocumentSet(f,P);return c.documentOverlayCache.saveOverlays(w,S.batchId,T)})}).then(()=>({batchId:m.batchId,changes:eP(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,c){let d=o.Vu[o.currentUser.toKey()];d||(d=new et(we)),d=d.insert(a,c),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await ji(r,s.changes),await El(r.remoteStore)}catch(s){const i=kp(s,"Failed to persist write");n.reject(i)}}async function lC(t,e){const n=ie(t);try{const r=await k4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(ae(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?ae(o.hu,14607):s.removedDocuments.size>0&&(ae(o.hu,42227),o.hu=!1))}),await ji(n,r,e)}catch(r){await Ci(r)}}function TI(t,e,n){const r=ie(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const c=ie(o);c.onlineState=a;let d=!1;c.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&qx(c)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function fO(t,e,n){const r=ie(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new et(Z.comparator);o=o.insert(i,ct.newNoDocument(i,ue.min()));const a=be().add(i),c=new Vu(ue.min(),new Map,new et(we),o,a);await lC(r,c),r.du=r.du.remove(i),r.Au.delete(e),Xx(r)}else await ol(r.localStore,e,!1).then(()=>cl(r,e,n)).catch(Ci)}async function pO(t,e){const n=ie(t),r=e.batch.batchId;try{const s=await C4(n.localStore,e);Jx(n,r,null),Yx(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await ji(n,s)}catch(s){await Ci(s)}}async function mO(t,e,n){const r=ie(t);try{const s=await function(o,a){const c=ie(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return c.mutationQueue.lookupMutationBatch(d,a).next(f=>(ae(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(d,f))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>c.localDocuments.getDocuments(d,h))})}(r.localStore,e);Jx(r,e,n),Yx(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await ji(r,s)}catch(s){await Ci(s)}}function Yx(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function Jx(t,e,n){const r=ie(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function cl(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||cC(t,r)})}function cC(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(al(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Xx(t))}function Hy(t,e,n){for(const r of n)r instanceof iC?(t.Ru.addReference(r.key,e),gO(t,r)):r instanceof oC?(G(Sl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||cC(t,r.key)):ne(19791,{wu:r})}function gO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(G(Sl,"New document in limbo: "+n),t.Eu.add(r),Xx(t))}function Xx(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new Z(Ve.fromString(e)),r=t.fu.next();t.Au.set(r,new oO(n)),t.du=t.du.insert(n,r),Cp(t.remoteStore,new Zr(Fn(Nu(n.path)),r,"TargetPurposeLimboResolution",En.ce))}}async function ji(t,e,n){const r=ie(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,c)=>{o.push(r.pu(c,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(d){s.push(d);const f=Vx.As(c.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(c,d){const h=ie(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>V.forEach(d,m=>V.forEach(m.Es,w=>h.persistence.referenceDelegate.addReference(f,m.targetId,w)).next(()=>V.forEach(m.ds,w=>h.persistence.referenceDelegate.removeReference(f,m.targetId,w)))))}catch(f){if(!ki(f))throw f;G(Ox,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const w=h.Ms.get(m),I=w.snapshotVersion,P=w.withLastLimboFreeSnapshotVersion(I);h.Ms=h.Ms.insert(m,P)}}}(r.localStore,i))}async function yO(t,e){const n=ie(t);if(!n.currentUser.isEqual(e)){G(Sl,"User change. New user:",e.toKey());const r=await BP(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(c=>{c.reject(new Y(B.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await ji(n,r.Ls)}}function vO(t,e){const n=ie(t),r=n.Au.get(e);if(r&&r.hu)return be().add(r.key);{let s=be();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function xO(t,e){const n=ie(t),r=await zy(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Hy(n,e.targetId,s.au),s}async function _O(t,e){const n=ie(t);return HP(n.localStore,e).then(r=>ji(n,r))}async function wO(t,e,n,r){const s=ie(t),i=await function(a,c){const d=ie(a),h=ie(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,c).next(m=>m?d.localDocuments.getDocuments(f,m):V.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await El(s.remoteStore):n==="acknowledged"||n==="rejected"?(Jx(s,e,r||null),Yx(s,e),function(a,c){ie(ie(a).mutationQueue).ir(c)}(s.localStore,e)):ne(6720,"Unknown batchState",{Su:n}),await ji(s,i)):G(Sl,"Cannot apply mutation batch with id: "+e)}async function IO(t,e){const n=ie(t);if(Rp(n),Zx(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await SI(n,r.toArray());n.gu=!0,await Gy(n.remoteStore,!0);for(const i of s)Cp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(cl(n,o),ol(n.localStore,o,!0))),al(n.remoteStore,o)}),await s,await SI(n,r),function(o){const a=ie(o);a.Au.forEach((c,d)=>{al(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new et(Z.comparator)}(n),n.gu=!1,await Gy(n.remoteStore,!1)}}async function SI(t,e,n){const r=ie(t),s=[],i=[];for(const o of e){let a;const c=r.Iu.get(o);if(c&&c.length!==0){a=await Tf(r.localStore,Fn(c[0]));for(const d of c){const h=r.Tu.get(d),f=await xO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await WP(r.localStore,o);a=await Tf(r.localStore,d),await Qx(r,uC(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function uC(t){return Qb(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function EO(t){return function(n){return ie(ie(n).persistence).Ts()}(ie(t).localStore)}async function TO(t,e,n,r){const s=ie(t);if(s.gu)return void G(Sl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await HP(s.localStore,Jb(i[0])),a=Vu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",Et.EMPTY_BYTE_STRING);await ji(s,o,a);break}case"rejected":await ol(s.localStore,e,!0),cl(s,e,r);break;default:ne(64155,n)}}async function SO(t,e,n){const r=Rp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){G(Sl,"Adding an already active target "+s);continue}const i=await WP(r.localStore,s),o=await Tf(r.localStore,i);await Qx(r,uC(i),o.targetId,!1,o.resumeToken),Cp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await ol(r.localStore,s,!1).then(()=>{al(r.remoteStore,s),cl(r,s)}).catch(Ci)}}function Rp(t){const e=ie(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=lC.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=vO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=fO.bind(null,e),e.Pu.H_=nO.bind(null,e.eventManager),e.Pu.yu=rO.bind(null,e.eventManager),e}function Zx(t){const e=ie(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=pO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=mO.bind(null,e),e}class vu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=bp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return UP(this.persistence,new zP,e.initialUser,this.serializer)}Cu(e){return new $x(Ap.mi,this.serializer)}Du(e){return new JP}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}vu.provider={build:()=>new vu};class AO extends vu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){ae(this.persistence.referenceDelegate instanceof Ef,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new $P(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?sn.withCacheSize(this.cacheSizeBytes):sn.DEFAULT;return new $x(r=>Ef.mi(r,n),this.serializer)}}class dC extends vu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await Zx(this.xu.syncEngine),await El(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return UP(this.persistence,new zP,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new $P(r,e.asyncQueue,n)}Mu(e,n){const r=new VM(n,this.persistence);return new MM(e.asyncQueue,r)}Cu(e){const n=FP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?sn.withCacheSize(this.cacheSizeBytes):sn.DEFAULT;return new Mx(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,XP(),bh(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new JP}}class bO extends dC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Wm&&(this.sharedClientState.syncEngine={Co:wO.bind(null,n),vo:TO.bind(null,n),Fo:SO.bind(null,n),Ts:EO.bind(null,n),Do:_O.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await IO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=XP();if(!Wm.v(n))throw new Y(B.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=FP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Wm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class xu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>TI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=yO.bind(null,this.syncEngine),await Gy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new tO}()}createDatastore(e){const n=bp(e.databaseInfo.databaseId),r=function(i){return new V4(i)}(e.databaseInfo);return function(i,o,a,c){return new z4(i,o,a,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new B4(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>TI(this.syncEngine,n,0),function(){return vI.v()?new vI:new D4}())}createSyncEngine(e,n){return function(s,i,o,a,c,d,h){const f=new aO(s,i,o,a,c,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=ie(s);G(ko,"RemoteStore shutting down."),i.Ea.add(5),await Lu(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}xu.provider={build:()=>new xu};/**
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
 */class e0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):wt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class PO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=ie(s),a={documents:i.map(f=>gu(o.serializer,f))},c=await o.Ho("BatchGetDocuments",o.serializer.databaseId,Ve.emptyPath(),a,i.length),d=new Map;c.forEach(f=>{const m=WV(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());ae(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Il(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=Z.fromPath(r);this.mutations.push(new Ax(s,this.precondition(s)))}),await async function(r,s){const i=ie(r),o={writes:s.map(a=>yu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,Ve.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw ne(50498,{Gu:e.constructor.name});n=ue.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Y(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(ue.min())?ht.exists(!1):ht.updateTime(n):ht.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(ue.min()))throw new Y(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ht.updateTime(n)}return ht.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class CO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new Fx(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new PO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Ru(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!uP(n)}return!1}}/**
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
 */const Ei="FirestoreClient";class kO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=rn.UNAUTHENTICATED,this.clientId=dx.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{G(Ei,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(G(Ei,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new er;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=kp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function qm(t,e){t.asyncQueue.verifyOperationInProgress(),G(Ei,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await BP(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function AI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await hC(t);G(Ei,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>_I(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>_I(e.remoteStore,s)),t._onlineComponents=e}async function hC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){G(Ei,"Using user provided OfflineComponentProvider");try{await qm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===B.FAILED_PRECONDITION||s.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;au("Error using user provided cache. Falling back to memory cache: "+n),await qm(t,new vu)}}else G(Ei,"Using default OfflineComponentProvider"),await qm(t,new AO(void 0));return t._offlineComponents}async function t0(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(G(Ei,"Using user provided OnlineComponentProvider"),await AI(t,t._uninitializedComponentsProvider._online)):(G(Ei,"Using default OnlineComponentProvider"),await AI(t,new xu))),t._onlineComponents}function RO(t){return hC(t).then(e=>e.localStore)}function jO(t){return t0(t).then(e=>e.syncEngine)}function DO(t){return t0(t).then(e=>e.datastore)}async function Pf(t){const e=await t0(t),n=e.eventManager;return n.onListen=lO.bind(null,e.syncEngine),n.onUnlisten=uO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=cO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=dO.bind(null,e.syncEngine),n}function NO(t,e){const n=new er;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=ie(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Y(B.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const c=kp(a,`Failed to get document '${i} from cache`);o.reject(c)}}(await RO(t),e,n)),n.promise}function $O(t,e,n={}){const r=new er;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new e0({next:m=>{h.Nu(),o.enqueueAndForget(()=>Hx(i,f));const w=m.docs.has(a);!w&&m.fromCache?d.reject(new Y(B.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&c&&c.source==="server"?d.reject(new Y(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Kx(Nu(a.path),h,{includeMetadataChanges:!0,qa:!0});return Wx(i,f)}(await Pf(t),t.asyncQueue,e,n,r)),r.promise}function MO(t,e,n={}){const r=new er;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new e0({next:m=>{h.Nu(),o.enqueueAndForget(()=>Hx(i,f)),m.fromCache&&c.source==="server"?d.reject(new Y(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Kx(a,h,{includeMetadataChanges:!0,qa:!0});return Wx(i,f)}(await Pf(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function fC(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */const bI=new Map;/**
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
 */const VO="firestore.googleapis.com",PI=!0;class CI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=VO,this.ssl=PI}else this.host=e.host,this.ssl=e.ssl??PI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=kP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<NP)throw new Y(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}DM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=fC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class n0{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new CI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new CI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new TM;switch(r.type){case"firstParty":return new bM(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Y(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=bI.get(n);r&&(G("ComponentProvider","Removing Datastore"),bI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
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
 */class Fu{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Fu(this.firestore,e,this._query)}}class ft{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new yi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ft(this.firestore,e,this._key)}toJSON(){return{type:ft._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(ku(n,ft._jsonSchema))return new ft(e,r||null,new Z(Ve.fromString(n.referencePath)))}}ft._jsonSchemaVersion="firestore/documentReference/1.0",ft._jsonSchema={type:kt("string",ft._jsonSchemaVersion),referencePath:kt("string")};class yi extends Fu{constructor(e,n,r){super(e,n,Nu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ft(this.firestore,null,new Z(e))}withConverter(e){return new yi(this.firestore,e,this._path)}}function Js(t,e,...n){if(t=xt(t),pb("collection","path",e),t instanceof n0){const r=Ve.fromString(e,...n);return x1(r),new yi(t,null,r)}{if(!(t instanceof ft||t instanceof yi))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ve.fromString(e,...n));return x1(r),new yi(t.firestore,null,r)}}function We(t,e,...n){if(t=xt(t),arguments.length===1&&(e=dx.newId()),pb("doc","path",e),t instanceof n0){const r=Ve.fromString(e,...n);return v1(r),new ft(t,null,new Z(r))}{if(!(t instanceof ft||t instanceof yi))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ve.fromString(e,...n));return v1(r),new ft(t.firestore,t instanceof yi?t.converter:null,new Z(r))}}/**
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
 */const kI="AsyncQueue";class RI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Fx(this,"async_queue_retry"),this._c=()=>{const r=bh();r&&G(kI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=bh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=bh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new er;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!ki(e))throw e;G(kI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,wt("INTERNAL UNHANDLED ERROR: ",jI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Gx.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ne(47125,{Pc:jI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function jI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function DI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class wr extends n0{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new RI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new RI(e),this._firestoreClient=void 0,await e}}}function OO(t,e,n){n||(n=gf);const r=cx(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(ds(i,e))return s;throw new Y(B.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(B.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<NP)throw new Y(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&vl(e.host)&&YA(e.host),r.initialize({options:e,instanceIdentifier:n})}function Oo(t){if(t._terminated)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||LO(t),t._firestoreClient}function LO(t){var r,s,i;const e=t._freezeSettings(),n=function(a,c,d,h){return new dV(a,c,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,fC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new kO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const c=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(c),_online:c}}(t._componentsProvider))}/**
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
 */class Mn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Mn(Et.fromBase64String(e))}catch(n){throw new Y(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Mn(Et.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Mn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(ku(e,Mn._jsonSchema))return Mn.fromBase64String(e.bytes)}}Mn._jsonSchemaVersion="firestore/bytes/1.0",Mn._jsonSchema={type:kt("string",Mn._jsonSchemaVersion),bytes:kt("string")};/**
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
 */class Al{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Y(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new dt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Lo{constructor(e){this._methodName=e}}/**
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
 */class Fr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Y(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Y(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return we(this._lat,e._lat)||we(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Fr._jsonSchemaVersion}}static fromJSON(e){if(ku(e,Fr._jsonSchema))return new Fr(e.latitude,e.longitude)}}Fr._jsonSchemaVersion="firestore/geoPoint/1.0",Fr._jsonSchema={type:kt("string",Fr._jsonSchemaVersion),latitude:kt("number"),longitude:kt("number")};/**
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
 */class zr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:zr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(ku(e,zr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new zr(e.vectorValues);throw new Y(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}zr._jsonSchemaVersion="firestore/vectorValue/1.0",zr._jsonSchema={type:kt("string",zr._jsonSchemaVersion),vectorValues:kt("object")};/**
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
 */const FO=/^__.*__$/;class zO{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new _s(e,this.data,this.fieldMask,n,this.fieldTransforms):new wl(e,this.data,n,this.fieldTransforms)}}class pC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new _s(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function mC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ne(40011,{Ac:t})}}class jp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new jp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Cf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(mC(this.Ac)&&FO.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class UO{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||bp(e)}Cc(e,n,r,s=!1){return new jp({Ac:e,methodName:n,Dc:r,path:dt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Dp(t){const e=t._freezeSettings(),n=bp(t._databaseId);return new UO(t._databaseId,!!e.ignoreUndefinedProperties,n)}function r0(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);u0("Data must be an object, but it was:",o,r);const a=yC(r,o);let c,d;if(i.merge)c=new Tn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=qy(e,f,n);if(!o.contains(m))throw new Y(B.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);xC(h,m)||h.push(m)}c=new Tn(h),d=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,d=o.fieldTransforms;return new zO(new Qt(a),c,d)}class zu extends Lo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof zu}}function gC(t,e,n){return new jp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class s0 extends Lo{_toFieldTransform(e){return new Mu(e.path,new rl)}isEqual(e){return e instanceof s0}}class i0 extends Lo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=gC(this,e,!0),r=this.vc.map(i=>bl(i,n)),s=new So(r);return new Mu(e.path,s)}isEqual(e){return e instanceof i0&&ds(this.vc,e.vc)}}class o0 extends Lo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=gC(this,e,!0),r=this.vc.map(i=>bl(i,n)),s=new Ao(r);return new Mu(e.path,s)}isEqual(e){return e instanceof o0&&ds(this.vc,e.vc)}}class a0 extends Lo{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new sl(e.serializer,rP(e.serializer,this.Fc));return new Mu(e.path,n)}isEqual(e){return e instanceof a0&&this.Fc===e.Fc}}function l0(t,e,n,r){const s=t.Cc(1,e,n);u0("Data must be an object, but it was:",s,r);const i=[],o=Qt.empty();Ri(r,(c,d)=>{const h=d0(e,c,n);d=xt(d);const f=s.yc(h);if(d instanceof zu)i.push(h);else{const m=bl(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new Tn(i);return new pC(o,a,s.fieldTransforms)}function c0(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[qy(e,r,n)],c=[s];if(i.length%2!=0)throw new Y(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(qy(e,i[m])),c.push(i[m+1]);const d=[],h=Qt.empty();for(let m=a.length-1;m>=0;--m)if(!xC(d,a[m])){const w=a[m];let I=c[m];I=xt(I);const P=o.yc(w);if(I instanceof zu)d.push(w);else{const S=bl(I,P);S!=null&&(d.push(w),h.set(w,S))}}const f=new Tn(d);return new pC(h,f,o.fieldTransforms)}function bl(t,e){if(vC(t=xt(t)))return u0("Unsupported field value:",e,t),yC(t,e);if(t instanceof Lo)return function(r,s){if(!mC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let c=bl(a,s.wc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=xt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return rP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Be.fromDate(r);return{timestampValue:il(s.serializer,i)}}if(r instanceof Be){const i=new Be(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:il(s.serializer,i)}}if(r instanceof Fr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Mn)return{bytesValue:pP(s.serializer,r._byteString)};if(r instanceof ft){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Rx(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof zr)return function(o,a){return{mapValue:{fields:{[_x]:{stringValue:wx},[Za]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Sx(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${hx(r)}`)}(t,e)}function yC(t,e){const n={};return jb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ri(t,(r,s)=>{const i=bl(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function vC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Be||t instanceof Fr||t instanceof Mn||t instanceof ft||t instanceof Lo||t instanceof zr)}function u0(t,e,n){if(!vC(n)||!mb(n)){const r=hx(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function qy(t,e,n){if((e=xt(e))instanceof Al)return e._internalPath;if(typeof e=="string")return d0(t,e);throw Cf("Field path arguments must be of type string or ",t,!1,void 0,n)}const BO=new RegExp("[~\\*/\\[\\]]");function d0(t,e,n){if(e.search(BO)>=0)throw Cf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Al(...e.split("."))._internalPath}catch{throw Cf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Cf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new Y(B.INVALID_ARGUMENT,a+t+c)}function xC(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class kf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ft(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new GO(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(_C("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class GO extends kf{data(){return super.data()}}function _C(t,e){return typeof e=="string"?d0(t,e):e instanceof Al?e._internalPath:e._delegate._internalPath}/**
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
 */function wC(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class IC{convertValue(e,n="none"){switch(_i(e)){case 0:return null;case 1:return e.booleanValue;case 2:return at(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ps(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ne(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Ri(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Za].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>at(o.doubleValue));return new zr(n)}convertGeoPoint(e){return new Fr(at(e.latitude),at(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=vp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(fu(e));default:return null}}convertTimestamp(e){const n=fs(e);return new Be(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Ve.fromString(e);ae(TP(r),9688,{name:e});const s=new Eo(r.get(1),r.get(3)),i=new Z(r.popFirst(5));return s.isEqual(n)||wt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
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
 */function h0(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class WO extends IC{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ft(this.firestore,null,n)}}class so{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class ss extends kf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Ph(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(_C("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=ss._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}ss._jsonSchemaVersion="firestore/documentSnapshot/1.0",ss._jsonSchema={type:kt("string",ss._jsonSchemaVersion),bundleSource:kt("string","DocumentSnapshot"),bundleName:kt("string"),bundle:kt("string")};class Ph extends ss{data(e={}){return super.data(e)}}class fo{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new so(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Ph(this._firestore,this._userDataWriter,r.key,r,new so(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Y(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const c=new Ph(s._firestore,s._userDataWriter,a.doc.key,a.doc,new so(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const c=new Ph(s._firestore,s._userDataWriter,a.doc.key,a.doc,new so(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:HO(a.type),doc:c,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=fo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=dx.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function HO(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ne(61501,{type:t})}}/**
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
 */function qO(t){t=an(t,ft);const e=an(t.firestore,wr);return $O(Oo(e),t._key).then(n=>EC(e,t,n))}fo._jsonSchemaVersion="firestore/querySnapshot/1.0",fo._jsonSchema={type:kt("string",fo._jsonSchemaVersion),bundleSource:kt("string","QuerySnapshot"),bundleName:kt("string"),bundle:kt("string")};class Uu extends IC{constructor(e){super(),this.firestore=e}convertBytes(e){return new Mn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ft(this.firestore,null,n)}}function KO(t){t=an(t,ft);const e=an(t.firestore,wr),n=Oo(e),r=new Uu(e);return NO(n,t._key).then(s=>new ss(e,r,t._key,s,new so(s!==null&&s.hasLocalMutations,!0),t.converter))}function QO(t){t=an(t,Fu);const e=an(t.firestore,wr),n=Oo(e),r=new Uu(e);return wC(t._query),MO(n,t._query).then(s=>new fo(e,r,t,s))}function hr(t,e,n){t=an(t,ft);const r=an(t.firestore,wr),s=h0(t.converter,e,n);return Np(r,[r0(Dp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,ht.none())])}function Kn(t,e,n,...r){t=an(t,ft);const s=an(t.firestore,wr),i=Dp(s);let o;return o=typeof(e=xt(e))=="string"||e instanceof Al?c0(i,"updateDoc",t._key,e,n,r):l0(i,"updateDoc",t._key,e),Np(s,[o.toMutation(t._key,ht.exists(!0))])}function Ea(t){return Np(an(t.firestore,wr),[new Il(t._key,ht.none())])}function Mr(t,...e){var c,d,h;t=xt(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||DI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(DI(e[r])){const f=e[r];e[r]=(c=f.next)==null?void 0:c.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof ft)o=an(t.firestore,wr),a=Nu(t._key.path),i={next:f=>{e[r]&&e[r](EC(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=an(t,Fu);o=an(f.firestore,wr),a=f._query;const m=new Uu(o);i={next:w=>{e[r]&&e[r](new fo(o,m,f,w))},error:e[r+1],complete:e[r+2]},wC(t._query)}return function(m,w,I,P){const S=new e0(P),T=new Kx(w,S,I);return m.asyncQueue.enqueueAndForget(async()=>Wx(await Pf(m),T)),()=>{S.Nu(),m.asyncQueue.enqueueAndForget(async()=>Hx(await Pf(m),T))}}(Oo(o),a,s,i)}function Np(t,e){return function(r,s){const i=new er;return r.asyncQueue.enqueueAndForget(async()=>hO(await jO(r),s,i)),i.promise}(Oo(t),e)}function EC(t,e,n){const r=n.docs.get(e._key),s=new Uu(t);return new ss(t,s,e._key,r,new so(n.hasPendingWrites,n.fromCache),e.converter)}class YO{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=eL(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function JO(t){return new YO(t)}class XO{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xu.provider,this._offlineComponentProvider={build:n=>new dC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class ZO{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xu.provider,this._offlineComponentProvider={build:n=>new bO(n,e==null?void 0:e.cacheSizeBytes)}}}function eL(t){return new XO(t==null?void 0:t.forceOwnership)}function tL(){return new ZO}/**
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
 */const nL={maxAttempts:5};/**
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
 */class rL{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Dp(e)}set(e,n,r){this._verifyNotCommitted();const s=Xs(e,this._firestore),i=h0(s.converter,n,r),o=r0(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ht.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Xs(e,this._firestore);let o;return o=typeof(n=xt(n))=="string"||n instanceof Al?c0(this._dataReader,"WriteBatch.update",i._key,n,r,s):l0(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,ht.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Xs(e,this._firestore);return this._mutations=this._mutations.concat(new Il(n._key,ht.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Y(B.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Xs(t,e){if((t=xt(t)).firestore!==e)throw new Y(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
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
 */class sL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=Dp(e)}get(e){const n=Xs(e,this._firestore),r=new WO(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return ne(24041);const i=s[0];if(i.isFoundDocument())return new kf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new kf(this._firestore,r,n._key,null,n.converter);throw ne(18433,{doc:i})})}set(e,n,r){const s=Xs(e,this._firestore),i=h0(s.converter,n,r),o=r0(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Xs(e,this._firestore);let o;return o=typeof(n=xt(n))=="string"||n instanceof Al?c0(this._dataReader,"Transaction.update",i._key,n,r,s):l0(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Xs(e,this._firestore);return this._transaction.delete(n._key),this}}/**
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
 */class iL extends sL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Xs(e,this._firestore),r=new Uu(this._firestore);return super.get(e).then(s=>new ss(this._firestore,r,n._key,s._document,new so(!1,!1),n.converter))}}function oL(t,e,n){t=an(t,wr);const r={...nL,...n};return function(i){if(i.maxAttempts<1)throw new Y(B.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const c=new er;return i.asyncQueue.enqueueAndForget(async()=>{const d=await DO(i);new CO(i.asyncQueue,d,a,o,c).ju()}),c.promise}(Oo(t),s=>e(new iL(t,s)),r)}/**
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
 */function aL(){return new zu("deleteField")}function lL(){return new s0("serverTimestamp")}function $d(...t){return new i0("arrayUnion",t)}function Km(...t){return new o0("arrayRemove",t)}function NI(t){return new a0("increment",t)}/**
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
 */function Rf(t){return Oo(t=an(t,wr)),new rL(t,e=>Np(t,e))}(function(e,n=!0){(function(s){_l=s})(xl),Ha(new wo("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new wr(new SM(r.getProvider("auth-internal")),new PM(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Y(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Eo(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),pi(p1,m1,e),pi(p1,m1,"esm2020")})();var cL="firebase",uL="12.6.0";/**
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
 */pi(cL,uL,"app");function TC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const dL=TC,SC=new Pu("auth","Firebase",TC());/**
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
 */const jf=new ax("@firebase/auth");function hL(t,...e){jf.logLevel<=Ce.WARN&&jf.warn(`Auth (${xl}): ${t}`,...e)}function Ch(t,...e){jf.logLevel<=Ce.ERROR&&jf.error(`Auth (${xl}): ${t}`,...e)}/**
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
 */function sr(t,...e){throw p0(t,...e)}function xr(t,...e){return p0(t,...e)}function f0(t,e,n){const r={...dL(),[e]:n};return new Pu("auth","Firebase",r).create(e,{appName:t.name})}function is(t){return f0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function fL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&sr(t,"argument-error"),f0(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function p0(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return SC.create(t,...e)}function ve(t,e,...n){if(!t)throw p0(e,...n)}function es(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ch(e),new Error(e)}function ms(t,e){t||es(e)}/**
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
 */function Ky(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function pL(){return $I()==="http:"||$I()==="https:"}function $I(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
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
 */function mL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(pL()||r$()||"connection"in navigator)?navigator.onLine:!0}function gL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class Bu{constructor(e,n){this.shortDelay=e,this.longDelay=n,ms(n>e,"Short delay should be less than long delay!"),this.isMobile=t$()||s$()}get(){return mL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function m0(t,e){ms(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class AC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;es("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;es("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;es("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const yL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const vL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],xL=new Bu(3e4,6e4);function ws(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Gr(t,e,n,r,s={}){return bC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Cu({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...i};return n$()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&vl(t.emulatorConfig.host)&&(d.credentials="include"),AC.fetch()(await PC(t,t.config.apiHost,n,a),d)})}async function bC(t,e,n){t._canInitEmulator=!1;const r={...yL,...e};try{const s=new wL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Md(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,d]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Md(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Md(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Md(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw f0(t,h,d);sr(t,h)}}catch(s){if(s instanceof vs)throw s;sr(t,"network-request-failed",{message:String(s)})}}async function Gu(t,e,n,r,s={}){const i=await Gr(t,e,n,r,s);return"mfaPendingCredential"in i&&sr(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function PC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?m0(t.config,s):`${t.config.apiScheme}://${s}`;return vL.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function _L(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class wL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(xr(this.auth,"network-request-failed")),xL.get())})}}function Md(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=xr(t,e,r);return s.customData._tokenResponse=n,s}function MI(t){return t!==void 0&&t.enterprise!==void 0}class IL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return _L(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function EL(t,e){return Gr(t,"GET","/v2/recaptchaConfig",ws(t,e))}/**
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
 */async function TL(t,e){return Gr(t,"POST","/v1/accounts:delete",e)}async function Df(t,e){return Gr(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Mc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function SL(t,e=!1){const n=xt(t),r=await n.getIdToken(e),s=g0(r);ve(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Mc(Qm(s.auth_time)),issuedAtTime:Mc(Qm(s.iat)),expirationTime:Mc(Qm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Qm(t){return Number(t)*1e3}function g0(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Ch("JWT malformed, contained fewer than 3 sections"),null;try{const s=HA(n);return s?JSON.parse(s):(Ch("Failed to decode base64 JWT payload"),null)}catch(s){return Ch("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function VI(t){const e=g0(t);return ve(e,"internal-error"),ve(typeof e.exp<"u","internal-error"),ve(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ul(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof vs&&AL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function AL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class bL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class Qy{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Mc(this.lastLoginAt),this.creationTime=Mc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Nf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await ul(t,Df(e,{idToken:n}));ve(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?CC(s.providerUserInfo):[],o=CL(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Qy(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function PL(t){const e=xt(t);await Nf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function CL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function CC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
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
 */async function kL(t,e){const n=await bC(t,{},async()=>{const r=Cu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await PC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&vl(t.emulatorConfig.host)&&(c.credentials="include"),AC.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function RL(t,e){return Gr(t,"POST","/v2/accounts:revokeToken",ws(t,e))}/**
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
 */class Ra{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ve(e.idToken,"internal-error"),ve(typeof e.idToken<"u","internal-error"),ve(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):VI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ve(e.length!==0,"internal-error");const n=VI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ve(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await kL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Ra;return r&&(ve(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ve(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ve(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Ra,this.toJSON())}_performRefresh(){return es("not implemented")}}/**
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
 */function Ms(t,e){ve(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class mr{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new bL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Qy(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ul(this,this.stsTokenManager.getToken(this.auth,e));return ve(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return SL(this,e)}reload(){return PL(this)}_assign(e){this!==e&&(ve(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new mr({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ve(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Nf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if($n(this.auth.app))return Promise.reject(is(this.auth));const e=await this.getIdToken();return await ul(this,TL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:w,providerData:I,stsTokenManager:P}=n;ve(f&&P,e,"internal-error");const S=Ra.fromJSON(this.name,P);ve(typeof f=="string",e,"internal-error"),Ms(r,e.name),Ms(s,e.name),ve(typeof m=="boolean",e,"internal-error"),ve(typeof w=="boolean",e,"internal-error"),Ms(i,e.name),Ms(o,e.name),Ms(a,e.name),Ms(c,e.name),Ms(d,e.name),Ms(h,e.name);const T=new mr({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:S,createdAt:d,lastLoginAt:h});return I&&Array.isArray(I)&&(T.providerData=I.map(y=>({...y}))),c&&(T._redirectEventId=c),T}static async _fromIdTokenResponse(e,n,r=!1){const s=new Ra;s.updateFromServerResponse(n);const i=new mr({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Nf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];ve(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?CC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new Ra;a.updateFromIdToken(r);const c=new mr({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Qy(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,d),c}}/**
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
 */const OI=new Map;function ts(t){ms(t instanceof Function,"Expected a class definition");let e=OI.get(t);return e?(ms(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,OI.set(t,e),e)}/**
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
 */class kC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}kC.type="NONE";const LI=kC;/**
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
 */function kh(t,e,n){return`firebase:${t}:${e}:${n}`}class ja{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=kh(this.userKey,s.apiKey,i),this.fullPersistenceKey=kh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Df(this.auth,{idToken:e}).catch(()=>{});return n?mr._fromGetAccountInfoResponse(this.auth,n,e):null}return mr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new ja(ts(LI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||ts(LI);const o=kh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await Df(e,{idToken:h}).catch(()=>{});if(!m)break;f=await mr._fromGetAccountInfoResponse(e,m,h)}else f=mr._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const c=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new ja(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new ja(i,e,r))}}/**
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
 */function FI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(NC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(RC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(MC(e))return"Blackberry";if(VC(e))return"Webos";if(jC(e))return"Safari";if((e.includes("chrome/")||DC(e))&&!e.includes("edge/"))return"Chrome";if($C(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function RC(t=$t()){return/firefox\//i.test(t)}function jC(t=$t()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function DC(t=$t()){return/crios\//i.test(t)}function NC(t=$t()){return/iemobile/i.test(t)}function $C(t=$t()){return/android/i.test(t)}function MC(t=$t()){return/blackberry/i.test(t)}function VC(t=$t()){return/webos/i.test(t)}function y0(t=$t()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function jL(t=$t()){var e;return y0(t)&&!!((e=window.navigator)!=null&&e.standalone)}function DL(){return i$()&&document.documentMode===10}function OC(t=$t()){return y0(t)||$C(t)||VC(t)||MC(t)||/windows phone/i.test(t)||NC(t)}/**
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
 */function LC(t,e=[]){let n;switch(t){case"Browser":n=FI($t());break;case"Worker":n=`${FI($t())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${xl}/${r}`}/**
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
 */class NL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function $L(t,e={}){return Gr(t,"GET","/v2/passwordPolicy",ws(t,e))}/**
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
 */const ML=6;class VL{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??ML,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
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
 */class OL{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new zI(this),this.idTokenSubscription=new zI(this),this.beforeStateQueue=new NL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=SC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=ts(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await ja.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Df(this,{idToken:e}),r=await mr._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if($n(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ve(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Nf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=gL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if($n(this.app))return Promise.reject(is(this));const n=e?xt(e):null;return n&&ve(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ve(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return $n(this.app)?Promise.reject(is(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return $n(this.app)?Promise.reject(is(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ts(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await $L(this),n=new VL(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Pu("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await RL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&ts(e)||this._popupRedirectResolver;ve(n,this,"argument-error"),this.redirectPersistenceManager=await ja.create(this,[ts(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ve(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ve(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=LC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if($n(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&hL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Is(t){return xt(t)}class zI{constructor(e){this.auth=e,this.observer=null,this.addObserver=d$(n=>this.observer=n)}get next(){return ve(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let $p={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function LL(t){$p=t}function FC(t){return $p.loadJS(t)}function FL(){return $p.recaptchaEnterpriseScript}function zL(){return $p.gapiScript}function UL(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class BL{constructor(){this.enterprise=new GL}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class GL{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const WL="recaptcha-enterprise",zC="NO_RECAPTCHA";class HL{constructor(e){this.type=WL,this.auth=Is(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{EL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new IL(c);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;MI(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(zC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new BL().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&MI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=FL();c.length!==0&&(c+=a),FC(c).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function UI(t,e,n,r=!1,s=!1){const i=new HL(t);let o;if(s)o=zC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function $f(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await UI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await UI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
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
 */function qL(t,e){const n=cx(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(ds(i,e??{}))return s;sr(s,"already-initialized")}return n.initialize({options:e})}function KL(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(ts);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function QL(t,e,n){const r=Is(t);ve(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=UC(e),{host:o,port:a}=YL(e),c=a===null?"":`:${a}`,d={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){ve(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ve(ds(d,r.config.emulator)&&ds(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,vl(o)?(YA(`${i}//${o}${c}`),e$("Auth",!0)):JL()}function UC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function YL(t){const e=UC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:BI(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:BI(o)}}}function BI(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function JL(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class v0{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return es("not implemented")}_getIdTokenResponse(e){return es("not implemented")}_linkToIdToken(e,n){return es("not implemented")}_getReauthenticationResolver(e){return es("not implemented")}}async function XL(t,e){return Gr(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function ZL(t,e){return Gu(t,"POST","/v1/accounts:signInWithPassword",ws(t,e))}async function e6(t,e){return Gr(t,"POST","/v1/accounts:sendOobCode",ws(t,e))}async function t6(t,e){return e6(t,e)}/**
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
 */async function n6(t,e){return Gu(t,"POST","/v1/accounts:signInWithEmailLink",ws(t,e))}async function r6(t,e){return Gu(t,"POST","/v1/accounts:signInWithEmailLink",ws(t,e))}/**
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
 */class _u extends v0{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new _u(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new _u(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $f(e,n,"signInWithPassword",ZL);case"emailLink":return n6(e,{email:this._email,oobCode:this._password});default:sr(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return $f(e,r,"signUpPassword",XL);case"emailLink":return r6(e,{idToken:n,email:this._email,oobCode:this._password});default:sr(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function Da(t,e){return Gu(t,"POST","/v1/accounts:signInWithIdp",ws(t,e))}/**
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
 */const s6="http://localhost";class Ro extends v0{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Ro(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):sr("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Ro(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Da(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,Da(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Da(e,n)}buildRequest(){const e={requestUri:s6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Cu(n)}return e}}/**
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
 */function i6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function o6(t){const e=uc(dc(t)).link,n=e?uc(dc(e)).deep_link_id:null,r=uc(dc(t)).deep_link_id;return(r?uc(dc(r)).link:null)||r||n||e||t}class x0{constructor(e){const n=uc(dc(e)),r=n.apiKey??null,s=n.oobCode??null,i=i6(n.mode??null);ve(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=o6(e);try{return new x0(n)}catch{return null}}}/**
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
 */class Pl{constructor(){this.providerId=Pl.PROVIDER_ID}static credential(e,n){return _u._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=x0.parseLink(n);return ve(r,"argument-error"),_u._fromEmailAndCode(e,r.code,r.tenantId)}}Pl.PROVIDER_ID="password";Pl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Pl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class _0{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Wu extends _0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class Gs extends Wu{constructor(){super("facebook.com")}static credential(e){return Ro._fromParams({providerId:Gs.PROVIDER_ID,signInMethod:Gs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gs.credentialFromTaggedObject(e)}static credentialFromError(e){return Gs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gs.credential(e.oauthAccessToken)}catch{return null}}}Gs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gs.PROVIDER_ID="facebook.com";/**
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
 */class Qr extends Wu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Ro._fromParams({providerId:Qr.PROVIDER_ID,signInMethod:Qr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Qr.credentialFromTaggedObject(e)}static credentialFromError(e){return Qr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Qr.credential(n,r)}catch{return null}}}Qr.GOOGLE_SIGN_IN_METHOD="google.com";Qr.PROVIDER_ID="google.com";/**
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
 */class Ws extends Wu{constructor(){super("github.com")}static credential(e){return Ro._fromParams({providerId:Ws.PROVIDER_ID,signInMethod:Ws.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ws.credentialFromTaggedObject(e)}static credentialFromError(e){return Ws.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ws.credential(e.oauthAccessToken)}catch{return null}}}Ws.GITHUB_SIGN_IN_METHOD="github.com";Ws.PROVIDER_ID="github.com";/**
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
 */class Hs extends Wu{constructor(){super("twitter.com")}static credential(e,n){return Ro._fromParams({providerId:Hs.PROVIDER_ID,signInMethod:Hs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Hs.credentialFromTaggedObject(e)}static credentialFromError(e){return Hs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Hs.credential(n,r)}catch{return null}}}Hs.TWITTER_SIGN_IN_METHOD="twitter.com";Hs.PROVIDER_ID="twitter.com";/**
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
 */async function a6(t,e){return Gu(t,"POST","/v1/accounts:signUp",ws(t,e))}/**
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
 */class jo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await mr._fromIdTokenResponse(e,r,s),o=GI(r);return new jo({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=GI(r);return new jo({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function GI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */class Mf extends vs{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Mf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Mf(e,n,r,s)}}function BC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Mf._fromErrorAndOperation(t,i,e,r):i})}async function l6(t,e,n=!1){const r=await ul(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return jo._forOperation(t,"link",r)}/**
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
 */async function c6(t,e,n=!1){const{auth:r}=t;if($n(r.app))return Promise.reject(is(r));const s="reauthenticate";try{const i=await ul(t,BC(r,s,e,t),n);ve(i.idToken,r,"internal-error");const o=g0(i.idToken);ve(o,r,"internal-error");const{sub:a}=o;return ve(t.uid===a,r,"user-mismatch"),jo._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&sr(r,"user-mismatch"),i}}/**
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
 */async function GC(t,e,n=!1){if($n(t.app))return Promise.reject(is(t));const r="signIn",s=await BC(t,r,e),i=await jo._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function u6(t,e){return GC(Is(t),e)}/**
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
 */async function WC(t){const e=Is(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function d6(t,e,n){const r=Is(t);await $f(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",t6)}async function h6(t,e,n){if($n(t.app))return Promise.reject(is(t));const r=Is(t),o=await $f(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",a6).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&WC(t),c}),a=await jo._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function f6(t,e,n){return $n(t.app)?Promise.reject(is(t)):u6(xt(t),Pl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&WC(t),r})}/**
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
 */async function p6(t,e){return Gr(t,"POST","/v1/accounts:update",e)}/**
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
 */async function m6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=xt(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await ul(r,p6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:c})=>c==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function g6(t,e,n,r){return xt(t).onIdTokenChanged(e,n,r)}function y6(t,e,n){return xt(t).beforeAuthStateChanged(e,n)}function v6(t,e,n,r){return xt(t).onAuthStateChanged(e,n,r)}function x6(t){return xt(t).signOut()}const Vf="__sak";/**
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
 */class HC{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Vf,"1"),this.storage.removeItem(Vf),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const _6=1e3,w6=10;class qC extends HC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=OC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);DL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,w6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},_6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}qC.type="LOCAL";const I6=qC;/**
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
 */class KC extends HC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}KC.type="SESSION";const QC=KC;/**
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
 */function E6(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Mp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Mp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),c=await E6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Mp.receivers=[];/**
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
 */function w0(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class T6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const d=w0("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function Ur(){return window}function S6(t){Ur().location.href=t}/**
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
 */function YC(){return typeof Ur().WorkerGlobalScope<"u"&&typeof Ur().importScripts=="function"}async function A6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function b6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function P6(){return YC()?self:null}/**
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
 */const JC="firebaseLocalStorageDb",C6=1,Of="firebaseLocalStorage",XC="fbase_key";class Hu{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Vp(t,e){return t.transaction([Of],e?"readwrite":"readonly").objectStore(Of)}function k6(){const t=indexedDB.deleteDatabase(JC);return new Hu(t).toPromise()}function Yy(){const t=indexedDB.open(JC,C6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Of,{keyPath:XC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Of)?e(r):(r.close(),await k6(),e(await Yy()))})})}async function WI(t,e,n){const r=Vp(t,!0).put({[XC]:e,value:n});return new Hu(r).toPromise()}async function R6(t,e){const n=Vp(t,!1).get(e),r=await new Hu(n).toPromise();return r===void 0?null:r.value}function HI(t,e){const n=Vp(t,!0).delete(e);return new Hu(n).toPromise()}const j6=800,D6=3;class ZC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Yy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>D6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return YC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Mp._getInstance(P6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await A6(),!this.activeServiceWorker)return;this.sender=new T6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||b6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Yy();return await WI(e,Vf,"1"),await HI(e,Vf),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>WI(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>R6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>HI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Vp(s,!1).getAll();return new Hu(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),j6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}ZC.type="LOCAL";const N6=ZC;new Bu(3e4,6e4);/**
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
 */function ek(t,e){return e?ts(e):(ve(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class I0 extends v0{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Da(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Da(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Da(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function $6(t){return GC(t.auth,new I0(t),t.bypassAuthState)}function M6(t){const{auth:e,user:n}=t;return ve(n,e,"internal-error"),c6(n,new I0(t),t.bypassAuthState)}async function V6(t){const{auth:e,user:n}=t;return ve(n,e,"internal-error"),l6(n,new I0(t),t.bypassAuthState)}/**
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
 */class tk{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return $6;case"linkViaPopup":case"linkViaRedirect":return V6;case"reauthViaPopup":case"reauthViaRedirect":return M6;default:sr(this.auth,"internal-error")}}resolve(e){ms(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ms(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const O6=new Bu(2e3,1e4);async function L6(t,e,n){if($n(t.app))return Promise.reject(xr(t,"operation-not-supported-in-this-environment"));const r=Is(t);fL(t,e,_0);const s=ek(r,n);return new io(r,"signInViaPopup",e,s).executeNotNull()}class io extends tk{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,io.currentPopupAction&&io.currentPopupAction.cancel(),io.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ve(e,this.auth,"internal-error"),e}async onExecution(){ms(this.filter.length===1,"Popup operations only handle one event");const e=w0();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(xr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(xr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,io.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(xr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,O6.get())};e()}}io.currentPopupAction=null;/**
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
 */const F6="pendingRedirect",Rh=new Map;class z6 extends tk{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Rh.get(this.auth._key());if(!e){try{const r=await U6(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Rh.set(this.auth._key(),e)}return this.bypassAuthState||Rh.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function U6(t,e){const n=W6(e),r=G6(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function B6(t,e){Rh.set(t._key(),e)}function G6(t){return ts(t._redirectPersistence)}function W6(t){return kh(F6,t.config.apiKey,t.name)}async function H6(t,e,n=!1){if($n(t.app))return Promise.reject(is(t));const r=Is(t),s=ek(r,e),o=await new z6(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const q6=10*60*1e3;class K6{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Q6(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!nk(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(xr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=q6&&this.cachedEventUids.clear(),this.cachedEventUids.has(qI(e))}saveEventToCache(e){this.cachedEventUids.add(qI(e)),this.lastProcessedEventTime=Date.now()}}function qI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function nk({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Q6(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return nk(t);default:return!1}}/**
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
 */async function Y6(t,e={}){return Gr(t,"GET","/v1/projects",e)}/**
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
 */const J6=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,X6=/^https?/;async function Z6(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Y6(t);for(const n of e)try{if(e5(n))return}catch{}sr(t,"unauthorized-domain")}function e5(t){const e=Ky(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!X6.test(n))return!1;if(J6.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const t5=new Bu(3e4,6e4);function KI(){const t=Ur().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function n5(t){return new Promise((e,n)=>{var s,i,o;function r(){KI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{KI(),n(xr(t,"network-request-failed"))},timeout:t5.get()})}if((i=(s=Ur().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Ur().gapi)!=null&&o.load)r();else{const a=UL("iframefcb");return Ur()[a]=()=>{gapi.load?r():n(xr(t,"network-request-failed"))},FC(`${zL()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw jh=null,e})}let jh=null;function r5(t){return jh=jh||n5(t),jh}/**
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
 */const s5=new Bu(5e3,15e3),i5="__/auth/iframe",o5="emulator/auth/iframe",a5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},l5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function c5(t){const e=t.config;ve(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?m0(e,o5):`https://${t.config.authDomain}/${i5}`,r={apiKey:e.apiKey,appName:t.name,v:xl},s=l5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Cu(r).slice(1)}`}async function u5(t){const e=await r5(t),n=Ur().gapi;return ve(n,t,"internal-error"),e.open({where:document.body,url:c5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:a5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=xr(t,"network-request-failed"),a=Ur().setTimeout(()=>{i(o)},s5.get());function c(){Ur().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const d5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},h5=500,f5=600,p5="_blank",m5="http://localhost";class QI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function g5(t,e,n,r=h5,s=f5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...d5,width:r.toString(),height:s.toString(),top:i,left:o},d=$t().toLowerCase();n&&(a=DC(d)?p5:n),RC(d)&&(e=e||m5,c.scrollbars="yes");const h=Object.entries(c).reduce((m,[w,I])=>`${m}${w}=${I},`,"");if(jL(d)&&a!=="_self")return y5(e||"",a),new QI(null);const f=window.open(e||"",a,h);ve(f,t,"popup-blocked");try{f.focus()}catch{}return new QI(f)}function y5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const v5="__/auth/handler",x5="emulator/auth/handler",_5=encodeURIComponent("fac");async function YI(t,e,n,r,s,i){ve(t.config.authDomain,t,"auth-domain-config-required"),ve(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:xl,eventId:s};if(e instanceof _0){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",u$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Wu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const c=await t._getAppCheckToken(),d=c?`#${_5}=${encodeURIComponent(c)}`:"";return`${w5(t)}?${Cu(a).slice(1)}${d}`}function w5({config:t}){return t.emulator?m0(t,x5):`https://${t.authDomain}/${v5}`}/**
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
 */const Ym="webStorageSupport";class I5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=QC,this._completeRedirectFn=H6,this._overrideRedirectResult=B6}async _openPopup(e,n,r,s){var o;ms((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await YI(e,n,r,Ky(),s);return g5(e,i,w0())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await YI(e,n,r,Ky(),s);return S6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(ms(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await u5(e),r=new K6(e);return n.register("authEvent",s=>(ve(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ym,{type:Ym},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Ym];i!==void 0&&n(!!i),sr(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=Z6(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return OC()||jC()||y0()}}const E5=I5;var JI="@firebase/auth",XI="1.11.1";/**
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
 */class T5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ve(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function S5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function A5(t){Ha(new wo("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;ve(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:LC(t)},d=new OL(r,s,i,c);return KL(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ha(new wo("auth-internal",e=>{const n=Is(e.getProvider("auth").getImmediate());return(r=>new T5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),pi(JI,XI,S5(t)),pi(JI,XI,"esm2020")}/**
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
 */const b5=5*60,P5=QA("authIdTokenMaxAge")||b5;let ZI=null;const C5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>P5)return;const s=n==null?void 0:n.token;ZI!==s&&(ZI=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function k5(t=hM()){const e=cx(t,"auth");if(e.isInitialized())return e.getImmediate();const n=qL(t,{popupRedirectResolver:E5,persistence:[N6,I6,QC]}),r=QA("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=C5(i.toString());y6(n,o,()=>o(n.currentUser)),g6(n,a=>o(a))}}const s=YN("auth");return s&&QL(n,`http://${s}`),n}function R5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}LL({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=xr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",R5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});A5("Browser");const Jy={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},rk=rb(Jy),Te=OO(rk,{ignoreUndefinedProperties:!0,localCache:JO({tabManager:tL()})}),ta=k5(rk),Di=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),Cl=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),E0=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},T0=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=E0(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},sk=(t,e)=>t>e?"W":t<e?"L":"D",S0=t=>t==="W"?3:t==="D"?1:0,kl=t=>{const e=[];return Di(t).forEach(n=>{Cl(n.matches).forEach(r=>{const{team1:s,team2:i}=T0(n,r),o=(a,c)=>{const d=c?r.score1:r.score2,h=c?r.score2:r.score1,f=c?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:c?r.team1Id:r.team2Id,opponentTeamId:c?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:sk(d,h),teammates:f.filter(m=>m!==a),opponents:c?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},A0=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const c=i,d=sk(o,a);c.matchesPlayed++,c.goalsFor+=o,c.goalsAgainst+=a,c.goalDifference=c.goalsFor-c.goalsAgainst,c.points+=S0(d),d==="W"?c.wins++:d==="L"?c.losses++:c.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Vd=t=>Math.round(t*100)/100,j5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),ik=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,j5(s)));const r=new Map;return kl(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=S0(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const c=n.get(o.assistPlayerId);c&&c.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Vd(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Vd(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Vd(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Vd(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},b0=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return kl([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=S0(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},D5=t=>{const[e]=b0(t);return e&&e.mvpScore>0?e.playerId:void 0},ok=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},eE={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},tE=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,ak=(t,e)=>Cl(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),N5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=ak(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=tE(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[c,d]=n.filter(([h,f])=>!o.has(tE(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:c,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},$5=(t,e,n,r=s=>s)=>n==="round-robin"?N5(t,e):M5(t,e,r),nE=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},M5=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=ak(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=nE(r,s.team1Id),h=nE(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},c=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:c,reason:o}},Dh=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),V5=(t,e)=>Math.floor(Dh(t,e)/6e4)+1,Jm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},O5=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),L5=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),F5=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Fs=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,St={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},z5=[{name:"Зелені",hex:St.green},{name:"Сині",hex:St.blue},{name:"Червоні",hex:St.red},{name:"Жовті",hex:St.yellow}],U5={"#4caf50":St.green,"#22c55e":St.green,"#10b981":St.green,"#2196f3":St.blue,"#3b82f6":St.blue,"#06b6d4":St.blue,"#f44336":St.red,"#ef4444":St.red,"#f59e0b":St.yellow,"#ffeb3b":St.yellow},B5=[[/зелен/i,St.green],[/син|блак/i,St.blue],[/червон/i,St.red],[/жовт/i,St.yellow]],G5=(t,e)=>{const n=B5.find(([r])=>r.test(t));return n?n[1]:U5[e==null?void 0:e.toLowerCase()]??e},pn=1e3,rE=10,W5=40,H5=24,lk=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),q5=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},sE=t=>t.reduce((e,n)=>e+n,0)/t.length,ck=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:pn,matches:0,provisional:!0,lastChange:0,peak:pn}),e[a]),s=()=>{const a=Object.values(e);return a.length?sE(a.map(c=>c.rating)):pn};let i=0;const o={};return Di(t).forEach(a=>{const c=new Map,d=i;Cl(a.matches).forEach(h=>{const{team1:f,team2:m}=T0(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(A=>{c.has(A)||c.set(A,r(A).rating)});const w=s(),I=A=>A.length?sE(A.map(j=>r(j).rating)):w,P=I(f),S=I(m),T=h.score1>h.score2?1:h.score1<h.score2?0:.5,_=q5(h.score1-h.score2)*(T-lk(P,S)),R=(A,j)=>{const x=r(A),v=x.matches<rE?W5:H5;x.rating+=v*j,x.matches++,x.provisional=x.matches<rE};f.forEach(A=>R(A,_)),m.forEach(A=>R(A,-_))}),c.size!==0&&(i=pn-s(),c.forEach((h,f)=>{const m=r(f),w=m.rating+i;m.lastChange=w-(h+d),o[f]=Math.max(o[f]??pn,w),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:w})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??pn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(c=>c.rating=Math.round(c.rating))),{ratings:e,history:n}},iE=()=>({matches:0,wins:0,draws:0,losses:0}),oE=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,pr=t=>t.matches===0?0:t.wins/t.matches,uk=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:iE(),against:iE()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return kl(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},dk=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},P0=(t,e)=>pr(e)-pr(t)||oE(e)-oE(t)||e.matches-t.matches,hk=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>P0(s.together,i.together))},K5=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>P0(s.against,i.against))},fk=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>P0(r.record,s.record))},C0={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів у лізі",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів у лізі",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів у лізі",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів у лізі",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів у лізі",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів у лізі",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів у лізі",description:"Зіграно 100 матчів",repeatable:!1}},Q5=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],Y5=t=>{const e=[],n=Di(t),r=new Map,s=c=>(r.has(c)||r.set(c,{goals:0,assists:0,matches:0}),r.get(c)),i=new Map,o=new Map,a=new Map;return kl(n).forEach(c=>{a.has(c.gameDay.id)||a.set(c.gameDay.id,[]),a.get(c.gameDay.id).push(c)}),n.forEach(c=>{const d={gameDayId:c.id,date:c.date},h=new Map,f=I=>{h.has(I)||h.set(I,{...s(I)})},m=new Map;Cl(c.matches).forEach(I=>{const P=new Map;I.goals.forEach(S=>{f(S.playerId),s(S.playerId).goals++,P.set(S.playerId,(P.get(S.playerId)||0)+1),S.assistPlayerId&&(f(S.assistPlayerId),s(S.assistPlayerId).assists++,m.set(S.assistPlayerId,(m.get(S.assistPlayerId)||0)+1))}),P.forEach((S,T)=>{S>=4?e.push({...d,achievementId:"poker",playerId:T,matchId:I.id}):S===3&&e.push({...d,achievementId:"hat-trick",playerId:T,matchId:I.id})})});const w=a.get(c.id)||[];if(w.forEach(I=>{f(I.playerId),s(I.playerId).matches++;const P=I.result==="W"?(i.get(I.playerId)||0)+1:0;i.set(I.playerId,P),P>0&&P%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:I.playerId,matchId:I.match.id})}),m.forEach((I,P)=>{I>=3&&e.push({...d,achievementId:"playmaker",playerId:P})}),c.matches.length>0){const I=new Set(w.map(S=>S.playerId));new Set([...o.keys(),...I]).forEach(S=>{const T=I.has(S)?(o.get(S)||0)+1:0;o.set(S,T),T>0&&T%5===0&&e.push({...d,achievementId:"iron-man",playerId:S})})}c.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:c.mvpPlayerId}),h.forEach((I,P)=>{const S=s(P);Q5.forEach(T=>{I[T.kind]<T.at&&S[T.kind]>=T.at&&e.push({...d,achievementId:T.id,playerId:P})})})}),e},J5=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:C0[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},X5=async t=>{const e=`https://firestore.googleapis.com/v1/projects/${Jy.projectId}`,n=new Map;let r="";do{const s=`${e}/databases/(default)/documents/${t}?pageSize=300&mask.fieldPaths=__name__&key=${Jy.apiKey}`+(r?`&pageToken=${encodeURIComponent(r)}`:""),i=await fetch(s);if(!i.ok)throw new Error(`createTime fetch failed: ${i.status}`);const o=await i.json();for(const a of o.documents??[])n.set(a.name.split("/").pop(),Date.parse(a.createTime));r=o.nextPageToken??""}while(r);return n},Z5=async(t,e,n)=>{if(n.length===0)return 0;const r=await X5(e),s=Rf(t);let i=0;for(const o of n){const a=r.get(o);a&&(s.set(We(t,e,o),{createdAt:a},{merge:!0}),i++)}return i&&await s.commit(),i},pk=M.createContext(void 0),e3=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},aE=async(t,e)=>{var i;const n=We(Te,"users",t.uid);if((await qO(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await hr(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},t3=({children:t})=>{const[e,n]=M.useState(null),[r,s]=M.useState(null),[i,o]=M.useState(!1),[a,c]=M.useState(null),[d,h]=M.useState(null),[f,m]=M.useState(!0);M.useEffect(()=>{let A,j;const x=v6(ta,async v=>{if(A==null||A(),j==null||j(),m(!0),!v){n(null),s(null),o(!1),m(!1);return}n({uid:v.uid,email:v.email});try{await aE(v)}catch(N){console.error("Error creating user profile:",N)}let E=!1,b=!1;const D=()=>E&&b&&m(!1);A=Mr(We(Te,"admins",v.uid),N=>{o(N.exists()),E=!0,D()},N=>{console.error("Error checking admin status:",N),o(!1),E=!0,D()}),j=Mr(We(Te,"users",v.uid),N=>{s(N.exists()?{uid:N.id,...N.data()}:null),b=!0,D()},N=>{console.error("Error loading profile:",N),b=!0,D()})});return()=>{x(),A==null||A(),j==null||j()}},[]);const w=async A=>{c(null),h(null);try{return await A(),!0}catch(j){const x=e3(j);return x&&c(x),!1}},R={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(A,j)=>w(()=>f6(ta,A,j)),signUp:(A,j,x)=>w(async()=>{const v=await h6(ta,A,j);await m6(v.user,{displayName:x}),await aE(v.user,x)}),signInWithGoogle:()=>w(()=>L6(ta,new Qr)),resetPassword:async A=>{const j=await w(()=>d6(ta,A));return j&&h("Лист для відновлення пароля надіслано на пошту"),j},updateDisplayName:async A=>{e&&await hr(We(Te,"users",e.uid),{displayName:A.trim().slice(0,60)},{merge:!0})},signOut:async()=>{c(null);try{await x6(ta)}catch(A){console.error("Sign out error:",A)}},error:a,info:d,clearError:()=>{c(null),h(null)}};return l.jsx(pk.Provider,{value:R,children:t})},ir=()=>{const t=M.useContext(pk);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},mk=M.createContext(void 0),lE="futsal-league:season",n3=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Vc=()=>typeof navigator<"u"&&navigator.onLine===!1,cE=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},nt=async(t,e)=>{if(Vc()){e().catch(n=>cE(t,n));return}try{await e()}catch(n){throw cE(t,n),n}},r3=async(t,e)=>{const n=We(Te,"gameDays",t);if(Vc()){const r=await KO(n),s={id:r.id,...r.data()};return Kn(n,e(s))}return oL(Te,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},s3=({children:t})=>{const[e,n]=M.useState([]),[r,s]=M.useState([]),[i,o]=M.useState([]),[a,c]=M.useState([]),[d,h]=M.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=M.useState(()=>{try{return localStorage.getItem(lE)??""}catch{return""}}),w=W=>{m(W);try{localStorage.setItem(lE,W)}catch{}},[I,P]=M.useState(!1),[S,T]=M.useState(()=>!Vc());M.useEffect(()=>{const W=()=>T(!Vc());return window.addEventListener("online",W),window.addEventListener("offline",W),()=>{window.removeEventListener("online",W),window.removeEventListener("offline",W)}},[]),M.useEffect(()=>{const W=Ie=>h(Re=>Re[Ie]?Re:{...Re,[Ie]:!0}),fe=Ie=>Re=>{console.error(`Firebase ${Ie} error:`,Re),P(!1),W(Ie)},Ge=Mr(Js(Te,"teams"),{includeMetadataChanges:!0},Ie=>{const Re=Ie.empty?n3:Ie.docs.map(Wt=>({id:Wt.id,...Wt.data()}));n(Re.map(Wt=>({...Wt,color:G5(Wt.name,Wt.color)}))),P(!Ie.metadata.fromCache),W("teams")},fe("teams")),Ke=Mr(Js(Te,"players"),Ie=>{s(Ie.docs.map(Re=>({id:Re.id,...Re.data()}))),W("players")},fe("players")),Xe=Mr(Js(Te,"gameDays"),Ie=>{o(Ie.docs.map(Re=>({id:Re.id,...Re.data()}))),W("gameDays")},fe("gameDays")),Me=Mr(Js(Te,"seasons"),Ie=>{c(Ie.docs.map(Re=>({id:Re.id,...Re.data()})).sort((Re,Wt)=>Re.startDate<Wt.startDate?1:-1)),W("seasons")},fe("seasons"));return()=>{Ge(),Ke(),Xe(),Me()}},[]);const y=!(d.teams&&d.players&&d.gameDays&&d.seasons),{isAdmin:_}=ir(),R=d.players?r.filter(W=>!W.createdAt).map(W=>W.id).join(","):"";M.useEffect(()=>{!_||!R||Vc()||Z5(Te,"players",R.split(",")).catch(W=>console.error("createdAt backfill failed:",W))},[_,R]),M.useEffect(()=>{d.seasons&&f&&!a.some(W=>W.id===f)&&m("")},[d.seasons,a,f]);const A=W=>nt("додавання команди",()=>hr(We(Te,"teams",Fs()),{name:W.name,color:W.color})),j=async(W,fe)=>{const{id:Ge,...Ke}={...e.find(Xe=>Xe.id===W),...fe};await nt("оновлення команди",()=>hr(We(Te,"teams",W),Ke,{merge:!0}))},x=W=>nt("видалення команди",()=>Ea(We(Te,"teams",W))),v=W=>nt("додавання гравця",()=>hr(We(Te,"players",Fs()),{name:W.name,createdAt:Date.now()})),E=(W,fe)=>nt("оновлення гравця",()=>{const{id:Ge,...Ke}=fe;return hr(We(Te,"players",W),Ke,{merge:!0})}),b=W=>nt("видалення гравця",()=>Ea(We(Te,"players",W))),D=async W=>{const fe=Fs();return await nt("створення ігрового дня",()=>hr(We(Te,"gameDays",fe),W)),{...W,id:fe}},N=(W,fe)=>{const{id:Ge,...Ke}=fe;return!Ke.playerTeamAssignments&&!Ke.matches?nt("оновлення ігрового дня",()=>Kn(We(Te,"gameDays",W),Ke)):nt("оновлення ігрового дня",()=>r3(W,Xe=>{const{id:Me,...Ie}=fe;return Ie.playerTeamAssignments&&(Ie.playerTeamAssignments=Ie.playerTeamAssignments.map(Re=>{const Wt=Xe.playerTeamAssignments.find(Fo=>Fo.playerId===Re.playerId);return Wt&&Wt.teamId===Re.teamId?Wt:Re})),Ie}))},k=W=>nt("видалення ігрового дня",()=>Ea(We(Te,"gameDays",W))),z=W=>i.find(fe=>fe.id===W),ee=W=>nt("зміна активного дня",()=>{const fe=Rf(Te);return i.forEach(Ge=>fe.update(We(Te,"gameDays",Ge.id),{isActive:Ge.id===W})),fe.commit()}),te=()=>i.find(W=>W.isActive),Ee=(W,fe)=>nt("додавання матчу",()=>Kn(We(Te,"gameDays",W),{matches:$d({...fe,id:Fs(),gameDayId:W})})),H=(W,fe,Ge,Ke)=>{const Xe=We(Te,"gameDays",W),Me=Rf(Te);return Me.update(Xe,{[fe]:Km(Ge)}),Me.update(Xe,{[fe]:$d(Ke)}),Me.commit()},X=(W,fe,Ge)=>{var Xe;const Ke=(Xe=i.find(Me=>Me.id===W))==null?void 0:Xe.matches.find(Me=>Me.id===fe);return Ke?nt("оновлення матчу",()=>H(W,"matches",Ke,{...Ke,...Ge})):Promise.resolve()},de=(W,fe)=>{var Ke;const Ge=(Ke=i.find(Xe=>Xe.id===W))==null?void 0:Ke.matches.find(Xe=>Xe.id===fe);return Ge?nt("видалення матчу",()=>Kn(We(Te,"gameDays",W),{matches:Km(Ge)})):Promise.resolve()},pe=W=>We(Te,"gameDays",W),xe={start:(W,fe)=>nt("початок матчу",()=>Kn(pe(W),{liveMatch:fe})),addGoal:(W,fe,Ge)=>nt("гол",()=>Kn(pe(W),{"liveMatch.goals":$d(fe),[`liveMatch.score${Ge}`]:NI(1)})),removeGoal:(W,fe,Ge)=>nt("скасування голу",()=>Kn(pe(W),{"liveMatch.goals":Km(fe),[`liveMatch.score${Ge}`]:NI(-1)})),pause:(W,fe)=>nt("пауза",()=>Kn(pe(W),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":fe})),resume:(W,fe)=>nt("продовження",()=>Kn(pe(W),{"liveMatch.runningSince":fe})),finish:(W,fe)=>nt("завершення матчу",()=>Kn(pe(W),{matches:$d(L5(fe,Fs(),W)),liveMatch:null})),cancel:W=>nt("скасування матчу",()=>Kn(pe(W),{liveMatch:null}))},Oe=(W,fe,Ge,Ke)=>{var Ie;const Xe=(Ie=i.find(Re=>Re.id===W))==null?void 0:Ie.playerTeamAssignments.find(Re=>Re.playerId===fe);if(!Xe)return Promise.resolve();const Me={...Xe,teamId:Ke,transfers:[...Xe.transfers||[],{fromTeamId:Ge,toTeamId:Ke,timestamp:Date.now()}]};return nt("трансфер",()=>H(W,"playerTeamAssignments",Xe,Me))},Le=W=>nt("створення сезону",()=>hr(We(Te,"seasons",Fs()),W)),K=(W,fe)=>nt("оновлення сезону",()=>hr(We(Te,"seasons",W),fe)),F=W=>nt("видалення сезону",()=>Ea(We(Te,"seasons",W))),he=M.useMemo(()=>ik(r,i),[r,i]),De=M.useMemo(()=>uk(i),[i]),Ye=M.useMemo(()=>ck(i),[i]),Q=M.useMemo(()=>Y5(i),[i]),$e={isLoading:y,isFirebaseConnected:I&&S,teams:e,addTeam:A,updateTeam:j,deleteTeam:x,players:r,addPlayer:v,updatePlayer:E,deletePlayer:b,gameDays:i,addGameDay:D,updateGameDay:N,deleteGameDay:k,getGameDay:z,setActiveGameDay:ee,getActiveGameDay:te,addMatch:Ee,updateMatch:X,deleteMatch:de,transferPlayer:Oe,live:xe,seasons:a,addSeason:Le,updateSeason:K,deleteSeason:F,selectedSeasonId:f,setSelectedSeasonId:w,getTeamDayStats:W=>{const fe=z(W);return fe?A0(fe,e):[]},getPlayerStats:()=>he,achievementEvents:Q,elo:Ye,chemistry:De};return l.jsx(mk.Provider,{value:$e,children:t})},Gt=()=>{const t=M.useContext(mk);if(!t)throw new Error("useApp must be used within AppProvider");return t},i3=Wn`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Wn`
  from { opacity: 0; }
  to { opacity: 1; }
`;Wn`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Wn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const k0=64,o3=UN`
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
`,na="#fffce1",a3={colors:{primary:na,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:na,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:na,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:na},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${na}, ${na})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},l3="modulepreload",c3=function(t){return"/futsal-league/"+t},uE={},u3=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=c3(c),c in uE)return;uE[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":l3,d||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,w)=>{f.addEventListener("load",m),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function d3(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,c,d;const h=async(m=!0)=>{await c,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await u3(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const w=()=>{m=!0,a==null||a.addEventListener("controlling",I=>{I.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",I=>{typeof I.isUpdate>"u"?typeof I.isExternal<"u"&&I.isExternal?w():!m&&(r==null||r()):I.isUpdate||r==null||r()}),a.addEventListener("waiting",w)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return c=f(),h}function h3(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,c]=M.useState(!1),[d,h]=M.useState(!1),[f]=M.useState(()=>d3({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){c(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,c],offlineReady:[d,h],updateServiceWorker:f}}const f3=30*60*1e3,p3=Wn`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,m3=$.div`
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
  animation: ${p3} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${k0+12}px + env(safe-area-inset-bottom, 0px));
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
`,g3=$.button`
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
`,y3=$.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,v3=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=h3({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),f3),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?l.jsxs(m3,{role:"status","aria-live":"polite",children:[l.jsxs("div",{className:"text",children:["Доступна нова версія",l.jsx("small",{children:"Оновлення займе секунду"})]}),l.jsx(y3,{onClick:()=>e(!1),children:"Пізніше"}),l.jsx(g3,{onClick:()=>n(!0),children:"Оновити"})]}):null},x3=()=>{const[t,e]=M.useState(null);return M.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},Pn=({size:t=22,strokeWidth:e=1.5,children:n})=>l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),_3=t=>l.jsxs(Pn,{...t,children:[l.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),l.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),w3=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),l.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),I3=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),E3=t=>l.jsxs(Pn,{...t,children:[l.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),l.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),T3=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"5",cy:"12",r:"1"}),l.jsx("circle",{cx:"12",cy:"12",r:"1"}),l.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),S3=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),A3=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"9",cy:"12",r:"5"}),l.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),b3=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),dE=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"12",cy:"8",r:"4"}),l.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),P3=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),C3=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),hE=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Xm=t=>l.jsx(Pn,{...t,children:l.jsx("path",{d:"M9 5l7 7-7 7"})}),k3=t=>l.jsxs(Pn,{...t,children:[l.jsx("circle",{cx:"12",cy:"10",r:"6"}),l.jsx("path",{d:"M7 20h10M9 16.5l-1 3.5M15 16.5l1 3.5M10 8a2.5 2.5 0 0 1 2-2"})]}),Es="(max-width: 767px)",gk="(min-width: 768px)",R3=$.header`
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
`,j3=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${Es} {
    padding: 12px 20px;
    gap: 12px;
  }
`,D3=$(dn)`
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

  @media ${Es} {
    font-size: 17px;
  }
`,N3=$.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${Es} {
    display: none;
  }
`,$3=$(dn)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,M3=$.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${Es} {
    margin-left: auto;
  }
`,V3=$.span`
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
`,O3=$.button`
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

  @media ${Es} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,L3=$.span`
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
`,F3=$(dn)`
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

  @media ${Es} {
    span:last-child {
      display: none;
    }
  }
`,z3=$.button`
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

  @media ${Es} {
    display: none;
  }
`,U3=$.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${Es} {
    display: none;
  }
`,B3=$.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${k0}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${gk} {
    display: none;
  }
`,yk=In`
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
`,Od=$(dn)`
  ${yk}
`,G3=$.button`
  ${yk}
`,fE=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${gk} {
    align-items: center;
    padding: 20px;
  }
`,pE=$.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${Es} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,mE=$.div`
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
`,gE=$.button`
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
`,rc=$(dn)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Zm=$.button`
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
`,W3=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,yE=$.button`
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
`,H3=$.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,eg=$.label`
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
`,vE=$.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,q3=$.button`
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
`,xE=$.button`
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
`,K3=$.button`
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
`,Q3=$.div`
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
`,Y3=()=>l.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[l.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),l.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),l.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),l.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),J3=()=>{const[t,e]=M.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return M.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},X3=()=>{var K;const t=Mo(),e=J3(),n=x3(),[r,s]=M.useState(!1),[i,o]=M.useState(!1),[a,c]=M.useState("login"),[d,h]=M.useState(""),[f,m]=M.useState(""),[w,I]=M.useState(""),[P,S]=M.useState(!1),{user:T,profile:y,isAuthenticated:_,isAdmin:R,signIn:A,signUp:j,signInWithGoogle:x,resetPassword:v,signOut:E,error:b,info:D,clearError:N}=ir();M.useEffect(()=>s(!1),[t.pathname]);const k=F=>F==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(F),z=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},{path:"/predictions",label:"Прогнози"},...R?[{path:"/admin",label:"Адмін"}]:[]],ee=["/teams","/duos","/predictions","/admin"].some(F=>t.pathname.startsWith(F)),te=F=>{c(F),m(""),N()},Ee=()=>{s(!1),o(!0),c("login"),h(""),m(""),I(""),N()},H=()=>{o(!1),m(""),N()},X=async F=>{F.preventDefault(),S(!0);let he=!1;a==="login"?he=await A(d,f):a==="register"?he=await j(d,f,w.trim()):await v(d),S(!1),he&&H()},de=async()=>{S(!0);const F=await x();S(!1),F&&H()},pe=async()=>{s(!1),await E()},xe=(y==null?void 0:y.displayName)||((K=T==null?void 0:T.email)==null?void 0:K.split("@")[0])||"Гравець",Oe=y!=null&&y.playerId?`/players/${y.playerId}`:void 0,Le=!!d&&!P&&(a==="reset"||f.length>=6)&&(a!=="register"||w.trim().length>0);return l.jsxs(l.Fragment,{children:[l.jsx(R3,{children:l.jsxs(j3,{children:[l.jsxs(D3,{to:"/","aria-label":"Futsal League — на головну",children:[l.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),l.jsx(N3,{"aria-label":"Основна навігація",children:z.map(F=>l.jsx($3,{to:F.path,$active:k(F.path),"aria-current":k(F.path)?"page":void 0,children:F.label},F.path))}),l.jsxs(M3,{children:[!e&&l.jsx(V3,{role:"status",children:"Офлайн"}),_&&T?l.jsxs(l.Fragment,{children:[!R&&!(y!=null&&y.playerId)&&l.jsx(U3,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),l.jsxs(F3,{to:Oe??"#",onClick:F=>!Oe&&F.preventDefault(),title:T.email??"",children:[l.jsx(L3,{children:xe[0]}),l.jsx("span",{children:xe})]}),l.jsx(z3,{onClick:pe,children:"Вийти"})]}):l.jsx(O3,{onClick:Ee,children:"Увійти"})]})]})}),l.jsxs(B3,{"aria-label":"Основна навігація",children:[l.jsxs(Od,{to:"/",$active:k("/"),"aria-current":k("/")?"page":void 0,children:[l.jsx(_3,{}),"Ігрові дні"]}),l.jsxs(Od,{to:"/players",$active:k("/players"),"aria-current":k("/players")?"page":void 0,children:[l.jsx(w3,{}),"Гравці"]}),l.jsxs(Od,{to:"/stats",$active:k("/stats"),"aria-current":k("/stats")?"page":void 0,children:[l.jsx(I3,{}),"Статистика"]}),l.jsxs(Od,{to:"/records",$active:k("/records"),"aria-current":k("/records")?"page":void 0,children:[l.jsx(E3,{}),"Рекорди"]}),l.jsxs(G3,{$active:ee||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[l.jsx(T3,{}),"Ще"]})]}),r&&l.jsx(fE,{onClick:()=>s(!1),children:l.jsxs(pE,{onClick:F=>F.stopPropagation(),role:"dialog","aria-label":"Ще",children:[l.jsxs(mE,{children:[l.jsx("h2",{children:"Ще"}),l.jsx(gE,{onClick:()=>s(!1),"aria-label":"Закрити",children:l.jsx(hE,{})})]}),l.jsxs(rc,{to:"/teams",children:[l.jsx(S3,{})," Команди"]}),l.jsxs(rc,{to:"/duos",children:[l.jsx(A3,{})," Дуети"]}),l.jsxs(rc,{to:"/predictions",children:[l.jsx(k3,{})," Прогнози"]}),R&&l.jsxs(rc,{to:"/admin",children:[l.jsx(b3,{})," Адміністрування"]}),Oe&&l.jsxs(rc,{to:Oe,children:[l.jsx(dE,{})," Мій профіль"]}),n&&l.jsxs(Zm,{onClick:()=>{s(!1),n()},children:[l.jsx(P3,{})," Встановити застосунок"]}),_?l.jsxs(Zm,{onClick:pe,children:[l.jsx(C3,{})," Вийти (",xe,")"]}):l.jsxs(Zm,{onClick:Ee,children:[l.jsx(dE,{})," Увійти або зареєструватися"]})]})}),i&&l.jsx(fE,{$center:!0,onClick:H,children:l.jsxs(pE,{onClick:F=>F.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[l.jsxs(mE,{children:[l.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),l.jsx(gE,{type:"button",onClick:H,"aria-label":"Закрити",children:l.jsx(hE,{})})]}),a!=="reset"&&l.jsxs(W3,{children:[l.jsx(yE,{type:"button",$active:a==="login",onClick:()=>te("login"),children:"Вхід"}),l.jsx(yE,{type:"button",$active:a==="register",onClick:()=>te("register"),children:"Реєстрація"})]}),l.jsxs(H3,{onSubmit:X,children:[b&&l.jsx(vE,{$kind:"error",children:b}),D&&l.jsx(vE,{$kind:"info",children:D}),a==="register"&&l.jsxs(eg,{children:["Імʼя",l.jsx("input",{type:"text",value:w,onChange:F=>I(F.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),l.jsxs(eg,{children:["Email",l.jsx("input",{type:"email",value:d,onChange:F=>h(F.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&l.jsxs(eg,{children:["Пароль",l.jsx("input",{type:"password",value:f,onChange:F=>m(F.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&l.jsx(K3,{type:"button",onClick:()=>te("reset"),children:"Забули пароль?"}),l.jsx(q3,{type:"submit",disabled:!Le,children:P?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?l.jsx(xE,{type:"button",onClick:()=>te("login"),children:"Назад до входу"}):l.jsxs(l.Fragment,{children:[l.jsx(Q3,{children:"або"}),l.jsxs(xE,{type:"button",onClick:de,disabled:P,children:[l.jsx(Y3,{}),"Продовжити з Google"]})]})]})]})})]})},cn=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${i3} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 16px ${({theme:t})=>t.spacing.xl};
  }
`,_e=$.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`,Z3={primary:In`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:In`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:In`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:In`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},oe=$.button`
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

  ${({$variant:t="primary"})=>Z3[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,vk=In`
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
`,os=$.input`
  ${vk}
`,Kt=$.select`
  ${vk}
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
`,bt=$.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Dt=$.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Ts=$.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,ze=$.h2`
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
`,xk=$.p`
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
`,Rl=$.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,ye=$.th`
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
`,me=$.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,$i=$.tr`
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
`;const wu=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,_k=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?In`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?In`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:In`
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
`;const Jt=$.div`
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
`,gn=$.div`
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
`,Mi=$.div`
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
`;const R0=3,j0=2,Yr=3,D0=t=>t.matches.length<Yr&&!t.finishedAt,N0=(t,e=new Date().toISOString().slice(0,10))=>t.date>=e&&D0(t)&&t.playerTeamAssignments.length>0,wk=(t,e=new Date().toISOString().slice(0,10))=>t.matches.length>0&&(!!t.finishedAt||t.date<e),eF=(t,e)=>{const n=A0(t,e).filter(s=>s.matchesPlayed>0);if(n.length===0)return[];const[r]=n;return n.filter(s=>s.points===r.points&&s.goalDifference===r.goalDifference&&s.goalsFor===r.goalsFor).map(s=>s.teamId)},tF=t=>{const e=new Map;t.matches.forEach(r=>r.goals.forEach(s=>s.playerId&&e.set(s.playerId,(e.get(s.playerId)??0)+1)));const n=Math.max(0,...e.values());return n>0?[...e.entries()].filter(([,r])=>r===n).map(([r])=>r):[]},Ik=(t,e,n)=>{const r=eF(e,n).includes(t.winnerTeamId),s=tF(e),i=t.topScorerId&&s.length>0?s.includes(t.topScorerId):null;return{winnerHit:r,scorerHit:i,points:(r?R0:0)+(i?j0:0)}},Ek=(t,e,n)=>{const r=new Map;return[...t].filter(s=>{var i;return wk(s)&&((i=e[s.id])==null?void 0:i.length)}).sort((s,i)=>s.date<i.date?-1:1).forEach(s=>{e[s.id].forEach(i=>{const o=r.get(i.playerId)??{playerId:i.playerId,predictions:0,winnerHits:0,scorerHits:0,points:0,streak:0,bestStreak:0},a=Ik(i,s,n);o.predictions++,o.points+=a.points,a.scorerHit&&o.scorerHits++,a.winnerHit?(o.winnerHits++,o.streak++,o.bestStreak=Math.max(o.bestStreak,o.streak)):o.streak=0,r.set(i.playerId,o)})}),[...r.values()].sort((s,i)=>i.points-s.points||i.winnerHits-s.winnerHits||s.predictions-i.predictions)},Do="#fffce1",Ir="#8a8a7c",qu="#42433d",_E=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},nF=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),Zs=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),Lf=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},$0=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},Xy=t=>$0(t,"матч","матчі","матчів"),rF=t=>$0(t,"гравець","гравці","гравців"),sF=t=>$0(t,"ігровий день","ігрові дні","ігрових днів"),Tk=$.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,wE=({team:t,muted:e,reverse:n,size:r=17})=>l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?Ir:(t==null?void 0:t.color)??Do,minWidth:0},children:[n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),l.jsx(Tk,{$color:(t==null?void 0:t.color)??Ir,$size:r<20?10:12}),!n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),Sk=({a:t,b:e,size:n})=>l.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[l.jsx("span",{style:{color:t<e?Ir:Do},children:t}),l.jsx("span",{style:{color:qu,padding:"0 6px"},children:":"}),l.jsx("span",{style:{color:e<t?Ir:Do},children:e})]}),iF=$(dn)`
  text-decoration: none;
  color: ${Do};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  border-radius: ${({theme:t})=>t.borderRadius.xl};
  border: 1px solid #2a2b27;
  background: linear-gradient(
    110deg,
    ${({$c1:t})=>_E(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>_E(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,IE=$.span`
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
`,EE=$.span`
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
`,oF=$.span`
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
    color: ${Ir};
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
`,aF=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var c,d;const o=(e==null?void 0:e.color)??Ir,a=(n==null?void 0:n.color)??Ir;return l.jsxs(iF,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[l.jsxs(IE,{children:[l.jsx(EE,{$color:o,"aria-hidden":"true",children:((c=e==null?void 0:e.name)==null?void 0:c[0])??"?"}),l.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),l.jsxs(oF,{children:[l.jsx("span",{className:"tag",children:s}),l.jsx("span",{className:"score",children:l.jsx(Sk,{a:t.score1,b:t.score2,size:0})}),l.jsx("span",{className:"when",children:i??nF(t.timestamp)})]}),l.jsxs(IE,{children:[l.jsx(EE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),l.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},lF=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${qu};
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
    color: ${Ir};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,cF=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>l.jsxs(lF,{$clickable:!!s,onClick:s,children:[l.jsxs("div",{className:"line",children:[l.jsx(wE,{team:e,muted:t.score1<t.score2,reverse:!0}),l.jsx("span",{className:"score",children:l.jsx(dF,{a:t.score1,b:t.score2})}),l.jsx(wE,{team:n,muted:t.score2<t.score1})]}),r&&l.jsx("span",{className:"when",children:r}),i]}),uF=$.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,dF=({a:t,b:e})=>l.jsx(uF,{children:l.jsx(Sk,{a:t,b:e,size:0})}),hF=$.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${qu};
`,fF=$(dn)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: #191919;
  color: ${Do};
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
    color: ${Ir};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${Ir};
    padding: 6px 12px;
    border: 1px dashed ${qu};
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
`,pF=$.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${qu};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${Ir};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,Ff=({value:t,label:e})=>l.jsxs(pF,{children:[l.jsx("b",{children:t}),l.jsx("span",{children:e})]}),mF=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(A0(t,e).map((a,c)=>[a.teamId,a.matchesPlayed>0?c:100+c])),s=e.filter(a=>n.includes(a.id)).sort((a,c)=>(r.get(a.id)??999)-(r.get(c.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return l.jsxs(fF,{to:`/game-day/${t.id}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("div",{className:"title",children:Zs(t.date)}),l.jsx("div",{className:"sub",children:Lf(t.date)})]}),o?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Do},children:"🔴 Наживо"}):N0(t)?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Do},title:"Прогноз можна зробити до кінця 3-го матчу",children:"Прогноз відкрито"}):i?l.jsx("span",{className:"tag",children:"Тест"}):l.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,c)=>l.jsx(Tk,{$color:a.color,title:`${c+1}. ${a.name}`},a.id))})]}),l.jsxs("div",{className:"counters",children:[l.jsx(Ff,{value:t.matches.length,label:Xy(t.matches.length)}),l.jsx(Ff,{value:t.playerTeamAssignments.length,label:rF(t.playerTeamAssignments.length)})]})]})},gF=$.table`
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
`,yF=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,Ak=({stats:t})=>l.jsxs(gF,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"rank",children:"#"}),l.jsx("th",{className:"team",children:"Команда"}),l.jsx("th",{title:"Ігри",children:"І"}),l.jsx("th",{title:"Перемоги",children:"В"}),l.jsx("th",{title:"Нічиї",children:"Н"}),l.jsx("th",{title:"Поразки",children:"П"}),l.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),l.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),l.jsx("th",{title:"Очки",children:"О"})]})}),l.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return l.jsxs("tr",{className:r?"leader":void 0,children:[l.jsx("td",{className:"rank",children:r?"👑":n+1}),l.jsxs("td",{className:"team",children:[l.jsx(yF,{$color:e.teamColor}),e.teamName]}),l.jsx("td",{children:e.matchesPlayed}),l.jsx("td",{className:"win",children:e.wins}),l.jsx("td",{children:e.draws}),l.jsx("td",{className:"loss",children:e.losses}),l.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),l.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),l.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),TE=12,vF=$.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,xF=$.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,_F=$.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,wF=$(dn)`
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
`,IF=$(dn)`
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
`,EF=$.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,TF=$.div`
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
`,SF=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,AF=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=Gt(),{isAdmin:r}=ir(),s=Pi(),[i,o]=M.useState(TE),a=I=>e.find(P=>P.id===I),c=M.useMemo(()=>Di(t).reverse(),[t]),d=t.reduce((I,P)=>I+P.matches.length,0),h=c.find(I=>I.liveMatch),f=[...c].reverse().find(I=>N0(I)),m=c.find(I=>I.matches.length>0),w=m?n(m.id).filter(I=>I.matchesPlayed>0):[];return l.jsxs(cn,{children:[l.jsxs(vF,{children:[l.jsx(xF,{as:"h1",children:"Ігрові дні"}),f&&l.jsxs(wF,{to:`/game-day/${f.id}`,children:[l.jsxs("span",{children:[l.jsxs("strong",{children:["Прогноз на ",Zs(f.date)]}),l.jsxs("small",{children:["Хто виграє день і хто заб'є найбільше · відкрито до кінця 3-го матчу (зіграно ",f.matches.length," з 3)"]})]}),l.jsx(Xm,{})]}),m&&w.length>0&&l.jsxs(IF,{to:`/game-day/${m.id}`,"aria-label":`Відкрити ігровий день ${Zs(m.date)}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("span",{className:"kicker",children:"Останній ігровий день"}),l.jsx("span",{className:"title",children:Zs(m.date)}),l.jsxs("span",{className:"sub",children:[Lf(m.date)," · ",m.matches.length," ",Xy(m.matches.length)]})]}),l.jsx("span",{className:"chevron","aria-hidden":"true",children:l.jsx(Xm,{})})]}),l.jsx(Ak,{stats:w}),l.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",l.jsx(Xm,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&l.jsx(aF,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),l.jsxs(EF,{children:[l.jsxs(TF,{children:[l.jsx(xk,{children:"Усі ігрові дні"}),r&&c.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),c.length>0&&l.jsxs(_F,{children:[l.jsx(Ff,{value:c.length,label:sF(c.length)}),l.jsx(Ff,{value:d,label:Xy(d)})]}),c.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Перший ігровий день"}),l.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&l.jsx(oe,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):l.jsxs(l.Fragment,{children:[l.jsx(SF,{children:c.slice(0,i).map(I=>l.jsx(mF,{day:I,teams:e},I.id))}),i<c.length&&l.jsxs(oe,{$variant:"secondary",onClick:()=>o(i+TE),style:{alignSelf:"center"},children:["Показати ще (",c.length-i,")"]})]})]})]})},bF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},PF=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:c=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(E=>[E,n(E)])),m=(E,b)=>{var N;if(!r||o===0)return 0;const D=(N=dk(r,E,b))==null?void 0:N.together;return D&&D.matches>=a?pr(D)-c:0},w=E=>{const b=E.map(k=>k.length?k.reduce((z,ee)=>z+f.get(ee),0)/k.length:0),D=Math.max(...b)-Math.min(...b);if(!r||o===0)return D;const N=E.map(k=>{let z=0;for(let ee=0;ee<k.length;ee++)for(let te=ee+1;te<k.length;te++)z+=m(k[ee],k[te]);return z});return D+o*(Math.max(...N)-Math.min(...N))},I=bF(i),P=E=>{const b=e.map(()=>[]);return E.forEach((D,N)=>{const k=Math.floor(N/h),z=N%h;b[k%2===0?z:h-1-z].push(D)}),b},S=E=>{let b=w(E),D=!0;for(;D;){D=!1;for(let N=0;N<h;N++)for(let k=N+1;k<h;k++)for(let z=0;z<E[N].length;z++)for(let ee=0;ee<E[k].length;ee++){[E[N][z],E[k][ee]]=[E[k][ee],E[N][z]];const te=w(E);te<b-1e-9?(b=te,D=!0):[E[N][z],E[k][ee]]=[E[k][ee],E[N][z]]}}return b},T=[...t].sort((E,b)=>f.get(b)-f.get(E)),y=[];for(let E=0;E<d;E++){const b=E===0?T:[...t].sort((N,k)=>f.get(k)+(I()-.5)*120-(f.get(N)+(I()-.5)*120)),D=P(b);y.push({teams:D,cost:S(D)})}const _=Math.min(...y.map(E=>E.cost)),R=y.filter(E=>E.cost<=_+8),A=R[Math.floor(I()*R.length)],j={},x={};A.teams.forEach((E,b)=>{x[e[b]]=E.length?Math.round(E.reduce((D,N)=>D+f.get(N),0)/E.length):0,E.forEach(D=>j[D]=e[b])});const v=Object.values(x);return{assignment:j,strength:x,spread:Math.max(...v)-Math.min(...v)}},bk=3,Pk=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=T0(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<bk).map(([s,i])=>({teamId:s,players:i}))}},Ck=t=>t.incompleteMatches===0&&t.thinTeams.length===0,CF=t=>Di(t).map(e=>({day:e,report:Pk(e)})).filter(({report:e})=>e.matches>0&&!Ck(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),kF=(t,e)=>Di(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),RF=Wn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,jF=$.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${RF} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,DF=$.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,NF=$.div`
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
`,$F=$.span`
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
`,SE=$.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,tg=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,MF=$.div`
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
`,VF=$.div`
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
`,OF=$.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,LF=$.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,AE=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,bE=$.button`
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
`,FF=$.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,zF=$(_e)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,PE=()=>{const{id:t}=op(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:c,getPlayerStats:d}=Gt(),{isAdmin:h,isLoading:f}=ir(),m=Pi(),w=!!t,I=t?o(t):void 0;M.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[P,S]=M.useState(""),[T,y]=M.useState(new Date().toISOString().split("T")[0]),[_,R]=M.useState([]);M.useEffect(()=>{w&&I&&(S(I.name),y(I.date),R(I.playerTeamAssignments.map(Q=>({playerId:Q.playerId,teamId:Q.teamId}))))},[w,I]);const A=Q=>{var ge;return((ge=a.ratings[Q])==null?void 0:ge.rating)??pn},j=!I||I.matches.length===0,[x,v]=M.useState(new Set),[E,b]=M.useState([]),[D,N]=M.useState(1);M.useEffect(()=>{I&&v(new Set(I.playerTeamAssignments.map(Q=>Q.playerId)))},[I]),M.useEffect(()=>{E.length===0&&n.length>0&&b(n.map(Q=>Q.id))},[n,E.length]);const k=(Q,ge)=>{const ce=new Set(Q);return ce.has(ge)?ce.delete(ge):ce.add(ge),ce},z=Q=>{if(x.size<E.length){alert("Гравців менше, ніж команд");return}const{assignment:ge}=PF(Array.from(x),E,A,c,{seed:Q,baselineWinRate:ok(d())});N(Q),R(Object.entries(ge).map(([ce,$e])=>({playerId:ce,teamId:$e})))},ee=[...e].sort((Q,ge)=>A(ge.id)-A(Q.id)),te=new Set(_.map(Q=>Q.playerId)),Ee=()=>{if(n.length===0)return;const Q=e.find(ge=>!te.has(ge.id));if(!Q){alert("Всі гравці вже додані");return}R([..._,{playerId:Q.id,teamId:n[0].id}])},H=Q=>{R(_.filter((ge,ce)=>ce!==Q))},X=(Q,ge)=>{if(_.some((W,fe)=>fe!==Q&&W.playerId===ge)){alert("Цей гравець вже доданий до іншої команди");return}const $e=[..._];$e[Q].playerId=ge,R($e)},de=(Q,ge)=>{const ce=[..._];ce[Q].teamId=ge,R(ce)},pe=async Q=>{if(Q.preventDefault(),!P.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(w&&t)await i(t,{name:P.trim(),date:T,playerTeamAssignments:_.map(ge=>({playerId:ge.playerId,teamId:ge.teamId}))}),m(`/game-day/${t}`);else{const ge=await s({name:P.trim(),date:T,playerTeamAssignments:_.map(ce=>({playerId:ce.playerId,teamId:ce.teamId})),matches:[],isActive:!1});m(`/game-day/${ge.id}`)}},xe=kF(r,t),Oe=()=>{if(!xe||_.length>0&&!window.confirm(`Замінити поточний склад складом з «${xe.name}»?`))return;const Q=new Set(e.map(ce=>ce.id)),ge=xe.playerTeamAssignments.filter(ce=>Q.has(ce.playerId)).map(ce=>{var $e;return{playerId:ce.playerId,teamId:($e=ce.transfers)!=null&&$e.length?ce.transfers[0].fromTeamId:ce.teamId}});R(ge),v(new Set(ge.map(ce=>ce.playerId)))},Le=n.map(Q=>({team:Q,size:_.filter(ge=>ge.teamId===Q.id).length})),K=Le.filter(Q=>Q.size>0),F=_.length===0?[]:[...Le.filter(Q=>Q.size===0&&K.length>=2).map(Q=>`«${Q.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...Le.filter(Q=>Q.size>0&&Q.size<bk).map(Q=>`У «${Q.team.name}» лише ${Q.size} ${Q.size===1?"гравець":"гравці"}`)],he=n.map(Q=>({team:Q,players:_.map((ge,ce)=>({...ge,index:ce})).filter(ge=>ge.teamId===Q.id)})),De=e.length-te.size,Ye=e.length>0?_.length/e.length*100:0;return l.jsxs(cn,{children:[l.jsx(Mi,{children:l.jsx(Ts,{style:{margin:0},children:w?"Склад і назва":"Новий ігровий день"})}),l.jsx(zF,{children:l.jsxs("form",{onSubmit:pe,children:[l.jsxs(Dt,{children:[l.jsx(bt,{children:"Назва"}),l.jsx(os,{type:"text",value:P,onChange:Q=>S(Q.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Дата"}),l.jsx(os,{type:"date",value:T,onChange:Q=>y(Q.target.value)})]}),l.jsx(Dt,{children:l.jsxs(wu,{children:[l.jsxs("div",{style:{flex:1},children:[l.jsx(bt,{style:{margin:0},children:"👥 Гравці та команди"}),l.jsxs(tg,{children:["Додано: ",_.length," з ",e.length," гравців"]}),l.jsx(MF,{$percentage:Ye})]}),l.jsxs(gn,{children:[xe&&l.jsx(oe,{type:"button",$variant:"secondary",onClick:Oe,title:`Скопіювати склад з «${xe.name}»`,children:"↺ Як минулого разу"}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:Ee,disabled:De===0,children:"+ Додати гравця"})]})]})}),j&&e.length>0&&n.length>=2&&l.jsxs(OF,{children:[l.jsx(LF,{children:"⚖️ Автоподіл за рейтингом"}),l.jsx(tg,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),l.jsx(AE,{children:ee.map(Q=>l.jsxs(bE,{type:"button",$active:x.has(Q.id),onClick:()=>v(k(x,Q.id)),children:[x.has(Q.id)?"✓ ":"",Q.name,l.jsx("small",{children:A(Q.id)})]},Q.id))}),l.jsx(tg,{style:{margin:0},children:"Команди:"}),l.jsx(AE,{children:n.map(Q=>l.jsx(bE,{type:"button",$color:Q.color,$active:E.includes(Q.id),onClick:()=>{const ge=E.includes(Q.id)?E.filter(ce=>ce!==Q.id):n.filter(ce=>ce.id===Q.id||E.includes(ce.id)).map(ce=>ce.id);ge.length>=2&&b(ge)},children:Q.name},Q.id))}),l.jsxs(gn,{children:[l.jsxs(oe,{type:"button",onClick:()=>z(D),disabled:x.size<2,children:["⚖️ Розподілити (",x.size,")"]}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:()=>z(D+1),disabled:x.size<2||_.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&l.jsx(SE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),he.map(({team:Q,players:ge})=>l.jsxs(DF,{children:[l.jsxs(NF,{$color:Q.color,children:[Q.name,l.jsx($F,{children:ge.length}),ge.length>0&&l.jsxs(FF,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(ge.reduce((ce,$e)=>ce+A($e.playerId),0)/ge.length)]})]}),ge.length===0?l.jsx(SE,{children:"Немає гравців у цій команді"}):ge.map(ce=>l.jsxs(jF,{children:[l.jsx(Kt,{value:ce.playerId,onChange:$e=>X(ce.index,$e.target.value),style:{flex:2},children:e.map($e=>{const W=te.has($e.id)&&$e.id!==ce.playerId;return l.jsxs("option",{value:$e.id,disabled:W,children:[$e.name,W?" (вже додано)":""]},$e.id)})}),l.jsx(Kt,{value:ce.teamId,onChange:$e=>de(ce.index,$e.target.value),style:{flex:1},children:n.map($e=>l.jsx("option",{value:$e.id,children:$e.name},$e.id))}),l.jsx(oe,{type:"button",$variant:"danger",$size:"sm",onClick:()=>H(ce.index),children:"✕"})]},ce.index))]},Q.id)),F.length>0&&l.jsxs(VF,{role:"status",children:[l.jsx("strong",{children:"⚠️ Неповний склад"}),l.jsx("ul",{children:F.map(Q=>l.jsx("li",{children:Q},Q))}),l.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),l.jsxs(gn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[l.jsx(oe,{type:"submit",children:w?"Зберегти зміни":"Створити ігровий день"}),l.jsx(oe,{type:"button",$variant:"ghost",onClick:()=>m(w?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},UF=$(dn)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,Vr=({playerId:t,children:e})=>l.jsx(UF,{to:`/players/${t}`,children:e}),dl=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?l.jsx(l.Fragment,{children:n}):l.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[l.jsx("span",{children:n.slice(0,r)}),l.jsx("span",{children:n.slice(r+1)})]})},BF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},GF=t=>{let e=0,n=0;return t.forEach(r=>r.matches.forEach(s=>{n++,s.score1===s.score2&&e++})),n>=20?e/n:.25},WF=t=>{const e=t.filter(n=>n.matches.length>0);return e.length===0?12:Math.round(e.reduce((n,r)=>n+r.matches.length,0)/e.length)},HF=(t,e)=>{const n=new Map;return t.playerTeamAssignments.forEach(r=>{var i;const s=n.get(r.teamId)??[];s.push(((i=e.ratings[r.playerId])==null?void 0:i.rating)??pn),n.set(r.teamId,s)}),new Map([...n].map(([r,s])=>[r,s.reduce((i,o)=>i+o,0)/s.length]))},qF=(t,e,n={})=>{const{matches:r=12,drawRate:s=.25,simulations:i=4e3,seed:o=7}=n;if(t.length<2)return t.map(f=>({teamId:f,rating:e.get(f)??pn,chance:1,odds:1}));const a=[];t.forEach((f,m)=>t.slice(m+1).forEach((w,I)=>a.push([m,m+1+I])));const c=t.map(f=>e.get(f)??pn),d=new Array(t.length).fill(0),h=BF(o);for(let f=0;f<i;f++){const m=new Array(t.length).fill(0);for(let P=0;P<r;P++){const[S,T]=a[P%a.length],y=h();y<s?(m[S]+=1,m[T]+=1):(y-s)/(1-s)<lk(c[S],c[T])?m[S]+=3:m[T]+=3}const w=Math.max(...m),I=m.map((P,S)=>P===w?S:-1).filter(P=>P>=0);I.forEach(P=>d[P]+=1/I.length)}return t.map((f,m)=>{const w=d[m]/i;return{teamId:f,rating:Math.round(c[m]),chance:w,odds:w>0?1/w:1/0}})},KF=t=>Number.isFinite(t)?t.toFixed(t>=10?0:1).replace(".",","):"—",kk="2026-11-25",M0=(t,e)=>({uid:t,playerId:e.playerId,winnerTeamId:e.winnerTeamId,topScorerId:e.topScorerId||void 0,updatedAt:e.updatedAt instanceof Be?e.updatedAt.toMillis():void 0}),ng=(t,e)=>We(Te,"gameDays",t,"predictions",e),QF=t=>{const{user:e,profile:n}=ir(),[r,s]=M.useState(null),[i,o]=M.useState(!1);return M.useEffect(()=>{if(s(null),o(!1),!t||!e){o(!0);return}return Mr(ng(t,e.uid),d=>{s(d.exists()?M0(d.id,d.data()):null),o(!0)},()=>o(!0))},[t,e]),{prediction:r,loaded:i,save:(d,h)=>!t||!e||!(n!=null&&n.playerId)?Promise.resolve():hr(ng(t,e.uid),{playerId:n.playerId,winnerTeamId:d,...h?{topScorerId:h}:{},updatedAt:lL()}),remove:()=>t&&e?Ea(ng(t,e.uid)):Promise.resolve(),canPredict:!!(n!=null&&n.playerId)}},YF=t=>{const[e,n]=M.useState([]),r=!!t&&!D0(t)&&t.date>=kk;return M.useEffect(()=>{if(n([]),!(!t||!r))return Mr(Js(Te,"gameDays",t.id,"predictions"),s=>n(s.docs.map(i=>M0(i.id,i.data()))),()=>n([]))},[t==null?void 0:t.id,r]),e},Rk=t=>{const[e,n]=M.useState({}),[r,s]=M.useState(!0),i=t.filter(o=>o.date>=kk&&!D0(o)).map(o=>o.id).sort().join(",");return M.useEffect(()=>{let o=!1;const a=i?i.split(","):[];return s(!0),Promise.all(a.map(async c=>{try{const d=await QO(Js(Te,"gameDays",c,"predictions"));return[c,d.docs.map(h=>M0(h.id,h.data()))]}catch{return[c,[]]}})).then(c=>{o||(n(Object.fromEntries(c)),s(!1))}),()=>{o=!0}},[i]),{byDay:e,loading:r}},JF=$.div`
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
`,jk=({played:t})=>{const e=Math.max(0,Yr-t),n=e>0;return l.jsxs(JF,{$open:n,role:"status",children:[l.jsxs("span",{className:"head",children:[l.jsx("span",{className:"dot","aria-hidden":"true"}),n?`Прогнози відкриті · ще ${e} ${e===1?"матч":"матчі"} до закриття`:`Прогнози закрито після ${Yr}-го матчу`]}),l.jsx("span",{className:"steps","aria-hidden":"true",children:Array.from({length:Yr},(r,s)=>l.jsx("span",{className:s<t?"step done":"step"},s))}),l.jsx("span",{className:"note",children:n?`Прогноз можна зробити або змінити, доки не записано ${Yr}-й матч дня (зараз ${t} з ${Yr}).`:"Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня)."})]})},zf=$.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({theme:t})=>t.colors.text.secondary};
`,CE=$.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`,XF=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`,ZF=$.button`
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
`,rg=$.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,ez=$.div`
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
`,tz=$.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`,nz=(t,e,n)=>n.map(r=>({team:r,players:t.playerTeamAssignments.filter(s=>s.teamId===r.id).map(s=>e.find(i=>i.id===s.playerId)).filter(s=>!!s).sort((s,i)=>s.name.localeCompare(i.name,"uk"))})).filter(r=>r.players.length>0),rz=({day:t,teams:e,players:n})=>{var y,_;const{isAuthenticated:r}=ir(),{prediction:s,loaded:i,save:o,canPredict:a}=QF(t.id),[c,d]=M.useState(null),h=nz(t,n,e),f=h.map(R=>R.team),m=t.matches.length,{elo:w,gameDays:I}=Gt(),P=f.map(R=>R.id).join(","),S=M.useMemo(()=>new Map(qF(P.split(","),HF(t,w),{matches:WF(I),drawRate:GF(I)}).map(R=>[R.teamId,R])),[P,t,w,I]),T=(R,A)=>{d(null),o(R,A).catch(()=>d("Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі)."))};return l.jsxs(_e,{children:[l.jsx(ze,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(zf,{style:{marginBottom:12},children:[R0," очки за переможця дня, ",j0," за бомбардира."]}),l.jsx(jk,{played:m}),r?a?i?l.jsxs(l.Fragment,{children:[l.jsx(CE,{children:"Хто виграє день?"}),l.jsx(zf,{style:{marginTop:-4,marginBottom:10},children:"Шанси й коефіцієнти — за рейтингом гравців у сьогоднішніх складах."}),l.jsx(XF,{role:"radiogroup","aria-label":"Переможець дня",children:f.map(R=>{var x;const A=((x=h.find(v=>v.team.id===R.id))==null?void 0:x.players.length)??0,j=S.get(R.id);return l.jsxs(ZF,{role:"radio","aria-checked":(s==null?void 0:s.winnerTeamId)===R.id,$color:R.color,$active:(s==null?void 0:s.winnerTeamId)===R.id,onClick:()=>T(R.id,s==null?void 0:s.topScorerId),children:[R.name,j&&l.jsxs("span",{className:"odds",title:`Середній рейтинг гравців: ${j.rating}`,children:[Math.round(j.chance*100),"% · кф ",KF(j.odds)]}),l.jsxs("small",{children:[A," гравців"]})]},R.id)})}),l.jsx(CE,{children:"Бомбардир дня"}),l.jsxs(Kt,{"aria-label":"Бомбардир дня",value:(s==null?void 0:s.topScorerId)??"",disabled:!s,onChange:R=>s&&T(s.winnerTeamId,R.target.value||void 0),children:[l.jsx("option",{value:"",children:s?"— не вибрано —":"Спершу обери переможця"}),h.map(R=>l.jsx("optgroup",{label:R.team.name,children:R.players.map(A=>l.jsx("option",{value:A.id,children:A.name},A.id))},R.team.id))]}),l.jsx(rg,{role:"status",children:c??(s?l.jsxs(l.Fragment,{children:["Твій прогноз: ",l.jsx("strong",{children:(y=e.find(R=>R.id===s.winnerTeamId))==null?void 0:y.name}),s.topScorerId&&l.jsxs(l.Fragment,{children:[" ","· бомбардир ",l.jsx("strong",{children:(_=n.find(R=>R.id===s.topScorerId))==null?void 0:_.name})]}),". Чужі прогнози відкриються після ",Yr,"-го матчу."]}):"Ти ще не зробив прогноз.")})]}):null:l.jsx(rg,{children:"Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця."}):l.jsx(rg,{children:"Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз."})]})},sz=({day:t,teams:e,players:n})=>{const r=YF(t);if(r.length===0)return null;const s=wk(t),i=d=>{var h;return((h=n.find(f=>f.id===d))==null?void 0:h.name)??"?"},o=d=>e.find(h=>h.id===d),a=r.map(d=>({p:d,s:Ik(d,t,e)})).sort((d,h)=>h.s.points-d.s.points||i(d.p.playerId).localeCompare(i(h.p.playerId),"uk")),c=e.map(d=>({t:d,n:r.filter(h=>h.winnerTeamId===d.id).length})).filter(d=>d.n>0).sort((d,h)=>h.n-d.n);return l.jsxs(_e,{children:[l.jsxs(ze,{style:{marginBottom:6},children:["Прогнози (",r.length,")"]}),!s&&l.jsx(jk,{played:t.matches.length}),l.jsx(tz,{"aria-hidden":"true",children:c.map(d=>l.jsx("span",{style:{flex:d.n,background:d.t.color}},d.t.id))}),l.jsx(zf,{children:c.map(d=>`${d.t.name} ${d.n}`).join(" · ")}),l.jsx("div",{style:{marginTop:8},children:a.map(({p:d,s:h})=>{var f,m;return l.jsxs(ez,{children:[l.jsx(dn,{to:`/players/${d.playerId}`,style:{color:"inherit",textDecoration:"none",fontWeight:600},children:l.jsx(dl,{name:i(d.playerId)})}),l.jsxs("span",{className:"picks",children:[l.jsxs("span",{className:s&&!h.winnerHit?"miss":void 0,style:{color:(f=o(d.winnerTeamId))==null?void 0:f.color},children:["● ",((m=o(d.winnerTeamId))==null?void 0:m.name)??"?"]}),d.topScorerId&&l.jsxs("span",{className:s&&h.scorerHit===!1?"miss":void 0,children:["⚽ ",i(d.topScorerId)]})]}),l.jsx("span",{className:"points",children:s?`+${h.points}`:"—"})]},d.uid)})})]})},iz=()=>l.jsxs(_e,{children:[l.jsx(ze,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(zf,{children:["Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця"," ",Yr,"-го матчу."]})]}),oz=async(t,e,n)=>{var o;const r=new File([t],e,{type:"image/png"});if((o=navigator.canShare)!=null&&o.call(navigator,{files:[r]}))try{return await navigator.share({files:[r],title:n}),"shared"}catch(a){if((a==null?void 0:a.name)==="AbortError")return"cancelled"}const s=URL.createObjectURL(t),i=document.createElement("a");return i.href=s,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3),"downloaded"},Pr=1080,Qn=64,Ki=Pr-Qn*2,ei=32,yt={wall:"#0e100f",panel:"#191919",line:"#42433d",cream:"#fffce1",dust:"#8a8a7c",chip:"#0e100f",green:"rgba(10, 228, 72, 0.22)"},az="'Inter Tight', 'Segoe UI', system-ui, -apple-system, sans-serif",ot=(t,e=400,n=!1)=>`${n?"italic ":""}${e} ${t}px ${az}`,lz=async()=>{if("fonts"in document)try{await Promise.all([document.fonts.load(ot(64,600,!0),"Аа0"),document.fonts.load(ot(28,600),"Аа0"),document.fonts.load(ot(28,400),"Аа0")])}catch{}},Zy=(t,e,n,r,s,i)=>{t.beginPath(),t.moveTo(e+i,n),t.arcTo(e+r,n,e+r,n+s,i),t.arcTo(e+r,n+s,e,n+s,i),t.arcTo(e,n+s,e,n,i),t.arcTo(e,n,e+r,n,i),t.closePath()},sc=(t,e,n,r,s=400,i=!1,o=r)=>{for(let c=r;c>=o;c-=2)if(t.font=ot(c,s,i),t.measureText(e).width<=n)return{text:e,size:c};t.font=ot(o,s,i);let a=e;for(;a.length>1&&t.measureText(`${a}…`).width>n;)a=a.slice(0,-1);return{text:`${a.trimEnd()}…`,size:o}},Ld=(t,e,n=Ki,r=Qn)=>({height:t+ei*2,draw:(s,i)=>{s.fillStyle=yt.panel,Zy(s,r,i,n,t+ei*2,28),s.fill(),s.strokeStyle=yt.line,s.lineWidth=1,s.stroke(),e(s,r+ei,i+ei)}}),Fd=(t,e,n,r)=>{t.font=ot(22,600),t.fillStyle=yt.dust,t.textBaseline="top",t.textAlign="left";const s=e.toUpperCase().split("").join(" ");t.fillText(s,n,r)},cz=async t=>{await lz();const e=document.createElement("canvas").getContext("2d"),n=A=>{var j;return((j=t.players.find(x=>x.id===A))==null?void 0:j.name)??"?"},r=[],s=32,i=String(t.gameDay.matches.length);e.font=ot(56,600);const o=Math.max(e.measureText(i).width,(e.font=ot(24,400),e.measureText("матчів").width))+24,a=sc(e,t.title,Ki-o,72,600,!0,44);r.push({height:52+a.size+16+30,draw:(A,j)=>{A.textBaseline="top",A.textAlign="left",A.fillStyle=yt.cream,A.font=ot(30,600,!0),A.fillText("FUTSAL LEAGUE",Qn,j),A.font=ot(a.size,600,!0),A.fillText(a.text,Qn,j+52),A.font=ot(26,400),A.fillStyle=yt.dust,A.fillText(t.subtitle,Qn,j+52+a.size+16),A.textAlign="right",A.fillStyle=yt.cream,A.font=ot(56,600,!0),A.fillText(i,Pr-Qn,j+40),A.font=ot(24,400),A.fillStyle=yt.dust,A.fillText("матчів",Pr-Qn,j+104)}});const c=t.standings.filter(A=>A.matchesPlayed>0);if(c.length){const j=Ki-ei*2;r.push(Ld(76+c.length*76,(x,v,E)=>{Fd(x,"Таблиця дня",v,E);const b=v+j,D=b-150,N=D-120;x.font=ot(20,600),x.fillStyle=yt.dust,x.textAlign="center",x.fillText("І",N,E+48),x.fillText("В-Н-П",D,E+48),x.textAlign="right",x.fillText("О",b,E+48),c.forEach((k,z)=>{const ee=E+76+z*76;x.strokeStyle=yt.line,x.beginPath(),x.moveTo(v,ee),x.lineTo(v+j,ee),x.stroke();const te=ee+76/2;x.textBaseline="middle",x.textAlign="left",x.font=ot(30,600),x.fillStyle=z===0?yt.cream:yt.dust,x.fillText(String(z+1),v,te),x.fillStyle=k.teamColor,Zy(x,v+44,te-11,22,22,6),x.fill();const Ee=sc(x,k.teamName,N-60-(v+82),32,z===0?700:600);x.fillStyle=yt.cream,x.fillText(Ee.text,v+82,te),x.font=ot(28,400),x.fillStyle=yt.dust,x.textAlign="center",x.fillText(String(k.matchesPlayed),N,te),x.fillText(`${k.wins}-${k.draws}-${k.losses}`,D,te),x.textAlign="right",x.fillStyle=yt.cream,x.font=ot(38,700,!0),x.fillText(String(k.points),b,te)}),x.textBaseline="top"}))}const d=t.gameDay.mvpPlayerId;if(d){const A=t.dayStats.find(v=>v.playerId===d),j=Ki-ei*2,x=sc(e,n(d),j,52,700,!0,34);r.push(Ld(42+x.size+(A?44:0),(v,E,b)=>{Fd(v,"MVP дня",E,b),v.font=ot(x.size,700,!0),v.fillStyle=yt.cream,v.fillText(x.text,E,b+42),A&&(v.font=ot(26,400),v.fillStyle=yt.dust,v.fillText(`${A.goals} гол. · ${A.assists} пас · ${A.wins}В ${A.draws}Н ${A.losses}П`,E,b+42+x.size+14))}))}const h=t.dayStats.filter(A=>A.goals>0).sort((A,j)=>j.goals-A.goals||j.assists-A.assists).slice(0,5),f=t.dayStats.filter(A=>A.assists>0).sort((A,j)=>j.assists-A.assists).slice(0,5),m=50,w=(A,j,x,v)=>Ld(40+j.length*m,(E,b,D)=>{Fd(E,A,b,D);const N=x-ei*2;j.forEach((k,z)=>{const ee=D+48+z*m;E.textBaseline="top",E.font=ot(28,700),E.textAlign="right",E.fillStyle=yt.cream,E.fillText(String(k.n),b+N,ee);const te=E.measureText(String(k.n)).width+24,Ee=sc(E,n(k.id),N-te,28,400,!1,22);E.font=ot(Ee.size,400),E.textAlign="left",E.fillText(Ee.text,b,ee+(28-Ee.size)/2)})},x,v);if(h.length||f.length){const A=h.length>0&&f.length>0,j=A?(Ki-24)/2:Ki,x=h.length?w("Бомбардири",h.map(b=>({id:b.playerId,n:b.goals})),j,Qn):null,v=f.length?w("Асистенти",f.map(b=>({id:b.playerId,n:b.assists})),j,A?Qn+j+24:Qn):null,E=Math.max((x==null?void 0:x.height)??0,(v==null?void 0:v.height)??0);r.push({height:E,draw:(b,D)=>{x==null||x.draw(b,D),v==null||v.draw(b,D)}})}if(t.achievements.length){const A=Ki-ei*2,j=56,x=t.achievements.slice(0,8).map(b=>{const D=C0[b.achievementId],N=sc(e,`${D.icon} ${D.title} — ${n(b.playerId)}`,A-40,24,600,!1,20);return e.font=ot(N.size,600),{...N,w:e.measureText(N.text).width+40}}),v=[[]];let E=0;x.forEach(b=>{E>0&&E+12+b.w>A&&(v.push([]),E=0),v[v.length-1].push(b),E+=(E?12:0)+b.w}),r.push(Ld(40+v.length*(j+12)-12,(b,D,N)=>{Fd(b,"Досягнення дня",D,N),v.forEach((k,z)=>{let ee=D;const te=N+40+z*(j+12);k.forEach(Ee=>{b.fillStyle=yt.chip,Zy(b,ee,te,Ee.w,j,j/2),b.fill(),b.strokeStyle=yt.line,b.stroke(),b.font=ot(Ee.size,600),b.fillStyle=yt.cream,b.textBaseline="middle",b.textAlign="left",b.fillText(Ee.text,ee+20,te+j/2),ee+=Ee.w+12})}),b.textBaseline="top"}))}const I=70,P=r.reduce((A,j)=>A+j.height,0)+s*(r.length-1),S=Math.max(1350,Qn+P+s+I),T=document.createElement("canvas");T.width=Pr,T.height=S;const y=T.getContext("2d");y.fillStyle=yt.wall,y.fillRect(0,0,Pr,S);const _=y.createRadialGradient(Pr/2,-80,0,Pr/2,-80,Pr*.75);_.addColorStop(0,yt.green),_.addColorStop(1,"rgba(10, 228, 72, 0)"),y.fillStyle=_,y.fillRect(0,0,Pr,S*.5);let R=Qn;return r.forEach(A=>{y.textBaseline="top",A.draw(y,R),R+=A.height+s}),y.font=ot(20,400),y.fillStyle="#5d5d53",y.textAlign="center",y.textBaseline="bottom",y.fillText(t.footer,Pr/2,S-28),new Promise((A,j)=>T.toBlob(x=>x?A(x):j(new Error("Не вдалося створити зображення")),"image/png"))},V0=Wn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,uz=$.div`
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
`,dz=$.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,hz=$(_e)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${V0} 0.3s ease;
`,fz=$.div`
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
`,pz=$.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,kE=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,mz=Wn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,gz=$.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${mz} 1.2s ease-in-out infinite;
`,yz=$(dn)`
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
`,vz=$.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,xz=$.div`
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
`,_z=$.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,wz=$.div`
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
`,Iz=$.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,Ez=$.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,RE=$.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Tz=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Sz=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,jE=$.input`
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
`,DE=$.div`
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
`,Az=$.div`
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
`,bz=$.div`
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
`,Pz=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,Cz=$.div`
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
  animation: ${V0} 0.2s ease;
`,kz=$(_e)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${V0} 0.3s ease;
`,Rz=$.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,jz=$(_e)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,Dz=()=>{const{id:t}=op(),e=Pi(),{isAdmin:n}=ir(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:c,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:w}=Gt(),[I,P]=M.useState(!1),[S,T]=M.useState(!1),[y,_]=M.useState(null),[R,A]=M.useState(""),[j,x]=M.useState(""),[v,E]=M.useState("0"),[b,D]=M.useState("0"),[N,k]=M.useState([]),[z,ee]=M.useState(null),te=M.useRef(null),[Ee,H]=M.useState(!1),[X,de]=M.useState(""),[pe,xe]=M.useState(""),[Oe,Le]=M.useState(""),K=r(t||"");if(M.useEffect(()=>{s.length>=2&&!R&&!j&&(A(s[0].id),x(s[1].id))},[s,R,j]),M.useEffect(()=>{var U;I&&((U=te.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[I,y]),M.useEffect(()=>{if(R&&R===j){const U=s.find(re=>re.id!==R);U&&x(U.id)}},[R,j,s]),M.useEffect(()=>{if(X&&K){const U=K.playerTeamAssignments.find(re=>re.playerId===X);U&&(xe(U.teamId),Oe===U.teamId&&Le(""))}},[X,K,Oe]),!K)return l.jsx(cn,{children:l.jsxs(_e,{$variant:"glow",children:[l.jsx(Jt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx(oe,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const F=d(K.id),he=U=>{var re;return((re=s.find(le=>le.id===U))==null?void 0:re.name)||"?"},De=U=>{var re;return((re=s.find(le=>le.id===U))==null?void 0:re.color)||"#8a8a7c"},Ye=U=>{var re;return((re=i.find(le=>le.id===U))==null?void 0:re.name)||"?"},Q=U=>{const re=z??Number.MAX_SAFE_INTEGER;return K.playerTeamAssignments.filter(le=>E0(K,le.playerId,re)===U).map(le=>i.find(Fe=>Fe.id===le.playerId)).filter(le=>!!le)},ge=()=>s.filter(U=>U.id!==R),ce=()=>s.filter(U=>U.id!==pe),$e=U=>{const re=parseInt(U,10);return isNaN(re)?0:Math.max(0,re)},W=U=>N.filter(re=>re.teamId===U).length,fe=$e(v),Ge=$e(b),Ke=W(R),Xe=W(j),Me=Ke>fe,Ie=Xe>Ge,Re=Me||Ie,Wt=U=>{const re=Q(U);if(re.length===0){alert("У цій команді немає гравців");return}k([...N,{playerId:re[0].id,teamId:U,assistPlayerId:""}])},Fo=U=>{k(N.filter((re,le)=>le!==U))},Ku=(U,re,le)=>{k(N.map((Fe,Cn)=>{if(Cn!==U)return Fe;const Hn={...Fe,[re]:le};return Hn.assistPlayerId===Hn.playerId&&(Hn.assistPlayerId=""),Hn}))},Ss=()=>{E("0"),D("0"),k([]),P(!1),_(null),ee(null),s.length>=2&&(A(s[0].id),x(s[1].id))},Qu=async()=>{if(R===j){alert("Виберіть різні команди");return}if(Re){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=N.map(re=>({id:Fs(),playerId:re.playerId,teamId:re.teamId,...re.assistPlayerId?{assistPlayerId:re.assistPlayerId}:{},...re.minute?{minute:re.minute}:{}}));y?a(K.id,y,{team1Id:R,team2Id:j,score1:fe,score2:Ge,goals:U}).catch(()=>{}):o(K.id,{team1Id:R,team2Id:j,score1:fe,score2:Ge,goals:U,timestamp:Date.now()}).catch(()=>{}),Ss()},Yu=U=>{_(U.id),A(U.team1Id),x(U.team2Id),E(U.score1.toString()),D(U.score2.toString()),ee(U.timestamp),k(U.goals.map(re=>({playerId:re.playerId,teamId:re.teamId,assistPlayerId:re.assistPlayerId||"",minute:re.minute}))),P(!0)},jl=()=>{Ss()},zp=async()=>{if(!X||!pe||!Oe){alert("Заповніть всі поля");return}if(pe===Oe){alert("Виберіть різні команди");return}h(K.id,X,pe,Oe).catch(()=>{}),T(!1),de(""),xe(""),Le("")},Up=U=>{const re=new Map;return U.forEach(le=>{const Fe=`${le.playerId}|${le.assistPlayerId||""}`,Cn=re.get(Fe)??{playerId:le.playerId,assistPlayerId:le.assistPlayerId,count:0,minutes:[]};Cn.count++,le.minute&&Cn.minutes.push(le.minute),re.set(Fe,Cn)}),Array.from(re.values())},zo=b0(K),Ju=new Map(zo.map(U=>[U.playerId,U])),Er=D5(K),Tr=K.mvpPlayerId?Ju.get(K.mvpPlayerId):void 0,Uo=U=>f(K.id,{mvpPlayerId:U}),Zt=Pk(K),Bo=w.filter(U=>U.gameDayId===K.id),Vi=U=>f(K.id,{finishedAt:U?Date.now():null}).catch(()=>{}),Xu=async()=>{H(!0);try{const U=await cz({gameDay:K,title:Zs(K.date),subtitle:Lf(K.date),standings:F,dayStats:zo,achievements:Bo,players:i,teams:s,footer:`${window.location.host}/futsal-league/`.replace(/\/$/,"")});await oz(U,`futsal-${K.date}.png`,Zs(K.date))}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{H(!1)}};return l.jsxs(cn,{children:[l.jsxs(vz,{children:[l.jsx(xk,{style:{margin:0},children:"Ігровий день"}),l.jsx(Ts,{style:{margin:0},children:Zs(K.date)}),l.jsxs(xz,{children:[Lf(K.date),K.name&&K.name!==Zs(K.date)&&l.jsx("span",{className:"tag",children:K.name})]})]}),K.finishedAt&&l.jsxs(Az,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"✓ Ігровий день завершено"}),l.jsxs("span",{children:[new Date(K.finishedAt).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})," · результати прогнозів опубліковано",n&&!K.mvpPlayerId&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("a",{href:"#mvp",onClick:U=>{var re;U.preventDefault(),(re=document.getElementById("mvp"))==null||re.scrollIntoView({behavior:"smooth"})},children:"обери MVP дня"})]})]})]}),n&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Vi(!1),children:"Відновити день"})]}),K.liveMatch&&l.jsxs(yz,{to:`/game-day/${K.id}/live`,children:[l.jsxs("span",{children:[l.jsx(gz,{})," Наживо: ",he(K.liveMatch.team1Id)," ",l.jsxs("strong",{children:[K.liveMatch.score1,":",K.liveMatch.score2]})," ",he(K.liveMatch.team2Id)]}),l.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),N0(K)&&l.jsx(rz,{day:K,teams:s,players:i}),K.playerTeamAssignments.length===0&&K.matches.length===0&&K.date>=new Date().toISOString().slice(0,10)&&l.jsx(iz,{}),l.jsx(jz,{children:F.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Немає даних"}),l.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):l.jsx(Ak,{stats:F})}),l.jsxs(_e,{children:[l.jsx(ze,{children:"Матчі"}),K.matches.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає матчів"}),l.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):l.jsx(hF,{children:Cl(K.matches).map((U,re)=>l.jsxs(cF,{match:U,team1:s.find(le=>le.id===U.team1Id),team2:s.find(le=>le.id===U.team2Id),caption:`Матч ${re+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&l.jsx(uz,{children:Up(U.goals).map((le,Fe,Cn)=>l.jsxs(dz,{children:[Ye(le.playerId),le.count>1&&` ×${le.count}`,le.assistPlayerId&&l.jsxs(kE,{children:[" (пас: ",Ye(le.assistPlayerId),")"]}),le.minutes.length>0&&l.jsxs(kE,{children:[" ",le.minutes.map(Hn=>`${Hn}'`).join(", ")]}),Fe<Cn.length-1&&", "]},Fe))}),n&&l.jsxs(_z,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Yu(U),disabled:y===U.id,children:"Редагувати"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>{window.confirm("Видалити цей матч?")&&c(K.id,U.id).catch(()=>{})},children:"Видалити"})]})]},U.id))}),n&&I&&l.jsxs(hz,{ref:te,children:[l.jsx(ze,{style:{fontSize:"16px",marginBottom:"20px"},children:y?"✏️ Редагування матчу":"🆕 Новий матч"}),l.jsxs(wu,{style:{marginBottom:"20px"},children:[l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsx(bt,{children:"Команда 1"}),l.jsx(Kt,{value:R,onChange:U=>A(U.target.value),children:s.map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]}),l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsx(bt,{children:"Команда 2"}),l.jsx(Kt,{value:j,onChange:U=>x(U.target.value),children:ge().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),l.jsxs(wu,{style:{marginBottom:"20px"},children:[l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsxs(bt,{children:["Рахунок ",he(R)]}),l.jsx(jE,{type:"text",inputMode:"numeric",value:v,onChange:U=>{const re=U.target.value;(re===""||/^\d+$/.test(re))&&E(re)},onBlur:()=>{v===""&&E("0")}}),Me&&l.jsxs(DE,{children:["Голів (",Ke,") більше ніж рахунок (",fe,")"]})]}),l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsxs(bt,{children:["Рахунок ",he(j)]}),l.jsx(jE,{type:"text",inputMode:"numeric",value:b,onChange:U=>{const re=U.target.value;(re===""||/^\d+$/.test(re))&&D(re)},onBlur:()=>{b===""&&D("0")}}),Ie&&l.jsxs(DE,{children:["Голів (",Xe,") більше ніж рахунок (",Ge,")"]})]})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Голи та асисти (необов'язково)"}),l.jsxs(gn,{children:[l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Wt(R),children:["⚽ + ",he(R)]}),l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Wt(j),children:["⚽ + ",he(j)]})]})]}),N.map((U,re)=>{const le=Q(U.teamId);return l.jsxs(fz,{children:[l.jsx(_k,{$color:De(U.teamId),children:he(U.teamId)}),l.jsx(Kt,{"aria-label":"Автор голу",value:U.playerId,onChange:Fe=>Ku(re,"playerId",Fe.target.value),style:{flex:1,minWidth:"140px"},children:le.map(Fe=>l.jsxs("option",{value:Fe.id,children:["⚽ ",Fe.name]},Fe.id))}),l.jsx(pz,{children:"пас"}),l.jsxs(Kt,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:Fe=>Ku(re,"assistPlayerId",Fe.target.value),style:{flex:1,minWidth:"140px"},children:[l.jsx("option",{value:"",children:"— без асиста —"}),le.filter(Fe=>Fe.id!==U.playerId).map(Fe=>l.jsxs("option",{value:Fe.id,children:["🅰️ ",Fe.name]},Fe.id))]}),l.jsx(Rz,{children:l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>Fo(re),children:"✕"})})]},re)}),l.jsxs(gn,{style:{marginTop:"20px"},children:[l.jsx(oe,{onClick:Qu,disabled:Re,children:y?"✓ Зберегти":"+ Додати"}),l.jsx(oe,{$variant:"ghost",onClick:jl,children:"Скасувати"})]})]}),n&&!I&&l.jsxs(Pz,{children:[l.jsx(oe,{onClick:()=>e(`/game-day/${K.id}/live`),children:K.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),l.jsx(oe,{$variant:"secondary",onClick:()=>P(!0),children:"Внести зіграний матч"})]})]}),K.matches.length>0&&l.jsxs(_e,{id:"mvp",children:[l.jsx(ze,{children:"MVP дня"}),l.jsxs(Iz,{children:[l.jsx("div",{style:{flex:1,minWidth:"200px"},children:K.mvpPlayerId?l.jsxs(l.Fragment,{children:[l.jsx(Ez,{children:Ye(K.mvpPlayerId)}),Tr&&l.jsxs(RE,{children:["⚽ ",Tr.goals," · 🅰️ ",Tr.assists," · ",Tr.wins,"В ",Tr.draws,"Н ",Tr.losses,"П"]})]}):l.jsxs(RE,{children:["Ще не обрано",Er&&l.jsxs(l.Fragment,{children:[" · за статистикою кандидат: ",l.jsx("strong",{children:Ye(Er)})]})]})}),n&&l.jsxs(gn,{children:[l.jsxs(Kt,{"aria-label":"MVP дня",value:K.mvpPlayerId||"",onChange:U=>Uo(U.target.value),style:{minWidth:"200px"},children:[l.jsx("option",{value:"",children:"— не обрано —"}),zo.map(U=>l.jsxs("option",{value:U.playerId,children:[Ye(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!K.mvpPlayerId&&Er&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Uo(Er),children:"Обрати кандидата"})]})]})]}),Bo.length>0&&l.jsxs(_e,{children:[l.jsx(ze,{children:"Досягнення дня"}),l.jsx(Tz,{children:Bo.map((U,re)=>{const le=C0[U.achievementId];return l.jsxs(Sz,{title:le.description,children:[le.icon," ",le.title," — ",Ye(U.playerId)]},re)})})]}),l.jsx(sz,{day:K,teams:s,players:i}),Zt.matches>0&&!Ck(Zt)&&l.jsxs(wz,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"⚠️ Неповний склад."})," ",Zt.incompleteMatches>0&&l.jsxs(l.Fragment,{children:["У ",Zt.incompleteMatches," з ",Zt.matches," матчів не записано жодного гравця"," ",Zt.missingTeamIds.map(U=>`«${he(U)}»`).join(", "),"."," "]}),Zt.thinTeams.length>0&&l.jsxs(l.Fragment,{children:["Мало гравців у"," ",Zt.thinTeams.map(U=>`«${he(U.teamId)}» (${U.players})`).join(", "),"."," "]}),l.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&l.jsx(oe,{$size:"sm",onClick:()=>e(`/game-day/${K.id}/edit`),children:"✏️ Доповнити склад"})]}),l.jsxs(bz,{children:[n&&!K.finishedAt&&K.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>Vi(!0),disabled:!!K.liveMatch,title:K.liveMatch?"Спершу заверши матч, що йде наживо":"Опублікувати результати дня і прогнозів",children:K.liveMatch?"Спершу заверши матч наживо":"Завершити ігровий день"}),K.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:Xu,disabled:Ee,children:Ee?"Готуємо картинку…":"Поділитися"}),n&&l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",onClick:()=>T(!0),children:"Трансфер"}),l.jsx(oe,{$variant:"secondary",onClick:()=>e(`/game-day/${K.id}/edit`),children:"Склад і назва"}),l.jsx(oe,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${K.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(K.id),e("/"))},children:"Видалити день"})]})]}),n&&S&&l.jsx(Cz,{onClick:()=>T(!1),children:l.jsxs(kz,{onClick:U=>U.stopPropagation(),children:[l.jsx(ze,{children:"Трансфер гравця"}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Гравець"}),l.jsxs(Kt,{value:X,onChange:U=>de(U.target.value),children:[l.jsx("option",{value:"",children:"Виберіть гравця"}),K.playerTeamAssignments.map(U=>{const re=i.find(Fe=>Fe.id===U.playerId),le=s.find(Fe=>Fe.id===U.teamId);return l.jsxs("option",{value:U.playerId,children:[re==null?void 0:re.name," (",le==null?void 0:le.name,")"]},U.playerId)})]})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"З команди"}),l.jsx(Kt,{value:pe,disabled:!0,style:{opacity:.7},children:l.jsx("option",{value:"",children:pe?he(pe):"Автоматично"})})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"До команди"}),l.jsxs(Kt,{value:Oe,onChange:U=>Le(U.target.value),disabled:!pe,children:[l.jsx("option",{value:"",children:"Виберіть команду"}),ce().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))]})]}),l.jsxs(gn,{children:[l.jsx(oe,{onClick:zp,disabled:!Oe,children:"✓ Трансфер"}),l.jsx(oe,{$variant:"ghost",onClick:()=>T(!1),children:"Скасувати"})]})]})})]})},Uf={name:"За імʼям",newest:"Спершу нові",oldest:"Спершу старі"},Dk=(t,e,n)=>{const r=(s,i)=>n(s).localeCompare(n(i),"uk");return t.slice().sort((s,i)=>{if(e==="name")return r(s,i);const o=(s.createdAt??0)-(i.createdAt??0);return(e==="newest"?-o:o)||r(s,i)})},Nz=Wn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,$z=$(_e)`
  animation: ${Nz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,Mz=$.div`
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
`,Vz=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,Oz=$.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,Lz=$.span`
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
`,Fz=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,zz=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=Gt(),{isAdmin:s}=ir(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(null),[f,m]=M.useState(""),[w,I]=M.useState("name"),P=M.useMemo(()=>Dk(t,w,A=>A.name),[t,w]),S=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),c(""),o(!1)},T=(A,j)=>{h(A),m(j)},y=async A=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(A,{name:f.trim()}),h(null),m("")},_=async A=>{window.confirm("Видалити цього гравця?")&&await r(A)},R=A=>A.split(" ").map(j=>j[0]).join("").slice(0,2);return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Ts,{style:{margin:0},children:"Гравці"}),l.jsx(Lz,{children:t.length})]}),l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap"},children:[l.jsx(Kt,{"aria-label":"Сортування гравців",value:w,onChange:A=>I(A.target.value),style:{width:"auto"},children:Object.keys(Uf).map(A=>l.jsx("option",{value:A,children:Uf[A]},A))}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]})]}),i&&l.jsxs($z,{children:[l.jsx(ze,{children:"Новий гравець"}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Імʼя гравця"}),l.jsx(os,{type:"text",value:a,onChange:A=>c(A.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:A=>A.key==="Enter"&&S(),autoFocus:!0})]}),l.jsxs(gn,{children:[l.jsx(oe,{onClick:S,children:"Додати"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(_e,{children:t.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає гравців"}),l.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):l.jsx(Ni,{children:l.jsxs(Rl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{style:{width:"50px"},children:"#"}),l.jsx(ye,{children:"Гравець"}),s&&l.jsx(ye,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:P.map((A,j)=>l.jsxs($i,{children:[l.jsx(me,{children:l.jsx(Fz,{children:j+1})}),l.jsx(me,{children:d===A.id?l.jsx(os,{type:"text",value:f,onChange:x=>m(x.target.value),onKeyPress:x=>x.key==="Enter"&&y(A.id),autoFocus:!0,style:{maxWidth:"300px"}}):l.jsxs(Vz,{children:[l.jsx(Mz,{children:R(A.name)}),l.jsx(Oz,{children:l.jsx(Vr,{playerId:A.id,children:l.jsx(dl,{name:A.name})})})]})}),s&&l.jsx(me,{style:{textAlign:"right"},children:l.jsx(gn,{style:{justifyContent:"flex-end"},children:d===A.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>y(A.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>T(A.id,A.name),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>_(A.id),children:"✕"})]})})})]},A.id))})]})})})]})},Uz=Wn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,Bz=$(_e)`
  animation: ${Uz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,Gz=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,NE=$.input`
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
`,Wz=$.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,Hz=$.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,qz=$.span`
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
`,Kz=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,Qz=$.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,Yz=$.button`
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
`,Jz=z5.map(t=>t.hex),Xz=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=Gt(),{isAdmin:s}=ir(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(St.blue),[f,m]=M.useState(null),[w,I]=M.useState(""),[P,S]=M.useState(""),T=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),c(""),h(St.blue),o(!1)},y=(A,j,x)=>{m(A),I(j),S(x)},_=async A=>{if(!w.trim()){alert("Введіть назву команди");return}await n(A,{name:w.trim(),color:P}),m(null),I(""),S("")},R=async A=>{window.confirm("Видалити цю команду?")&&await r(A)};return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Ts,{style:{margin:0},children:"Команди"}),l.jsx(qz,{children:t.length})]}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&l.jsxs(Bz,{children:[l.jsx(ze,{children:"Нова команда"}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Назва команди"}),l.jsx(os,{type:"text",value:a,onChange:A=>c(A.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Колір команди"}),l.jsxs(Gz,{children:[l.jsx(NE,{type:"color",value:d,onChange:A=>h(A.target.value)}),l.jsx(Wz,{$color:d,children:a||"Нова команда"})]}),l.jsx(Qz,{children:Jz.map(A=>l.jsx(Yz,{$color:A,$isSelected:d===A,onClick:()=>h(A),type:"button"},A))})]}),l.jsxs(gn,{children:[l.jsx(oe,{onClick:T,children:"Створити команду"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(_e,{children:t.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає команд"}),l.jsx("p",{children:"Створіть команди для проведення матчів"})]}):l.jsx(Ni,{children:l.jsxs(Rl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{style:{width:"50px"},children:"#"}),l.jsx(ye,{children:"Команда"}),s&&l.jsx(ye,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((A,j)=>l.jsxs($i,{children:[l.jsx(me,{children:l.jsx(Kz,{children:j+1})}),l.jsx(me,{children:f===A.id?l.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[l.jsx(os,{type:"text",value:w,onChange:x=>I(x.target.value),style:{maxWidth:"200px"}}),l.jsx(NE,{type:"color",value:P,onChange:x=>S(x.target.value),style:{width:"48px",height:"40px"}})]}):l.jsx(Hz,{$color:A.color,children:A.name})}),s&&l.jsx(me,{style:{textAlign:"right"},children:l.jsx(gn,{style:{justifyContent:"flex-end"},children:f===A.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>_(A.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>y(A.id,A.name,A.color),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>R(A.id),children:"✕"})]})})})]},A.id))})]})})})]})},Zz=$.label`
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
`,$E=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Op=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=Gt();if(t.length===0)return null;const r=t.find(s=>s.id===e);return l.jsxs(Zz,{title:r?`${$E(r.startDate)} — ${$E(r.endDate)}`:"Уся історія",children:["📅 Сезон",l.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[l.jsx("option",{value:"",children:"Весь час"}),t.map(s=>l.jsx("option",{value:s.id,children:s.name},s.id))]})]})},e9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,t9=$.div`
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
`,n9=({awards:t,title:e,playerName:n})=>t.length===0?null:l.jsxs(_e,{children:[l.jsx(ze,{children:e}),l.jsx(e9,{children:t.map(r=>l.jsxs(t9,{children:[l.jsxs("div",{className:"head",children:[l.jsx("span",{className:"icon",children:r.icon}),r.title]}),l.jsx("div",{className:"names",children:r.winners.map((s,i)=>l.jsxs(mn.Fragment,{children:[i>0&&", ",s.map((o,a)=>l.jsxs(mn.Fragment,{children:[a>0&&" + ",l.jsx(Vr,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),l.jsx("div",{className:"value",children:r.value})]},r.id))})]}),ev=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,ra=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},ME=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},r9=(t,e,n,r)=>{const s=e.filter(_=>_.totalMatches>0);if(s.length===0)return[];const i=[],o=_=>_.map(R=>[R.playerId]),a=ra(s,_=>_.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${ME(a[0].totalGoals,"гол","голи","голів")}`});const c=ra(s,_=>_.totalAssists);c.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(c),value:`${c[0].totalAssists} ${ME(c[0].totalAssists,"асист","асисти","асистів")}`});const d=ra(s,_=>_.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(_=>_.totalMatches)),f=s.filter(_=>_.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=ra(f,_=>_.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const w=ra(s,_=>_.gameDaysPlayed);w.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(w),value:`${w[0].gameDaysPlayed} з ${t.filter(_=>_.matches.length>0).length} днів`});const I=ra(s,_=>_.cleanSheets);I.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(I),value:`${I[0].cleanSheets} сухих матчів`});const[P]=fk(n,5);P&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[P.a,P.b]],value:`${Math.round(pr(P.record)*100)}% перемог разом (${P.record.matches} матчів)`});const S=new Set(t.map(_=>_.id));let T=0,y=[];return Object.entries(r.history).forEach(([_,R])=>{const A=R.findIndex(E=>S.has(E.gameDayId));if(A<0)return;let j=A;R.forEach((E,b)=>S.has(E.gameDayId)&&(j=b));const x=A>0?R[A-1].rating:pn,v=R[j].rating-x;v>T?(T=v,y=[_]):v===T&&v>0&&y.push(_)}),y.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:y.map(_=>[_]),value:`+${T} рейтингу`}),i},Lp=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=Gt(),i=n.find(h=>h.id===r)??null,o=M.useMemo(()=>ev(t,i),[t,i]),a=M.useMemo(()=>ik(e,o),[e,o]),c=M.useMemo(()=>i?ck(o):s,[i,o,s]),d=M.useMemo(()=>uk(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:c,careerElo:s,chemistry:d}},s9=Wn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,i9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,qn=$.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,o9=$.span`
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
`,a9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,l9=$.div`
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
  
  ${({$rank:t})=>t===1&&In`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${s9} 2s ease-in-out infinite;
  `}
`,c9=$(Rl)`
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
`,u9=$.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,d9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,sa=$.div`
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
`,VE=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,h9=$.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,zd=$.button`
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
`,f9=$.div`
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
`,p9=$.div`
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
`,sg=$.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,Ud=$.span`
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
`,m9=()=>{const{teams:t,players:e}=Gt(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=Lp(),c=M.useMemo(()=>r9(r,s,a,o),[r,s,a,o]),d=v=>{var E;return((E=e.find(b=>b.id===v))==null?void 0:E.name)??"?"},[h,f]=M.useState("rating"),m=v=>i.ratings[v],w=v=>{var E;return((E=t.find(b=>b.id===v))==null?void 0:E.name)||"?"},I=v=>{var E;return((E=t.find(b=>b.id===v))==null?void 0:E.color)||"#8a8a7c"},P=s.filter(v=>v.totalMatches>0||v.totalGoals>0),S=h==="rating"?[...P].sort((v,E)=>{var b,D;return(((b=m(E.playerId))==null?void 0:b.rating)??0)-(((D=m(v.playerId))==null?void 0:D.rating)??0)}):P,T=v=>v.split(" ").map(E=>E[0]).join("").slice(0,2),y=P.reduce((v,E)=>v+E.totalGoals,0),_=P.reduce((v,E)=>v+E.totalAssists,0),R=P.reduce((v,E)=>v+E.totalMatches,0),A=P.length,j=P.length>0?Math.round(P.reduce((v,E)=>v+E.winRate,0)/P.length):0,x=P.reduce((v,E)=>v+E.cleanSheets,0);return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsx(Ts,{style:{margin:0},children:"Статистика гравців"}),l.jsx(Op,{})]}),l.jsx(n9,{awards:c,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),P.length>0&&l.jsxs(d9,{children:[l.jsxs(sa,{$variant:"primary",children:[l.jsx("div",{className:"stat-value",children:y}),l.jsx("div",{className:"stat-label",children:"Голів"})]}),l.jsxs(sa,{children:[l.jsx("div",{className:"stat-value",children:_}),l.jsx("div",{className:"stat-label",children:"Асистів"})]}),l.jsxs(sa,{children:[l.jsx("div",{className:"stat-value",children:R}),l.jsx("div",{className:"stat-label",children:"Ігор"})]}),l.jsxs(sa,{children:[l.jsx("div",{className:"stat-value",children:A}),l.jsx("div",{className:"stat-label",children:"Гравців"})]}),l.jsxs(sa,{children:[l.jsxs("div",{className:"stat-value",children:[j,"%"]}),l.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),l.jsxs(sa,{children:[l.jsx("div",{className:"stat-value",children:x}),l.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),l.jsxs(_e,{children:[l.jsxs(h9,{children:[l.jsx(zd,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),l.jsx(zd,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),l.jsxs(zd,{$active:h==="results",onClick:()=>f("results"),children:[l.jsx("span",{className:"full",children:"Результати"}),l.jsx("span",{className:"short",children:"В-Н-П"})]}),l.jsxs(zd,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[l.jsx("span",{className:"full",children:"Коефіцієнти"}),l.jsx("span",{className:"short",children:"Середні"})]})]}),P.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає статистики"}),l.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):l.jsx(Ni,{children:l.jsxs(c9,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{className:"rank",style:{width:"50px"},children:"#"}),l.jsx(ye,{children:"Гравець"}),h==="rating"&&l.jsxs(l.Fragment,{children:[l.jsx(ye,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),l.jsx(ye,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),l.jsx(ye,{style:{textAlign:"center"},children:"Пік"}),l.jsx(ye,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(ye,{style:{textAlign:"center"},children:"Голи"}),l.jsx(ye,{style:{textAlign:"center"},children:"Пас"}),l.jsx(ye,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),l.jsx(ye,{style:{textAlign:"center"},children:"Ігор"}),l.jsx(ye,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(ye,{className:"wide",children:"По командах"})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(ye,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(ye,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),l.jsx(ye,{style:{textAlign:"center"},children:"Очки"}),l.jsx(ye,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(ye,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(ye,{style:{textAlign:"center"},children:"Г/день"}),l.jsx(ye,{style:{textAlign:"center"},children:"Оч/гра"}),l.jsx(ye,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),l.jsx("tbody",{children:S.map((v,E)=>l.jsxs($i,{children:[l.jsx(me,{className:"rank",children:l.jsx(o9,{$rank:E+1,children:E+1})}),l.jsx(me,{children:l.jsxs(a9,{children:[l.jsx(l9,{className:"avatar",$rank:E+1,children:T(v.playerName)}),l.jsxs("div",{children:[l.jsx(u9,{className:"name",children:l.jsx(Vr,{playerId:v.playerId,children:l.jsx(dl,{name:v.playerName})})}),l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[v.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const b=m(v.playerId);return b?l.jsxs(l.Fragment,{children:[l.jsxs(me,{style:{textAlign:"center"},children:[l.jsx(qn,{$variant:"goals",children:b.rating}),b.provisional&&l.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$size:"sm",$variant:b.lastChange>0?"wins":b.lastChange<0?"losses":"default",children:b.lastChange>0?`▲ ${b.lastChange}`:b.lastChange<0?`▼ ${-b.lastChange}`:"—"})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$size:"sm",children:b.peak})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$variant:"matches",$size:"sm",children:v.totalMatches})})]}):l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:l.jsx(VE,{children:"—"})}),l.jsx(me,{}),l.jsx(me,{}),l.jsx(me,{style:{textAlign:"center"},children:v.totalMatches})]})})(),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$variant:"goals",children:v.totalGoals})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{children:v.totalAssists})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$variant:"wins",children:v.goalContributions})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$variant:"matches",children:v.totalMatches})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(Ud,{$value:v.goalsPerMatch,children:v.goalsPerMatch.toFixed(2)})}),l.jsx(me,{className:"wide",children:l.jsx(i9,{children:Object.entries(v.goalsByTeam).length>0?Object.entries(v.goalsByTeam).map(([b,D])=>l.jsxs(_k,{$color:I(b),children:[w(b),": ",D]},b)):l.jsx(VE,{children:"—"})})})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:l.jsxs(p9,{title:`${v.wins} перемог, ${v.draws} нічиїх, ${v.losses} поразок`,children:[l.jsx(sg,{$type:"win",children:v.wins}),l.jsx(sg,{$type:"draw",children:v.draws}),l.jsx(sg,{$type:"loss",children:v.losses})]})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsxs("div",{children:[l.jsxs(qn,{$variant:v.winRate>=50?"wins":"default",$size:"sm",children:[v.winRate,"%"]}),l.jsx(f9,{$value:v.winRate,$color:v.winRate>=50?"#fffce1":"#8a8a7c"})]})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{$variant:"goals",children:v.points})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(qn,{children:v.cleanSheets})})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(me,{style:{textAlign:"center"},children:l.jsx(Ud,{$value:v.goalsPerMatch,children:v.goalsPerMatch.toFixed(2)})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(Ud,{$value:v.goalsPerGameDay,children:v.goalsPerGameDay.toFixed(2)})}),l.jsx(me,{style:{textAlign:"center"},children:l.jsx(Ud,{$value:v.pointsPerMatch,children:v.pointsPerMatch.toFixed(2)})}),l.jsxs(me,{style:{textAlign:"center"},children:[l.jsxs(qn,{$variant:v.goalDifference>0?"wins":v.goalDifference<0?"losses":"default",children:[v.goalDifference>0?"+":"",v.goalDifference]}),l.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[v.teamGoalsFor,":",v.teamGoalsAgainst]})]})]})]},v.playerId))})]})})]})]})},g9=[3,5,10],y9=$.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,v9=$.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,x9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,_9=$.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,w9=$.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,I9=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,E9=$.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,T9=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,S9=$.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,A9=$.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,b9=$.th`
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
`,Nk=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),OE=(t,e)=>{const n=Nk(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},P9=(t,e)=>Nk(t,e)>.45?"#0e100f":"#fffce1",ig=$.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,C9=$.div`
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
`,k9=$.div`
  @media (min-width: 768px) {
    display: none;
  }
`,R9=$.div`
  @media (max-width: 767px) {
    display: none;
  }
`,LE=$.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,j9=$.div`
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
`,Bd=t=>`${Math.round(t*100)}%`,D9=()=>{const{players:t}=Gt(),{chemistry:e,playerStats:n}=Lp(),[r,s]=M.useState(3),i=S=>{var T;return((T=t.find(y=>y.id===S))==null?void 0:T.name)??"?"},o=M.useMemo(()=>fk(e,r),[e,r]),a=o.slice(0,5),c=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(S=>S.totalMatches>0).sort((S,T)=>T.totalMatches-S.totalMatches).map(S=>S.playerId),[h,f]=M.useState(""),m=h||d[0]||"",w=m?hk(e,m,r):[],I=ok(n),P=S=>l.jsxs(_9,{children:[l.jsxs(w9,{children:[l.jsx(Vr,{playerId:S.a,children:i(S.a)})," + ",l.jsx(Vr,{playerId:S.b,children:i(S.b)}),l.jsxs(I9,{children:[S.record.matches," матчів разом · ",S.record.wins,"В ",S.record.draws,"Н ",S.record.losses,"П"]})]}),l.jsx(E9,{$value:pr(S.record)-I+.5,title:"Відсоток перемог разом",children:Bd(pr(S.record))})]},`${S.a}-${S.b}`);return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsx(Ts,{style:{margin:0},children:"Дуети"}),l.jsx(Op,{})]}),l.jsx(_e,{children:l.jsxs(y9,{children:["Мінімум матчів разом:",g9.map(S=>l.jsxs(v9,{$active:r===S,onClick:()=>s(S),children:[S,"+"]},S))]})}),o.length===0?l.jsx(_e,{children:l.jsxs(Jt,{children:[l.jsx("p",{children:"Замало даних"}),l.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):l.jsxs(x9,{children:[l.jsxs(_e,{children:[l.jsx(ze,{children:"Найкращі зв'язки"}),a.map(P)]}),c.length>0&&l.jsxs(_e,{children:[l.jsx(ze,{children:"Не складається"}),c.map(P)]})]}),d.length>1&&l.jsx(k9,{children:l.jsxs(_e,{children:[l.jsx(ze,{children:"З ким виграє"}),l.jsx(Kt,{"aria-label":"Гравець",value:m,onChange:S=>f(S.target.value),style:{marginBottom:12},children:d.map(S=>l.jsx("option",{value:S,children:i(S)},S))}),w.length===0?l.jsxs(LE,{children:["Немає партнерів з ",r,"+ матчами разом"]}):w.map(S=>{const T=pr(S.together);return l.jsxs(j9,{children:[l.jsxs("div",{className:"who",children:[l.jsx(Vr,{playerId:S.otherId,children:l.jsx(dl,{name:i(S.otherId)})}),l.jsxs("span",{className:"meta",children:[S.together.matches," матчів · ",S.together.wins,"В ",S.together.draws,"Н ",S.together.losses,"П"]})]}),l.jsx("span",{className:"bar","aria-hidden":"true",children:l.jsx("span",{style:{width:`${Math.round(T*100)}%`,background:OE(T,I)}})}),l.jsx("span",{className:"rate",children:Bd(T)})]},S.otherId)}),l.jsxs(LE,{children:["Середнє по лізі ",Bd(I),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&l.jsx(R9,{children:l.jsxs(_e,{children:[l.jsx(ze,{children:"Карта: % перемог разом"}),l.jsx(T9,{children:l.jsxs(S9,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),d.map(S=>l.jsx(b9,{children:l.jsx("span",{children:i(S)})},S))]})}),l.jsx("tbody",{children:d.map(S=>l.jsxs("tr",{children:[l.jsx(A9,{children:l.jsx(Vr,{playerId:S,children:l.jsx(dl,{name:i(S),align:"end"})})}),d.map(T=>{var _;if(S===T)return l.jsx(ig,{},T);const y=(_=dk(e,S,T))==null?void 0:_.together;return!y||y.matches<r?l.jsx(ig,{title:`${i(S)} + ${i(T)}: ${(y==null?void 0:y.matches)??0} матчів`,children:"·"},T):l.jsx(ig,{$bg:OE(pr(y),I),$ink:P9(pr(y),I),title:`${i(S)} + ${i(T)}: ${y.wins}В ${y.draws}Н ${y.losses}П (${y.matches} матчів)`,children:Math.round(pr(y)*100)},T)})]},S))})]})}),l.jsxs(C9,{children:["гірше ",l.jsx("span",{className:"bar"})," краще · середнє по лізі ",Bd(I)," · «·» — менше ",r," ","матчів разом"]})]})})]})},At={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},$k=(t=600)=>{const e=M.useRef(null),[n,r]=M.useState(t);return M.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var c;const a=(c=o[0])==null?void 0:c.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},Mk=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},Bf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),Vk=$.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,Ok=$.div`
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
`,Gd=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,N9=$.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,og=200,Rn={top:16,right:44,bottom:26,left:40},$9=({points:t})=>{const{ref:e,width:n}=$k(),[r,s]=M.useState(null),i=[{gameDayId:"start",date:"",rating:pn},...t],o=i.map(_=>_.rating),a=Mk(Math.min(...o),Math.max(...o)),c=a[0],d=a[a.length-1],h=Math.max(n-Rn.left-Rn.right,10),f=og-Rn.top-Rn.bottom,m=_=>Rn.left+(i.length===1?h/2:_/(i.length-1)*h),w=_=>Rn.top+f-(_-c)/(d-c||1)*f,I=i.map((_,R)=>`${R===0?"M":"L"}${m(R)},${w(_.rating)}`).join(" "),P=`${I} L${m(i.length-1)},${w(c)} L${m(0)},${w(c)} Z`,S=_=>{const R=_.currentTarget.getBoundingClientRect(),A=_.clientX-R.left,j=Math.round(A/R.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,j)))},T=i[i.length-1],y=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return l.jsxs(Vk,{ref:e,children:[l.jsxs("svg",{width:n,height:og,role:"img","aria-label":`Графік рейтингу, зараз ${T.rating}`,children:[a.map(_=>l.jsxs("g",{children:[l.jsx("line",{x1:Rn.left,x2:Rn.left+h,y1:w(_),y2:w(_),stroke:At.grid,strokeWidth:1}),l.jsx("text",{x:Rn.left-8,y:w(_),dy:"0.32em",textAnchor:"end",fontSize:11,fill:At.axisText,children:_})]},_)),i.map((_,R)=>R>0&&(R-1)%y===0?l.jsx("text",{x:m(R),y:og-6,textAnchor:"middle",fontSize:11,fill:At.axisText,children:Bf(_.date)},_.gameDayId):null),l.jsx("path",{d:P,fill:At.line,opacity:.1}),l.jsx("path",{d:I,fill:"none",stroke:At.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),l.jsx("circle",{cx:m(i.length-1),cy:w(T.rating),r:5,fill:At.line,stroke:At.surface,strokeWidth:2}),l.jsx("text",{x:m(i.length-1)+10,y:w(T.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:T.rating}),r!==null&&l.jsxs("g",{pointerEvents:"none",children:[l.jsx("line",{x1:m(r),x2:m(r),y1:Rn.top,y2:Rn.top+f,stroke:At.axisText,strokeWidth:1}),l.jsx("circle",{cx:m(r),cy:w(i[r].rating),r:5,fill:At.line,stroke:At.surface,strokeWidth:2})]}),l.jsx("rect",{x:Rn.left,y:Rn.top,width:h,height:f,fill:"transparent",onPointerMove:S,onPointerDown:S,onPointerLeave:()=>s(null)})]}),r!==null&&l.jsxs(Ok,{$x:m(r),$y:w(i[r].rating),$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:r===0?"Старт":Bf(i[r].date)}),l.jsxs("div",{children:[l.jsx("strong",{children:i[r].rating}),r>0&&l.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},ag=180,ar={top:16,right:8,bottom:26,left:32},M9=2,FE=4,zE=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},V9=({days:t})=>{const{ref:e,width:n}=$k(),[r,s]=M.useState(null),i=Math.max(1,...t.map(S=>S.goals+S.assists)),o=Mk(0,i,3),a=o[o.length-1],c=Math.max(n-ar.left-ar.right,10),d=ag-ar.top-ar.bottom,h=c/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=S=>ar.left+h*S+h/2,w=S=>S/a*d,I=ar.top+d,P=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(c/60))));return l.jsxs(Vk,{ref:e,children:[l.jsxs(N9,{children:[l.jsxs("span",{children:[l.jsx(Gd,{$color:At.goals}),"Голи"]}),l.jsxs("span",{children:[l.jsx(Gd,{$color:At.assists}),"Асисти"]})]}),l.jsxs("svg",{width:n,height:ag,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(S=>l.jsxs("g",{children:[l.jsx("line",{x1:ar.left,x2:ar.left+c,y1:I-w(S),y2:I-w(S),stroke:At.grid,strokeWidth:1}),l.jsx("text",{x:ar.left-8,y:I-w(S),dy:"0.32em",textAnchor:"end",fontSize:11,fill:At.axisText,children:S})]},S)),t.map((S,T)=>{const y=m(T)-f/2,_=w(S.goals),R=w(S.assists),A=S.assists===0;return l.jsxs("g",{opacity:r===null||r===T?1:.5,children:[_>0&&(A?l.jsx("path",{d:zE(y,I-_,f,_,FE),fill:At.goals}):l.jsx("rect",{x:y,y:I-_,width:f,height:_,fill:At.goals})),R>0&&l.jsx("path",{d:zE(y,I-_-R-(_>0?M9:0),f,R,FE),fill:At.assists}),T%P===0&&l.jsx("text",{x:m(T),y:ag-6,textAnchor:"middle",fontSize:11,fill:At.axisText,children:Bf(S.date)}),l.jsx("rect",{x:ar.left+h*T,y:ar.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(T),onPointerDown:()=>s(T),onPointerLeave:()=>s(null)})]},S.gameDayId)})]}),r!==null&&l.jsxs(Ok,{$x:m(r),$y:I-w(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:Bf(t[r].date)}),l.jsxs("div",{children:[l.jsx(Gd,{$color:At.goals}),"Голи: ",l.jsx("strong",{children:t[r].goals})]}),l.jsxs("div",{children:[l.jsx(Gd,{$color:At.assists}),"Асисти: ",l.jsx("strong",{children:t[r].assists})]})]})]})},Wd=3,O9=$(_e)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,L9=$.div`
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
`,F9=$.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,z9=$.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,U9=$.div`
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
`,B9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Wr=$.div`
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
`,G9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,W9=$.span`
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
`,UE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,H9=$.div`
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
`,Hd=$.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,q9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,K9=$.div`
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
`,qd=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,Q9=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Kd=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Y9=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,J9=()=>{const{id:t=""}=op(),e=Pi(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:c}=Gt(),{byDay:d}=Rk(s),h=M.useMemo(()=>Ek(s,d,r).find(z=>z.playerId===t),[s,d,r,t]),f=n.find(z=>z.id===t),m=c().find(z=>z.playerId===t),w=i.ratings[t],I=i.history[t]??[],P=z=>{var ee;return((ee=n.find(te=>te.id===z))==null?void 0:ee.name)??"?"},S=z=>r.find(ee=>ee.id===z),T=M.useMemo(()=>{const z=Object.values(i.ratings).sort((te,Ee)=>Ee.rating-te.rating),ee=z.findIndex(te=>te.playerId===t);return ee>=0?{place:ee+1,of:z.length}:null},[i,t]),y=M.useMemo(()=>kl(s).filter(z=>z.playerId===t),[s,t]),_=y.slice(-10),R=M.useMemo(()=>{const z=new Map(I.map((ee,te)=>[ee.gameDayId,{rating:ee.rating,prev:te>0?I[te-1].rating:pn}]));return Di(s).map(ee=>{const te=b0(ee).find(X=>X.playerId===t);if(!te||te.matches===0)return null;const Ee=Array.from(new Set(y.filter(X=>X.gameDay.id===ee.id).map(X=>X.teamId))),H=z.get(ee.id);return{day:ee,s:te,teamIds:Ee,rating:H==null?void 0:H.rating,change:H?H.rating-H.prev:void 0}}).filter(ee=>ee!==null)},[s,t,y,I]),A=R.map(z=>({gameDayId:z.day.id,date:z.day.date,goals:z.s.goals,assists:z.s.assists})),j=hk(o,t,Wd),x=K5(o,t,Wd),v=J5(a,t);if(!f)return l.jsx(cn,{children:l.jsxs(_e,{children:[l.jsx(Jt,{children:l.jsx("p",{children:"Гравця не знайдено"})}),l.jsx("div",{style:{textAlign:"center"},children:l.jsx(oe,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const E=(z,ee)=>{const te=z[ee],Ee=pr(te);return l.jsxs(H9,{children:[l.jsxs("div",{children:[l.jsx(Vr,{playerId:z.otherId,children:P(z.otherId)}),l.jsxs("div",{className:"meta",children:[te.matches," матчів · ",Y9(te)]})]}),l.jsxs("span",{className:"rate",children:[Math.round(Ee*100),"%"]})]},`${ee}-${z.otherId}`)},b=j.slice(0,3),D=j.slice(Math.max(b.length,j.length-3)).reverse(),N=x.slice(0,3),k=x.slice(Math.max(N.length,x.length-3)).reverse();return l.jsxs(cn,{children:[l.jsxs(O9,{children:[l.jsx(L9,{children:Q9(f.name)}),l.jsxs("div",{children:[l.jsx(F9,{children:f.name}),l.jsxs(z9,{children:[m&&l.jsxs("span",{children:["📅 ",m.gameDaysPlayed," ігрових днів"]}),T&&l.jsxs("span",{children:["🏆 #",T.place," з ",T.of," у рейтингу"]}),m&&m.mvpCount>0&&l.jsxs("span",{children:["🏅 MVP ×",m.mvpCount]})]})]}),l.jsxs(U9,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.rating)??pn}),l.jsxs("div",{className:"label",children:["⭐ Рейтинг",w!=null&&w.provisional?" · калібрування":"",w&&w.lastChange!==0&&l.jsxs(l.Fragment,{children:[" · ",w.lastChange>0?`▲${w.lastChange}`:`▼${-w.lastChange}`]})]})]})]}),m&&m.totalMatches>0?l.jsxs(l.Fragment,{children:[l.jsxs(B9,{children:[l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.totalMatches}),l.jsx("div",{className:"label",children:"Матчів"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.totalGoals}),l.jsx("div",{className:"label",children:"Голів"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.totalAssists}),l.jsx("div",{className:"label",children:"Асистів"})]}),h&&l.jsxs(Wr,{title:`${h.winnerHits} з ${h.predictions} переможців вгадано`,children:[l.jsx("div",{className:"value",children:h.points}),l.jsx("div",{className:"label",children:"Очок за прогнози"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.goalContributions}),l.jsx("div",{className:"label",children:"Гол+пас"})]}),l.jsxs(Wr,{children:[l.jsxs("div",{className:"value",children:[m.winRate,"%"]}),l.jsx("div",{className:"label",children:"Перемог"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.pointsPerMatch.toFixed(2)}),l.jsx("div",{className:"label",children:"Очок/матч"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:m.cleanSheets}),l.jsx("div",{className:"label",children:"Сухих"})]}),l.jsxs(Wr,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.peak)??pn}),l.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),l.jsxs(_e,{children:[l.jsxs(ze,{children:["Форма (останні ",_.length,")"]}),l.jsx(G9,{children:_.map(z=>{var ee,te;return l.jsx(W9,{$r:z.result,title:`${Kd(z.gameDay.date)}: ${((ee=S(z.teamId))==null?void 0:ee.name)??"?"} ${z.goalsFor}:${z.goalsAgainst} ${((te=S(z.opponentTeamId))==null?void 0:te.name)??"?"}`,children:z.result==="W"?"В":z.result==="L"?"П":"Н"},`${z.match.id}`)})})]}),l.jsxs(UE,{children:[l.jsxs(_e,{children:[l.jsx(ze,{children:"⭐ Рейтинг"}),I.length>0?l.jsx($9,{points:I}):l.jsx(qd,{children:"Ще немає даних"})]}),l.jsxs(_e,{children:[l.jsx(ze,{children:"Голи та асисти по днях"}),l.jsx(V9,{days:A})]})]}),l.jsxs(UE,{children:[l.jsxs(_e,{children:[l.jsx(ze,{children:"Партнери"}),j.length===0?l.jsxs(qd,{children:["Потрібно хоча б ",Wd," матчі разом"]}):l.jsxs(l.Fragment,{children:[l.jsx(Hd,{children:"Найкраще разом"}),b.map(z=>E(z,"together")),D.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Hd,{children:"Не складається"}),D.map(z=>E(z,"together"))]})]})]}),l.jsxs(_e,{children:[l.jsx(ze,{children:"Суперники"}),x.length===0?l.jsxs(qd,{children:["Потрібно хоча б ",Wd," матчі один проти одного"]}):l.jsxs(l.Fragment,{children:[l.jsx(Hd,{children:"Найзручніші"}),N.map(z=>E(z,"against")),k.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Hd,{children:"Найнезручніші"}),k.map(z=>E(z,"against"))]})]})]})]}),v.length>0&&l.jsxs(_e,{children:[l.jsx(ze,{children:"Досягнення"}),l.jsx(q9,{children:v.map(z=>l.jsxs(K9,{title:z.def.description,children:[l.jsx("div",{className:"icon",children:z.def.icon}),l.jsxs("div",{className:"title",children:[z.def.title,z.def.repeatable&&z.count>1&&l.jsxs(qd,{children:[" ×",z.count]})]}),l.jsx("div",{className:"desc",children:z.def.description}),l.jsx("div",{className:"desc",children:z.count>1?`Останнє: ${Kd(z.lastDate)}`:Kd(z.firstDate)})]},z.def.id))})]}),l.jsxs(_e,{children:[l.jsx(ze,{children:"Історія"}),l.jsx(Ni,{children:l.jsxs(Rl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{children:"День"}),l.jsx(ye,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(ye,{style:{textAlign:"center"},title:"Голи",children:"Г"}),l.jsx(ye,{style:{textAlign:"center"},title:"Асисти",children:"А"}),l.jsx(ye,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),l.jsx("tbody",{children:[...R].reverse().map(z=>l.jsxs($i,{children:[l.jsxs(me,{children:[l.jsx(dn,{to:`/game-day/${z.day.id}`,style:{color:"inherit",fontWeight:600},children:z.day.name}),z.day.mvpPlayerId===t&&" 🏅",l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[l.jsx("span",{children:Kd(z.day.date)}),z.teamIds.map(ee=>{var te,Ee;return l.jsxs("span",{style:{color:(te=S(ee))==null?void 0:te.color,whiteSpace:"nowrap"},children:["● ",((Ee=S(ee))==null?void 0:Ee.name)??"?"]},ee)})]})]}),l.jsxs(me,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[z.s.wins,"/",z.s.draws,"/",z.s.losses]}),l.jsx(me,{style:{textAlign:"center"},children:z.s.goals||"—"}),l.jsx(me,{style:{textAlign:"center"},children:z.s.assists||"—"}),l.jsxs(me,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[z.rating??"—",z.change!==void 0&&z.change!==0&&l.jsx("div",{style:{fontSize:"12px",color:z.change>0?"#fffce1":"#ff8a7a"},children:z.change>0?`+${z.change}`:z.change})]})]},z.day.id))})]})})]})]}):l.jsx(_e,{children:l.jsx(Jt,{children:l.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),l.jsx("div",{children:l.jsx(oe,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},X9=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,lg=$.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,ti=$.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,Z9=$.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,oo=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,O0=$(Rl)`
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
`,tv=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),e8=()=>{const{user:t}=ir(),{players:e}=Gt(),[n,r]=M.useState(null),[s,i]=M.useState(new Set),[o,a]=M.useState(null),[c,d]=M.useState("name");M.useEffect(()=>{const y=Mr(Js(Te,"users"),R=>r(R.docs.map(A=>({uid:A.id,...A.data()}))),R=>{console.error("Error loading users:",R),r([])}),_=Mr(Js(Te,"admins"),R=>i(new Set(R.docs.map(A=>A.id))));return()=>{y(),_()}},[]);const h=async(y,_)=>{a(y);try{await _()}catch(R){console.error(R),alert("Не вдалося зберегти зміни")}finally{a(null)}},f=(y,_)=>h(y.uid,()=>Kn(We(Te,"users",y.uid),{playerId:_||aL()})),m=y=>{if(window.confirm(`Зробити ${y.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return h(y.uid,()=>hr(We(Te,"admins",y.uid),{email:y.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},w=y=>{if(window.confirm(`Забрати права адміністратора в ${y.displayName}?`))return h(y.uid,()=>Ea(We(Te,"admins",y.uid)))},I=(y,_)=>{const R=`Видалити користувача ${y.displayName}${y.email?` (${y.email})`:""}?`+(_?`
Він також втратить права адміністратора.`:"")+(y.playerId?`
Прив'язку до гравця буде знято; сам гравець і його статистика залишаться.`:"")+`

Якщо він знову увійде, акаунт з'явиться в списку заново (без прив'язки та прав).`;if(window.confirm(R))return h(y.uid,()=>{const A=Rf(Te);return _&&A.delete(We(Te,"admins",y.uid)),A.delete(We(Te,"users",y.uid)),A.commit()})};if(n===null)return l.jsx(ti,{children:"Завантаження..."});const P=Dk(n,c,y=>y.displayName),S=new Map(n.filter(y=>y.playerId).map(y=>[y.playerId,y])),T=y=>{var _;return(_=e.find(R=>R.id===y))==null?void 0:_.name};return l.jsxs(_e,{children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",flexWrap:"wrap"},children:[l.jsxs(ze,{style:{margin:0},children:["Користувачі (",n.length,")"]}),l.jsx(Kt,{"aria-label":"Сортування користувачів",value:c,onChange:y=>d(y.target.value),style:{width:"auto"},children:Object.keys(Uf).map(y=>l.jsx("option",{value:y,children:Uf[y]},y))})]}),l.jsx(ti,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати (і себе видалити) не можна."}),n.length===0?l.jsx(Jt,{children:l.jsx("p",{children:"Ще ніхто не зареєструвався"})}):l.jsx(Ni,{children:l.jsxs(O0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{children:"Користувач"}),l.jsx(ye,{children:"Гравець"}),l.jsx(ye,{children:"Роль"}),l.jsx(ye,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:P.map(y=>{const _=s.has(y.uid),R=y.uid===(t==null?void 0:t.uid);return l.jsxs($i,{children:[l.jsxs(me,{children:[l.jsx("strong",{children:y.displayName}),R&&l.jsx(oo,{as:"span",children:" (ви)"}),l.jsx(oo,{children:y.email??"—"}),y.createdAt&&l.jsxs(oo,{children:["з ",new Date(y.createdAt).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"})]})]}),l.jsxs(me,{children:[l.jsxs(Kt,{"aria-label":`Гравець для ${y.displayName}`,value:y.playerId??"",disabled:o===y.uid,onChange:A=>f(y,A.target.value),style:{minWidth:"180px"},children:[l.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((A,j)=>A.name.localeCompare(j.name,"uk")).map(A=>{const j=S.get(A.id);return l.jsxs("option",{value:A.id,children:[A.name,j&&j.uid!==y.uid?` (вже: ${j.displayName})`:""]},A.id)})]}),y.playerId&&!T(y.playerId)&&l.jsx(oo,{children:"Гравця видалено"})]}),l.jsx(me,{children:l.jsx(Z9,{$admin:_,children:_?"⚙️ Адмін":"Гравець"})}),l.jsx(me,{style:{textAlign:"right"},children:l.jsxs(gn,{style:{justifyContent:"flex-end",flexWrap:"nowrap"},children:[_?l.jsx(oe,{$variant:"ghost",$size:"sm",disabled:R||o===y.uid,title:R?"Свої права забрати не можна":void 0,onClick:()=>w(y),children:"Забрати адміна"}):l.jsx(oe,{$variant:"secondary",$size:"sm",disabled:o===y.uid,onClick:()=>m(y),children:"Зробити адміном"}),l.jsx(oe,{$variant:"danger",$size:"sm","aria-label":`Видалити ${y.displayName}`,disabled:R||o===y.uid,title:R?"Себе видалити не можна":"Видалити користувача",onClick:()=>I(y,_),children:"✕"})]})})]},y.uid)})})]})})]})},t8=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=Gt(),[i,o]=M.useState(null),[a,c]=M.useState(""),[d,h]=M.useState(""),[f,m]=M.useState(""),w=e.map(j=>j.date).sort(),I=()=>{o(null),c(""),h(""),m("")},P=j=>{o(j.id),c(j.name),h(j.startDate),m(j.endDate)},S=j=>{c(String(j)),h(`${j}-01-01`),m(`${j}-12-31`)},T=()=>{w.length!==0&&(c(`${w[0].slice(0,4)}/${w[w.length-1].slice(2,4)}`),h(w[0]),m(w[w.length-1]))},y=t.filter(j=>j.id!==i&&d&&f&&j.startDate<=f&&d<=j.endDate),_=a.trim()&&d&&f&&d<=f,R=async()=>{if(!_)return;const j={name:a.trim(),startDate:d,endDate:f};i?await r(i,j):await n(j),I()},A=new Date().getFullYear();return l.jsxs(l.Fragment,{children:[l.jsxs(_e,{children:[l.jsx(ze,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),l.jsx(ti,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),l.jsxs(gn,{style:{marginBottom:"16px"},children:[l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>S(A),children:[A," рік"]}),l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>S(A+1),children:[A+1," рік"]}),w.length>0&&l.jsx(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:T,children:"Від першого до останнього дня"})]}),l.jsxs(Dt,{children:[l.jsx(bt,{children:"Назва"}),l.jsx(os,{value:a,onChange:j=>c(j.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),l.jsxs(wu,{children:[l.jsxs(Dt,{style:{flex:1},children:[l.jsx(bt,{children:"Початок"}),l.jsx(os,{type:"date",value:d,onChange:j=>h(j.target.value)})]}),l.jsxs(Dt,{style:{flex:1},children:[l.jsx(bt,{children:"Кінець"}),l.jsx(os,{type:"date",value:f,onChange:j=>m(j.target.value)})]})]}),d&&f&&d>f&&l.jsx(ti,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),y.length>0&&l.jsxs(ti,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",y.map(j=>j.name).join(", ")]}),_&&l.jsxs(ti,{children:["Ігрових днів у цьому діапазоні: ",ev(e,{startDate:d,endDate:f}).length]}),l.jsxs(gn,{children:[l.jsx(oe,{onClick:R,disabled:!_,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&l.jsx(oe,{$variant:"ghost",onClick:I,children:"Скасувати"})]})]}),l.jsxs(_e,{children:[l.jsxs(ze,{children:["Сезони (",t.length,")"]}),t.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Сезонів ще немає"}),l.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):l.jsx(Ni,{children:l.jsxs(O0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{children:"Назва"}),l.jsx(ye,{children:"Дати"}),l.jsx(ye,{style:{textAlign:"center"},children:"Днів"}),l.jsx(ye,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map(j=>l.jsxs($i,{children:[l.jsx(me,{children:l.jsx("strong",{children:j.name})}),l.jsxs(me,{children:[tv(j.startDate)," — ",tv(j.endDate)]}),l.jsx(me,{style:{textAlign:"center"},children:ev(e,j).length}),l.jsx(me,{style:{textAlign:"right"},children:l.jsxs(gn,{style:{justifyContent:"flex-end"},children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>P(j),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${j.name}»? Ігрові дні залишаться.`)&&s(j.id),children:"✕"})]})})]},j.id))})]})})]})]})},n8=()=>{const{gameDays:t,teams:e}=Gt(),n=Pi(),r=CF(t),s=t.filter(c=>c.matches.length>0),i=s.reduce((c,d)=>c+d.matches.length,0),o=r.reduce((c,d)=>c+d.report.incompleteMatches,0),a=c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(_e,{children:[l.jsx(ze,{children:"Неповні склади"}),l.jsxs(ti,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?l.jsx(Jt,{children:l.jsx("p",{children:"🎉 Усі склади повні"})}):l.jsx(Ni,{children:l.jsxs(O0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{children:"День"}),l.jsx(ye,{style:{textAlign:"center"},children:"Матчів без складу"}),l.jsx(ye,{children:"Чого бракує"}),l.jsx(ye,{style:{textAlign:"right"}})]})}),l.jsx("tbody",{children:r.map(({day:c,report:d})=>l.jsxs($i,{children:[l.jsxs(me,{children:[l.jsx("strong",{children:c.name}),l.jsx(oo,{children:tv(c.date)})]}),l.jsxs(me,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),l.jsxs(me,{children:[d.missingTeamIds.length>0&&l.jsxs(oo,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&l.jsxs(oo,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),l.jsx(me,{style:{textAlign:"right"},children:l.jsx(oe,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${c.id}/edit`),children:"✏️ Доповнити"})})]},c.id))})]})}),s.length>0&&l.jsxs(ti,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},r8=()=>{const{isAdmin:t,isLoading:e}=ir(),n=Pi(),[r,s]=M.useState("users");return M.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?l.jsxs(cn,{children:[l.jsx(Mi,{children:l.jsx(Ts,{style:{margin:0},children:"Адміністрування"})}),l.jsxs(X9,{children:[l.jsx(lg,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),l.jsx(lg,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),l.jsx(lg,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?l.jsx(e8,{}):r==="seasons"?l.jsx(t8,{}):l.jsx(n8,{})]}):null},s8=3,Fp=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Qd=Fp("гол","голи","голів"),Yd=Fp("матч","матчі","матчів"),i8=Fp("день","дні","днів"),o8=Fp("асист","асисти","асистів"),a8=t=>String(t),lr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,s8),cg=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},l8=(t,e,n)=>{const r=Di(t),s=kl(r),i=[],o=[],a=[],c=[],d=[],h=[];r.forEach(I=>{const P={gameDayId:I.id,date:I.date},S=new Map,T=new Map;let y=0;I.matches.forEach(_=>{const R=`${e(_.team1Id)} ${_.score1}:${_.score2} ${e(_.team2Id)}`;i.push({...P,value:Math.abs(_.score1-_.score2),playerIds:[],detail:R}),o.push({...P,value:_.score1+_.score2,playerIds:[],detail:R}),y+=_.score1+_.score2;const A=new Map;_.goals.forEach(j=>{A.set(j.playerId,(A.get(j.playerId)??0)+1),S.set(j.playerId,(S.get(j.playerId)??0)+1),j.assistPlayerId&&T.set(j.assistPlayerId,(T.get(j.assistPlayerId)??0)+1)}),A.forEach((j,x)=>c.push({...P,value:j,playerIds:[x],detail:R}))}),a.push({...P,value:y,playerIds:[],detail:Yd(I.matches.length)}),S.forEach((_,R)=>d.push({...P,value:_,playerIds:[R]})),T.forEach((_,R)=>h.push({...P,value:_,playerIds:[R]}))});const f=new Map,m=new Map;r.filter(I=>I.matches.length>0).forEach(I=>{const P=new Set(s.filter(S=>S.gameDay.id===I.id).map(S=>S.playerId));new Set([...f.keys(),...P]).forEach(S=>{var y;const T=P.has(S)?(f.get(S)??0)+1:0;f.set(S,T),T>(((y=m.get(S))==null?void 0:y.value)??0)&&m.set(S,{value:T,playerIds:[S],gameDayId:I.id,date:I.date})})});const w=Object.values(n.ratings).map(I=>{var S;const P=(S=n.history[I.playerId])==null?void 0:S.find(T=>T.rating===I.peak);return{value:I.peak,playerIds:[I.playerId],gameDayId:P==null?void 0:P.gameDayId,date:P==null?void 0:P.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:I=>`різниця ${I}`,entries:lr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Qd,entries:lr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Qd,entries:lr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Qd,entries:lr(c)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Qd,entries:lr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:o8,entries:lr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:Yd,entries:lr(cg(s,I=>I.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:Yd,entries:lr(cg(s,I=>I.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:Yd,entries:lr(cg(s,I=>I.match.goals.some(P=>P.playerId===I.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:i8,entries:lr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:a8,entries:lr(w)}].filter(I=>I.entries.length>0)},c8=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,u8=$(_e)`
  margin: 0;
`,d8=$.div`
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
`,h8=$.div`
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
`,BE=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",f8=["🥇","🥈","🥉"],p8=()=>{const{players:t,teams:e}=Gt(),{season:n,gameDays:r,elo:s}=Lp(),i=M.useMemo(()=>l8(r,c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var c;return((c=t.find(d=>d.id===a))==null?void 0:c.name)??"?"};return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsxs(Ts,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),l.jsx(Op,{})]}),i.length===0?l.jsx(_e,{children:l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає рекордів"}),l.jsx("p",{children:"Зіграйте кілька матчів"})]})}):l.jsx(c8,{children:i.map(a=>l.jsxs(u8,{children:[l.jsxs(d8,{children:[l.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((c,d)=>l.jsxs(h8,{$first:d===0,children:[l.jsx("span",{className:"place",children:f8[d]}),l.jsxs("div",{className:"who",children:[c.playerIds.length>0?c.playerIds.map(h=>l.jsx(Vr,{playerId:h,children:o(h)},h)):c.detail,l.jsxs("div",{className:"meta",children:[c.playerIds.length>0&&c.detail&&`${c.detail} · `,c.gameDayId?l.jsx(dn,{to:`/game-day/${c.gameDayId}`,children:BE(c.date)}):BE(c.date)]})]}),l.jsx("span",{className:"value",children:a.unit(c.value)})]},d))]},a.id))})]})};let Jd=null;const L0=()=>{if(Jd)return Jd;const t=window.AudioContext??window.webkitAudioContext;return t?(Jd=new t,Jd):null},ug=()=>{const t=L0();t&&t.state==="suspended"&&t.resume().catch(()=>{})},Oc=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),c=t.createGain();a.frequency.value=28,c.gain.value=70,a.connect(c).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},Lk=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},m8=()=>{Lk([200,120,200]);const t=L0();if(!t)return;const e=t.currentTime+.05;Oc(t,e,.15,880),Oc(t,e+.28,.15,880)},g8=()=>{Lk([500,150,500,150,1200]);const t=L0();if(!t)return;const e=t.currentTime+.05;Oc(t,e,.35,2100,{trill:!0}),Oc(t,e+.5,.35,2100,{trill:!0}),Oc(t,e+1,1.2,2100,{trill:!0})},y8=[5,6,7,8,10,12,15],GE="futsal-league:live-duration",WE="futsal-league:live-rotation",HE="futsal-league:live-signals",v8=(t,e=250)=>{const[n,r]=M.useState(()=>Date.now());return M.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},x8=t=>{M.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},Fk=Wn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,_8=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${Fk} 1.2s ease-in-out infinite;
`,qE=$.div`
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
`,w8=$(_e)`
  text-align: center;
  padding: 24px 16px;
`,I8=$.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,KE=$.div`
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
`,E8=$.div`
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
`,T8=$.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&In`
      animation: ${Fk} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,S8=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Xd=$.button`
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
`,dg=$.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,A8=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,b8=$.div`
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
`,P8=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,C8=$.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,QE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Zd=$.button`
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
`,YE=$.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,k8=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,R8=$.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,j8=()=>{const{id:t=""}=op(),{getGameDay:e,teams:n,players:r,live:s}=Gt(),{isAdmin:i}=ir(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,c=v8(!!a&&a.runningSince!==null);x8(!!a&&i);const[d,h]=M.useState(()=>{try{return localStorage.getItem(HE)!=="off"}catch{return!0}}),f=F=>{h(F),F&&ug();try{localStorage.setItem(HE,F?"on":"off")}catch{}};M.useEffect(()=>{if(i)return document.addEventListener("pointerdown",ug),()=>document.removeEventListener("pointerdown",ug)},[i]);const m=a?a.durationMin*6e4-Dh(a,c):null,w=M.useRef(null);M.useEffect(()=>{if(!a||m===null){w.current=null;return}const F=w.current;w.current={startedAt:a.startedAt,ms:m},!(!F||F.startedAt!==a.startedAt||!i||!d)&&F5(F.ms,m,a.durationMin).forEach(he=>he==="one-minute"?m8():g8())},[a,m,i,d]);const[I,P]=M.useState(null),[S,T]=M.useState(()=>{try{return localStorage.getItem(WE)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),y=F=>{T(F);try{localStorage.setItem(WE,F)}catch{}},[_,R]=M.useState(()=>{try{return Number(localStorage.getItem(GE))||7}catch{return 7}}),A=F=>n.find(he=>he.id===F),j=F=>{var he;return((he=A(F))==null?void 0:he.name)??"?"},x=F=>{var he;return((he=A(F))==null?void 0:he.color)??"#8a8a7c"},v=F=>{var he;return((he=r.find(De=>De.id===F))==null?void 0:he.name)??"?"},E=M.useMemo(()=>{if(!o)return[];const F=n.filter(he=>o.playerTeamAssignments.some(De=>De.teamId===he.id)||o.matches.some(De=>De.team1Id===he.id||De.team2Id===he.id)).map(he=>he.id);return F.length>=2?F:n.map(he=>he.id)},[o,n]),b=o?$5(o,E,S,j):null,[D,N]=M.useState(""),[k,z]=M.useState(""),ee=(o==null?void 0:o.matches.length)??0;if(M.useEffect(()=>{b&&(N(b.team1Id),z(b.team2Id))},[ee,S,b==null?void 0:b.team1Id,b==null?void 0:b.team2Id]),!o)return l.jsx(cn,{children:l.jsx(_e,{children:l.jsx(Jt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})})})});const te=F=>{F.catch(()=>{})},Ee=()=>{if(!a){try{localStorage.setItem(GE,String(_))}catch{}te(s.start(o.id,O5(D,k,_,Date.now())))}},H=(F,he,De)=>{if(P(null),!a)return;const Ye={id:Fs(),playerId:he,teamId:F,minute:V5(a,Date.now()),...De?{assistPlayerId:De}:{}};te(s.addGoal(o.id,Ye,F===a.team1Id?1:2))},X=()=>{const F=a==null?void 0:a.goals[a.goals.length-1];!a||!F||te(s.removeGoal(o.id,F,F.teamId===a.team1Id?1:2))},de=(F,he)=>o.playerTeamAssignments.filter(De=>E0(o,De.playerId,F.startedAt)===he).map(De=>r.find(Ye=>Ye.id===De.playerId)).filter(De=>!!De).sort((De,Ye)=>De.name.localeCompare(Ye.name,"uk")),pe=Cl(o.matches).slice(-5).reverse();if(!a)return l.jsxs(cn,{children:[l.jsxs(qE,{children:[l.jsxs("h1",{children:["🔴 Live · ",o.name]}),l.jsx(dn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?l.jsxs(_e,{children:[l.jsxs(ze,{children:["Наступний матч #",o.matches.length+1]}),l.jsx(dg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(eE).map(F=>l.jsx(YE,{role:"radio","aria-checked":S===F,$active:S===F,onClick:()=>y(F),children:eE[F]},F))}),b&&l.jsxs(k8,{children:["💡 ",b.reason]}),l.jsxs(wu,{style:{marginBottom:16},children:[l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsx(bt,{children:"Команда 1"}),l.jsx(Kt,{value:D,onChange:F=>N(F.target.value),"aria-label":"Команда 1",children:n.map(F=>l.jsx("option",{value:F.id,children:F.name},F.id))})]}),l.jsxs(Dt,{style:{flex:1,margin:0},children:[l.jsx(bt,{children:"Команда 2"}),l.jsx(Kt,{value:k,onChange:F=>z(F.target.value),"aria-label":"Команда 2",children:n.filter(F=>F.id!==D).map(F=>l.jsx("option",{value:F.id,children:F.name},F.id))})]})]}),l.jsx(bt,{children:"Тривалість, хв"}),l.jsx(dg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:y8.map(F=>l.jsx(YE,{$active:_===F,onClick:()=>R(F),children:F},F))}),l.jsx(Xd,{style:{width:"100%"},onClick:Ee,disabled:!D||!k||D===k,children:"Почати матч"})]}):l.jsx(_e,{children:l.jsxs(Jt,{children:[l.jsx("p",{children:"Зараз матч не йде"}),l.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),pe.length>0&&l.jsxs(_e,{children:[l.jsx(ze,{children:"Останні матчі"}),pe.map(F=>l.jsxs(R8,{children:[l.jsxs("span",{children:[j(F.team1Id)," — ",j(F.team2Id)]}),l.jsxs("strong",{children:[F.score1,":",F.score2]})]},F.id))]})]});const xe=Dh(a,c),Oe=a.durationMin*6e4-xe,Le=Oe<0,K=a.runningSince===null;return l.jsxs(cn,{children:[l.jsxs(qE,{children:[l.jsxs("h1",{children:[l.jsx(_8,{}),"Матч #",o.matches.length+1]}),l.jsx(dn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),l.jsxs(w8,{children:[l.jsxs(I8,{children:[l.jsx(KE,{$color:x(a.team1Id),children:j(a.team1Id)}),l.jsxs(E8,{"aria-live":"polite",children:[a.score1,l.jsx("span",{children:":"}),a.score2]}),l.jsx(KE,{$color:x(a.team2Id),children:j(a.team2Id)})]}),l.jsxs(T8,{$over:Le,$paused:K,"aria-label":"Час матчу",children:[Jm(xe),l.jsxs("small",{children:[K?"⏸ пауза · ":"",Le?`час вийшов · +${Jm(Oe)}`:`залишилось ${Jm(Oe)}`]})]}),i&&l.jsxs(l.Fragment,{children:[l.jsxs(S8,{children:[l.jsxs(Xd,{$color:x(a.team1Id),onClick:()=>P({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",j(a.team1Id)]}),l.jsxs(Xd,{$color:x(a.team2Id),onClick:()=>P({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",j(a.team2Id)]})]}),l.jsxs(dg,{children:[K?l.jsx(oe,{$variant:"secondary",onClick:()=>te(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):l.jsx(oe,{$variant:"secondary",onClick:()=>te(s.pause(o.id,Dh(a,Date.now()))),children:"⏸ Пауза"}),l.jsx(oe,{$variant:"ghost",disabled:a.goals.length===0,onClick:X,children:"↶ Скасувати гол"}),l.jsx(oe,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&l.jsxs(_e,{children:[l.jsx(ze,{children:"Голи"}),l.jsx(A8,{children:[...a.goals].reverse().map(F=>l.jsxs(b8,{$color:x(F.teamId),children:[l.jsxs("span",{className:"minute",children:[F.minute,"'"]}),l.jsxs("span",{children:["⚽ ",F.playerId?v(F.playerId):"Невідомий автор",F.assistPlayerId&&l.jsxs("span",{className:"assist",children:[" · 🅰️ ",v(F.assistPlayerId)]})]})]},F.id))})]}),i&&l.jsx(_e,{children:l.jsxs(D8,{children:[l.jsx(Xd,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&te(s.finish(o.id,a)),children:"🏁 Завершити матч"}),l.jsx(oe,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&te(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),I&&l.jsx(P8,{onClick:()=>P(null),children:l.jsxs(C8,{onClick:F=>F.stopPropagation(),role:"dialog","aria-label":"Гол",children:[I.step==="scorer"?l.jsxs(l.Fragment,{children:[l.jsxs(ze,{style:{marginBottom:0},children:["Хто забив за «",j(I.teamId),"»?"]}),l.jsxs(QE,{children:[de(a,I.teamId).map(F=>l.jsx(Zd,{onClick:()=>P({teamId:I.teamId,step:"assist",scorerId:F.id}),children:F.name},F.id)),l.jsx(Zd,{$muted:!0,onClick:()=>H(I.teamId,""),children:"Невідомо"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(ze,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",v(I.scorerId),"?"]}),l.jsxs(QE,{children:[de(a,I.teamId).filter(F=>F.id!==I.scorerId).map(F=>l.jsx(Zd,{onClick:()=>H(I.teamId,I.scorerId,F.id),children:F.name},F.id)),l.jsx(Zd,{$muted:!0,onClick:()=>H(I.teamId,I.scorerId),children:"Без асиста"})]})]}),l.jsx(oe,{$variant:"ghost",onClick:()=>P(null),style:{width:"100%"},children:"Скасувати"})]})})]})},D8=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,N8=$.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({theme:t})=>t.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`,$8=$(Rl)`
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
`,M8=()=>{const{players:t,teams:e}=Gt(),{gameDays:n,season:r}=Lp(),{byDay:s,loading:i}=Rk(n),o=M.useMemo(()=>Ek(n,s,e),[n,s,e]),a=c=>{var d;return((d=t.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(cn,{children:[l.jsxs(Mi,{children:[l.jsxs(Ts,{children:["Прогнози",r?` · ${r.name}`:""]}),l.jsx(Op,{})]}),l.jsxs(N8,{children:["Перед ігровим днем гравці ліги вгадують, яка команда виграє день (",R0," очки) і хто стане бомбардиром дня (",j0," очки). Прогноз можна змінювати до кінця ",Yr,"-го матчу. Очки нараховуються, коли день завершився."]}),l.jsx(_e,{children:i?l.jsx("p",{style:{color:"#8a8a7c"},children:"Завантаження…"}):o.length===0?l.jsxs(Jt,{children:[l.jsx("p",{children:"Ще немає результатів"}),l.jsx("span",{children:"Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення."})]}):l.jsx(Ni,{children:l.jsxs($8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(ye,{children:"#"}),l.jsx(ye,{children:"Гравець"}),l.jsx(ye,{title:"Очки",children:"О"}),l.jsx(ye,{title:"Скільки разів вгадав переможця дня",children:"Перем."}),l.jsx(ye,{title:"Скільки разів вгадав бомбардира",children:"Бомб."}),l.jsx(ye,{title:"Прогнозів зроблено",children:"Прогн."}),l.jsx(ye,{title:"Найдовша серія вгаданих переможців",children:"Серія"})]})}),l.jsx("tbody",{children:o.map((c,d)=>l.jsxs($i,{children:[l.jsx(me,{children:d+1}),l.jsx(me,{children:l.jsx(Vr,{playerId:c.playerId,children:l.jsx(dl,{name:a(c.playerId)})})}),l.jsx(me,{className:"points",children:c.points}),l.jsx(me,{children:c.winnerHits}),l.jsx(me,{children:c.scorerHits}),l.jsx(me,{children:c.predictions}),l.jsx(me,{children:c.bestStreak})]},c.playerId))})]})})})]})},V8=Wn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,O8=$.div`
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
    animation: ${V8} 1.6s ease-in-out infinite;
  }
`,L8=$.footer`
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

  @media (max-width: 767px) {
    display: none;
  }
`,F8=$.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${k0}px + env(safe-area-inset-bottom, 0px));
  }
`,z8=()=>{const{pathname:t}=Mo(),e=fD();return M.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},U8=()=>{const{isLoading:t}=Gt();return t?l.jsxs(O8,{children:[l.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):l.jsxs(OD,{basename:"/futsal-league",children:[l.jsx(z8,{}),l.jsx(X3,{}),l.jsx(F8,{children:l.jsxs(RD,{children:[l.jsx(hn,{path:"/",element:l.jsx(AF,{})}),l.jsx(hn,{path:"/game-day/new",element:l.jsx(PE,{})}),l.jsx(hn,{path:"/game-day/:id",element:l.jsx(Dz,{})}),l.jsx(hn,{path:"/game-day/:id/edit",element:l.jsx(PE,{})}),l.jsx(hn,{path:"/game-day/:id/live",element:l.jsx(j8,{})}),l.jsx(hn,{path:"/players",element:l.jsx(zz,{})}),l.jsx(hn,{path:"/players/:id",element:l.jsx(J9,{})}),l.jsx(hn,{path:"/teams",element:l.jsx(Xz,{})}),l.jsx(hn,{path:"/stats",element:l.jsx(m9,{})}),l.jsx(hn,{path:"/duos",element:l.jsx(D9,{})}),l.jsx(hn,{path:"/chemistry",element:l.jsx(CD,{to:"/duos",replace:!0})}),l.jsx(hn,{path:"/admin",element:l.jsx(r8,{})}),l.jsx(hn,{path:"/records",element:l.jsx(p8,{})}),l.jsx(hn,{path:"/predictions",element:l.jsx(M8,{})})]})}),l.jsx(L8,{children:l.jsx("div",{children:l.jsx("span",{children:"Futsal League"})})}),l.jsx(v3,{})]})};function B8(){return l.jsxs(LN,{theme:a3,children:[l.jsx(o3,{}),l.jsx(t3,{children:l.jsx(s3,{children:l.jsx(U8,{})})})]})}hg.createRoot(document.getElementById("root")).render(l.jsx(mn.StrictMode,{children:l.jsx(B8,{})}));
