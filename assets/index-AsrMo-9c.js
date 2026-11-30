function Ak(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function bk(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var cT={exports:{}},Uf={},uT={exports:{}},Ae={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var wu=Symbol.for("react.element"),Pk=Symbol.for("react.portal"),Ck=Symbol.for("react.fragment"),Rk=Symbol.for("react.strict_mode"),kk=Symbol.for("react.profiler"),jk=Symbol.for("react.provider"),Dk=Symbol.for("react.context"),Nk=Symbol.for("react.forward_ref"),$k=Symbol.for("react.suspense"),Mk=Symbol.for("react.memo"),Vk=Symbol.for("react.lazy"),P_=Symbol.iterator;function Ok(t){return t===null||typeof t!="object"?null:(t=P_&&t[P_]||t["@@iterator"],typeof t=="function"?t:null)}var dT={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},hT=Object.assign,fT={};function ll(t,e,n){this.props=t,this.context=e,this.refs=fT,this.updater=n||dT}ll.prototype.isReactComponent={};ll.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ll.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function pT(){}pT.prototype=ll.prototype;function rx(t,e,n){this.props=t,this.context=e,this.refs=fT,this.updater=n||dT}var sx=rx.prototype=new pT;sx.constructor=rx;hT(sx,ll.prototype);sx.isPureReactComponent=!0;var C_=Array.isArray,mT=Object.prototype.hasOwnProperty,ix={current:null},gT={key:!0,ref:!0,__self:!0,__source:!0};function yT(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)mT.call(e,r)&&!gT.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];s.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:wu,type:t,key:i,ref:o,props:s,_owner:ix.current}}function Lk(t,e){return{$$typeof:wu,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ox(t){return typeof t=="object"&&t!==null&&t.$$typeof===wu}function Fk(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var R_=/\/+/g;function rm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Fk(""+t.key):e.toString(36)}function Jd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case wu:case Pk:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+rm(o,0):r,C_(s)?(n="",t!=null&&(n=t.replace(R_,"$&/")+"/"),Jd(s,e,n,"",function(d){return d})):s!=null&&(ox(s)&&(s=Lk(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(R_,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",C_(t))for(var a=0;a<t.length;a++){i=t[a];var c=r+rm(i,a);o+=Jd(i,e,n,c,s)}else if(c=Ok(t),typeof c=="function")for(t=c.call(t),a=0;!(i=t.next()).done;)i=i.value,c=r+rm(i,a++),o+=Jd(i,e,n,c,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function od(t,e,n){if(t==null)return t;var r=[],s=0;return Jd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function zk(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var hn={current:null},Xd={transition:null},Uk={ReactCurrentDispatcher:hn,ReactCurrentBatchConfig:Xd,ReactCurrentOwner:ix};function xT(){throw Error("act(...) is not supported in production builds of React.")}Ae.Children={map:od,forEach:function(t,e,n){od(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return od(t,function(){e++}),e},toArray:function(t){return od(t,function(e){return e})||[]},only:function(t){if(!ox(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ae.Component=ll;Ae.Fragment=Ck;Ae.Profiler=kk;Ae.PureComponent=rx;Ae.StrictMode=Rk;Ae.Suspense=$k;Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Uk;Ae.act=xT;Ae.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=hT({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=ix.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)mT.call(e,c)&&!gT.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:wu,type:t.type,key:s,ref:i,props:r,_owner:o}};Ae.createContext=function(t){return t={$$typeof:Dk,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:jk,_context:t},t.Consumer=t};Ae.createElement=yT;Ae.createFactory=function(t){var e=yT.bind(null,t);return e.type=t,e};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(t){return{$$typeof:Nk,render:t}};Ae.isValidElement=ox;Ae.lazy=function(t){return{$$typeof:Vk,_payload:{_status:-1,_result:t},_init:zk}};Ae.memo=function(t,e){return{$$typeof:Mk,type:t,compare:e===void 0?null:e}};Ae.startTransition=function(t){var e=Xd.transition;Xd.transition={};try{t()}finally{Xd.transition=e}};Ae.unstable_act=xT;Ae.useCallback=function(t,e){return hn.current.useCallback(t,e)};Ae.useContext=function(t){return hn.current.useContext(t)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(t){return hn.current.useDeferredValue(t)};Ae.useEffect=function(t,e){return hn.current.useEffect(t,e)};Ae.useId=function(){return hn.current.useId()};Ae.useImperativeHandle=function(t,e,n){return hn.current.useImperativeHandle(t,e,n)};Ae.useInsertionEffect=function(t,e){return hn.current.useInsertionEffect(t,e)};Ae.useLayoutEffect=function(t,e){return hn.current.useLayoutEffect(t,e)};Ae.useMemo=function(t,e){return hn.current.useMemo(t,e)};Ae.useReducer=function(t,e,n){return hn.current.useReducer(t,e,n)};Ae.useRef=function(t){return hn.current.useRef(t)};Ae.useState=function(t){return hn.current.useState(t)};Ae.useSyncExternalStore=function(t,e,n){return hn.current.useSyncExternalStore(t,e,n)};Ae.useTransition=function(){return hn.current.useTransition()};Ae.version="18.3.1";uT.exports=Ae;var M=uT.exports;const un=bk(M),Bk=Ak({__proto__:null,default:un},[M]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gk=M,Wk=Symbol.for("react.element"),Hk=Symbol.for("react.fragment"),qk=Object.prototype.hasOwnProperty,Kk=Gk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Qk={key:!0,ref:!0,__self:!0,__source:!0};function vT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)qk.call(e,r)&&!Qk.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:Wk,type:t,key:i,ref:o,props:s,_owner:Kk.current}}Uf.Fragment=Hk;Uf.jsx=vT;Uf.jsxs=vT;cT.exports=Uf;var l=cT.exports,pg={},_T={exports:{}},Fn={},wT={exports:{}},IT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(H,X){var le=H.length;H.push(X);e:for(;0<le;){var _e=le-1>>>1,ue=H[_e];if(0<s(ue,X))H[_e]=X,H[le]=ue,le=_e;else break e}}function n(H){return H.length===0?null:H[0]}function r(H){if(H.length===0)return null;var X=H[0],le=H.pop();if(le!==X){H[0]=le;e:for(var _e=0,ue=H.length,Ke=ue>>>1;_e<Ke;){var Pe=2*(_e+1)-1,He=H[Pe],V=Pe+1,fe=H[V];if(0>s(He,le))V<ue&&0>s(fe,He)?(H[_e]=fe,H[V]=le,_e=V):(H[_e]=He,H[Pe]=le,_e=Pe);else if(V<ue&&0>s(fe,le))H[_e]=fe,H[V]=le,_e=V;else break e}}return X}function s(H,X){var le=H.sortIndex-X.sortIndex;return le!==0?le:H.id-X.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],d=[],h=1,f=null,m=3,_=!1,y=!1,A=!1,T=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function w(H){for(var X=n(d);X!==null;){if(X.callback===null)r(d);else if(X.startTime<=H)r(d),X.sortIndex=X.expirationTime,e(c,X);else break;X=n(d)}}function R(H){if(A=!1,w(H),!y)if(n(c)!==null)y=!0,ae(N);else{var X=n(d);X!==null&&Ve(R,X.startTime-H)}}function N(H,X){y=!1,A&&(A=!1,I(x),x=-1),_=!0;var le=m;try{for(w(X),f=n(c);f!==null&&(!(f.expirationTime>X)||H&&!k());){var _e=f.callback;if(typeof _e=="function"){f.callback=null,m=f.priorityLevel;var ue=_e(f.expirationTime<=X);X=t.unstable_now(),typeof ue=="function"?f.callback=ue:f===n(c)&&r(c),w(X)}else r(c);f=n(c)}if(f!==null)var Ke=!0;else{var Pe=n(d);Pe!==null&&Ve(R,Pe.startTime-X),Ke=!1}return Ke}finally{f=null,m=le,_=!1}}var D=!1,E=null,x=-1,S=5,P=-1;function k(){return!(t.unstable_now()-P<S)}function $(){if(E!==null){var H=t.unstable_now();P=H;var X=!0;try{X=E(!0,H)}finally{X?C():(D=!1,E=null)}}else D=!1}var C;if(typeof v=="function")C=function(){v($)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,se=G.port2;G.port1.onmessage=$,C=function(){se.postMessage(null)}}else C=function(){T($,0)};function ae(H){E=H,D||(D=!0,C())}function Ve(H,X){x=T(function(){H(t.unstable_now())},X)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(H){H.callback=null},t.unstable_continueExecution=function(){y||_||(y=!0,ae(N))},t.unstable_forceFrameRate=function(H){0>H||125<H?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<H?Math.floor(1e3/H):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(H){switch(m){case 1:case 2:case 3:var X=3;break;default:X=m}var le=m;m=X;try{return H()}finally{m=le}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(H,X){switch(H){case 1:case 2:case 3:case 4:case 5:break;default:H=3}var le=m;m=H;try{return X()}finally{m=le}},t.unstable_scheduleCallback=function(H,X,le){var _e=t.unstable_now();switch(typeof le=="object"&&le!==null?(le=le.delay,le=typeof le=="number"&&0<le?_e+le:_e):le=_e,H){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=le+ue,H={id:h++,callback:X,priorityLevel:H,startTime:le,expirationTime:ue,sortIndex:-1},le>_e?(H.sortIndex=le,e(d,H),n(c)===null&&H===n(d)&&(A?(I(x),x=-1):A=!0,Ve(R,le-_e))):(H.sortIndex=ue,e(c,H),y||_||(y=!0,ae(N))),H},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(H){var X=m;return function(){var le=m;m=X;try{return H.apply(this,arguments)}finally{m=le}}}})(IT);wT.exports=IT;var Yk=wT.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jk=M,On=Yk;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var ET=new Set,Oc={};function ko(t,e){Ra(t,e),Ra(t+"Capture",e)}function Ra(t,e){for(Oc[t]=e,t=0;t<e.length;t++)ET.add(e[t])}var ss=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mg=Object.prototype.hasOwnProperty,Xk=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,k_={},j_={};function Zk(t){return mg.call(j_,t)?!0:mg.call(k_,t)?!1:Xk.test(t)?j_[t]=!0:(k_[t]=!0,!1)}function e2(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function t2(t,e,n,r){if(e===null||typeof e>"u"||e2(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function fn(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var qt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){qt[t]=new fn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];qt[e]=new fn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){qt[t]=new fn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){qt[t]=new fn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){qt[t]=new fn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){qt[t]=new fn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){qt[t]=new fn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){qt[t]=new fn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){qt[t]=new fn(t,5,!1,t.toLowerCase(),null,!1,!1)});var ax=/[\-:]([a-z])/g;function lx(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ax,lx);qt[e]=new fn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ax,lx);qt[e]=new fn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ax,lx);qt[e]=new fn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){qt[t]=new fn(t,1,!1,t.toLowerCase(),null,!1,!1)});qt.xlinkHref=new fn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){qt[t]=new fn(t,1,!1,t.toLowerCase(),null,!0,!0)});function cx(t,e,n,r){var s=qt.hasOwnProperty(e)?qt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(t2(e,n,s,r)&&(n=null),r||s===null?Zk(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var fs=Jk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ad=Symbol.for("react.element"),sa=Symbol.for("react.portal"),ia=Symbol.for("react.fragment"),ux=Symbol.for("react.strict_mode"),gg=Symbol.for("react.profiler"),TT=Symbol.for("react.provider"),ST=Symbol.for("react.context"),dx=Symbol.for("react.forward_ref"),yg=Symbol.for("react.suspense"),xg=Symbol.for("react.suspense_list"),hx=Symbol.for("react.memo"),Os=Symbol.for("react.lazy"),AT=Symbol.for("react.offscreen"),D_=Symbol.iterator;function Bl(t){return t===null||typeof t!="object"?null:(t=D_&&t[D_]||t["@@iterator"],typeof t=="function"?t:null)}var dt=Object.assign,sm;function sc(t){if(sm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);sm=e&&e[1]||""}return`
`+sm+t}var im=!1;function om(t,e){if(!t||im)return"";im=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{im=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?sc(t):""}function n2(t){switch(t.tag){case 5:return sc(t.type);case 16:return sc("Lazy");case 13:return sc("Suspense");case 19:return sc("SuspenseList");case 0:case 2:case 15:return t=om(t.type,!1),t;case 11:return t=om(t.type.render,!1),t;case 1:return t=om(t.type,!0),t;default:return""}}function vg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ia:return"Fragment";case sa:return"Portal";case gg:return"Profiler";case ux:return"StrictMode";case yg:return"Suspense";case xg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case ST:return(t.displayName||"Context")+".Consumer";case TT:return(t._context.displayName||"Context")+".Provider";case dx:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case hx:return e=t.displayName||null,e!==null?e:vg(t.type)||"Memo";case Os:e=t._payload,t=t._init;try{return vg(t(e))}catch{}}return null}function r2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return vg(e);case 8:return e===ux?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function gi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function bT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function s2(t){var e=bT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ld(t){t._valueTracker||(t._valueTracker=s2(t))}function PT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=bT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function kh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function _g(t,e){var n=e.checked;return dt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function N_(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=gi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function CT(t,e){e=e.checked,e!=null&&cx(t,"checked",e,!1)}function wg(t,e){CT(t,e);var n=gi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ig(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ig(t,e.type,gi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function $_(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ig(t,e,n){(e!=="number"||kh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ic=Array.isArray;function xa(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+gi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Eg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return dt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function M_(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(ic(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:gi(n)}}function RT(t,e){var n=gi(e.value),r=gi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function V_(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function kT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Tg(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?kT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cd,jT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(cd=cd||document.createElement("div"),cd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=cd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Lc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var gc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},i2=["Webkit","ms","Moz","O"];Object.keys(gc).forEach(function(t){i2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),gc[e]=gc[t]})});function DT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||gc.hasOwnProperty(t)&&gc[t]?(""+e).trim():e+"px"}function NT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=DT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var o2=dt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Sg(t,e){if(e){if(o2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function Ag(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var bg=null;function fx(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pg=null,va=null,_a=null;function O_(t){if(t=Tu(t)){if(typeof Pg!="function")throw Error(q(280));var e=t.stateNode;e&&(e=qf(e),Pg(t.stateNode,t.type,e))}}function $T(t){va?_a?_a.push(t):_a=[t]:va=t}function MT(){if(va){var t=va,e=_a;if(_a=va=null,O_(t),e)for(t=0;t<e.length;t++)O_(e[t])}}function VT(t,e){return t(e)}function OT(){}var am=!1;function LT(t,e,n){if(am)return t(e,n);am=!0;try{return VT(t,e,n)}finally{am=!1,(va!==null||_a!==null)&&(OT(),MT())}}function Fc(t,e){var n=t.stateNode;if(n===null)return null;var r=qf(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var Cg=!1;if(ss)try{var Gl={};Object.defineProperty(Gl,"passive",{get:function(){Cg=!0}}),window.addEventListener("test",Gl,Gl),window.removeEventListener("test",Gl,Gl)}catch{Cg=!1}function a2(t,e,n,r,s,i,o,a,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var yc=!1,jh=null,Dh=!1,Rg=null,l2={onError:function(t){yc=!0,jh=t}};function c2(t,e,n,r,s,i,o,a,c){yc=!1,jh=null,a2.apply(l2,arguments)}function u2(t,e,n,r,s,i,o,a,c){if(c2.apply(this,arguments),yc){if(yc){var d=jh;yc=!1,jh=null}else throw Error(q(198));Dh||(Dh=!0,Rg=d)}}function jo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function FT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function L_(t){if(jo(t)!==t)throw Error(q(188))}function d2(t){var e=t.alternate;if(!e){if(e=jo(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return L_(s),t;if(i===r)return L_(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function zT(t){return t=d2(t),t!==null?UT(t):null}function UT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=UT(t);if(e!==null)return e;t=t.sibling}return null}var BT=On.unstable_scheduleCallback,F_=On.unstable_cancelCallback,h2=On.unstable_shouldYield,f2=On.unstable_requestPaint,yt=On.unstable_now,p2=On.unstable_getCurrentPriorityLevel,px=On.unstable_ImmediatePriority,GT=On.unstable_UserBlockingPriority,Nh=On.unstable_NormalPriority,m2=On.unstable_LowPriority,WT=On.unstable_IdlePriority,Bf=null,Dr=null;function g2(t){if(Dr&&typeof Dr.onCommitFiberRoot=="function")try{Dr.onCommitFiberRoot(Bf,t,void 0,(t.current.flags&128)===128)}catch{}}var dr=Math.clz32?Math.clz32:v2,y2=Math.log,x2=Math.LN2;function v2(t){return t>>>=0,t===0?32:31-(y2(t)/x2|0)|0}var ud=64,dd=4194304;function oc(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function $h(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=oc(a):(i&=o,i!==0&&(r=oc(i)))}else o=n&~s,o!==0?r=oc(o):i!==0&&(r=oc(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-dr(e),s=1<<n,r|=t[n],e&=~s;return r}function _2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function w2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-dr(i),a=1<<o,c=s[o];c===-1?(!(a&n)||a&r)&&(s[o]=_2(a,e)):c<=e&&(t.expiredLanes|=a),i&=~a}}function kg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function HT(){var t=ud;return ud<<=1,!(ud&4194240)&&(ud=64),t}function lm(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Iu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-dr(e),t[e]=n}function I2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-dr(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function mx(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-dr(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Ue=0;function qT(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var KT,gx,QT,YT,JT,jg=!1,hd=[],ei=null,ti=null,ni=null,zc=new Map,Uc=new Map,zs=[],E2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function z_(t,e){switch(t){case"focusin":case"focusout":ei=null;break;case"dragenter":case"dragleave":ti=null;break;case"mouseover":case"mouseout":ni=null;break;case"pointerover":case"pointerout":zc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Uc.delete(e.pointerId)}}function Wl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Tu(e),e!==null&&gx(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function T2(t,e,n,r,s){switch(e){case"focusin":return ei=Wl(ei,t,e,n,r,s),!0;case"dragenter":return ti=Wl(ti,t,e,n,r,s),!0;case"mouseover":return ni=Wl(ni,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return zc.set(i,Wl(zc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Uc.set(i,Wl(Uc.get(i)||null,t,e,n,r,s)),!0}return!1}function XT(t){var e=Ji(t.target);if(e!==null){var n=jo(e);if(n!==null){if(e=n.tag,e===13){if(e=FT(n),e!==null){t.blockedOn=e,JT(t.priority,function(){QT(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Dg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);bg=r,n.target.dispatchEvent(r),bg=null}else return e=Tu(n),e!==null&&gx(e),t.blockedOn=n,!1;e.shift()}return!0}function U_(t,e,n){Zd(t)&&n.delete(e)}function S2(){jg=!1,ei!==null&&Zd(ei)&&(ei=null),ti!==null&&Zd(ti)&&(ti=null),ni!==null&&Zd(ni)&&(ni=null),zc.forEach(U_),Uc.forEach(U_)}function Hl(t,e){t.blockedOn===e&&(t.blockedOn=null,jg||(jg=!0,On.unstable_scheduleCallback(On.unstable_NormalPriority,S2)))}function Bc(t){function e(s){return Hl(s,t)}if(0<hd.length){Hl(hd[0],t);for(var n=1;n<hd.length;n++){var r=hd[n];r.blockedOn===t&&(r.blockedOn=null)}}for(ei!==null&&Hl(ei,t),ti!==null&&Hl(ti,t),ni!==null&&Hl(ni,t),zc.forEach(e),Uc.forEach(e),n=0;n<zs.length;n++)r=zs[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<zs.length&&(n=zs[0],n.blockedOn===null);)XT(n),n.blockedOn===null&&zs.shift()}var wa=fs.ReactCurrentBatchConfig,Mh=!0;function A2(t,e,n,r){var s=Ue,i=wa.transition;wa.transition=null;try{Ue=1,yx(t,e,n,r)}finally{Ue=s,wa.transition=i}}function b2(t,e,n,r){var s=Ue,i=wa.transition;wa.transition=null;try{Ue=4,yx(t,e,n,r)}finally{Ue=s,wa.transition=i}}function yx(t,e,n,r){if(Mh){var s=Dg(t,e,n,r);if(s===null)xm(t,e,r,Vh,n),z_(t,r);else if(T2(s,t,e,n,r))r.stopPropagation();else if(z_(t,r),e&4&&-1<E2.indexOf(t)){for(;s!==null;){var i=Tu(s);if(i!==null&&KT(i),i=Dg(t,e,n,r),i===null&&xm(t,e,r,Vh,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else xm(t,e,r,null,n)}}var Vh=null;function Dg(t,e,n,r){if(Vh=null,t=fx(r),t=Ji(t),t!==null)if(e=jo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=FT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Vh=t,null}function ZT(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(p2()){case px:return 1;case GT:return 4;case Nh:case m2:return 16;case WT:return 536870912;default:return 16}default:return 16}}var qs=null,xx=null,eh=null;function eS(){if(eh)return eh;var t,e=xx,n=e.length,r,s="value"in qs?qs.value:qs.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return eh=s.slice(t,1<r?1-r:void 0)}function th(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fd(){return!0}function B_(){return!1}function zn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?fd:B_,this.isPropagationStopped=B_,this}return dt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fd)},persist:function(){},isPersistent:fd}),e}var cl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vx=zn(cl),Eu=dt({},cl,{view:0,detail:0}),P2=zn(Eu),cm,um,ql,Gf=dt({},Eu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:_x,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==ql&&(ql&&t.type==="mousemove"?(cm=t.screenX-ql.screenX,um=t.screenY-ql.screenY):um=cm=0,ql=t),cm)},movementY:function(t){return"movementY"in t?t.movementY:um}}),G_=zn(Gf),C2=dt({},Gf,{dataTransfer:0}),R2=zn(C2),k2=dt({},Eu,{relatedTarget:0}),dm=zn(k2),j2=dt({},cl,{animationName:0,elapsedTime:0,pseudoElement:0}),D2=zn(j2),N2=dt({},cl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$2=zn(N2),M2=dt({},cl,{data:0}),W_=zn(M2),V2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},O2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},L2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function F2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=L2[t])?!!e[t]:!1}function _x(){return F2}var z2=dt({},Eu,{key:function(t){if(t.key){var e=V2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=th(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?O2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:_x,charCode:function(t){return t.type==="keypress"?th(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?th(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),U2=zn(z2),B2=dt({},Gf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),H_=zn(B2),G2=dt({},Eu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:_x}),W2=zn(G2),H2=dt({},cl,{propertyName:0,elapsedTime:0,pseudoElement:0}),q2=zn(H2),K2=dt({},Gf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Q2=zn(K2),Y2=[9,13,27,32],wx=ss&&"CompositionEvent"in window,xc=null;ss&&"documentMode"in document&&(xc=document.documentMode);var J2=ss&&"TextEvent"in window&&!xc,tS=ss&&(!wx||xc&&8<xc&&11>=xc),q_=" ",K_=!1;function nS(t,e){switch(t){case"keyup":return Y2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function rS(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var oa=!1;function X2(t,e){switch(t){case"compositionend":return rS(e);case"keypress":return e.which!==32?null:(K_=!0,q_);case"textInput":return t=e.data,t===q_&&K_?null:t;default:return null}}function Z2(t,e){if(oa)return t==="compositionend"||!wx&&nS(t,e)?(t=eS(),eh=xx=qs=null,oa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return tS&&e.locale!=="ko"?null:e.data;default:return null}}var ej={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Q_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!ej[t.type]:e==="textarea"}function sS(t,e,n,r){$T(r),e=Oh(e,"onChange"),0<e.length&&(n=new vx("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var vc=null,Gc=null;function tj(t){mS(t,0)}function Wf(t){var e=ca(t);if(PT(e))return t}function nj(t,e){if(t==="change")return e}var iS=!1;if(ss){var hm;if(ss){var fm="oninput"in document;if(!fm){var Y_=document.createElement("div");Y_.setAttribute("oninput","return;"),fm=typeof Y_.oninput=="function"}hm=fm}else hm=!1;iS=hm&&(!document.documentMode||9<document.documentMode)}function J_(){vc&&(vc.detachEvent("onpropertychange",oS),Gc=vc=null)}function oS(t){if(t.propertyName==="value"&&Wf(Gc)){var e=[];sS(e,Gc,t,fx(t)),LT(tj,e)}}function rj(t,e,n){t==="focusin"?(J_(),vc=e,Gc=n,vc.attachEvent("onpropertychange",oS)):t==="focusout"&&J_()}function sj(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Wf(Gc)}function ij(t,e){if(t==="click")return Wf(e)}function oj(t,e){if(t==="input"||t==="change")return Wf(e)}function aj(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var mr=typeof Object.is=="function"?Object.is:aj;function Wc(t,e){if(mr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!mg.call(e,s)||!mr(t[s],e[s]))return!1}return!0}function X_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Z_(t,e){var n=X_(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=X_(n)}}function aS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?aS(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function lS(){for(var t=window,e=kh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=kh(t.document)}return e}function Ix(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function lj(t){var e=lS(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&aS(n.ownerDocument.documentElement,n)){if(r!==null&&Ix(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Z_(n,i);var o=Z_(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var cj=ss&&"documentMode"in document&&11>=document.documentMode,aa=null,Ng=null,_c=null,$g=!1;function ew(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;$g||aa==null||aa!==kh(r)||(r=aa,"selectionStart"in r&&Ix(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),_c&&Wc(_c,r)||(_c=r,r=Oh(Ng,"onSelect"),0<r.length&&(e=new vx("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=aa)))}function pd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var la={animationend:pd("Animation","AnimationEnd"),animationiteration:pd("Animation","AnimationIteration"),animationstart:pd("Animation","AnimationStart"),transitionend:pd("Transition","TransitionEnd")},pm={},cS={};ss&&(cS=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function Hf(t){if(pm[t])return pm[t];if(!la[t])return t;var e=la[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in cS)return pm[t]=e[n];return t}var uS=Hf("animationend"),dS=Hf("animationiteration"),hS=Hf("animationstart"),fS=Hf("transitionend"),pS=new Map,tw="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Ii(t,e){pS.set(t,e),ko(e,[t])}for(var mm=0;mm<tw.length;mm++){var gm=tw[mm],uj=gm.toLowerCase(),dj=gm[0].toUpperCase()+gm.slice(1);Ii(uj,"on"+dj)}Ii(uS,"onAnimationEnd");Ii(dS,"onAnimationIteration");Ii(hS,"onAnimationStart");Ii("dblclick","onDoubleClick");Ii("focusin","onFocus");Ii("focusout","onBlur");Ii(fS,"onTransitionEnd");Ra("onMouseEnter",["mouseout","mouseover"]);Ra("onMouseLeave",["mouseout","mouseover"]);Ra("onPointerEnter",["pointerout","pointerover"]);Ra("onPointerLeave",["pointerout","pointerover"]);ko("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ko("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ko("onBeforeInput",["compositionend","keypress","textInput","paste"]);ko("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ac="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),hj=new Set("cancel close invalid load scroll toggle".split(" ").concat(ac));function nw(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,u2(r,e,void 0,t),t.currentTarget=null}function mS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==i&&s.isPropagationStopped())break e;nw(s,a,d),i=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,d=a.currentTarget,a=a.listener,c!==i&&s.isPropagationStopped())break e;nw(s,a,d),i=c}}}if(Dh)throw t=Rg,Dh=!1,Rg=null,t}function et(t,e){var n=e[Fg];n===void 0&&(n=e[Fg]=new Set);var r=t+"__bubble";n.has(r)||(gS(e,t,2,!1),n.add(r))}function ym(t,e,n){var r=0;e&&(r|=4),gS(n,t,r,e)}var md="_reactListening"+Math.random().toString(36).slice(2);function Hc(t){if(!t[md]){t[md]=!0,ET.forEach(function(n){n!=="selectionchange"&&(hj.has(n)||ym(n,!1,t),ym(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[md]||(e[md]=!0,ym("selectionchange",!1,e))}}function gS(t,e,n,r){switch(ZT(e)){case 1:var s=A2;break;case 4:s=b2;break;default:s=yx}n=s.bind(null,e,n,t),s=void 0,!Cg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function xm(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Ji(a),o===null)return;if(c=o.tag,c===5||c===6){r=i=o;continue e}a=a.parentNode}}r=r.return}LT(function(){var d=i,h=fx(n),f=[];e:{var m=pS.get(t);if(m!==void 0){var _=vx,y=t;switch(t){case"keypress":if(th(n)===0)break e;case"keydown":case"keyup":_=U2;break;case"focusin":y="focus",_=dm;break;case"focusout":y="blur",_=dm;break;case"beforeblur":case"afterblur":_=dm;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=G_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=R2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=W2;break;case uS:case dS:case hS:_=D2;break;case fS:_=q2;break;case"scroll":_=P2;break;case"wheel":_=Q2;break;case"copy":case"cut":case"paste":_=$2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=H_}var A=(e&4)!==0,T=!A&&t==="scroll",I=A?m!==null?m+"Capture":null:m;A=[];for(var v=d,w;v!==null;){w=v;var R=w.stateNode;if(w.tag===5&&R!==null&&(w=R,I!==null&&(R=Fc(v,I),R!=null&&A.push(qc(v,R,w)))),T)break;v=v.return}0<A.length&&(m=new _(m,y,null,n,h),f.push({event:m,listeners:A}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",_=t==="mouseout"||t==="pointerout",m&&n!==bg&&(y=n.relatedTarget||n.fromElement)&&(Ji(y)||y[is]))break e;if((_||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,_?(y=n.relatedTarget||n.toElement,_=d,y=y?Ji(y):null,y!==null&&(T=jo(y),y!==T||y.tag!==5&&y.tag!==6)&&(y=null)):(_=null,y=d),_!==y)){if(A=G_,R="onMouseLeave",I="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(A=H_,R="onPointerLeave",I="onPointerEnter",v="pointer"),T=_==null?m:ca(_),w=y==null?m:ca(y),m=new A(R,v+"leave",_,n,h),m.target=T,m.relatedTarget=w,R=null,Ji(h)===d&&(A=new A(I,v+"enter",y,n,h),A.target=w,A.relatedTarget=T,R=A),T=R,_&&y)t:{for(A=_,I=y,v=0,w=A;w;w=zo(w))v++;for(w=0,R=I;R;R=zo(R))w++;for(;0<v-w;)A=zo(A),v--;for(;0<w-v;)I=zo(I),w--;for(;v--;){if(A===I||I!==null&&A===I.alternate)break t;A=zo(A),I=zo(I)}A=null}else A=null;_!==null&&rw(f,m,_,A,!1),y!==null&&T!==null&&rw(f,T,y,A,!0)}}e:{if(m=d?ca(d):window,_=m.nodeName&&m.nodeName.toLowerCase(),_==="select"||_==="input"&&m.type==="file")var N=nj;else if(Q_(m))if(iS)N=oj;else{N=sj;var D=rj}else(_=m.nodeName)&&_.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(N=ij);if(N&&(N=N(t,d))){sS(f,N,n,h);break e}D&&D(t,m,d),t==="focusout"&&(D=m._wrapperState)&&D.controlled&&m.type==="number"&&Ig(m,"number",m.value)}switch(D=d?ca(d):window,t){case"focusin":(Q_(D)||D.contentEditable==="true")&&(aa=D,Ng=d,_c=null);break;case"focusout":_c=Ng=aa=null;break;case"mousedown":$g=!0;break;case"contextmenu":case"mouseup":case"dragend":$g=!1,ew(f,n,h);break;case"selectionchange":if(cj)break;case"keydown":case"keyup":ew(f,n,h)}var E;if(wx)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else oa?nS(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(tS&&n.locale!=="ko"&&(oa||x!=="onCompositionStart"?x==="onCompositionEnd"&&oa&&(E=eS()):(qs=h,xx="value"in qs?qs.value:qs.textContent,oa=!0)),D=Oh(d,x),0<D.length&&(x=new W_(x,t,null,n,h),f.push({event:x,listeners:D}),E?x.data=E:(E=rS(n),E!==null&&(x.data=E)))),(E=J2?X2(t,n):Z2(t,n))&&(d=Oh(d,"onBeforeInput"),0<d.length&&(h=new W_("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=E))}mS(f,e)})}function qc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Oh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Fc(t,n),i!=null&&r.unshift(qc(t,i,s)),i=Fc(t,e),i!=null&&r.push(qc(t,i,s))),t=t.return}return r}function zo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rw(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,s?(c=Fc(n,i),c!=null&&o.unshift(qc(n,c,a))):s||(c=Fc(n,i),c!=null&&o.push(qc(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var fj=/\r\n?/g,pj=/\u0000|\uFFFD/g;function sw(t){return(typeof t=="string"?t:""+t).replace(fj,`
`).replace(pj,"")}function gd(t,e,n){if(e=sw(e),sw(t)!==e&&n)throw Error(q(425))}function Lh(){}var Mg=null,Vg=null;function Og(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Lg=typeof setTimeout=="function"?setTimeout:void 0,mj=typeof clearTimeout=="function"?clearTimeout:void 0,iw=typeof Promise=="function"?Promise:void 0,gj=typeof queueMicrotask=="function"?queueMicrotask:typeof iw<"u"?function(t){return iw.resolve(null).then(t).catch(yj)}:Lg;function yj(t){setTimeout(function(){throw t})}function vm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Bc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Bc(e)}function ri(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ow(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ul=Math.random().toString(36).slice(2),Pr="__reactFiber$"+ul,Kc="__reactProps$"+ul,is="__reactContainer$"+ul,Fg="__reactEvents$"+ul,xj="__reactListeners$"+ul,vj="__reactHandles$"+ul;function Ji(t){var e=t[Pr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[is]||n[Pr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ow(t);t!==null;){if(n=t[Pr])return n;t=ow(t)}return e}t=n,n=t.parentNode}return null}function Tu(t){return t=t[Pr]||t[is],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ca(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function qf(t){return t[Kc]||null}var zg=[],ua=-1;function Ei(t){return{current:t}}function nt(t){0>ua||(t.current=zg[ua],zg[ua]=null,ua--)}function Ye(t,e){ua++,zg[ua]=t.current,t.current=e}var yi={},rn=Ei(yi),_n=Ei(!1),uo=yi;function ka(t,e){var n=t.type.contextTypes;if(!n)return yi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function wn(t){return t=t.childContextTypes,t!=null}function Fh(){nt(_n),nt(rn)}function aw(t,e,n){if(rn.current!==yi)throw Error(q(168));Ye(rn,e),Ye(_n,n)}function yS(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,r2(t)||"Unknown",s));return dt({},n,r)}function zh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||yi,uo=rn.current,Ye(rn,t),Ye(_n,_n.current),!0}function lw(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=yS(t,e,uo),r.__reactInternalMemoizedMergedChildContext=t,nt(_n),nt(rn),Ye(rn,t)):nt(_n),Ye(_n,n)}var Gr=null,Kf=!1,_m=!1;function xS(t){Gr===null?Gr=[t]:Gr.push(t)}function _j(t){Kf=!0,xS(t)}function Ti(){if(!_m&&Gr!==null){_m=!0;var t=0,e=Ue;try{var n=Gr;for(Ue=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Gr=null,Kf=!1}catch(s){throw Gr!==null&&(Gr=Gr.slice(t+1)),BT(px,Ti),s}finally{Ue=e,_m=!1}}return null}var da=[],ha=0,Uh=null,Bh=0,Wn=[],Hn=0,ho=null,qr=1,Kr="";function Ui(t,e){da[ha++]=Bh,da[ha++]=Uh,Uh=t,Bh=e}function vS(t,e,n){Wn[Hn++]=qr,Wn[Hn++]=Kr,Wn[Hn++]=ho,ho=t;var r=qr;t=Kr;var s=32-dr(r)-1;r&=~(1<<s),n+=1;var i=32-dr(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,qr=1<<32-dr(e)+s|n<<s|r,Kr=i+t}else qr=1<<i|n<<s|r,Kr=t}function Ex(t){t.return!==null&&(Ui(t,1),vS(t,1,0))}function Tx(t){for(;t===Uh;)Uh=da[--ha],da[ha]=null,Bh=da[--ha],da[ha]=null;for(;t===ho;)ho=Wn[--Hn],Wn[Hn]=null,Kr=Wn[--Hn],Wn[Hn]=null,qr=Wn[--Hn],Wn[Hn]=null}var Mn=null,Nn=null,st=!1,lr=null;function _S(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function cw(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Mn=t,Nn=ri(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Mn=t,Nn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ho!==null?{id:qr,overflow:Kr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Mn=t,Nn=null,!0):!1;default:return!1}}function Ug(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Bg(t){if(st){var e=Nn;if(e){var n=e;if(!cw(t,e)){if(Ug(t))throw Error(q(418));e=ri(n.nextSibling);var r=Mn;e&&cw(t,e)?_S(r,n):(t.flags=t.flags&-4097|2,st=!1,Mn=t)}}else{if(Ug(t))throw Error(q(418));t.flags=t.flags&-4097|2,st=!1,Mn=t}}}function uw(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Mn=t}function yd(t){if(t!==Mn)return!1;if(!st)return uw(t),st=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Og(t.type,t.memoizedProps)),e&&(e=Nn)){if(Ug(t))throw wS(),Error(q(418));for(;e;)_S(t,e),e=ri(e.nextSibling)}if(uw(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Nn=ri(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Nn=null}}else Nn=Mn?ri(t.stateNode.nextSibling):null;return!0}function wS(){for(var t=Nn;t;)t=ri(t.nextSibling)}function ja(){Nn=Mn=null,st=!1}function Sx(t){lr===null?lr=[t]:lr.push(t)}var wj=fs.ReactCurrentBatchConfig;function Kl(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function xd(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function dw(t){var e=t._init;return e(t._payload)}function IS(t){function e(I,v){if(t){var w=I.deletions;w===null?(I.deletions=[v],I.flags|=16):w.push(v)}}function n(I,v){if(!t)return null;for(;v!==null;)e(I,v),v=v.sibling;return null}function r(I,v){for(I=new Map;v!==null;)v.key!==null?I.set(v.key,v):I.set(v.index,v),v=v.sibling;return I}function s(I,v){return I=ai(I,v),I.index=0,I.sibling=null,I}function i(I,v,w){return I.index=w,t?(w=I.alternate,w!==null?(w=w.index,w<v?(I.flags|=2,v):w):(I.flags|=2,v)):(I.flags|=1048576,v)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,v,w,R){return v===null||v.tag!==6?(v=bm(w,I.mode,R),v.return=I,v):(v=s(v,w),v.return=I,v)}function c(I,v,w,R){var N=w.type;return N===ia?h(I,v,w.props.children,R,w.key):v!==null&&(v.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Os&&dw(N)===v.type)?(R=s(v,w.props),R.ref=Kl(I,v,w),R.return=I,R):(R=lh(w.type,w.key,w.props,null,I.mode,R),R.ref=Kl(I,v,w),R.return=I,R)}function d(I,v,w,R){return v===null||v.tag!==4||v.stateNode.containerInfo!==w.containerInfo||v.stateNode.implementation!==w.implementation?(v=Pm(w,I.mode,R),v.return=I,v):(v=s(v,w.children||[]),v.return=I,v)}function h(I,v,w,R,N){return v===null||v.tag!==7?(v=io(w,I.mode,R,N),v.return=I,v):(v=s(v,w),v.return=I,v)}function f(I,v,w){if(typeof v=="string"&&v!==""||typeof v=="number")return v=bm(""+v,I.mode,w),v.return=I,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ad:return w=lh(v.type,v.key,v.props,null,I.mode,w),w.ref=Kl(I,null,v),w.return=I,w;case sa:return v=Pm(v,I.mode,w),v.return=I,v;case Os:var R=v._init;return f(I,R(v._payload),w)}if(ic(v)||Bl(v))return v=io(v,I.mode,w,null),v.return=I,v;xd(I,v)}return null}function m(I,v,w,R){var N=v!==null?v.key:null;if(typeof w=="string"&&w!==""||typeof w=="number")return N!==null?null:a(I,v,""+w,R);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case ad:return w.key===N?c(I,v,w,R):null;case sa:return w.key===N?d(I,v,w,R):null;case Os:return N=w._init,m(I,v,N(w._payload),R)}if(ic(w)||Bl(w))return N!==null?null:h(I,v,w,R,null);xd(I,w)}return null}function _(I,v,w,R,N){if(typeof R=="string"&&R!==""||typeof R=="number")return I=I.get(w)||null,a(v,I,""+R,N);if(typeof R=="object"&&R!==null){switch(R.$$typeof){case ad:return I=I.get(R.key===null?w:R.key)||null,c(v,I,R,N);case sa:return I=I.get(R.key===null?w:R.key)||null,d(v,I,R,N);case Os:var D=R._init;return _(I,v,w,D(R._payload),N)}if(ic(R)||Bl(R))return I=I.get(w)||null,h(v,I,R,N,null);xd(v,R)}return null}function y(I,v,w,R){for(var N=null,D=null,E=v,x=v=0,S=null;E!==null&&x<w.length;x++){E.index>x?(S=E,E=null):S=E.sibling;var P=m(I,E,w[x],R);if(P===null){E===null&&(E=S);break}t&&E&&P.alternate===null&&e(I,E),v=i(P,v,x),D===null?N=P:D.sibling=P,D=P,E=S}if(x===w.length)return n(I,E),st&&Ui(I,x),N;if(E===null){for(;x<w.length;x++)E=f(I,w[x],R),E!==null&&(v=i(E,v,x),D===null?N=E:D.sibling=E,D=E);return st&&Ui(I,x),N}for(E=r(I,E);x<w.length;x++)S=_(E,I,x,w[x],R),S!==null&&(t&&S.alternate!==null&&E.delete(S.key===null?x:S.key),v=i(S,v,x),D===null?N=S:D.sibling=S,D=S);return t&&E.forEach(function(k){return e(I,k)}),st&&Ui(I,x),N}function A(I,v,w,R){var N=Bl(w);if(typeof N!="function")throw Error(q(150));if(w=N.call(w),w==null)throw Error(q(151));for(var D=N=null,E=v,x=v=0,S=null,P=w.next();E!==null&&!P.done;x++,P=w.next()){E.index>x?(S=E,E=null):S=E.sibling;var k=m(I,E,P.value,R);if(k===null){E===null&&(E=S);break}t&&E&&k.alternate===null&&e(I,E),v=i(k,v,x),D===null?N=k:D.sibling=k,D=k,E=S}if(P.done)return n(I,E),st&&Ui(I,x),N;if(E===null){for(;!P.done;x++,P=w.next())P=f(I,P.value,R),P!==null&&(v=i(P,v,x),D===null?N=P:D.sibling=P,D=P);return st&&Ui(I,x),N}for(E=r(I,E);!P.done;x++,P=w.next())P=_(E,I,x,P.value,R),P!==null&&(t&&P.alternate!==null&&E.delete(P.key===null?x:P.key),v=i(P,v,x),D===null?N=P:D.sibling=P,D=P);return t&&E.forEach(function($){return e(I,$)}),st&&Ui(I,x),N}function T(I,v,w,R){if(typeof w=="object"&&w!==null&&w.type===ia&&w.key===null&&(w=w.props.children),typeof w=="object"&&w!==null){switch(w.$$typeof){case ad:e:{for(var N=w.key,D=v;D!==null;){if(D.key===N){if(N=w.type,N===ia){if(D.tag===7){n(I,D.sibling),v=s(D,w.props.children),v.return=I,I=v;break e}}else if(D.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Os&&dw(N)===D.type){n(I,D.sibling),v=s(D,w.props),v.ref=Kl(I,D,w),v.return=I,I=v;break e}n(I,D);break}else e(I,D);D=D.sibling}w.type===ia?(v=io(w.props.children,I.mode,R,w.key),v.return=I,I=v):(R=lh(w.type,w.key,w.props,null,I.mode,R),R.ref=Kl(I,v,w),R.return=I,I=R)}return o(I);case sa:e:{for(D=w.key;v!==null;){if(v.key===D)if(v.tag===4&&v.stateNode.containerInfo===w.containerInfo&&v.stateNode.implementation===w.implementation){n(I,v.sibling),v=s(v,w.children||[]),v.return=I,I=v;break e}else{n(I,v);break}else e(I,v);v=v.sibling}v=Pm(w,I.mode,R),v.return=I,I=v}return o(I);case Os:return D=w._init,T(I,v,D(w._payload),R)}if(ic(w))return y(I,v,w,R);if(Bl(w))return A(I,v,w,R);xd(I,w)}return typeof w=="string"&&w!==""||typeof w=="number"?(w=""+w,v!==null&&v.tag===6?(n(I,v.sibling),v=s(v,w),v.return=I,I=v):(n(I,v),v=bm(w,I.mode,R),v.return=I,I=v),o(I)):n(I,v)}return T}var Da=IS(!0),ES=IS(!1),Gh=Ei(null),Wh=null,fa=null,Ax=null;function bx(){Ax=fa=Wh=null}function Px(t){var e=Gh.current;nt(Gh),t._currentValue=e}function Gg(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Ia(t,e){Wh=t,Ax=fa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(mn=!0),t.firstContext=null)}function Yn(t){var e=t._currentValue;if(Ax!==t)if(t={context:t,memoizedValue:e,next:null},fa===null){if(Wh===null)throw Error(q(308));fa=t,Wh.dependencies={lanes:0,firstContext:t}}else fa=fa.next=t;return e}var Xi=null;function Cx(t){Xi===null?Xi=[t]:Xi.push(t)}function TS(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Cx(e)):(n.next=s.next,s.next=n),e.interleaved=n,os(t,r)}function os(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ls=!1;function Rx(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function SS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Xr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function si(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,je&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,os(t,n)}return s=r.interleaved,s===null?(e.next=e,Cx(r)):(e.next=s.next,s.next=e),r.interleaved=e,os(t,n)}function nh(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,mx(t,n)}}function hw(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Hh(t,e,n,r){var s=t.updateQueue;Ls=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var c=a,d=c.next;c.next=null,o===null?i=d:o.next=d,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;o=0,h=d=c=null,a=i;do{var m=a.lane,_=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:_,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=t,A=a;switch(m=e,_=n,A.tag){case 1:if(y=A.payload,typeof y=="function"){f=y.call(_,f,m);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=A.payload,m=typeof y=="function"?y.call(_,f,m):y,m==null)break e;f=dt({},f,m);break e;case 2:Ls=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else _={eventTime:_,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=_,c=f):h=h.next=_,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);po|=o,t.lanes=o,t.memoizedState=f}}function fw(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var Su={},Nr=Ei(Su),Qc=Ei(Su),Yc=Ei(Su);function Zi(t){if(t===Su)throw Error(q(174));return t}function kx(t,e){switch(Ye(Yc,e),Ye(Qc,t),Ye(Nr,Su),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Tg(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Tg(e,t)}nt(Nr),Ye(Nr,e)}function Na(){nt(Nr),nt(Qc),nt(Yc)}function AS(t){Zi(Yc.current);var e=Zi(Nr.current),n=Tg(e,t.type);e!==n&&(Ye(Qc,t),Ye(Nr,n))}function jx(t){Qc.current===t&&(nt(Nr),nt(Qc))}var ot=Ei(0);function qh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var wm=[];function Dx(){for(var t=0;t<wm.length;t++)wm[t]._workInProgressVersionPrimary=null;wm.length=0}var rh=fs.ReactCurrentDispatcher,Im=fs.ReactCurrentBatchConfig,fo=0,ut=null,Ct=null,Mt=null,Kh=!1,wc=!1,Jc=0,Ij=0;function Kt(){throw Error(q(321))}function Nx(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!mr(t[n],e[n]))return!1;return!0}function $x(t,e,n,r,s,i){if(fo=i,ut=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rh.current=t===null||t.memoizedState===null?Aj:bj,t=n(r,s),wc){i=0;do{if(wc=!1,Jc=0,25<=i)throw Error(q(301));i+=1,Mt=Ct=null,e.updateQueue=null,rh.current=Pj,t=n(r,s)}while(wc)}if(rh.current=Qh,e=Ct!==null&&Ct.next!==null,fo=0,Mt=Ct=ut=null,Kh=!1,e)throw Error(q(300));return t}function Mx(){var t=Jc!==0;return Jc=0,t}function Tr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Mt===null?ut.memoizedState=Mt=t:Mt=Mt.next=t,Mt}function Jn(){if(Ct===null){var t=ut.alternate;t=t!==null?t.memoizedState:null}else t=Ct.next;var e=Mt===null?ut.memoizedState:Mt.next;if(e!==null)Mt=e,Ct=t;else{if(t===null)throw Error(q(310));Ct=t,t={memoizedState:Ct.memoizedState,baseState:Ct.baseState,baseQueue:Ct.baseQueue,queue:Ct.queue,next:null},Mt===null?ut.memoizedState=Mt=t:Mt=Mt.next=t}return Mt}function Xc(t,e){return typeof e=="function"?e(t):e}function Em(t){var e=Jn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=Ct,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,c=null,d=i;do{var h=d.lane;if((fo&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=f,o=r):c=c.next=f,ut.lanes|=h,po|=h}d=d.next}while(d!==null&&d!==i);c===null?o=r:c.next=a,mr(r,e.memoizedState)||(mn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,ut.lanes|=i,po|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Tm(t){var e=Jn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);mr(i,e.memoizedState)||(mn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function bS(){}function PS(t,e){var n=ut,r=Jn(),s=e(),i=!mr(r.memoizedState,s);if(i&&(r.memoizedState=s,mn=!0),r=r.queue,Vx(kS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||Mt!==null&&Mt.memoizedState.tag&1){if(n.flags|=2048,Zc(9,RS.bind(null,n,r,s,e),void 0,null),Lt===null)throw Error(q(349));fo&30||CS(n,e,s)}return s}function CS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ut.updateQueue,e===null?(e={lastEffect:null,stores:null},ut.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function RS(t,e,n,r){e.value=n,e.getSnapshot=r,jS(e)&&DS(t)}function kS(t,e,n){return n(function(){jS(e)&&DS(t)})}function jS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!mr(t,n)}catch{return!0}}function DS(t){var e=os(t,1);e!==null&&hr(e,t,1,-1)}function pw(t){var e=Tr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Xc,lastRenderedState:t},e.queue=t,t=t.dispatch=Sj.bind(null,ut,t),[e.memoizedState,t]}function Zc(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=ut.updateQueue,e===null?(e={lastEffect:null,stores:null},ut.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function NS(){return Jn().memoizedState}function sh(t,e,n,r){var s=Tr();ut.flags|=t,s.memoizedState=Zc(1|e,n,void 0,r===void 0?null:r)}function Qf(t,e,n,r){var s=Jn();r=r===void 0?null:r;var i=void 0;if(Ct!==null){var o=Ct.memoizedState;if(i=o.destroy,r!==null&&Nx(r,o.deps)){s.memoizedState=Zc(e,n,i,r);return}}ut.flags|=t,s.memoizedState=Zc(1|e,n,i,r)}function mw(t,e){return sh(8390656,8,t,e)}function Vx(t,e){return Qf(2048,8,t,e)}function $S(t,e){return Qf(4,2,t,e)}function MS(t,e){return Qf(4,4,t,e)}function VS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function OS(t,e,n){return n=n!=null?n.concat([t]):null,Qf(4,4,VS.bind(null,e,t),n)}function Ox(){}function LS(t,e){var n=Jn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Nx(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function FS(t,e){var n=Jn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Nx(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function zS(t,e,n){return fo&21?(mr(n,e)||(n=HT(),ut.lanes|=n,po|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,mn=!0),t.memoizedState=n)}function Ej(t,e){var n=Ue;Ue=n!==0&&4>n?n:4,t(!0);var r=Im.transition;Im.transition={};try{t(!1),e()}finally{Ue=n,Im.transition=r}}function US(){return Jn().memoizedState}function Tj(t,e,n){var r=oi(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},BS(t))GS(e,n);else if(n=TS(t,e,n,r),n!==null){var s=dn();hr(n,t,r,s),WS(n,e,r)}}function Sj(t,e,n){var r=oi(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(BS(t))GS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,mr(a,o)){var c=e.interleaved;c===null?(s.next=s,Cx(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=TS(t,e,s,r),n!==null&&(s=dn(),hr(n,t,r,s),WS(n,e,r))}}function BS(t){var e=t.alternate;return t===ut||e!==null&&e===ut}function GS(t,e){wc=Kh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function WS(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,mx(t,n)}}var Qh={readContext:Yn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},Aj={readContext:Yn,useCallback:function(t,e){return Tr().memoizedState=[t,e===void 0?null:e],t},useContext:Yn,useEffect:mw,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,sh(4194308,4,VS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return sh(4194308,4,t,e)},useInsertionEffect:function(t,e){return sh(4,2,t,e)},useMemo:function(t,e){var n=Tr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Tr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=Tj.bind(null,ut,t),[r.memoizedState,t]},useRef:function(t){var e=Tr();return t={current:t},e.memoizedState=t},useState:pw,useDebugValue:Ox,useDeferredValue:function(t){return Tr().memoizedState=t},useTransition:function(){var t=pw(!1),e=t[0];return t=Ej.bind(null,t[1]),Tr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=ut,s=Tr();if(st){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),Lt===null)throw Error(q(349));fo&30||CS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,mw(kS.bind(null,r,i,t),[t]),r.flags|=2048,Zc(9,RS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Tr(),e=Lt.identifierPrefix;if(st){var n=Kr,r=qr;n=(r&~(1<<32-dr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Jc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Ij++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},bj={readContext:Yn,useCallback:LS,useContext:Yn,useEffect:Vx,useImperativeHandle:OS,useInsertionEffect:$S,useLayoutEffect:MS,useMemo:FS,useReducer:Em,useRef:NS,useState:function(){return Em(Xc)},useDebugValue:Ox,useDeferredValue:function(t){var e=Jn();return zS(e,Ct.memoizedState,t)},useTransition:function(){var t=Em(Xc)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:bS,useSyncExternalStore:PS,useId:US,unstable_isNewReconciler:!1},Pj={readContext:Yn,useCallback:LS,useContext:Yn,useEffect:Vx,useImperativeHandle:OS,useInsertionEffect:$S,useLayoutEffect:MS,useMemo:FS,useReducer:Tm,useRef:NS,useState:function(){return Tm(Xc)},useDebugValue:Ox,useDeferredValue:function(t){var e=Jn();return Ct===null?e.memoizedState=t:zS(e,Ct.memoizedState,t)},useTransition:function(){var t=Tm(Xc)[0],e=Jn().memoizedState;return[t,e]},useMutableSource:bS,useSyncExternalStore:PS,useId:US,unstable_isNewReconciler:!1};function sr(t,e){if(t&&t.defaultProps){e=dt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Wg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:dt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Yf={isMounted:function(t){return(t=t._reactInternals)?jo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=dn(),s=oi(t),i=Xr(r,s);i.payload=e,n!=null&&(i.callback=n),e=si(t,i,s),e!==null&&(hr(e,t,s,r),nh(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=dn(),s=oi(t),i=Xr(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=si(t,i,s),e!==null&&(hr(e,t,s,r),nh(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=dn(),r=oi(t),s=Xr(n,r);s.tag=2,e!=null&&(s.callback=e),e=si(t,s,r),e!==null&&(hr(e,t,r,n),nh(e,t,r))}};function gw(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Wc(n,r)||!Wc(s,i):!0}function HS(t,e,n){var r=!1,s=yi,i=e.contextType;return typeof i=="object"&&i!==null?i=Yn(i):(s=wn(e)?uo:rn.current,r=e.contextTypes,i=(r=r!=null)?ka(t,s):yi),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Yf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function yw(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Yf.enqueueReplaceState(e,e.state,null)}function Hg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Rx(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Yn(i):(i=wn(e)?uo:rn.current,s.context=ka(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Wg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Yf.enqueueReplaceState(s,s.state,null),Hh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function $a(t,e){try{var n="",r=e;do n+=n2(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Sm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function qg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var Cj=typeof WeakMap=="function"?WeakMap:Map;function qS(t,e,n){n=Xr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Jh||(Jh=!0,ry=r),qg(t,e)},n}function KS(t,e,n){n=Xr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){qg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){qg(t,e),typeof r!="function"&&(ii===null?ii=new Set([this]):ii.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function xw(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new Cj;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=Bj.bind(null,t,e,n),e.then(t,t))}function vw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function _w(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Xr(-1,1),e.tag=2,si(n,e,1))),n.lanes|=1),t)}var Rj=fs.ReactCurrentOwner,mn=!1;function an(t,e,n,r){e.child=t===null?ES(e,null,n,r):Da(e,t.child,n,r)}function ww(t,e,n,r,s){n=n.render;var i=e.ref;return Ia(e,s),r=$x(t,e,n,r,i,s),n=Mx(),t!==null&&!mn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,as(t,e,s)):(st&&n&&Ex(e),e.flags|=1,an(t,e,r,s),e.child)}function Iw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Hx(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,QS(t,e,i,r,s)):(t=lh(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Wc,n(o,r)&&t.ref===e.ref)return as(t,e,s)}return e.flags|=1,t=ai(i,r),t.ref=e.ref,t.return=e,e.child=t}function QS(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Wc(i,r)&&t.ref===e.ref)if(mn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(mn=!0);else return e.lanes=t.lanes,as(t,e,s)}return Kg(t,e,n,r,s)}function YS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Ye(ma,Rn),Rn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Ye(ma,Rn),Rn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Ye(ma,Rn),Rn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Ye(ma,Rn),Rn|=r;return an(t,e,s,n),e.child}function JS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Kg(t,e,n,r,s){var i=wn(n)?uo:rn.current;return i=ka(e,i),Ia(e,s),n=$x(t,e,n,r,i,s),r=Mx(),t!==null&&!mn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,as(t,e,s)):(st&&r&&Ex(e),e.flags|=1,an(t,e,n,s),e.child)}function Ew(t,e,n,r,s){if(wn(n)){var i=!0;zh(e)}else i=!1;if(Ia(e,s),e.stateNode===null)ih(t,e),HS(e,n,r),Hg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Yn(d):(d=wn(n)?uo:rn.current,d=ka(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==d)&&yw(e,o,r,d),Ls=!1;var m=e.memoizedState;o.state=m,Hh(e,r,o,s),c=e.memoizedState,a!==r||m!==c||_n.current||Ls?(typeof h=="function"&&(Wg(e,n,h,r),c=e.memoizedState),(a=Ls||gw(e,n,a,r,m,c,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,SS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:sr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Yn(c):(c=wn(n)?uo:rn.current,c=ka(e,c));var _=n.getDerivedStateFromProps;(h=typeof _=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==c)&&yw(e,o,r,c),Ls=!1,m=e.memoizedState,o.state=m,Hh(e,r,o,s);var y=e.memoizedState;a!==f||m!==y||_n.current||Ls?(typeof _=="function"&&(Wg(e,n,_,r),y=e.memoizedState),(d=Ls||gw(e,n,d,r,m,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=y),o.props=r,o.state=y,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Qg(t,e,n,r,i,s)}function Qg(t,e,n,r,s,i){JS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&lw(e,n,!1),as(t,e,i);r=e.stateNode,Rj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Da(e,t.child,null,i),e.child=Da(e,null,a,i)):an(t,e,a,i),e.memoizedState=r.state,s&&lw(e,n,!0),e.child}function XS(t){var e=t.stateNode;e.pendingContext?aw(t,e.pendingContext,e.pendingContext!==e.context):e.context&&aw(t,e.context,!1),kx(t,e.containerInfo)}function Tw(t,e,n,r,s){return ja(),Sx(s),e.flags|=256,an(t,e,n,r),e.child}var Yg={dehydrated:null,treeContext:null,retryLane:0};function Jg(t){return{baseLanes:t,cachePool:null,transitions:null}}function ZS(t,e,n){var r=e.pendingProps,s=ot.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Ye(ot,s&1),t===null)return Bg(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Zf(o,r,0,null),t=io(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Jg(n),e.memoizedState=Yg,t):Lx(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return kj(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=ai(s,c),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=ai(a,i):(i=io(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Jg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Yg,r}return i=t.child,t=i.sibling,r=ai(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Lx(t,e){return e=Zf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function vd(t,e,n,r){return r!==null&&Sx(r),Da(e,t.child,null,n),t=Lx(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function kj(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Sm(Error(q(422))),vd(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Zf({mode:"visible",children:r.children},s,0,null),i=io(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Da(e,t.child,null,o),e.child.memoizedState=Jg(o),e.memoizedState=Yg,i);if(!(e.mode&1))return vd(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(q(419)),r=Sm(i,r,void 0),vd(t,e,o,r)}if(a=(o&t.childLanes)!==0,mn||a){if(r=Lt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,os(t,s),hr(r,t,s,-1))}return Wx(),r=Sm(Error(q(421))),vd(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Gj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Nn=ri(s.nextSibling),Mn=e,st=!0,lr=null,t!==null&&(Wn[Hn++]=qr,Wn[Hn++]=Kr,Wn[Hn++]=ho,qr=t.id,Kr=t.overflow,ho=e),e=Lx(e,r.children),e.flags|=4096,e)}function Sw(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Gg(t.return,e,n)}function Am(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function eA(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(an(t,e,r.children,n),r=ot.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sw(t,n,e);else if(t.tag===19)Sw(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Ye(ot,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&qh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Am(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&qh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Am(e,!0,n,null,i);break;case"together":Am(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ih(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function as(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),po|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=ai(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=ai(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function jj(t,e,n){switch(e.tag){case 3:XS(e),ja();break;case 5:AS(e);break;case 1:wn(e.type)&&zh(e);break;case 4:kx(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Ye(Gh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Ye(ot,ot.current&1),e.flags|=128,null):n&e.child.childLanes?ZS(t,e,n):(Ye(ot,ot.current&1),t=as(t,e,n),t!==null?t.sibling:null);Ye(ot,ot.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return eA(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Ye(ot,ot.current),r)break;return null;case 22:case 23:return e.lanes=0,YS(t,e,n)}return as(t,e,n)}var tA,Xg,nA,rA;tA=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xg=function(){};nA=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,Zi(Nr.current);var i=null;switch(n){case"input":s=_g(t,s),r=_g(t,r),i=[];break;case"select":s=dt({},s,{value:void 0}),r=dt({},r,{value:void 0}),i=[];break;case"textarea":s=Eg(t,s),r=Eg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Lh)}Sg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Oc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var c=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Oc.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&et("scroll",t),i||a===c||(i=[])):(i=i||[]).push(d,c))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};rA=function(t,e,n,r){n!==r&&(e.flags|=4)};function Ql(t,e){if(!st)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function Dj(t,e,n){var r=e.pendingProps;switch(Tx(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return wn(e.type)&&Fh(),Qt(e),null;case 3:return r=e.stateNode,Na(),nt(_n),nt(rn),Dx(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(yd(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,lr!==null&&(oy(lr),lr=null))),Xg(t,e),Qt(e),null;case 5:jx(e);var s=Zi(Yc.current);if(n=e.type,t!==null&&e.stateNode!=null)nA(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return Qt(e),null}if(t=Zi(Nr.current),yd(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Pr]=e,r[Kc]=i,t=(e.mode&1)!==0,n){case"dialog":et("cancel",r),et("close",r);break;case"iframe":case"object":case"embed":et("load",r);break;case"video":case"audio":for(s=0;s<ac.length;s++)et(ac[s],r);break;case"source":et("error",r);break;case"img":case"image":case"link":et("error",r),et("load",r);break;case"details":et("toggle",r);break;case"input":N_(r,i),et("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},et("invalid",r);break;case"textarea":M_(r,i),et("invalid",r)}Sg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&gd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&gd(r.textContent,a,t),s=["children",""+a]):Oc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&et("scroll",r)}switch(n){case"input":ld(r),$_(r,i,!0);break;case"textarea":ld(r),V_(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Lh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=kT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Pr]=e,t[Kc]=r,tA(t,e,!1,!1),e.stateNode=t;e:{switch(o=Ag(n,r),n){case"dialog":et("cancel",t),et("close",t),s=r;break;case"iframe":case"object":case"embed":et("load",t),s=r;break;case"video":case"audio":for(s=0;s<ac.length;s++)et(ac[s],t);s=r;break;case"source":et("error",t),s=r;break;case"img":case"image":case"link":et("error",t),et("load",t),s=r;break;case"details":et("toggle",t),s=r;break;case"input":N_(t,r),s=_g(t,r),et("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=dt({},r,{value:void 0}),et("invalid",t);break;case"textarea":M_(t,r),s=Eg(t,r),et("invalid",t);break;default:s=r}Sg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?NT(t,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&jT(t,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Lc(t,c):typeof c=="number"&&Lc(t,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Oc.hasOwnProperty(i)?c!=null&&i==="onScroll"&&et("scroll",t):c!=null&&cx(t,i,c,o))}switch(n){case"input":ld(t),$_(t,r,!1);break;case"textarea":ld(t),V_(t);break;case"option":r.value!=null&&t.setAttribute("value",""+gi(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?xa(t,!!r.multiple,i,!1):r.defaultValue!=null&&xa(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Lh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)rA(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=Zi(Yc.current),Zi(Nr.current),yd(e)){if(r=e.stateNode,n=e.memoizedProps,r[Pr]=e,(i=r.nodeValue!==n)&&(t=Mn,t!==null))switch(t.tag){case 3:gd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&gd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pr]=e,e.stateNode=r}return Qt(e),null;case 13:if(nt(ot),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(st&&Nn!==null&&e.mode&1&&!(e.flags&128))wS(),ja(),e.flags|=98560,i=!1;else if(i=yd(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[Pr]=e}else ja(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Qt(e),i=!1}else lr!==null&&(oy(lr),lr=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ot.current&1?kt===0&&(kt=3):Wx())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return Na(),Xg(t,e),t===null&&Hc(e.stateNode.containerInfo),Qt(e),null;case 10:return Px(e.type._context),Qt(e),null;case 17:return wn(e.type)&&Fh(),Qt(e),null;case 19:if(nt(ot),i=e.memoizedState,i===null)return Qt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Ql(i,!1);else{if(kt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=qh(t),o!==null){for(e.flags|=128,Ql(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Ye(ot,ot.current&1|2),e.child}t=t.sibling}i.tail!==null&&yt()>Ma&&(e.flags|=128,r=!0,Ql(i,!1),e.lanes=4194304)}else{if(!r)if(t=qh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ql(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!st)return Qt(e),null}else 2*yt()-i.renderingStartTime>Ma&&n!==1073741824&&(e.flags|=128,r=!0,Ql(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=yt(),e.sibling=null,n=ot.current,Ye(ot,r?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return Gx(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Rn&1073741824&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function Nj(t,e){switch(Tx(e),e.tag){case 1:return wn(e.type)&&Fh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Na(),nt(_n),nt(rn),Dx(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return jx(e),null;case 13:if(nt(ot),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));ja()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return nt(ot),null;case 4:return Na(),null;case 10:return Px(e.type._context),null;case 22:case 23:return Gx(),null;case 24:return null;default:return null}}var _d=!1,Zt=!1,$j=typeof WeakSet=="function"?WeakSet:Set,ne=null;function pa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ft(t,e,r)}else n.current=null}function Zg(t,e,n){try{n()}catch(r){ft(t,e,r)}}var Aw=!1;function Mj(t,e){if(Mg=Mh,t=lS(),Ix(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var _;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(c=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(_=f.firstChild)!==null;)m=f,f=_;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(c=o),(_=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=_}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Vg={focusedElem:t,selectionRange:n},Mh=!1,ne=e;ne!==null;)if(e=ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ne=t;else for(;ne!==null;){e=ne;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var A=y.memoizedProps,T=y.memoizedState,I=e.stateNode,v=I.getSnapshotBeforeUpdate(e.elementType===e.type?A:sr(e.type,A),T);I.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var w=e.stateNode.containerInfo;w.nodeType===1?w.textContent="":w.nodeType===9&&w.documentElement&&w.removeChild(w.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(R){ft(e,e.return,R)}if(t=e.sibling,t!==null){t.return=e.return,ne=t;break}ne=e.return}return y=Aw,Aw=!1,y}function Ic(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Zg(e,n,i)}s=s.next}while(s!==r)}}function Jf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function ey(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function sA(t){var e=t.alternate;e!==null&&(t.alternate=null,sA(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Pr],delete e[Kc],delete e[Fg],delete e[xj],delete e[vj])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function iA(t){return t.tag===5||t.tag===3||t.tag===4}function bw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||iA(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ty(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Lh));else if(r!==4&&(t=t.child,t!==null))for(ty(t,e,n),t=t.sibling;t!==null;)ty(t,e,n),t=t.sibling}function ny(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(ny(t,e,n),t=t.sibling;t!==null;)ny(t,e,n),t=t.sibling}var Ut=null,ir=!1;function js(t,e,n){for(n=n.child;n!==null;)oA(t,e,n),n=n.sibling}function oA(t,e,n){if(Dr&&typeof Dr.onCommitFiberUnmount=="function")try{Dr.onCommitFiberUnmount(Bf,n)}catch{}switch(n.tag){case 5:Zt||pa(n,e);case 6:var r=Ut,s=ir;Ut=null,js(t,e,n),Ut=r,ir=s,Ut!==null&&(ir?(t=Ut,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ut.removeChild(n.stateNode));break;case 18:Ut!==null&&(ir?(t=Ut,n=n.stateNode,t.nodeType===8?vm(t.parentNode,n):t.nodeType===1&&vm(t,n),Bc(t)):vm(Ut,n.stateNode));break;case 4:r=Ut,s=ir,Ut=n.stateNode.containerInfo,ir=!0,js(t,e,n),Ut=r,ir=s;break;case 0:case 11:case 14:case 15:if(!Zt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Zg(n,e,o),s=s.next}while(s!==r)}js(t,e,n);break;case 1:if(!Zt&&(pa(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ft(n,e,a)}js(t,e,n);break;case 21:js(t,e,n);break;case 22:n.mode&1?(Zt=(r=Zt)||n.memoizedState!==null,js(t,e,n),Zt=r):js(t,e,n);break;default:js(t,e,n)}}function Pw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new $j),e.forEach(function(r){var s=Wj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function tr(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ut=a.stateNode,ir=!1;break e;case 3:Ut=a.stateNode.containerInfo,ir=!0;break e;case 4:Ut=a.stateNode.containerInfo,ir=!0;break e}a=a.return}if(Ut===null)throw Error(q(160));oA(i,o,s),Ut=null,ir=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){ft(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)aA(e,t),e=e.sibling}function aA(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(tr(e,t),Er(t),r&4){try{Ic(3,t,t.return),Jf(3,t)}catch(A){ft(t,t.return,A)}try{Ic(5,t,t.return)}catch(A){ft(t,t.return,A)}}break;case 1:tr(e,t),Er(t),r&512&&n!==null&&pa(n,n.return);break;case 5:if(tr(e,t),Er(t),r&512&&n!==null&&pa(n,n.return),t.flags&32){var s=t.stateNode;try{Lc(s,"")}catch(A){ft(t,t.return,A)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&CT(s,i),Ag(a,o);var d=Ag(a,i);for(o=0;o<c.length;o+=2){var h=c[o],f=c[o+1];h==="style"?NT(s,f):h==="dangerouslySetInnerHTML"?jT(s,f):h==="children"?Lc(s,f):cx(s,h,f,d)}switch(a){case"input":wg(s,i);break;case"textarea":RT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var _=i.value;_!=null?xa(s,!!i.multiple,_,!1):m!==!!i.multiple&&(i.defaultValue!=null?xa(s,!!i.multiple,i.defaultValue,!0):xa(s,!!i.multiple,i.multiple?[]:"",!1))}s[Kc]=i}catch(A){ft(t,t.return,A)}}break;case 6:if(tr(e,t),Er(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(A){ft(t,t.return,A)}}break;case 3:if(tr(e,t),Er(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Bc(e.containerInfo)}catch(A){ft(t,t.return,A)}break;case 4:tr(e,t),Er(t);break;case 13:tr(e,t),Er(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Ux=yt())),r&4&&Pw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Zt=(d=Zt)||h,tr(e,t),Zt=d):tr(e,t),Er(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(ne=t,h=t.child;h!==null;){for(f=ne=h;ne!==null;){switch(m=ne,_=m.child,m.tag){case 0:case 11:case 14:case 15:Ic(4,m,m.return);break;case 1:pa(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(A){ft(r,n,A)}}break;case 5:pa(m,m.return);break;case 22:if(m.memoizedState!==null){Rw(f);continue}}_!==null?(_.return=m,ne=_):Rw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,c=f.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=DT("display",o))}catch(A){ft(t,t.return,A)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(A){ft(t,t.return,A)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:tr(e,t),Er(t),r&4&&Pw(t);break;case 21:break;default:tr(e,t),Er(t)}}function Er(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(iA(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Lc(s,""),r.flags&=-33);var i=bw(t);ny(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=bw(t);ty(t,a,o);break;default:throw Error(q(161))}}catch(c){ft(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Vj(t,e,n){ne=t,lA(t)}function lA(t,e,n){for(var r=(t.mode&1)!==0;ne!==null;){var s=ne,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||_d;if(!o){var a=s.alternate,c=a!==null&&a.memoizedState!==null||Zt;a=_d;var d=Zt;if(_d=o,(Zt=c)&&!d)for(ne=s;ne!==null;)o=ne,c=o.child,o.tag===22&&o.memoizedState!==null?kw(s):c!==null?(c.return=o,ne=c):kw(s);for(;i!==null;)ne=i,lA(i),i=i.sibling;ne=s,_d=a,Zt=d}Cw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,ne=i):Cw(t)}}function Cw(t){for(;ne!==null;){var e=ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Zt||Jf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Zt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:sr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&fw(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}fw(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Bc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}Zt||e.flags&512&&ey(e)}catch(m){ft(e,e.return,m)}}if(e===t){ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,ne=n;break}ne=e.return}}function Rw(t){for(;ne!==null;){var e=ne;if(e===t){ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ne=n;break}ne=e.return}}function kw(t){for(;ne!==null;){var e=ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Jf(4,e)}catch(c){ft(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(c){ft(e,s,c)}}var i=e.return;try{ey(e)}catch(c){ft(e,i,c)}break;case 5:var o=e.return;try{ey(e)}catch(c){ft(e,o,c)}}}catch(c){ft(e,e.return,c)}if(e===t){ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ne=a;break}ne=e.return}}var Oj=Math.ceil,Yh=fs.ReactCurrentDispatcher,Fx=fs.ReactCurrentOwner,Kn=fs.ReactCurrentBatchConfig,je=0,Lt=null,At=null,Wt=0,Rn=0,ma=Ei(0),kt=0,eu=null,po=0,Xf=0,zx=0,Ec=null,pn=null,Ux=0,Ma=1/0,Ur=null,Jh=!1,ry=null,ii=null,wd=!1,Ks=null,Xh=0,Tc=0,sy=null,oh=-1,ah=0;function dn(){return je&6?yt():oh!==-1?oh:oh=yt()}function oi(t){return t.mode&1?je&2&&Wt!==0?Wt&-Wt:wj.transition!==null?(ah===0&&(ah=HT()),ah):(t=Ue,t!==0||(t=window.event,t=t===void 0?16:ZT(t.type)),t):1}function hr(t,e,n,r){if(50<Tc)throw Tc=0,sy=null,Error(q(185));Iu(t,n,r),(!(je&2)||t!==Lt)&&(t===Lt&&(!(je&2)&&(Xf|=n),kt===4&&Us(t,Wt)),In(t,r),n===1&&je===0&&!(e.mode&1)&&(Ma=yt()+500,Kf&&Ti()))}function In(t,e){var n=t.callbackNode;w2(t,e);var r=$h(t,t===Lt?Wt:0);if(r===0)n!==null&&F_(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&F_(n),e===1)t.tag===0?_j(jw.bind(null,t)):xS(jw.bind(null,t)),gj(function(){!(je&6)&&Ti()}),n=null;else{switch(qT(r)){case 1:n=px;break;case 4:n=GT;break;case 16:n=Nh;break;case 536870912:n=WT;break;default:n=Nh}n=gA(n,cA.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function cA(t,e){if(oh=-1,ah=0,je&6)throw Error(q(327));var n=t.callbackNode;if(Ea()&&t.callbackNode!==n)return null;var r=$h(t,t===Lt?Wt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Zh(t,r);else{e=r;var s=je;je|=2;var i=dA();(Lt!==t||Wt!==e)&&(Ur=null,Ma=yt()+500,so(t,e));do try{zj();break}catch(a){uA(t,a)}while(!0);bx(),Yh.current=i,je=s,At!==null?e=0:(Lt=null,Wt=0,e=kt)}if(e!==0){if(e===2&&(s=kg(t),s!==0&&(r=s,e=iy(t,s))),e===1)throw n=eu,so(t,0),Us(t,r),In(t,yt()),n;if(e===6)Us(t,r);else{if(s=t.current.alternate,!(r&30)&&!Lj(s)&&(e=Zh(t,r),e===2&&(i=kg(t),i!==0&&(r=i,e=iy(t,i))),e===1))throw n=eu,so(t,0),Us(t,r),In(t,yt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Bi(t,pn,Ur);break;case 3:if(Us(t,r),(r&130023424)===r&&(e=Ux+500-yt(),10<e)){if($h(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){dn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Lg(Bi.bind(null,t,pn,Ur),e);break}Bi(t,pn,Ur);break;case 4:if(Us(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-dr(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=yt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Oj(r/1960))-r,10<r){t.timeoutHandle=Lg(Bi.bind(null,t,pn,Ur),r);break}Bi(t,pn,Ur);break;case 5:Bi(t,pn,Ur);break;default:throw Error(q(329))}}}return In(t,yt()),t.callbackNode===n?cA.bind(null,t):null}function iy(t,e){var n=Ec;return t.current.memoizedState.isDehydrated&&(so(t,e).flags|=256),t=Zh(t,e),t!==2&&(e=pn,pn=n,e!==null&&oy(e)),t}function oy(t){pn===null?pn=t:pn.push.apply(pn,t)}function Lj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!mr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Us(t,e){for(e&=~zx,e&=~Xf,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-dr(e),r=1<<n;t[n]=-1,e&=~r}}function jw(t){if(je&6)throw Error(q(327));Ea();var e=$h(t,0);if(!(e&1))return In(t,yt()),null;var n=Zh(t,e);if(t.tag!==0&&n===2){var r=kg(t);r!==0&&(e=r,n=iy(t,r))}if(n===1)throw n=eu,so(t,0),Us(t,e),In(t,yt()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Bi(t,pn,Ur),In(t,yt()),null}function Bx(t,e){var n=je;je|=1;try{return t(e)}finally{je=n,je===0&&(Ma=yt()+500,Kf&&Ti())}}function mo(t){Ks!==null&&Ks.tag===0&&!(je&6)&&Ea();var e=je;je|=1;var n=Kn.transition,r=Ue;try{if(Kn.transition=null,Ue=1,t)return t()}finally{Ue=r,Kn.transition=n,je=e,!(je&6)&&Ti()}}function Gx(){Rn=ma.current,nt(ma)}function so(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,mj(n)),At!==null)for(n=At.return;n!==null;){var r=n;switch(Tx(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Fh();break;case 3:Na(),nt(_n),nt(rn),Dx();break;case 5:jx(r);break;case 4:Na();break;case 13:nt(ot);break;case 19:nt(ot);break;case 10:Px(r.type._context);break;case 22:case 23:Gx()}n=n.return}if(Lt=t,At=t=ai(t.current,null),Wt=Rn=e,kt=0,eu=null,zx=Xf=po=0,pn=Ec=null,Xi!==null){for(e=0;e<Xi.length;e++)if(n=Xi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Xi=null}return t}function uA(t,e){do{var n=At;try{if(bx(),rh.current=Qh,Kh){for(var r=ut.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Kh=!1}if(fo=0,Mt=Ct=ut=null,wc=!1,Jc=0,Fx.current=null,n===null||n.return===null){kt=1,eu=e,At=null;break}e:{var i=t,o=n.return,a=n,c=e;if(e=Wt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var _=vw(o);if(_!==null){_.flags&=-257,_w(_,o,a,i,e),_.mode&1&&xw(i,d,e),e=_,c=d;var y=e.updateQueue;if(y===null){var A=new Set;A.add(c),e.updateQueue=A}else y.add(c);break e}else{if(!(e&1)){xw(i,d,e),Wx();break e}c=Error(q(426))}}else if(st&&a.mode&1){var T=vw(o);if(T!==null){!(T.flags&65536)&&(T.flags|=256),_w(T,o,a,i,e),Sx($a(c,a));break e}}i=c=$a(c,a),kt!==4&&(kt=2),Ec===null?Ec=[i]:Ec.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=qS(i,c,e);hw(i,I);break e;case 1:a=c;var v=i.type,w=i.stateNode;if(!(i.flags&128)&&(typeof v.getDerivedStateFromError=="function"||w!==null&&typeof w.componentDidCatch=="function"&&(ii===null||!ii.has(w)))){i.flags|=65536,e&=-e,i.lanes|=e;var R=KS(i,a,e);hw(i,R);break e}}i=i.return}while(i!==null)}fA(n)}catch(N){e=N,At===n&&n!==null&&(At=n=n.return);continue}break}while(!0)}function dA(){var t=Yh.current;return Yh.current=Qh,t===null?Qh:t}function Wx(){(kt===0||kt===3||kt===2)&&(kt=4),Lt===null||!(po&268435455)&&!(Xf&268435455)||Us(Lt,Wt)}function Zh(t,e){var n=je;je|=2;var r=dA();(Lt!==t||Wt!==e)&&(Ur=null,so(t,e));do try{Fj();break}catch(s){uA(t,s)}while(!0);if(bx(),je=n,Yh.current=r,At!==null)throw Error(q(261));return Lt=null,Wt=0,kt}function Fj(){for(;At!==null;)hA(At)}function zj(){for(;At!==null&&!h2();)hA(At)}function hA(t){var e=mA(t.alternate,t,Rn);t.memoizedProps=t.pendingProps,e===null?fA(t):At=e,Fx.current=null}function fA(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Nj(n,e),n!==null){n.flags&=32767,At=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{kt=6,At=null;return}}else if(n=Dj(n,e,Rn),n!==null){At=n;return}if(e=e.sibling,e!==null){At=e;return}At=e=t}while(e!==null);kt===0&&(kt=5)}function Bi(t,e,n){var r=Ue,s=Kn.transition;try{Kn.transition=null,Ue=1,Uj(t,e,n,r)}finally{Kn.transition=s,Ue=r}return null}function Uj(t,e,n,r){do Ea();while(Ks!==null);if(je&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(I2(t,i),t===Lt&&(At=Lt=null,Wt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||wd||(wd=!0,gA(Nh,function(){return Ea(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Kn.transition,Kn.transition=null;var o=Ue;Ue=1;var a=je;je|=4,Fx.current=null,Mj(t,n),aA(n,t),lj(Vg),Mh=!!Mg,Vg=Mg=null,t.current=n,Vj(n),f2(),je=a,Ue=o,Kn.transition=i}else t.current=n;if(wd&&(wd=!1,Ks=t,Xh=s),i=t.pendingLanes,i===0&&(ii=null),g2(n.stateNode),In(t,yt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Jh)throw Jh=!1,t=ry,ry=null,t;return Xh&1&&t.tag!==0&&Ea(),i=t.pendingLanes,i&1?t===sy?Tc++:(Tc=0,sy=t):Tc=0,Ti(),null}function Ea(){if(Ks!==null){var t=qT(Xh),e=Kn.transition,n=Ue;try{if(Kn.transition=null,Ue=16>t?16:t,Ks===null)var r=!1;else{if(t=Ks,Ks=null,Xh=0,je&6)throw Error(q(331));var s=je;for(je|=4,ne=t.current;ne!==null;){var i=ne,o=i.child;if(ne.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(ne=d;ne!==null;){var h=ne;switch(h.tag){case 0:case 11:case 15:Ic(8,h,i)}var f=h.child;if(f!==null)f.return=h,ne=f;else for(;ne!==null;){h=ne;var m=h.sibling,_=h.return;if(sA(h),h===d){ne=null;break}if(m!==null){m.return=_,ne=m;break}ne=_}}}var y=i.alternate;if(y!==null){var A=y.child;if(A!==null){y.child=null;do{var T=A.sibling;A.sibling=null,A=T}while(A!==null)}}ne=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,ne=o;else e:for(;ne!==null;){if(i=ne,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Ic(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,ne=I;break e}ne=i.return}}var v=t.current;for(ne=v;ne!==null;){o=ne;var w=o.child;if(o.subtreeFlags&2064&&w!==null)w.return=o,ne=w;else e:for(o=v;ne!==null;){if(a=ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Jf(9,a)}}catch(N){ft(a,a.return,N)}if(a===o){ne=null;break e}var R=a.sibling;if(R!==null){R.return=a.return,ne=R;break e}ne=a.return}}if(je=s,Ti(),Dr&&typeof Dr.onPostCommitFiberRoot=="function")try{Dr.onPostCommitFiberRoot(Bf,t)}catch{}r=!0}return r}finally{Ue=n,Kn.transition=e}}return!1}function Dw(t,e,n){e=$a(n,e),e=qS(t,e,1),t=si(t,e,1),e=dn(),t!==null&&(Iu(t,1,e),In(t,e))}function ft(t,e,n){if(t.tag===3)Dw(t,t,n);else for(;e!==null;){if(e.tag===3){Dw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ii===null||!ii.has(r))){t=$a(n,t),t=KS(e,t,1),e=si(e,t,1),t=dn(),e!==null&&(Iu(e,1,t),In(e,t));break}}e=e.return}}function Bj(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=dn(),t.pingedLanes|=t.suspendedLanes&n,Lt===t&&(Wt&n)===n&&(kt===4||kt===3&&(Wt&130023424)===Wt&&500>yt()-Ux?so(t,0):zx|=n),In(t,e)}function pA(t,e){e===0&&(t.mode&1?(e=dd,dd<<=1,!(dd&130023424)&&(dd=4194304)):e=1);var n=dn();t=os(t,e),t!==null&&(Iu(t,e,n),In(t,n))}function Gj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),pA(t,n)}function Wj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),pA(t,n)}var mA;mA=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||_n.current)mn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return mn=!1,jj(t,e,n);mn=!!(t.flags&131072)}else mn=!1,st&&e.flags&1048576&&vS(e,Bh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;ih(t,e),t=e.pendingProps;var s=ka(e,rn.current);Ia(e,n),s=$x(null,e,r,t,s,n);var i=Mx();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,wn(r)?(i=!0,zh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Rx(e),s.updater=Yf,e.stateNode=s,s._reactInternals=e,Hg(e,r,t,n),e=Qg(null,e,r,!0,i,n)):(e.tag=0,st&&i&&Ex(e),an(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(ih(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=qj(r),t=sr(r,t),s){case 0:e=Kg(null,e,r,t,n);break e;case 1:e=Ew(null,e,r,t,n);break e;case 11:e=ww(null,e,r,t,n);break e;case 14:e=Iw(null,e,r,sr(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),Kg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),Ew(t,e,r,s,n);case 3:e:{if(XS(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,SS(t,e),Hh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=$a(Error(q(423)),e),e=Tw(t,e,r,n,s);break e}else if(r!==s){s=$a(Error(q(424)),e),e=Tw(t,e,r,n,s);break e}else for(Nn=ri(e.stateNode.containerInfo.firstChild),Mn=e,st=!0,lr=null,n=ES(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ja(),r===s){e=as(t,e,n);break e}an(t,e,r,n)}e=e.child}return e;case 5:return AS(e),t===null&&Bg(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Og(r,s)?o=null:i!==null&&Og(r,i)&&(e.flags|=32),JS(t,e),an(t,e,o,n),e.child;case 6:return t===null&&Bg(e),null;case 13:return ZS(t,e,n);case 4:return kx(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Da(e,null,r,n):an(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),ww(t,e,r,s,n);case 7:return an(t,e,e.pendingProps,n),e.child;case 8:return an(t,e,e.pendingProps.children,n),e.child;case 12:return an(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Ye(Gh,r._currentValue),r._currentValue=o,i!==null)if(mr(i.value,o)){if(i.children===s.children&&!_n.current){e=as(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=Xr(-1,n&-n),c.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Gg(i.return,n,e),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(q(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Gg(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}an(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,Ia(e,n),s=Yn(s),r=r(s),e.flags|=1,an(t,e,r,n),e.child;case 14:return r=e.type,s=sr(r,e.pendingProps),s=sr(r.type,s),Iw(t,e,r,s,n);case 15:return QS(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),ih(t,e),e.tag=1,wn(r)?(t=!0,zh(e)):t=!1,Ia(e,n),HS(e,r,s),Hg(e,r,s,n),Qg(null,e,r,!0,t,n);case 19:return eA(t,e,n);case 22:return YS(t,e,n)}throw Error(q(156,e.tag))};function gA(t,e){return BT(t,e)}function Hj(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,r){return new Hj(t,e,n,r)}function Hx(t){return t=t.prototype,!(!t||!t.isReactComponent)}function qj(t){if(typeof t=="function")return Hx(t)?1:0;if(t!=null){if(t=t.$$typeof,t===dx)return 11;if(t===hx)return 14}return 2}function ai(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function lh(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Hx(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ia:return io(n.children,s,i,e);case ux:o=8,s|=8;break;case gg:return t=qn(12,n,e,s|2),t.elementType=gg,t.lanes=i,t;case yg:return t=qn(13,n,e,s),t.elementType=yg,t.lanes=i,t;case xg:return t=qn(19,n,e,s),t.elementType=xg,t.lanes=i,t;case AT:return Zf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case TT:o=10;break e;case ST:o=9;break e;case dx:o=11;break e;case hx:o=14;break e;case Os:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=qn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function io(t,e,n,r){return t=qn(7,t,r,e),t.lanes=n,t}function Zf(t,e,n,r){return t=qn(22,t,r,e),t.elementType=AT,t.lanes=n,t.stateNode={isHidden:!1},t}function bm(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function Pm(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Kj(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=lm(0),this.expirationTimes=lm(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lm(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function qx(t,e,n,r,s,i,o,a,c){return t=new Kj(t,e,n,a,c),e===1?(e=1,i===!0&&(e|=8)):e=0,i=qn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Rx(i),t}function Qj(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sa,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function yA(t){if(!t)return yi;t=t._reactInternals;e:{if(jo(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(wn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(wn(n))return yS(t,n,e)}return e}function xA(t,e,n,r,s,i,o,a,c){return t=qx(n,r,!0,t,s,i,o,a,c),t.context=yA(null),n=t.current,r=dn(),s=oi(n),i=Xr(r,s),i.callback=e??null,si(n,i,s),t.current.lanes=s,Iu(t,s,r),In(t,r),t}function ep(t,e,n,r){var s=e.current,i=dn(),o=oi(s);return n=yA(n),e.context===null?e.context=n:e.pendingContext=n,e=Xr(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=si(s,e,o),t!==null&&(hr(t,s,o,i),nh(t,s,o)),o}function ef(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Nw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Kx(t,e){Nw(t,e),(t=t.alternate)&&Nw(t,e)}function Yj(){return null}var vA=typeof reportError=="function"?reportError:function(t){console.error(t)};function Qx(t){this._internalRoot=t}tp.prototype.render=Qx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));ep(t,e,null,null)};tp.prototype.unmount=Qx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;mo(function(){ep(null,t,null,null)}),e[is]=null}};function tp(t){this._internalRoot=t}tp.prototype.unstable_scheduleHydration=function(t){if(t){var e=YT();t={blockedOn:null,target:t,priority:e};for(var n=0;n<zs.length&&e!==0&&e<zs[n].priority;n++);zs.splice(n,0,t),n===0&&XT(t)}};function Yx(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function np(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function $w(){}function Jj(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=ef(o);i.call(d)}}var o=xA(e,r,t,0,null,!1,!1,"",$w);return t._reactRootContainer=o,t[is]=o.current,Hc(t.nodeType===8?t.parentNode:t),mo(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=ef(c);a.call(d)}}var c=qx(t,0,!1,null,null,!1,!1,"",$w);return t._reactRootContainer=c,t[is]=c.current,Hc(t.nodeType===8?t.parentNode:t),mo(function(){ep(e,c,n,r)}),c}function rp(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var c=ef(o);a.call(c)}}ep(e,o,t,s)}else o=Jj(n,e,t,s,r);return ef(o)}KT=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=oc(e.pendingLanes);n!==0&&(mx(e,n|1),In(e,yt()),!(je&6)&&(Ma=yt()+500,Ti()))}break;case 13:mo(function(){var r=os(t,1);if(r!==null){var s=dn();hr(r,t,1,s)}}),Kx(t,1)}};gx=function(t){if(t.tag===13){var e=os(t,134217728);if(e!==null){var n=dn();hr(e,t,134217728,n)}Kx(t,134217728)}};QT=function(t){if(t.tag===13){var e=oi(t),n=os(t,e);if(n!==null){var r=dn();hr(n,t,e,r)}Kx(t,e)}};YT=function(){return Ue};JT=function(t,e){var n=Ue;try{return Ue=t,e()}finally{Ue=n}};Pg=function(t,e,n){switch(e){case"input":if(wg(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=qf(r);if(!s)throw Error(q(90));PT(r),wg(r,s)}}}break;case"textarea":RT(t,n);break;case"select":e=n.value,e!=null&&xa(t,!!n.multiple,e,!1)}};VT=Bx;OT=mo;var Xj={usingClientEntryPoint:!1,Events:[Tu,ca,qf,$T,MT,Bx]},Yl={findFiberByHostInstance:Ji,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Zj={bundleType:Yl.bundleType,version:Yl.version,rendererPackageName:Yl.rendererPackageName,rendererConfig:Yl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=zT(t),t===null?null:t.stateNode},findFiberByHostInstance:Yl.findFiberByHostInstance||Yj,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Id=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Id.isDisabled&&Id.supportsFiber)try{Bf=Id.inject(Zj),Dr=Id}catch{}}Fn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xj;Fn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Yx(e))throw Error(q(200));return Qj(t,e,null,n)};Fn.createRoot=function(t,e){if(!Yx(t))throw Error(q(299));var n=!1,r="",s=vA;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=qx(t,1,!1,null,null,n,!1,r,s),t[is]=e.current,Hc(t.nodeType===8?t.parentNode:t),new Qx(e)};Fn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=zT(e),t=t===null?null:t.stateNode,t};Fn.flushSync=function(t){return mo(t)};Fn.hydrate=function(t,e,n){if(!np(e))throw Error(q(200));return rp(null,t,e,!0,n)};Fn.hydrateRoot=function(t,e,n){if(!Yx(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=vA;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=xA(e,null,t,1,n??null,s,!1,i,o),t[is]=e.current,Hc(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new tp(e)};Fn.render=function(t,e,n){if(!np(e))throw Error(q(200));return rp(null,t,e,!1,n)};Fn.unmountComponentAtNode=function(t){if(!np(t))throw Error(q(40));return t._reactRootContainer?(mo(function(){rp(null,null,t,!1,function(){t._reactRootContainer=null,t[is]=null})}),!0):!1};Fn.unstable_batchedUpdates=Bx;Fn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!np(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return rp(t,e,n,!1,r)};Fn.version="18.3.1-next-f1338f8080-20240426";function _A(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_A)}catch(t){console.error(t)}}_A(),_T.exports=Fn;var eD=_T.exports,Mw=eD;pg.createRoot=Mw.createRoot,pg.hydrateRoot=Mw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function tu(){return tu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},tu.apply(this,arguments)}var Qs;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Qs||(Qs={}));const Vw="popstate";function tD(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return ay("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:tf(s)}return rD(e,n,null,t)}function vt(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Jx(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function nD(){return Math.random().toString(36).substr(2,8)}function Ow(t,e){return{usr:t.state,key:t.key,idx:e}}function ay(t,e,n,r){return n===void 0&&(n=null),tu({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?dl(e):e,{state:n,key:e&&e.key||r||nD()})}function tf(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function dl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function rD(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Qs.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(tu({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Qs.Pop;let T=h(),I=T==null?null:T-d;d=T,c&&c({action:a,location:A.location,delta:I})}function m(T,I){a=Qs.Push;let v=ay(A.location,T,I);d=h()+1;let w=Ow(v,d),R=A.createHref(v);try{o.pushState(w,"",R)}catch(N){if(N instanceof DOMException&&N.name==="DataCloneError")throw N;s.location.assign(R)}i&&c&&c({action:a,location:A.location,delta:1})}function _(T,I){a=Qs.Replace;let v=ay(A.location,T,I);d=h();let w=Ow(v,d),R=A.createHref(v);o.replaceState(w,"",R),i&&c&&c({action:a,location:A.location,delta:0})}function y(T){let I=s.location.origin!=="null"?s.location.origin:s.location.href,v=typeof T=="string"?T:tf(T);return v=v.replace(/ $/,"%20"),vt(I,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,I)}let A={get action(){return a},get location(){return t(s,o)},listen(T){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(Vw,f),c=T,()=>{s.removeEventListener(Vw,f),c=null}},createHref(T){return e(s,T)},createURL:y,encodeLocation(T){let I=y(T);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:_,go(T){return o.go(T)}};return A}var Lw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Lw||(Lw={}));function sD(t,e,n){return n===void 0&&(n="/"),iD(t,e,n)}function iD(t,e,n,r){let s=typeof e=="string"?dl(e):e,i=Xx(s.pathname||"/",n);if(i==null)return null;let o=wA(t);oD(o);let a=null;for(let c=0;a==null&&c<o.length;++c){let d=xD(i);a=mD(o[c],d)}return a}function wA(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let c={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};c.relativePath.startsWith("/")&&(vt(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=li([r,c.relativePath]),h=n.concat(c);i.children&&i.children.length>0&&(vt(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),wA(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:fD(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let c of IA(i.path))s(i,o,c)}),e}function IA(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=IA(r.join("/")),a=[];return a.push(...o.map(c=>c===""?i:[i,c].join("/"))),s&&a.push(...o),a.map(c=>t.startsWith("/")&&c===""?"/":c)}function oD(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:pD(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const aD=/^:[\w-]+$/,lD=3,cD=2,uD=1,dD=10,hD=-2,Fw=t=>t==="*";function fD(t,e){let n=t.split("/"),r=n.length;return n.some(Fw)&&(r+=hD),e&&(r+=cD),n.filter(s=>!Fw(s)).reduce((s,i)=>s+(aD.test(i)?lD:i===""?uD:dD),r)}function pD(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function mD(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=gD({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:li([i,f.pathname]),pathnameBase:ED(li([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=li([i,f.pathnameBase]))}return o}function gD(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=yD(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:_}=h;if(m==="*"){let A=a[f]||"";o=i.slice(0,i.length-A.length).replace(/(.)\/+$/,"$1")}const y=a[f];return _&&!y?d[m]=void 0:d[m]=(y||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function yD(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Jx(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function xD(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Jx(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Xx(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const vD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,_D=t=>vD.test(t);function wD(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?dl(t):t,i;if(n)if(_D(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Jx(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=zw(n.substring(1),"/"):i=zw(n,e)}else i=e;return{pathname:i,search:TD(r),hash:SD(s)}}function zw(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Cm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function ID(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Zx(t,e){let n=ID(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function ev(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=dl(t):(s=tu({},t),vt(!s.pathname||!s.pathname.includes("?"),Cm("?","pathname","search",s)),vt(!s.pathname||!s.pathname.includes("#"),Cm("#","pathname","hash",s)),vt(!s.search||!s.search.includes("#"),Cm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let c=wD(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const li=t=>t.join("/").replace(/\/\/+/g,"/"),ED=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),TD=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,SD=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function AD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const EA=["post","put","patch","delete"];new Set(EA);const bD=["get",...EA];new Set(bD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function nu(){return nu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},nu.apply(this,arguments)}const tv=M.createContext(null),PD=M.createContext(null),Si=M.createContext(null),Au=M.createContext(null),ps=M.createContext({outlet:null,matches:[],isDataRoute:!1}),TA=M.createContext(null);function CD(t,e){let{relative:n}=e===void 0?{}:e;hl()||vt(!1);let{basename:r,navigator:s}=M.useContext(Si),{hash:i,pathname:o,search:a}=AA(t,{relative:n}),c=o;return r!=="/"&&(c=o==="/"?r:li([r,o])),s.createHref({pathname:c,search:a,hash:i})}function hl(){return M.useContext(Au)!=null}function Do(){return hl()||vt(!1),M.useContext(Au).location}function RD(){return M.useContext(Au).navigationType}function SA(t){M.useContext(Si).static||M.useLayoutEffect(t)}function Ai(){let{isDataRoute:t}=M.useContext(ps);return t?BD():kD()}function kD(){hl()||vt(!1);let t=M.useContext(tv),{basename:e,future:n,navigator:r}=M.useContext(Si),{matches:s}=M.useContext(ps),{pathname:i}=Do(),o=JSON.stringify(Zx(s,n.v7_relativeSplatPath)),a=M.useRef(!1);return SA(()=>{a.current=!0}),M.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=ev(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:li([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function sp(){let{matches:t}=M.useContext(ps),e=t[t.length-1];return e?e.params:{}}function AA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=M.useContext(Si),{matches:s}=M.useContext(ps),{pathname:i}=Do(),o=JSON.stringify(Zx(s,r.v7_relativeSplatPath));return M.useMemo(()=>ev(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function jD(t,e){return DD(t,e)}function DD(t,e,n,r){hl()||vt(!1);let{navigator:s}=M.useContext(Si),{matches:i}=M.useContext(ps),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Do(),h;if(e){var f;let T=typeof e=="string"?dl(e):e;c==="/"||(f=T.pathname)!=null&&f.startsWith(c)||vt(!1),h=T}else h=d;let m=h.pathname||"/",_=m;if(c!=="/"){let T=c.replace(/^\//,"").split("/");_="/"+m.replace(/^\//,"").split("/").slice(T.length).join("/")}let y=sD(t,{pathname:_}),A=OD(y&&y.map(T=>Object.assign({},T,{params:Object.assign({},a,T.params),pathname:li([c,s.encodeLocation?s.encodeLocation(T.pathname).pathname:T.pathname]),pathnameBase:T.pathnameBase==="/"?c:li([c,s.encodeLocation?s.encodeLocation(T.pathnameBase).pathname:T.pathnameBase])})),i,n,r);return e&&A?M.createElement(Au.Provider,{value:{location:nu({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Qs.Pop}},A):A}function ND(){let t=UD(),e=AD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},e),n?M.createElement("pre",{style:s},n):null,null)}const $D=M.createElement(ND,null);class MD extends M.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?M.createElement(ps.Provider,{value:this.props.routeContext},M.createElement(TA.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function VD(t){let{routeContext:e,match:n,children:r}=t,s=M.useContext(tv);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),M.createElement(ps.Provider,{value:e},r)}function OD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||vt(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:_}=n,y=f.route.loader&&m[f.route.id]===void 0&&(!_||_[f.route.id]===void 0);if(f.route.lazy||y){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let _,y=!1,A=null,T=null;n&&(_=a&&f.route.id?a[f.route.id]:void 0,A=f.route.errorElement||$D,c&&(d<0&&m===0?(GD("route-fallback"),y=!0,T=null):d===m&&(y=!0,T=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),v=()=>{let w;return _?w=A:y?w=T:f.route.Component?w=M.createElement(f.route.Component,null):f.route.element?w=f.route.element:w=h,M.createElement(VD,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:w})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?M.createElement(MD,{location:n.location,revalidation:n.revalidation,component:A,error:_,children:v(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):v()},null)}var bA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(bA||{}),PA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(PA||{});function LD(t){let e=M.useContext(tv);return e||vt(!1),e}function FD(t){let e=M.useContext(PD);return e||vt(!1),e}function zD(t){let e=M.useContext(ps);return e||vt(!1),e}function CA(t){let e=zD(),n=e.matches[e.matches.length-1];return n.route.id||vt(!1),n.route.id}function UD(){var t;let e=M.useContext(TA),n=FD(),r=CA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function BD(){let{router:t}=LD(bA.UseNavigateStable),e=CA(PA.UseNavigateStable),n=M.useRef(!1);return SA(()=>{n.current=!0}),M.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,nu({fromRouteId:e},i)))},[t,e])}const Uw={};function GD(t,e,n){Uw[t]||(Uw[t]=!0)}function WD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function HD(t){let{to:e,replace:n,state:r,relative:s}=t;hl()||vt(!1);let{future:i,static:o}=M.useContext(Si),{matches:a}=M.useContext(ps),{pathname:c}=Do(),d=Ai(),h=ev(e,Zx(a,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(h);return M.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function on(t){vt(!1)}function qD(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Qs.Pop,navigator:i,static:o=!1,future:a}=t;hl()&&vt(!1);let c=e.replace(/^\/*/,"/"),d=M.useMemo(()=>({basename:c,navigator:i,static:o,future:nu({v7_relativeSplatPath:!1},a)}),[c,a,i,o]);typeof r=="string"&&(r=dl(r));let{pathname:h="/",search:f="",hash:m="",state:_=null,key:y="default"}=r,A=M.useMemo(()=>{let T=Xx(h,c);return T==null?null:{location:{pathname:T,search:f,hash:m,state:_,key:y},navigationType:s}},[c,h,f,m,_,y,s]);return A==null?null:M.createElement(Si.Provider,{value:d},M.createElement(Au.Provider,{children:n,value:A}))}function KD(t){let{children:e,location:n}=t;return jD(ly(e),n)}new Promise(()=>{});function ly(t,e){e===void 0&&(e=[]);let n=[];return M.Children.forEach(t,(r,s)=>{if(!M.isValidElement(r))return;let i=[...e,s];if(r.type===M.Fragment){n.push.apply(n,ly(r.props.children,i));return}r.type!==on&&vt(!1),!r.props.index||!r.props.children||vt(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=ly(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function cy(){return cy=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},cy.apply(this,arguments)}function QD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function YD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function JD(t,e){return t.button===0&&(!e||e==="_self")&&!YD(t)}const XD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],ZD="6";try{window.__reactRouterVersion=ZD}catch{}const eN="startTransition",Bw=Bk[eN];function tN(t){let{basename:e,children:n,future:r,window:s}=t,i=M.useRef();i.current==null&&(i.current=tD({window:s,v5Compat:!0}));let o=i.current,[a,c]=M.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=M.useCallback(f=>{d&&Bw?Bw(()=>c(f)):c(f)},[c,d]);return M.useLayoutEffect(()=>o.listen(h),[o,h]),M.useEffect(()=>WD(r),[r]),M.createElement(qD,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const nN=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",rN=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,sn=M.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:c,to:d,preventScrollReset:h,viewTransition:f}=e,m=QD(e,XD),{basename:_}=M.useContext(Si),y,A=!1;if(typeof d=="string"&&rN.test(d)&&(y=d,nN))try{let w=new URL(window.location.href),R=d.startsWith("//")?new URL(w.protocol+d):new URL(d),N=Xx(R.pathname,_);R.origin===w.origin&&N!=null?d=N+R.search+R.hash:A=!0}catch{}let T=CD(d,{relative:s}),I=sN(d,{replace:o,state:a,target:c,preventScrollReset:h,relative:s,viewTransition:f});function v(w){r&&r(w),w.defaultPrevented||I(w)}return M.createElement("a",cy({},m,{href:y||T,onClick:A||i?r:v,ref:n,target:c}))});var Gw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Gw||(Gw={}));var Ww;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Ww||(Ww={}));function sN(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,c=Ai(),d=Do(),h=AA(t,{relative:o});return M.useCallback(f=>{if(JD(f,n)){f.preventDefault();let m=r!==void 0?r:tf(d)===tf(h);c(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,c,h,r,s,n,t,i,o,a])}var Ot=function(){return Ot=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Ot.apply(this,arguments)};function Va(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var tt="-ms-",Sc="-moz-",Le="-webkit-",RA="comm",ip="rule",nv="decl",iN="@import",kA="@keyframes",oN="@layer",jA=Math.abs,rv=String.fromCharCode,uy=Object.assign;function aN(t,e){return Vt(t,0)^45?(((e<<2^Vt(t,0))<<2^Vt(t,1))<<2^Vt(t,2))<<2^Vt(t,3):0}function DA(t){return t.trim()}function Br(t,e){return(t=e.exec(t))?t[0]:t}function Ee(t,e,n){return t.replace(e,n)}function ch(t,e,n){return t.indexOf(e,n)}function Vt(t,e){return t.charCodeAt(e)|0}function Oa(t,e,n){return t.slice(e,n)}function Ar(t){return t.length}function NA(t){return t.length}function lc(t,e){return e.push(t),t}function lN(t,e){return t.map(e).join("")}function Hw(t,e){return t.filter(function(n){return!Br(n,e)})}var op=1,La=1,$A=0,Xn=0,St=0,fl="";function ap(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:op,column:La,length:o,return:"",siblings:a}}function Vs(t,e){return uy(ap("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Uo(t){for(;t.root;)t=Vs(t.root,{children:[t]});lc(t,t.siblings)}function cN(){return St}function uN(){return St=Xn>0?Vt(fl,--Xn):0,La--,St===10&&(La=1,op--),St}function fr(){return St=Xn<$A?Vt(fl,Xn++):0,La++,St===10&&(La=1,op++),St}function oo(){return Vt(fl,Xn)}function uh(){return Xn}function lp(t,e){return Oa(fl,t,e)}function dy(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function dN(t){return op=La=1,$A=Ar(fl=t),Xn=0,[]}function hN(t){return fl="",t}function Rm(t){return DA(lp(Xn-1,hy(t===91?t+2:t===40?t+1:t)))}function fN(t){for(;(St=oo())&&St<33;)fr();return dy(t)>2||dy(St)>3?"":" "}function pN(t,e){for(;--e&&fr()&&!(St<48||St>102||St>57&&St<65||St>70&&St<97););return lp(t,uh()+(e<6&&oo()==32&&fr()==32))}function hy(t){for(;fr();)switch(St){case t:return Xn;case 34:case 39:t!==34&&t!==39&&hy(St);break;case 40:t===41&&hy(t);break;case 92:fr();break}return Xn}function mN(t,e){for(;fr()&&t+St!==57;)if(t+St===84&&oo()===47)break;return"/*"+lp(e,Xn-1)+"*"+rv(t===47?t:fr())}function gN(t){for(;!dy(oo());)fr();return lp(t,Xn)}function yN(t){return hN(dh("",null,null,null,[""],t=dN(t),0,[0],t))}function dh(t,e,n,r,s,i,o,a,c){for(var d=0,h=0,f=o,m=0,_=0,y=0,A=1,T=1,I=1,v=0,w="",R=s,N=i,D=r,E=w;T;)switch(y=v,v=fr()){case 40:if(y!=108&&Vt(E,f-1)==58){ch(E+=Ee(Rm(v),"&","&\f"),"&\f",jA(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:E+=Rm(v);break;case 9:case 10:case 13:case 32:E+=fN(y);break;case 92:E+=pN(uh()-1,7);continue;case 47:switch(oo()){case 42:case 47:lc(xN(mN(fr(),uh()),e,n,c),c);break;default:E+="/"}break;case 123*A:a[d++]=Ar(E)*I;case 125*A:case 59:case 0:switch(v){case 0:case 125:T=0;case 59+h:I==-1&&(E=Ee(E,/\f/g,"")),_>0&&Ar(E)-f&&lc(_>32?Kw(E+";",r,n,f-1,c):Kw(Ee(E," ","")+";",r,n,f-2,c),c);break;case 59:E+=";";default:if(lc(D=qw(E,e,n,d,h,s,a,w,R=[],N=[],f,i),i),v===123)if(h===0)dh(E,e,D,D,R,i,f,a,N);else switch(m===99&&Vt(E,3)===110?100:m){case 100:case 108:case 109:case 115:dh(t,D,D,r&&lc(qw(t,D,D,0,0,s,a,w,s,R=[],f,N),N),s,N,f,a,r?R:N);break;default:dh(E,D,D,D,[""],N,0,a,N)}}d=h=_=0,A=I=1,w=E="",f=o;break;case 58:f=1+Ar(E),_=y;default:if(A<1){if(v==123)--A;else if(v==125&&A++==0&&uN()==125)continue}switch(E+=rv(v),v*A){case 38:I=h>0?1:(E+="\f",-1);break;case 44:a[d++]=(Ar(E)-1)*I,I=1;break;case 64:oo()===45&&(E+=Rm(fr())),m=oo(),h=f=Ar(w=E+=gN(uh())),v++;break;case 45:y===45&&Ar(E)==2&&(A=0)}}return i}function qw(t,e,n,r,s,i,o,a,c,d,h,f){for(var m=s-1,_=s===0?i:[""],y=NA(_),A=0,T=0,I=0;A<r;++A)for(var v=0,w=Oa(t,m+1,m=jA(T=o[A])),R=t;v<y;++v)(R=DA(T>0?_[v]+" "+w:Ee(w,/&\f/g,_[v])))&&(c[I++]=R);return ap(t,e,n,s===0?ip:a,c,d,h,f)}function xN(t,e,n,r){return ap(t,e,n,RA,rv(cN()),Oa(t,2,-2),0,r)}function Kw(t,e,n,r,s){return ap(t,e,n,nv,Oa(t,0,r),Oa(t,r+1,-1),r,s)}function MA(t,e,n){switch(aN(t,e)){case 5103:return Le+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Le+t+t;case 4789:return Sc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Le+t+Sc+t+tt+t+t;case 5936:switch(Vt(t,e+11)){case 114:return Le+t+tt+Ee(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Le+t+tt+Ee(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Le+t+tt+Ee(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Le+t+tt+t+t;case 6165:return Le+t+tt+"flex-"+t+t;case 5187:return Le+t+Ee(t,/(\w+).+(:[^]+)/,Le+"box-$1$2"+tt+"flex-$1$2")+t;case 5443:return Le+t+tt+"flex-item-"+Ee(t,/flex-|-self/g,"")+(Br(t,/flex-|baseline/)?"":tt+"grid-row-"+Ee(t,/flex-|-self/g,""))+t;case 4675:return Le+t+tt+"flex-line-pack"+Ee(t,/align-content|flex-|-self/g,"")+t;case 5548:return Le+t+tt+Ee(t,"shrink","negative")+t;case 5292:return Le+t+tt+Ee(t,"basis","preferred-size")+t;case 6060:return Le+"box-"+Ee(t,"-grow","")+Le+t+tt+Ee(t,"grow","positive")+t;case 4554:return Le+Ee(t,/([^-])(transform)/g,"$1"+Le+"$2")+t;case 6187:return Ee(Ee(Ee(t,/(zoom-|grab)/,Le+"$1"),/(image-set)/,Le+"$1"),t,"")+t;case 5495:case 3959:return Ee(t,/(image-set\([^]*)/,Le+"$1$`$1");case 4968:return Ee(Ee(t,/(.+:)(flex-)?(.*)/,Le+"box-pack:$3"+tt+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Le+t+t;case 4200:if(!Br(t,/flex-|baseline/))return tt+"grid-column-align"+Oa(t,e)+t;break;case 2592:case 3360:return tt+Ee(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Br(r.props,/grid-\w+-end/)})?~ch(t+(n=n[e].value),"span",0)?t:tt+Ee(t,"-start","")+t+tt+"grid-row-span:"+(~ch(n,"span",0)?Br(n,/\d+/):+Br(n,/\d+/)-+Br(t,/\d+/))+";":tt+Ee(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Br(r.props,/grid-\w+-start/)})?t:tt+Ee(Ee(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Ee(t,/(.+)-inline(.+)/,Le+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ar(t)-1-e>6)switch(Vt(t,e+1)){case 109:if(Vt(t,e+4)!==45)break;case 102:return Ee(t,/(.+:)(.+)-([^]+)/,"$1"+Le+"$2-$3$1"+Sc+(Vt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~ch(t,"stretch",0)?MA(Ee(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Ee(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,c,d){return tt+s+":"+i+d+(o?tt+s+"-span:"+(a?c:+c-+i)+d:"")+t});case 4949:if(Vt(t,e+6)===121)return Ee(t,":",":"+Le)+t;break;case 6444:switch(Vt(t,Vt(t,14)===45?18:11)){case 120:return Ee(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Le+(Vt(t,14)===45?"inline-":"")+"box$3$1"+Le+"$2$3$1"+tt+"$2box$3")+t;case 100:return Ee(t,":",":"+tt)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ee(t,"scroll-","scroll-snap-")+t}return t}function nf(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function vN(t,e,n,r){switch(t.type){case oN:if(t.children.length)break;case iN:case nv:return t.return=t.return||t.value;case RA:return"";case kA:return t.return=t.value+"{"+nf(t.children,r)+"}";case ip:if(!Ar(t.value=t.props.join(",")))return""}return Ar(n=nf(t.children,r))?t.return=t.value+"{"+n+"}":""}function _N(t){var e=NA(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function wN(t){return function(e){e.root||(e=e.return)&&t(e)}}function IN(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case nv:t.return=MA(t.value,t.length,n);return;case kA:return nf([Vs(t,{value:Ee(t.value,"@","@"+Le)})],r);case ip:if(t.length)return lN(n=t.props,function(s){switch(Br(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Uo(Vs(t,{props:[Ee(s,/:(read-\w+)/,":"+Sc+"$1")]})),Uo(Vs(t,{props:[s]})),uy(t,{props:Hw(n,r)});break;case"::placeholder":Uo(Vs(t,{props:[Ee(s,/:(plac\w+)/,":"+Le+"input-$1")]})),Uo(Vs(t,{props:[Ee(s,/:(plac\w+)/,":"+Sc+"$1")]})),Uo(Vs(t,{props:[Ee(s,/:(plac\w+)/,tt+"input-$1")]})),Uo(Vs(t,{props:[s]})),uy(t,{props:Hw(n,r)});break}return""})}}var EN={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Cn={},Fa=typeof process<"u"&&Cn!==void 0&&(Cn.REACT_APP_SC_ATTR||Cn.SC_ATTR)||"data-styled",VA="active",OA="data-styled-version",cp="6.1.19",sv=`/*!sc*/
`,rf=typeof window<"u"&&typeof document<"u",TN=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&Cn!==void 0&&Cn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&Cn.REACT_APP_SC_DISABLE_SPEEDY!==""?Cn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&Cn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&Cn!==void 0&&Cn.SC_DISABLE_SPEEDY!==void 0&&Cn.SC_DISABLE_SPEEDY!==""&&Cn.SC_DISABLE_SPEEDY!=="false"&&Cn.SC_DISABLE_SPEEDY),SN={},up=Object.freeze([]),za=Object.freeze({});function LA(t,e,n){return n===void 0&&(n=za),t.theme!==n.theme&&t.theme||e||n.theme}var FA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),AN=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,bN=/(^-|-$)/g;function Qw(t){return t.replace(AN,"-").replace(bN,"")}var PN=/(a)(d)/gi,Ed=52,Yw=function(t){return String.fromCharCode(t+(t>25?39:97))};function fy(t){var e,n="";for(e=Math.abs(t);e>Ed;e=e/Ed|0)n=Yw(e%Ed)+n;return(Yw(e%Ed)+n).replace(PN,"$1-$2")}var km,zA=5381,ga=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},UA=function(t){return ga(zA,t)};function iv(t){return fy(UA(t)>>>0)}function CN(t){return t.displayName||t.name||"Component"}function jm(t){return typeof t=="string"&&!0}var BA=typeof Symbol=="function"&&Symbol.for,GA=BA?Symbol.for("react.memo"):60115,RN=BA?Symbol.for("react.forward_ref"):60112,kN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},jN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},WA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},DN=((km={})[RN]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},km[GA]=WA,km);function Jw(t){return("type"in(e=t)&&e.type.$$typeof)===GA?WA:"$$typeof"in t?DN[t.$$typeof]:kN;var e}var NN=Object.defineProperty,$N=Object.getOwnPropertyNames,Xw=Object.getOwnPropertySymbols,MN=Object.getOwnPropertyDescriptor,VN=Object.getPrototypeOf,Zw=Object.prototype;function HA(t,e,n){if(typeof e!="string"){if(Zw){var r=VN(e);r&&r!==Zw&&HA(t,r,n)}var s=$N(e);Xw&&(s=s.concat(Xw(e)));for(var i=Jw(t),o=Jw(e),a=0;a<s.length;++a){var c=s[a];if(!(c in jN||n&&n[c]||o&&c in o||i&&c in i)){var d=MN(e,c);try{NN(t,c,d)}catch{}}}}return t}function go(t){return typeof t=="function"}function ov(t){return typeof t=="object"&&"styledComponentId"in t}function eo(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function sf(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function ru(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function py(t,e,n){if(n===void 0&&(n=!1),!n&&!ru(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=py(t[r],e[r]);else if(ru(e))for(var r in e)t[r]=py(t[r],e[r]);return t}function av(t,e){Object.defineProperty(t,"toString",{value:e})}function yo(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var ON=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw yo(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),c=(o=0,n.length);o<c;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(sv);return n},t}(),hh=new Map,of=new Map,fh=1,Td=function(t){if(hh.has(t))return hh.get(t);for(;of.has(fh);)fh++;var e=fh++;return hh.set(t,e),of.set(e,t),e},LN=function(t,e){fh=e+1,hh.set(t,e),of.set(e,t)},FN="style[".concat(Fa,"][").concat(OA,'="').concat(cp,'"]'),zN=new RegExp("^".concat(Fa,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),UN=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},BN=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(sv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var c=a.match(zN);if(c){var d=0|parseInt(c[1],10),h=c[2];d!==0&&(LN(h,d),UN(t,h,c[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},e1=function(t){for(var e=document.querySelectorAll(FN),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Fa)!==VA&&(BN(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function GN(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var qA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var c=Array.from(a.querySelectorAll("style[".concat(Fa,"]")));return c[c.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Fa,VA),r.setAttribute(OA,cp);var o=GN();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},WN=function(){function t(e){this.element=qA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw yo(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),HN=function(){function t(e){this.element=qA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),qN=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),t1=rf,KN={isServer:!rf,useCSSOMInjection:!TN},af=function(){function t(e,n,r){e===void 0&&(e=za),n===void 0&&(n={});var s=this;this.options=Ot(Ot({},KN),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&rf&&t1&&(t1=!1,e1(this)),av(this,function(){return function(i){for(var o=i.getTag(),a=o.length,c="",d=function(f){var m=function(I){return of.get(I)}(f);if(m===void 0)return"continue";var _=i.names.get(m),y=o.getGroup(f);if(_===void 0||!_.size||y.length===0)return"continue";var A="".concat(Fa,".g").concat(f,'[id="').concat(m,'"]'),T="";_!==void 0&&_.forEach(function(I){I.length>0&&(T+="".concat(I,","))}),c+="".concat(y).concat(A,'{content:"').concat(T,'"}').concat(sv)},h=0;h<a;h++)d(h);return c}(s)})}return t.registerId=function(e){return Td(e)},t.prototype.rehydrate=function(){!this.server&&rf&&e1(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Ot(Ot({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new qN(s):r?new WN(s):new HN(s)}(this.options),new ON(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(Td(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(Td(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(Td(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),QN=/&/g,YN=/^\s*\/\/.*$/gm;function KA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=KA(n.children,e)),n})}function JN(t){var e,n,r,s=za,i=s.options,o=i===void 0?za:i,a=s.plugins,c=a===void 0?up:a,d=function(m,_,y){return y.startsWith(n)&&y.endsWith(n)&&y.replaceAll(n,"").length>0?".".concat(e):m},h=c.slice();h.push(function(m){m.type===ip&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(QN,n).replace(r,d))}),o.prefix&&h.push(IN),h.push(vN);var f=function(m,_,y,A){_===void 0&&(_=""),y===void 0&&(y=""),A===void 0&&(A="&"),e=A,n=_,r=new RegExp("\\".concat(n,"\\b"),"g");var T=m.replace(YN,""),I=yN(y||_?"".concat(y," ").concat(_," { ").concat(T," }"):T);o.namespace&&(I=KA(I,o.namespace));var v=[];return nf(I,_N(h.concat(wN(function(w){return v.push(w)})))),v};return f.hash=c.length?c.reduce(function(m,_){return _.name||yo(15),ga(m,_.name)},zA).toString():"",f}var XN=new af,my=JN(),QA=un.createContext({shouldForwardProp:void 0,styleSheet:XN,stylis:my});QA.Consumer;un.createContext(void 0);function gy(){return M.useContext(QA)}var YA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=my);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,av(this,function(){throw yo(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=my),this.name+e.hash},t}(),ZN=function(t){return t>="A"&&t<="Z"};function n1(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;ZN(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var JA=function(t){return t==null||t===!1||t===""},XA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!JA(i)&&(Array.isArray(i)&&i.isCss||go(i)?r.push("".concat(n1(s),":"),i,";"):ru(i)?r.push.apply(r,Va(Va(["".concat(s," {")],XA(i),!1),["}"],!1)):r.push("".concat(n1(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in EN||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function ci(t,e,n,r){if(JA(t))return[];if(ov(t))return[".".concat(t.styledComponentId)];if(go(t)){if(!go(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return ci(s,e,n,r)}var i;return t instanceof YA?n?(t.inject(n,r),[t.getName(r)]):[t]:ru(t)?XA(t):Array.isArray(t)?Array.prototype.concat.apply(up,t.map(function(o){return ci(o,e,n,r)})):[t.toString()]}function ZA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(go(n)&&!ov(n))return!1}return!0}var e$=UA(cp),t$=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&ZA(e),this.componentId=n,this.baseHash=ga(e$,n),this.baseStyle=r,af.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=eo(s,this.staticRulesId);else{var i=sf(ci(this.rules,e,n,r)),o=fy(ga(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=eo(s,o),this.staticRulesId=o}else{for(var c=ga(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=sf(ci(f,e,n,r));c=ga(c,m+h),d+=m}}if(d){var _=fy(c>>>0);n.hasNameForId(this.componentId,_)||n.insertRules(this.componentId,_,r(d,".".concat(_),void 0,this.componentId)),s=eo(s,_)}}return s},t}(),su=un.createContext(void 0);su.Consumer;function n$(t){var e=un.useContext(su),n=M.useMemo(function(){return function(r,s){if(!r)throw yo(14);if(go(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw yo(8);return s?Ot(Ot({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?un.createElement(su.Provider,{value:n},t.children):null}var Dm={};function r$(t,e,n){var r=ov(t),s=t,i=!jm(t),o=e.attrs,a=o===void 0?up:o,c=e.componentId,d=c===void 0?function(R,N){var D=typeof R!="string"?"sc":Qw(R);Dm[D]=(Dm[D]||0)+1;var E="".concat(D,"-").concat(iv(cp+D+Dm[D]));return N?"".concat(N,"-").concat(E):E}(e.displayName,e.parentComponentId):c,h=e.displayName,f=h===void 0?function(R){return jm(R)?"styled.".concat(R):"Styled(".concat(CN(R),")")}(t):h,m=e.displayName&&e.componentId?"".concat(Qw(e.displayName),"-").concat(e.componentId):e.componentId||d,_=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,y=e.shouldForwardProp;if(r&&s.shouldForwardProp){var A=s.shouldForwardProp;if(e.shouldForwardProp){var T=e.shouldForwardProp;y=function(R,N){return A(R,N)&&T(R,N)}}else y=A}var I=new t$(n,m,r?s.componentStyle:void 0);function v(R,N){return function(D,E,x){var S=D.attrs,P=D.componentStyle,k=D.defaultProps,$=D.foldedComponentIds,C=D.styledComponentId,G=D.target,se=un.useContext(su),ae=gy(),Ve=D.shouldForwardProp||ae.shouldForwardProp,H=LA(E,se,k)||za,X=function(He,V,fe){for(var we,mt=Ot(Ot({},V),{className:void 0,theme:fe}),K=0;K<He.length;K+=1){var de=go(we=He[K])?we(mt):we;for(var F in de)mt[F]=F==="className"?eo(mt[F],de[F]):F==="style"?Ot(Ot({},mt[F]),de[F]):de[F]}return V.className&&(mt.className=eo(mt.className,V.className)),mt}(S,E,H),le=X.as||G,_e={};for(var ue in X)X[ue]===void 0||ue[0]==="$"||ue==="as"||ue==="theme"&&X.theme===H||(ue==="forwardedAs"?_e.as=X.forwardedAs:Ve&&!Ve(ue,le)||(_e[ue]=X[ue]));var Ke=function(He,V){var fe=gy(),we=He.generateAndInjectStyles(V,fe.styleSheet,fe.stylis);return we}(P,X),Pe=eo($,C);return Ke&&(Pe+=" "+Ke),X.className&&(Pe+=" "+X.className),_e[jm(le)&&!FA.has(le)?"class":"className"]=Pe,x&&(_e.ref=x),M.createElement(le,_e)}(w,R,N)}v.displayName=f;var w=un.forwardRef(v);return w.attrs=_,w.componentStyle=I,w.displayName=f,w.shouldForwardProp=y,w.foldedComponentIds=r?eo(s.foldedComponentIds,s.styledComponentId):"",w.styledComponentId=m,w.target=r?s.target:t,Object.defineProperty(w,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(R){this._foldedDefaultProps=r?function(N){for(var D=[],E=1;E<arguments.length;E++)D[E-1]=arguments[E];for(var x=0,S=D;x<S.length;x++)py(N,S[x],!0);return N}({},s.defaultProps,R):R}}),av(w,function(){return".".concat(w.styledComponentId)}),i&&HA(w,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),w}function r1(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var s1=function(t){return Object.assign(t,{isCss:!0})};function gn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(go(t)||ru(t))return s1(ci(r1(up,Va([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?ci(r):s1(ci(r1(r,e)))}function yy(t,e,n){if(n===void 0&&(n=za),!e)throw yo(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,gn.apply(void 0,Va([s],i,!1)))};return r.attrs=function(s){return yy(t,e,Ot(Ot({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return yy(t,e,Ot(Ot({},n),s))},r}var eb=function(t){return yy(r$,t)},j=eb;FA.forEach(function(t){j[t]=eb(t)});var s$=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=ZA(e),af.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(sf(ci(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&af.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function i$(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=gn.apply(void 0,Va([t],e,!1)),s="sc-global-".concat(iv(JSON.stringify(r))),i=new s$(r,s),o=function(c){var d=gy(),h=un.useContext(su),f=un.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,c,d.styleSheet,h,d.stylis),un.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,c,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,c,d.styleSheet,h,d.stylis]),null};function a(c,d,h,f,m){if(i.isStatic)i.renderStyles(c,SN,h,m);else{var _=Ot(Ot({},d),{theme:LA(d,f,o.defaultProps)});i.renderStyles(c,_,h,m)}}return un.memo(o)}function Un(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=sf(gn.apply(void 0,Va([t],e,!1))),s=iv(r);return new YA(s,r)}const o$=()=>{};var i1={};/**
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
 */const tb=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},a$=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},nb={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,d=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,_=d&63;c||(_=64,o||(m=64)),r.push(n[h],n[f],n[m],n[_])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(tb(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):a$(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new l$;const m=i<<2|a>>4;if(r.push(m),d!==64){const _=a<<4&240|d>>2;if(r.push(_),f!==64){const y=d<<6&192|f;r.push(y)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class l$ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const c$=function(t){const e=tb(t);return nb.encodeByteArray(e,!0)},rb=function(t){return c$(t).replace(/\./g,"")},sb=function(t){try{return nb.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function ib(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const u$=()=>ib().__FIREBASE_DEFAULTS__,d$=()=>{if(typeof process>"u"||typeof i1>"u")return;const t=i1.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},h$=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&sb(t[1]);return e&&JSON.parse(e)},dp=()=>{try{return o$()||u$()||d$()||h$()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},f$=t=>{var e,n;return(n=(e=dp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},ob=()=>{var t;return(t=dp())==null?void 0:t.config},ab=t=>{var e;return(e=dp())==null?void 0:e[`_${t}`]};/**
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
 */class p${constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function pl(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function lb(t){return(await fetch(t,{credentials:"include"})).ok}const Ac={};function m$(){const t={prod:[],emulator:[]};for(const e of Object.keys(Ac))Ac[e]?t.emulator.push(e):t.prod.push(e);return t}function g$(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let o1=!1;function y$(t,e){if(typeof window>"u"||typeof document>"u"||!pl(window.location.host)||Ac[t]===e||Ac[t]||o1)return;Ac[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=m$().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,_){m.setAttribute("width","24"),m.setAttribute("id",_),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{o1=!0,o()},m}function h(m,_){m.setAttribute("id",_),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=g$(r),_=n("text"),y=document.getElementById(_)||document.createElement("span"),A=n("learnmore"),T=document.getElementById(A)||document.createElement("a"),I=n("preprendIcon"),v=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const w=m.element;a(w),h(T,A);const R=d();c(v,I),w.append(v,y,T,R),document.body.appendChild(w)}i?(y.innerText="Preview backend disconnected.",v.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,y.innerText="Preview backend running in this workspace."),y.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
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
 */function jt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function x$(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(jt())}function cb(){var e;const t=(e=dp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function v$(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function _$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function w$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function I$(){const t=jt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function ub(){return!cb()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function db(){return!cb()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function hb(){try{return typeof indexedDB=="object"}catch{return!1}}function E$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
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
 */const T$="FirebaseError";class ms extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=T$,Object.setPrototypeOf(this,ms.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,bu.prototype.create)}}class bu{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?S$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ms(s,a,r)}}function S$(t,e){return t.replace(A$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const A$=/\{\$([^}]+)}/g;function b$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ls(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(a1(i)&&a1(o)){if(!ls(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function a1(t){return t!==null&&typeof t=="object"}/**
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
 */function Pu(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function cc(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function uc(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function P$(t,e){const n=new C$(t,e);return n.subscribe.bind(n)}class C${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");R$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Nm),s.error===void 0&&(s.error=Nm),s.complete===void 0&&(s.complete=Nm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function R$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Nm(){}/**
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
 */function pt(t){return t&&t._delegate?t._delegate:t}class xo{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */class k${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new p$;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(D$(e))try{this.getOrInitializeService({instanceIdentifier:Gi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Gi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Gi){return this.instances.has(e)}getOptions(e=Gi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:j$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Gi){return this.component?this.component.multipleInstances?e:Gi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function j$(t){return t===Gi?void 0:t}function D$(t){return t.instantiationMode==="EAGER"}/**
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
 */class N${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new k$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var be;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(be||(be={}));const $$={debug:be.DEBUG,verbose:be.VERBOSE,info:be.INFO,warn:be.WARN,error:be.ERROR,silent:be.SILENT},M$=be.INFO,V$={[be.DEBUG]:"log",[be.VERBOSE]:"log",[be.INFO]:"info",[be.WARN]:"warn",[be.ERROR]:"error"},O$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=V$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class lv{constructor(e){this.name=e,this._logLevel=M$,this._logHandler=O$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in be))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?$$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,be.DEBUG,...e),this._logHandler(this,be.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,be.VERBOSE,...e),this._logHandler(this,be.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,be.INFO,...e),this._logHandler(this,be.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,be.WARN,...e),this._logHandler(this,be.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,be.ERROR,...e),this._logHandler(this,be.ERROR,...e)}}const L$=(t,e)=>e.some(n=>t instanceof n);let l1,c1;function F$(){return l1||(l1=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function z$(){return c1||(c1=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const fb=new WeakMap,xy=new WeakMap,pb=new WeakMap,$m=new WeakMap,cv=new WeakMap;function U$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(ui(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&fb.set(n,t)}).catch(()=>{}),cv.set(e,t),e}function B$(t){if(xy.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});xy.set(t,e)}let vy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return xy.get(t);if(e==="objectStoreNames")return t.objectStoreNames||pb.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ui(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function G$(t){vy=t(vy)}function W$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Mm(this),e,...n);return pb.set(r,e.sort?e.sort():[e]),ui(r)}:z$().includes(t)?function(...e){return t.apply(Mm(this),e),ui(fb.get(this))}:function(...e){return ui(t.apply(Mm(this),e))}}function H$(t){return typeof t=="function"?W$(t):(t instanceof IDBTransaction&&B$(t),L$(t,F$())?new Proxy(t,vy):t)}function ui(t){if(t instanceof IDBRequest)return U$(t);if($m.has(t))return $m.get(t);const e=H$(t);return e!==t&&($m.set(t,e),cv.set(e,t)),e}const Mm=t=>cv.get(t);function q$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=ui(o);return r&&o.addEventListener("upgradeneeded",c=>{r(ui(o.result),c.oldVersion,c.newVersion,ui(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const K$=["get","getKey","getAll","getAllKeys","count"],Q$=["put","add","delete","clear"],Vm=new Map;function u1(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Vm.get(e))return Vm.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=Q$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||K$.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&c.done]))[0]};return Vm.set(e,i),i}G$(t=>({...t,get:(e,n,r)=>u1(e,n)||t.get(e,n,r),has:(e,n)=>!!u1(e,n)||t.has(e,n)}));/**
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
 */class Y${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(J$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function J$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const _y="@firebase/app",d1="0.14.6";/**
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
 */const cs=new lv("@firebase/app"),X$="@firebase/app-compat",Z$="@firebase/analytics-compat",eM="@firebase/analytics",tM="@firebase/app-check-compat",nM="@firebase/app-check",rM="@firebase/auth",sM="@firebase/auth-compat",iM="@firebase/database",oM="@firebase/data-connect",aM="@firebase/database-compat",lM="@firebase/functions",cM="@firebase/functions-compat",uM="@firebase/installations",dM="@firebase/installations-compat",hM="@firebase/messaging",fM="@firebase/messaging-compat",pM="@firebase/performance",mM="@firebase/performance-compat",gM="@firebase/remote-config",yM="@firebase/remote-config-compat",xM="@firebase/storage",vM="@firebase/storage-compat",_M="@firebase/firestore",wM="@firebase/ai",IM="@firebase/firestore-compat",EM="firebase",TM="12.6.0";/**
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
 */const wy="[DEFAULT]",SM={[_y]:"fire-core",[X$]:"fire-core-compat",[eM]:"fire-analytics",[Z$]:"fire-analytics-compat",[nM]:"fire-app-check",[tM]:"fire-app-check-compat",[rM]:"fire-auth",[sM]:"fire-auth-compat",[iM]:"fire-rtdb",[oM]:"fire-data-connect",[aM]:"fire-rtdb-compat",[lM]:"fire-fn",[cM]:"fire-fn-compat",[uM]:"fire-iid",[dM]:"fire-iid-compat",[hM]:"fire-fcm",[fM]:"fire-fcm-compat",[pM]:"fire-perf",[mM]:"fire-perf-compat",[gM]:"fire-rc",[yM]:"fire-rc-compat",[xM]:"fire-gcs",[vM]:"fire-gcs-compat",[_M]:"fire-fst",[IM]:"fire-fst-compat",[wM]:"fire-vertex","fire-js":"fire-js",[EM]:"fire-js-all"};/**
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
 */const lf=new Map,AM=new Map,Iy=new Map;function h1(t,e){try{t.container.addComponent(e)}catch(n){cs.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ua(t){const e=t.name;if(Iy.has(e))return cs.debug(`There were multiple attempts to register component ${e}.`),!1;Iy.set(e,t);for(const n of lf.values())h1(n,t);for(const n of AM.values())h1(n,t);return!0}function uv(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function jn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const bM={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},di=new bu("app","Firebase",bM);/**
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
 */class PM{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new xo("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw di.create("app-deleted",{appName:this._name})}}/**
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
 */const ml=TM;function mb(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:wy,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw di.create("bad-app-name",{appName:String(s)});if(n||(n=ob()),!n)throw di.create("no-options");const i=lf.get(s);if(i){if(ls(n,i.options)&&ls(r,i.config))return i;throw di.create("duplicate-app",{appName:s})}const o=new N$(s);for(const c of Iy.values())o.addComponent(c);const a=new PM(n,r,o);return lf.set(s,a),a}function CM(t=wy){const e=lf.get(t);if(!e&&t===wy&&ob())return mb();if(!e)throw di.create("no-app",{appName:t});return e}function hi(t,e,n){let r=SM[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),cs.warn(o.join(" "));return}Ua(new xo(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const RM="firebase-heartbeat-database",kM=1,iu="firebase-heartbeat-store";let Om=null;function gb(){return Om||(Om=q$(RM,kM,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(iu)}catch(n){console.warn(n)}}}}).catch(t=>{throw di.create("idb-open",{originalErrorMessage:t.message})})),Om}async function jM(t){try{const n=(await gb()).transaction(iu),r=await n.objectStore(iu).get(yb(t));return await n.done,r}catch(e){if(e instanceof ms)cs.warn(e.message);else{const n=di.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});cs.warn(n.message)}}}async function f1(t,e){try{const r=(await gb()).transaction(iu,"readwrite");await r.objectStore(iu).put(e,yb(t)),await r.done}catch(n){if(n instanceof ms)cs.warn(n.message);else{const r=di.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});cs.warn(r.message)}}}function yb(t){return`${t.name}!${t.options.appId}`}/**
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
 */const DM=1024,NM=30;class $M{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new VM(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=p1();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>NM){const o=OM(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){cs.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=p1(),{heartbeatsToSend:r,unsentEntries:s}=MM(this._heartbeatsCache.heartbeats),i=rb(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return cs.warn(n),""}}}function p1(){return new Date().toISOString().substring(0,10)}function MM(t,e=DM){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),m1(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),m1(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class VM{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return hb()?E$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await jM(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return f1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return f1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function m1(t){return rb(JSON.stringify({version:2,heartbeats:t})).length}function OM(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function LM(t){Ua(new xo("platform-logger",e=>new Y$(e),"PRIVATE")),Ua(new xo("heartbeat",e=>new $M(e),"PRIVATE")),hi(_y,d1,t),hi(_y,d1,"esm2020"),hi("fire-js","")}LM("");var g1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var fi,xb;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,x){function S(){}S.prototype=x.prototype,E.F=x.prototype,E.prototype=new S,E.prototype.constructor=E,E.D=function(P,k,$){for(var C=Array(arguments.length-2),G=2;G<arguments.length;G++)C[G-2]=arguments[G];return x.prototype[k].apply(P,C)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,x,S){S||(S=0);const P=Array(16);if(typeof x=="string")for(var k=0;k<16;++k)P[k]=x.charCodeAt(S++)|x.charCodeAt(S++)<<8|x.charCodeAt(S++)<<16|x.charCodeAt(S++)<<24;else for(k=0;k<16;++k)P[k]=x[S++]|x[S++]<<8|x[S++]<<16|x[S++]<<24;x=E.g[0],S=E.g[1],k=E.g[2];let $=E.g[3],C;C=x+($^S&(k^$))+P[0]+3614090360&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(k^x&(S^k))+P[1]+3905402710&4294967295,$=x+(C<<12&4294967295|C>>>20),C=k+(S^$&(x^S))+P[2]+606105819&4294967295,k=$+(C<<17&4294967295|C>>>15),C=S+(x^k&($^x))+P[3]+3250441966&4294967295,S=k+(C<<22&4294967295|C>>>10),C=x+($^S&(k^$))+P[4]+4118548399&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(k^x&(S^k))+P[5]+1200080426&4294967295,$=x+(C<<12&4294967295|C>>>20),C=k+(S^$&(x^S))+P[6]+2821735955&4294967295,k=$+(C<<17&4294967295|C>>>15),C=S+(x^k&($^x))+P[7]+4249261313&4294967295,S=k+(C<<22&4294967295|C>>>10),C=x+($^S&(k^$))+P[8]+1770035416&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(k^x&(S^k))+P[9]+2336552879&4294967295,$=x+(C<<12&4294967295|C>>>20),C=k+(S^$&(x^S))+P[10]+4294925233&4294967295,k=$+(C<<17&4294967295|C>>>15),C=S+(x^k&($^x))+P[11]+2304563134&4294967295,S=k+(C<<22&4294967295|C>>>10),C=x+($^S&(k^$))+P[12]+1804603682&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(k^x&(S^k))+P[13]+4254626195&4294967295,$=x+(C<<12&4294967295|C>>>20),C=k+(S^$&(x^S))+P[14]+2792965006&4294967295,k=$+(C<<17&4294967295|C>>>15),C=S+(x^k&($^x))+P[15]+1236535329&4294967295,S=k+(C<<22&4294967295|C>>>10),C=x+(k^$&(S^k))+P[1]+4129170786&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^k&(x^S))+P[6]+3225465664&4294967295,$=x+(C<<9&4294967295|C>>>23),C=k+(x^S&($^x))+P[11]+643717713&4294967295,k=$+(C<<14&4294967295|C>>>18),C=S+($^x&(k^$))+P[0]+3921069994&4294967295,S=k+(C<<20&4294967295|C>>>12),C=x+(k^$&(S^k))+P[5]+3593408605&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^k&(x^S))+P[10]+38016083&4294967295,$=x+(C<<9&4294967295|C>>>23),C=k+(x^S&($^x))+P[15]+3634488961&4294967295,k=$+(C<<14&4294967295|C>>>18),C=S+($^x&(k^$))+P[4]+3889429448&4294967295,S=k+(C<<20&4294967295|C>>>12),C=x+(k^$&(S^k))+P[9]+568446438&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^k&(x^S))+P[14]+3275163606&4294967295,$=x+(C<<9&4294967295|C>>>23),C=k+(x^S&($^x))+P[3]+4107603335&4294967295,k=$+(C<<14&4294967295|C>>>18),C=S+($^x&(k^$))+P[8]+1163531501&4294967295,S=k+(C<<20&4294967295|C>>>12),C=x+(k^$&(S^k))+P[13]+2850285829&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^k&(x^S))+P[2]+4243563512&4294967295,$=x+(C<<9&4294967295|C>>>23),C=k+(x^S&($^x))+P[7]+1735328473&4294967295,k=$+(C<<14&4294967295|C>>>18),C=S+($^x&(k^$))+P[12]+2368359562&4294967295,S=k+(C<<20&4294967295|C>>>12),C=x+(S^k^$)+P[5]+4294588738&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^k)+P[8]+2272392833&4294967295,$=x+(C<<11&4294967295|C>>>21),C=k+($^x^S)+P[11]+1839030562&4294967295,k=$+(C<<16&4294967295|C>>>16),C=S+(k^$^x)+P[14]+4259657740&4294967295,S=k+(C<<23&4294967295|C>>>9),C=x+(S^k^$)+P[1]+2763975236&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^k)+P[4]+1272893353&4294967295,$=x+(C<<11&4294967295|C>>>21),C=k+($^x^S)+P[7]+4139469664&4294967295,k=$+(C<<16&4294967295|C>>>16),C=S+(k^$^x)+P[10]+3200236656&4294967295,S=k+(C<<23&4294967295|C>>>9),C=x+(S^k^$)+P[13]+681279174&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^k)+P[0]+3936430074&4294967295,$=x+(C<<11&4294967295|C>>>21),C=k+($^x^S)+P[3]+3572445317&4294967295,k=$+(C<<16&4294967295|C>>>16),C=S+(k^$^x)+P[6]+76029189&4294967295,S=k+(C<<23&4294967295|C>>>9),C=x+(S^k^$)+P[9]+3654602809&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^k)+P[12]+3873151461&4294967295,$=x+(C<<11&4294967295|C>>>21),C=k+($^x^S)+P[15]+530742520&4294967295,k=$+(C<<16&4294967295|C>>>16),C=S+(k^$^x)+P[2]+3299628645&4294967295,S=k+(C<<23&4294967295|C>>>9),C=x+(k^(S|~$))+P[0]+4096336452&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~k))+P[7]+1126891415&4294967295,$=x+(C<<10&4294967295|C>>>22),C=k+(x^($|~S))+P[14]+2878612391&4294967295,k=$+(C<<15&4294967295|C>>>17),C=S+($^(k|~x))+P[5]+4237533241&4294967295,S=k+(C<<21&4294967295|C>>>11),C=x+(k^(S|~$))+P[12]+1700485571&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~k))+P[3]+2399980690&4294967295,$=x+(C<<10&4294967295|C>>>22),C=k+(x^($|~S))+P[10]+4293915773&4294967295,k=$+(C<<15&4294967295|C>>>17),C=S+($^(k|~x))+P[1]+2240044497&4294967295,S=k+(C<<21&4294967295|C>>>11),C=x+(k^(S|~$))+P[8]+1873313359&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~k))+P[15]+4264355552&4294967295,$=x+(C<<10&4294967295|C>>>22),C=k+(x^($|~S))+P[6]+2734768916&4294967295,k=$+(C<<15&4294967295|C>>>17),C=S+($^(k|~x))+P[13]+1309151649&4294967295,S=k+(C<<21&4294967295|C>>>11),C=x+(k^(S|~$))+P[4]+4149444226&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~k))+P[11]+3174756917&4294967295,$=x+(C<<10&4294967295|C>>>22),C=k+(x^($|~S))+P[2]+718787259&4294967295,k=$+(C<<15&4294967295|C>>>17),C=S+($^(k|~x))+P[9]+3951481745&4294967295,E.g[0]=E.g[0]+x&4294967295,E.g[1]=E.g[1]+(k+(C<<21&4294967295|C>>>11))&4294967295,E.g[2]=E.g[2]+k&4294967295,E.g[3]=E.g[3]+$&4294967295}r.prototype.v=function(E,x){x===void 0&&(x=E.length);const S=x-this.blockSize,P=this.C;let k=this.h,$=0;for(;$<x;){if(k==0)for(;$<=S;)s(this,E,$),$+=this.blockSize;if(typeof E=="string"){for(;$<x;)if(P[k++]=E.charCodeAt($++),k==this.blockSize){s(this,P),k=0;break}}else for(;$<x;)if(P[k++]=E[$++],k==this.blockSize){s(this,P),k=0;break}}this.h=k,this.o+=x},r.prototype.A=function(){var E=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);E[0]=128;for(var x=1;x<E.length-8;++x)E[x]=0;x=this.o*8;for(var S=E.length-8;S<E.length;++S)E[S]=x&255,x/=256;for(this.v(E),E=Array(16),x=0,S=0;S<4;++S)for(let P=0;P<32;P+=8)E[x++]=this.g[S]>>>P&255;return E};function i(E,x){var S=a;return Object.prototype.hasOwnProperty.call(S,E)?S[E]:S[E]=x(E)}function o(E,x){this.h=x;const S=[];let P=!0;for(let k=E.length-1;k>=0;k--){const $=E[k]|0;P&&$==x||(S[k]=$,P=!1)}this.g=S}var a={};function c(E){return-128<=E&&E<128?i(E,function(x){return new o([x|0],x<0?-1:0)}):new o([E|0],E<0?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return f;if(E<0)return T(d(-E));const x=[];let S=1;for(let P=0;E>=S;P++)x[P]=E/S|0,S*=4294967296;return new o(x,0)}function h(E,x){if(E.length==0)throw Error("number format error: empty string");if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(E.charAt(0)=="-")return T(h(E.substring(1),x));if(E.indexOf("-")>=0)throw Error('number format error: interior "-" character');const S=d(Math.pow(x,8));let P=f;for(let $=0;$<E.length;$+=8){var k=Math.min(8,E.length-$);const C=parseInt(E.substring($,$+k),x);k<8?(k=d(Math.pow(x,k)),P=P.j(k).add(d(C))):(P=P.j(S),P=P.add(d(C)))}return P}var f=c(0),m=c(1),_=c(16777216);t=o.prototype,t.m=function(){if(A(this))return-T(this).m();let E=0,x=1;for(let S=0;S<this.g.length;S++){const P=this.i(S);E+=(P>=0?P:4294967296+P)*x,x*=4294967296}return E},t.toString=function(E){if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(y(this))return"0";if(A(this))return"-"+T(this).toString(E);const x=d(Math.pow(E,6));var S=this;let P="";for(;;){const k=R(S,x).g;S=I(S,k.j(x));let $=((S.g.length>0?S.g[0]:S.h)>>>0).toString(E);if(S=k,y(S))return $+P;for(;$.length<6;)$="0"+$;P=$+P}},t.i=function(E){return E<0?0:E<this.g.length?this.g[E]:this.h};function y(E){if(E.h!=0)return!1;for(let x=0;x<E.g.length;x++)if(E.g[x]!=0)return!1;return!0}function A(E){return E.h==-1}t.l=function(E){return E=I(this,E),A(E)?-1:y(E)?0:1};function T(E){const x=E.g.length,S=[];for(let P=0;P<x;P++)S[P]=~E.g[P];return new o(S,~E.h).add(m)}t.abs=function(){return A(this)?T(this):this},t.add=function(E){const x=Math.max(this.g.length,E.g.length),S=[];let P=0;for(let k=0;k<=x;k++){let $=P+(this.i(k)&65535)+(E.i(k)&65535),C=($>>>16)+(this.i(k)>>>16)+(E.i(k)>>>16);P=C>>>16,$&=65535,C&=65535,S[k]=C<<16|$}return new o(S,S[S.length-1]&-2147483648?-1:0)};function I(E,x){return E.add(T(x))}t.j=function(E){if(y(this)||y(E))return f;if(A(this))return A(E)?T(this).j(T(E)):T(T(this).j(E));if(A(E))return T(this.j(T(E)));if(this.l(_)<0&&E.l(_)<0)return d(this.m()*E.m());const x=this.g.length+E.g.length,S=[];for(var P=0;P<2*x;P++)S[P]=0;for(P=0;P<this.g.length;P++)for(let k=0;k<E.g.length;k++){const $=this.i(P)>>>16,C=this.i(P)&65535,G=E.i(k)>>>16,se=E.i(k)&65535;S[2*P+2*k]+=C*se,v(S,2*P+2*k),S[2*P+2*k+1]+=$*se,v(S,2*P+2*k+1),S[2*P+2*k+1]+=C*G,v(S,2*P+2*k+1),S[2*P+2*k+2]+=$*G,v(S,2*P+2*k+2)}for(E=0;E<x;E++)S[E]=S[2*E+1]<<16|S[2*E];for(E=x;E<2*x;E++)S[E]=0;return new o(S,0)};function v(E,x){for(;(E[x]&65535)!=E[x];)E[x+1]+=E[x]>>>16,E[x]&=65535,x++}function w(E,x){this.g=E,this.h=x}function R(E,x){if(y(x))throw Error("division by zero");if(y(E))return new w(f,f);if(A(E))return x=R(T(E),x),new w(T(x.g),T(x.h));if(A(x))return x=R(E,T(x)),new w(T(x.g),x.h);if(E.g.length>30){if(A(E)||A(x))throw Error("slowDivide_ only works with positive integers.");for(var S=m,P=x;P.l(E)<=0;)S=N(S),P=N(P);var k=D(S,1),$=D(P,1);for(P=D(P,2),S=D(S,2);!y(P);){var C=$.add(P);C.l(E)<=0&&(k=k.add(S),$=C),P=D(P,1),S=D(S,1)}return x=I(E,k.j(x)),new w(k,x)}for(k=f;E.l(x)>=0;){for(S=Math.max(1,Math.floor(E.m()/x.m())),P=Math.ceil(Math.log(S)/Math.LN2),P=P<=48?1:Math.pow(2,P-48),$=d(S),C=$.j(x);A(C)||C.l(E)>0;)S-=P,$=d(S),C=$.j(x);y($)&&($=m),k=k.add($),E=I(E,C)}return new w(k,E)}t.B=function(E){return R(this,E).h},t.and=function(E){const x=Math.max(this.g.length,E.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)&E.i(P);return new o(S,this.h&E.h)},t.or=function(E){const x=Math.max(this.g.length,E.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)|E.i(P);return new o(S,this.h|E.h)},t.xor=function(E){const x=Math.max(this.g.length,E.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)^E.i(P);return new o(S,this.h^E.h)};function N(E){const x=E.g.length+1,S=[];for(let P=0;P<x;P++)S[P]=E.i(P)<<1|E.i(P-1)>>>31;return new o(S,E.h)}function D(E,x){const S=x>>5;x%=32;const P=E.g.length-S,k=[];for(let $=0;$<P;$++)k[$]=x>0?E.i($+S)>>>x|E.i($+S+1)<<32-x:E.i($+S);return new o(k,E.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,xb=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,fi=o}).apply(typeof g1<"u"?g1:typeof self<"u"?self:typeof window<"u"?window:{});var Sd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vb,dc,_b,ph,Ey,wb,Ib,Eb;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Sd=="object"&&Sd];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var b=0;b<u.length-1;b++){var L=u[b];if(!(L in g))break e;g=g[L]}u=u[u.length-1],b=g[u],p=p(b),p!=b&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],b;for(b in p)Object.prototype.hasOwnProperty.call(p,b)&&g.push([b,p[b]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function c(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=c,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var b=g.slice();return b.push.apply(b,arguments),u.apply(this,b)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(b,L,z){for(var J=Array(arguments.length-2),Ie=2;Ie<arguments.length;Ie++)J[Ie-2]=arguments[Ie];return p.prototype[L].apply(b,J)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function _(u){const p=u.length;if(p>0){const g=Array(p);for(let b=0;b<p;b++)g[b]=u[b];return g}return[]}function y(u,p){for(let b=1;b<arguments.length;b++){const L=arguments[b];var g=typeof L;if(g=g!="object"?g:L?Array.isArray(L)?"array":g:"null",g=="array"||g=="object"&&typeof L.length=="number"){g=u.length||0;const z=L.length||0;u.length=g+z;for(let J=0;J<z;J++)u[g+J]=L[J]}else u.push(L)}}class A{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function T(u){o.setTimeout(()=>{throw u},0)}function I(){var u=E;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class v{constructor(){this.h=this.g=null}add(p,g){const b=w.get();b.set(p,g),this.h?this.h.next=b:this.g=b,this.h=b}}var w=new A(()=>new R,u=>u.reset());class R{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let N,D=!1,E=new v,x=()=>{const u=Promise.resolve(void 0);N=()=>{u.then(S)}};function S(){for(var u;u=I();){try{u.h.call(u.g)}catch(g){T(g)}var p=w;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}D=!1}function P(){this.u=this.u,this.C=this.C}P.prototype.u=!1,P.prototype.dispose=function(){this.u||(this.u=!0,this.N())},P.prototype[Symbol.dispose]=function(){this.dispose()},P.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var $=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function C(u){return/^[\s\xa0]*$/.test(u)}function G(u,p){k.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(G,k),G.prototype.init=function(u,p){const g=this.type=u.type,b=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,b?(this.clientX=b.clientX!==void 0?b.clientX:b.pageX,this.clientY=b.clientY!==void 0?b.clientY:b.pageY,this.screenX=b.screenX||0,this.screenY=b.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&G.Z.h.call(this)},G.prototype.h=function(){G.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var se="closure_listenable_"+(Math.random()*1e6|0),ae=0;function Ve(u,p,g,b,L){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!b,this.ha=L,this.key=++ae,this.da=this.fa=!1}function H(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function X(u,p,g){for(const b in u)p.call(g,u[b],b,u)}function le(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function _e(u){const p={};for(const g in u)p[g]=u[g];return p}const ue="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ke(u,p){let g,b;for(let L=1;L<arguments.length;L++){b=arguments[L];for(g in b)u[g]=b[g];for(let z=0;z<ue.length;z++)g=ue[z],Object.prototype.hasOwnProperty.call(b,g)&&(u[g]=b[g])}}function Pe(u){this.src=u,this.g={},this.h=0}Pe.prototype.add=function(u,p,g,b,L){const z=u.toString();u=this.g[z],u||(u=this.g[z]=[],this.h++);const J=V(u,p,b,L);return J>-1?(p=u[J],g||(p.fa=!1)):(p=new Ve(p,this.src,z,!!b,L),p.fa=g,u.push(p)),p};function He(u,p){const g=p.type;if(g in u.g){var b=u.g[g],L=Array.prototype.indexOf.call(b,p,void 0),z;(z=L>=0)&&Array.prototype.splice.call(b,L,1),z&&(H(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function V(u,p,g,b){for(let L=0;L<u.length;++L){const z=u[L];if(!z.da&&z.listener==p&&z.capture==!!g&&z.ha==b)return L}return-1}var fe="closure_lm_"+(Math.random()*1e6|0),we={};function mt(u,p,g,b,L){if(Array.isArray(p)){for(let z=0;z<p.length;z++)mt(u,p[z],g,b,L);return null}return g=Oe(g),u&&u[se]?u.J(p,g,a(b)?!!b.capture:!1,L):K(u,p,g,!1,b,L)}function K(u,p,g,b,L,z){if(!p)throw Error("Invalid event type");const J=a(L)?!!L.capture:!!L;let Ie=ze(u);if(Ie||(u[fe]=Ie=new Pe(u)),g=Ie.add(p,g,b,J,z),g.proxy)return g;if(b=de(),g.proxy=b,b.src=u,b.listener=g,u.addEventListener)$||(L=J),L===void 0&&(L=!1),u.addEventListener(p.toString(),b,L);else if(u.attachEvent)u.attachEvent(Ne(p.toString()),b);else if(u.addListener&&u.removeListener)u.addListener(b);else throw Error("addEventListener and attachEvent are unavailable.");return g}function de(){function u(g){return p.call(u.src,u.listener,g)}const p=Ge;return u}function F(u,p,g,b,L){if(Array.isArray(p))for(var z=0;z<p.length;z++)F(u,p[z],g,b,L);else b=a(b)?!!b.capture:!!b,g=Oe(g),u&&u[se]?(u=u.i,z=String(p).toString(),z in u.g&&(p=u.g[z],g=V(p,g,b,L),g>-1&&(H(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[z],u.h--)))):u&&(u=ze(u))&&(p=u.g[p.toString()],u=-1,p&&(u=V(p,g,b,L)),(g=u>-1?p[u]:null)&&Z(g))}function Z(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[se])He(p.i,u);else{var g=u.type,b=u.proxy;p.removeEventListener?p.removeEventListener(g,b,u.capture):p.detachEvent?p.detachEvent(Ne(g),b):p.addListener&&p.removeListener&&p.removeListener(b),(g=ze(p))?(He(g,u),g.h==0&&(g.src=null,p[fe]=null)):H(u)}}}function Ne(u){return u in we?we[u]:we[u]="on"+u}function Ge(u,p){if(u.da)u=!0;else{p=new G(p,this);const g=u.listener,b=u.ha||u.src;u.fa&&Z(u),u=g.call(b,p)}return u}function ze(u){return u=u[fe],u instanceof Pe?u:null}var gt="__closure_events_fn_"+(Math.random()*1e9>>>0);function Oe(u){return typeof u=="function"?u:(u[gt]||(u[gt]=function(p){return u.handleEvent(p)}),u[gt])}function xe(){P.call(this),this.i=new Pe(this),this.M=this,this.G=null}f(xe,P),xe.prototype[se]=!0,xe.prototype.removeEventListener=function(u,p,g,b){F(this,u,p,g,b)};function $e(u,p){var g,b=u.G;if(b)for(g=[];b;b=b.G)g.push(b);if(u=u.M,b=p.type||p,typeof p=="string")p=new k(p,u);else if(p instanceof k)p.target=p.target||u;else{var L=p;p=new k(b,u),Ke(p,L)}L=!0;let z,J;if(g)for(J=g.length-1;J>=0;J--)z=p.g=g[J],L=Fr(z,b,!0,p)&&L;if(z=p.g=u,L=Fr(z,b,!0,p)&&L,L=Fr(z,b,!1,p)&&L,g)for(J=0;J<g.length;J++)z=p.g=g[J],L=Fr(z,b,!1,p)&&L}xe.prototype.N=function(){if(xe.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let b=0;b<g.length;b++)H(g[b]);delete u.g[p],u.h--}}this.G=null},xe.prototype.J=function(u,p,g,b){return this.i.add(String(u),p,!1,g,b)},xe.prototype.K=function(u,p,g,b){return this.i.add(String(u),p,!0,g,b)};function Fr(u,p,g,b){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let L=!0;for(let z=0;z<p.length;++z){const J=p[z];if(J&&!J.da&&J.capture==g){const Ie=J.listener,Pt=J.ha||J.src;J.fa&&He(u.i,J),L=Ie.call(Pt,b)!==!1&&L}}return L&&!b.defaultPrevented}function qu(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function Pl(u){u.g=qu(()=>{u.g=null,u.i&&(u.i=!1,Pl(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Fp extends P{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:Pl(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Is(u){P.call(this),this.h=u,this.g={}}f(Is,P);var Cl=[];function Ku(u){X(u.g,function(p,g){this.g.hasOwnProperty(g)&&Z(p)},u),u.g={}}Is.prototype.N=function(){Is.Z.N.call(this),Ku(this)},Is.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Rl=o.JSON.stringify,zp=o.JSON.parse,Up=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function Qu(){}function Vo(){}var $i={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Es(){k.call(this,"d")}f(Es,k);function vr(){k.call(this,"c")}f(vr,k);var _r={},er=null;function Ts(){return er=er||new xe}_r.Ia="serverreachability";function kl(u){k.call(this,_r.Ia,u)}f(kl,k);function Mi(u){const p=Ts();$e(p,new kl(p))}_r.STAT_EVENT="statevent";function U(u,p){k.call(this,_r.STAT_EVENT,u),this.stat=p}f(U,k);function Y(u){const p=Ts();$e(p,new U(p,u))}_r.Ja="timingevent";function ge(u,p){k.call(this,_r.Ja,u),this.size=p}f(ge,k);function Re(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Sn(){this.g=!0}Sn.prototype.ua=function(){this.g=!1};function Ss(u,p,g,b,L,z){u.info(function(){if(u.g)if(z){var J="",Ie=z.split("&");for(let qe=0;qe<Ie.length;qe++){var Pt=Ie[qe].split("=");if(Pt.length>1){const Nt=Pt[0];Pt=Pt[1];const Ir=Nt.split("_");J=Ir.length>=2&&Ir[1]=="type"?J+(Nt+"="+Pt+"&"):J+(Nt+"=redacted&")}}}else J=null;else J=z;return"XMLHTTP REQ ("+b+") [attempt "+L+"]: "+p+`
`+g+`
`+J})}function ik(u,p,g,b,L,z,J){u.info(function(){return"XMLHTTP RESP ("+b+") [ attempt "+L+"]: "+p+`
`+g+`
`+z+" "+J})}function Oo(u,p,g,b){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+ak(u,g)+(b?" "+b:"")})}function ok(u,p){u.info(function(){return"TIMEOUT: "+p})}Sn.prototype.info=function(){};function ak(u,p){if(!u.g)return p;if(!p)return null;try{const z=JSON.parse(p);if(z){for(u=0;u<z.length;u++)if(Array.isArray(z[u])){var g=z[u];if(!(g.length<2)){var b=g[1];if(Array.isArray(b)&&!(b.length<1)){var L=b[0];if(L!="noop"&&L!="stop"&&L!="close")for(let J=1;J<b.length;J++)b[J]=""}}}}return Rl(z)}catch{return p}}var Yu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},B0={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},G0;function Bp(){}f(Bp,Qu),Bp.prototype.g=function(){return new XMLHttpRequest},G0=new Bp;function jl(u){return encodeURIComponent(String(u))}function lk(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function As(u,p,g,b){this.j=u,this.i=p,this.l=g,this.S=b||1,this.V=new Is(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new W0}function W0(){this.i=null,this.g="",this.h=!1}var H0={},Gp={};function Wp(u,p,g){u.M=1,u.A=Xu(wr(p)),u.u=g,u.R=!0,q0(u,null)}function q0(u,p){u.F=Date.now(),Ju(u),u.B=wr(u.A);var g=u.B,b=u.S;Array.isArray(b)||(b=[String(b)]),o_(g.i,"t",b),u.C=0,g=u.j.L,u.h=new W0,u.g=T_(u.j,g?p:null,!u.u),u.P>0&&(u.O=new Fp(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,b=u.ba;var L="readystatechange";Array.isArray(L)||(L&&(Cl[0]=L.toString()),L=Cl);for(let z=0;z<L.length;z++){const J=mt(g,L[z],b||p.handleEvent,!1,p.h||p);if(!J)break;p.g[J.key]=J}p=u.J?_e(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),Mi(),Ss(u.i,u.v,u.B,u.l,u.S,u.u)}As.prototype.ba=function(u){u=u.target;const p=this.O;p&&Cs(u)==3?p.j():this.Y(u)},As.prototype.Y=function(u){try{if(u==this.g)e:{const Ie=Cs(this.g),Pt=this.g.ya(),qe=this.g.ca();if(!(Ie<3)&&(Ie!=3||this.g&&(this.h.h||this.g.la()||f_(this.g)))){this.K||Ie!=4||Pt==7||(Pt==8||qe<=0?Mi(3):Mi(2)),Hp(this);var p=this.g.ca();this.X=p;var g=ck(this);if(this.o=p==200,ik(this.i,this.v,this.B,this.l,this.S,Ie,p),this.o){if(this.U&&!this.L){t:{if(this.g){var b,L=this.g;if((b=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!C(b)){var z=b;break t}}z=null}if(u=z)Oo(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,qp(this,u);else{this.o=!1,this.m=3,Y(12),Vi(this),Dl(this);break e}}if(this.R){u=!0;let Nt;for(;!this.K&&this.C<g.length;)if(Nt=uk(this,g),Nt==Gp){Ie==4&&(this.m=4,Y(14),u=!1),Oo(this.i,this.l,null,"[Incomplete Response]");break}else if(Nt==H0){this.m=4,Y(15),Oo(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else Oo(this.i,this.l,Nt,null),qp(this,Nt);if(K0(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ie!=4||g.length!=0||this.h.h||(this.m=1,Y(16),u=!1),this.o=this.o&&u,!u)Oo(this.i,this.l,g,"[Invalid Chunked Response]"),Vi(this),Dl(this);else if(g.length>0&&!this.W){this.W=!0;var J=this.j;J.g==this&&J.aa&&!J.P&&(J.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),tm(J),J.P=!0,Y(11))}}else Oo(this.i,this.l,g,null),qp(this,g);Ie==4&&Vi(this),this.o&&!this.K&&(Ie==4?__(this.j,this):(this.o=!1,Ju(this)))}else Tk(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,Y(12)):(this.m=0,Y(13)),Vi(this),Dl(this)}}}catch{}finally{}};function ck(u){if(!K0(u))return u.g.la();const p=f_(u.g);if(p==="")return"";let g="";const b=p.length,L=Cs(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Vi(u),Dl(u),"";u.h.i=new o.TextDecoder}for(let z=0;z<b;z++)u.h.h=!0,g+=u.h.i.decode(p[z],{stream:!(L&&z==b-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function K0(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function uk(u,p){var g=u.C,b=p.indexOf(`
`,g);return b==-1?Gp:(g=Number(p.substring(g,b)),isNaN(g)?H0:(b+=1,b+g>p.length?Gp:(p=p.slice(b,b+g),u.C=b+g,p)))}As.prototype.cancel=function(){this.K=!0,Vi(this)};function Ju(u){u.T=Date.now()+u.H,Q0(u,u.H)}function Q0(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Re(d(u.aa,u),p)}function Hp(u){u.D&&(o.clearTimeout(u.D),u.D=null)}As.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(ok(this.i,this.B),this.M!=2&&(Mi(),Y(17)),Vi(this),this.m=2,Dl(this)):Q0(this,this.T-u)};function Dl(u){u.j.I==0||u.K||__(u.j,u)}function Vi(u){Hp(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Ku(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function qp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||Kp(g.h,u))){if(!u.L&&Kp(g.h,u)&&g.I==3){try{var b=g.Ba.g.parse(p)}catch{b=null}if(Array.isArray(b)&&b.length==3){var L=b;if(L[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)rd(g),td(g);else break e;em(g),Y(18)}}else g.xa=L[1],0<g.xa-g.K&&L[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=Re(d(g.Va,g),6e3));X0(g.h)<=1&&g.ta&&(g.ta=void 0)}else Li(g,11)}else if((u.L||g.g==u)&&rd(g),!C(p))for(L=g.Ba.g.parse(p),p=0;p<L.length;p++){let qe=L[p];const Nt=qe[0];if(!(Nt<=g.K))if(g.K=Nt,qe=qe[1],g.I==2)if(qe[0]=="c"){g.M=qe[1],g.ba=qe[2];const Ir=qe[3];Ir!=null&&(g.ka=Ir,g.j.info("VER="+g.ka));const Fi=qe[4];Fi!=null&&(g.za=Fi,g.j.info("SVER="+g.za));const Rs=qe[5];Rs!=null&&typeof Rs=="number"&&Rs>0&&(b=1.5*Rs,g.O=b,g.j.info("backChannelRequestTimeoutMs_="+b)),b=g;const ks=u.g;if(ks){const id=ks.g?ks.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(id){var z=b.h;z.g||id.indexOf("spdy")==-1&&id.indexOf("quic")==-1&&id.indexOf("h2")==-1||(z.j=z.l,z.g=new Set,z.h&&(Qp(z,z.h),z.h=null))}if(b.G){const nm=ks.g?ks.g.getResponseHeader("X-HTTP-Session-Id"):null;nm&&(b.wa=nm,Xe(b.J,b.G,nm))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),b=g;var J=u;if(b.na=E_(b,b.L?b.ba:null,b.W),J.L){Z0(b.h,J);var Ie=J,Pt=b.O;Pt&&(Ie.H=Pt),Ie.D&&(Hp(Ie),Ju(Ie)),b.g=J}else x_(b);g.i.length>0&&nd(g)}else qe[0]!="stop"&&qe[0]!="close"||Li(g,7);else g.I==3&&(qe[0]=="stop"||qe[0]=="close"?qe[0]=="stop"?Li(g,7):Zp(g):qe[0]!="noop"&&g.l&&g.l.qa(qe),g.A=0)}}Mi(4)}catch{}}var dk=class{constructor(u,p){this.g=u,this.map=p}};function Y0(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function J0(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function X0(u){return u.h?1:u.g?u.g.size:0}function Kp(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function Qp(u,p){u.g?u.g.add(p):u.h=p}function Z0(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}Y0.prototype.cancel=function(){if(this.i=e_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function e_(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return _(u.i)}var t_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function hk(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const b=u[g].indexOf("=");let L,z=null;b>=0?(L=u[g].substring(0,b),z=u[g].substring(b+1)):L=u[g],p(L,z?decodeURIComponent(z.replace(/\+/g," ")):"")}}}function bs(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof bs?(this.l=u.l,Nl(this,u.j),this.o=u.o,this.g=u.g,$l(this,u.u),this.h=u.h,Yp(this,a_(u.i)),this.m=u.m):u&&(p=String(u).match(t_))?(this.l=!1,Nl(this,p[1]||"",!0),this.o=Ml(p[2]||""),this.g=Ml(p[3]||"",!0),$l(this,p[4]),this.h=Ml(p[5]||"",!0),Yp(this,p[6]||"",!0),this.m=Ml(p[7]||"")):(this.l=!1,this.i=new Ol(null,this.l))}bs.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Vl(p,n_,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Vl(p,n_,!0),"@"),u.push(jl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Vl(g,g.charAt(0)=="/"?mk:pk,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Vl(g,yk)),u.join("")},bs.prototype.resolve=function(u){const p=wr(this);let g=!!u.j;g?Nl(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var b=u.h;if(g)$l(p,u.u);else if(g=!!u.h){if(b.charAt(0)!="/")if(this.g&&!this.h)b="/"+b;else{var L=p.h.lastIndexOf("/");L!=-1&&(b=p.h.slice(0,L+1)+b)}if(L=b,L==".."||L==".")b="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){b=L.lastIndexOf("/",0)==0,L=L.split("/");const z=[];for(let J=0;J<L.length;){const Ie=L[J++];Ie=="."?b&&J==L.length&&z.push(""):Ie==".."?((z.length>1||z.length==1&&z[0]!="")&&z.pop(),b&&J==L.length&&z.push("")):(z.push(Ie),b=!0)}b=z.join("/")}else b=L}return g?p.h=b:g=u.i.toString()!=="",g?Yp(p,a_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function wr(u){return new bs(u)}function Nl(u,p,g){u.j=g?Ml(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function $l(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Yp(u,p,g){p instanceof Ol?(u.i=p,xk(u.i,u.l)):(g||(p=Vl(p,gk)),u.i=new Ol(p,u.l))}function Xe(u,p,g){u.i.set(p,g)}function Xu(u){return Xe(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Ml(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Vl(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,fk),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function fk(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var n_=/[#\/\?@]/g,pk=/[#\?:]/g,mk=/[#\?]/g,gk=/[#\?@]/g,yk=/#/g;function Ol(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Oi(u){u.g||(u.g=new Map,u.h=0,u.i&&hk(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=Ol.prototype,t.add=function(u,p){Oi(this),this.i=null,u=Lo(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function r_(u,p){Oi(u),p=Lo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function s_(u,p){return Oi(u),p=Lo(u,p),u.g.has(p)}t.forEach=function(u,p){Oi(this),this.g.forEach(function(g,b){g.forEach(function(L){u.call(p,L,b,this)},this)},this)};function i_(u,p){Oi(u);let g=[];if(typeof p=="string")s_(u,p)&&(g=g.concat(u.g.get(Lo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return Oi(this),this.i=null,u=Lo(this,u),s_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=i_(this,u),u.length>0?String(u[0]):p):p};function o_(u,p,g){r_(u,p),g.length>0&&(u.i=null,u.g.set(Lo(u,p),_(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let b=0;b<p.length;b++){var g=p[b];const L=jl(g);g=i_(this,g);for(let z=0;z<g.length;z++){let J=L;g[z]!==""&&(J+="="+jl(g[z])),u.push(J)}}return this.i=u.join("&")};function a_(u){const p=new Ol;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Lo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function xk(u,p){p&&!u.j&&(Oi(u),u.i=null,u.g.forEach(function(g,b){const L=b.toLowerCase();b!=L&&(r_(this,b),o_(this,L,g))},u)),u.j=p}function vk(u,p){const g=new Sn;if(o.Image){const b=new Image;b.onload=h(Ps,g,"TestLoadImage: loaded",!0,p,b),b.onerror=h(Ps,g,"TestLoadImage: error",!1,p,b),b.onabort=h(Ps,g,"TestLoadImage: abort",!1,p,b),b.ontimeout=h(Ps,g,"TestLoadImage: timeout",!1,p,b),o.setTimeout(function(){b.ontimeout&&b.ontimeout()},1e4),b.src=u}else p(!1)}function _k(u,p){const g=new Sn,b=new AbortController,L=setTimeout(()=>{b.abort(),Ps(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:b.signal}).then(z=>{clearTimeout(L),z.ok?Ps(g,"TestPingServer: ok",!0,p):Ps(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(L),Ps(g,"TestPingServer: error",!1,p)})}function Ps(u,p,g,b,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),b(g)}catch{}}function wk(){this.g=new Up}function Jp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Jp,Qu),Jp.prototype.g=function(){return new Zu(this.i,this.h)};function Zu(u,p){xe.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Zu,xe),t=Zu.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,Fl(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ll(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Fl(this)),this.g&&(this.readyState=3,Fl(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;l_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function l_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Ll(this):Fl(this),this.readyState==3&&l_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Ll(this))},t.Na=function(u){this.g&&(this.response=u,Ll(this))},t.ga=function(){this.g&&Ll(this)};function Ll(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Fl(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function Fl(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Zu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function c_(u){let p="";return X(u,function(g,b){p+=b,p+=":",p+=g,p+=`\r
`}),p}function Xp(u,p,g){e:{for(b in g){var b=!1;break e}b=!0}b||(g=c_(g),typeof u=="string"?g!=null&&jl(g):Xe(u,p,g))}function ht(u){xe.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(ht,xe);var Ik=/^https?$/i,Ek=["POST","PUT"];t=ht.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,b){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():G0.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(z){u_(this,z);return}if(u=g||"",g=new Map(this.headers),b)if(Object.getPrototypeOf(b)===Object.prototype)for(var L in b)g.set(L,b[L]);else if(typeof b.keys=="function"&&typeof b.get=="function")for(const z of b.keys())g.set(z,b.get(z));else throw Error("Unknown input type for opt_headers: "+String(b));b=Array.from(g.keys()).find(z=>z.toLowerCase()=="content-type"),L=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(Ek,p,void 0)>=0)||b||L||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[z,J]of g)this.g.setRequestHeader(z,J);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(z){u_(this,z)}};function u_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,d_(u),ed(u)}function d_(u){u.A||(u.A=!0,$e(u,"complete"),$e(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,$e(this,"complete"),$e(this,"abort"),ed(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ed(this,!0)),ht.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?h_(this):this.Xa())},t.Xa=function(){h_(this)};function h_(u){if(u.h&&typeof i<"u"){if(u.v&&Cs(u)==4)setTimeout(u.Ca.bind(u),0);else if($e(u,"readystatechange"),Cs(u)==4){u.h=!1;try{const z=u.ca();e:switch(z){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var b;if(b=z===0){let J=String(u.D).match(t_)[1]||null;!J&&o.self&&o.self.location&&(J=o.self.location.protocol.slice(0,-1)),b=!Ik.test(J?J.toLowerCase():"")}g=b}if(g)$e(u,"complete"),$e(u,"success");else{u.o=6;try{var L=Cs(u)>2?u.g.statusText:""}catch{L=""}u.l=L+" ["+u.ca()+"]",d_(u)}}finally{ed(u)}}}}function ed(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||$e(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Cs(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Cs(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),zp(p)}};function f_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Tk(u){const p={};u=(u.g&&Cs(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let b=0;b<u.length;b++){if(C(u[b]))continue;var g=lk(u[b]);const L=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const z=p[L]||[];p[L]=z,z.push(g)}le(p,function(b){return b.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function zl(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function p_(u){this.za=0,this.i=[],this.j=new Sn,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=zl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=zl("baseRetryDelayMs",5e3,u),this.Za=zl("retryDelaySeedMs",1e4,u),this.Ta=zl("forwardChannelMaxRetries",2,u),this.va=zl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new Y0(u&&u.concurrentRequestLimit),this.Ba=new wk,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=p_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,b){Y(0),this.W=u,this.H=p||{},g&&b!==void 0&&(this.H.OSID=g,this.H.OAID=b),this.F=this.X,this.J=E_(this,null,this.W),nd(this)};function Zp(u){if(m_(u),u.I==3){var p=u.V++,g=wr(u.J);if(Xe(g,"SID",u.M),Xe(g,"RID",p),Xe(g,"TYPE","terminate"),Ul(u,g),p=new As(u,u.j,p),p.M=2,p.A=Xu(wr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=T_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),Ju(p)}I_(u)}function td(u){u.g&&(tm(u),u.g.cancel(),u.g=null)}function m_(u){td(u),u.v&&(o.clearTimeout(u.v),u.v=null),rd(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function nd(u){if(!J0(u.h)&&!u.m){u.m=!0;var p=u.Ea;N||x(),D||(N(),D=!0),E.add(p,u),u.D=0}}function Sk(u,p){return X0(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Re(d(u.Ea,u,p),w_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const L=new As(this,this.j,u);let z=this.o;if(this.U&&(z?(z=_e(z),Ke(z,this.U)):z=this.U),this.u!==null||this.R||(L.J=z,z=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var b=this.i[g];if("__data__"in b.map&&(b=b.map.__data__,typeof b=="string")){b=b.length;break t}b=void 0}if(b===void 0)break;if(p+=b,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=y_(this,L,p),g=wr(this.J),Xe(g,"RID",u),Xe(g,"CVER",22),this.G&&Xe(g,"X-HTTP-Session-Id",this.G),Ul(this,g),z&&(this.R?p="headers="+jl(c_(z))+"&"+p:this.u&&Xp(g,this.u,z)),Qp(this.h,L),this.Ra&&Xe(g,"TYPE","init"),this.S?(Xe(g,"$req",p),Xe(g,"SID","null"),L.U=!0,Wp(L,g,null)):Wp(L,g,p),this.I=2}}else this.I==3&&(u?g_(this,u):this.i.length==0||J0(this.h)||g_(this))};function g_(u,p){var g;p?g=p.l:g=u.V++;const b=wr(u.J);Xe(b,"SID",u.M),Xe(b,"RID",g),Xe(b,"AID",u.K),Ul(u,b),u.u&&u.o&&Xp(b,u.u,u.o),g=new As(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=y_(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Qp(u.h,g),Wp(g,b,p)}function Ul(u,p){u.H&&X(u.H,function(g,b){Xe(p,b,g)}),u.l&&X({},function(g,b){Xe(p,b,g)})}function y_(u,p,g){g=Math.min(u.i.length,g);const b=u.l?d(u.l.Ka,u.l,u):null;e:{var L=u.i;let Ie=-1;for(;;){const Pt=["count="+g];Ie==-1?g>0?(Ie=L[0].g,Pt.push("ofs="+Ie)):Ie=0:Pt.push("ofs="+Ie);let qe=!0;for(let Nt=0;Nt<g;Nt++){var z=L[Nt].g;const Ir=L[Nt].map;if(z-=Ie,z<0)Ie=Math.max(0,L[Nt].g-100),qe=!1;else try{z="req"+z+"_"||"";try{var J=Ir instanceof Map?Ir:Object.entries(Ir);for(const[Fi,Rs]of J){let ks=Rs;a(Rs)&&(ks=Rl(Rs)),Pt.push(z+Fi+"="+encodeURIComponent(ks))}}catch(Fi){throw Pt.push(z+"type="+encodeURIComponent("_badmap")),Fi}}catch{b&&b(Ir)}}if(qe){J=Pt.join("&");break e}}J=void 0}return u=u.i.splice(0,g),p.G=u,J}function x_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;N||x(),D||(N(),D=!0),E.add(p,u),u.A=0}}function em(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Re(d(u.Da,u),w_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,v_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Re(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,Y(10),td(this),v_(this))};function tm(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function v_(u){u.g=new As(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=wr(u.na);Xe(p,"RID","rpc"),Xe(p,"SID",u.M),Xe(p,"AID",u.K),Xe(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&Xe(p,"TO",u.ia),Xe(p,"TYPE","xmlhttp"),Ul(u,p),u.u&&u.o&&Xp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=Xu(wr(p)),g.u=null,g.R=!0,q0(g,u)}t.Va=function(){this.C!=null&&(this.C=null,td(this),em(this),Y(19))};function rd(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function __(u,p){var g=null;if(u.g==p){rd(u),tm(u),u.g=null;var b=2}else if(Kp(u.h,p))g=p.G,Z0(u.h,p),b=1;else return;if(u.I!=0){if(p.o)if(b==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var L=u.D;b=Ts(),$e(b,new ge(b,g)),nd(u)}else x_(u);else if(L=p.m,L==3||L==0&&p.X>0||!(b==1&&Sk(u,p)||b==2&&em(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),L){case 1:Li(u,5);break;case 4:Li(u,10);break;case 3:Li(u,6);break;default:Li(u,2)}}}function w_(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Li(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),b=u.Ua;const L=!b;b=new bs(b||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Nl(b,"https"),Xu(b),L?vk(b.toString(),g):_k(b.toString(),g)}else Y(2);u.I=0,u.l&&u.l.pa(p),I_(u),m_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),Y(2)):(this.j.info("Failed to ping google.com"),Y(1))};function I_(u){if(u.I=0,u.ja=[],u.l){const p=e_(u.h);(p.length!=0||u.i.length!=0)&&(y(u.ja,p),y(u.ja,u.i),u.h.i.length=0,_(u.i),u.i.length=0),u.l.oa()}}function E_(u,p,g){var b=g instanceof bs?wr(g):new bs(g);if(b.g!="")p&&(b.g=p+"."+b.g),$l(b,b.u);else{var L=o.location;b=L.protocol,p=p?p+"."+L.hostname:L.hostname,L=+L.port;const z=new bs(null);b&&Nl(z,b),p&&(z.g=p),L&&$l(z,L),g&&(z.h=g),b=z}return g=u.G,p=u.wa,g&&p&&Xe(b,g,p),Xe(b,"VER",u.ka),Ul(u,b),b}function T_(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new ht(new Jp({ab:g})):new ht(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function S_(){}t=S_.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function sd(){}sd.prototype.g=function(u,p){return new An(u,p)};function An(u,p){xe.call(this),this.g=new p_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!C(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!C(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Fo(this)}f(An,xe),An.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},An.prototype.close=function(){Zp(this.g)},An.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=Rl(u),u=g);p.i.push(new dk(p.Ya++,u)),p.I==3&&nd(p)},An.prototype.N=function(){this.g.l=null,delete this.j,Zp(this.g),delete this.g,An.Z.N.call(this)};function A_(u){Es.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(A_,Es);function b_(){vr.call(this),this.status=1}f(b_,vr);function Fo(u){this.g=u}f(Fo,S_),Fo.prototype.ra=function(){$e(this.g,"a")},Fo.prototype.qa=function(u){$e(this.g,new A_(u))},Fo.prototype.pa=function(u){$e(this.g,new b_)},Fo.prototype.oa=function(){$e(this.g,"b")},sd.prototype.createWebChannel=sd.prototype.g,An.prototype.send=An.prototype.o,An.prototype.open=An.prototype.m,An.prototype.close=An.prototype.close,Eb=function(){return new sd},Ib=function(){return Ts()},wb=_r,Ey={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Yu.NO_ERROR=0,Yu.TIMEOUT=8,Yu.HTTP_ERROR=6,ph=Yu,B0.COMPLETE="complete",_b=B0,Vo.EventType=$i,$i.OPEN="a",$i.CLOSE="b",$i.ERROR="c",$i.MESSAGE="d",xe.prototype.listen=xe.prototype.J,dc=Vo,ht.prototype.listenOnce=ht.prototype.K,ht.prototype.getLastError=ht.prototype.Ha,ht.prototype.getLastErrorCode=ht.prototype.ya,ht.prototype.getStatus=ht.prototype.ca,ht.prototype.getResponseJson=ht.prototype.La,ht.prototype.getResponseText=ht.prototype.la,ht.prototype.send=ht.prototype.ea,ht.prototype.setWithCredentials=ht.prototype.Fa,vb=ht}).apply(typeof Sd<"u"?Sd:typeof self<"u"?self:typeof window<"u"?window:{});const y1="@firebase/firestore",x1="4.9.2";/**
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
 */class Jt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Jt.UNAUTHENTICATED=new Jt(null),Jt.GOOGLE_CREDENTIALS=new Jt("google-credentials-uid"),Jt.FIRST_PARTY=new Jt("first-party-uid"),Jt.MOCK_USER=new Jt("mock-user");/**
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
 */let gl="12.3.0";/**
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
 */const vo=new lv("@firebase/firestore");function Zo(){return vo.logLevel}function W(t,...e){if(vo.logLevel<=be.DEBUG){const n=e.map(dv);vo.debug(`Firestore (${gl}): ${t}`,...n)}}function xt(t,...e){if(vo.logLevel<=be.ERROR){const n=e.map(dv);vo.error(`Firestore (${gl}): ${t}`,...n)}}function ou(t,...e){if(vo.logLevel<=be.WARN){const n=e.map(dv);vo.warn(`Firestore (${gl}): ${t}`,...n)}}function dv(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function te(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Tb(t,r,n)}function Tb(t,e,n){let r=`FIRESTORE (${gl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw xt(r),new Error(r)}function ie(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Tb(e,s,r)}function re(t,e){return t}/**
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
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Q extends ms{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class Qn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class FM{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class zM{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Jt.UNAUTHENTICATED))}shutdown(){}}class UM{constructor(e){this.t=e,this.currentUser=Jt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ie(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new Qn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Qn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},a=c=>{W("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(W("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Qn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(W("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ie(typeof r.accessToken=="string",31837,{l:r}),new FM(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ie(e===null||typeof e=="string",2055,{h:e}),new Jt(e)}}class BM{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Jt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class GM{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new BM(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Jt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class v1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class WM{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,jn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){ie(this.o===void 0,3512);const r=i=>{i.error!=null&&W("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,W("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{W("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):W("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new v1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ie(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new v1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HM(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class hv{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=HM(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function ve(t,e){return t<e?-1:t>e?1:0}function Ty(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Lm(s)===Lm(i)?ve(s,i):Lm(s)?1:-1}return ve(t.length,e.length)}const qM=55296,KM=57343;function Lm(t){const e=t.charCodeAt(0);return e>=qM&&e<=KM}function Ba(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function Sb(t){return t+"\0"}/**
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
 */const _1="__name__";class Sr{constructor(e,n,r){n===void 0?n=0:n>e.length&&te(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&te(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Sr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Sr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Sr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return ve(e.length,n.length)}static compareSegments(e,n){const r=Sr.isNumericId(e),s=Sr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Sr.extractNumericId(e).compare(Sr.extractNumericId(n)):Ty(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return fi.fromString(e.substring(4,e.length-2))}}class De extends Sr{construct(e,n,r){return new De(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Q(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new De(n)}static emptyPath(){return new De([])}}const QM=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class at extends Sr{construct(e,n,r){return new at(e,n,r)}static isValidIdentifier(e){return QM.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),at.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===_1}static keyField(){return new at([_1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Q(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Q(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Q(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Q(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new at(n)}static emptyPath(){return new at([])}}/**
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
 */class ee{constructor(e){this.path=e}static fromPath(e){return new ee(De.fromString(e))}static fromName(e){return new ee(De.fromString(e).popFirst(5))}static empty(){return new ee(De.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&De.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return De.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ee(new De(e.slice()))}}/**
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
 */function Ab(t,e,n){if(!n)throw new Q(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function YM(t,e,n,r){if(e===!0&&r===!0)throw new Q(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function w1(t){if(!ee.isDocumentKey(t))throw new Q(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function I1(t){if(ee.isDocumentKey(t))throw new Q(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function bb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function fv(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":te(12329,{type:typeof t})}function en(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Q(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=fv(t);throw new Q(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function bt(t,e){const n={typeString:t};return e&&(n.value=e),n}function Cu(t,e){if(!bb(t))throw new Q(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Q(B.INVALID_ARGUMENT,n);return!0}/**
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
 */const E1=-62135596800,T1=1e6;class Fe{static now(){return Fe.fromMillis(Date.now())}static fromDate(e){return Fe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*T1);return new Fe(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Q(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<E1)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/T1}_compareTo(e){return this.seconds===e.seconds?ve(this.nanoseconds,e.nanoseconds):ve(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Fe._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Cu(e,Fe._jsonSchema))return new Fe(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-E1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Fe._jsonSchemaVersion="firestore/timestamp/1.0",Fe._jsonSchema={type:bt("string",Fe._jsonSchemaVersion),seconds:bt("number"),nanoseconds:bt("number")};/**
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
 */class ce{static fromTimestamp(e){return new ce(e)}static min(){return new ce(new Fe(0,0))}static max(){return new ce(new Fe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ga=-1;class cf{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function Sy(t){return t.fields.find(e=>e.kind===2)}function Wi(t){return t.fields.filter(e=>e.kind!==2)}cf.UNKNOWN_ID=-1;class mh{constructor(e,n){this.fieldPath=e,this.kind=n}}class au{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new au(0,Ln.min())}}function Pb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ce.fromTimestamp(r===1e9?new Fe(n+1,0):new Fe(n,r));return new Ln(s,ee.empty(),e)}function Cb(t){return new Ln(t.readTime,t.key,Ga)}class Ln{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Ln(ce.min(),ee.empty(),Ga)}static max(){return new Ln(ce.max(),ee.empty(),Ga)}}function pv(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ee.comparator(t.documentKey,e.documentKey),n!==0?n:ve(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Rb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class kb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function bi(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==Rb)throw t;W("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class O{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&te(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new O((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof O?n:O.resolve(n)}catch(n){return O.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):O.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):O.reject(n)}static resolve(e){return new O((n,r)=>{n(e)})}static reject(e){return new O((n,r)=>{r(e)})}static waitFor(e){return new O((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},c=>r(c))}),o=!0,i===s&&n()})}static or(e){let n=O.resolve(!1);for(const r of e)n=n.next(s=>s?O.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new O((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const d=c;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new O((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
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
 */const kn="SimpleDb";class hp{static open(e,n,r,s){try{return new hp(n,e.transaction(s,r))}catch(i){throw new bc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new Qn,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new bc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=mv(r.target.error);this.S.reject(new bc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(W(kn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new XM(n)}}class pi{static delete(e){return W(kn,"Removing database:",e),qi(ib().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!hb())return!1;if(pi.F())return!0;const e=jt(),n=pi.M(e),r=0<n&&n<10,s=jb(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,pi.M(jt())===12.2&&xt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(W(kn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new bc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Q(B.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Q(B.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new bc(e,o))},s.onupgradeneeded=i=>{W(kn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{W(kn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=hp.open(this.db,e,i?"readonly":"readwrite",r),c=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),O.reject(d))).toPromise();return c.catch(()=>{}),await a.D,c}catch(a){const c=a,d=c.name!=="FirebaseError"&&o<3;if(W(kn,"Transaction failed with error:",c.message,"Retrying:",d),this.close(),!d)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}}function jb(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class JM{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return qi(this.U.delete())}}class bc extends Q{constructor(e,n){super(B.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function Pi(t){return t.name==="IndexedDbTransactionError"}class XM{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(W(kn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(W(kn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),qi(r)}add(e){return W(kn,"ADD",this.store.name,e,e),qi(this.store.add(e))}get(e){return qi(this.store.get(e)).next(n=>(n===void 0&&(n=null),W(kn,"GET",this.store.name,e,n),n))}delete(e){return W(kn,"DELETE",this.store.name,e),qi(this.store.delete(e))}count(){return W(kn,"COUNT",this.store.name),qi(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new O((o,a)=>{i.onerror=c=>{a(c.target.error)},i.onsuccess=c=>{o(c.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,c)=>{o.push(c)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new O((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){W(kn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new O((r,s)=>{n.onerror=i=>{const o=mv(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new O((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const c=new JM(a),d=n(a.primaryKey,a.value,c);if(d instanceof O){const h=d.catch(f=>(c.done(),O.reject(f)));r.push(h)}c.isDone?s():c.G===null?a.continue():a.continue(c.G)}}).next(()=>O.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function qi(t){return new O((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=mv(r.target.error);n(s)}})}let S1=!1;function mv(t){const e=pi.M(jt());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return S1||(S1=!0,setTimeout(()=>{throw r},0)),r}}return t}const Pc="IndexBackfiller";class ZM{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){W(Pc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();W(Pc,`Documents written: ${n}`)}catch(n){Pi(n)?W(Pc,"Ignoring IndexedDB error during index backfill: ",n):await bi(n)}await this.re(6e4)})}}class eV{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return O.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return W(Pc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(W(Pc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=Cb(i);pv(o,r)>0&&(r=o)}),new Ln(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class yn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}yn.ce=-1;/**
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
 */const ao=-1;function Ru(t){return t==null}function lu(t){return t===0&&1/t==-1/0}function Db(t){return typeof t=="number"&&Number.isInteger(t)&&!lu(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */const uf="";function tn(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=A1(e)),e=tV(t.get(n),e);return A1(e)}function tV(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case uf:n+="";break;default:n+=i}}return n}function A1(t){return t+uf+""}function Cr(t){const e=t.length;if(ie(e>=2,64408,{path:t}),e===2)return ie(t.charAt(0)===uf&&t.charAt(1)==="",56145,{path:t}),De.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(uf,i);switch((o<0||o>n)&&te(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let c;s.length===0?c=a:(s+=a,c=s,s=""),r.push(c);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:te(61167,{path:t})}i=o+2}return new De(r)}/**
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
 */const Hi="remoteDocuments",ku="owner",Bo="owner",cu="mutationQueues",nV="userId",or="mutations",b1="batchId",to="userMutationsIndex",P1=["userId","batchId"];/**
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
 */function gh(t,e){return[t,tn(e)]}function Nb(t,e,n){return[t,tn(e),n]}const rV={},Wa="documentMutations",df="remoteDocumentsV14",sV=["prefixPath","collectionGroup","readTime","documentId"],yh="documentKeyIndex",iV=["prefixPath","collectionGroup","documentId"],$b="collectionGroupIndex",oV=["collectionGroup","readTime","prefixPath","documentId"],uu="remoteDocumentGlobal",Ay="remoteDocumentGlobalKey",Ha="targets",Mb="queryTargetsIndex",aV=["canonicalId","targetId"],qa="targetDocuments",lV=["targetId","path"],gv="documentTargetsIndex",cV=["path","targetId"],hf="targetGlobalKey",lo="targetGlobal",du="collectionParents",uV=["collectionId","parent"],Ka="clientMetadata",dV="clientId",fp="bundles",hV="bundleId",pp="namedQueries",fV="name",yv="indexConfiguration",pV="indexId",by="collectionGroupIndex",mV="collectionGroup",Cc="indexState",gV=["indexId","uid"],Vb="sequenceNumberIndex",yV=["uid","sequenceNumber"],Rc="indexEntries",xV=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Ob="documentKeyIndex",vV=["indexId","uid","orderedDocumentKey"],mp="documentOverlays",_V=["userId","collectionPath","documentId"],Py="collectionPathOverlayIndex",wV=["userId","collectionPath","largestBatchId"],Lb="collectionGroupOverlayIndex",IV=["userId","collectionGroup","largestBatchId"],xv="globals",EV="name",Fb=[cu,or,Wa,Hi,Ha,ku,lo,qa,Ka,uu,du,fp,pp],TV=[...Fb,mp],zb=[cu,or,Wa,df,Ha,ku,lo,qa,Ka,uu,du,fp,pp,mp],Ub=zb,vv=[...Ub,yv,Cc,Rc],SV=vv,Bb=[...vv,xv],AV=Bb;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cy extends kb{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function Dt(t,e){const n=re(t);return pi.O(n.le,e)}/**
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
 */function C1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Ci(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Gb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class Je{constructor(e,n){this.comparator=e,this.root=n||Bt.EMPTY}insert(e,n){return new Je(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Bt.BLACK,null,null))}remove(e){return new Je(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Bt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ad(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ad(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ad(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ad(this.root,e,this.comparator,!0)}}class Ad{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Bt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??Bt.RED,this.left=s??Bt.EMPTY,this.right=i??Bt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new Bt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Bt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return Bt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Bt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Bt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw te(43730,{key:this.key,value:this.value});if(this.right.isRed())throw te(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw te(27949);return e+(this.isRed()?0:1)}}Bt.EMPTY=null,Bt.RED=!0,Bt.BLACK=!1;Bt.EMPTY=new class{constructor(){this.size=0}get key(){throw te(57766)}get value(){throw te(16141)}get color(){throw te(16727)}get left(){throw te(29726)}get right(){throw te(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new Bt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class Be{constructor(e){this.comparator=e,this.data=new Je(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new R1(this.data.getIterator())}getIteratorFrom(e){return new R1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Be)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Be(this.comparator);return n.data=e,n}}class R1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Go(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xn{constructor(e){this.fields=e,e.sort(at.comparator)}static empty(){return new xn([])}unionWith(e){let n=new Be(at.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new xn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Ba(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Wb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _t{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Wb("Invalid base64 string: "+i):i}}(e);return new _t(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new _t(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ve(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}_t.EMPTY_BYTE_STRING=new _t("");const bV=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function us(t){if(ie(!!t,39018),typeof t=="string"){let e=0;const n=bV.exec(t);if(ie(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:rt(t.seconds),nanos:rt(t.nanos)}}function rt(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ds(t){return typeof t=="string"?_t.fromBase64String(t):_t.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hb="server_timestamp",qb="__type__",Kb="__previous_value__",Qb="__local_write_time__";function _v(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[qb])==null?void 0:r.stringValue)===Hb}function gp(t){const e=t.mapValue.fields[Kb];return _v(e)?gp(e):e}function hu(t){const e=us(t.mapValue.fields[Qb].timestampValue);return new Fe(e.seconds,e.nanos)}/**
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
 */class PV{constructor(e,n,r,s,i,o,a,c,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=h}}const ff="(default)";class _o{constructor(e,n){this.projectId=e,this.database=n||ff}static empty(){return new _o("","")}get isDefaultDatabase(){return this.database===ff}isEqual(e){return e instanceof _o&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wv="__type__",Yb="__max__",Ys={mapValue:{fields:{__type__:{stringValue:Yb}}}},Iv="__vector__",Qa="value",xh={nullValue:"NULL_VALUE"};function xi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?_v(t)?4:Jb(t)?9007199254740991:yp(t)?10:11:te(28295,{value:t})}function Or(t,e){if(t===e)return!0;const n=xi(t);if(n!==xi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return hu(t).isEqual(hu(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=us(s.timestampValue),a=us(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ds(s.bytesValue).isEqual(ds(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return rt(s.geoPointValue.latitude)===rt(i.geoPointValue.latitude)&&rt(s.geoPointValue.longitude)===rt(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return rt(s.integerValue)===rt(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=rt(s.doubleValue),a=rt(i.doubleValue);return o===a?lu(o)===lu(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return Ba(t.arrayValue.values||[],e.arrayValue.values||[],Or);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(C1(o)!==C1(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!Or(o[c],a[c])))return!1;return!0}(t,e);default:return te(52216,{left:t})}}function fu(t,e){return(t.values||[]).find(n=>Or(n,e))!==void 0}function vi(t,e){if(t===e)return 0;const n=xi(t),r=xi(e);if(n!==r)return ve(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return ve(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=rt(i.integerValue||i.doubleValue),c=rt(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return k1(t.timestampValue,e.timestampValue);case 4:return k1(hu(t),hu(e));case 5:return Ty(t.stringValue,e.stringValue);case 6:return function(i,o){const a=ds(i),c=ds(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),c=o.split("/");for(let d=0;d<a.length&&d<c.length;d++){const h=ve(a[d],c[d]);if(h!==0)return h}return ve(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=ve(rt(i.latitude),rt(o.latitude));return a!==0?a:ve(rt(i.longitude),rt(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return j1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,_,y,A;const a=i.fields||{},c=o.fields||{},d=(m=a[Qa])==null?void 0:m.arrayValue,h=(_=c[Qa])==null?void 0:_.arrayValue,f=ve(((y=d==null?void 0:d.values)==null?void 0:y.length)||0,((A=h==null?void 0:h.values)==null?void 0:A.length)||0);return f!==0?f:j1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Ys.mapValue&&o===Ys.mapValue)return 0;if(i===Ys.mapValue)return 1;if(o===Ys.mapValue)return-1;const a=i.fields||{},c=Object.keys(a),d=o.fields||{},h=Object.keys(d);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const m=Ty(c[f],h[f]);if(m!==0)return m;const _=vi(a[c[f]],d[h[f]]);if(_!==0)return _}return ve(c.length,h.length)}(t.mapValue,e.mapValue);default:throw te(23264,{he:n})}}function k1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ve(t,e);const n=us(t),r=us(e),s=ve(n.seconds,r.seconds);return s!==0?s:ve(n.nanos,r.nanos)}function j1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=vi(n[s],r[s]);if(i)return i}return ve(n.length,r.length)}function Ya(t){return Ry(t)}function Ry(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=us(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ds(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ee.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Ry(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Ry(n.fields[o])}`;return s+"}"}(t.mapValue):te(61005,{value:t})}function vh(t){switch(xi(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=gp(t);return e?16+vh(e):16;case 5:return 2*t.stringValue.length;case 6:return ds(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+vh(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Ci(r.fields,(i,o)=>{s+=i.length+vh(o)}),s}(t.mapValue);default:throw te(13486,{value:t})}}function Ev(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function ky(t){return!!t&&"integerValue"in t}function pu(t){return!!t&&"arrayValue"in t}function D1(t){return!!t&&"nullValue"in t}function N1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function _h(t){return!!t&&"mapValue"in t}function yp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[wv])==null?void 0:r.stringValue)===Iv}function kc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Ci(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=kc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=kc(t.arrayValue.values[n]);return e}return{...t}}function Jb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Yb}const Xb={mapValue:{fields:{[wv]:{stringValue:Iv},[Qa]:{arrayValue:{}}}}};function CV(t){return"nullValue"in t?xh:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?Ev(_o.empty(),ee.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?yp(t)?Xb:{mapValue:{}}:te(35942,{value:t})}function RV(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?Ev(_o.empty(),ee.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Xb:"mapValue"in t?yp(t)?{mapValue:{}}:Ys:te(61959,{value:t})}function $1(t,e){const n=vi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function M1(t,e){const n=vi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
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
 */class Gt{constructor(e){this.value=e}static empty(){return new Gt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!_h(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=kc(n)}setAll(e){let n=at.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=kc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());_h(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Or(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];_h(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Ci(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Gt(kc(this.value))}}function Zb(t){const e=[];return Ci(t.fields,(n,r)=>{const s=new at([n]);if(_h(r)){const i=Zb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new xn(e)}/**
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
 */class it{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new it(e,0,ce.min(),ce.min(),ce.min(),Gt.empty(),0)}static newFoundDocument(e,n,r,s){return new it(e,1,n,ce.min(),r,s,0)}static newNoDocument(e,n){return new it(e,2,n,ce.min(),ce.min(),Gt.empty(),0)}static newUnknownDocument(e,n){return new it(e,3,n,ce.min(),ce.min(),Gt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ce.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Gt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Gt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ce.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof it&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new it(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Ja{constructor(e,n){this.position=e,this.inclusive=n}}function V1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=ee.comparator(ee.fromName(o.referenceValue),n.key):r=vi(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function O1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Or(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class pf{constructor(e,n="asc"){this.field=e,this.dir=n}}function kV(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class eP{}class Ce extends eP{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new jV(e,n,r):n==="array-contains"?new $V(e,r):n==="in"?new oP(e,r):n==="not-in"?new MV(e,r):n==="array-contains-any"?new VV(e,r):new Ce(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new DV(e,r):new NV(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(vi(n,this.value)):n!==null&&xi(this.value)===xi(n)&&this.matchesComparison(vi(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return te(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class We extends eP{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new We(e,n)}matches(e){return Xa(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Xa(t){return t.op==="and"}function jy(t){return t.op==="or"}function Tv(t){return tP(t)&&Xa(t)}function tP(t){for(const e of t.filters)if(e instanceof We)return!1;return!0}function Dy(t){if(t instanceof Ce)return t.field.canonicalString()+t.op.toString()+Ya(t.value);if(Tv(t))return t.filters.map(e=>Dy(e)).join(",");{const e=t.filters.map(n=>Dy(n)).join(",");return`${t.op}(${e})`}}function nP(t,e){return t instanceof Ce?function(r,s){return s instanceof Ce&&r.op===s.op&&r.field.isEqual(s.field)&&Or(r.value,s.value)}(t,e):t instanceof We?function(r,s){return s instanceof We&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&nP(o,s.filters[a]),!0):!1}(t,e):void te(19439)}function rP(t,e){const n=t.filters.concat(e);return We.create(n,t.op)}function sP(t){return t instanceof Ce?function(n){return`${n.field.canonicalString()} ${n.op} ${Ya(n.value)}`}(t):t instanceof We?function(n){return n.op.toString()+" {"+n.getFilters().map(sP).join(" ,")+"}"}(t):"Filter"}class jV extends Ce{constructor(e,n,r){super(e,n,r),this.key=ee.fromName(r.referenceValue)}matches(e){const n=ee.comparator(e.key,this.key);return this.matchesComparison(n)}}class DV extends Ce{constructor(e,n){super(e,"in",n),this.keys=iP("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class NV extends Ce{constructor(e,n){super(e,"not-in",n),this.keys=iP("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function iP(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ee.fromName(r.referenceValue))}class $V extends Ce{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return pu(n)&&fu(n.arrayValue,this.value)}}class oP extends Ce{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&fu(this.value.arrayValue,n)}}class MV extends Ce{constructor(e,n){super(e,"not-in",n)}matches(e){if(fu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!fu(this.value.arrayValue,n)}}class VV extends Ce{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!pu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>fu(this.value.arrayValue,r))}}/**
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
 */class OV{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function Ny(t,e=null,n=[],r=[],s=null,i=null,o=null){return new OV(t,e,n,r,s,i,o)}function wo(t){const e=re(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Dy(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Ru(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ya(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ya(r)).join(",")),e.Te=n}return e.Te}function ju(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!kV(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!nP(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!O1(t.startAt,e.startAt)&&O1(t.endAt,e.endAt)}function mf(t){return ee.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function gf(t,e){return t.filters.filter(n=>n instanceof Ce&&n.field.isEqual(e))}function L1(t,e,n){let r=xh,s=!0;for(const i of gf(t,e)){let o=xh,a=!0;switch(i.op){case"<":case"<=":o=CV(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=xh}$1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];$1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function F1(t,e,n){let r=Ys,s=!0;for(const i of gf(t,e)){let o=Ys,a=!0;switch(i.op){case">=":case">":o=RV(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Ys}M1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];M1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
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
 */class xp{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function aP(t,e,n,r,s,i,o,a){return new xp(t,e,n,r,s,i,o,a)}function Du(t){return new xp(t)}function z1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function LV(t){return t.collectionGroup!==null}function jc(t){const e=re(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Be(at.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new pf(i,r))}),n.has(at.keyField().canonicalString())||e.Ie.push(new pf(at.keyField(),r))}return e.Ie}function Vn(t){const e=re(t);return e.Ee||(e.Ee=FV(e,jc(t))),e.Ee}function FV(t,e){if(t.limitType==="F")return Ny(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new pf(s.field,i)});const n=t.endAt?new Ja(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Ja(t.startAt.position,t.startAt.inclusive):null;return Ny(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function $y(t,e,n){return new xp(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function vp(t,e){return ju(Vn(t),Vn(e))&&t.limitType===e.limitType}function lP(t){return`${wo(Vn(t))}|lt:${t.limitType}`}function ea(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>sP(s)).join(", ")}]`),Ru(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ya(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ya(s)).join(",")),`Target(${r})`}(Vn(t))}; limitType=${t.limitType})`}function Nu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ee.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of jc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,c){const d=V1(o,a,c);return o.inclusive?d<=0:d<0}(r.startAt,jc(r),s)||r.endAt&&!function(o,a,c){const d=V1(o,a,c);return o.inclusive?d>=0:d>0}(r.endAt,jc(r),s))}(t,e)}function cP(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function uP(t){return(e,n)=>{let r=!1;for(const s of jc(t)){const i=zV(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function zV(t,e,n){const r=t.field.isKeyField()?ee.comparator(e.key,n.key):function(i,o,a){const c=o.data.field(i),d=a.data.field(i);return c!==null&&d!==null?vi(c,d):te(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return te(19790,{direction:t.dir})}}/**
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
 */class gs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Ci(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Gb(this.inner)}size(){return this.innerSize}}/**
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
 */const UV=new Je(ee.comparator);function $n(){return UV}const dP=new Je(ee.comparator);function hc(...t){let e=dP;for(const n of t)e=e.insert(n.key,n);return e}function hP(t){let e=dP;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Rr(){return Dc()}function fP(){return Dc()}function Dc(){return new gs(t=>t.toString(),(t,e)=>t.isEqual(e))}const BV=new Je(ee.comparator),GV=new Be(ee.comparator);function Te(...t){let e=GV;for(const n of t)e=e.add(n);return e}const WV=new Be(ve);function Sv(){return WV}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Av(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:lu(e)?"-0":e}}function pP(t){return{integerValue:""+t}}function mP(t,e){return Db(e)?pP(e):Av(t,e)}/**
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
 */class _p{constructor(){this._=void 0}}function HV(t,e,n){return t instanceof Za?function(s,i){const o={fields:{[qb]:{stringValue:Hb},[Qb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&_v(i)&&(i=gp(i)),i&&(o.fields[Kb]=i),{mapValue:o}}(n,e):t instanceof Io?yP(t,e):t instanceof Eo?xP(t,e):function(s,i){const o=gP(s,i),a=U1(o)+U1(s.Ae);return ky(o)&&ky(s.Ae)?pP(a):Av(s.serializer,a)}(t,e)}function qV(t,e,n){return t instanceof Io?yP(t,e):t instanceof Eo?xP(t,e):n}function gP(t,e){return t instanceof el?function(r){return ky(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Za extends _p{}class Io extends _p{constructor(e){super(),this.elements=e}}function yP(t,e){const n=vP(e);for(const r of t.elements)n.some(s=>Or(s,r))||n.push(r);return{arrayValue:{values:n}}}class Eo extends _p{constructor(e){super(),this.elements=e}}function xP(t,e){let n=vP(e);for(const r of t.elements)n=n.filter(s=>!Or(s,r));return{arrayValue:{values:n}}}class el extends _p{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function U1(t){return rt(t.integerValue||t.doubleValue)}function vP(t){return pu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class $u{constructor(e,n){this.field=e,this.transform=n}}function KV(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Io&&s instanceof Io||r instanceof Eo&&s instanceof Eo?Ba(r.elements,s.elements,Or):r instanceof el&&s instanceof el?Or(r.Ae,s.Ae):r instanceof Za&&s instanceof Za}(t.transform,e.transform)}class QV{constructor(e,n){this.version=e,this.transformResults=n}}class lt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new lt}static exists(e){return new lt(void 0,e)}static updateTime(e){return new lt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function wh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class wp{}function _P(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new xl(t.key,lt.none()):new yl(t.key,t.data,lt.none());{const n=t.data,r=Gt.empty();let s=new Be(at.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new ys(t.key,r,new xn(s.toArray()),lt.none())}}function YV(t,e,n){t instanceof yl?function(s,i,o){const a=s.value.clone(),c=G1(s.fieldTransforms,i,o.transformResults);a.setAll(c),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof ys?function(s,i,o){if(!wh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=G1(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(wP(s)),c.setAll(a),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Nc(t,e,n,r){return t instanceof yl?function(i,o,a,c){if(!wh(i.precondition,o))return a;const d=i.value.clone(),h=W1(i.fieldTransforms,c,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof ys?function(i,o,a,c){if(!wh(i.precondition,o))return a;const d=W1(i.fieldTransforms,c,o),h=o.data;return h.setAll(wP(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return wh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function JV(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=gP(r.transform,s||null);i!=null&&(n===null&&(n=Gt.empty()),n.set(r.field,i))}return n||null}function B1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ba(r,s,(i,o)=>KV(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class yl extends wp{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class ys extends wp{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function wP(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function G1(t,e,n){const r=new Map;ie(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,qV(o,a,n[s]))}return r}function W1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,HV(i,o,e))}return r}class xl extends wp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class bv extends wp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Pv{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&YV(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Nc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Nc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=fP();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const c=_P(o,a);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(ce.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Te())}isEqual(e){return this.batchId===e.batchId&&Ba(this.mutations,e.mutations,(n,r)=>B1(n,r))&&Ba(this.baseMutations,e.baseMutations,(n,r)=>B1(n,r))}}class Cv{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){ie(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return BV}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Cv(e,n,r,s)}}/**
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
 */let Rv=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class XV{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var wt,ke;function IP(t){switch(t){case B.OK:return te(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return te(15467,{code:t})}}function EP(t){if(t===void 0)return xt("GRPC error has no .code"),B.UNKNOWN;switch(t){case wt.OK:return B.OK;case wt.CANCELLED:return B.CANCELLED;case wt.UNKNOWN:return B.UNKNOWN;case wt.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case wt.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case wt.INTERNAL:return B.INTERNAL;case wt.UNAVAILABLE:return B.UNAVAILABLE;case wt.UNAUTHENTICATED:return B.UNAUTHENTICATED;case wt.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case wt.NOT_FOUND:return B.NOT_FOUND;case wt.ALREADY_EXISTS:return B.ALREADY_EXISTS;case wt.PERMISSION_DENIED:return B.PERMISSION_DENIED;case wt.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case wt.ABORTED:return B.ABORTED;case wt.OUT_OF_RANGE:return B.OUT_OF_RANGE;case wt.UNIMPLEMENTED:return B.UNIMPLEMENTED;case wt.DATA_LOSS:return B.DATA_LOSS;default:return te(39323,{code:t})}}(ke=wt||(wt={}))[ke.OK=0]="OK",ke[ke.CANCELLED=1]="CANCELLED",ke[ke.UNKNOWN=2]="UNKNOWN",ke[ke.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ke[ke.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ke[ke.NOT_FOUND=5]="NOT_FOUND",ke[ke.ALREADY_EXISTS=6]="ALREADY_EXISTS",ke[ke.PERMISSION_DENIED=7]="PERMISSION_DENIED",ke[ke.UNAUTHENTICATED=16]="UNAUTHENTICATED",ke[ke.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ke[ke.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ke[ke.ABORTED=10]="ABORTED",ke[ke.OUT_OF_RANGE=11]="OUT_OF_RANGE",ke[ke.UNIMPLEMENTED=12]="UNIMPLEMENTED",ke[ke.INTERNAL=13]="INTERNAL",ke[ke.UNAVAILABLE=14]="UNAVAILABLE",ke[ke.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function ZV(){return new TextEncoder}/**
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
 */const e4=new fi([4294967295,4294967295],0);function H1(t){const e=ZV().encode(t),n=new xb;return n.update(e),new Uint8Array(n.digest())}function q1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new fi([n,r],0),new fi([s,i],0)]}class kv{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new fc(`Invalid padding: ${n}`);if(r<0)throw new fc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new fc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new fc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=fi.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(fi.fromNumber(r)));return s.compare(e4)===1&&(s=new fi([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=H1(e),[r,s]=q1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new kv(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=H1(e),[r,s]=q1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class fc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class Mu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Vu.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Mu(ce.min(),s,new Je(ve),$n(),Te())}}class Vu{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Vu(r,n,Te(),Te(),Te())}}/**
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
 */class Ih{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class TP{constructor(e,n){this.targetId=e,this.Ce=n}}class SP{constructor(e,n,r=_t.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class K1{constructor(){this.ve=0,this.Fe=Q1(),this.Me=_t.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Te(),n=Te(),r=Te();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:te(38017,{changeType:i})}}),new Vu(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=Q1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ie(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class t4{constructor(e){this.Ge=e,this.ze=new Map,this.je=$n(),this.Je=bd(),this.He=bd(),this.Ye=new Je(ve)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:te(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(mf(i))if(r===0){const o=new ee(i.path);this.et(n,o,it.newNoDocument(o,ce.min()))}else ie(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),c=a?this.ct(a,e,o):1;if(c!==0){this.it(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=ds(r).toUint8Array()}catch(c){if(c instanceof Wb)return ou("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new kv(o,s,i)}catch(c){return ou(c instanceof fc?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&mf(a.target)){const c=new ee(a.target.path);this.It(c).has(o)||this.Et(o,c)||this.et(o,c,it.newNoDocument(c,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Te();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Mu(e,n,this.Ye,this.je,r);return this.je=$n(),this.Je=bd(),this.He=bd(),this.Ye=new Je(ve),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new K1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Be(ve),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Be(ve),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||W("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new K1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function bd(){return new Je(ee.comparator)}function Q1(){return new Je(ee.comparator)}const n4={asc:"ASCENDING",desc:"DESCENDING"},r4={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},s4={and:"AND",or:"OR"};class i4{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function My(t,e){return t.useProto3Json||Ru(e)?e:{value:e}}function tl(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function AP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function o4(t,e){return tl(t,e.toTimestamp())}function Ft(t){return ie(!!t,49232),ce.fromTimestamp(function(n){const r=us(n);return new Fe(r.seconds,r.nanos)}(t))}function jv(t,e){return Vy(t,e).canonicalString()}function Vy(t,e){const n=function(s){return new De(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function bP(t){const e=De.fromString(t);return ie(MP(e),10190,{key:e.toString()}),e}function mu(t,e){return jv(t.databaseId,e.path)}function Zr(t,e){const n=bP(e);if(n.get(1)!==t.databaseId.projectId)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Q(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ee(RP(n))}function PP(t,e){return jv(t.databaseId,e)}function CP(t){const e=bP(t);return e.length===4?De.emptyPath():RP(e)}function Oy(t){return new De(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function RP(t){return ie(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Y1(t,e,n){return{name:mu(t,e),fields:n.value.mapValue.fields}}function a4(t,e,n){const r=Zr(t,e.name),s=Ft(e.updateTime),i=e.createTime?Ft(e.createTime):ce.min(),o=new Gt({mapValue:{fields:e.fields}}),a=it.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function l4(t,e){return"found"in e?function(r,s){ie(!!s.found,43571),s.found.name,s.found.updateTime;const i=Zr(r,s.found.name),o=Ft(s.found.updateTime),a=s.found.createTime?Ft(s.found.createTime):ce.min(),c=new Gt({mapValue:{fields:s.found.fields}});return it.newFoundDocument(i,o,a,c)}(t,e):"missing"in e?function(r,s){ie(!!s.missing,3894),ie(!!s.readTime,22933);const i=Zr(r,s.missing),o=Ft(s.readTime);return it.newNoDocument(i,o)}(t,e):te(7234,{result:e})}function c4(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:te(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(ie(h===void 0||typeof h=="string",58123),_t.fromBase64String(h||"")):(ie(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),_t.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?B.UNKNOWN:EP(d.code);return new Q(h,d.message||"")}(o);n=new SP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Zr(t,r.document.name),i=Ft(r.document.updateTime),o=r.document.createTime?Ft(r.document.createTime):ce.min(),a=new Gt({mapValue:{fields:r.document.fields}}),c=it.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new Ih(d,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Zr(t,r.document),i=r.readTime?Ft(r.readTime):ce.min(),o=it.newNoDocument(s,i),a=r.removedTargetIds||[];n=new Ih([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Zr(t,r.document),i=r.removedTargetIds||[];n=new Ih([],i,s,null)}else{if(!("filter"in e))return te(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new XV(s,i),a=r.targetId;n=new TP(a,o)}}return n}function gu(t,e){let n;if(e instanceof yl)n={update:Y1(t,e.key,e.value)};else if(e instanceof xl)n={delete:mu(t,e.key)};else if(e instanceof ys)n={update:Y1(t,e.key,e.data),updateMask:m4(e.fieldMask)};else{if(!(e instanceof bv))return te(16599,{Vt:e.type});n={verify:mu(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof Za)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Io)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Eo)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof el)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw te(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:o4(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:te(27497)}(t,e.precondition)),n}function Ly(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?lt.updateTime(Ft(i.updateTime)):i.exists!==void 0?lt.exists(i.exists):lt.none()}(e.currentDocument):lt.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let c=null;if("setToServerValue"in a)ie(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),c=new Za;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];c=new Io(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];c=new Eo(h)}else"increment"in a?c=new el(o,a.increment):te(16584,{proto:a});const d=at.fromServerFormat(a.fieldPath);return new $u(d,c)}(t,s)):[];if(e.update){e.update.name;const s=Zr(t,e.update.name),i=new Gt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(c){const d=c.fieldPaths||[];return new xn(d.map(h=>at.fromServerFormat(h)))}(e.updateMask);return new ys(s,i,o,n,r)}return new yl(s,i,n,r)}if(e.delete){const s=Zr(t,e.delete);return new xl(s,n)}if(e.verify){const s=Zr(t,e.verify);return new bv(s,n)}return te(1463,{proto:e})}function u4(t,e){return t&&t.length>0?(ie(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Ft(s.updateTime):Ft(i);return o.isEqual(ce.min())&&(o=Ft(i)),new QV(o,s.transformResults||[])}(n,e))):[]}function kP(t,e){return{documents:[PP(t,e.path)]}}function jP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=PP(t,s);const i=function(d){if(d.length!==0)return $P(We.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:ta(m.field),direction:h4(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=My(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function DP(t){let e=CP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){ie(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=NP(f);return m instanceof We&&Tv(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(y){return new pf(na(y.field),function(T){switch(T){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(y.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Ru(m)?null:m}(n.limit));let c=null;n.startAt&&(c=function(f){const m=!!f.before,_=f.values||[];return new Ja(_,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,_=f.values||[];return new Ja(_,m)}(n.endAt)),aP(e,s,o,i,a,"F",c,d)}function d4(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return te(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function NP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=na(n.unaryFilter.field);return Ce.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=na(n.unaryFilter.field);return Ce.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=na(n.unaryFilter.field);return Ce.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=na(n.unaryFilter.field);return Ce.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return te(61313);default:return te(60726)}}(t):t.fieldFilter!==void 0?function(n){return Ce.create(na(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return te(58110);default:return te(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return We.create(n.compositeFilter.filters.map(r=>NP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return te(1026)}}(n.compositeFilter.op))}(t):te(30097,{filter:t})}function h4(t){return n4[t]}function f4(t){return r4[t]}function p4(t){return s4[t]}function ta(t){return{fieldPath:t.canonicalString()}}function na(t){return at.fromServerFormat(t.fieldPath)}function $P(t){return t instanceof Ce?function(n){if(n.op==="=="){if(N1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NAN"}};if(D1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(N1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NOT_NAN"}};if(D1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ta(n.field),op:f4(n.op),value:n.value}}}(t):t instanceof We?function(n){const r=n.getFilters().map(s=>$P(s));return r.length===1?r[0]:{compositeFilter:{op:p4(n.op),filters:r}}}(t):te(54877,{filter:t})}function m4(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function MP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class Qr{constructor(e,n,r,s,i=ce.min(),o=ce.min(),a=_t.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new Qr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Qr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Qr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Qr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class VP{constructor(e){this.yt=e}}function g4(t,e){let n;if(e.document)n=a4(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=ee.fromSegments(e.noDocument.path),s=So(e.noDocument.readTime);n=it.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return te(56709);{const r=ee.fromSegments(e.unknownDocument.path),s=So(e.unknownDocument.version);n=it.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Fe(s[0],s[1]);return ce.fromTimestamp(i)}(e.readTime)),n}function J1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:yf(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:mu(i,o.key),fields:o.data.value.mapValue.fields,updateTime:tl(i,o.version.toTimestamp()),createTime:tl(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:To(e.version)};else{if(!e.isUnknownDocument())return te(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:To(e.version)}}return r}function yf(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function To(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function So(t){const e=new Fe(t.seconds,t.nanoseconds);return ce.fromTimestamp(e)}function Ki(t,e){const n=(e.baseMutations||[]).map(i=>Ly(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>Ly(t.yt,i)),s=Fe.fromMillis(e.localWriteTimeMs);return new Pv(e.batchId,s,n,r)}function pc(t){const e=So(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?So(t.lastLimboFreeSnapshotVersion):ce.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return ie(o===1,1966,{count:o}),Vn(Du(CP(i.documents[0])))}(t.query):function(i){return Vn(DP(i))}(t.query),new Qr(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,_t.fromBase64String(t.resumeToken))}function OP(t,e){const n=To(e.snapshotVersion),r=To(e.lastLimboFreeSnapshotVersion);let s;s=mf(e.target)?kP(t.yt,e.target):jP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:wo(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function LP(t){const e=DP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?$y(e,e.limit,"L"):e}function Fm(t,e){return new Rv(e.largestBatchId,Ly(t.yt,e.overlayMutation))}function X1(t,e){const n=e.path.lastSegment();return[t,tn(e.path.popLast()),n]}function Z1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:To(r.readTime),documentKey:tn(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y4{getBundleMetadata(e,n){return eI(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:So(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return eI(e).put(function(s){return{bundleId:s.id,createTime:To(Ft(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return tI(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:LP(i.bundledQuery),readTime:So(i.readTime)}}(r)})}saveNamedQuery(e,n){return tI(e).put(function(s){return{name:s.name,readTime:To(Ft(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function eI(t){return Dt(t,fp)}function tI(t){return Dt(t,pp)}/**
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
 */class Ip{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new Ip(e,r)}getOverlay(e,n){return Jl(e).get(X1(this.userId,n)).next(r=>r?Fm(this.serializer,r):null)}getOverlays(e,n){const r=Rr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new Rv(n,o);s.push(this.St(e,a))}),O.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(tn(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Jl(e).Z(Py,a))}),O.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Rr(),i=tn(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Jl(e).J(Py,o).next(a=>{for(const c of a){const d=Fm(this.serializer,c);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Rr();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Jl(e).ee({index:Lb,range:a},(c,d,h)=>{const f=Fm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Jl(e).put(function(s,i,o){const[a,c,d]=X1(i,o.mutation.key);return{userId:i,collectionPath:c,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:gu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Jl(t){return Dt(t,mp)}/**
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
 */class x4{bt(e){return Dt(e,xv)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?_t.fromUint8Array(r):_t.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Qi{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(rt(e.integerValue));else if("doubleValue"in e){const r=rt(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),lu(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=us(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(ds(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Jb(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):yp(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):te(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=Qa,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(rt(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),ee.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Qi.Kt=new Qi;/**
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
 */const Wo=255;function v4(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function nI(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=v4(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class _4{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=nI(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=nI(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Wo),this.sn(255)}_n(){this.an(Wo),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Wo?(this.sn(Wo),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Wo?(this.an(Wo),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class w4{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class I4{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Xl{constructor(){this.cn=new _4,this.ln=new w4(this.cn),this.hn=new I4(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Yi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Yi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:Eh(this.En),directionalValue:Eh(this.dn),orderedDocumentKey:Eh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function Ds(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=rI(t.En,e.En),n!==0?n:(n=rI(t.dn,e.dn),n!==0?n:ee.comparator(t.In,e.In)))}function rI(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function Eh(t){return db()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function sI(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class iI{constructor(e){this.mn=new Be((n,r)=>at.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(ie(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=Sy(e);if(n!==void 0&&!this.wn(n))return!1;const r=Wi(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const c=r[i];if(!this.Sn(a,c)||!this.bn(this.fn[o++],c))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Be(at.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new mh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new mh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new mh(r.field,r.dir==="asc"?0:1)));return new cf(cf.UNKNOWN_ID,this.collectionId,n,au.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function FP(t){var n,r;if(ie(t instanceof Ce||t instanceof We,20012),t instanceof Ce){if(t instanceof oP){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>Ce.create(t.field,"==",i)))||[];return We.create(s,"or")}return t}const e=t.filters.map(s=>FP(s));return We.create(e,t.op)}function E4(t){if(t.getFilters().length===0)return[];const e=Uy(FP(t));return ie(zP(e),7391),Fy(e)||zy(e)?[e]:e.getFilters()}function Fy(t){return t instanceof Ce}function zy(t){return t instanceof We&&Tv(t)}function zP(t){return Fy(t)||zy(t)||function(n){if(n instanceof We&&jy(n)){for(const r of n.getFilters())if(!Fy(r)&&!zy(r))return!1;return!0}return!1}(t)}function Uy(t){if(ie(t instanceof Ce||t instanceof We,34018),t instanceof Ce)return t;if(t.filters.length===1)return Uy(t.filters[0]);const e=t.filters.map(r=>Uy(r));let n=We.create(e,t.op);return n=xf(n),zP(n)?n:(ie(n instanceof We,64498),ie(Xa(n),40251),ie(n.filters.length>1,57927),n.filters.reduce((r,s)=>Dv(r,s)))}function Dv(t,e){let n;return ie(t instanceof Ce||t instanceof We,38388),ie(e instanceof Ce||e instanceof We,25473),n=t instanceof Ce?e instanceof Ce?function(s,i){return We.create([s,i],"and")}(t,e):oI(t,e):e instanceof Ce?oI(e,t):function(s,i){if(ie(s.filters.length>0&&i.filters.length>0,48005),Xa(s)&&Xa(i))return rP(s,i.getFilters());const o=jy(s)?s:i,a=jy(s)?i:s,c=o.filters.map(d=>Dv(d,a));return We.create(c,"or")}(t,e),xf(n)}function oI(t,e){if(Xa(e))return rP(e,t.getFilters());{const n=e.filters.map(r=>Dv(t,r));return We.create(n,"or")}}function xf(t){if(ie(t instanceof Ce||t instanceof We,11850),t instanceof Ce)return t;const e=t.getFilters();if(e.length===1)return xf(e[0]);if(tP(t))return t;const n=e.map(s=>xf(s)),r=[];return n.forEach(s=>{s instanceof Ce?r.push(s):s instanceof We&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:We.create(r,t.op)}/**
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
 */class T4{constructor(){this.Cn=new Nv}addToCollectionParentIndex(e,n){return this.Cn.add(n),O.resolve()}getCollectionParents(e,n){return O.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return O.resolve()}deleteFieldIndex(e,n){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,n){return O.resolve()}getDocumentsMatchingTarget(e,n){return O.resolve(null)}getIndexType(e,n){return O.resolve(0)}getFieldIndexes(e,n){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,n){return O.resolve(Ln.min())}getMinOffsetFromCollectionGroup(e,n){return O.resolve(Ln.min())}updateCollectionGroup(e,n,r){return O.resolve()}updateIndexEntries(e,n){return O.resolve()}}class Nv{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Be(De.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Be(De.comparator)).toArray()}}/**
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
 */const aI="IndexedDbIndexManager",Pd=new Uint8Array(0);class S4{constructor(e,n){this.databaseId=n,this.vn=new Nv,this.Fn=new gs(r=>wo(r),(r,s)=>ju(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:tn(s)};return lI(e).put(i)}return O.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[Sb(n),""],!1,!0);return lI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(Cr(o.parent))}return r})}addFieldIndex(e,n){const r=Zl(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=qo(e);return i.next(a=>{o.put(Z1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Zl(e),s=qo(e),i=Ho(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Zl(e),r=Ho(e),s=qo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return O.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new iI(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Ho(e);let s=!0;const i=new Map;return O.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Te();const a=[];return O.forEach(i,(c,d)=>{W(aI,`Using index ${function(w){return`id=${w.indexId}|cg=${w.collectionGroup}|f=${w.fields.map(R=>`${R.fieldPath}:${R.kind}`).join(",")}`}(c)} to execute ${wo(n)}`);const h=function(w,R){const N=Sy(R);if(N===void 0)return null;for(const D of gf(w,N.fieldPath))switch(D.op){case"array-contains-any":return D.value.arrayValue.values||[];case"array-contains":return[D.value]}return null}(d,c),f=function(w,R){const N=new Map;for(const D of Wi(R))for(const E of gf(w,D.fieldPath))switch(E.op){case"==":case"in":N.set(D.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return N.set(D.fieldPath.canonicalString(),E.value),Array.from(N.values())}return null}(d,c),m=function(w,R){const N=[];let D=!0;for(const E of Wi(R)){const x=E.kind===0?L1(w,E.fieldPath,w.startAt):F1(w,E.fieldPath,w.startAt);N.push(x.value),D&&(D=x.inclusive)}return new Ja(N,D)}(d,c),_=function(w,R){const N=[];let D=!0;for(const E of Wi(R)){const x=E.kind===0?F1(w,E.fieldPath,w.endAt):L1(w,E.fieldPath,w.endAt);N.push(x.value),D&&(D=x.inclusive)}return new Ja(N,D)}(d,c),y=this.On(c,d,m),A=this.On(c,d,_),T=this.Nn(c,d,f),I=this.Bn(c.indexId,h,y,m.inclusive,A,_.inclusive,T);return O.forEach(I,v=>r.Y(v,n.limit).next(w=>{w.forEach(R=>{const N=ee.fromSegments(R.documentKey);o.has(N)||(o=o.add(N),a.push(N))})}))}).next(()=>a)}return O.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=E4(We.create(e.filters,"and")).map(r=>Ny(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const c=(n!=null?n.length:1)*Math.max(r.length,i.length),d=c/(n!=null?n.length:1),h=[];for(let f=0;f<c;++f){const m=n?this.Ln(n[f/d]):Pd,_=this.kn(e,m,r[f%d],s),y=this.qn(e,m,i[f%d],o),A=a.map(T=>this.kn(e,m,T,!0));h.push(...this.createRange(_,y,A))}return h}kn(e,n,r,s){const i=new Yi(e,ee.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Yi(e,ee.empty(),n,r);return s?i.An():i}xn(e,n){const r=new iI(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return O.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(c){let d=new Be(at.comparator),h=!1;for(const f of c.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of c.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new Xl;for(const s of Wi(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Qi.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new Xl;return Qi.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new Xl;return Qi.Kt.Dt(Ev(this.databaseId,n),r.Pn(function(i){const o=Wi(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new Xl);let i=0;for(const o of Wi(e)){const a=r[i++];for(const c of s)if(this.Un(n,o.fieldPath)&&pu(a))s=this.Kn(s,o,a);else{const d=c.Pn(o.kind);Qi.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const c=new Xl;c.seed(a.un()),Qi.Kt.Dt(o,c.Pn(n.kind)),i.push(c)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof Ce&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Zl(e),s=qo(e);return(n?r.J(by,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return O.forEach(i,a=>s.get([a.indexId,this.uid]).next(c=>{o.push(function(h,f){const m=f?new au(f.sequenceNumber,new Ln(So(f.readTime),new ee(Cr(f.documentKey)),f.largestBatchId)):au.empty(),_=h.fields.map(([y,A])=>new mh(at.fromServerFormat(y),A));return new cf(h.indexId,h.collectionGroup,_,m)}(a,c))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ve(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Zl(e),i=qo(e);return this.Gn(e).next(o=>s.J(by,IDBKeyRange.bound(n,n)).next(a=>O.forEach(a,c=>i.put(Z1(c.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return O.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?O.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),O.forEach(a,c=>this.zn(e,s,c).next(d=>{const h=this.jn(i,c);return d.isEqual(h)?O.resolve():this.Jn(e,i,c,d,h)}))))})}Hn(e,n,r,s){return Ho(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Ho(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Ho(e);let i=new Be(Ds);return s.ee({index:Ob,range:IDBKeyRange.only([r.indexId,this.uid,Eh(this.$n(r,n))])},(o,a)=>{i=i.add(new Yi(r.indexId,n,sI(a.arrayValue),sI(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Be(Ds);const s=this.Qn(n,e);if(s==null)return r;const i=Sy(n);if(i!=null){const o=e.data.field(i.fieldPath);if(pu(o))for(const a of o.arrayValue.values||[])r=r.add(new Yi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Yi(n.indexId,e.key,Pd,s));return r}Jn(e,n,r,s,i){W(aI,"Updating index entries for document '%s'",n.key);const o=[];return function(c,d,h,f,m){const _=c.getIterator(),y=d.getIterator();let A=Go(_),T=Go(y);for(;A||T;){let I=!1,v=!1;if(A&&T){const w=h(A,T);w<0?v=!0:w>0&&(I=!0)}else A!=null?v=!0:I=!0;I?(f(T),T=Go(y)):v?(m(A),A=Go(_)):(A=Go(_),T=Go(y))}}(s,i,Ds,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),O.waitFor(o)}Gn(e){let n=1;return qo(e).ee({index:Vb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>Ds(o,a)).filter((o,a,c)=>!a||Ds(o,c[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=Ds(o,e),c=Ds(o,n);if(a===0)s[0]=e.An();else if(a>0&&c<0)s.push(o),s.push(o.An());else if(c>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,Pd,ee.empty()),c=s[o+1].Vn(this.uid,Pd,ee.empty());i.push(IDBKeyRange.bound(a,c))}return i}Zn(e,n){return Ds(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(cI)}getMinOffset(e,n){return O.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||te(44426))).next(cI)}}function lI(t){return Dt(t,du)}function Ho(t){return Dt(t,Rc)}function Zl(t){return Dt(t,yv)}function qo(t){return Dt(t,Cc)}function cI(t){ie(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;pv(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Ln(e.readTime,e.documentKey,n)}/**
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
 */const uI={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},UP=41943040;class Xt{static withCacheSize(e){return new Xt(e,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BP(t,e,n){const r=t.store(or),s=t.store(Wa),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(c.next(()=>{ie(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=Nb(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return O.waitFor(i).next(()=>d)}function vf(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw te(14731);e=t.noDocument}return JSON.stringify(e).length}/**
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
 */Xt.DEFAULT_COLLECTION_PERCENTILE=10,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Xt.DEFAULT=new Xt(UP,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Xt.DISABLED=new Xt(-1,0,0);class Ep{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){ie(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Ep(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).ee({index:to,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=ra(e),o=Ns(e);return o.add({}).next(a=>{ie(typeof a=="number",49019);const c=new Pv(a,n,r,s),d=function(_,y,A){const T=A.baseMutations.map(v=>gu(_.yt,v)),I=A.mutations.map(v=>gu(_.yt,v));return{userId:y,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:T,mutations:I}}(this.serializer,this.userId,c),h=[];let f=new Be((m,_)=>ve(m.canonicalString(),_.canonicalString()));for(const m of s){const _=Nb(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(_,rV))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=c.keys()}),O.waitFor(h).next(()=>c)})}lookupMutationBatch(e,n){return Ns(e).get(n).next(r=>r?(ie(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Ki(this.serializer,r)):null)}er(e,n){return this.Xn[n]?O.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Ns(e).ee({index:to,range:s},(o,a,c)=>{a.userId===this.userId&&(ie(a.batchId>=r,47524,{tr:r}),i=Ki(this.serializer,a)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=ao;return Ns(e).ee({index:to,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,ao],[this.userId,Number.POSITIVE_INFINITY]);return Ns(e).J(to,n).next(r=>r.map(s=>Ki(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=gh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return ra(e).ee({range:s},(o,a,c)=>{const[d,h,f]=o,m=Cr(h);if(d===this.userId&&n.path.isEqual(m))return Ns(e).get(f).next(_=>{if(!_)throw te(61480,{nr:o,batchId:f});ie(_.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:_.userId,batchId:f}),i.push(Ki(this.serializer,_))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Be(ve);const s=[];return n.forEach(i=>{const o=gh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),c=ra(e).ee({range:a},(d,h,f)=>{const[m,_,y]=d,A=Cr(_);m===this.userId&&i.path.isEqual(A)?r=r.add(y):f.done()});s.push(c)}),O.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=gh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Be(ve);return ra(e).ee({range:o},(c,d,h)=>{const[f,m,_]=c,y=Cr(m);f===this.userId&&r.isPrefixOf(y)?y.length===s&&(a=a.add(_)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Ns(e).get(i).next(o=>{if(o===null)throw te(35274,{batchId:i});ie(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Ki(this.serializer,o))}))}),O.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return BP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),O.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return O.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return ra(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const c=Cr(i[1]);s.push(c)}else a.done()}).next(()=>{ie(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return GP(e,this.userId,n)}_r(e){return WP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:ao,lastStreamToken:""})}}function GP(t,e,n){const r=gh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ra(t).ee({range:i,X:!0},(a,c,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Ns(t){return Dt(t,or)}function ra(t){return Dt(t,Wa)}function WP(t){return Dt(t,cu)}/**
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
 */class Ao{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new Ao(0)}static cr(){return new Ao(-1)}}/**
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
 */class A4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new Ao(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>ce.fromTimestamp(new Fe(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>Ko(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(ie(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return Ko(e).ee((o,a)=>{const c=pc(a);c.sequenceNumber<=n&&r.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>O.waitFor(i)).next(()=>s)}forEachTarget(e,n){return Ko(e).ee((r,s)=>{const i=pc(s);n(i)})}lr(e){return dI(e).get(hf).next(n=>(ie(n!==null,2888),n))}hr(e,n){return dI(e).put(hf,n)}Pr(e,n){return Ko(e).put(OP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=wo(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Ko(e).ee({range:s,index:Mb},(o,a,c)=>{const d=pc(a);ju(n,d.target)&&(i=d,c.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Bs(e);return n.forEach(o=>{const a=tn(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),O.waitFor(s)}removeMatchingKeys(e,n,r){const s=Bs(e);return O.forEach(n,i=>{const o=tn(i.path);return O.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Bs(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Bs(e);let i=Te();return s.ee({range:r,X:!0},(o,a,c)=>{const d=Cr(o[1]),h=new ee(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=tn(n.path),s=IDBKeyRange.bound([r],[Sb(r)],!1,!0);let i=0;return Bs(e).ee({index:gv,X:!0,range:s},([o,a],c,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return Ko(e).get(n).next(r=>r?pc(r):null)}}function Ko(t){return Dt(t,Ha)}function dI(t){return Dt(t,lo)}function Bs(t){return Dt(t,qa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI="LruGarbageCollector",HP=1048576;function fI([t,e],[n,r]){const s=ve(t,n);return s===0?ve(e,r):s}class b4{constructor(e){this.Ir=e,this.buffer=new Be(fI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();fI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class qP{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){W(hI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Pi(n)?W(hI,"Ignoring IndexedDB error during garbage collection: ",n):await bi(n)}await this.Vr(3e5)})}}class P4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return O.resolve(yn.ce);const r=new b4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(W("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(uI)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(W("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),uI):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,c,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(W("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Zo()<=be.DEBUG&&W("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(c-a)+`ms
	Removed ${f} documents in `+(d-c)+`ms
Total Duration: ${d-h}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function KP(t,e){return new P4(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C4{constructor(e,n){this.db=e,this.garbageCollector=KP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return Cd(e,r)}removeReference(e,n,r){return Cd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return Cd(e,n)}br(e,n){return function(s,i){let o=!1;return WP(s).te(a=>GP(s,a,i).next(c=>(c&&(o=!0),O.resolve(!c)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const c=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,ce.min()),Bs(e).delete(function(f){return[0,tn(f.path)]}(o))))});s.push(c)}}).next(()=>O.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return Cd(e,n)}Sr(e,n){const r=Bs(e);let s,i=yn.ce;return r.ee({index:gv},([o,a],{path:c,sequenceNumber:d})=>{o===0?(i!==yn.ce&&n(new ee(Cr(s)),i),i=d,s=c):i=yn.ce}).next(()=>{i!==yn.ce&&n(new ee(Cr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Cd(t,e){return Bs(t).put(function(r,s){return{targetId:0,path:tn(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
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
 */class QP{constructor(){this.changes=new gs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,it.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?O.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 */class R4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return zi(e).put(r)}removeEntry(e,n,r){return zi(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],yf(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=it.newInvalidDocument(n);return zi(e).ee({index:yh,range:IDBKeyRange.only(ec(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:it.newInvalidDocument(n)};return zi(e).ee({index:yh,range:IDBKeyRange.only(ec(n))},(s,i)=>{r={document:this.Cr(n,i),size:vf(i)}}).next(()=>r)}getEntries(e,n){let r=$n();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=$n(),s=new Je(ee.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,vf(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return O.resolve();let s=new Be(gI);n.forEach(c=>s=s.add(c));const i=IDBKeyRange.bound(ec(s.first()),ec(s.last())),o=s.getIterator();let a=o.getNext();return zi(e).ee({index:yh,range:i},(c,d,h)=>{const f=ee.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&gI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(ec(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),yf(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],c=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return zi(e).J(IDBKeyRange.bound(a,c,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=$n();for(const f of d){const m=this.Cr(ee.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(Nu(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=$n();const o=mI(n,r),a=mI(n,Ln.max());return zi(e).ee({index:$b,range:IDBKeyRange.bound(o,a,!0)},(c,d,h)=>{const f=this.Cr(ee.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new k4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return pI(e).get(Ay).next(n=>(ie(!!n,20021),n))}Dr(e,n){return pI(e).put(Ay,n)}Cr(e,n){if(n){const r=g4(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(ce.min())))return r}return it.newInvalidDocument(e)}}function YP(t){return new R4(t)}class k4 extends QP{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new gs(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Be((i,o)=>ve(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const c=J1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=vf(c);r+=d-a.size,n.push(this.Nr.addEntry(e,i,c))}else if(r-=a.size,this.trackRemovals){const c=J1(this.Nr.serializer,o.convertToNoDocument(ce.min()));n.push(this.Nr.addEntry(e,i,c))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),O.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function pI(t){return Dt(t,uu)}function zi(t){return Dt(t,df)}function ec(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function mI(t,e){const n=e.documentKey.path.toArray();return[t,yf(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function gI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=ve(n[i],r[i]),s)return s;return s=ve(n.length,r.length),s||(s=ve(n[n.length-2],r[r.length-2]),s||ve(n[n.length-1],r[r.length-1]))}/**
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
 */class j4{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class JP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Nc(r.mutation,s,xn.empty(),Fe.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Te()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Te()){const s=Rr();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=hc();return i.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Rr();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Te()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=$n();const o=Dc(),a=function(){return Dc()}();return n.forEach((c,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof ys)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Nc(h.mutation,d,h.mutation.getFieldMask(),Fe.now())):o.set(d.key,xn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new j4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Dc();let s=new Je((o,a)=>o-a),i=Te();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let h=r.get(c)||xn.empty();h=a.applyToLocalView(d,h),r.set(c,h);const f=(s.get(a.batchId)||Te()).add(c);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),d=c.key,h=c.value,f=fP();h.forEach(m=>{if(!i.has(m)){const _=_P(n.get(m),r.get(m));_!==null&&f.set(m,_),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return O.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return ee.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):LV(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):O.resolve(Rr());let a=Ga,c=i;return o.next(d=>O.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?O.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,c,d,Te())).next(h=>({batchId:a,changes:hP(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ee(n)).next(r=>{let s=hc();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=hc();return this.indexManager.getCollectionParents(e,i).next(a=>O.forEach(a,c=>{const d=function(f,m){return new xp(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,it.newInvalidDocument(h)))});let a=hc();return o.forEach((c,d)=>{const h=i.get(c);h!==void 0&&Nc(h.mutation,d,xn.empty(),Fe.now()),Nu(n,d)&&(a=a.insert(c,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return O.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Ft(s.createTime)}}(n)),O.resolve()}getNamedQuery(e,n){return O.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:LP(s.bundledQuery),readTime:Ft(s.readTime)}}(n)),O.resolve()}}/**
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
 */class N4{constructor(){this.overlays=new Je(ee.comparator),this.qr=new Map}getOverlay(e,n){return O.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Rr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),O.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),O.resolve()}getOverlaysForCollection(e,n,r){const s=Rr(),i=n.length+1,o=new ee(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return O.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Je((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Rr(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Rr(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return O.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Rv(n,r));let i=this.qr.get(n);i===void 0&&(i=Te(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class $4{constructor(){this.sessionToken=_t.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,O.resolve()}}/**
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
 */class $v{constructor(){this.Qr=new Be($t.$r),this.Ur=new Be($t.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new $t(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new $t(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new ee(new De([])),r=new $t(n,e),s=new $t(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new ee(new De([])),r=new $t(n,e),s=new $t(n,e+1);let i=Te();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new $t(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class $t{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return ee.comparator(e.key,n.key)||ve(e.Yr,n.Yr)}static Kr(e,n){return ve(e.Yr,n.Yr)||ee.comparator(e.key,n.key)}}/**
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
 */class M4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Be($t.$r)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Pv(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new $t(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return O.resolve(o)}lookupMutationBatch(e,n){return O.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return O.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?ao:this.tr-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new $t(n,0),s=new $t(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),O.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Be(ve);return n.forEach(s=>{const i=new $t(s,0),o=new $t(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),O.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ee.isDocumentKey(i)||(i=i.child(""));const o=new $t(new ee(i),0);let a=new Be(ve);return this.Zr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(c.Yr)),!0)},o),O.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){ie(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return O.forEach(n.mutations,s=>{const i=new $t(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new $t(n,0),s=this.Zr.firstAfterOrEqual(r);return O.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class V4{constructor(e){this.ri=e,this.docs=function(){return new Je(ee.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return O.resolve(r?r.document.mutableCopy():it.newInvalidDocument(n))}getEntries(e,n){let r=$n();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():it.newInvalidDocument(s))}),O.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=$n();const o=n.path,a=new ee(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:d,value:{document:h}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||pv(Cb(h),r)<=0||(s.has(h.key)||Nu(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return O.resolve(i)}getAllFromCollectionGroup(e,n,r,s){te(9500)}ii(e,n){return O.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new O4(this)}getSize(e){return O.resolve(this.size)}}class O4 extends QP{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),O.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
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
 */class L4{constructor(e){this.persistence=e,this.si=new gs(n=>wo(n),ju),this.lastRemoteSnapshotVersion=ce.min(),this.highestTargetId=0,this.oi=0,this._i=new $v,this.targetCount=0,this.ai=Ao.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),O.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new Ao(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,O.resolve()}updateTargetData(e,n){return this.Pr(n),O.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),O.waitFor(i).next(()=>s)}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return O.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),O.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),O.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),O.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return O.resolve(r)}containsKey(e,n){return O.resolve(this._i.containsKey(n))}}/**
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
 */class Mv{constructor(e,n){this.ui={},this.overlays={},this.ci=new yn(0),this.li=!1,this.li=!0,this.hi=new $4,this.referenceDelegate=e(this),this.Pi=new L4(this),this.indexManager=new T4,this.remoteDocumentCache=function(s){return new V4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new VP(n),this.Ii=new D4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new N4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new M4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){W("MemoryPersistence","Starting transaction:",e);const s=new F4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return O.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class F4 extends kb{constructor(e){super(),this.currentSequenceNumber=e}}class Tp{constructor(e){this.persistence=e,this.Ri=new $v,this.Vi=null}static mi(e){return new Tp(e)}get fi(){if(this.Vi)return this.Vi;throw te(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),O.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),O.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),O.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.fi,r=>{const s=ee.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,ce.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return O.or([()=>O.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class _f{constructor(e,n){this.persistence=e,this.pi=new gs(r=>tn(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=KP(this,n)}static mi(e,n){return new _f(e,n)}Ei(){}di(e){return O.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return O.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?O.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,ce.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=vh(e.data.value)),n}br(e,n,r){return O.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return O.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new hp("createOrUpgrade",n);r<1&&s>=1&&(function(c){c.createObjectStore(ku)}(e),function(c){c.createObjectStore(cu,{keyPath:nV}),c.createObjectStore(or,{keyPath:b1,autoIncrement:!0}).createIndex(to,P1,{unique:!0}),c.createObjectStore(Wa)}(e),yI(e),function(c){c.createObjectStore(Hi)}(e));let o=O.resolve();return r<3&&s>=3&&(r!==0&&(function(c){c.deleteObjectStore(qa),c.deleteObjectStore(Ha),c.deleteObjectStore(lo)}(e),yI(e)),o=o.next(()=>function(c){const d=c.store(lo),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ce.min().toTimestamp(),targetCount:0};return d.put(hf,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(c,d){return d.store(or).J().next(f=>{c.deleteObjectStore(or),c.createObjectStore(or,{keyPath:b1,autoIncrement:!0}).createIndex(to,P1,{unique:!0});const m=d.store(or),_=f.map(y=>m.put(y));return O.waitFor(_)})}(e,i))),o=o.next(()=>{(function(c){c.createObjectStore(Ka,{keyPath:dV})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(c){c.createObjectStore(uu)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(c){c.createObjectStore(fp,{keyPath:hV})})(e),function(c){c.createObjectStore(pp,{keyPath:fV})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(c){const d=c.createObjectStore(mp,{keyPath:_V});d.createIndex(Py,wV,{unique:!1}),d.createIndex(Lb,IV,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(c){const d=c.createObjectStore(df,{keyPath:sV});d.createIndex(yh,iV),d.createIndex($b,oV)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Hi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(c){c.createObjectStore(yv,{keyPath:pV,autoIncrement:!0}).createIndex(by,mV,{unique:!1}),c.createObjectStore(Cc,{keyPath:gV}).createIndex(Vb,yV,{unique:!1}),c.createObjectStore(Rc,{keyPath:xV}).createIndex(Ob,vV,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(Cc).clear()}).next(()=>{n.objectStore(Rc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(c){c.createObjectStore(xv,{keyPath:EV})})(e)})),r<18&&s>=18&&db()&&(o=o.next(()=>{n.objectStore(Cc).clear()}).next(()=>{n.objectStore(Rc).clear()})),o}wi(e){let n=0;return e.store(Hi).ee((r,s)=>{n+=vf(s)}).next(()=>{const r={byteSize:n};return e.store(uu).put(Ay,r)})}yi(e){const n=e.store(cu),r=e.store(or);return n.J().next(s=>O.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,ao],[i.userId,i.lastAcknowledgedBatchId]);return r.J(to,o).next(a=>O.forEach(a,c=>{ie(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});const d=Ki(this.serializer,c);return BP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(qa),r=e.store(Hi);return e.store(lo).get(hf).next(s=>{const i=[];return r.ee((o,a)=>{const c=new De(o),d=function(f){return[0,tn(f)]}(c);i.push(n.get(d).next(h=>h?O.resolve():(f=>n.put({targetId:0,path:tn(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>O.waitFor(i))})}bi(e,n){e.createObjectStore(du,{keyPath:uV});const r=n.store(du),s=new Nv,i=o=>{if(s.add(o)){const a=o.lastSegment(),c=o.popLast();return r.put({collectionId:a,parent:tn(c)})}};return n.store(Hi).ee({X:!0},(o,a)=>{const c=new De(o);return i(c.popLast())}).next(()=>n.store(Wa).ee({X:!0},([o,a,c],d)=>{const h=Cr(a);return i(h.popLast())}))}Di(e){const n=e.store(Ha);return n.ee((r,s)=>{const i=pc(s),o=OP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Hi),s=[];return r.ee((i,o)=>{const a=n.store(df),c=function(f){return f.document?new ee(De.fromString(f.document.name).popFirst(5)):f.noDocument?ee.fromSegments(f.noDocument.path):f.unknownDocument?ee.fromSegments(f.unknownDocument.path):te(36783)}(o).path.toArray(),d={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>O.waitFor(s))}Fi(e,n){const r=n.store(or),s=YP(this.serializer),i=new Mv(Tp.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(c=>{let d=a.get(c.userId)??Te();Ki(this.serializer,c).keys().forEach(h=>d=d.add(h)),a.set(c.userId,d)}),O.forEach(a,(c,d)=>{const h=new Jt(d),f=Ip.wt(this.serializer,h),m=i.getIndexManager(h),_=Ep.wt(h,this.serializer,m,i.referenceDelegate);return new JP(s,_,f,m).recalculateAndSaveOverlaysForDocumentKeys(new Cy(n,yn.ce),c).next()})})}}function yI(t){t.createObjectStore(qa,{keyPath:lV}).createIndex(gv,cV,{unique:!0}),t.createObjectStore(Ha,{keyPath:"targetId"}).createIndex(Mb,aV,{unique:!0}),t.createObjectStore(lo)}const $s="IndexedDbPersistence",zm=18e5,Um=5e3,Bm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",U4="main";class Vv{constructor(e,n,r,s,i,o,a,c,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Vv.v())throw new Q(B.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new C4(this,s),this.$i=n+U4,this.serializer=new VP(c),this.Ui=new pi(this.$i,this.Ni,new z4(this.serializer)),this.hi=new x4,this.Pi=new A4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=YP(this.serializer),this.Ii=new y4,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&xt($s,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Q(B.FAILED_PRECONDITION,Bm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new yn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Rd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(Pi(e))return W($s,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return W($s,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return tc(e).get(Bo).next(n=>O.resolve(this.es(n)))}ts(e){return Rd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,zm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=Dt(n,Ka);return r.J().next(s=>{const i=this.ss(s,zm),o=s.filter(a=>i.indexOf(a)===-1);return O.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?O.resolve(!0):tc(e).get(Bo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Um)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Q(B.FAILED_PRECONDITION,Bm);return!1}}return!(!this.networkEnabled||!this.inForeground)||Rd(e).J().next(r=>this.ss(r,Um).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&W($s,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[ku,Ka],e=>{const n=new Cy(e,yn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Rd(e).J().next(n=>this.ss(n,zm).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Ep.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new S4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Ip.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){W($s,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(c){return c===18?AV:c===17?Bb:c===16?SV:c===15?vv:c===14?Ub:c===13?zb:c===12?TV:c===11?Fb:void te(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new Cy(a,this.ci?this.ci.next():yn.ce),n==="readwrite-primary"?this.Hi(o).next(c=>!!c||this.Yi(o)).next(c=>{if(!c)throw xt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Q(B.FAILED_PRECONDITION,Rb);return r(o)}).next(c=>this.Xi(o).next(()=>c)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return tc(e).get(Bo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,Um)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Q(B.FAILED_PRECONDITION,Bm)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return tc(e).put(Bo,n)}static v(){return pi.v()}Zi(e){const n=tc(e);return n.get(Bo).next(r=>this.es(r)?(W($s,"Releasing primary lease."),n.delete(Bo)):O.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(xt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;ub()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return W($s,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return xt($s,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){xt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function tc(t){return Dt(t,ku)}function Rd(t){return Dt(t,Ka)}function XP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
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
 */class Ov{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Te(),s=Te();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Ov(e,n.fromCache,r,s)}}/**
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
 */class B4{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class ZP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return ub()?8:jb(jt())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new B4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Zo()<=be.DEBUG&&W("QueryEngine","SDK will not create cache indexes for query:",ea(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),O.resolve()):(Zo()<=be.DEBUG&&W("QueryEngine","Query:",ea(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Zo()<=be.DEBUG&&W("QueryEngine","The SDK decides to create cache indexes for query:",ea(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Vn(n))):O.resolve())}ys(e,n){if(z1(n))return O.resolve(null);let r=Vn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=$y(n,null,"F"),r=Vn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Te(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.Ds(n,a);return this.Cs(n,d,o,c.readTime)?this.ys(e,$y(n,null,"F")):this.vs(e,d,n,c)}))})))}ws(e,n,r,s){return z1(n)||s.isEqual(ce.min())?O.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?O.resolve(null):(Zo()<=be.DEBUG&&W("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ea(n)),this.vs(e,o,n,Pb(s,Ga)).next(a=>a))})}Ds(e,n){let r=new Be(uP(e));return n.forEach((s,i)=>{Nu(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Zo()<=be.DEBUG&&W("QueryEngine","Using full collection scan to execute query:",ea(n)),this.ps.getDocumentsMatchingQuery(e,n,Ln.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lv="LocalStore",G4=3e8;class W4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Je(ve),this.xs=new gs(i=>wo(i),ju),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new JP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function eC(t,e,n,r){return new W4(t,e,n,r)}async function tC(t,e){const n=re(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let c=Te();for(const d of s){o.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function H4(t,e){const n=re(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,c,d,h){const f=d.batch,m=f.keys();let _=O.resolve();return m.forEach(y=>{_=_.next(()=>h.getEntry(c,y)).next(A=>{const T=d.docVersions.get(y);ie(T!==null,48541),A.version.compareTo(T)<0&&(f.applyToRemoteDocument(A,d),A.isValidDocument()&&(A.setReadTime(d.commitVersion),h.addEntry(A)))})}),_.next(()=>a.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=Te();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(c=c.add(a.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function nC(t){const e=re(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function q4(t,e){const n=re(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let _=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?_=_.withResumeToken(_t.EMPTY_BYTE_STRING,ce.min()).withLastLimboFreeSnapshotVersion(ce.min()):h.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(h.resumeToken,r)),s=s.insert(f,_),function(A,T,I){return A.resumeToken.approximateByteSize()===0||T.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=G4?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,_,h)&&a.push(n.Pi.updateTargetData(i,_))});let c=$n(),d=Te();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(K4(i,o,e.documentUpdates).next(h=>{c=h.ks,d=h.qs})),!r.isEqual(ce.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return O.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,d)).next(()=>c)}).then(i=>(n.Ms=s,i))}function K4(t,e,n){let r=Te(),s=Te();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=$n();return n.forEach((a,c)=>{const d=i.get(a);c.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),c.isNoDocument()&&c.version.isEqual(ce.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):W(Lv,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",c.version)}),{ks:o,qs:s}})}function Q4(t,e){const n=re(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=ao),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function wf(t,e){const n=re(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,O.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Qr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function nl(t,e,n){const r=re(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Pi(o))throw o;W(Lv,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function By(t,e,n){const r=re(t);let s=ce.min(),i=Te();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,h){const f=re(c),m=f.xs.get(h);return m!==void 0?O.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,Vn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(c=>{i=c})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:ce.min(),n?i:Te())).next(a=>(iC(r,cP(e),a),{documents:a,Qs:i})))}function rC(t,e){const n=re(t),r=re(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function sC(t,e){const n=re(t),r=n.Os.get(e)||ce.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,Pb(r,Ga),Number.MAX_SAFE_INTEGER)).then(s=>(iC(n,e,s),s))}function iC(t,e,n){let r=t.Os.get(e)||ce.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const oC="firestore_clients";function xI(t,e){return`${oC}_${t}_${e}`}const aC="firestore_mutations";function vI(t,e,n){let r=`${aC}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const lC="firestore_targets";function Gm(t,e){return`${lC}_${t}_${e}`}/**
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
 */const br="SharedClientState";class If{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Q(s.error.code,s.error.message))),o?new If(e,n,s.state,i):(xt(br,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class $c{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Q(r.error.code,r.error.message))),i?new $c(e,r.state,s):(xt(br,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Ef{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Sv();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=Db(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Ef(e,i):(xt(br,`Failed to parse client data for instance '${e}': ${n}`),null)}}class Fv{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new Fv(n.clientId,n.onlineState):(xt(br,`Failed to parse online state: ${e}`),null)}}class Gy{constructor(){this.activeTargetIds=Sv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Wm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Je(ve),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=xI(this.persistenceKey,this.Js),this.no=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Gy),this.ro=new RegExp(`^${oC}_${o}_([^_]*)$`),this.io=new RegExp(`^${aC}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${lC}_${o}_(\\d+)$`),this.oo=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this._o=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(xI(this.persistenceKey,r));if(s){const i=Ef.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Gm(this.persistenceKey,e));if(s){const i=$c.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Gm(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return W(br,"READ",e,n),n}setItem(e,n){W(br,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){W(br,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(W(br,"EVENT",n.key,n.newValue),n.key===this.eo)return void xt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=yn.ce;if(i!=null)try{const a=JSON.parse(i);ie(typeof a=="number",30636,{So:i}),o=a}catch(a){xt(br,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==yn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new If(this.currentUser,e,n,r),i=vI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=vI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Gm(this.persistenceKey,e),i=new $c(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Ef.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return If.Ws(new Jt(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return $c.Ws(s,n)}uo(e){return Fv.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);W(br,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(c=>{s.has(c)||o.push(c)}),s.forEach(c=>{i.has(c)||a.push(c)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Sv();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class cC{constructor(){this.Mo=new Gy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Gy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class Y4{Oo(e){}shutdown(){}}/**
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
 */const _I="ConnectivityMonitor";class wI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){W(_I,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){W(_I,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let kd=null;function Wy(){return kd===null?kd=function(){return 268435456+Math.round(2147483648*Math.random())}():kd++,"0x"+kd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hm="RestConnection",J4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class X4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===ff?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=Wy(),a=this.zo(e,n.toUriEncodedString());W(Hm,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,s,i);const{host:d}=new URL(a),h=pl(d);return this.Jo(e,a,c,r,h).then(f=>(W(Hm,`Received RPC '${e}' ${o}: `,f),f),f=>{throw ou(Hm,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+gl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=J4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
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
 */class Z4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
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
 */const Yt="WebChannelConnection";class eO extends X4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Wy();return new Promise((a,c)=>{const d=new vb;d.setWithCredentials(!0),d.listenOnce(_b.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case ph.NO_ERROR:const f=d.getResponseJson();W(Yt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case ph.TIMEOUT:W(Yt,`RPC '${e}' ${o} timed out`),c(new Q(B.DEADLINE_EXCEEDED,"Request time out"));break;case ph.HTTP_ERROR:const m=d.getStatus();if(W(Yt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let _=d.getResponseJson();Array.isArray(_)&&(_=_[0]);const y=_==null?void 0:_.error;if(y&&y.status&&y.message){const A=function(I){const v=I.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(v)>=0?v:B.UNKNOWN}(y.status);c(new Q(A,y.message))}else c(new Q(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new Q(B.UNAVAILABLE,"Connection failed."));break;default:te(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{W(Yt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);W(Yt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Wy(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Eb(),a=Ib(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");W(Yt,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);this.I_(f);let m=!1,_=!1;const y=new Z4({Yo:T=>{_?W(Yt,`Not sending because RPC '${e}' stream ${s} is closed:`,T):(m||(W(Yt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),W(Yt,`RPC '${e}' stream ${s} sending:`,T),f.send(T))},Zo:()=>f.close()}),A=(T,I,v)=>{T.listen(I,w=>{try{v(w)}catch(R){setTimeout(()=>{throw R},0)}})};return A(f,dc.EventType.OPEN,()=>{_||(W(Yt,`RPC '${e}' stream ${s} transport opened.`),y.o_())}),A(f,dc.EventType.CLOSE,()=>{_||(_=!0,W(Yt,`RPC '${e}' stream ${s} transport closed`),y.a_(),this.E_(f))}),A(f,dc.EventType.ERROR,T=>{_||(_=!0,ou(Yt,`RPC '${e}' stream ${s} transport errored. Name:`,T.name,"Message:",T.message),y.a_(new Q(B.UNAVAILABLE,"The operation could not be completed")))}),A(f,dc.EventType.MESSAGE,T=>{var I;if(!_){const v=T.data[0];ie(!!v,16349);const w=v,R=(w==null?void 0:w.error)||((I=w[0])==null?void 0:I.error);if(R){W(Yt,`RPC '${e}' stream ${s} received error:`,R);const N=R.status;let D=function(S){const P=wt[S];if(P!==void 0)return EP(P)}(N),E=R.message;D===void 0&&(D=B.INTERNAL,E="Unknown error status: "+N+" with message "+R.message),_=!0,y.a_(new Q(D,E)),f.close()}else W(Yt,`RPC '${e}' stream ${s} received:`,v),y.u_(v)}}),A(a,wb.STAT_EVENT,T=>{T.stat===Ey.PROXY?W(Yt,`RPC '${e}' stream ${s} detected buffering proxy`):T.stat===Ey.NOPROXY&&W(Yt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{y.__()},0),y}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function uC(){return typeof window<"u"?window:null}function Th(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sp(t){return new i4(t,!0)}/**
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
 */class zv{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&W("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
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
 */const II="PersistentStream";class dC{constructor(e,n,r,s,i,o,a,c){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new zv(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(xt(n.toString()),xt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Q(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return W(II,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(W(II,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class tO extends dC{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=c4(this.serializer,e),r=function(i){if(!("targetChange"in i))return ce.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ce.min():o.readTime?Ft(o.readTime):ce.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Oy(this.serializer),n.addTarget=function(i,o){let a;const c=o.target;if(a=mf(c)?{documents:kP(i,c)}:{query:jP(i,c).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=AP(i,o.resumeToken);const d=My(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(ce.min())>0){a.readTime=tl(i,o.snapshotVersion.toTimestamp());const d=My(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=d4(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Oy(this.serializer),n.removeTarget=e,this.q_(n)}}class nO extends dC{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=u4(e.writeResults,e.commitTime),r=Ft(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Oy(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>gu(this.serializer,r))};this.q_(n)}}/**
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
 */class rO{}class sO extends rO{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Vy(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(B.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,Vy(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Q(B.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class iO{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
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
 */const bo="RemoteStore";class oO{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{No(this)&&(W(bo,"Restarting streams for network reachability change."),await async function(c){const d=re(c);d.Ea.add(4),await Ou(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Ap(d)}(this))})}),this.Ra=new iO(r,s)}}async function Ap(t){if(No(t))for(const e of t.da)await e(!0)}async function Ou(t){for(const e of t.da)await e(!1)}function bp(t,e){const n=re(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Gv(n)?Bv(n):_l(n).O_()&&Uv(n,e))}function rl(t,e){const n=re(t),r=_l(n);n.Ia.delete(e),r.O_()&&hC(n,e),n.Ia.size===0&&(r.O_()?r.L_():No(n)&&n.Ra.set("Unknown"))}function Uv(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ce.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}_l(t).Y_(e)}function hC(t,e){t.Va.Ue(e),_l(t).Z_(e)}function Bv(t){t.Va=new t4({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),_l(t).start(),t.Ra.ua()}function Gv(t){return No(t)&&!_l(t).x_()&&t.Ia.size>0}function No(t){return re(t).Ea.size===0}function fC(t){t.Va=void 0}async function aO(t){t.Ra.set("Online")}async function lO(t){t.Ia.forEach((e,n)=>{Uv(t,e)})}async function cO(t,e){fC(t),Gv(t)?(t.Ra.ha(e),Bv(t)):t.Ra.set("Unknown")}async function uO(t,e,n){if(t.Ra.set("Online"),e instanceof SP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){W(bo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Tf(t,r)}else if(e instanceof Ih?t.Va.Ze(e):e instanceof TP?t.Va.st(e):t.Va.tt(e),!n.isEqual(ce.min()))try{const r=await nC(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(c.resumeToken,o))}}),a.targetMismatches.forEach((c,d)=>{const h=i.Ia.get(c);if(!h)return;i.Ia.set(c,h.withResumeToken(_t.EMPTY_BYTE_STRING,h.snapshotVersion)),hC(i,c);const f=new Qr(h.target,c,d,h.sequenceNumber);Uv(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){W(bo,"Failed to raise snapshot:",r),await Tf(t,r)}}async function Tf(t,e,n){if(!Pi(e))throw e;t.Ea.add(1),await Ou(t),t.Ra.set("Offline"),n||(n=()=>nC(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{W(bo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await Ap(t)})}function pC(t,e){return e().catch(n=>Tf(t,n,e))}async function vl(t){const e=re(t),n=_i(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:ao;for(;dO(e);)try{const s=await Q4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,hO(e,s)}catch(s){await Tf(e,s)}mC(e)&&gC(e)}function dO(t){return No(t)&&t.Ta.length<10}function hO(t,e){t.Ta.push(e);const n=_i(t);n.O_()&&n.X_&&n.ea(e.mutations)}function mC(t){return No(t)&&!_i(t).x_()&&t.Ta.length>0}function gC(t){_i(t).start()}async function fO(t){_i(t).ra()}async function pO(t){const e=_i(t);for(const n of t.Ta)e.ea(n.mutations)}async function mO(t,e,n){const r=t.Ta.shift(),s=Cv.from(r,e,n);await pC(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await vl(t)}async function gO(t,e){e&&_i(t).X_&&await async function(r,s){if(function(o){return IP(o)&&o!==B.ABORTED}(s.code)){const i=r.Ta.shift();_i(r).B_(),await pC(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await vl(r)}}(t,e),mC(t)&&gC(t)}async function EI(t,e){const n=re(t);n.asyncQueue.verifyOperationInProgress(),W(bo,"RemoteStore received new credentials");const r=No(n);n.Ea.add(3),await Ou(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await Ap(n)}async function Hy(t,e){const n=re(t);e?(n.Ea.delete(2),await Ap(n)):e||(n.Ea.add(2),await Ou(n),n.Ra.set("Unknown"))}function _l(t){return t.ma||(t.ma=function(n,r,s){const i=re(n);return i.sa(),new tO(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:aO.bind(null,t),t_:lO.bind(null,t),r_:cO.bind(null,t),H_:uO.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),Gv(t)?Bv(t):t.Ra.set("Unknown")):(await t.ma.stop(),fC(t))})),t.ma}function _i(t){return t.fa||(t.fa=function(n,r,s){const i=re(n);return i.sa(),new nO(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:fO.bind(null,t),r_:gO.bind(null,t),ta:pO.bind(null,t),na:mO.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await vl(t)):(await t.fa.stop(),t.Ta.length>0&&(W(bo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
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
 */class Wv{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Qn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new Wv(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Pp(t,e){if(xt("AsyncQueue",`${e}: ${t}`),Pi(t))return new Q(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class Ta{static emptySet(e){return new Ta(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ee.comparator(n.key,r.key):(n,r)=>ee.comparator(n.key,r.key),this.keyedMap=hc(),this.sortedSet=new Je(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Ta)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new Ta;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class TI{constructor(){this.ga=new Je(ee.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):te(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class sl{constructor(e,n,r,s,i,o,a,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new sl(e,n,Ta.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&vp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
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
 */class yO{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class xO{constructor(){this.queries=SI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=re(n),i=s.queries;s.queries=SI(),i.forEach((o,a)=>{for(const c of a.Sa)c.onError(r)})})(this,new Q(B.ABORTED,"Firestore shutting down"))}}function SI(){return new gs(t=>lP(t),vp)}async function Hv(t,e){const n=re(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new yO,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=Pp(o,`Initialization of query '${ea(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&Kv(n)}async function qv(t,e){const n=re(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function vO(t,e){const n=re(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&Kv(n)}function _O(t,e,n){const r=re(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function Kv(t){t.Ca.forEach(e=>{e.next()})}var qy,AI;(AI=qy||(qy={})).Ma="default",AI.Cache="cache";class Qv{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new sl(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=sl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==qy.Cache}}/**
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
 */class yC{constructor(e){this.key=e}}class xC{constructor(e){this.key=e}}class wO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Te(),this.mutatedKeys=Te(),this.eu=uP(e),this.tu=new Ta(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new TI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),_=Nu(this.query,f)?f:null,y=!!m&&this.mutatedKeys.has(m.key),A=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let T=!1;m&&_?m.data.isEqual(_.data)?y!==A&&(r.track({type:3,doc:_}),T=!0):this.su(m,_)||(r.track({type:2,doc:_}),T=!0,(c&&this.eu(_,c)>0||d&&this.eu(_,d)<0)&&(a=!0)):!m&&_?(r.track({type:0,doc:_}),T=!0):m&&!_&&(r.track({type:1,doc:m}),T=!0,(c||d)&&(a=!0)),T&&(_?(o=o.add(_),i=A?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(_,y){const A=T=>{switch(T){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return te(20277,{Rt:T})}};return A(_)-A(y)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],c=this.Xa.size===0&&this.current&&!s?1:0,d=c!==this.Za;return this.Za=c,o.length!==0||d?{snapshot:new sl(this.query,e.tu,i,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new TI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Te(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new xC(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new yC(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Te();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return sl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const wl="SyncEngine";class IO{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class EO{constructor(e){this.key=e,this.hu=!1}}class TO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new gs(a=>lP(a),vp),this.Iu=new Map,this.Eu=new Set,this.du=new Je(ee.comparator),this.Au=new Map,this.Ru=new $v,this.Vu={},this.mu=new Map,this.fu=Ao.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function SO(t,e,n=!0){const r=Cp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await vC(r,e,n,!0),s}async function AO(t,e){const n=Cp(t);await vC(n,e,!0,!1)}async function vC(t,e,n,r){const s=await wf(t.localStore,Vn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await Yv(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&bp(t.remoteStore,s),a}async function Yv(t,e,n,r,s){t.pu=(f,m,_)=>async function(A,T,I,v){let w=T.view.ru(I);w.Cs&&(w=await By(A.localStore,T.query,!1).then(({documents:E})=>T.view.ru(E,w)));const R=v&&v.targetChanges.get(T.targetId),N=v&&v.targetMismatches.get(T.targetId)!=null,D=T.view.applyChanges(w,A.isPrimaryClient,R,N);return Ky(A,T.targetId,D.au),D.snapshot}(t,f,m,_);const i=await By(t.localStore,e,!0),o=new wO(e,i.Qs),a=o.ru(i.documents),c=Vu.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,c);Ky(t,n,d.au);const h=new IO(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function bO(t,e,n){const r=re(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!vp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await nl(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&rl(r.remoteStore,s.targetId),il(r,s.targetId)}).catch(bi)):(il(r,s.targetId),await nl(r.localStore,s.targetId,!0))}async function PO(t,e){const n=re(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),rl(n.remoteStore,r.targetId))}async function CO(t,e,n){const r=e0(t);try{const s=await function(o,a){const c=re(o),d=Fe.now(),h=a.reduce((_,y)=>_.add(y.key),Te());let f,m;return c.persistence.runTransaction("Locally write mutations","readwrite",_=>{let y=$n(),A=Te();return c.Ns.getEntries(_,h).next(T=>{y=T,y.forEach((I,v)=>{v.isValidDocument()||(A=A.add(I))})}).next(()=>c.localDocuments.getOverlayedDocuments(_,y)).next(T=>{f=T;const I=[];for(const v of a){const w=JV(v,f.get(v.key).overlayedDocument);w!=null&&I.push(new ys(v.key,w,Zb(w.value.mapValue),lt.exists(!0)))}return c.mutationQueue.addMutationBatch(_,d,I,a)}).next(T=>{m=T;const I=T.applyToLocalDocumentSet(f,A);return c.documentOverlayCache.saveOverlays(_,T.batchId,I)})}).then(()=>({batchId:m.batchId,changes:hP(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,c){let d=o.Vu[o.currentUser.toKey()];d||(d=new Je(ve)),d=d.insert(a,c),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ri(r,s.changes),await vl(r.remoteStore)}catch(s){const i=Pp(s,"Failed to persist write");n.reject(i)}}async function _C(t,e){const n=re(t);try{const r=await q4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(ie(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?ie(o.hu,14607):s.removedDocuments.size>0&&(ie(o.hu,42227),o.hu=!1))}),await Ri(n,r,e)}catch(r){await bi(r)}}function bI(t,e,n){const r=re(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const c=re(o);c.onlineState=a;let d=!1;c.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&Kv(c)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function RO(t,e,n){const r=re(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Je(ee.comparator);o=o.insert(i,it.newNoDocument(i,ce.min()));const a=Te().add(i),c=new Mu(ce.min(),new Map,new Je(ve),o,a);await _C(r,c),r.du=r.du.remove(i),r.Au.delete(e),Zv(r)}else await nl(r.localStore,e,!1).then(()=>il(r,e,n)).catch(bi)}async function kO(t,e){const n=re(t),r=e.batch.batchId;try{const s=await H4(n.localStore,e);Xv(n,r,null),Jv(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ri(n,s)}catch(s){await bi(s)}}async function jO(t,e,n){const r=re(t);try{const s=await function(o,a){const c=re(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return c.mutationQueue.lookupMutationBatch(d,a).next(f=>(ie(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(d,f))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>c.localDocuments.getDocuments(d,h))})}(r.localStore,e);Xv(r,e,n),Jv(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ri(r,s)}catch(s){await bi(s)}}function Jv(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function Xv(t,e,n){const r=re(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function il(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||wC(t,r)})}function wC(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(rl(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Zv(t))}function Ky(t,e,n){for(const r of n)r instanceof yC?(t.Ru.addReference(r.key,e),DO(t,r)):r instanceof xC?(W(wl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||wC(t,r.key)):te(19791,{wu:r})}function DO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(W(wl,"New document in limbo: "+n),t.Eu.add(r),Zv(t))}function Zv(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ee(De.fromString(e)),r=t.fu.next();t.Au.set(r,new EO(n)),t.du=t.du.insert(n,r),bp(t.remoteStore,new Qr(Vn(Du(n.path)),r,"TargetPurposeLimboResolution",yn.ce))}}async function Ri(t,e,n){const r=re(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,c)=>{o.push(r.pu(c,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(d){s.push(d);const f=Ov.As(c.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(c,d){const h=re(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>O.forEach(d,m=>O.forEach(m.Es,_=>h.persistence.referenceDelegate.addReference(f,m.targetId,_)).next(()=>O.forEach(m.ds,_=>h.persistence.referenceDelegate.removeReference(f,m.targetId,_)))))}catch(f){if(!Pi(f))throw f;W(Lv,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const _=h.Ms.get(m),y=_.snapshotVersion,A=_.withLastLimboFreeSnapshotVersion(y);h.Ms=h.Ms.insert(m,A)}}}(r.localStore,i))}async function NO(t,e){const n=re(t);if(!n.currentUser.isEqual(e)){W(wl,"User change. New user:",e.toKey());const r=await tC(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(c=>{c.reject(new Q(B.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ri(n,r.Ls)}}function $O(t,e){const n=re(t),r=n.Au.get(e);if(r&&r.hu)return Te().add(r.key);{let s=Te();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function MO(t,e){const n=re(t),r=await By(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Ky(n,e.targetId,s.au),s}async function VO(t,e){const n=re(t);return sC(n.localStore,e).then(r=>Ri(n,r))}async function OO(t,e,n,r){const s=re(t),i=await function(a,c){const d=re(a),h=re(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,c).next(m=>m?d.localDocuments.getDocuments(f,m):O.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await vl(s.remoteStore):n==="acknowledged"||n==="rejected"?(Xv(s,e,r||null),Jv(s,e),function(a,c){re(re(a).mutationQueue).ir(c)}(s.localStore,e)):te(6720,"Unknown batchState",{Su:n}),await Ri(s,i)):W(wl,"Cannot apply mutation batch with id: "+e)}async function LO(t,e){const n=re(t);if(Cp(n),e0(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await PI(n,r.toArray());n.gu=!0,await Hy(n.remoteStore,!0);for(const i of s)bp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(il(n,o),nl(n.localStore,o,!0))),rl(n.remoteStore,o)}),await s,await PI(n,r),function(o){const a=re(o);a.Au.forEach((c,d)=>{rl(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new Je(ee.comparator)}(n),n.gu=!1,await Hy(n.remoteStore,!1)}}async function PI(t,e,n){const r=re(t),s=[],i=[];for(const o of e){let a;const c=r.Iu.get(o);if(c&&c.length!==0){a=await wf(r.localStore,Vn(c[0]));for(const d of c){const h=r.Tu.get(d),f=await MO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await rC(r.localStore,o);a=await wf(r.localStore,d),await Yv(r,IC(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function IC(t){return aP(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function FO(t){return function(n){return re(re(n).persistence).Ts()}(re(t).localStore)}async function zO(t,e,n,r){const s=re(t);if(s.gu)return void W(wl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await sC(s.localStore,cP(i[0])),a=Mu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",_t.EMPTY_BYTE_STRING);await Ri(s,o,a);break}case"rejected":await nl(s.localStore,e,!0),il(s,e,r);break;default:te(64155,n)}}async function UO(t,e,n){const r=Cp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){W(wl,"Adding an already active target "+s);continue}const i=await rC(r.localStore,s),o=await wf(r.localStore,i);await Yv(r,IC(i),o.targetId,!1,o.resumeToken),bp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await nl(r.localStore,s,!1).then(()=>{rl(r.remoteStore,s),il(r,s)}).catch(bi)}}function Cp(t){const e=re(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=_C.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=$O.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=RO.bind(null,e),e.Pu.H_=vO.bind(null,e.eventManager),e.Pu.yu=_O.bind(null,e.eventManager),e}function e0(t){const e=re(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=kO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=jO.bind(null,e),e}class yu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Sp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return eC(this.persistence,new ZP,e.initialUser,this.serializer)}Cu(e){return new Mv(Tp.mi,this.serializer)}Du(e){return new cC}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}yu.provider={build:()=>new yu};class BO extends yu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){ie(this.persistence.referenceDelegate instanceof _f,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new qP(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new Mv(r=>_f.mi(r,n),this.serializer)}}class EC extends yu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await e0(this.xu.syncEngine),await vl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return eC(this.persistence,new ZP,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new qP(r,e.asyncQueue,n)}Mu(e,n){const r=new eV(n,this.persistence);return new ZM(e.asyncQueue,r)}Cu(e){const n=XP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new Vv(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,uC(),Th(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new cC}}class GO extends EC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Wm&&(this.sharedClientState.syncEngine={Co:OO.bind(null,n),vo:zO.bind(null,n),Fo:UO.bind(null,n),Ts:FO.bind(null,n),Do:VO.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await LO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=uC();if(!Wm.v(n))throw new Q(B.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=XP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Wm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class xu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>bI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=NO.bind(null,this.syncEngine),await Hy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new xO}()}createDatastore(e){const n=Sp(e.databaseInfo.databaseId),r=function(i){return new eO(i)}(e.databaseInfo);return function(i,o,a,c){return new sO(i,o,a,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new oO(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>bI(this.syncEngine,n,0),function(){return wI.v()?new wI:new Y4}())}createSyncEngine(e,n){return function(s,i,o,a,c,d,h){const f=new TO(s,i,o,a,c,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=re(s);W(bo,"RemoteStore shutting down."),i.Ea.add(5),await Ou(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}xu.provider={build:()=>new xu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class t0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):xt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class WO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=re(s),a={documents:i.map(f=>mu(o.serializer,f))},c=await o.Ho("BatchGetDocuments",o.serializer.databaseId,De.emptyPath(),a,i.length),d=new Map;c.forEach(f=>{const m=l4(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());ie(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new xl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=ee.fromPath(r);this.mutations.push(new bv(s,this.precondition(s)))}),await async function(r,s){const i=re(r),o={writes:s.map(a=>gu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,De.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw te(50498,{Gu:e.constructor.name});n=ce.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Q(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(ce.min())?lt.exists(!1):lt.updateTime(n):lt.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(ce.min()))throw new Q(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return lt.updateTime(n)}return lt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class HO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new zv(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new WO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Ru(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!IP(n)}return!1}}/**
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
 */const wi="FirestoreClient";class qO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Jt.UNAUTHENTICATED,this.clientId=hv.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{W(wi,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(W(wi,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Qn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Pp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function qm(t,e){t.asyncQueue.verifyOperationInProgress(),W(wi,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await tC(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function CI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await TC(t);W(wi,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>EI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>EI(e.remoteStore,s)),t._onlineComponents=e}async function TC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){W(wi,"Using user provided OfflineComponentProvider");try{await qm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===B.FAILED_PRECONDITION||s.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;ou("Error using user provided cache. Falling back to memory cache: "+n),await qm(t,new yu)}}else W(wi,"Using default OfflineComponentProvider"),await qm(t,new BO(void 0));return t._offlineComponents}async function n0(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(W(wi,"Using user provided OnlineComponentProvider"),await CI(t,t._uninitializedComponentsProvider._online)):(W(wi,"Using default OnlineComponentProvider"),await CI(t,new xu))),t._onlineComponents}function KO(t){return TC(t).then(e=>e.localStore)}function QO(t){return n0(t).then(e=>e.syncEngine)}function YO(t){return n0(t).then(e=>e.datastore)}async function Sf(t){const e=await n0(t),n=e.eventManager;return n.onListen=SO.bind(null,e.syncEngine),n.onUnlisten=bO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=AO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=PO.bind(null,e.syncEngine),n}function JO(t,e){const n=new Qn;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=re(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Q(B.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const c=Pp(a,`Failed to get document '${i} from cache`);o.reject(c)}}(await KO(t),e,n)),n.promise}function XO(t,e,n={}){const r=new Qn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new t0({next:m=>{h.Nu(),o.enqueueAndForget(()=>qv(i,f));const _=m.docs.has(a);!_&&m.fromCache?d.reject(new Q(B.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&m.fromCache&&c&&c.source==="server"?d.reject(new Q(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Qv(Du(a.path),h,{includeMetadataChanges:!0,qa:!0});return Hv(i,f)}(await Sf(t),t.asyncQueue,e,n,r)),r.promise}function ZO(t,e,n={}){const r=new Qn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new t0({next:m=>{h.Nu(),o.enqueueAndForget(()=>qv(i,f)),m.fromCache&&c.source==="server"?d.reject(new Q(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Qv(a,h,{includeMetadataChanges:!0,qa:!0});return Hv(i,f)}(await Sf(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function SC(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RI=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eL="firestore.googleapis.com",kI=!0;class jI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=eL,this.ssl=kI}else this.host=e.host,this.ssl=e.ssl??kI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=UP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<HP)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}YM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=SC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class r0{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new jI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new jI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new zM;switch(r.type){case"firstParty":return new GM(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=RI.get(n);r&&(W("ComponentProvider","Removing Datastore"),RI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lu{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Lu(this.firestore,e,this._query)}}class ct{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new mi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new ct(this.firestore,e,this._key)}toJSON(){return{type:ct._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Cu(n,ct._jsonSchema))return new ct(e,r||null,new ee(De.fromString(n.referencePath)))}}ct._jsonSchemaVersion="firestore/documentReference/1.0",ct._jsonSchema={type:bt("string",ct._jsonSchemaVersion),referencePath:bt("string")};class mi extends Lu{constructor(e,n,r){super(e,n,Du(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new ct(this.firestore,null,new ee(e))}withConverter(e){return new mi(this.firestore,e,this._path)}}function Js(t,e,...n){if(t=pt(t),Ab("collection","path",e),t instanceof r0){const r=De.fromString(e,...n);return I1(r),new mi(t,null,r)}{if(!(t instanceof ct||t instanceof mi))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(De.fromString(e,...n));return I1(r),new mi(t.firestore,null,r)}}function Qe(t,e,...n){if(t=pt(t),arguments.length===1&&(e=hv.newId()),Ab("doc","path",e),t instanceof r0){const r=De.fromString(e,...n);return w1(r),new ct(t,null,new ee(r))}{if(!(t instanceof ct||t instanceof mi))throw new Q(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(De.fromString(e,...n));return w1(r),new ct(t.firestore,t instanceof mi?t.converter:null,new ee(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DI="AsyncQueue";class NI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new zv(this,"async_queue_retry"),this._c=()=>{const r=Th();r&&W(DI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=Th();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=Th();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new Qn;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Pi(e))throw e;W(DI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,xt("INTERNAL UNHANDLED ERROR: ",$I(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Wv.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&te(47125,{Pc:$I(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function $I(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function MI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class gr extends r0{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new NI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new NI(e),this._firestoreClient=void 0,await e}}}function tL(t,e,n){n||(n=ff);const r=uv(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(ls(i,e))return s;throw new Q(B.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(B.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<HP)throw new Q(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&pl(e.host)&&lb(e.host),r.initialize({options:e,instanceIdentifier:n})}function $o(t){if(t._terminated)throw new Q(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||nL(t),t._firestoreClient}function nL(t){var r,s,i;const e=t._freezeSettings(),n=function(a,c,d,h){return new PV(a,c,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,SC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new qO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const c=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(c),_online:c}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Dn(_t.fromBase64String(e))}catch(n){throw new Q(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Dn(_t.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Dn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Cu(e,Dn._jsonSchema))return Dn.fromBase64String(e.bytes)}}Dn._jsonSchemaVersion="firestore/bytes/1.0",Dn._jsonSchema={type:bt("string",Dn._jsonSchemaVersion),bytes:bt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Q(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new at(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mo{constructor(e){this._methodName=e}}/**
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
 */class $r{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Q(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Q(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ve(this._lat,e._lat)||ve(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:$r._jsonSchemaVersion}}static fromJSON(e){if(Cu(e,$r._jsonSchema))return new $r(e.latitude,e.longitude)}}$r._jsonSchemaVersion="firestore/geoPoint/1.0",$r._jsonSchema={type:bt("string",$r._jsonSchemaVersion),latitude:bt("number"),longitude:bt("number")};/**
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
 */class Mr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Mr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Cu(e,Mr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Mr(e.vectorValues);throw new Q(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Mr._jsonSchemaVersion="firestore/vectorValue/1.0",Mr._jsonSchema={type:bt("string",Mr._jsonSchemaVersion),vectorValues:bt("object")};/**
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
 */const rL=/^__.*__$/;class sL{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new ys(e,this.data,this.fieldMask,n,this.fieldTransforms):new yl(e,this.data,n,this.fieldTransforms)}}class AC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new ys(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function bC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw te(40011,{Ac:t})}}class Rp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Rp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Af(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(bC(this.Ac)&&rL.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class iL{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Sp(e)}Cc(e,n,r,s=!1){return new Rp({Ac:e,methodName:n,Dc:r,path:at.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function kp(t){const e=t._freezeSettings(),n=Sp(t._databaseId);return new iL(t._databaseId,!!e.ignoreUndefinedProperties,n)}function s0(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);d0("Data must be an object, but it was:",o,r);const a=CC(r,o);let c,d;if(i.merge)c=new xn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=Qy(e,f,n);if(!o.contains(m))throw new Q(B.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);kC(h,m)||h.push(m)}c=new xn(h),d=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,d=o.fieldTransforms;return new sL(new Gt(a),c,d)}class Fu extends Mo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Fu}}function PC(t,e,n){return new Rp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class i0 extends Mo{_toFieldTransform(e){return new $u(e.path,new Za)}isEqual(e){return e instanceof i0}}class o0 extends Mo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=PC(this,e,!0),r=this.vc.map(i=>El(i,n)),s=new Io(r);return new $u(e.path,s)}isEqual(e){return e instanceof o0&&ls(this.vc,e.vc)}}class a0 extends Mo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=PC(this,e,!0),r=this.vc.map(i=>El(i,n)),s=new Eo(r);return new $u(e.path,s)}isEqual(e){return e instanceof a0&&ls(this.vc,e.vc)}}class l0 extends Mo{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new el(e.serializer,mP(e.serializer,this.Fc));return new $u(e.path,n)}isEqual(e){return e instanceof l0&&this.Fc===e.Fc}}function c0(t,e,n,r){const s=t.Cc(1,e,n);d0("Data must be an object, but it was:",s,r);const i=[],o=Gt.empty();Ci(r,(c,d)=>{const h=h0(e,c,n);d=pt(d);const f=s.yc(h);if(d instanceof Fu)i.push(h);else{const m=El(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new xn(i);return new AC(o,a,s.fieldTransforms)}function u0(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[Qy(e,r,n)],c=[s];if(i.length%2!=0)throw new Q(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(Qy(e,i[m])),c.push(i[m+1]);const d=[],h=Gt.empty();for(let m=a.length-1;m>=0;--m)if(!kC(d,a[m])){const _=a[m];let y=c[m];y=pt(y);const A=o.yc(_);if(y instanceof Fu)d.push(_);else{const T=El(y,A);T!=null&&(d.push(_),h.set(_,T))}}const f=new xn(d);return new AC(h,f,o.fieldTransforms)}function El(t,e){if(RC(t=pt(t)))return d0("Unsupported field value:",e,t),CC(t,e);if(t instanceof Mo)return function(r,s){if(!bC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let c=El(a,s.wc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=pt(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return mP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Fe.fromDate(r);return{timestampValue:tl(s.serializer,i)}}if(r instanceof Fe){const i=new Fe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:tl(s.serializer,i)}}if(r instanceof $r)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Dn)return{bytesValue:AP(s.serializer,r._byteString)};if(r instanceof ct){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:jv(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Mr)return function(o,a){return{mapValue:{fields:{[wv]:{stringValue:Iv},[Qa]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Av(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${fv(r)}`)}(t,e)}function CC(t,e){const n={};return Gb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ci(t,(r,s)=>{const i=El(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function RC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Fe||t instanceof $r||t instanceof Dn||t instanceof ct||t instanceof Mo||t instanceof Mr)}function d0(t,e,n){if(!RC(n)||!bb(n)){const r=fv(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Qy(t,e,n){if((e=pt(e))instanceof Il)return e._internalPath;if(typeof e=="string")return h0(t,e);throw Af("Field path arguments must be of type string or ",t,!1,void 0,n)}const oL=new RegExp("[~\\*/\\[\\]]");function h0(t,e,n){if(e.search(oL)>=0)throw Af(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Il(...e.split("."))._internalPath}catch{throw Af(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Af(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new Q(B.INVALID_ARGUMENT,a+t+c)}function kC(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new ct(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new aL(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(jC("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class aL extends bf{data(){return super.data()}}function jC(t,e){return typeof e=="string"?h0(t,e):e instanceof Il?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DC(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Q(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class NC{convertValue(e,n="none"){switch(xi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return rt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ds(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw te(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Ci(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Qa].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>rt(o.doubleValue));return new Mr(n)}convertGeoPoint(e){return new $r(rt(e.latitude),rt(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=gp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(hu(e));default:return null}}convertTimestamp(e){const n=us(e);return new Fe(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=De.fromString(e);ie(MP(r),9688,{name:e});const s=new _o(r.get(1),r.get(3)),i=new ee(r.popFirst(5));return s.isEqual(n)||xt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function f0(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class lL extends NC{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ct(this.firestore,null,n)}}class no{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class es extends bf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Sh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(jC("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=es._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}es._jsonSchemaVersion="firestore/documentSnapshot/1.0",es._jsonSchema={type:bt("string",es._jsonSchemaVersion),bundleSource:bt("string","DocumentSnapshot"),bundleName:bt("string"),bundle:bt("string")};class Sh extends es{data(e={}){return super.data(e)}}class co{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new no(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Sh(this._firestore,this._userDataWriter,r.key,r,new no(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Q(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const c=new Sh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new no(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const c=new Sh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new no(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:cL(a.type),doc:c,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=co._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=hv.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function cL(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return te(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uL(t){t=en(t,ct);const e=en(t.firestore,gr);return XO($o(e),t._key).then(n=>$C(e,t,n))}co._jsonSchemaVersion="firestore/querySnapshot/1.0",co._jsonSchema={type:bt("string",co._jsonSchemaVersion),bundleSource:bt("string","QuerySnapshot"),bundleName:bt("string"),bundle:bt("string")};class zu extends NC{constructor(e){super(),this.firestore=e}convertBytes(e){return new Dn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new ct(this.firestore,null,n)}}function dL(t){t=en(t,ct);const e=en(t.firestore,gr),n=$o(e),r=new zu(e);return JO(n,t._key).then(s=>new es(e,r,t._key,s,new no(s!==null&&s.hasLocalMutations,!0),t.converter))}function hL(t){t=en(t,Lu);const e=en(t.firestore,gr),n=$o(e),r=new zu(e);return DC(t._query),ZO(n,t._query).then(s=>new co(e,r,t,s))}function ar(t,e,n){t=en(t,ct);const r=en(t.firestore,gr),s=f0(t.converter,e,n);return jp(r,[s0(kp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,lt.none())])}function Gn(t,e,n,...r){t=en(t,ct);const s=en(t.firestore,gr),i=kp(s);let o;return o=typeof(e=pt(e))=="string"||e instanceof Il?u0(i,"updateDoc",t._key,e,n,r):c0(i,"updateDoc",t._key,e),jp(s,[o.toMutation(t._key,lt.exists(!0))])}function ya(t){return jp(en(t.firestore,gr),[new xl(t._key,lt.none())])}function kr(t,...e){var c,d,h;t=pt(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||MI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(MI(e[r])){const f=e[r];e[r]=(c=f.next)==null?void 0:c.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof ct)o=en(t.firestore,gr),a=Du(t._key.path),i={next:f=>{e[r]&&e[r]($C(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=en(t,Lu);o=en(f.firestore,gr),a=f._query;const m=new zu(o);i={next:_=>{e[r]&&e[r](new co(o,m,f,_))},error:e[r+1],complete:e[r+2]},DC(t._query)}return function(m,_,y,A){const T=new t0(A),I=new Qv(_,T,y);return m.asyncQueue.enqueueAndForget(async()=>Hv(await Sf(m),I)),()=>{T.Nu(),m.asyncQueue.enqueueAndForget(async()=>qv(await Sf(m),I))}}($o(o),a,s,i)}function jp(t,e){return function(r,s){const i=new Qn;return r.asyncQueue.enqueueAndForget(async()=>CO(await QO(r),s,i)),i.promise}($o(t),e)}function $C(t,e,n){const r=n.docs.get(e._key),s=new zu(t);return new es(t,s,e._key,r,new no(n.hasPendingWrites,n.fromCache),e.converter)}class fL{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=yL(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function pL(t){return new fL(t)}class mL{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xu.provider,this._offlineComponentProvider={build:n=>new EC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class gL{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=xu.provider,this._offlineComponentProvider={build:n=>new GO(n,e==null?void 0:e.cacheSizeBytes)}}}function yL(t){return new mL(t==null?void 0:t.forceOwnership)}function xL(){return new gL}/**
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
 */const vL={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _L{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=kp(e)}set(e,n,r){this._verifyNotCommitted();const s=Xs(e,this._firestore),i=f0(s.converter,n,r),o=s0(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,lt.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Xs(e,this._firestore);let o;return o=typeof(n=pt(n))=="string"||n instanceof Il?u0(this._dataReader,"WriteBatch.update",i._key,n,r,s):c0(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,lt.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Xs(e,this._firestore);return this._mutations=this._mutations.concat(new xl(n._key,lt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Q(B.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Xs(t,e){if((t=pt(t)).firestore!==e)throw new Q(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=kp(e)}get(e){const n=Xs(e,this._firestore),r=new lL(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return te(24041);const i=s[0];if(i.isFoundDocument())return new bf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new bf(this._firestore,r,n._key,null,n.converter);throw te(18433,{doc:i})})}set(e,n,r){const s=Xs(e,this._firestore),i=f0(s.converter,n,r),o=s0(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Xs(e,this._firestore);let o;return o=typeof(n=pt(n))=="string"||n instanceof Il?u0(this._dataReader,"Transaction.update",i._key,n,r,s):c0(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Xs(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IL extends wL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Xs(e,this._firestore),r=new zu(this._firestore);return super.get(e).then(s=>new es(this._firestore,r,n._key,s._document,new no(!1,!1),n.converter))}}function EL(t,e,n){t=en(t,gr);const r={...vL,...n};return function(i){if(i.maxAttempts<1)throw new Q(B.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const c=new Qn;return i.asyncQueue.enqueueAndForget(async()=>{const d=await YO(i);new HO(i.asyncQueue,d,a,o,c).ju()}),c.promise}($o(t),s=>e(new IL(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TL(){return new Fu("deleteField")}function SL(){return new i0("serverTimestamp")}function jd(...t){return new o0("arrayUnion",t)}function Km(...t){return new a0("arrayRemove",t)}function VI(t){return new l0("increment",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OI(t){return $o(t=en(t,gr)),new _L(t,e=>jp(t,e))}(function(e,n=!0){(function(s){gl=s})(ml),Ua(new xo("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new gr(new UM(r.getProvider("auth-internal")),new WM(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Q(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new _o(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),hi(y1,x1,e),hi(y1,x1,"esm2020")})();var AL="firebase",bL="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */hi(AL,bL,"app");function MC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const PL=MC,VC=new bu("auth","Firebase",MC());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pf=new lv("@firebase/auth");function CL(t,...e){Pf.logLevel<=be.WARN&&Pf.warn(`Auth (${ml}): ${t}`,...e)}function Ah(t,...e){Pf.logLevel<=be.ERROR&&Pf.error(`Auth (${ml}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Zn(t,...e){throw m0(t,...e)}function pr(t,...e){return m0(t,...e)}function p0(t,e,n){const r={...PL(),[e]:n};return new bu("auth","Firebase",r).create(e,{appName:t.name})}function ts(t){return p0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function RL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Zn(t,"argument-error"),p0(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function m0(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return VC.create(t,...e)}function me(t,e,...n){if(!t)throw m0(e,...n)}function Yr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ah(e),new Error(e)}function hs(t,e){t||Yr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function kL(){return LI()==="http:"||LI()==="https:"}function LI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(kL()||_$()||"connection"in navigator)?navigator.onLine:!0}function DL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uu{constructor(e,n){this.shortDelay=e,this.longDelay=n,hs(n>e,"Short delay should be less than long delay!"),this.isMobile=x$()||w$()}get(){return jL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g0(t,e){hs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Yr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Yr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Yr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const NL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $L=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],ML=new Uu(3e4,6e4);function xs(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Lr(t,e,n,r,s={}){return LC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Pu({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...i};return v$()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&pl(t.emulatorConfig.host)&&(d.credentials="include"),OC.fetch()(await FC(t,t.config.apiHost,n,a),d)})}async function LC(t,e,n){t._canInitEmulator=!1;const r={...NL,...e};try{const s=new OL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Dd(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,d]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Dd(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Dd(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Dd(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw p0(t,h,d);Zn(t,h)}}catch(s){if(s instanceof ms)throw s;Zn(t,"network-request-failed",{message:String(s)})}}async function Bu(t,e,n,r,s={}){const i=await Lr(t,e,n,r,s);return"mfaPendingCredential"in i&&Zn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function FC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?g0(t.config,s):`${t.config.apiScheme}://${s}`;return $L.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function VL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class OL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(pr(this.auth,"network-request-failed")),ML.get())})}}function Dd(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=pr(t,e,r);return s.customData._tokenResponse=n,s}function FI(t){return t!==void 0&&t.enterprise!==void 0}class LL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return VL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function FL(t,e){return Lr(t,"GET","/v2/recaptchaConfig",xs(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function zL(t,e){return Lr(t,"POST","/v1/accounts:delete",e)}async function Cf(t,e){return Lr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Mc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function UL(t,e=!1){const n=pt(t),r=await n.getIdToken(e),s=y0(r);me(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Mc(Qm(s.auth_time)),issuedAtTime:Mc(Qm(s.iat)),expirationTime:Mc(Qm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Qm(t){return Number(t)*1e3}function y0(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Ah("JWT malformed, contained fewer than 3 sections"),null;try{const s=sb(n);return s?JSON.parse(s):(Ah("Failed to decode base64 JWT payload"),null)}catch(s){return Ah("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function zI(t){const e=y0(t);return me(e,"internal-error"),me(typeof e.exp<"u","internal-error"),me(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ol(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ms&&BL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function BL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jy{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Mc(this.lastLoginAt),this.creationTime=Mc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Rf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await ol(t,Cf(e,{idToken:n}));me(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?zC(s.providerUserInfo):[],o=HL(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Jy(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function WL(t){const e=pt(t);await Rf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function HL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function zC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qL(t,e){const n=await LC(t,{},async()=>{const r=Pu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await FC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&pl(t.emulatorConfig.host)&&(c.credentials="include"),OC.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function KL(t,e){return Lr(t,"POST","/v2/accounts:revokeToken",xs(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){me(e.idToken,"internal-error"),me(typeof e.idToken<"u","internal-error"),me(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):zI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){me(e.length!==0,"internal-error");const n=zI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(me(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await qL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Sa;return r&&(me(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(me(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(me(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Sa,this.toJSON())}_performRefresh(){return Yr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ms(t,e){me(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class ur{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new GL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Jy(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ol(this,this.stsTokenManager.getToken(this.auth,e));return me(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return UL(this,e)}reload(){return WL(this)}_assign(e){this!==e&&(me(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new ur({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){me(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Rf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(jn(this.auth.app))return Promise.reject(ts(this.auth));const e=await this.getIdToken();return await ol(this,zL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:_,providerData:y,stsTokenManager:A}=n;me(f&&A,e,"internal-error");const T=Sa.fromJSON(this.name,A);me(typeof f=="string",e,"internal-error"),Ms(r,e.name),Ms(s,e.name),me(typeof m=="boolean",e,"internal-error"),me(typeof _=="boolean",e,"internal-error"),Ms(i,e.name),Ms(o,e.name),Ms(a,e.name),Ms(c,e.name),Ms(d,e.name),Ms(h,e.name);const I=new ur({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:_,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:T,createdAt:d,lastLoginAt:h});return y&&Array.isArray(y)&&(I.providerData=y.map(v=>({...v}))),c&&(I._redirectEventId=c),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new Sa;s.updateFromServerResponse(n);const i=new ur({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Rf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];me(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?zC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new Sa;a.updateFromIdToken(r);const c=new ur({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Jy(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,d),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UI=new Map;function Jr(t){hs(t instanceof Function,"Expected a class definition");let e=UI.get(t);return e?(hs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,UI.set(t,e),e)}/**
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
 */class UC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}UC.type="NONE";const BI=UC;/**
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
 */function bh(t,e,n){return`firebase:${t}:${e}:${n}`}class Aa{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=bh(this.userKey,s.apiKey,i),this.fullPersistenceKey=bh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Cf(this.auth,{idToken:e}).catch(()=>{});return n?ur._fromGetAccountInfoResponse(this.auth,n,e):null}return ur._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Aa(Jr(BI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Jr(BI);const o=bh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await Cf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await ur._fromGetAccountInfoResponse(e,m,h)}else f=ur._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const c=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Aa(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Aa(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(HC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(BC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(KC(e))return"Blackberry";if(QC(e))return"Webos";if(GC(e))return"Safari";if((e.includes("chrome/")||WC(e))&&!e.includes("edge/"))return"Chrome";if(qC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function BC(t=jt()){return/firefox\//i.test(t)}function GC(t=jt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function WC(t=jt()){return/crios\//i.test(t)}function HC(t=jt()){return/iemobile/i.test(t)}function qC(t=jt()){return/android/i.test(t)}function KC(t=jt()){return/blackberry/i.test(t)}function QC(t=jt()){return/webos/i.test(t)}function x0(t=jt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function QL(t=jt()){var e;return x0(t)&&!!((e=window.navigator)!=null&&e.standalone)}function YL(){return I$()&&document.documentMode===10}function YC(t=jt()){return x0(t)||qC(t)||QC(t)||KC(t)||/windows phone/i.test(t)||HC(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JC(t,e=[]){let n;switch(t){case"Browser":n=GI(jt());break;case"Worker":n=`${GI(jt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ml}/${r}`}/**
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
 */class JL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function XL(t,e={}){return Lr(t,"GET","/v2/passwordPolicy",xs(t,e))}/**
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
 */const ZL=6;class e6{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??ZL,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t6{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new WI(this),this.idTokenSubscription=new WI(this),this.beforeStateQueue=new JL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=VC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Jr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Aa.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Cf(this,{idToken:e}),r=await ur._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(jn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return me(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Rf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=DL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(jn(this.app))return Promise.reject(ts(this));const n=e?pt(e):null;return n&&me(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&me(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return jn(this.app)?Promise.reject(ts(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return jn(this.app)?Promise.reject(ts(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Jr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await XL(this),n=new e6(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new bu("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await KL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Jr(e)||this._popupRedirectResolver;me(n,this,"argument-error"),this.redirectPersistenceManager=await Aa.create(this,[Jr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(me(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return me(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=JC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(jn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&CL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function vs(t){return pt(t)}class WI{constructor(e){this.auth=e,this.observer=null,this.addObserver=P$(n=>this.observer=n)}get next(){return me(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Dp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function n6(t){Dp=t}function XC(t){return Dp.loadJS(t)}function r6(){return Dp.recaptchaEnterpriseScript}function s6(){return Dp.gapiScript}function i6(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class o6{constructor(){this.enterprise=new a6}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class a6{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const l6="recaptcha-enterprise",ZC="NO_RECAPTCHA";class c6{constructor(e){this.type=l6,this.auth=vs(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{FL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new LL(c);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;FI(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(ZC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new o6().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&FI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=r6();c.length!==0&&(c+=a),XC(c).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function HI(t,e,n,r=!1,s=!1){const i=new c6(t);let o;if(s)o=ZC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function kf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await HI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await HI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function u6(t,e){const n=uv(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(ls(i,e??{}))return s;Zn(s,"already-initialized")}return n.initialize({options:e})}function d6(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Jr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function h6(t,e,n){const r=vs(t);me(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=eR(e),{host:o,port:a}=f6(e),c=a===null?"":`:${a}`,d={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){me(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),me(ls(d,r.config.emulator)&&ls(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,pl(o)?(lb(`${i}//${o}${c}`),y$("Auth",!0)):p6()}function eR(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function f6(t){const e=eR(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:qI(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:qI(o)}}}function qI(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function p6(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v0{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Yr("not implemented")}_getIdTokenResponse(e){return Yr("not implemented")}_linkToIdToken(e,n){return Yr("not implemented")}_getReauthenticationResolver(e){return Yr("not implemented")}}async function m6(t,e){return Lr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function g6(t,e){return Bu(t,"POST","/v1/accounts:signInWithPassword",xs(t,e))}async function y6(t,e){return Lr(t,"POST","/v1/accounts:sendOobCode",xs(t,e))}async function x6(t,e){return y6(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function v6(t,e){return Bu(t,"POST","/v1/accounts:signInWithEmailLink",xs(t,e))}async function _6(t,e){return Bu(t,"POST","/v1/accounts:signInWithEmailLink",xs(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vu extends v0{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new vu(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new vu(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kf(e,n,"signInWithPassword",g6);case"emailLink":return v6(e,{email:this._email,oobCode:this._password});default:Zn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kf(e,r,"signUpPassword",m6);case"emailLink":return _6(e,{idToken:n,email:this._email,oobCode:this._password});default:Zn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ba(t,e){return Bu(t,"POST","/v1/accounts:signInWithIdp",xs(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w6="http://localhost";class Po extends v0{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Po(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Zn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Po(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ba(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,ba(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ba(e,n)}buildRequest(){const e={requestUri:w6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Pu(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function E6(t){const e=cc(uc(t)).link,n=e?cc(uc(e)).deep_link_id:null,r=cc(uc(t)).deep_link_id;return(r?cc(uc(r)).link:null)||r||n||e||t}class _0{constructor(e){const n=cc(uc(e)),r=n.apiKey??null,s=n.oobCode??null,i=I6(n.mode??null);me(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=E6(e);try{return new _0(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(){this.providerId=Tl.PROVIDER_ID}static credential(e,n){return vu._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=_0.parseLink(n);return me(r,"argument-error"),vu._fromEmailAndCode(e,r.code,r.tenantId)}}Tl.PROVIDER_ID="password";Tl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Tl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class w0{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Gu extends w0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs extends Gu{constructor(){super("facebook.com")}static credential(e){return Po._fromParams({providerId:Gs.PROVIDER_ID,signInMethod:Gs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gs.credentialFromTaggedObject(e)}static credentialFromError(e){return Gs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gs.credential(e.oauthAccessToken)}catch{return null}}}Gs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Gs.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wr extends Gu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Po._fromParams({providerId:Wr.PROVIDER_ID,signInMethod:Wr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Wr.credentialFromTaggedObject(e)}static credentialFromError(e){return Wr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Wr.credential(n,r)}catch{return null}}}Wr.GOOGLE_SIGN_IN_METHOD="google.com";Wr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ws extends Gu{constructor(){super("github.com")}static credential(e){return Po._fromParams({providerId:Ws.PROVIDER_ID,signInMethod:Ws.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ws.credentialFromTaggedObject(e)}static credentialFromError(e){return Ws.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ws.credential(e.oauthAccessToken)}catch{return null}}}Ws.GITHUB_SIGN_IN_METHOD="github.com";Ws.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hs extends Gu{constructor(){super("twitter.com")}static credential(e,n){return Po._fromParams({providerId:Hs.PROVIDER_ID,signInMethod:Hs.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Hs.credentialFromTaggedObject(e)}static credentialFromError(e){return Hs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Hs.credential(n,r)}catch{return null}}}Hs.TWITTER_SIGN_IN_METHOD="twitter.com";Hs.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function T6(t,e){return Bu(t,"POST","/v1/accounts:signUp",xs(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await ur._fromIdTokenResponse(e,r,s),o=KI(r);return new Co({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=KI(r);return new Co({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function KI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jf extends ms{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,jf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new jf(e,n,r,s)}}function tR(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?jf._fromErrorAndOperation(t,i,e,r):i})}async function S6(t,e,n=!1){const r=await ol(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Co._forOperation(t,"link",r)}/**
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
 */async function A6(t,e,n=!1){const{auth:r}=t;if(jn(r.app))return Promise.reject(ts(r));const s="reauthenticate";try{const i=await ol(t,tR(r,s,e,t),n);me(i.idToken,r,"internal-error");const o=y0(i.idToken);me(o,r,"internal-error");const{sub:a}=o;return me(t.uid===a,r,"user-mismatch"),Co._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Zn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nR(t,e,n=!1){if(jn(t.app))return Promise.reject(ts(t));const r="signIn",s=await tR(t,r,e),i=await Co._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function b6(t,e){return nR(vs(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rR(t){const e=vs(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function P6(t,e,n){const r=vs(t);await kf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",x6)}async function C6(t,e,n){if(jn(t.app))return Promise.reject(ts(t));const r=vs(t),o=await kf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",T6).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&rR(t),c}),a=await Co._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function R6(t,e,n){return jn(t.app)?Promise.reject(ts(t)):b6(pt(t),Tl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&rR(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function k6(t,e){return Lr(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function j6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=pt(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await ol(r,k6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:c})=>c==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function D6(t,e,n,r){return pt(t).onIdTokenChanged(e,n,r)}function N6(t,e,n){return pt(t).beforeAuthStateChanged(e,n)}function $6(t,e,n,r){return pt(t).onAuthStateChanged(e,n,r)}function M6(t){return pt(t).signOut()}const Df="__sak";/**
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
 */class sR{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Df,"1"),this.storage.removeItem(Df),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V6=1e3,O6=10;class iR extends sR{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=YC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);YL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,O6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},V6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}iR.type="LOCAL";const L6=iR;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oR extends sR{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}oR.type="SESSION";const aR=oR;/**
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
 */function F6(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Np{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Np(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),c=await F6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Np.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I0(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class z6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const d=I0("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vr(){return window}function U6(t){Vr().location.href=t}/**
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
 */function lR(){return typeof Vr().WorkerGlobalScope<"u"&&typeof Vr().importScripts=="function"}async function B6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function G6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function W6(){return lR()?self:null}/**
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
 */const cR="firebaseLocalStorageDb",H6=1,Nf="firebaseLocalStorage",uR="fbase_key";class Wu{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function $p(t,e){return t.transaction([Nf],e?"readwrite":"readonly").objectStore(Nf)}function q6(){const t=indexedDB.deleteDatabase(cR);return new Wu(t).toPromise()}function Xy(){const t=indexedDB.open(cR,H6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Nf,{keyPath:uR})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Nf)?e(r):(r.close(),await q6(),e(await Xy()))})})}async function QI(t,e,n){const r=$p(t,!0).put({[uR]:e,value:n});return new Wu(r).toPromise()}async function K6(t,e){const n=$p(t,!1).get(e),r=await new Wu(n).toPromise();return r===void 0?null:r.value}function YI(t,e){const n=$p(t,!0).delete(e);return new Wu(n).toPromise()}const Q6=800,Y6=3;class dR{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Xy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>Y6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return lR()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Np._getInstance(W6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await B6(),!this.activeServiceWorker)return;this.sender=new z6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||G6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Xy();return await QI(e,Df,"1"),await YI(e,Df),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>QI(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>K6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>YI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=$p(s,!1).getAll();return new Wu(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Q6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}dR.type="LOCAL";const J6=dR;new Uu(3e4,6e4);/**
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
 */function hR(t,e){return e?Jr(e):(me(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class E0 extends v0{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ba(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ba(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ba(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function X6(t){return nR(t.auth,new E0(t),t.bypassAuthState)}function Z6(t){const{auth:e,user:n}=t;return me(n,e,"internal-error"),A6(n,new E0(t),t.bypassAuthState)}async function e5(t){const{auth:e,user:n}=t;return me(n,e,"internal-error"),S6(n,new E0(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fR{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return X6;case"linkViaPopup":case"linkViaRedirect":return e5;case"reauthViaPopup":case"reauthViaRedirect":return Z6;default:Zn(this.auth,"internal-error")}}resolve(e){hs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){hs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t5=new Uu(2e3,1e4);async function n5(t,e,n){if(jn(t.app))return Promise.reject(pr(t,"operation-not-supported-in-this-environment"));const r=vs(t);RL(t,e,w0);const s=hR(r,n);return new ro(r,"signInViaPopup",e,s).executeNotNull()}class ro extends fR{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,ro.currentPopupAction&&ro.currentPopupAction.cancel(),ro.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return me(e,this.auth,"internal-error"),e}async onExecution(){hs(this.filter.length===1,"Popup operations only handle one event");const e=I0();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(pr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(pr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ro.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,t5.get())};e()}}ro.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const r5="pendingRedirect",Ph=new Map;class s5 extends fR{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Ph.get(this.auth._key());if(!e){try{const r=await i5(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Ph.set(this.auth._key(),e)}return this.bypassAuthState||Ph.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function i5(t,e){const n=l5(e),r=a5(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function o5(t,e){Ph.set(t._key(),e)}function a5(t){return Jr(t._redirectPersistence)}function l5(t){return bh(r5,t.config.apiKey,t.name)}async function c5(t,e,n=!1){if(jn(t.app))return Promise.reject(ts(t));const r=vs(t),s=hR(r,e),o=await new s5(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u5=10*60*1e3;class d5{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!h5(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!pR(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(pr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=u5&&this.cachedEventUids.clear(),this.cachedEventUids.has(JI(e))}saveEventToCache(e){this.cachedEventUids.add(JI(e)),this.lastProcessedEventTime=Date.now()}}function JI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function pR({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function h5(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return pR(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function f5(t,e={}){return Lr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const p5=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,m5=/^https?/;async function g5(t){if(t.config.emulator)return;const{authorizedDomains:e}=await f5(t);for(const n of e)try{if(y5(n))return}catch{}Zn(t,"unauthorized-domain")}function y5(t){const e=Yy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!m5.test(n))return!1;if(p5.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const x5=new Uu(3e4,6e4);function XI(){const t=Vr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function v5(t){return new Promise((e,n)=>{var s,i,o;function r(){XI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{XI(),n(pr(t,"network-request-failed"))},timeout:x5.get()})}if((i=(s=Vr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Vr().gapi)!=null&&o.load)r();else{const a=i6("iframefcb");return Vr()[a]=()=>{gapi.load?r():n(pr(t,"network-request-failed"))},XC(`${s6()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Ch=null,e})}let Ch=null;function _5(t){return Ch=Ch||v5(t),Ch}/**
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
 */const w5=new Uu(5e3,15e3),I5="__/auth/iframe",E5="emulator/auth/iframe",T5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},S5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function A5(t){const e=t.config;me(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?g0(e,E5):`https://${t.config.authDomain}/${I5}`,r={apiKey:e.apiKey,appName:t.name,v:ml},s=S5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Pu(r).slice(1)}`}async function b5(t){const e=await _5(t),n=Vr().gapi;return me(n,t,"internal-error"),e.open({where:document.body,url:A5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:T5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=pr(t,"network-request-failed"),a=Vr().setTimeout(()=>{i(o)},w5.get());function c(){Vr().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const P5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},C5=500,R5=600,k5="_blank",j5="http://localhost";class ZI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function D5(t,e,n,r=C5,s=R5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...P5,width:r.toString(),height:s.toString(),top:i,left:o},d=jt().toLowerCase();n&&(a=WC(d)?k5:n),BC(d)&&(e=e||j5,c.scrollbars="yes");const h=Object.entries(c).reduce((m,[_,y])=>`${m}${_}=${y},`,"");if(QL(d)&&a!=="_self")return N5(e||"",a),new ZI(null);const f=window.open(e||"",a,h);me(f,t,"popup-blocked");try{f.focus()}catch{}return new ZI(f)}function N5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const $5="__/auth/handler",M5="emulator/auth/handler",V5=encodeURIComponent("fac");async function eE(t,e,n,r,s,i){me(t.config.authDomain,t,"auth-domain-config-required"),me(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:ml,eventId:s};if(e instanceof w0){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",b$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Gu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const c=await t._getAppCheckToken(),d=c?`#${V5}=${encodeURIComponent(c)}`:"";return`${O5(t)}?${Pu(a).slice(1)}${d}`}function O5({config:t}){return t.emulator?g0(t,M5):`https://${t.authDomain}/${$5}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ym="webStorageSupport";class L5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=aR,this._completeRedirectFn=c5,this._overrideRedirectResult=o5}async _openPopup(e,n,r,s){var o;hs((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await eE(e,n,r,Yy(),s);return D5(e,i,I0())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await eE(e,n,r,Yy(),s);return U6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(hs(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await b5(e),r=new d5(e);return n.register("authEvent",s=>(me(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Ym,{type:Ym},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Ym];i!==void 0&&n(!!i),Zn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=g5(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return YC()||GC()||x0()}}const F5=L5;var tE="@firebase/auth",nE="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){me(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function B5(t){Ua(new xo("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;me(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:JC(t)},d=new t6(r,s,i,c);return d6(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ua(new xo("auth-internal",e=>{const n=vs(e.getProvider("auth").getImmediate());return(r=>new z5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),hi(tE,nE,U5(t)),hi(tE,nE,"esm2020")}/**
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
 */const G5=5*60,W5=ab("authIdTokenMaxAge")||G5;let rE=null;const H5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>W5)return;const s=n==null?void 0:n.token;rE!==s&&(rE=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function q5(t=CM()){const e=uv(t,"auth");if(e.isInitialized())return e.getImmediate();const n=u6(t,{popupRedirectResolver:F5,persistence:[J6,L6,aR]}),r=ab("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=H5(i.toString());N6(n,o,()=>o(n.currentUser)),D6(n,a=>o(a))}}const s=f$("auth");return s&&h6(n,`http://${s}`),n}function K5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}n6({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=pr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",K5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});B5("Browser");const Q5={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},mR=mb(Q5),Se=tL(mR,{ignoreUndefinedProperties:!0,localCache:pL({tabManager:xL()})}),Qo=q5(mR),ki=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),Sl=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),T0=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},S0=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=T0(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},gR=(t,e)=>t>e?"W":t<e?"L":"D",A0=t=>t==="W"?3:t==="D"?1:0,Al=t=>{const e=[];return ki(t).forEach(n=>{Sl(n.matches).forEach(r=>{const{team1:s,team2:i}=S0(n,r),o=(a,c)=>{const d=c?r.score1:r.score2,h=c?r.score2:r.score1,f=c?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:c?r.team1Id:r.team2Id,opponentTeamId:c?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:gR(d,h),teammates:f.filter(m=>m!==a),opponents:c?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},b0=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const c=i,d=gR(o,a);c.matchesPlayed++,c.goalsFor+=o,c.goalsAgainst+=a,c.goalDifference=c.goalsFor-c.goalsAgainst,c.points+=A0(d),d==="W"?c.wins++:d==="L"?c.losses++:c.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Nd=t=>Math.round(t*100)/100,Y5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),yR=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,Y5(s)));const r=new Map;return Al(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=A0(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const c=n.get(o.assistPlayerId);c&&c.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Nd(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Nd(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Nd(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Nd(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},P0=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return Al([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=A0(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},J5=t=>{const[e]=P0(t);return e&&e.mvpScore>0?e.playerId:void 0},xR=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},sE={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},iE=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,vR=(t,e)=>Sl(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),X5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=vR(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=iE(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[c,d]=n.filter(([h,f])=>!o.has(iE(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:c,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},Z5=(t,e,n,r=s=>s)=>n==="round-robin"?X5(t,e):eF(t,e,r),oE=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},eF=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=vR(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=oE(r,s.team1Id),h=oE(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},c=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:c,reason:o}},Rh=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),tF=(t,e)=>Math.floor(Rh(t,e)/6e4)+1,Jm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},nF=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),rF=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),sF=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Fs=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,It={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},iF=[{name:"Зелені",hex:It.green},{name:"Сині",hex:It.blue},{name:"Червоні",hex:It.red},{name:"Жовті",hex:It.yellow}],oF={"#4caf50":It.green,"#22c55e":It.green,"#10b981":It.green,"#2196f3":It.blue,"#3b82f6":It.blue,"#06b6d4":It.blue,"#f44336":It.red,"#ef4444":It.red,"#f59e0b":It.yellow,"#ffeb3b":It.yellow},aF=[[/зелен/i,It.green],[/син|блак/i,It.blue],[/червон/i,It.red],[/жовт/i,It.yellow]],lF=(t,e)=>{const n=aF.find(([r])=>r.test(t));return n?n[1]:oF[e==null?void 0:e.toLowerCase()]??e},cn=1e3,aE=10,cF=40,uF=24,_R=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),dF=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},lE=t=>t.reduce((e,n)=>e+n,0)/t.length,wR=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:cn,matches:0,provisional:!0,lastChange:0,peak:cn}),e[a]),s=()=>{const a=Object.values(e);return a.length?lE(a.map(c=>c.rating)):cn};let i=0;const o={};return ki(t).forEach(a=>{const c=new Map,d=i;Sl(a.matches).forEach(h=>{const{team1:f,team2:m}=S0(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(N=>{c.has(N)||c.set(N,r(N).rating)});const _=s(),y=N=>N.length?lE(N.map(D=>r(D).rating)):_,A=y(f),T=y(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,w=dF(h.score1-h.score2)*(I-_R(A,T)),R=(N,D)=>{const E=r(N),x=E.matches<aE?cF:uF;E.rating+=x*D,E.matches++,E.provisional=E.matches<aE};f.forEach(N=>R(N,w)),m.forEach(N=>R(N,-w))}),c.size!==0&&(i=cn-s(),c.forEach((h,f)=>{const m=r(f),_=m.rating+i;m.lastChange=_-(h+d),o[f]=Math.max(o[f]??cn,_),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:_})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??cn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(c=>c.rating=Math.round(c.rating))),{ratings:e,history:n}},cE=()=>({matches:0,wins:0,draws:0,losses:0}),uE=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,cr=t=>t.matches===0?0:t.wins/t.matches,IR=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:cE(),against:cE()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return Al(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},ER=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},C0=(t,e)=>cr(e)-cr(t)||uE(e)-uE(t)||e.matches-t.matches,TR=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>C0(s.together,i.together))},hF=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>C0(s.against,i.against))},SR=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>C0(r.record,s.record))},$f={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів",description:"Зіграно 100 матчів",repeatable:!1}},fF=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],pF=t=>{const e=[],n=ki(t),r=new Map,s=c=>(r.has(c)||r.set(c,{goals:0,assists:0,matches:0}),r.get(c)),i=new Map,o=new Map,a=new Map;return Al(n).forEach(c=>{a.has(c.gameDay.id)||a.set(c.gameDay.id,[]),a.get(c.gameDay.id).push(c)}),n.forEach(c=>{const d={gameDayId:c.id,date:c.date},h=new Map,f=y=>{h.has(y)||h.set(y,{...s(y)})},m=new Map;Sl(c.matches).forEach(y=>{const A=new Map;y.goals.forEach(T=>{f(T.playerId),s(T.playerId).goals++,A.set(T.playerId,(A.get(T.playerId)||0)+1),T.assistPlayerId&&(f(T.assistPlayerId),s(T.assistPlayerId).assists++,m.set(T.assistPlayerId,(m.get(T.assistPlayerId)||0)+1))}),A.forEach((T,I)=>{T>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:y.id}):T===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:y.id})})});const _=a.get(c.id)||[];if(_.forEach(y=>{f(y.playerId),s(y.playerId).matches++;const A=y.result==="W"?(i.get(y.playerId)||0)+1:0;i.set(y.playerId,A),A>0&&A%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:y.playerId,matchId:y.match.id})}),m.forEach((y,A)=>{y>=3&&e.push({...d,achievementId:"playmaker",playerId:A})}),c.matches.length>0){const y=new Set(_.map(T=>T.playerId));new Set([...o.keys(),...y]).forEach(T=>{const I=y.has(T)?(o.get(T)||0)+1:0;o.set(T,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:T})})}c.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:c.mvpPlayerId}),h.forEach((y,A)=>{const T=s(A);fF.forEach(I=>{y[I.kind]<I.at&&T[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:A})})})}),e},mF=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:$f[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},AR=M.createContext(void 0),dE="futsal-league:season",gF=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Mf=()=>typeof navigator<"u"&&navigator.onLine===!1,hE=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},Ze=async(t,e)=>{if(Mf()){e().catch(n=>hE(t,n));return}try{await e()}catch(n){throw hE(t,n),n}},yF=async(t,e)=>{const n=Qe(Se,"gameDays",t);if(Mf()){const r=await dL(n),s={id:r.id,...r.data()};return Gn(n,e(s))}return EL(Se,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},xF=({children:t})=>{const[e,n]=M.useState([]),[r,s]=M.useState([]),[i,o]=M.useState([]),[a,c]=M.useState([]),[d,h]=M.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=M.useState(()=>{try{return localStorage.getItem(dE)??""}catch{return""}}),_=F=>{m(F);try{localStorage.setItem(dE,F)}catch{}},[y,A]=M.useState(!1),[T,I]=M.useState(()=>!Mf());M.useEffect(()=>{const F=()=>I(!Mf());return window.addEventListener("online",F),window.addEventListener("offline",F),()=>{window.removeEventListener("online",F),window.removeEventListener("offline",F)}},[]),M.useEffect(()=>{const F=Oe=>h(xe=>xe[Oe]?xe:{...xe,[Oe]:!0}),Z=Oe=>xe=>{console.error(`Firebase ${Oe} error:`,xe),A(!1),F(Oe)},Ne=kr(Js(Se,"teams"),{includeMetadataChanges:!0},Oe=>{const xe=Oe.empty?gF:Oe.docs.map($e=>({id:$e.id,...$e.data()}));n(xe.map($e=>({...$e,color:lF($e.name,$e.color)}))),A(!Oe.metadata.fromCache),F("teams")},Z("teams")),Ge=kr(Js(Se,"players"),Oe=>{s(Oe.docs.map(xe=>({id:xe.id,...xe.data()}))),F("players")},Z("players")),ze=kr(Js(Se,"gameDays"),Oe=>{o(Oe.docs.map(xe=>({id:xe.id,...xe.data()}))),F("gameDays")},Z("gameDays")),gt=kr(Js(Se,"seasons"),Oe=>{c(Oe.docs.map(xe=>({id:xe.id,...xe.data()})).sort((xe,$e)=>xe.startDate<$e.startDate?1:-1)),F("seasons")},Z("seasons"));return()=>{Ne(),Ge(),ze(),gt()}},[]);const v=!(d.teams&&d.players&&d.gameDays&&d.seasons);M.useEffect(()=>{d.seasons&&f&&!a.some(F=>F.id===f)&&m("")},[d.seasons,a,f]);const w=F=>Ze("додавання команди",()=>ar(Qe(Se,"teams",Fs()),{name:F.name,color:F.color})),R=async(F,Z)=>{const{id:Ne,...Ge}={...e.find(ze=>ze.id===F),...Z};await Ze("оновлення команди",()=>ar(Qe(Se,"teams",F),Ge,{merge:!0}))},N=F=>Ze("видалення команди",()=>ya(Qe(Se,"teams",F))),D=F=>Ze("додавання гравця",()=>ar(Qe(Se,"players",Fs()),{name:F.name})),E=(F,Z)=>Ze("оновлення гравця",()=>{const{id:Ne,...Ge}=Z;return ar(Qe(Se,"players",F),Ge,{merge:!0})}),x=F=>Ze("видалення гравця",()=>ya(Qe(Se,"players",F))),S=async F=>{const Z=Fs();return await Ze("створення ігрового дня",()=>ar(Qe(Se,"gameDays",Z),F)),{...F,id:Z}},P=(F,Z)=>{const{id:Ne,...Ge}=Z;return!Ge.playerTeamAssignments&&!Ge.matches?Ze("оновлення ігрового дня",()=>Gn(Qe(Se,"gameDays",F),Ge)):Ze("оновлення ігрового дня",()=>yF(F,ze=>{const{id:gt,...Oe}=Z;return Oe.playerTeamAssignments&&(Oe.playerTeamAssignments=Oe.playerTeamAssignments.map(xe=>{const $e=ze.playerTeamAssignments.find(Fr=>Fr.playerId===xe.playerId);return $e&&$e.teamId===xe.teamId?$e:xe})),Oe}))},k=F=>Ze("видалення ігрового дня",()=>ya(Qe(Se,"gameDays",F))),$=F=>i.find(Z=>Z.id===F),C=F=>Ze("зміна активного дня",()=>{const Z=OI(Se);return i.forEach(Ne=>Z.update(Qe(Se,"gameDays",Ne.id),{isActive:Ne.id===F})),Z.commit()}),G=()=>i.find(F=>F.isActive),se=(F,Z)=>Ze("додавання матчу",()=>Gn(Qe(Se,"gameDays",F),{matches:jd({...Z,id:Fs(),gameDayId:F})})),ae=(F,Z,Ne,Ge)=>{const ze=Qe(Se,"gameDays",F),gt=OI(Se);return gt.update(ze,{[Z]:Km(Ne)}),gt.update(ze,{[Z]:jd(Ge)}),gt.commit()},Ve=(F,Z,Ne)=>{var ze;const Ge=(ze=i.find(gt=>gt.id===F))==null?void 0:ze.matches.find(gt=>gt.id===Z);return Ge?Ze("оновлення матчу",()=>ae(F,"matches",Ge,{...Ge,...Ne})):Promise.resolve()},H=(F,Z)=>{var Ge;const Ne=(Ge=i.find(ze=>ze.id===F))==null?void 0:Ge.matches.find(ze=>ze.id===Z);return Ne?Ze("видалення матчу",()=>Gn(Qe(Se,"gameDays",F),{matches:Km(Ne)})):Promise.resolve()},X=F=>Qe(Se,"gameDays",F),le={start:(F,Z)=>Ze("початок матчу",()=>Gn(X(F),{liveMatch:Z})),addGoal:(F,Z,Ne)=>Ze("гол",()=>Gn(X(F),{"liveMatch.goals":jd(Z),[`liveMatch.score${Ne}`]:VI(1)})),removeGoal:(F,Z,Ne)=>Ze("скасування голу",()=>Gn(X(F),{"liveMatch.goals":Km(Z),[`liveMatch.score${Ne}`]:VI(-1)})),pause:(F,Z)=>Ze("пауза",()=>Gn(X(F),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":Z})),resume:(F,Z)=>Ze("продовження",()=>Gn(X(F),{"liveMatch.runningSince":Z})),finish:(F,Z)=>Ze("завершення матчу",()=>Gn(X(F),{matches:jd(rF(Z,Fs(),F)),liveMatch:null})),cancel:F=>Ze("скасування матчу",()=>Gn(X(F),{liveMatch:null}))},_e=(F,Z,Ne,Ge)=>{var Oe;const ze=(Oe=i.find(xe=>xe.id===F))==null?void 0:Oe.playerTeamAssignments.find(xe=>xe.playerId===Z);if(!ze)return Promise.resolve();const gt={...ze,teamId:Ge,transfers:[...ze.transfers||[],{fromTeamId:Ne,toTeamId:Ge,timestamp:Date.now()}]};return Ze("трансфер",()=>ae(F,"playerTeamAssignments",ze,gt))},ue=F=>Ze("створення сезону",()=>ar(Qe(Se,"seasons",Fs()),F)),Ke=(F,Z)=>Ze("оновлення сезону",()=>ar(Qe(Se,"seasons",F),Z)),Pe=F=>Ze("видалення сезону",()=>ya(Qe(Se,"seasons",F))),He=M.useMemo(()=>yR(r,i),[r,i]),V=M.useMemo(()=>IR(i),[i]),fe=M.useMemo(()=>wR(i),[i]),we=M.useMemo(()=>pF(i),[i]),de={isLoading:v,isFirebaseConnected:y&&T,teams:e,addTeam:w,updateTeam:R,deleteTeam:N,players:r,addPlayer:D,updatePlayer:E,deletePlayer:x,gameDays:i,addGameDay:S,updateGameDay:P,deleteGameDay:k,getGameDay:$,setActiveGameDay:C,getActiveGameDay:G,addMatch:se,updateMatch:Ve,deleteMatch:H,transferPlayer:_e,live:le,seasons:a,addSeason:ue,updateSeason:Ke,deleteSeason:Pe,selectedSeasonId:f,setSelectedSeasonId:_,getTeamDayStats:F=>{const Z=$(F);return Z?b0(Z,e):[]},getPlayerStats:()=>He,achievementEvents:we,elo:fe,chemistry:V};return l.jsx(AR.Provider,{value:de,children:t})},zt=()=>{const t=M.useContext(AR);if(!t)throw new Error("useApp must be used within AppProvider");return t},bR=M.createContext(void 0),vF=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},fE=async(t,e)=>{var i;const n=Qe(Se,"users",t.uid);if((await uL(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await ar(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},_F=({children:t})=>{const[e,n]=M.useState(null),[r,s]=M.useState(null),[i,o]=M.useState(!1),[a,c]=M.useState(null),[d,h]=M.useState(null),[f,m]=M.useState(!0);M.useEffect(()=>{let N,D;const E=$6(Qo,async x=>{if(N==null||N(),D==null||D(),m(!0),!x){n(null),s(null),o(!1),m(!1);return}n({uid:x.uid,email:x.email});try{await fE(x)}catch($){console.error("Error creating user profile:",$)}let S=!1,P=!1;const k=()=>S&&P&&m(!1);N=kr(Qe(Se,"admins",x.uid),$=>{o($.exists()),S=!0,k()},$=>{console.error("Error checking admin status:",$),o(!1),S=!0,k()}),D=kr(Qe(Se,"users",x.uid),$=>{s($.exists()?{uid:$.id,...$.data()}:null),P=!0,k()},$=>{console.error("Error loading profile:",$),P=!0,k()})});return()=>{E(),N==null||N(),D==null||D()}},[]);const _=async N=>{c(null),h(null);try{return await N(),!0}catch(D){const E=vF(D);return E&&c(E),!1}},R={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(N,D)=>_(()=>R6(Qo,N,D)),signUp:(N,D,E)=>_(async()=>{const x=await C6(Qo,N,D);await j6(x.user,{displayName:E}),await fE(x.user,E)}),signInWithGoogle:()=>_(()=>n5(Qo,new Wr)),resetPassword:async N=>{const D=await _(()=>P6(Qo,N));return D&&h("Лист для відновлення пароля надіслано на пошту"),D},updateDisplayName:async N=>{e&&await ar(Qe(Se,"users",e.uid),{displayName:N.trim().slice(0,60)},{merge:!0})},signOut:async()=>{c(null);try{await M6(Qo)}catch(N){console.error("Sign out error:",N)}},error:a,info:d,clearError:()=>{c(null),h(null)}};return l.jsx(bR.Provider,{value:R,children:t})},xr=()=>{const t=M.useContext(bR);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},wF=Un`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Un`
  from { opacity: 0; }
  to { opacity: 1; }
`;Un`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Un`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const R0=64,IF=i$`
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
`,Yo="#fffce1",EF={colors:{primary:Yo,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:Yo,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:Yo,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:Yo},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${Yo}, ${Yo})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},TF="modulepreload",SF=function(t){return"/futsal-league/"+t},pE={},AF=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=SF(c),c in pE)return;pE[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":TF,d||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function bF(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,c,d;const h=async(m=!0)=>{await c,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await AF(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const _=()=>{m=!0,a==null||a.addEventListener("controlling",y=>{y.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",y=>{typeof y.isUpdate>"u"?typeof y.isExternal<"u"&&y.isExternal?_():!m&&(r==null||r()):y.isUpdate||r==null||r()}),a.addEventListener("waiting",_)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return c=f(),h}function PF(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,c]=M.useState(!1),[d,h]=M.useState(!1),[f]=M.useState(()=>bF({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){c(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,c],offlineReady:[d,h],updateServiceWorker:f}}const CF=30*60*1e3,RF=Un`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,kF=j.div`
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
  animation: ${RF} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${R0+12}px + env(safe-area-inset-bottom, 0px));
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
`,jF=j.button`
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
`,DF=j.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,NF=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=PF({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),CF),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?l.jsxs(kF,{role:"status","aria-live":"polite",children:[l.jsxs("div",{className:"text",children:["Доступна нова версія",l.jsx("small",{children:"Оновлення займе секунду"})]}),l.jsx(DF,{onClick:()=>e(!1),children:"Пізніше"}),l.jsx(jF,{onClick:()=>n(!0),children:"Оновити"})]}):null},$F=()=>{const[t,e]=M.useState(null);return M.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},Tn=({size:t=22,strokeWidth:e=1.5,children:n})=>l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),MF=t=>l.jsxs(Tn,{...t,children:[l.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),l.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),VF=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),l.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),OF=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),LF=t=>l.jsxs(Tn,{...t,children:[l.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),l.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),FF=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"5",cy:"12",r:"1"}),l.jsx("circle",{cx:"12",cy:"12",r:"1"}),l.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),zF=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),UF=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"9",cy:"12",r:"5"}),l.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),BF=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),mE=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"12",cy:"8",r:"4"}),l.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),GF=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),WF=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),gE=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Xm=t=>l.jsx(Tn,{...t,children:l.jsx("path",{d:"M9 5l7 7-7 7"})}),HF=t=>l.jsxs(Tn,{...t,children:[l.jsx("circle",{cx:"12",cy:"10",r:"6"}),l.jsx("path",{d:"M7 20h10M9 16.5l-1 3.5M15 16.5l1 3.5M10 8a2.5 2.5 0 0 1 2-2"})]}),_s="(max-width: 767px)",PR="(min-width: 768px)",qF=j.header`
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
`,KF=j.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${_s} {
    padding: 12px 20px;
    gap: 12px;
  }
`,QF=j(sn)`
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

  @media ${_s} {
    font-size: 17px;
  }
`,YF=j.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${_s} {
    display: none;
  }
`,JF=j(sn)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,XF=j.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${_s} {
    margin-left: auto;
  }
`,ZF=j.span`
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
`,e3=j.button`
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

  @media ${_s} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,t3=j.span`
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
`,n3=j(sn)`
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

  @media ${_s} {
    span:last-child {
      display: none;
    }
  }
`,r3=j.button`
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

  @media ${_s} {
    display: none;
  }
`,s3=j.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${_s} {
    display: none;
  }
`,i3=j.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${R0}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${PR} {
    display: none;
  }
`,CR=gn`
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
`,$d=j(sn)`
  ${CR}
`,o3=j.button`
  ${CR}
`,yE=j.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${PR} {
    align-items: center;
    padding: 20px;
  }
`,xE=j.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${_s} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,vE=j.div`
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
`,_E=j.button`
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
`,nc=j(sn)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Zm=j.button`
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
`,a3=j.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,wE=j.button`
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
`,l3=j.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,eg=j.label`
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
`,IE=j.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,c3=j.button`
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
`,EE=j.button`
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
`,u3=j.button`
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
`,d3=j.div`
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
`,h3=()=>l.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[l.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),l.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),l.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),l.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),f3=()=>{const[t,e]=M.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return M.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},p3=()=>{var He;const t=Do(),e=f3(),n=$F(),[r,s]=M.useState(!1),[i,o]=M.useState(!1),[a,c]=M.useState("login"),[d,h]=M.useState(""),[f,m]=M.useState(""),[_,y]=M.useState(""),[A,T]=M.useState(!1),{user:I,profile:v,isAuthenticated:w,isAdmin:R,signIn:N,signUp:D,signInWithGoogle:E,resetPassword:x,signOut:S,error:P,info:k,clearError:$}=xr();M.useEffect(()=>s(!1),[t.pathname]);const C=V=>V==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(V),G=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},{path:"/predictions",label:"Прогнози"},...R?[{path:"/admin",label:"Адмін"}]:[]],se=["/teams","/duos","/predictions","/admin"].some(V=>t.pathname.startsWith(V)),ae=V=>{c(V),m(""),$()},Ve=()=>{s(!1),o(!0),c("login"),h(""),m(""),y(""),$()},H=()=>{o(!1),m(""),$()},X=async V=>{V.preventDefault(),T(!0);let fe=!1;a==="login"?fe=await N(d,f):a==="register"?fe=await D(d,f,_.trim()):await x(d),T(!1),fe&&H()},le=async()=>{T(!0);const V=await E();T(!1),V&&H()},_e=async()=>{s(!1),await S()},ue=(v==null?void 0:v.displayName)||((He=I==null?void 0:I.email)==null?void 0:He.split("@")[0])||"Гравець",Ke=v!=null&&v.playerId?`/players/${v.playerId}`:void 0,Pe=!!d&&!A&&(a==="reset"||f.length>=6)&&(a!=="register"||_.trim().length>0);return l.jsxs(l.Fragment,{children:[l.jsx(qF,{children:l.jsxs(KF,{children:[l.jsxs(QF,{to:"/","aria-label":"Futsal League — на головну",children:[l.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),l.jsx(YF,{"aria-label":"Основна навігація",children:G.map(V=>l.jsx(JF,{to:V.path,$active:C(V.path),"aria-current":C(V.path)?"page":void 0,children:V.label},V.path))}),l.jsxs(XF,{children:[!e&&l.jsx(ZF,{role:"status",children:"Офлайн"}),w&&I?l.jsxs(l.Fragment,{children:[!R&&!(v!=null&&v.playerId)&&l.jsx(s3,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),l.jsxs(n3,{to:Ke??"#",onClick:V=>!Ke&&V.preventDefault(),title:I.email??"",children:[l.jsx(t3,{children:ue[0]}),l.jsx("span",{children:ue})]}),l.jsx(r3,{onClick:_e,children:"Вийти"})]}):l.jsx(e3,{onClick:Ve,children:"Увійти"})]})]})}),l.jsxs(i3,{"aria-label":"Основна навігація",children:[l.jsxs($d,{to:"/",$active:C("/"),"aria-current":C("/")?"page":void 0,children:[l.jsx(MF,{}),"Ігрові дні"]}),l.jsxs($d,{to:"/players",$active:C("/players"),"aria-current":C("/players")?"page":void 0,children:[l.jsx(VF,{}),"Гравці"]}),l.jsxs($d,{to:"/stats",$active:C("/stats"),"aria-current":C("/stats")?"page":void 0,children:[l.jsx(OF,{}),"Статистика"]}),l.jsxs($d,{to:"/records",$active:C("/records"),"aria-current":C("/records")?"page":void 0,children:[l.jsx(LF,{}),"Рекорди"]}),l.jsxs(o3,{$active:se||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[l.jsx(FF,{}),"Ще"]})]}),r&&l.jsx(yE,{onClick:()=>s(!1),children:l.jsxs(xE,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Ще",children:[l.jsxs(vE,{children:[l.jsx("h2",{children:"Ще"}),l.jsx(_E,{onClick:()=>s(!1),"aria-label":"Закрити",children:l.jsx(gE,{})})]}),l.jsxs(nc,{to:"/teams",children:[l.jsx(zF,{})," Команди"]}),l.jsxs(nc,{to:"/duos",children:[l.jsx(UF,{})," Дуети"]}),l.jsxs(nc,{to:"/predictions",children:[l.jsx(HF,{})," Прогнози"]}),R&&l.jsxs(nc,{to:"/admin",children:[l.jsx(BF,{})," Адміністрування"]}),Ke&&l.jsxs(nc,{to:Ke,children:[l.jsx(mE,{})," Мій профіль"]}),n&&l.jsxs(Zm,{onClick:()=>{s(!1),n()},children:[l.jsx(GF,{})," Встановити застосунок"]}),w?l.jsxs(Zm,{onClick:_e,children:[l.jsx(WF,{})," Вийти (",ue,")"]}):l.jsxs(Zm,{onClick:Ve,children:[l.jsx(mE,{})," Увійти або зареєструватися"]})]})}),i&&l.jsx(yE,{$center:!0,onClick:H,children:l.jsxs(xE,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[l.jsxs(vE,{children:[l.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),l.jsx(_E,{type:"button",onClick:H,"aria-label":"Закрити",children:l.jsx(gE,{})})]}),a!=="reset"&&l.jsxs(a3,{children:[l.jsx(wE,{type:"button",$active:a==="login",onClick:()=>ae("login"),children:"Вхід"}),l.jsx(wE,{type:"button",$active:a==="register",onClick:()=>ae("register"),children:"Реєстрація"})]}),l.jsxs(l3,{onSubmit:X,children:[P&&l.jsx(IE,{$kind:"error",children:P}),k&&l.jsx(IE,{$kind:"info",children:k}),a==="register"&&l.jsxs(eg,{children:["Імʼя",l.jsx("input",{type:"text",value:_,onChange:V=>y(V.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),l.jsxs(eg,{children:["Email",l.jsx("input",{type:"email",value:d,onChange:V=>h(V.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&l.jsxs(eg,{children:["Пароль",l.jsx("input",{type:"password",value:f,onChange:V=>m(V.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&l.jsx(u3,{type:"button",onClick:()=>ae("reset"),children:"Забули пароль?"}),l.jsx(c3,{type:"submit",disabled:!Pe,children:A?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?l.jsx(EE,{type:"button",onClick:()=>ae("login"),children:"Назад до входу"}):l.jsxs(l.Fragment,{children:[l.jsx(d3,{children:"або"}),l.jsxs(EE,{type:"button",onClick:le,disabled:A,children:[l.jsx(h3,{}),"Продовжити з Google"]})]})]})]})})]})},nn=j.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${wF} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 16px ${({theme:t})=>t.spacing.xl};
  }
`,ye=j.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`,m3={primary:gn`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:gn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:gn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:gn`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},oe=j.button`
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

  ${({$variant:t="primary"})=>m3[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,RR=gn`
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
`,ns=j.input`
  ${RR}
`,ln=j.select`
  ${RR}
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
`,Tt=j.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Rt=j.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,ws=j.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Me=j.h2`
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
`,kR=j.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,ji=j.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -16px;
    padding: 0 16px;
  }
`,bl=j.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,pe=j.th`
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
`,he=j.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,Di=j.tr`
  &:last-child td {
    border-bottom: none;
  }
`;j.div`
  display: flex;
  gap: ${({$gap:t,theme:e})=>t||e.spacing.md};
  justify-content: ${({$justify:t})=>t||"flex-start"};
  align-items: ${({$align:t})=>t||"stretch"};
  flex-wrap: ${({$wrap:t})=>t||"nowrap"};
  flex-direction: ${({$direction:t})=>t||"row"};
`;const _u=j.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,jR=j.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?gn`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?gn`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:gn`
            background: ${n.colors.secondary};
            color: ${n.colors.text.primary};
          `}
`;j.span`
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
`;const Ht=j.div`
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
`,vn=j.div`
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
`,Ni=j.div`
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
`;j.div`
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
`;j.button`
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
`;j.hr`
  border: none;
  height: 1px;
  background: ${({theme:t})=>t.colors.border};
  margin: ${({theme:t})=>t.spacing.lg} 0;
`;const k0=3,j0=2,Hr=3,D0=t=>t.matches.length<Hr&&!t.finishedAt,N0=(t,e=new Date().toISOString().slice(0,10))=>t.date>=e&&D0(t)&&t.playerTeamAssignments.length>0,DR=(t,e=new Date().toISOString().slice(0,10))=>t.matches.length>0&&(!!t.finishedAt||t.date<e),g3=(t,e)=>{const n=b0(t,e).filter(s=>s.matchesPlayed>0);if(n.length===0)return[];const[r]=n;return n.filter(s=>s.points===r.points&&s.goalDifference===r.goalDifference&&s.goalsFor===r.goalsFor).map(s=>s.teamId)},y3=t=>{const e=new Map;t.matches.forEach(r=>r.goals.forEach(s=>s.playerId&&e.set(s.playerId,(e.get(s.playerId)??0)+1)));const n=Math.max(0,...e.values());return n>0?[...e.entries()].filter(([,r])=>r===n).map(([r])=>r):[]},NR=(t,e,n)=>{const r=g3(e,n).includes(t.winnerTeamId),s=y3(e),i=t.topScorerId&&s.length>0?s.includes(t.topScorerId):null;return{winnerHit:r,scorerHit:i,points:(r?k0:0)+(i?j0:0)}},$R=(t,e,n)=>{const r=new Map;return[...t].filter(s=>{var i;return DR(s)&&((i=e[s.id])==null?void 0:i.length)}).sort((s,i)=>s.date<i.date?-1:1).forEach(s=>{e[s.id].forEach(i=>{const o=r.get(i.playerId)??{playerId:i.playerId,predictions:0,winnerHits:0,scorerHits:0,points:0,streak:0,bestStreak:0},a=NR(i,s,n);o.predictions++,o.points+=a.points,a.scorerHit&&o.scorerHits++,a.winnerHit?(o.winnerHits++,o.streak++,o.bestStreak=Math.max(o.bestStreak,o.streak)):o.streak=0,r.set(i.playerId,o)})}),[...r.values()].sort((s,i)=>i.points-s.points||i.winnerHits-s.winnerHits||s.predictions-i.predictions)},Ro="#fffce1",yr="#8a8a7c",Hu="#42433d",TE=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},x3=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),Pa=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),$0=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},M0=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},Zy=t=>M0(t,"матч","матчі","матчів"),v3=t=>M0(t,"гравець","гравці","гравців"),_3=t=>M0(t,"ігровий день","ігрові дні","ігрових днів"),MR=j.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,SE=({team:t,muted:e,reverse:n,size:r=17})=>l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?yr:(t==null?void 0:t.color)??Ro,minWidth:0},children:[n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),l.jsx(MR,{$color:(t==null?void 0:t.color)??yr,$size:r<20?10:12}),!n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),VR=({a:t,b:e,size:n})=>l.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[l.jsx("span",{style:{color:t<e?yr:Ro},children:t}),l.jsx("span",{style:{color:Hu,padding:"0 6px"},children:":"}),l.jsx("span",{style:{color:e<t?yr:Ro},children:e})]}),w3=j(sn)`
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
    ${({$c1:t})=>TE(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>TE(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,AE=j.span`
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
`,bE=j.span`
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
`,I3=j.span`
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
    color: ${yr};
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
`,E3=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var c,d;const o=(e==null?void 0:e.color)??yr,a=(n==null?void 0:n.color)??yr;return l.jsxs(w3,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[l.jsxs(AE,{children:[l.jsx(bE,{$color:o,"aria-hidden":"true",children:((c=e==null?void 0:e.name)==null?void 0:c[0])??"?"}),l.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),l.jsxs(I3,{children:[l.jsx("span",{className:"tag",children:s}),l.jsx("span",{className:"score",children:l.jsx(VR,{a:t.score1,b:t.score2,size:0})}),l.jsx("span",{className:"when",children:i??x3(t.timestamp)})]}),l.jsxs(AE,{children:[l.jsx(bE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),l.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},T3=j.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${Hu};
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
    color: ${yr};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,S3=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>l.jsxs(T3,{$clickable:!!s,onClick:s,children:[l.jsxs("div",{className:"line",children:[l.jsx(SE,{team:e,muted:t.score1<t.score2,reverse:!0}),l.jsx("span",{className:"score",children:l.jsx(b3,{a:t.score1,b:t.score2})}),l.jsx(SE,{team:n,muted:t.score2<t.score1})]}),r&&l.jsx("span",{className:"when",children:r}),i]}),A3=j.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,b3=({a:t,b:e})=>l.jsx(A3,{children:l.jsx(VR,{a:t,b:e,size:0})}),P3=j.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${Hu};
`,C3=j(sn)`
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
    color: ${yr};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${yr};
    padding: 6px 12px;
    border: 1px dashed ${Hu};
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
`,R3=j.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${Hu};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${yr};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,Vf=({value:t,label:e})=>l.jsxs(R3,{children:[l.jsx("b",{children:t}),l.jsx("span",{children:e})]}),k3=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(b0(t,e).map((a,c)=>[a.teamId,a.matchesPlayed>0?c:100+c])),s=e.filter(a=>n.includes(a.id)).sort((a,c)=>(r.get(a.id)??999)-(r.get(c.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return l.jsxs(C3,{to:`/game-day/${t.id}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("div",{className:"title",children:Pa(t.date)}),l.jsx("div",{className:"sub",children:$0(t.date)})]}),o?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},children:"🔴 Наживо"}):N0(t)?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},title:"Прогноз можна зробити до кінця 3-го матчу",children:"Прогноз відкрито"}):i?l.jsx("span",{className:"tag",children:"Тест"}):l.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,c)=>l.jsx(MR,{$color:a.color,title:`${c+1}. ${a.name}`},a.id))})]}),l.jsxs("div",{className:"counters",children:[l.jsx(Vf,{value:t.matches.length,label:Zy(t.matches.length)}),l.jsx(Vf,{value:t.playerTeamAssignments.length,label:v3(t.playerTeamAssignments.length)})]})]})},j3=j.table`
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
`,D3=j.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,OR=({stats:t})=>l.jsxs(j3,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"rank",children:"#"}),l.jsx("th",{className:"team",children:"Команда"}),l.jsx("th",{title:"Ігри",children:"І"}),l.jsx("th",{title:"Перемоги",children:"В"}),l.jsx("th",{title:"Нічиї",children:"Н"}),l.jsx("th",{title:"Поразки",children:"П"}),l.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),l.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),l.jsx("th",{title:"Очки",children:"О"})]})}),l.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return l.jsxs("tr",{className:r?"leader":void 0,children:[l.jsx("td",{className:"rank",children:r?"👑":n+1}),l.jsxs("td",{className:"team",children:[l.jsx(D3,{$color:e.teamColor}),e.teamName]}),l.jsx("td",{children:e.matchesPlayed}),l.jsx("td",{className:"win",children:e.wins}),l.jsx("td",{children:e.draws}),l.jsx("td",{className:"loss",children:e.losses}),l.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),l.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),l.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),PE=12,N3=j.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,$3=j.span`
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
`,M3=j.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,V3=j.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,O3=j(sn)`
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
`,L3=j(sn)`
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
`,F3=j.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,z3=j.div`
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
`,U3=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,B3=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=zt(),{isAdmin:r}=xr(),s=Ai(),[i,o]=M.useState(PE),a=y=>e.find(A=>A.id===y),c=M.useMemo(()=>ki(t).reverse(),[t]),d=t.reduce((y,A)=>y+A.matches.length,0),h=c.find(y=>y.liveMatch),f=[...c].reverse().find(y=>N0(y)),m=c.find(y=>y.matches.length>0),_=m?n(m.id).filter(y=>y.matchesPlayed>0):[];return l.jsxs(nn,{children:[l.jsxs(N3,{children:[l.jsx($3,{"aria-hidden":"true",children:"FUTSAL"}),l.jsx(M3,{as:"h1",children:"Ігрові дні"}),f&&l.jsxs(O3,{to:`/game-day/${f.id}`,children:[l.jsxs("span",{children:[l.jsxs("strong",{children:["Прогноз на ",Pa(f.date)]}),l.jsxs("small",{children:["Хто виграє день і хто заб'є найбільше · відкрито до кінця 3-го матчу (зіграно ",f.matches.length," з 3)"]})]}),l.jsx(Xm,{})]}),m&&_.length>0&&l.jsxs(L3,{to:`/game-day/${m.id}`,"aria-label":`Відкрити ігровий день ${Pa(m.date)}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("span",{className:"kicker",children:"Останній ігровий день"}),l.jsx("span",{className:"title",children:Pa(m.date)}),l.jsxs("span",{className:"sub",children:[$0(m.date)," · ",m.matches.length," ",Zy(m.matches.length)]})]}),l.jsx("span",{className:"chevron","aria-hidden":"true",children:l.jsx(Xm,{})})]}),l.jsx(OR,{stats:_}),l.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",l.jsx(Xm,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&l.jsx(E3,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),l.jsxs(F3,{children:[l.jsxs(z3,{children:[l.jsx(kR,{children:"Усі ігрові дні"}),r&&c.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),c.length>0&&l.jsxs(V3,{children:[l.jsx(Vf,{value:c.length,label:_3(c.length)}),l.jsx(Vf,{value:d,label:Zy(d)})]}),c.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Перший ігровий день"}),l.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&l.jsx(oe,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):l.jsxs(l.Fragment,{children:[l.jsx(U3,{children:c.slice(0,i).map(y=>l.jsx(k3,{day:y,teams:e},y.id))}),i<c.length&&l.jsxs(oe,{$variant:"secondary",onClick:()=>o(i+PE),style:{alignSelf:"center"},children:["Показати ще (",c.length-i,")"]})]})]})]})},G3=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},W3=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:c=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(S=>[S,n(S)])),m=(S,P)=>{var $;if(!r||o===0)return 0;const k=($=ER(r,S,P))==null?void 0:$.together;return k&&k.matches>=a?cr(k)-c:0},_=S=>{const P=S.map(C=>C.length?C.reduce((G,se)=>G+f.get(se),0)/C.length:0),k=Math.max(...P)-Math.min(...P);if(!r||o===0)return k;const $=S.map(C=>{let G=0;for(let se=0;se<C.length;se++)for(let ae=se+1;ae<C.length;ae++)G+=m(C[se],C[ae]);return G});return k+o*(Math.max(...$)-Math.min(...$))},y=G3(i),A=S=>{const P=e.map(()=>[]);return S.forEach((k,$)=>{const C=Math.floor($/h),G=$%h;P[C%2===0?G:h-1-G].push(k)}),P},T=S=>{let P=_(S),k=!0;for(;k;){k=!1;for(let $=0;$<h;$++)for(let C=$+1;C<h;C++)for(let G=0;G<S[$].length;G++)for(let se=0;se<S[C].length;se++){[S[$][G],S[C][se]]=[S[C][se],S[$][G]];const ae=_(S);ae<P-1e-9?(P=ae,k=!0):[S[$][G],S[C][se]]=[S[C][se],S[$][G]]}}return P},I=[...t].sort((S,P)=>f.get(P)-f.get(S)),v=[];for(let S=0;S<d;S++){const P=S===0?I:[...t].sort(($,C)=>f.get(C)+(y()-.5)*120-(f.get($)+(y()-.5)*120)),k=A(P);v.push({teams:k,cost:T(k)})}const w=Math.min(...v.map(S=>S.cost)),R=v.filter(S=>S.cost<=w+8),N=R[Math.floor(y()*R.length)],D={},E={};N.teams.forEach((S,P)=>{E[e[P]]=S.length?Math.round(S.reduce((k,$)=>k+f.get($),0)/S.length):0,S.forEach(k=>D[k]=e[P])});const x=Object.values(E);return{assignment:D,strength:E,spread:Math.max(...x)-Math.min(...x)}},LR=3,FR=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=S0(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<LR).map(([s,i])=>({teamId:s,players:i}))}},zR=t=>t.incompleteMatches===0&&t.thinTeams.length===0,H3=t=>ki(t).map(e=>({day:e,report:FR(e)})).filter(({report:e})=>e.matches>0&&!zR(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),q3=(t,e)=>ki(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),K3=Un`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,Q3=j.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${K3} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,Y3=j.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,J3=j.div`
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
`,X3=j.span`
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
`,CE=j.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,tg=j.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,Z3=j.div`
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
`,ez=j.div`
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
`,tz=j.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,nz=j.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,RE=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,kE=j.button`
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
`,rz=j.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,sz=j(ye)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,jE=()=>{const{id:t}=sp(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:c,getPlayerStats:d}=zt(),{isAdmin:h,isLoading:f}=xr(),m=Ai(),_=!!t,y=t?o(t):void 0;M.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[A,T]=M.useState(""),[I,v]=M.useState(new Date().toISOString().split("T")[0]),[w,R]=M.useState([]);M.useEffect(()=>{_&&y&&(T(y.name),v(y.date),R(y.playerTeamAssignments.map(K=>({playerId:K.playerId,teamId:K.teamId}))))},[_,y]);const N=K=>{var de;return((de=a.ratings[K])==null?void 0:de.rating)??cn},D=!y||y.matches.length===0,[E,x]=M.useState(new Set),[S,P]=M.useState([]),[k,$]=M.useState(1);M.useEffect(()=>{y&&x(new Set(y.playerTeamAssignments.map(K=>K.playerId)))},[y]),M.useEffect(()=>{S.length===0&&n.length>0&&P(n.map(K=>K.id))},[n,S.length]);const C=(K,de)=>{const F=new Set(K);return F.has(de)?F.delete(de):F.add(de),F},G=K=>{if(E.size<S.length){alert("Гравців менше, ніж команд");return}const{assignment:de}=W3(Array.from(E),S,N,c,{seed:K,baselineWinRate:xR(d())});$(K),R(Object.entries(de).map(([F,Z])=>({playerId:F,teamId:Z})))},se=[...e].sort((K,de)=>N(de.id)-N(K.id)),ae=new Set(w.map(K=>K.playerId)),Ve=()=>{if(n.length===0)return;const K=e.find(de=>!ae.has(de.id));if(!K){alert("Всі гравці вже додані");return}R([...w,{playerId:K.id,teamId:n[0].id}])},H=K=>{R(w.filter((de,F)=>F!==K))},X=(K,de)=>{if(w.some((Ne,Ge)=>Ge!==K&&Ne.playerId===de)){alert("Цей гравець вже доданий до іншої команди");return}const Z=[...w];Z[K].playerId=de,R(Z)},le=(K,de)=>{const F=[...w];F[K].teamId=de,R(F)},_e=async K=>{if(K.preventDefault(),!A.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(_&&t)await i(t,{name:A.trim(),date:I,playerTeamAssignments:w.map(de=>({playerId:de.playerId,teamId:de.teamId}))}),m(`/game-day/${t}`);else{const de=await s({name:A.trim(),date:I,playerTeamAssignments:w.map(F=>({playerId:F.playerId,teamId:F.teamId})),matches:[],isActive:!1});m(`/game-day/${de.id}`)}},ue=q3(r,t),Ke=()=>{if(!ue||w.length>0&&!window.confirm(`Замінити поточний склад складом з «${ue.name}»?`))return;const K=new Set(e.map(F=>F.id)),de=ue.playerTeamAssignments.filter(F=>K.has(F.playerId)).map(F=>{var Z;return{playerId:F.playerId,teamId:(Z=F.transfers)!=null&&Z.length?F.transfers[0].fromTeamId:F.teamId}});R(de),x(new Set(de.map(F=>F.playerId)))},Pe=n.map(K=>({team:K,size:w.filter(de=>de.teamId===K.id).length})),He=Pe.filter(K=>K.size>0),V=w.length===0?[]:[...Pe.filter(K=>K.size===0&&He.length>=2).map(K=>`«${K.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...Pe.filter(K=>K.size>0&&K.size<LR).map(K=>`У «${K.team.name}» лише ${K.size} ${K.size===1?"гравець":"гравці"}`)],fe=n.map(K=>({team:K,players:w.map((de,F)=>({...de,index:F})).filter(de=>de.teamId===K.id)})),we=e.length-ae.size,mt=e.length>0?w.length/e.length*100:0;return l.jsxs(nn,{children:[l.jsx(Ni,{children:l.jsx(ws,{style:{margin:0},children:_?"Склад і назва":"Новий ігровий день"})}),l.jsx(sz,{children:l.jsxs("form",{onSubmit:_e,children:[l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Назва"}),l.jsx(ns,{type:"text",value:A,onChange:K=>T(K.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Дата"}),l.jsx(ns,{type:"date",value:I,onChange:K=>v(K.target.value)})]}),l.jsx(Rt,{children:l.jsxs(_u,{children:[l.jsxs("div",{style:{flex:1},children:[l.jsx(Tt,{style:{margin:0},children:"👥 Гравці та команди"}),l.jsxs(tg,{children:["Додано: ",w.length," з ",e.length," гравців"]}),l.jsx(Z3,{$percentage:mt})]}),l.jsxs(vn,{children:[ue&&l.jsx(oe,{type:"button",$variant:"secondary",onClick:Ke,title:`Скопіювати склад з «${ue.name}»`,children:"↺ Як минулого разу"}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:Ve,disabled:we===0,children:"+ Додати гравця"})]})]})}),D&&e.length>0&&n.length>=2&&l.jsxs(tz,{children:[l.jsx(nz,{children:"⚖️ Автоподіл за рейтингом"}),l.jsx(tg,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),l.jsx(RE,{children:se.map(K=>l.jsxs(kE,{type:"button",$active:E.has(K.id),onClick:()=>x(C(E,K.id)),children:[E.has(K.id)?"✓ ":"",K.name,l.jsx("small",{children:N(K.id)})]},K.id))}),l.jsx(tg,{style:{margin:0},children:"Команди:"}),l.jsx(RE,{children:n.map(K=>l.jsx(kE,{type:"button",$color:K.color,$active:S.includes(K.id),onClick:()=>{const de=S.includes(K.id)?S.filter(F=>F!==K.id):n.filter(F=>F.id===K.id||S.includes(F.id)).map(F=>F.id);de.length>=2&&P(de)},children:K.name},K.id))}),l.jsxs(vn,{children:[l.jsxs(oe,{type:"button",onClick:()=>G(k),disabled:E.size<2,children:["⚖️ Розподілити (",E.size,")"]}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:()=>G(k+1),disabled:E.size<2||w.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&l.jsx(CE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),fe.map(({team:K,players:de})=>l.jsxs(Y3,{children:[l.jsxs(J3,{$color:K.color,children:[K.name,l.jsx(X3,{children:de.length}),de.length>0&&l.jsxs(rz,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(de.reduce((F,Z)=>F+N(Z.playerId),0)/de.length)]})]}),de.length===0?l.jsx(CE,{children:"Немає гравців у цій команді"}):de.map(F=>l.jsxs(Q3,{children:[l.jsx(ln,{value:F.playerId,onChange:Z=>X(F.index,Z.target.value),style:{flex:2},children:e.map(Z=>{const Ne=ae.has(Z.id)&&Z.id!==F.playerId;return l.jsxs("option",{value:Z.id,disabled:Ne,children:[Z.name,Ne?" (вже додано)":""]},Z.id)})}),l.jsx(ln,{value:F.teamId,onChange:Z=>le(F.index,Z.target.value),style:{flex:1},children:n.map(Z=>l.jsx("option",{value:Z.id,children:Z.name},Z.id))}),l.jsx(oe,{type:"button",$variant:"danger",$size:"sm",onClick:()=>H(F.index),children:"✕"})]},F.index))]},K.id)),V.length>0&&l.jsxs(ez,{role:"status",children:[l.jsx("strong",{children:"⚠️ Неповний склад"}),l.jsx("ul",{children:V.map(K=>l.jsx("li",{children:K},K))}),l.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),l.jsxs(vn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[l.jsx(oe,{type:"submit",children:_?"Зберегти зміни":"Створити ігровий день"}),l.jsx(oe,{type:"button",$variant:"ghost",onClick:()=>m(_?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},iz=1080,oz=1350,az=j.div`
  width: ${iz}px;
  min-height: ${oz}px;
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
`,lz=j.div`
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
`,mc=j.div`
  background: #191919;
  border: 1px solid #42433d;
  border-radius: 28px;
  padding: 28px 32px;
`,Md=j.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8a8a7c;
  margin-bottom: 16px;
`,DE=j.div`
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
`,cz=j.span`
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
`,uz=j.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`,ng=j.div`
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
`,dz=j(mc)`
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
`,hz=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,fz=j.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #42433d;
`,pz=j.div`
  margin-top: auto;
  font-size: 20px;
  color: #8a8a7c;
  text-align: center;
`,UR=M.forwardRef(({gameDay:t,standings:e,dayStats:n,achievements:r,players:s},i)=>{const o=f=>{var m;return((m=s.find(_=>_.id===f))==null?void 0:m.name)??"?"},a=n.filter(f=>f.goals>0).sort((f,m)=>m.goals-f.goals||m.assists-f.assists).slice(0,5),c=n.filter(f=>f.assists>0).sort((f,m)=>m.assists-f.assists).slice(0,5),d=t.mvpPlayerId?n.find(f=>f.playerId===t.mvpPlayerId):void 0,h=e.filter(f=>f.matchesPlayed>0);return l.jsxs(az,{ref:i,children:[l.jsxs(lz,{children:[l.jsxs("div",{children:[l.jsx("div",{className:"brand",children:"⚽ Futsal League"}),l.jsx("div",{className:"title",children:t.name}),l.jsx("div",{className:"date",children:new Date(t.date).toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),l.jsxs("div",{className:"matches",children:[l.jsx("b",{children:t.matches.length}),"матчів"]})]}),l.jsxs(mc,{children:[l.jsx(Md,{children:"🏆 Таблиця дня"}),l.jsxs(DE,{$first:!1,style:{fontSize:20,color:"#8a8a7c",padding:"0 0 8px"},children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"num",style:{fontSize:20},children:"І"}),l.jsx("span",{className:"num",style:{fontSize:20},children:"В-Н-П"}),l.jsx("span",{className:"pts",style:{fontSize:20},children:"О"})]}),h.map((f,m)=>l.jsxs(DE,{$first:m===0,children:[l.jsx("span",{children:m===0?"🥇":m===1?"🥈":m===2?"🥉":m+1}),l.jsx(cz,{$color:f.teamColor,children:f.teamName}),l.jsx("span",{className:"num",children:f.matchesPlayed}),l.jsxs("span",{className:"num",children:[f.wins,"-",f.draws,"-",f.losses]}),l.jsx("span",{className:"pts",children:f.points})]},f.teamId))]}),t.mvpPlayerId&&l.jsxs(dz,{children:[l.jsx("div",{className:"medal",children:"🏅"}),l.jsxs("div",{children:[l.jsx("div",{className:"label",children:"MVP дня"}),l.jsx("div",{className:"name",children:o(t.mvpPlayerId)}),d&&l.jsxs("div",{className:"meta",children:["⚽ ",d.goals," · 🅰️ ",d.assists," · ",d.wins,"В ",d.draws,"Н ",d.losses,"П"]})]})]}),l.jsxs(uz,{style:c.length===0?{gridTemplateColumns:"1fr"}:void 0,children:[l.jsxs(mc,{children:[l.jsx(Md,{children:"⚽ Бомбардири"}),a.length===0&&l.jsx(ng,{style:{color:"#8a8a7c"},children:"—"}),a.map(f=>l.jsxs(ng,{children:[l.jsx("span",{children:o(f.playerId)}),l.jsx("b",{children:f.goals})]},f.playerId))]}),c.length>0&&l.jsxs(mc,{children:[l.jsx(Md,{children:"🅰️ Асистенти"}),c.map(f=>l.jsxs(ng,{children:[l.jsx("span",{children:o(f.playerId)}),l.jsx("b",{children:f.assists})]},f.playerId))]})]}),r.length>0&&l.jsxs(mc,{children:[l.jsx(Md,{children:"🎖️ Досягнення дня"}),l.jsx(hz,{children:r.slice(0,8).map((f,m)=>l.jsxs(fz,{children:[$f[f.achievementId].icon," ",$f[f.achievementId].title," — ",o(f.playerId)]},m))})]}),l.jsx(pz,{children:`${window.location.host}/futsal-league/`.replace(/\/$/,"")})]})});UR.displayName="ShareCard";const mz=j(sn)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,jr=({playerId:t,children:e})=>l.jsx(mz,{to:`/players/${t}`,children:e}),al=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?l.jsx(l.Fragment,{children:n}):l.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[l.jsx("span",{children:n.slice(0,r)}),l.jsx("span",{children:n.slice(r+1)})]})},gz=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},yz=t=>{let e=0,n=0;return t.forEach(r=>r.matches.forEach(s=>{n++,s.score1===s.score2&&e++})),n>=20?e/n:.25},xz=t=>{const e=t.filter(n=>n.matches.length>0);return e.length===0?12:Math.round(e.reduce((n,r)=>n+r.matches.length,0)/e.length)},vz=(t,e)=>{const n=new Map;return t.playerTeamAssignments.forEach(r=>{var i;const s=n.get(r.teamId)??[];s.push(((i=e.ratings[r.playerId])==null?void 0:i.rating)??cn),n.set(r.teamId,s)}),new Map([...n].map(([r,s])=>[r,s.reduce((i,o)=>i+o,0)/s.length]))},_z=(t,e,n={})=>{const{matches:r=12,drawRate:s=.25,simulations:i=4e3,seed:o=7}=n;if(t.length<2)return t.map(f=>({teamId:f,rating:e.get(f)??cn,chance:1,odds:1}));const a=[];t.forEach((f,m)=>t.slice(m+1).forEach((_,y)=>a.push([m,m+1+y])));const c=t.map(f=>e.get(f)??cn),d=new Array(t.length).fill(0),h=gz(o);for(let f=0;f<i;f++){const m=new Array(t.length).fill(0);for(let A=0;A<r;A++){const[T,I]=a[A%a.length],v=h();v<s?(m[T]+=1,m[I]+=1):(v-s)/(1-s)<_R(c[T],c[I])?m[T]+=3:m[I]+=3}const _=Math.max(...m),y=m.map((A,T)=>A===_?T:-1).filter(A=>A>=0);y.forEach(A=>d[A]+=1/y.length)}return t.map((f,m)=>{const _=d[m]/i;return{teamId:f,rating:Math.round(c[m]),chance:_,odds:_>0?1/_:1/0}})},wz=t=>Number.isFinite(t)?t.toFixed(t>=10?0:1).replace(".",","):"—",BR="2026-11-25",V0=(t,e)=>({uid:t,playerId:e.playerId,winnerTeamId:e.winnerTeamId,topScorerId:e.topScorerId||void 0,updatedAt:e.updatedAt instanceof Fe?e.updatedAt.toMillis():void 0}),rg=(t,e)=>Qe(Se,"gameDays",t,"predictions",e),Iz=t=>{const{user:e,profile:n}=xr(),[r,s]=M.useState(null),[i,o]=M.useState(!1);return M.useEffect(()=>{if(s(null),o(!1),!t||!e){o(!0);return}return kr(rg(t,e.uid),d=>{s(d.exists()?V0(d.id,d.data()):null),o(!0)},()=>o(!0))},[t,e]),{prediction:r,loaded:i,save:(d,h)=>!t||!e||!(n!=null&&n.playerId)?Promise.resolve():ar(rg(t,e.uid),{playerId:n.playerId,winnerTeamId:d,...h?{topScorerId:h}:{},updatedAt:SL()}),remove:()=>t&&e?ya(rg(t,e.uid)):Promise.resolve(),canPredict:!!(n!=null&&n.playerId)}},Ez=t=>{const[e,n]=M.useState([]),r=!!t&&!D0(t)&&t.date>=BR;return M.useEffect(()=>{if(n([]),!(!t||!r))return kr(Js(Se,"gameDays",t.id,"predictions"),s=>n(s.docs.map(i=>V0(i.id,i.data()))),()=>n([]))},[t==null?void 0:t.id,r]),e},GR=t=>{const[e,n]=M.useState({}),[r,s]=M.useState(!0),i=t.filter(o=>o.date>=BR&&!D0(o)).map(o=>o.id).sort().join(",");return M.useEffect(()=>{let o=!1;const a=i?i.split(","):[];return s(!0),Promise.all(a.map(async c=>{try{const d=await hL(Js(Se,"gameDays",c,"predictions"));return[c,d.docs.map(h=>V0(h.id,h.data()))]}catch{return[c,[]]}})).then(c=>{o||(n(Object.fromEntries(c)),s(!1))}),()=>{o=!0}},[i]),{byDay:e,loading:r}},Tz=j.div`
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
`,WR=({played:t})=>{const e=Math.max(0,Hr-t),n=e>0;return l.jsxs(Tz,{$open:n,role:"status",children:[l.jsxs("span",{className:"head",children:[l.jsx("span",{className:"dot","aria-hidden":"true"}),n?`Прогнози відкриті · ще ${e} ${e===1?"матч":"матчі"} до закриття`:`Прогнози закрито після ${Hr}-го матчу`]}),l.jsx("span",{className:"steps","aria-hidden":"true",children:Array.from({length:Hr},(r,s)=>l.jsx("span",{className:s<t?"step done":"step"},s))}),l.jsx("span",{className:"note",children:n?`Прогноз можна зробити або змінити, доки не записано ${Hr}-й матч дня (зараз ${t} з ${Hr}).`:"Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня)."})]})},Of=j.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({theme:t})=>t.colors.text.secondary};
`,NE=j.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`,Sz=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`,Az=j.button`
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
`,sg=j.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,bz=j.div`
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
`,Pz=j.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`,Cz=(t,e,n)=>n.map(r=>({team:r,players:t.playerTeamAssignments.filter(s=>s.teamId===r.id).map(s=>e.find(i=>i.id===s.playerId)).filter(s=>!!s).sort((s,i)=>s.name.localeCompare(i.name,"uk"))})).filter(r=>r.players.length>0),Rz=({day:t,teams:e,players:n})=>{var v,w;const{isAuthenticated:r}=xr(),{prediction:s,loaded:i,save:o,canPredict:a}=Iz(t.id),[c,d]=M.useState(null),h=Cz(t,n,e),f=h.map(R=>R.team),m=t.matches.length,{elo:_,gameDays:y}=zt(),A=f.map(R=>R.id).join(","),T=M.useMemo(()=>new Map(_z(A.split(","),vz(t,_),{matches:xz(y),drawRate:yz(y)}).map(R=>[R.teamId,R])),[A,t,_,y]),I=(R,N)=>{d(null),o(R,N).catch(()=>d("Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі)."))};return l.jsxs(ye,{children:[l.jsx(Me,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(Of,{style:{marginBottom:12},children:[k0," очки за переможця дня, ",j0," за бомбардира."]}),l.jsx(WR,{played:m}),r?a?i?l.jsxs(l.Fragment,{children:[l.jsx(NE,{children:"Хто виграє день?"}),l.jsx(Of,{style:{marginTop:-4,marginBottom:10},children:"Шанси й коефіцієнти — за рейтингом гравців у сьогоднішніх складах."}),l.jsx(Sz,{role:"radiogroup","aria-label":"Переможець дня",children:f.map(R=>{var E;const N=((E=h.find(x=>x.team.id===R.id))==null?void 0:E.players.length)??0,D=T.get(R.id);return l.jsxs(Az,{role:"radio","aria-checked":(s==null?void 0:s.winnerTeamId)===R.id,$color:R.color,$active:(s==null?void 0:s.winnerTeamId)===R.id,onClick:()=>I(R.id,s==null?void 0:s.topScorerId),children:[R.name,D&&l.jsxs("span",{className:"odds",title:`Середній рейтинг гравців: ${D.rating}`,children:[Math.round(D.chance*100),"% · кф ",wz(D.odds)]}),l.jsxs("small",{children:[N," гравців"]})]},R.id)})}),l.jsx(NE,{children:"Бомбардир дня"}),l.jsxs(ln,{"aria-label":"Бомбардир дня",value:(s==null?void 0:s.topScorerId)??"",disabled:!s,onChange:R=>s&&I(s.winnerTeamId,R.target.value||void 0),children:[l.jsx("option",{value:"",children:s?"— не вибрано —":"Спершу обери переможця"}),h.map(R=>l.jsx("optgroup",{label:R.team.name,children:R.players.map(N=>l.jsx("option",{value:N.id,children:N.name},N.id))},R.team.id))]}),l.jsx(sg,{role:"status",children:c??(s?l.jsxs(l.Fragment,{children:["Твій прогноз: ",l.jsx("strong",{children:(v=e.find(R=>R.id===s.winnerTeamId))==null?void 0:v.name}),s.topScorerId&&l.jsxs(l.Fragment,{children:[" ","· бомбардир ",l.jsx("strong",{children:(w=n.find(R=>R.id===s.topScorerId))==null?void 0:w.name})]}),". Чужі прогнози відкриються після ",Hr,"-го матчу."]}):"Ти ще не зробив прогноз.")})]}):null:l.jsx(sg,{children:"Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця."}):l.jsx(sg,{children:"Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз."})]})},kz=({day:t,teams:e,players:n})=>{const r=Ez(t);if(r.length===0)return null;const s=DR(t),i=d=>{var h;return((h=n.find(f=>f.id===d))==null?void 0:h.name)??"?"},o=d=>e.find(h=>h.id===d),a=r.map(d=>({p:d,s:NR(d,t,e)})).sort((d,h)=>h.s.points-d.s.points||i(d.p.playerId).localeCompare(i(h.p.playerId),"uk")),c=e.map(d=>({t:d,n:r.filter(h=>h.winnerTeamId===d.id).length})).filter(d=>d.n>0).sort((d,h)=>h.n-d.n);return l.jsxs(ye,{children:[l.jsxs(Me,{style:{marginBottom:6},children:["Прогнози (",r.length,")"]}),!s&&l.jsx(WR,{played:t.matches.length}),l.jsx(Pz,{"aria-hidden":"true",children:c.map(d=>l.jsx("span",{style:{flex:d.n,background:d.t.color}},d.t.id))}),l.jsx(Of,{children:c.map(d=>`${d.t.name} ${d.n}`).join(" · ")}),l.jsx("div",{style:{marginTop:8},children:a.map(({p:d,s:h})=>{var f,m;return l.jsxs(bz,{children:[l.jsx(sn,{to:`/players/${d.playerId}`,style:{color:"inherit",textDecoration:"none",fontWeight:600},children:l.jsx(al,{name:i(d.playerId)})}),l.jsxs("span",{className:"picks",children:[l.jsxs("span",{className:s&&!h.winnerHit?"miss":void 0,style:{color:(f=o(d.winnerTeamId))==null?void 0:f.color},children:["● ",((m=o(d.winnerTeamId))==null?void 0:m.name)??"?"]}),d.topScorerId&&l.jsxs("span",{className:s&&h.scorerHit===!1?"miss":void 0,children:["⚽ ",i(d.topScorerId)]})]}),l.jsx("span",{className:"points",children:s?`+${h.points}`:"—"})]},d.uid)})})]})},jz=()=>l.jsxs(ye,{children:[l.jsx(Me,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(Of,{children:["Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця"," ",Hr,"-го матчу."]})]});function Dz(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;const n=document.implementation.createHTMLDocument(),r=n.createElement("base"),s=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(s),e&&(r.href=e),s.href=t,s.href}const Nz=(()=>{let t=0;const e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function rs(t){const e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function Lf(t,e){const r=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return r?parseFloat(r.replace("px","")):0}function $z(t){const e=Lf(t,"border-left-width"),n=Lf(t,"border-right-width");return t.clientWidth+e+n}function Mz(t){const e=Lf(t,"border-top-width"),n=Lf(t,"border-bottom-width");return t.clientHeight+e+n}function HR(t,e={}){const n=e.width||$z(t),r=e.height||Mz(t);return{width:n,height:r}}function Vz(){let t,e;try{e=process}catch{}const n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}const bn=16384;function Oz(t){(t.width>bn||t.height>bn)&&(t.width>bn&&t.height>bn?t.width>t.height?(t.height*=bn/t.width,t.width=bn):(t.width*=bn/t.height,t.height=bn):t.width>bn?(t.height*=bn/t.width,t.width=bn):(t.width*=bn/t.height,t.height=bn))}function Lz(t,e={}){return t.toBlob?new Promise(n=>{t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)}):new Promise(n=>{const r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),s=r.length,i=new Uint8Array(s);for(let o=0;o<s;o+=1)i[o]=r.charCodeAt(o);n(new Blob([i],{type:e.type?e.type:"image/png"}))})}function Ff(t){return new Promise((e,n)=>{const r=new Image;r.decode=()=>e(r),r.onload=()=>e(r),r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t})}async function Fz(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function zz(t,e,n){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return s.setAttribute("width",`${e}`),s.setAttribute("height",`${n}`),s.setAttribute("viewBox",`0 0 ${e} ${n}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),s.appendChild(i),i.appendChild(t),Fz(s)}const En=(t,e)=>{if(t instanceof e)return!0;const n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||En(n,e)};function Uz(t){const e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function Bz(t){return rs(t).map(e=>{const n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return`${e}: ${n}${r?" !important":""};`}).join(" ")}function Gz(t,e,n){const r=`.${t}:${e}`,s=n.cssText?Uz(n):Bz(n);return document.createTextNode(`${r}{${s}}`)}function $E(t,e,n){const r=window.getComputedStyle(t,n),s=r.getPropertyValue("content");if(s===""||s==="none")return;const i=Nz();try{e.className=`${e.className} ${i}`}catch{return}const o=document.createElement("style");o.appendChild(Gz(i,n,r)),e.appendChild(o)}function Wz(t,e){$E(t,e,":before"),$E(t,e,":after")}const ME="application/font-woff",VE="image/jpeg",Hz={woff:ME,woff2:ME,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:VE,jpeg:VE,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function qz(t){const e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function O0(t){const e=qz(t).toLowerCase();return Hz[e]||""}function Kz(t){return t.split(/,/)[1]}function ex(t){return t.search(/^(data:)/)!==-1}function Qz(t,e){return`data:${e};base64,${t}`}async function qR(t,e,n){const r=await fetch(t,e);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);const s=await r.blob();return new Promise((i,o)=>{const a=new FileReader;a.onerror=o,a.onloadend=()=>{try{i(n({res:r,result:a.result}))}catch(c){o(c)}},a.readAsDataURL(s)})}const ig={};function Yz(t,e,n){let r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?`[${e}]${r}`:r}async function L0(t,e,n){const r=Yz(t,e,n.includeQueryParams);if(ig[r]!=null)return ig[r];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let s;try{const i=await qR(t,n.fetchRequestInit,({res:o,result:a})=>(e||(e=o.headers.get("Content-Type")||""),Kz(a)));s=Qz(i,e)}catch(i){s=n.imagePlaceholder||"";let o=`Failed to fetch resource: ${t}`;i&&(o=typeof i=="string"?i:i.message),o&&console.warn(o)}return ig[r]=s,s}async function Jz(t){const e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):Ff(e)}async function Xz(t,e){if(t.currentSrc){const i=document.createElement("canvas"),o=i.getContext("2d");i.width=t.clientWidth,i.height=t.clientHeight,o==null||o.drawImage(t,0,0,i.width,i.height);const a=i.toDataURL();return Ff(a)}const n=t.poster,r=O0(n),s=await L0(n,r,e);return Ff(s)}async function Zz(t){var e;try{if(!((e=t==null?void 0:t.contentDocument)===null||e===void 0)&&e.body)return await Mp(t.contentDocument.body,{},!0)}catch{}return t.cloneNode(!1)}async function e9(t,e){return En(t,HTMLCanvasElement)?Jz(t):En(t,HTMLVideoElement)?Xz(t,e):En(t,HTMLIFrameElement)?Zz(t):t.cloneNode(!1)}const t9=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT";async function n9(t,e,n){var r,s;let i=[];return t9(t)&&t.assignedNodes?i=rs(t.assignedNodes()):En(t,HTMLIFrameElement)&&(!((r=t.contentDocument)===null||r===void 0)&&r.body)?i=rs(t.contentDocument.body.childNodes):i=rs(((s=t.shadowRoot)!==null&&s!==void 0?s:t).childNodes),i.length===0||En(t,HTMLVideoElement)||await i.reduce((o,a)=>o.then(()=>Mp(a,n)).then(c=>{c&&e.appendChild(c)}),Promise.resolve()),e}function r9(t,e){const n=e.style;if(!n)return;const r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):rs(r).forEach(s=>{let i=r.getPropertyValue(s);s==="font-size"&&i.endsWith("px")&&(i=`${Math.floor(parseFloat(i.substring(0,i.length-2)))-.1}px`),En(t,HTMLIFrameElement)&&s==="display"&&i==="inline"&&(i="block"),s==="d"&&e.getAttribute("d")&&(i=`path(${e.getAttribute("d")})`),n.setProperty(s,i,r.getPropertyPriority(s))})}function s9(t,e){En(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),En(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function i9(t,e){if(En(t,HTMLSelectElement)){const n=e,r=Array.from(n.children).find(s=>t.value===s.getAttribute("value"));r&&r.setAttribute("selected","")}}function o9(t,e){return En(e,Element)&&(r9(t,e),Wz(t,e),s9(t,e),i9(t,e)),e}async function a9(t,e){const n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;const r={};for(let i=0;i<n.length;i++){const a=n[i].getAttribute("xlink:href");if(a){const c=t.querySelector(a),d=document.querySelector(a);!c&&d&&!r[a]&&(r[a]=await Mp(d,e,!0))}}const s=Object.values(r);if(s.length){const i="http://www.w3.org/1999/xhtml",o=document.createElementNS(i,"svg");o.setAttribute("xmlns",i),o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.style.display="none";const a=document.createElementNS(i,"defs");o.appendChild(a);for(let c=0;c<s.length;c++)a.appendChild(s[c]);t.appendChild(o)}return t}async function Mp(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(r=>e9(r,e)).then(r=>n9(t,r,e)).then(r=>o9(t,r)).then(r=>a9(r,e))}const KR=/url\((['"]?)([^'"]+?)\1\)/g,l9=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,c9=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function u9(t){const e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function d9(t){const e=[];return t.replace(KR,(n,r,s)=>(e.push(s),n)),e.filter(n=>!ex(n))}async function h9(t,e,n,r,s){try{const i=n?Dz(e,n):e,o=O0(e);let a;return s||(a=await L0(i,o,r)),t.replace(u9(e),`$1${a}$3`)}catch{}return t}function f9(t,{preferredFontFormat:e}){return e?t.replace(c9,n=>{for(;;){const[r,,s]=l9.exec(n)||[];if(!s)return"";if(s===e)return`src: ${r};`}}):t}function QR(t){return t.search(KR)!==-1}async function YR(t,e,n){if(!QR(t))return t;const r=f9(t,n);return d9(r).reduce((i,o)=>i.then(a=>h9(a,o,e,n)),Promise.resolve(r))}async function Vd(t,e,n){var r;const s=(r=e.style)===null||r===void 0?void 0:r.getPropertyValue(t);if(s){const i=await YR(s,null,n);return e.style.setProperty(t,i,e.style.getPropertyPriority(t)),!0}return!1}async function p9(t,e){await Vd("background",t,e)||await Vd("background-image",t,e),await Vd("mask",t,e)||await Vd("mask-image",t,e)}async function m9(t,e){const n=En(t,HTMLImageElement);if(!(n&&!ex(t.src))&&!(En(t,SVGImageElement)&&!ex(t.href.baseVal)))return;const r=n?t.src:t.href.baseVal,s=await L0(r,O0(r),e);await new Promise((i,o)=>{t.onload=i,t.onerror=o;const a=t;a.decode&&(a.decode=i),a.loading==="lazy"&&(a.loading="eager"),n?(t.srcset="",t.src=s):t.href.baseVal=s})}async function g9(t,e){const r=rs(t.childNodes).map(s=>JR(s,e));await Promise.all(r).then(()=>t)}async function JR(t,e){En(t,Element)&&(await p9(t,e),await m9(t,e),await g9(t,e))}function y9(t,e){const{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);const r=e.style;return r!=null&&Object.keys(r).forEach(s=>{n[s]=r[s]}),t}const OE={};async function LE(t){let e=OE[t];if(e!=null)return e;const r=await(await fetch(t)).text();return e={url:t,cssText:r},OE[t]=e,e}async function FE(t,e){let n=t.cssText;const r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async o=>{let a=o.replace(r,"$1");return a.startsWith("https://")||(a=new URL(a,t.url).href),qR(a,e.fetchRequestInit,({result:c})=>(n=n.replace(o,`url(${c})`),[o,c]))});return Promise.all(i).then(()=>n)}function zE(t){if(t==null)return[];const e=[],n=/(\/\*[\s\S]*?\*\/)/gi;let r=t.replace(n,"");const s=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){const c=s.exec(r);if(c===null)break;e.push(c[0])}r=r.replace(s,"");const i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",a=new RegExp(o,"gi");for(;;){let c=i.exec(r);if(c===null){if(c=a.exec(r),c===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;e.push(c[0])}return e}async function x9(t,e){const n=[],r=[];return t.forEach(s=>{if("cssRules"in s)try{rs(s.cssRules||[]).forEach((i,o)=>{if(i.type===CSSRule.IMPORT_RULE){let a=o+1;const c=i.href,d=LE(c).then(h=>FE(h,e)).then(h=>zE(h).forEach(f=>{try{s.insertRule(f,f.startsWith("@import")?a+=1:s.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(h=>{console.error("Error loading remote css",h.toString())});r.push(d)}})}catch(i){const o=t.find(a=>a.href==null)||document.styleSheets[0];s.href!=null&&r.push(LE(s.href).then(a=>FE(a,e)).then(a=>zE(a).forEach(c=>{o.insertRule(c,s.cssRules.length)})).catch(a=>{console.error("Error loading remote stylesheet",a)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(t.forEach(s=>{if("cssRules"in s)try{rs(s.cssRules||[]).forEach(i=>{n.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${s.href}`,i)}}),n))}function v9(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>QR(e.style.getPropertyValue("src")))}async function _9(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");const n=rs(t.ownerDocument.styleSheets),r=await x9(n,e);return v9(r)}async function w9(t,e){const n=await _9(t,e);return(await Promise.all(n.map(s=>{const i=s.parentStyleSheet?s.parentStyleSheet.href:null;return YR(s.cssText,i,e)}))).join(`
`)}async function I9(t,e){const n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await w9(t,e);if(n){const r=document.createElement("style"),s=document.createTextNode(n);r.appendChild(s),t.firstChild?t.insertBefore(r,t.firstChild):t.appendChild(r)}}async function E9(t,e={}){const{width:n,height:r}=HR(t,e),s=await Mp(t,e,!0);return await I9(s,e),await JR(s,e),y9(s,e),await zz(s,n,r)}async function T9(t,e={}){const{width:n,height:r}=HR(t,e),s=await E9(t,e),i=await Ff(s),o=document.createElement("canvas"),a=o.getContext("2d"),c=e.pixelRatio||Vz(),d=e.canvasWidth||n,h=e.canvasHeight||r;return o.width=d*c,o.height=h*c,e.skipAutoScale||Oz(o),o.style.width=`${d}`,o.style.height=`${h}`,e.backgroundColor&&(a.fillStyle=e.backgroundColor,a.fillRect(0,0,o.width,o.height)),a.drawImage(i,0,0,o.width,o.height),o}async function S9(t,e={}){const n=await T9(t,e);return await Lz(n)}let rc=null;const A9=t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)}),b9=()=>rc||(rc=(async()=>{const t=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!t)return;const r=((await(await fetch(t.href)).text()).match(/@font-face\s*{[^}]*}/g)??[]).filter(i=>/U\+0000-00FF|U\+0400-045F|U\+0301/.test(i));return(await Promise.all(r.map(async i=>{var c;const o=(c=i.match(/url\((https:[^)]+)\)/))==null?void 0:c[1];if(!o)return i;const a=await A9(await(await fetch(o)).blob());return i.replace(o,a)}))).join(`
`)})().catch(t=>{console.warn("Could not embed web fonts",t),rc=null}),rc),P9=async(t,e,n)=>{var c;const r=await b9(),s=await S9(t,{pixelRatio:1,backgroundColor:"#0e100f",...r?{fontEmbedCSS:r}:{skipFonts:!0}});if(!s)throw new Error("Не вдалося створити зображення");const i=new File([s],e,{type:"image/png"});if((c=navigator.canShare)!=null&&c.call(navigator,{files:[i]}))try{return await navigator.share({files:[i],title:n}),"shared"}catch(d){if((d==null?void 0:d.name)==="AbortError")return"cancelled"}const o=URL.createObjectURL(s),a=document.createElement("a");return a.href=o,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"},F0=Un`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,C9=j.div`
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
`,R9=j.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,k9=j(ye)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${F0} 0.3s ease;
`,j9=j.div`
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
`,D9=j.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,UE=j.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,N9=Un`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,$9=j.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${N9} 1.2s ease-in-out infinite;
`,M9=j(sn)`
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
`,V9=j.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,O9=j.div`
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
`,L9=j.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,F9=j.div`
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
`,z9=j.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,U9=j.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,BE=j.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,B9=j.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,G9=j.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,GE=j.input`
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
`,WE=j.div`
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
`,W9=j.div`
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
`,H9=j.div`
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
`,q9=j.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,K9=j.div`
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
  animation: ${F0} 0.2s ease;
`,Q9=j(ye)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${F0} 0.3s ease;
`,Y9=j.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,J9=j(ye)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,X9=()=>{const{id:t}=sp(),e=Ai(),{isAdmin:n}=xr(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:c,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:_}=zt(),[y,A]=M.useState(!1),[T,I]=M.useState(!1),[v,w]=M.useState(null),[R,N]=M.useState(""),[D,E]=M.useState(""),[x,S]=M.useState("0"),[P,k]=M.useState("0"),[$,C]=M.useState([]),[G,se]=M.useState(null),ae=M.useRef(null),Ve=M.useRef(null),[H,X]=M.useState(!1),[le,_e]=M.useState(""),[ue,Ke]=M.useState(""),[Pe,He]=M.useState(""),V=r(t||"");if(M.useEffect(()=>{s.length>=2&&!R&&!D&&(N(s[0].id),E(s[1].id))},[s,R,D]),M.useEffect(()=>{var U;y&&((U=Ve.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[y,v]),M.useEffect(()=>{if(R&&R===D){const U=s.find(Y=>Y.id!==R);U&&E(U.id)}},[R,D,s]),M.useEffect(()=>{if(le&&V){const U=V.playerTeamAssignments.find(Y=>Y.playerId===le);U&&(Ke(U.teamId),Pe===U.teamId&&He(""))}},[le,V,Pe]),!V)return l.jsx(nn,{children:l.jsxs(ye,{$variant:"glow",children:[l.jsx(Ht,{children:l.jsx("p",{children:"Ігровий день не знайдено"})}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx(oe,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const fe=d(V.id),we=U=>{var Y;return((Y=s.find(ge=>ge.id===U))==null?void 0:Y.name)||"?"},mt=U=>{var Y;return((Y=s.find(ge=>ge.id===U))==null?void 0:Y.color)||"#8a8a7c"},K=U=>{var Y;return((Y=i.find(ge=>ge.id===U))==null?void 0:Y.name)||"?"},de=U=>{const Y=G??Number.MAX_SAFE_INTEGER;return V.playerTeamAssignments.filter(ge=>T0(V,ge.playerId,Y)===U).map(ge=>i.find(Re=>Re.id===ge.playerId)).filter(ge=>!!ge)},F=()=>s.filter(U=>U.id!==R),Z=()=>s.filter(U=>U.id!==ue),Ne=U=>{const Y=parseInt(U,10);return isNaN(Y)?0:Math.max(0,Y)},Ge=U=>$.filter(Y=>Y.teamId===U).length,ze=Ne(x),gt=Ne(P),Oe=Ge(R),xe=Ge(D),$e=Oe>ze,Fr=xe>gt,qu=$e||Fr,Pl=U=>{const Y=de(U);if(Y.length===0){alert("У цій команді немає гравців");return}C([...$,{playerId:Y[0].id,teamId:U,assistPlayerId:""}])},Fp=U=>{C($.filter((Y,ge)=>ge!==U))},Is=(U,Y,ge)=>{C($.map((Re,Sn)=>{if(Sn!==U)return Re;const Ss={...Re,[Y]:ge};return Ss.assistPlayerId===Ss.playerId&&(Ss.assistPlayerId=""),Ss}))},Cl=()=>{S("0"),k("0"),C([]),A(!1),w(null),se(null),s.length>=2&&(N(s[0].id),E(s[1].id))},Ku=async()=>{if(R===D){alert("Виберіть різні команди");return}if(qu){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=$.map(Y=>({id:Fs(),playerId:Y.playerId,teamId:Y.teamId,...Y.assistPlayerId?{assistPlayerId:Y.assistPlayerId}:{},...Y.minute?{minute:Y.minute}:{}}));v?a(V.id,v,{team1Id:R,team2Id:D,score1:ze,score2:gt,goals:U}).catch(()=>{}):o(V.id,{team1Id:R,team2Id:D,score1:ze,score2:gt,goals:U,timestamp:Date.now()}).catch(()=>{}),Cl()},Rl=U=>{w(U.id),N(U.team1Id),E(U.team2Id),S(U.score1.toString()),k(U.score2.toString()),se(U.timestamp),C(U.goals.map(Y=>({playerId:Y.playerId,teamId:Y.teamId,assistPlayerId:Y.assistPlayerId||"",minute:Y.minute}))),A(!0)},zp=()=>{Cl()},Up=async()=>{if(!le||!ue||!Pe){alert("Заповніть всі поля");return}if(ue===Pe){alert("Виберіть різні команди");return}h(V.id,le,ue,Pe).catch(()=>{}),I(!1),_e(""),Ke(""),He("")},Qu=U=>{const Y=new Map;return U.forEach(ge=>{const Re=`${ge.playerId}|${ge.assistPlayerId||""}`,Sn=Y.get(Re)??{playerId:ge.playerId,assistPlayerId:ge.assistPlayerId,count:0,minutes:[]};Sn.count++,ge.minute&&Sn.minutes.push(ge.minute),Y.set(Re,Sn)}),Array.from(Y.values())},Vo=P0(V),$i=new Map(Vo.map(U=>[U.playerId,U])),Es=J5(V),vr=V.mvpPlayerId?$i.get(V.mvpPlayerId):void 0,_r=U=>f(V.id,{mvpPlayerId:U}),er=FR(V),Ts=_.filter(U=>U.gameDayId===V.id),kl=U=>f(V.id,{finishedAt:U?Date.now():null}).catch(()=>{}),Mi=async()=>{if(ae.current){X(!0);try{await P9(ae.current,`futsal-${V.date}.png`,V.name)}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{X(!1)}}};return l.jsxs(nn,{children:[l.jsxs(V9,{children:[l.jsx(kR,{style:{margin:0},children:"Ігровий день"}),l.jsx(ws,{style:{margin:0},children:Pa(V.date)}),l.jsxs(O9,{children:[$0(V.date),V.name&&V.name!==Pa(V.date)&&l.jsx("span",{className:"tag",children:V.name})]})]}),V.finishedAt&&l.jsxs(W9,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"✓ Ігровий день завершено"}),l.jsxs("span",{children:[new Date(V.finishedAt).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})," · результати прогнозів опубліковано",n&&!V.mvpPlayerId&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("a",{href:"#mvp",onClick:U=>{var Y;U.preventDefault(),(Y=document.getElementById("mvp"))==null||Y.scrollIntoView({behavior:"smooth"})},children:"обери MVP дня"})]})]})]}),n&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>kl(!1),children:"Відновити день"})]}),V.liveMatch&&l.jsxs(M9,{to:`/game-day/${V.id}/live`,children:[l.jsxs("span",{children:[l.jsx($9,{})," Наживо: ",we(V.liveMatch.team1Id)," ",l.jsxs("strong",{children:[V.liveMatch.score1,":",V.liveMatch.score2]})," ",we(V.liveMatch.team2Id)]}),l.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),N0(V)&&l.jsx(Rz,{day:V,teams:s,players:i}),V.playerTeamAssignments.length===0&&V.matches.length===0&&V.date>=new Date().toISOString().slice(0,10)&&l.jsx(jz,{}),l.jsx(J9,{children:fe.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Немає даних"}),l.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):l.jsx(OR,{stats:fe})}),l.jsxs(ye,{children:[l.jsx(Me,{children:"Матчі"}),V.matches.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає матчів"}),l.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):l.jsx(P3,{children:Sl(V.matches).map((U,Y)=>l.jsxs(S3,{match:U,team1:s.find(ge=>ge.id===U.team1Id),team2:s.find(ge=>ge.id===U.team2Id),caption:`Матч ${Y+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&l.jsx(C9,{children:Qu(U.goals).map((ge,Re,Sn)=>l.jsxs(R9,{children:[K(ge.playerId),ge.count>1&&` ×${ge.count}`,ge.assistPlayerId&&l.jsxs(UE,{children:[" (пас: ",K(ge.assistPlayerId),")"]}),ge.minutes.length>0&&l.jsxs(UE,{children:[" ",ge.minutes.map(Ss=>`${Ss}'`).join(", ")]}),Re<Sn.length-1&&", "]},Re))}),n&&l.jsxs(L9,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Rl(U),disabled:v===U.id,children:"Редагувати"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>{window.confirm("Видалити цей матч?")&&c(V.id,U.id).catch(()=>{})},children:"Видалити"})]})]},U.id))}),n&&y&&l.jsxs(k9,{ref:Ve,children:[l.jsx(Me,{style:{fontSize:"16px",marginBottom:"20px"},children:v?"✏️ Редагування матчу":"🆕 Новий матч"}),l.jsxs(_u,{style:{marginBottom:"20px"},children:[l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsx(Tt,{children:"Команда 1"}),l.jsx(ln,{value:R,onChange:U=>N(U.target.value),children:s.map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]}),l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsx(Tt,{children:"Команда 2"}),l.jsx(ln,{value:D,onChange:U=>E(U.target.value),children:F().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),l.jsxs(_u,{style:{marginBottom:"20px"},children:[l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsxs(Tt,{children:["Рахунок ",we(R)]}),l.jsx(GE,{type:"text",inputMode:"numeric",value:x,onChange:U=>{const Y=U.target.value;(Y===""||/^\d+$/.test(Y))&&S(Y)},onBlur:()=>{x===""&&S("0")}}),$e&&l.jsxs(WE,{children:["Голів (",Oe,") більше ніж рахунок (",ze,")"]})]}),l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsxs(Tt,{children:["Рахунок ",we(D)]}),l.jsx(GE,{type:"text",inputMode:"numeric",value:P,onChange:U=>{const Y=U.target.value;(Y===""||/^\d+$/.test(Y))&&k(Y)},onBlur:()=>{P===""&&k("0")}}),Fr&&l.jsxs(WE,{children:["Голів (",xe,") більше ніж рахунок (",gt,")"]})]})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Голи та асисти (необов'язково)"}),l.jsxs(vn,{children:[l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Pl(R),children:["⚽ + ",we(R)]}),l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Pl(D),children:["⚽ + ",we(D)]})]})]}),$.map((U,Y)=>{const ge=de(U.teamId);return l.jsxs(j9,{children:[l.jsx(jR,{$color:mt(U.teamId),children:we(U.teamId)}),l.jsx(ln,{"aria-label":"Автор голу",value:U.playerId,onChange:Re=>Is(Y,"playerId",Re.target.value),style:{flex:1,minWidth:"140px"},children:ge.map(Re=>l.jsxs("option",{value:Re.id,children:["⚽ ",Re.name]},Re.id))}),l.jsx(D9,{children:"пас"}),l.jsxs(ln,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:Re=>Is(Y,"assistPlayerId",Re.target.value),style:{flex:1,minWidth:"140px"},children:[l.jsx("option",{value:"",children:"— без асиста —"}),ge.filter(Re=>Re.id!==U.playerId).map(Re=>l.jsxs("option",{value:Re.id,children:["🅰️ ",Re.name]},Re.id))]}),l.jsx(Y9,{children:l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>Fp(Y),children:"✕"})})]},Y)}),l.jsxs(vn,{style:{marginTop:"20px"},children:[l.jsx(oe,{onClick:Ku,disabled:qu,children:v?"✓ Зберегти":"+ Додати"}),l.jsx(oe,{$variant:"ghost",onClick:zp,children:"Скасувати"})]})]}),n&&!y&&l.jsxs(q9,{children:[l.jsx(oe,{onClick:()=>e(`/game-day/${V.id}/live`),children:V.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),l.jsx(oe,{$variant:"secondary",onClick:()=>A(!0),children:"Внести зіграний матч"})]})]}),V.matches.length>0&&l.jsxs(ye,{id:"mvp",children:[l.jsx(Me,{children:"MVP дня"}),l.jsxs(z9,{children:[l.jsx("div",{style:{flex:1,minWidth:"200px"},children:V.mvpPlayerId?l.jsxs(l.Fragment,{children:[l.jsx(U9,{children:K(V.mvpPlayerId)}),vr&&l.jsxs(BE,{children:["⚽ ",vr.goals," · 🅰️ ",vr.assists," · ",vr.wins,"В ",vr.draws,"Н ",vr.losses,"П"]})]}):l.jsxs(BE,{children:["Ще не обрано",Es&&l.jsxs(l.Fragment,{children:[" · за статистикою кандидат: ",l.jsx("strong",{children:K(Es)})]})]})}),n&&l.jsxs(vn,{children:[l.jsxs(ln,{"aria-label":"MVP дня",value:V.mvpPlayerId||"",onChange:U=>_r(U.target.value),style:{minWidth:"200px"},children:[l.jsx("option",{value:"",children:"— не обрано —"}),Vo.map(U=>l.jsxs("option",{value:U.playerId,children:[K(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!V.mvpPlayerId&&Es&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>_r(Es),children:"Обрати кандидата"})]})]})]}),Ts.length>0&&l.jsxs(ye,{children:[l.jsx(Me,{children:"Досягнення дня"}),l.jsx(B9,{children:Ts.map((U,Y)=>{const ge=$f[U.achievementId];return l.jsxs(G9,{title:ge.description,children:[ge.icon," ",ge.title," — ",K(U.playerId)]},Y)})})]}),l.jsx(kz,{day:V,teams:s,players:i}),er.matches>0&&!zR(er)&&l.jsxs(F9,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"⚠️ Неповний склад."})," ",er.incompleteMatches>0&&l.jsxs(l.Fragment,{children:["У ",er.incompleteMatches," з ",er.matches," матчів не записано жодного гравця"," ",er.missingTeamIds.map(U=>`«${we(U)}»`).join(", "),"."," "]}),er.thinTeams.length>0&&l.jsxs(l.Fragment,{children:["Мало гравців у"," ",er.thinTeams.map(U=>`«${we(U.teamId)}» (${U.players})`).join(", "),"."," "]}),l.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&l.jsx(oe,{$size:"sm",onClick:()=>e(`/game-day/${V.id}/edit`),children:"✏️ Доповнити склад"})]}),l.jsxs(H9,{children:[n&&!V.finishedAt&&V.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>kl(!0),disabled:!!V.liveMatch,title:V.liveMatch?"Спершу заверши матч, що йде наживо":"Опублікувати результати дня і прогнозів",children:V.liveMatch?"Спершу заверши матч наживо":"Завершити ігровий день"}),V.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:Mi,disabled:H,children:H?"Готуємо картинку…":"Поділитися"}),n&&l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",onClick:()=>I(!0),children:"Трансфер"}),l.jsx(oe,{$variant:"secondary",onClick:()=>e(`/game-day/${V.id}/edit`),children:"Склад і назва"}),l.jsx(oe,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${V.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(V.id),e("/"))},children:"Видалити день"})]})]}),V.matches.length>0&&l.jsx("div",{style:{position:"fixed",left:-2e4,top:0,pointerEvents:"none"},"aria-hidden":"true",children:l.jsx(UR,{ref:ae,gameDay:V,standings:fe,dayStats:Vo,achievements:Ts,players:i,teams:s})}),n&&T&&l.jsx(K9,{onClick:()=>I(!1),children:l.jsxs(Q9,{onClick:U=>U.stopPropagation(),children:[l.jsx(Me,{children:"Трансфер гравця"}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Гравець"}),l.jsxs(ln,{value:le,onChange:U=>_e(U.target.value),children:[l.jsx("option",{value:"",children:"Виберіть гравця"}),V.playerTeamAssignments.map(U=>{const Y=i.find(Re=>Re.id===U.playerId),ge=s.find(Re=>Re.id===U.teamId);return l.jsxs("option",{value:U.playerId,children:[Y==null?void 0:Y.name," (",ge==null?void 0:ge.name,")"]},U.playerId)})]})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"З команди"}),l.jsx(ln,{value:ue,disabled:!0,style:{opacity:.7},children:l.jsx("option",{value:"",children:ue?we(ue):"Автоматично"})})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"До команди"}),l.jsxs(ln,{value:Pe,onChange:U=>He(U.target.value),disabled:!ue,children:[l.jsx("option",{value:"",children:"Виберіть команду"}),Z().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))]})]}),l.jsxs(vn,{children:[l.jsx(oe,{onClick:Up,disabled:!Pe,children:"✓ Трансфер"}),l.jsx(oe,{$variant:"ghost",onClick:()=>I(!1),children:"Скасувати"})]})]})})]})},Z9=Un`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,e8=j(ye)`
  animation: ${Z9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,t8=j.div`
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
`,n8=j.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,r8=j.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,s8=j.span`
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
`,i8=j.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,o8=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=zt(),{isAdmin:s}=xr(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(null),[f,m]=M.useState(""),_=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),c(""),o(!1)},y=(v,w)=>{h(v),m(w)},A=async v=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(v,{name:f.trim()}),h(null),m("")},T=async v=>{window.confirm("Видалити цього гравця?")&&await r(v)},I=v=>v.split(" ").map(w=>w[0]).join("").slice(0,2);return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(ws,{style:{margin:0},children:"Гравці"}),l.jsx(s8,{children:t.length})]}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&l.jsxs(e8,{children:[l.jsx(Me,{children:"Новий гравець"}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Імʼя гравця"}),l.jsx(ns,{type:"text",value:a,onChange:v=>c(v.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:v=>v.key==="Enter"&&_(),autoFocus:!0})]}),l.jsxs(vn,{children:[l.jsx(oe,{onClick:_,children:"Додати"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(ye,{children:t.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає гравців"}),l.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):l.jsx(ji,{children:l.jsxs(bl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{style:{width:"50px"},children:"#"}),l.jsx(pe,{children:"Гравець"}),s&&l.jsx(pe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((v,w)=>l.jsxs(Di,{children:[l.jsx(he,{children:l.jsx(i8,{children:w+1})}),l.jsx(he,{children:d===v.id?l.jsx(ns,{type:"text",value:f,onChange:R=>m(R.target.value),onKeyPress:R=>R.key==="Enter"&&A(v.id),autoFocus:!0,style:{maxWidth:"300px"}}):l.jsxs(n8,{children:[l.jsx(t8,{children:I(v.name)}),l.jsx(r8,{children:l.jsx(jr,{playerId:v.id,children:l.jsx(al,{name:v.name})})})]})}),s&&l.jsx(he,{style:{textAlign:"right"},children:l.jsx(vn,{style:{justifyContent:"flex-end"},children:d===v.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>A(v.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>y(v.id,v.name),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>T(v.id),children:"✕"})]})})})]},v.id))})]})})})]})},a8=Un`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,l8=j(ye)`
  animation: ${a8} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,c8=j.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,HE=j.input`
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
`,u8=j.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,d8=j.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,h8=j.span`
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
`,f8=j.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,p8=j.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,m8=j.button`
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
`,g8=iF.map(t=>t.hex),y8=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=zt(),{isAdmin:s}=xr(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(It.blue),[f,m]=M.useState(null),[_,y]=M.useState(""),[A,T]=M.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),c(""),h(It.blue),o(!1)},v=(N,D,E)=>{m(N),y(D),T(E)},w=async N=>{if(!_.trim()){alert("Введіть назву команди");return}await n(N,{name:_.trim(),color:A}),m(null),y(""),T("")},R=async N=>{window.confirm("Видалити цю команду?")&&await r(N)};return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(ws,{style:{margin:0},children:"Команди"}),l.jsx(h8,{children:t.length})]}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&l.jsxs(l8,{children:[l.jsx(Me,{children:"Нова команда"}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Назва команди"}),l.jsx(ns,{type:"text",value:a,onChange:N=>c(N.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Колір команди"}),l.jsxs(c8,{children:[l.jsx(HE,{type:"color",value:d,onChange:N=>h(N.target.value)}),l.jsx(u8,{$color:d,children:a||"Нова команда"})]}),l.jsx(p8,{children:g8.map(N=>l.jsx(m8,{$color:N,$isSelected:d===N,onClick:()=>h(N),type:"button"},N))})]}),l.jsxs(vn,{children:[l.jsx(oe,{onClick:I,children:"Створити команду"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(ye,{children:t.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає команд"}),l.jsx("p",{children:"Створіть команди для проведення матчів"})]}):l.jsx(ji,{children:l.jsxs(bl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{style:{width:"50px"},children:"#"}),l.jsx(pe,{children:"Команда"}),s&&l.jsx(pe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((N,D)=>l.jsxs(Di,{children:[l.jsx(he,{children:l.jsx(f8,{children:D+1})}),l.jsx(he,{children:f===N.id?l.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[l.jsx(ns,{type:"text",value:_,onChange:E=>y(E.target.value),style:{maxWidth:"200px"}}),l.jsx(HE,{type:"color",value:A,onChange:E=>T(E.target.value),style:{width:"48px",height:"40px"}})]}):l.jsx(d8,{$color:N.color,children:N.name})}),s&&l.jsx(he,{style:{textAlign:"right"},children:l.jsx(vn,{style:{justifyContent:"flex-end"},children:f===N.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>w(N.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>v(N.id,N.name,N.color),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>R(N.id),children:"✕"})]})})})]},N.id))})]})})})]})},x8=j.label`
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
`,qE=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Vp=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=zt();if(t.length===0)return null;const r=t.find(s=>s.id===e);return l.jsxs(x8,{title:r?`${qE(r.startDate)} — ${qE(r.endDate)}`:"Уся історія",children:["📅 Сезон",l.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[l.jsx("option",{value:"",children:"Весь час"}),t.map(s=>l.jsx("option",{value:s.id,children:s.name},s.id))]})]})},v8=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,_8=j.div`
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
`,w8=({awards:t,title:e,playerName:n})=>t.length===0?null:l.jsxs(ye,{children:[l.jsx(Me,{children:e}),l.jsx(v8,{children:t.map(r=>l.jsxs(_8,{children:[l.jsxs("div",{className:"head",children:[l.jsx("span",{className:"icon",children:r.icon}),r.title]}),l.jsx("div",{className:"names",children:r.winners.map((s,i)=>l.jsxs(un.Fragment,{children:[i>0&&", ",s.map((o,a)=>l.jsxs(un.Fragment,{children:[a>0&&" + ",l.jsx(jr,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),l.jsx("div",{className:"value",children:r.value})]},r.id))})]}),tx=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,Jo=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},KE=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},I8=(t,e,n,r)=>{const s=e.filter(w=>w.totalMatches>0);if(s.length===0)return[];const i=[],o=w=>w.map(R=>[R.playerId]),a=Jo(s,w=>w.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${KE(a[0].totalGoals,"гол","голи","голів")}`});const c=Jo(s,w=>w.totalAssists);c.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(c),value:`${c[0].totalAssists} ${KE(c[0].totalAssists,"асист","асисти","асистів")}`});const d=Jo(s,w=>w.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(w=>w.totalMatches)),f=s.filter(w=>w.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=Jo(f,w=>w.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const _=Jo(s,w=>w.gameDaysPlayed);_.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(_),value:`${_[0].gameDaysPlayed} з ${t.filter(w=>w.matches.length>0).length} днів`});const y=Jo(s,w=>w.cleanSheets);y.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(y),value:`${y[0].cleanSheets} сухих матчів`});const[A]=SR(n,5);A&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[A.a,A.b]],value:`${Math.round(cr(A.record)*100)}% перемог разом (${A.record.matches} матчів)`});const T=new Set(t.map(w=>w.id));let I=0,v=[];return Object.entries(r.history).forEach(([w,R])=>{const N=R.findIndex(S=>T.has(S.gameDayId));if(N<0)return;let D=N;R.forEach((S,P)=>T.has(S.gameDayId)&&(D=P));const E=N>0?R[N-1].rating:cn,x=R[D].rating-E;x>I?(I=x,v=[w]):x===I&&x>0&&v.push(w)}),v.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:v.map(w=>[w]),value:`+${I} рейтингу`}),i},Op=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=zt(),i=n.find(h=>h.id===r)??null,o=M.useMemo(()=>tx(t,i),[t,i]),a=M.useMemo(()=>yR(e,o),[e,o]),c=M.useMemo(()=>i?wR(o):s,[i,o,s]),d=M.useMemo(()=>IR(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:c,careerElo:s,chemistry:d}},E8=Un`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,T8=j.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Bn=j.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,S8=j.span`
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
`,A8=j.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,b8=j.div`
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
  
  ${({$rank:t})=>t===1&&gn`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${E8} 2s ease-in-out infinite;
  `}
`,P8=j(bl)`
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
`,C8=j.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,R8=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Xo=j.div`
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
`,QE=j.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,k8=j.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Od=j.button`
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
`,j8=j.div`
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
`,D8=j.div`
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
`,og=j.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,Ld=j.span`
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
`,N8=()=>{const{teams:t,players:e}=zt(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=Op(),c=M.useMemo(()=>I8(r,s,a,o),[r,s,a,o]),d=x=>{var S;return((S=e.find(P=>P.id===x))==null?void 0:S.name)??"?"},[h,f]=M.useState("rating"),m=x=>i.ratings[x],_=x=>{var S;return((S=t.find(P=>P.id===x))==null?void 0:S.name)||"?"},y=x=>{var S;return((S=t.find(P=>P.id===x))==null?void 0:S.color)||"#8a8a7c"},A=s.filter(x=>x.totalMatches>0||x.totalGoals>0),T=h==="rating"?[...A].sort((x,S)=>{var P,k;return(((P=m(S.playerId))==null?void 0:P.rating)??0)-(((k=m(x.playerId))==null?void 0:k.rating)??0)}):A,I=x=>x.split(" ").map(S=>S[0]).join("").slice(0,2),v=A.reduce((x,S)=>x+S.totalGoals,0),w=A.reduce((x,S)=>x+S.totalAssists,0),R=A.reduce((x,S)=>x+S.totalMatches,0),N=A.length,D=A.length>0?Math.round(A.reduce((x,S)=>x+S.winRate,0)/A.length):0,E=A.reduce((x,S)=>x+S.cleanSheets,0);return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsx(ws,{style:{margin:0},children:"Статистика гравців"}),l.jsx(Vp,{})]}),l.jsx(w8,{awards:c,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),A.length>0&&l.jsxs(R8,{children:[l.jsxs(Xo,{$variant:"primary",children:[l.jsx("div",{className:"stat-value",children:v}),l.jsx("div",{className:"stat-label",children:"Голів"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:w}),l.jsx("div",{className:"stat-label",children:"Асистів"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:R}),l.jsx("div",{className:"stat-label",children:"Ігор"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:N}),l.jsx("div",{className:"stat-label",children:"Гравців"})]}),l.jsxs(Xo,{children:[l.jsxs("div",{className:"stat-value",children:[D,"%"]}),l.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:E}),l.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),l.jsxs(ye,{children:[l.jsxs(k8,{children:[l.jsx(Od,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),l.jsx(Od,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),l.jsxs(Od,{$active:h==="results",onClick:()=>f("results"),children:[l.jsx("span",{className:"full",children:"Результати"}),l.jsx("span",{className:"short",children:"В-Н-П"})]}),l.jsxs(Od,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[l.jsx("span",{className:"full",children:"Коефіцієнти"}),l.jsx("span",{className:"short",children:"Середні"})]})]}),A.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає статистики"}),l.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):l.jsx(ji,{children:l.jsxs(P8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{className:"rank",style:{width:"50px"},children:"#"}),l.jsx(pe,{children:"Гравець"}),h==="rating"&&l.jsxs(l.Fragment,{children:[l.jsx(pe,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),l.jsx(pe,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),l.jsx(pe,{style:{textAlign:"center"},children:"Пік"}),l.jsx(pe,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(pe,{style:{textAlign:"center"},children:"Голи"}),l.jsx(pe,{style:{textAlign:"center"},children:"Пас"}),l.jsx(pe,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),l.jsx(pe,{style:{textAlign:"center"},children:"Ігор"}),l.jsx(pe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(pe,{className:"wide",children:"По командах"})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(pe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(pe,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),l.jsx(pe,{style:{textAlign:"center"},children:"Очки"}),l.jsx(pe,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(pe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(pe,{style:{textAlign:"center"},children:"Г/день"}),l.jsx(pe,{style:{textAlign:"center"},children:"Оч/гра"}),l.jsx(pe,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),l.jsx("tbody",{children:T.map((x,S)=>l.jsxs(Di,{children:[l.jsx(he,{className:"rank",children:l.jsx(S8,{$rank:S+1,children:S+1})}),l.jsx(he,{children:l.jsxs(A8,{children:[l.jsx(b8,{className:"avatar",$rank:S+1,children:I(x.playerName)}),l.jsxs("div",{children:[l.jsx(C8,{className:"name",children:l.jsx(jr,{playerId:x.playerId,children:l.jsx(al,{name:x.playerName})})}),l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[x.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const P=m(x.playerId);return P?l.jsxs(l.Fragment,{children:[l.jsxs(he,{style:{textAlign:"center"},children:[l.jsx(Bn,{$variant:"goals",children:P.rating}),P.provisional&&l.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$size:"sm",$variant:P.lastChange>0?"wins":P.lastChange<0?"losses":"default",children:P.lastChange>0?`▲ ${P.lastChange}`:P.lastChange<0?`▼ ${-P.lastChange}`:"—"})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$size:"sm",children:P.peak})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$variant:"matches",$size:"sm",children:x.totalMatches})})]}):l.jsxs(l.Fragment,{children:[l.jsx(he,{style:{textAlign:"center"},children:l.jsx(QE,{children:"—"})}),l.jsx(he,{}),l.jsx(he,{}),l.jsx(he,{style:{textAlign:"center"},children:x.totalMatches})]})})(),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$variant:"goals",children:x.totalGoals})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{children:x.totalAssists})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$variant:"wins",children:x.goalContributions})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$variant:"matches",children:x.totalMatches})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerMatch,children:x.goalsPerMatch.toFixed(2)})}),l.jsx(he,{className:"wide",children:l.jsx(T8,{children:Object.entries(x.goalsByTeam).length>0?Object.entries(x.goalsByTeam).map(([P,k])=>l.jsxs(jR,{$color:y(P),children:[_(P),": ",k]},P)):l.jsx(QE,{children:"—"})})})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(he,{style:{textAlign:"center"},children:l.jsxs(D8,{title:`${x.wins} перемог, ${x.draws} нічиїх, ${x.losses} поразок`,children:[l.jsx(og,{$type:"win",children:x.wins}),l.jsx(og,{$type:"draw",children:x.draws}),l.jsx(og,{$type:"loss",children:x.losses})]})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsxs("div",{children:[l.jsxs(Bn,{$variant:x.winRate>=50?"wins":"default",$size:"sm",children:[x.winRate,"%"]}),l.jsx(j8,{$value:x.winRate,$color:x.winRate>=50?"#fffce1":"#8a8a7c"})]})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{$variant:"goals",children:x.points})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Bn,{children:x.cleanSheets})})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerMatch,children:x.goalsPerMatch.toFixed(2)})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerGameDay,children:x.goalsPerGameDay.toFixed(2)})}),l.jsx(he,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.pointsPerMatch,children:x.pointsPerMatch.toFixed(2)})}),l.jsxs(he,{style:{textAlign:"center"},children:[l.jsxs(Bn,{$variant:x.goalDifference>0?"wins":x.goalDifference<0?"losses":"default",children:[x.goalDifference>0?"+":"",x.goalDifference]}),l.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[x.teamGoalsFor,":",x.teamGoalsAgainst]})]})]})]},x.playerId))})]})})]})]})},$8=[3,5,10],M8=j.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,V8=j.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,O8=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,L8=j.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,F8=j.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,z8=j.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,U8=j.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,B8=j.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,G8=j.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,W8=j.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,H8=j.th`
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
`,XR=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),YE=(t,e)=>{const n=XR(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},q8=(t,e)=>XR(t,e)>.45?"#0e100f":"#fffce1",ag=j.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,K8=j.div`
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
`,Q8=j.div`
  @media (min-width: 768px) {
    display: none;
  }
`,Y8=j.div`
  @media (max-width: 767px) {
    display: none;
  }
`,JE=j.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,J8=j.div`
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
`,Fd=t=>`${Math.round(t*100)}%`,X8=()=>{const{players:t}=zt(),{chemistry:e,playerStats:n}=Op(),[r,s]=M.useState(3),i=T=>{var I;return((I=t.find(v=>v.id===T))==null?void 0:I.name)??"?"},o=M.useMemo(()=>SR(e,r),[e,r]),a=o.slice(0,5),c=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(T=>T.totalMatches>0).sort((T,I)=>I.totalMatches-T.totalMatches).map(T=>T.playerId),[h,f]=M.useState(""),m=h||d[0]||"",_=m?TR(e,m,r):[],y=xR(n),A=T=>l.jsxs(L8,{children:[l.jsxs(F8,{children:[l.jsx(jr,{playerId:T.a,children:i(T.a)})," + ",l.jsx(jr,{playerId:T.b,children:i(T.b)}),l.jsxs(z8,{children:[T.record.matches," матчів разом · ",T.record.wins,"В ",T.record.draws,"Н ",T.record.losses,"П"]})]}),l.jsx(U8,{$value:cr(T.record)-y+.5,title:"Відсоток перемог разом",children:Fd(cr(T.record))})]},`${T.a}-${T.b}`);return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsx(ws,{style:{margin:0},children:"Дуети"}),l.jsx(Vp,{})]}),l.jsx(ye,{children:l.jsxs(M8,{children:["Мінімум матчів разом:",$8.map(T=>l.jsxs(V8,{$active:r===T,onClick:()=>s(T),children:[T,"+"]},T))]})}),o.length===0?l.jsx(ye,{children:l.jsxs(Ht,{children:[l.jsx("p",{children:"Замало даних"}),l.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):l.jsxs(O8,{children:[l.jsxs(ye,{children:[l.jsx(Me,{children:"Найкращі зв'язки"}),a.map(A)]}),c.length>0&&l.jsxs(ye,{children:[l.jsx(Me,{children:"Не складається"}),c.map(A)]})]}),d.length>1&&l.jsx(Q8,{children:l.jsxs(ye,{children:[l.jsx(Me,{children:"З ким виграє"}),l.jsx(ln,{"aria-label":"Гравець",value:m,onChange:T=>f(T.target.value),style:{marginBottom:12},children:d.map(T=>l.jsx("option",{value:T,children:i(T)},T))}),_.length===0?l.jsxs(JE,{children:["Немає партнерів з ",r,"+ матчами разом"]}):_.map(T=>{const I=cr(T.together);return l.jsxs(J8,{children:[l.jsxs("div",{className:"who",children:[l.jsx(jr,{playerId:T.otherId,children:l.jsx(al,{name:i(T.otherId)})}),l.jsxs("span",{className:"meta",children:[T.together.matches," матчів · ",T.together.wins,"В ",T.together.draws,"Н ",T.together.losses,"П"]})]}),l.jsx("span",{className:"bar","aria-hidden":"true",children:l.jsx("span",{style:{width:`${Math.round(I*100)}%`,background:YE(I,y)}})}),l.jsx("span",{className:"rate",children:Fd(I)})]},T.otherId)}),l.jsxs(JE,{children:["Середнє по лізі ",Fd(y),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&l.jsx(Y8,{children:l.jsxs(ye,{children:[l.jsx(Me,{children:"Карта: % перемог разом"}),l.jsx(B8,{children:l.jsxs(G8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),d.map(T=>l.jsx(H8,{children:l.jsx("span",{children:i(T)})},T))]})}),l.jsx("tbody",{children:d.map(T=>l.jsxs("tr",{children:[l.jsx(W8,{children:l.jsx(jr,{playerId:T,children:l.jsx(al,{name:i(T),align:"end"})})}),d.map(I=>{var w;if(T===I)return l.jsx(ag,{},I);const v=(w=ER(e,T,I))==null?void 0:w.together;return!v||v.matches<r?l.jsx(ag,{title:`${i(T)} + ${i(I)}: ${(v==null?void 0:v.matches)??0} матчів`,children:"·"},I):l.jsx(ag,{$bg:YE(cr(v),y),$ink:q8(cr(v),y),title:`${i(T)} + ${i(I)}: ${v.wins}В ${v.draws}Н ${v.losses}П (${v.matches} матчів)`,children:Math.round(cr(v)*100)},I)})]},T))})]})}),l.jsxs(K8,{children:["гірше ",l.jsx("span",{className:"bar"})," краще · середнє по лізі ",Fd(y)," · «·» — менше ",r," ","матчів разом"]})]})})]})},Et={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},ZR=(t=600)=>{const e=M.useRef(null),[n,r]=M.useState(t);return M.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var c;const a=(c=o[0])==null?void 0:c.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},ek=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},zf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),tk=j.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,nk=j.div`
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
`,zd=j.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,Z8=j.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,lg=200,Pn={top:16,right:44,bottom:26,left:40},eU=({points:t})=>{const{ref:e,width:n}=ZR(),[r,s]=M.useState(null),i=[{gameDayId:"start",date:"",rating:cn},...t],o=i.map(w=>w.rating),a=ek(Math.min(...o),Math.max(...o)),c=a[0],d=a[a.length-1],h=Math.max(n-Pn.left-Pn.right,10),f=lg-Pn.top-Pn.bottom,m=w=>Pn.left+(i.length===1?h/2:w/(i.length-1)*h),_=w=>Pn.top+f-(w-c)/(d-c||1)*f,y=i.map((w,R)=>`${R===0?"M":"L"}${m(R)},${_(w.rating)}`).join(" "),A=`${y} L${m(i.length-1)},${_(c)} L${m(0)},${_(c)} Z`,T=w=>{const R=w.currentTarget.getBoundingClientRect(),N=w.clientX-R.left,D=Math.round(N/R.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,D)))},I=i[i.length-1],v=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return l.jsxs(tk,{ref:e,children:[l.jsxs("svg",{width:n,height:lg,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(w=>l.jsxs("g",{children:[l.jsx("line",{x1:Pn.left,x2:Pn.left+h,y1:_(w),y2:_(w),stroke:Et.grid,strokeWidth:1}),l.jsx("text",{x:Pn.left-8,y:_(w),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Et.axisText,children:w})]},w)),i.map((w,R)=>R>0&&(R-1)%v===0?l.jsx("text",{x:m(R),y:lg-6,textAnchor:"middle",fontSize:11,fill:Et.axisText,children:zf(w.date)},w.gameDayId):null),l.jsx("path",{d:A,fill:Et.line,opacity:.1}),l.jsx("path",{d:y,fill:"none",stroke:Et.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),l.jsx("circle",{cx:m(i.length-1),cy:_(I.rating),r:5,fill:Et.line,stroke:Et.surface,strokeWidth:2}),l.jsx("text",{x:m(i.length-1)+10,y:_(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:I.rating}),r!==null&&l.jsxs("g",{pointerEvents:"none",children:[l.jsx("line",{x1:m(r),x2:m(r),y1:Pn.top,y2:Pn.top+f,stroke:Et.axisText,strokeWidth:1}),l.jsx("circle",{cx:m(r),cy:_(i[r].rating),r:5,fill:Et.line,stroke:Et.surface,strokeWidth:2})]}),l.jsx("rect",{x:Pn.left,y:Pn.top,width:h,height:f,fill:"transparent",onPointerMove:T,onPointerDown:T,onPointerLeave:()=>s(null)})]}),r!==null&&l.jsxs(nk,{$x:m(r),$y:_(i[r].rating),$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:r===0?"Старт":zf(i[r].date)}),l.jsxs("div",{children:[l.jsx("strong",{children:i[r].rating}),r>0&&l.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},cg=180,nr={top:16,right:8,bottom:26,left:32},tU=2,XE=4,ZE=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},nU=({days:t})=>{const{ref:e,width:n}=ZR(),[r,s]=M.useState(null),i=Math.max(1,...t.map(T=>T.goals+T.assists)),o=ek(0,i,3),a=o[o.length-1],c=Math.max(n-nr.left-nr.right,10),d=cg-nr.top-nr.bottom,h=c/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=T=>nr.left+h*T+h/2,_=T=>T/a*d,y=nr.top+d,A=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(c/60))));return l.jsxs(tk,{ref:e,children:[l.jsxs(Z8,{children:[l.jsxs("span",{children:[l.jsx(zd,{$color:Et.goals}),"Голи"]}),l.jsxs("span",{children:[l.jsx(zd,{$color:Et.assists}),"Асисти"]})]}),l.jsxs("svg",{width:n,height:cg,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(T=>l.jsxs("g",{children:[l.jsx("line",{x1:nr.left,x2:nr.left+c,y1:y-_(T),y2:y-_(T),stroke:Et.grid,strokeWidth:1}),l.jsx("text",{x:nr.left-8,y:y-_(T),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Et.axisText,children:T})]},T)),t.map((T,I)=>{const v=m(I)-f/2,w=_(T.goals),R=_(T.assists),N=T.assists===0;return l.jsxs("g",{opacity:r===null||r===I?1:.5,children:[w>0&&(N?l.jsx("path",{d:ZE(v,y-w,f,w,XE),fill:Et.goals}):l.jsx("rect",{x:v,y:y-w,width:f,height:w,fill:Et.goals})),R>0&&l.jsx("path",{d:ZE(v,y-w-R-(w>0?tU:0),f,R,XE),fill:Et.assists}),I%A===0&&l.jsx("text",{x:m(I),y:cg-6,textAnchor:"middle",fontSize:11,fill:Et.axisText,children:zf(T.date)}),l.jsx("rect",{x:nr.left+h*I,y:nr.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},T.gameDayId)})]}),r!==null&&l.jsxs(nk,{$x:m(r),$y:y-_(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:zf(t[r].date)}),l.jsxs("div",{children:[l.jsx(zd,{$color:Et.goals}),"Голи: ",l.jsx("strong",{children:t[r].goals})]}),l.jsxs("div",{children:[l.jsx(zd,{$color:Et.assists}),"Асисти: ",l.jsx("strong",{children:t[r].assists})]})]})]})},Ud=3,rU=j(ye)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,sU=j.div`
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
`,iU=j.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,oU=j.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,aU=j.div`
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
`,lU=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,zr=j.div`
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
`,cU=j.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,uU=j.span`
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
`,eT=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,dU=j.div`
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
`,Bd=j.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,hU=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,fU=j.div`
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
`,Gd=j.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,pU=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Wd=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),mU=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,gU=()=>{const{id:t=""}=sp(),e=Ai(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:c}=zt(),{byDay:d}=GR(s),h=M.useMemo(()=>$R(s,d,r).find(G=>G.playerId===t),[s,d,r,t]),f=n.find(G=>G.id===t),m=c().find(G=>G.playerId===t),_=i.ratings[t],y=i.history[t]??[],A=G=>{var se;return((se=n.find(ae=>ae.id===G))==null?void 0:se.name)??"?"},T=G=>r.find(se=>se.id===G),I=M.useMemo(()=>{const G=Object.values(i.ratings).sort((ae,Ve)=>Ve.rating-ae.rating),se=G.findIndex(ae=>ae.playerId===t);return se>=0?{place:se+1,of:G.length}:null},[i,t]),v=M.useMemo(()=>Al(s).filter(G=>G.playerId===t),[s,t]),w=v.slice(-10),R=M.useMemo(()=>{const G=new Map(y.map((se,ae)=>[se.gameDayId,{rating:se.rating,prev:ae>0?y[ae-1].rating:cn}]));return ki(s).map(se=>{const ae=P0(se).find(X=>X.playerId===t);if(!ae||ae.matches===0)return null;const Ve=Array.from(new Set(v.filter(X=>X.gameDay.id===se.id).map(X=>X.teamId))),H=G.get(se.id);return{day:se,s:ae,teamIds:Ve,rating:H==null?void 0:H.rating,change:H?H.rating-H.prev:void 0}}).filter(se=>se!==null)},[s,t,v,y]),N=R.map(G=>({gameDayId:G.day.id,date:G.day.date,goals:G.s.goals,assists:G.s.assists})),D=TR(o,t,Ud),E=hF(o,t,Ud),x=mF(a,t);if(!f)return l.jsx(nn,{children:l.jsxs(ye,{children:[l.jsx(Ht,{children:l.jsx("p",{children:"Гравця не знайдено"})}),l.jsx("div",{style:{textAlign:"center"},children:l.jsx(oe,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const S=(G,se)=>{const ae=G[se],Ve=cr(ae);return l.jsxs(dU,{children:[l.jsxs("div",{children:[l.jsx(jr,{playerId:G.otherId,children:A(G.otherId)}),l.jsxs("div",{className:"meta",children:[ae.matches," матчів · ",mU(ae)]})]}),l.jsxs("span",{className:"rate",children:[Math.round(Ve*100),"%"]})]},`${se}-${G.otherId}`)},P=D.slice(0,3),k=D.slice(Math.max(P.length,D.length-3)).reverse(),$=E.slice(0,3),C=E.slice(Math.max($.length,E.length-3)).reverse();return l.jsxs(nn,{children:[l.jsxs(rU,{children:[l.jsx(sU,{children:pU(f.name)}),l.jsxs("div",{children:[l.jsx(iU,{children:f.name}),l.jsxs(oU,{children:[m&&l.jsxs("span",{children:["📅 ",m.gameDaysPlayed," ігрових днів"]}),I&&l.jsxs("span",{children:["🏆 #",I.place," з ",I.of," у рейтингу"]}),m&&m.mvpCount>0&&l.jsxs("span",{children:["🏅 MVP ×",m.mvpCount]})]})]}),l.jsxs(aU,{children:[l.jsx("div",{className:"value",children:(_==null?void 0:_.rating)??cn}),l.jsxs("div",{className:"label",children:["⭐ Рейтинг",_!=null&&_.provisional?" · калібрування":"",_&&_.lastChange!==0&&l.jsxs(l.Fragment,{children:[" · ",_.lastChange>0?`▲${_.lastChange}`:`▼${-_.lastChange}`]})]})]})]}),m&&m.totalMatches>0?l.jsxs(l.Fragment,{children:[l.jsxs(lU,{children:[l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.totalMatches}),l.jsx("div",{className:"label",children:"Матчів"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.totalGoals}),l.jsx("div",{className:"label",children:"Голів"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.totalAssists}),l.jsx("div",{className:"label",children:"Асистів"})]}),h&&l.jsxs(zr,{title:`${h.winnerHits} з ${h.predictions} переможців вгадано`,children:[l.jsx("div",{className:"value",children:h.points}),l.jsx("div",{className:"label",children:"Очок за прогнози"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.goalContributions}),l.jsx("div",{className:"label",children:"Гол+пас"})]}),l.jsxs(zr,{children:[l.jsxs("div",{className:"value",children:[m.winRate,"%"]}),l.jsx("div",{className:"label",children:"Перемог"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.pointsPerMatch.toFixed(2)}),l.jsx("div",{className:"label",children:"Очок/матч"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:m.cleanSheets}),l.jsx("div",{className:"label",children:"Сухих"})]}),l.jsxs(zr,{children:[l.jsx("div",{className:"value",children:(_==null?void 0:_.peak)??cn}),l.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),l.jsxs(ye,{children:[l.jsxs(Me,{children:["Форма (останні ",w.length,")"]}),l.jsx(cU,{children:w.map(G=>{var se,ae;return l.jsx(uU,{$r:G.result,title:`${Wd(G.gameDay.date)}: ${((se=T(G.teamId))==null?void 0:se.name)??"?"} ${G.goalsFor}:${G.goalsAgainst} ${((ae=T(G.opponentTeamId))==null?void 0:ae.name)??"?"}`,children:G.result==="W"?"В":G.result==="L"?"П":"Н"},`${G.match.id}`)})})]}),l.jsxs(eT,{children:[l.jsxs(ye,{children:[l.jsx(Me,{children:"⭐ Рейтинг"}),y.length>0?l.jsx(eU,{points:y}):l.jsx(Gd,{children:"Ще немає даних"})]}),l.jsxs(ye,{children:[l.jsx(Me,{children:"Голи та асисти по днях"}),l.jsx(nU,{days:N})]})]}),l.jsxs(eT,{children:[l.jsxs(ye,{children:[l.jsx(Me,{children:"Партнери"}),D.length===0?l.jsxs(Gd,{children:["Потрібно хоча б ",Ud," матчі разом"]}):l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найкраще разом"}),P.map(G=>S(G,"together")),k.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Не складається"}),k.map(G=>S(G,"together"))]})]})]}),l.jsxs(ye,{children:[l.jsx(Me,{children:"Суперники"}),E.length===0?l.jsxs(Gd,{children:["Потрібно хоча б ",Ud," матчі один проти одного"]}):l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найзручніші"}),$.map(G=>S(G,"against")),C.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найнезручніші"}),C.map(G=>S(G,"against"))]})]})]})]}),x.length>0&&l.jsxs(ye,{children:[l.jsx(Me,{children:"Досягнення"}),l.jsx(hU,{children:x.map(G=>l.jsxs(fU,{title:G.def.description,children:[l.jsx("div",{className:"icon",children:G.def.icon}),l.jsxs("div",{className:"title",children:[G.def.title,G.def.repeatable&&G.count>1&&l.jsxs(Gd,{children:[" ×",G.count]})]}),l.jsx("div",{className:"desc",children:G.def.description}),l.jsx("div",{className:"desc",children:G.count>1?`Останнє: ${Wd(G.lastDate)}`:Wd(G.firstDate)})]},G.def.id))})]}),l.jsxs(ye,{children:[l.jsx(Me,{children:"Історія"}),l.jsx(ji,{children:l.jsxs(bl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{children:"День"}),l.jsx(pe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(pe,{style:{textAlign:"center"},title:"Голи",children:"Г"}),l.jsx(pe,{style:{textAlign:"center"},title:"Асисти",children:"А"}),l.jsx(pe,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),l.jsx("tbody",{children:[...R].reverse().map(G=>l.jsxs(Di,{children:[l.jsxs(he,{children:[l.jsx(sn,{to:`/game-day/${G.day.id}`,style:{color:"inherit",fontWeight:600},children:G.day.name}),G.day.mvpPlayerId===t&&" 🏅",l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[l.jsx("span",{children:Wd(G.day.date)}),G.teamIds.map(se=>{var ae,Ve;return l.jsxs("span",{style:{color:(ae=T(se))==null?void 0:ae.color,whiteSpace:"nowrap"},children:["● ",((Ve=T(se))==null?void 0:Ve.name)??"?"]},se)})]})]}),l.jsxs(he,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[G.s.wins,"/",G.s.draws,"/",G.s.losses]}),l.jsx(he,{style:{textAlign:"center"},children:G.s.goals||"—"}),l.jsx(he,{style:{textAlign:"center"},children:G.s.assists||"—"}),l.jsxs(he,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[G.rating??"—",G.change!==void 0&&G.change!==0&&l.jsx("div",{style:{fontSize:"12px",color:G.change>0?"#fffce1":"#ff8a7a"},children:G.change>0?`+${G.change}`:G.change})]})]},G.day.id))})]})})]})]}):l.jsx(ye,{children:l.jsx(Ht,{children:l.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),l.jsx("div",{children:l.jsx(oe,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},yU=j.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,ug=j.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,Zs=j.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,xU=j.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,Ca=j.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,z0=j(bl)`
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
`,nx=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),vU=()=>{const{user:t}=xr(),{players:e}=zt(),[n,r]=M.useState(null),[s,i]=M.useState(new Set),[o,a]=M.useState(null);M.useEffect(()=>{const y=kr(Js(Se,"users"),T=>r(T.docs.map(I=>({uid:I.id,...I.data()})).sort((I,v)=>I.displayName.localeCompare(v.displayName,"uk"))),T=>{console.error("Error loading users:",T),r([])}),A=kr(Js(Se,"admins"),T=>i(new Set(T.docs.map(I=>I.id))));return()=>{y(),A()}},[]);const c=async(y,A)=>{a(y);try{await A()}catch(T){console.error(T),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(y,A)=>c(y.uid,()=>Gn(Qe(Se,"users",y.uid),{playerId:A||TL()})),h=y=>{if(window.confirm(`Зробити ${y.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return c(y.uid,()=>ar(Qe(Se,"admins",y.uid),{email:y.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=y=>{if(window.confirm(`Забрати права адміністратора в ${y.displayName}?`))return c(y.uid,()=>ya(Qe(Se,"admins",y.uid)))};if(n===null)return l.jsx(Zs,{children:"Завантаження..."});const m=new Map(n.filter(y=>y.playerId).map(y=>[y.playerId,y])),_=y=>{var A;return(A=e.find(T=>T.id===y))==null?void 0:A.name};return l.jsxs(ye,{children:[l.jsxs(Me,{children:["Користувачі (",n.length,")"]}),l.jsx(Zs,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати не можна."}),n.length===0?l.jsx(Ht,{children:l.jsx("p",{children:"Ще ніхто не зареєструвався"})}):l.jsx(ji,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{children:"Користувач"}),l.jsx(pe,{children:"Гравець"}),l.jsx(pe,{children:"Роль"}),l.jsx(pe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:n.map(y=>{const A=s.has(y.uid),T=y.uid===(t==null?void 0:t.uid);return l.jsxs(Di,{children:[l.jsxs(he,{children:[l.jsx("strong",{children:y.displayName}),T&&l.jsx(Ca,{as:"span",children:" (ви)"}),l.jsx(Ca,{children:y.email??"—"})]}),l.jsxs(he,{children:[l.jsxs(ln,{"aria-label":`Гравець для ${y.displayName}`,value:y.playerId??"",disabled:o===y.uid,onChange:I=>d(y,I.target.value),style:{minWidth:"180px"},children:[l.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((I,v)=>I.name.localeCompare(v.name,"uk")).map(I=>{const v=m.get(I.id);return l.jsxs("option",{value:I.id,children:[I.name,v&&v.uid!==y.uid?` (вже: ${v.displayName})`:""]},I.id)})]}),y.playerId&&!_(y.playerId)&&l.jsx(Ca,{children:"Гравця видалено"})]}),l.jsx(he,{children:l.jsx(xU,{$admin:A,children:A?"⚙️ Адмін":"Гравець"})}),l.jsx(he,{style:{textAlign:"right"},children:A?l.jsx(oe,{$variant:"ghost",$size:"sm",disabled:T||o===y.uid,title:T?"Свої права забрати не можна":void 0,onClick:()=>f(y),children:"Забрати адміна"}):l.jsx(oe,{$variant:"secondary",$size:"sm",disabled:o===y.uid,onClick:()=>h(y),children:"Зробити адміном"})})]},y.uid)})})]})})]})},_U=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=zt(),[i,o]=M.useState(null),[a,c]=M.useState(""),[d,h]=M.useState(""),[f,m]=M.useState(""),_=e.map(D=>D.date).sort(),y=()=>{o(null),c(""),h(""),m("")},A=D=>{o(D.id),c(D.name),h(D.startDate),m(D.endDate)},T=D=>{c(String(D)),h(`${D}-01-01`),m(`${D}-12-31`)},I=()=>{_.length!==0&&(c(`${_[0].slice(0,4)}/${_[_.length-1].slice(2,4)}`),h(_[0]),m(_[_.length-1]))},v=t.filter(D=>D.id!==i&&d&&f&&D.startDate<=f&&d<=D.endDate),w=a.trim()&&d&&f&&d<=f,R=async()=>{if(!w)return;const D={name:a.trim(),startDate:d,endDate:f};i?await r(i,D):await n(D),y()},N=new Date().getFullYear();return l.jsxs(l.Fragment,{children:[l.jsxs(ye,{children:[l.jsx(Me,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),l.jsx(Zs,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),l.jsxs(vn,{style:{marginBottom:"16px"},children:[l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>T(N),children:[N," рік"]}),l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>T(N+1),children:[N+1," рік"]}),_.length>0&&l.jsx(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),l.jsxs(Rt,{children:[l.jsx(Tt,{children:"Назва"}),l.jsx(ns,{value:a,onChange:D=>c(D.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),l.jsxs(_u,{children:[l.jsxs(Rt,{style:{flex:1},children:[l.jsx(Tt,{children:"Початок"}),l.jsx(ns,{type:"date",value:d,onChange:D=>h(D.target.value)})]}),l.jsxs(Rt,{style:{flex:1},children:[l.jsx(Tt,{children:"Кінець"}),l.jsx(ns,{type:"date",value:f,onChange:D=>m(D.target.value)})]})]}),d&&f&&d>f&&l.jsx(Zs,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),v.length>0&&l.jsxs(Zs,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",v.map(D=>D.name).join(", ")]}),w&&l.jsxs(Zs,{children:["Ігрових днів у цьому діапазоні: ",tx(e,{startDate:d,endDate:f}).length]}),l.jsxs(vn,{children:[l.jsx(oe,{onClick:R,disabled:!w,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&l.jsx(oe,{$variant:"ghost",onClick:y,children:"Скасувати"})]})]}),l.jsxs(ye,{children:[l.jsxs(Me,{children:["Сезони (",t.length,")"]}),t.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Сезонів ще немає"}),l.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):l.jsx(ji,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{children:"Назва"}),l.jsx(pe,{children:"Дати"}),l.jsx(pe,{style:{textAlign:"center"},children:"Днів"}),l.jsx(pe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map(D=>l.jsxs(Di,{children:[l.jsx(he,{children:l.jsx("strong",{children:D.name})}),l.jsxs(he,{children:[nx(D.startDate)," — ",nx(D.endDate)]}),l.jsx(he,{style:{textAlign:"center"},children:tx(e,D).length}),l.jsx(he,{style:{textAlign:"right"},children:l.jsxs(vn,{style:{justifyContent:"flex-end"},children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>A(D),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${D.name}»? Ігрові дні залишаться.`)&&s(D.id),children:"✕"})]})})]},D.id))})]})})]})]})},wU=()=>{const{gameDays:t,teams:e}=zt(),n=Ai(),r=H3(t),s=t.filter(c=>c.matches.length>0),i=s.reduce((c,d)=>c+d.matches.length,0),o=r.reduce((c,d)=>c+d.report.incompleteMatches,0),a=c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(ye,{children:[l.jsx(Me,{children:"Неповні склади"}),l.jsxs(Zs,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?l.jsx(Ht,{children:l.jsx("p",{children:"🎉 Усі склади повні"})}):l.jsx(ji,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{children:"День"}),l.jsx(pe,{style:{textAlign:"center"},children:"Матчів без складу"}),l.jsx(pe,{children:"Чого бракує"}),l.jsx(pe,{style:{textAlign:"right"}})]})}),l.jsx("tbody",{children:r.map(({day:c,report:d})=>l.jsxs(Di,{children:[l.jsxs(he,{children:[l.jsx("strong",{children:c.name}),l.jsx(Ca,{children:nx(c.date)})]}),l.jsxs(he,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),l.jsxs(he,{children:[d.missingTeamIds.length>0&&l.jsxs(Ca,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&l.jsxs(Ca,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),l.jsx(he,{style:{textAlign:"right"},children:l.jsx(oe,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${c.id}/edit`),children:"✏️ Доповнити"})})]},c.id))})]})}),s.length>0&&l.jsxs(Zs,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},IU=()=>{const{isAdmin:t,isLoading:e}=xr(),n=Ai(),[r,s]=M.useState("users");return M.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?l.jsxs(nn,{children:[l.jsx(Ni,{children:l.jsx(ws,{style:{margin:0},children:"Адміністрування"})}),l.jsxs(yU,{children:[l.jsx(ug,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),l.jsx(ug,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),l.jsx(ug,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?l.jsx(vU,{}):r==="seasons"?l.jsx(_U,{}):l.jsx(wU,{})]}):null},EU=3,Lp=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Hd=Lp("гол","голи","голів"),qd=Lp("матч","матчі","матчів"),TU=Lp("день","дні","днів"),SU=Lp("асист","асисти","асистів"),AU=t=>String(t),rr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,EU),dg=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},bU=(t,e,n)=>{const r=ki(t),s=Al(r),i=[],o=[],a=[],c=[],d=[],h=[];r.forEach(y=>{const A={gameDayId:y.id,date:y.date},T=new Map,I=new Map;let v=0;y.matches.forEach(w=>{const R=`${e(w.team1Id)} ${w.score1}:${w.score2} ${e(w.team2Id)}`;i.push({...A,value:Math.abs(w.score1-w.score2),playerIds:[],detail:R}),o.push({...A,value:w.score1+w.score2,playerIds:[],detail:R}),v+=w.score1+w.score2;const N=new Map;w.goals.forEach(D=>{N.set(D.playerId,(N.get(D.playerId)??0)+1),T.set(D.playerId,(T.get(D.playerId)??0)+1),D.assistPlayerId&&I.set(D.assistPlayerId,(I.get(D.assistPlayerId)??0)+1)}),N.forEach((D,E)=>c.push({...A,value:D,playerIds:[E],detail:R}))}),a.push({...A,value:v,playerIds:[],detail:qd(y.matches.length)}),T.forEach((w,R)=>d.push({...A,value:w,playerIds:[R]})),I.forEach((w,R)=>h.push({...A,value:w,playerIds:[R]}))});const f=new Map,m=new Map;r.filter(y=>y.matches.length>0).forEach(y=>{const A=new Set(s.filter(T=>T.gameDay.id===y.id).map(T=>T.playerId));new Set([...f.keys(),...A]).forEach(T=>{var v;const I=A.has(T)?(f.get(T)??0)+1:0;f.set(T,I),I>(((v=m.get(T))==null?void 0:v.value)??0)&&m.set(T,{value:I,playerIds:[T],gameDayId:y.id,date:y.date})})});const _=Object.values(n.ratings).map(y=>{var T;const A=(T=n.history[y.playerId])==null?void 0:T.find(I=>I.rating===y.peak);return{value:y.peak,playerIds:[y.playerId],gameDayId:A==null?void 0:A.gameDayId,date:A==null?void 0:A.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:y=>`різниця ${y}`,entries:rr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Hd,entries:rr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Hd,entries:rr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Hd,entries:rr(c)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Hd,entries:rr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:SU,entries:rr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:qd,entries:rr(dg(s,y=>y.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:qd,entries:rr(dg(s,y=>y.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:qd,entries:rr(dg(s,y=>y.match.goals.some(A=>A.playerId===y.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:TU,entries:rr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:AU,entries:rr(_)}].filter(y=>y.entries.length>0)},PU=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,CU=j(ye)`
  margin: 0;
`,RU=j.div`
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
`,kU=j.div`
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
`,tT=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",jU=["🥇","🥈","🥉"],DU=()=>{const{players:t,teams:e}=zt(),{season:n,gameDays:r,elo:s}=Op(),i=M.useMemo(()=>bU(r,c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var c;return((c=t.find(d=>d.id===a))==null?void 0:c.name)??"?"};return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsxs(ws,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),l.jsx(Vp,{})]}),i.length===0?l.jsx(ye,{children:l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає рекордів"}),l.jsx("p",{children:"Зіграйте кілька матчів"})]})}):l.jsx(PU,{children:i.map(a=>l.jsxs(CU,{children:[l.jsxs(RU,{children:[l.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((c,d)=>l.jsxs(kU,{$first:d===0,children:[l.jsx("span",{className:"place",children:jU[d]}),l.jsxs("div",{className:"who",children:[c.playerIds.length>0?c.playerIds.map(h=>l.jsx(jr,{playerId:h,children:o(h)},h)):c.detail,l.jsxs("div",{className:"meta",children:[c.playerIds.length>0&&c.detail&&`${c.detail} · `,c.gameDayId?l.jsx(sn,{to:`/game-day/${c.gameDayId}`,children:tT(c.date)}):tT(c.date)]})]}),l.jsx("span",{className:"value",children:a.unit(c.value)})]},d))]},a.id))})]})};let Kd=null;const U0=()=>{if(Kd)return Kd;const t=window.AudioContext??window.webkitAudioContext;return t?(Kd=new t,Kd):null},hg=()=>{const t=U0();t&&t.state==="suspended"&&t.resume().catch(()=>{})},Vc=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),c=t.createGain();a.frequency.value=28,c.gain.value=70,a.connect(c).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},rk=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},NU=()=>{rk([200,120,200]);const t=U0();if(!t)return;const e=t.currentTime+.05;Vc(t,e,.15,880),Vc(t,e+.28,.15,880)},$U=()=>{rk([500,150,500,150,1200]);const t=U0();if(!t)return;const e=t.currentTime+.05;Vc(t,e,.35,2100,{trill:!0}),Vc(t,e+.5,.35,2100,{trill:!0}),Vc(t,e+1,1.2,2100,{trill:!0})},MU=[5,6,7,8,10,12,15],nT="futsal-league:live-duration",rT="futsal-league:live-rotation",sT="futsal-league:live-signals",VU=(t,e=250)=>{const[n,r]=M.useState(()=>Date.now());return M.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},OU=t=>{M.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},sk=Un`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,LU=j.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${sk} 1.2s ease-in-out infinite;
`,iT=j.div`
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
`,FU=j(ye)`
  text-align: center;
  padding: 24px 16px;
`,zU=j.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,oT=j.div`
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
`,UU=j.div`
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
`,BU=j.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&gn`
      animation: ${sk} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,GU=j.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Qd=j.button`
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
`,fg=j.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,WU=j.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,HU=j.div`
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
`,qU=j.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,KU=j.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,aT=j.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Yd=j.button`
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
`,lT=j.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,QU=j.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,YU=j.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,JU=()=>{const{id:t=""}=sp(),{getGameDay:e,teams:n,players:r,live:s}=zt(),{isAdmin:i}=xr(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,c=VU(!!a&&a.runningSince!==null);OU(!!a&&i);const[d,h]=M.useState(()=>{try{return localStorage.getItem(sT)!=="off"}catch{return!0}}),f=V=>{h(V),V&&hg();try{localStorage.setItem(sT,V?"on":"off")}catch{}};M.useEffect(()=>{if(i)return document.addEventListener("pointerdown",hg),()=>document.removeEventListener("pointerdown",hg)},[i]);const m=a?a.durationMin*6e4-Rh(a,c):null,_=M.useRef(null);M.useEffect(()=>{if(!a||m===null){_.current=null;return}const V=_.current;_.current={startedAt:a.startedAt,ms:m},!(!V||V.startedAt!==a.startedAt||!i||!d)&&sF(V.ms,m,a.durationMin).forEach(fe=>fe==="one-minute"?NU():$U())},[a,m,i,d]);const[y,A]=M.useState(null),[T,I]=M.useState(()=>{try{return localStorage.getItem(rT)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),v=V=>{I(V);try{localStorage.setItem(rT,V)}catch{}},[w,R]=M.useState(()=>{try{return Number(localStorage.getItem(nT))||7}catch{return 7}}),N=V=>n.find(fe=>fe.id===V),D=V=>{var fe;return((fe=N(V))==null?void 0:fe.name)??"?"},E=V=>{var fe;return((fe=N(V))==null?void 0:fe.color)??"#8a8a7c"},x=V=>{var fe;return((fe=r.find(we=>we.id===V))==null?void 0:fe.name)??"?"},S=M.useMemo(()=>{if(!o)return[];const V=n.filter(fe=>o.playerTeamAssignments.some(we=>we.teamId===fe.id)||o.matches.some(we=>we.team1Id===fe.id||we.team2Id===fe.id)).map(fe=>fe.id);return V.length>=2?V:n.map(fe=>fe.id)},[o,n]),P=o?Z5(o,S,T,D):null,[k,$]=M.useState(""),[C,G]=M.useState(""),se=(o==null?void 0:o.matches.length)??0;if(M.useEffect(()=>{P&&($(P.team1Id),G(P.team2Id))},[se,T,P==null?void 0:P.team1Id,P==null?void 0:P.team2Id]),!o)return l.jsx(nn,{children:l.jsx(ye,{children:l.jsx(Ht,{children:l.jsx("p",{children:"Ігровий день не знайдено"})})})});const ae=V=>{V.catch(()=>{})},Ve=()=>{if(!a){try{localStorage.setItem(nT,String(w))}catch{}ae(s.start(o.id,nF(k,C,w,Date.now())))}},H=(V,fe,we)=>{if(A(null),!a)return;const mt={id:Fs(),playerId:fe,teamId:V,minute:tF(a,Date.now()),...we?{assistPlayerId:we}:{}};ae(s.addGoal(o.id,mt,V===a.team1Id?1:2))},X=()=>{const V=a==null?void 0:a.goals[a.goals.length-1];!a||!V||ae(s.removeGoal(o.id,V,V.teamId===a.team1Id?1:2))},le=(V,fe)=>o.playerTeamAssignments.filter(we=>T0(o,we.playerId,V.startedAt)===fe).map(we=>r.find(mt=>mt.id===we.playerId)).filter(we=>!!we).sort((we,mt)=>we.name.localeCompare(mt.name,"uk")),_e=Sl(o.matches).slice(-5).reverse();if(!a)return l.jsxs(nn,{children:[l.jsxs(iT,{children:[l.jsxs("h1",{children:["🔴 Live · ",o.name]}),l.jsx(sn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?l.jsxs(ye,{children:[l.jsxs(Me,{children:["Наступний матч #",o.matches.length+1]}),l.jsx(fg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(sE).map(V=>l.jsx(lT,{role:"radio","aria-checked":T===V,$active:T===V,onClick:()=>v(V),children:sE[V]},V))}),P&&l.jsxs(QU,{children:["💡 ",P.reason]}),l.jsxs(_u,{style:{marginBottom:16},children:[l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsx(Tt,{children:"Команда 1"}),l.jsx(ln,{value:k,onChange:V=>$(V.target.value),"aria-label":"Команда 1",children:n.map(V=>l.jsx("option",{value:V.id,children:V.name},V.id))})]}),l.jsxs(Rt,{style:{flex:1,margin:0},children:[l.jsx(Tt,{children:"Команда 2"}),l.jsx(ln,{value:C,onChange:V=>G(V.target.value),"aria-label":"Команда 2",children:n.filter(V=>V.id!==k).map(V=>l.jsx("option",{value:V.id,children:V.name},V.id))})]})]}),l.jsx(Tt,{children:"Тривалість, хв"}),l.jsx(fg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:MU.map(V=>l.jsx(lT,{$active:w===V,onClick:()=>R(V),children:V},V))}),l.jsx(Qd,{style:{width:"100%"},onClick:Ve,disabled:!k||!C||k===C,children:"Почати матч"})]}):l.jsx(ye,{children:l.jsxs(Ht,{children:[l.jsx("p",{children:"Зараз матч не йде"}),l.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),_e.length>0&&l.jsxs(ye,{children:[l.jsx(Me,{children:"Останні матчі"}),_e.map(V=>l.jsxs(YU,{children:[l.jsxs("span",{children:[D(V.team1Id)," — ",D(V.team2Id)]}),l.jsxs("strong",{children:[V.score1,":",V.score2]})]},V.id))]})]});const ue=Rh(a,c),Ke=a.durationMin*6e4-ue,Pe=Ke<0,He=a.runningSince===null;return l.jsxs(nn,{children:[l.jsxs(iT,{children:[l.jsxs("h1",{children:[l.jsx(LU,{}),"Матч #",o.matches.length+1]}),l.jsx(sn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),l.jsxs(FU,{children:[l.jsxs(zU,{children:[l.jsx(oT,{$color:E(a.team1Id),children:D(a.team1Id)}),l.jsxs(UU,{"aria-live":"polite",children:[a.score1,l.jsx("span",{children:":"}),a.score2]}),l.jsx(oT,{$color:E(a.team2Id),children:D(a.team2Id)})]}),l.jsxs(BU,{$over:Pe,$paused:He,"aria-label":"Час матчу",children:[Jm(ue),l.jsxs("small",{children:[He?"⏸ пауза · ":"",Pe?`час вийшов · +${Jm(Ke)}`:`залишилось ${Jm(Ke)}`]})]}),i&&l.jsxs(l.Fragment,{children:[l.jsxs(GU,{children:[l.jsxs(Qd,{$color:E(a.team1Id),onClick:()=>A({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",D(a.team1Id)]}),l.jsxs(Qd,{$color:E(a.team2Id),onClick:()=>A({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",D(a.team2Id)]})]}),l.jsxs(fg,{children:[He?l.jsx(oe,{$variant:"secondary",onClick:()=>ae(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):l.jsx(oe,{$variant:"secondary",onClick:()=>ae(s.pause(o.id,Rh(a,Date.now()))),children:"⏸ Пауза"}),l.jsx(oe,{$variant:"ghost",disabled:a.goals.length===0,onClick:X,children:"↶ Скасувати гол"}),l.jsx(oe,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&l.jsxs(ye,{children:[l.jsx(Me,{children:"Голи"}),l.jsx(WU,{children:[...a.goals].reverse().map(V=>l.jsxs(HU,{$color:E(V.teamId),children:[l.jsxs("span",{className:"minute",children:[V.minute,"'"]}),l.jsxs("span",{children:["⚽ ",V.playerId?x(V.playerId):"Невідомий автор",V.assistPlayerId&&l.jsxs("span",{className:"assist",children:[" · 🅰️ ",x(V.assistPlayerId)]})]})]},V.id))})]}),i&&l.jsx(ye,{children:l.jsxs(XU,{children:[l.jsx(Qd,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&ae(s.finish(o.id,a)),children:"🏁 Завершити матч"}),l.jsx(oe,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&ae(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),y&&l.jsx(qU,{onClick:()=>A(null),children:l.jsxs(KU,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Гол",children:[y.step==="scorer"?l.jsxs(l.Fragment,{children:[l.jsxs(Me,{style:{marginBottom:0},children:["Хто забив за «",D(y.teamId),"»?"]}),l.jsxs(aT,{children:[le(a,y.teamId).map(V=>l.jsx(Yd,{onClick:()=>A({teamId:y.teamId,step:"assist",scorerId:V.id}),children:V.name},V.id)),l.jsx(Yd,{$muted:!0,onClick:()=>H(y.teamId,""),children:"Невідомо"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(Me,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",x(y.scorerId),"?"]}),l.jsxs(aT,{children:[le(a,y.teamId).filter(V=>V.id!==y.scorerId).map(V=>l.jsx(Yd,{onClick:()=>H(y.teamId,y.scorerId,V.id),children:V.name},V.id)),l.jsx(Yd,{$muted:!0,onClick:()=>H(y.teamId,y.scorerId),children:"Без асиста"})]})]}),l.jsx(oe,{$variant:"ghost",onClick:()=>A(null),style:{width:"100%"},children:"Скасувати"})]})})]})},XU=j.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,ZU=j.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({theme:t})=>t.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`,eB=j(bl)`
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
`,tB=()=>{const{players:t,teams:e}=zt(),{gameDays:n,season:r}=Op(),{byDay:s,loading:i}=GR(n),o=M.useMemo(()=>$R(n,s,e),[n,s,e]),a=c=>{var d;return((d=t.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(nn,{children:[l.jsxs(Ni,{children:[l.jsxs(ws,{children:["Прогнози",r?` · ${r.name}`:""]}),l.jsx(Vp,{})]}),l.jsxs(ZU,{children:["Перед ігровим днем гравці ліги вгадують, яка команда виграє день (",k0," очки) і хто стане бомбардиром дня (",j0," очки). Прогноз можна змінювати до кінця ",Hr,"-го матчу. Очки нараховуються, коли день завершився."]}),l.jsx(ye,{children:i?l.jsx("p",{style:{color:"#8a8a7c"},children:"Завантаження…"}):o.length===0?l.jsxs(Ht,{children:[l.jsx("p",{children:"Ще немає результатів"}),l.jsx("span",{children:"Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення."})]}):l.jsx(ji,{children:l.jsxs(eB,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(pe,{children:"#"}),l.jsx(pe,{children:"Гравець"}),l.jsx(pe,{title:"Очки",children:"О"}),l.jsx(pe,{title:"Скільки разів вгадав переможця дня",children:"Перем."}),l.jsx(pe,{title:"Скільки разів вгадав бомбардира",children:"Бомб."}),l.jsx(pe,{title:"Прогнозів зроблено",children:"Прогн."}),l.jsx(pe,{title:"Найдовша серія вгаданих переможців",children:"Серія"})]})}),l.jsx("tbody",{children:o.map((c,d)=>l.jsxs(Di,{children:[l.jsx(he,{children:d+1}),l.jsx(he,{children:l.jsx(jr,{playerId:c.playerId,children:l.jsx(al,{name:a(c.playerId)})})}),l.jsx(he,{className:"points",children:c.points}),l.jsx(he,{children:c.winnerHits}),l.jsx(he,{children:c.scorerHits}),l.jsx(he,{children:c.predictions}),l.jsx(he,{children:c.bestStreak})]},c.playerId))})]})})})]})},nB=Un`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,rB=j.div`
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
    animation: ${nB} 1.6s ease-in-out infinite;
  }
`,sB=j.footer`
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
`,iB=j.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${R0}px + env(safe-area-inset-bottom, 0px));
  }
`,oB=()=>{const{pathname:t}=Do(),e=RD();return M.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},aB=()=>{const{isLoading:t}=zt();return t?l.jsxs(rB,{children:[l.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):l.jsxs(tN,{basename:"/futsal-league",children:[l.jsx(oB,{}),l.jsx(p3,{}),l.jsx(iB,{children:l.jsxs(KD,{children:[l.jsx(on,{path:"/",element:l.jsx(B3,{})}),l.jsx(on,{path:"/game-day/new",element:l.jsx(jE,{})}),l.jsx(on,{path:"/game-day/:id",element:l.jsx(X9,{})}),l.jsx(on,{path:"/game-day/:id/edit",element:l.jsx(jE,{})}),l.jsx(on,{path:"/game-day/:id/live",element:l.jsx(JU,{})}),l.jsx(on,{path:"/players",element:l.jsx(o8,{})}),l.jsx(on,{path:"/players/:id",element:l.jsx(gU,{})}),l.jsx(on,{path:"/teams",element:l.jsx(y8,{})}),l.jsx(on,{path:"/stats",element:l.jsx(N8,{})}),l.jsx(on,{path:"/duos",element:l.jsx(X8,{})}),l.jsx(on,{path:"/chemistry",element:l.jsx(HD,{to:"/duos",replace:!0})}),l.jsx(on,{path:"/admin",element:l.jsx(IU,{})}),l.jsx(on,{path:"/records",element:l.jsx(DU,{})}),l.jsx(on,{path:"/predictions",element:l.jsx(tB,{})})]})}),l.jsx(sB,{children:l.jsxs("div",{children:[l.jsx("span",{children:"Futsal League"}),l.jsx("span",{children:"{ Ліга друзів }"})]})}),l.jsx(NF,{})]})};function lB(){return l.jsxs(n$,{theme:EF,children:[l.jsx(IF,{}),l.jsx(_F,{children:l.jsx(xF,{children:l.jsx(aB,{})})})]})}pg.createRoot(document.getElementById("root")).render(l.jsx(un.StrictMode,{children:l.jsx(lB,{})}));
