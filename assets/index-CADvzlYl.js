function mR(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function gR(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var lE={exports:{}},yf={},cE={exports:{}},Te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ru=Symbol.for("react.element"),yR=Symbol.for("react.portal"),vR=Symbol.for("react.fragment"),_R=Symbol.for("react.strict_mode"),xR=Symbol.for("react.profiler"),wR=Symbol.for("react.provider"),IR=Symbol.for("react.context"),ER=Symbol.for("react.forward_ref"),TR=Symbol.for("react.suspense"),SR=Symbol.for("react.memo"),bR=Symbol.for("react.lazy"),F0=Symbol.iterator;function AR(t){return t===null||typeof t!="object"?null:(t=F0&&t[F0]||t["@@iterator"],typeof t=="function"?t:null)}var uE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dE=Object.assign,hE={};function Ha(t,e,n){this.props=t,this.context=e,this.refs=hE,this.updater=n||uE}Ha.prototype.isReactComponent={};Ha.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ha.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function fE(){}fE.prototype=Ha.prototype;function ky(t,e,n){this.props=t,this.context=e,this.refs=hE,this.updater=n||uE}var Dy=ky.prototype=new fE;Dy.constructor=ky;dE(Dy,Ha.prototype);Dy.isPureReactComponent=!0;var z0=Array.isArray,pE=Object.prototype.hasOwnProperty,jy={current:null},mE={key:!0,ref:!0,__self:!0,__source:!0};function gE(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)pE.call(e,r)&&!mE.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),d=0;d<a;d++)l[d]=arguments[d+2];s.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:ru,type:t,key:i,ref:o,props:s,_owner:jy.current}}function PR(t,e){return{$$typeof:ru,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function $y(t){return typeof t=="object"&&t!==null&&t.$$typeof===ru}function CR(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var U0=/\/+/g;function jp(t,e){return typeof t=="object"&&t!==null&&t.key!=null?CR(""+t.key):e.toString(36)}function Cd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ru:case yR:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+jp(o,0):r,z0(s)?(n="",t!=null&&(n=t.replace(U0,"$&/")+"/"),Cd(s,e,n,"",function(d){return d})):s!=null&&($y(s)&&(s=PR(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(U0,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",z0(t))for(var a=0;a<t.length;a++){i=t[a];var l=r+jp(i,a);o+=Cd(i,e,n,l,s)}else if(l=AR(t),typeof l=="function")for(t=l.call(t),a=0;!(i=t.next()).done;)i=i.value,l=r+jp(i,a++),o+=Cd(i,e,n,l,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Uu(t,e,n){if(t==null)return t;var r=[],s=0;return Cd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function RR(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var cn={current:null},Rd={transition:null},kR={ReactCurrentDispatcher:cn,ReactCurrentBatchConfig:Rd,ReactCurrentOwner:jy};function yE(){throw Error("act(...) is not supported in production builds of React.")}Te.Children={map:Uu,forEach:function(t,e,n){Uu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Uu(t,function(){e++}),e},toArray:function(t){return Uu(t,function(e){return e})||[]},only:function(t){if(!$y(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Te.Component=Ha;Te.Fragment=vR;Te.Profiler=xR;Te.PureComponent=ky;Te.StrictMode=_R;Te.Suspense=TR;Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=kR;Te.act=yE;Te.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=dE({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=jy.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)pE.call(e,l)&&!mE.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var d=0;d<l;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:ru,type:t.type,key:s,ref:i,props:r,_owner:o}};Te.createContext=function(t){return t={$$typeof:IR,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:wR,_context:t},t.Consumer=t};Te.createElement=gE;Te.createFactory=function(t){var e=gE.bind(null,t);return e.type=t,e};Te.createRef=function(){return{current:null}};Te.forwardRef=function(t){return{$$typeof:ER,render:t}};Te.isValidElement=$y;Te.lazy=function(t){return{$$typeof:bR,_payload:{_status:-1,_result:t},_init:RR}};Te.memo=function(t,e){return{$$typeof:SR,type:t,compare:e===void 0?null:e}};Te.startTransition=function(t){var e=Rd.transition;Rd.transition={};try{t()}finally{Rd.transition=e}};Te.unstable_act=yE;Te.useCallback=function(t,e){return cn.current.useCallback(t,e)};Te.useContext=function(t){return cn.current.useContext(t)};Te.useDebugValue=function(){};Te.useDeferredValue=function(t){return cn.current.useDeferredValue(t)};Te.useEffect=function(t,e){return cn.current.useEffect(t,e)};Te.useId=function(){return cn.current.useId()};Te.useImperativeHandle=function(t,e,n){return cn.current.useImperativeHandle(t,e,n)};Te.useInsertionEffect=function(t,e){return cn.current.useInsertionEffect(t,e)};Te.useLayoutEffect=function(t,e){return cn.current.useLayoutEffect(t,e)};Te.useMemo=function(t,e){return cn.current.useMemo(t,e)};Te.useReducer=function(t,e,n){return cn.current.useReducer(t,e,n)};Te.useRef=function(t){return cn.current.useRef(t)};Te.useState=function(t){return cn.current.useState(t)};Te.useSyncExternalStore=function(t,e,n){return cn.current.useSyncExternalStore(t,e,n)};Te.useTransition=function(){return cn.current.useTransition()};Te.version="18.3.1";cE.exports=Te;var V=cE.exports;const sn=gR(V),DR=mR({__proto__:null,default:sn},[V]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jR=V,$R=Symbol.for("react.element"),NR=Symbol.for("react.fragment"),VR=Object.prototype.hasOwnProperty,MR=jR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,OR={key:!0,ref:!0,__self:!0,__source:!0};function vE(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)VR.call(e,r)&&!OR.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:$R,type:t,key:i,ref:o,props:s,_owner:MR.current}}yf.Fragment=NR;yf.jsx=vE;yf.jsxs=vE;lE.exports=yf;var u=lE.exports,Um={},_E={exports:{}},Vn={},xE={exports:{}},wE={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(K,ne){var re=K.length;K.push(ne);e:for(;0<re;){var ve=re-1>>>1,de=K[ve];if(0<s(de,ne))K[ve]=ne,K[re]=de,re=ve;else break e}}function n(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var ne=K[0],re=K.pop();if(re!==ne){K[0]=re;e:for(var ve=0,de=K.length,U=de>>>1;ve<U;){var q=2*(ve+1)-1,be=K[q],_e=q+1,Ue=K[_e];if(0>s(be,re))_e<de&&0>s(Ue,be)?(K[ve]=Ue,K[_e]=re,ve=_e):(K[ve]=be,K[q]=re,ve=q);else if(_e<de&&0>s(Ue,re))K[ve]=Ue,K[_e]=re,ve=_e;else break e}}return ne}function s(K,ne){var re=K.sortIndex-ne.sortIndex;return re!==0?re:K.id-ne.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],d=[],h=1,f=null,m=3,y=!1,_=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,w=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(K){for(var ne=n(d);ne!==null;){if(ne.callback===null)r(d);else if(ne.startTime<=K)r(d),ne.sortIndex=ne.expirationTime,e(l,ne);else break;ne=n(d)}}function j(K){if(S=!1,x(K),!_)if(n(l)!==null)_=!0,Ie(D);else{var ne=n(d);ne!==null&&Le(j,ne.startTime-K)}}function D(K,ne){_=!1,S&&(S=!1,I(v),v=-1),y=!0;var re=m;try{for(x(ne),f=n(l);f!==null&&(!(f.expirationTime>ne)||K&&!k());){var ve=f.callback;if(typeof ve=="function"){f.callback=null,m=f.priorityLevel;var de=ve(f.expirationTime<=ne);ne=t.unstable_now(),typeof de=="function"?f.callback=de:f===n(l)&&r(l),x(ne)}else r(l);f=n(l)}if(f!==null)var U=!0;else{var q=n(d);q!==null&&Le(j,q.startTime-ne),U=!1}return U}finally{f=null,m=re,y=!1}}var N=!1,E=null,v=-1,T=5,C=-1;function k(){return!(t.unstable_now()-C<T)}function P(){if(E!==null){var K=t.unstable_now();C=K;var ne=!0;try{ne=E(!0,K)}finally{ne?R():(N=!1,E=null)}}else N=!1}var R;if(typeof w=="function")R=function(){w(P)};else if(typeof MessageChannel<"u"){var J=new MessageChannel,me=J.port2;J.port1.onmessage=P,R=function(){me.postMessage(null)}}else R=function(){A(P,0)};function Ie(K){E=K,N||(N=!0,R())}function Le(K,ne){v=A(function(){K(t.unstable_now())},ne)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(K){K.callback=null},t.unstable_continueExecution=function(){_||y||(_=!0,Ie(D))},t.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<K?Math.floor(1e3/K):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(K){switch(m){case 1:case 2:case 3:var ne=3;break;default:ne=m}var re=m;m=ne;try{return K()}finally{m=re}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(K,ne){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var re=m;m=K;try{return ne()}finally{m=re}},t.unstable_scheduleCallback=function(K,ne,re){var ve=t.unstable_now();switch(typeof re=="object"&&re!==null?(re=re.delay,re=typeof re=="number"&&0<re?ve+re:ve):re=ve,K){case 1:var de=-1;break;case 2:de=250;break;case 5:de=1073741823;break;case 4:de=1e4;break;default:de=5e3}return de=re+de,K={id:h++,callback:ne,priorityLevel:K,startTime:re,expirationTime:de,sortIndex:-1},re>ve?(K.sortIndex=re,e(d,K),n(l)===null&&K===n(d)&&(S?(I(v),v=-1):S=!0,Le(j,re-ve))):(K.sortIndex=de,e(l,K),_||y||(_=!0,Ie(D))),K},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(K){var ne=m;return function(){var re=m;m=ne;try{return K.apply(this,arguments)}finally{m=re}}}})(wE);xE.exports=wE;var LR=xE.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var FR=V,$n=LR;function H(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var IE=new Set,_c={};function go(t,e){ma(t,e),ma(t+"Capture",e)}function ma(t,e){for(_c[t]=e,t=0;t<e.length;t++)IE.add(e[t])}var Kr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bm=Object.prototype.hasOwnProperty,zR=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,B0={},G0={};function UR(t){return Bm.call(G0,t)?!0:Bm.call(B0,t)?!1:zR.test(t)?G0[t]=!0:(B0[t]=!0,!1)}function BR(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function GR(t,e,n,r){if(e===null||typeof e>"u"||BR(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function un(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Gt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Gt[t]=new un(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Gt[e]=new un(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Gt[t]=new un(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Gt[t]=new un(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Gt[t]=new un(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Gt[t]=new un(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Gt[t]=new un(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Gt[t]=new un(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Gt[t]=new un(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ny=/[\-:]([a-z])/g;function Vy(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ny,Vy);Gt[e]=new un(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ny,Vy);Gt[e]=new un(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ny,Vy);Gt[e]=new un(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Gt[t]=new un(t,1,!1,t.toLowerCase(),null,!1,!1)});Gt.xlinkHref=new un("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Gt[t]=new un(t,1,!1,t.toLowerCase(),null,!0,!0)});function My(t,e,n,r){var s=Gt.hasOwnProperty(e)?Gt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(GR(e,n,s,r)&&(n=null),r||s===null?UR(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var rs=FR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Bu=Symbol.for("react.element"),Uo=Symbol.for("react.portal"),Bo=Symbol.for("react.fragment"),Oy=Symbol.for("react.strict_mode"),Gm=Symbol.for("react.profiler"),EE=Symbol.for("react.provider"),TE=Symbol.for("react.context"),Ly=Symbol.for("react.forward_ref"),Wm=Symbol.for("react.suspense"),Hm=Symbol.for("react.suspense_list"),Fy=Symbol.for("react.memo"),Ss=Symbol.for("react.lazy"),SE=Symbol.for("react.offscreen"),W0=Symbol.iterator;function Sl(t){return t===null||typeof t!="object"?null:(t=W0&&t[W0]||t["@@iterator"],typeof t=="function"?t:null)}var at=Object.assign,$p;function Ll(t){if($p===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);$p=e&&e[1]||""}return`
`+$p+t}var Np=!1;function Vp(t,e){if(!t||Np)return"";Np=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var l=`
`+s[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Np=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Ll(t):""}function WR(t){switch(t.tag){case 5:return Ll(t.type);case 16:return Ll("Lazy");case 13:return Ll("Suspense");case 19:return Ll("SuspenseList");case 0:case 2:case 15:return t=Vp(t.type,!1),t;case 11:return t=Vp(t.type.render,!1),t;case 1:return t=Vp(t.type,!0),t;default:return""}}function qm(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bo:return"Fragment";case Uo:return"Portal";case Gm:return"Profiler";case Oy:return"StrictMode";case Wm:return"Suspense";case Hm:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case TE:return(t.displayName||"Context")+".Consumer";case EE:return(t._context.displayName||"Context")+".Provider";case Ly:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Fy:return e=t.displayName||null,e!==null?e:qm(t.type)||"Memo";case Ss:e=t._payload,t=t._init;try{return qm(t(e))}catch{}}return null}function HR(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return qm(e);case 8:return e===Oy?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function si(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function bE(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function qR(t){var e=bE(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Gu(t){t._valueTracker||(t._valueTracker=qR(t))}function AE(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=bE(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function lh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Km(t,e){var n=e.checked;return at({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function H0(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=si(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function PE(t,e){e=e.checked,e!=null&&My(t,"checked",e,!1)}function Qm(t,e){PE(t,e);var n=si(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Ym(t,e.type,n):e.hasOwnProperty("defaultValue")&&Ym(t,e.type,si(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function q0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Ym(t,e,n){(e!=="number"||lh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Fl=Array.isArray;function na(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+si(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Xm(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(H(91));return at({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function K0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(H(92));if(Fl(n)){if(1<n.length)throw Error(H(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:si(n)}}function CE(t,e){var n=si(e.value),r=si(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Q0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function RE(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Jm(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?RE(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Wu,kE=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Wu=Wu||document.createElement("div"),Wu.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Wu.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function xc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Jl={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},KR=["Webkit","ms","Moz","O"];Object.keys(Jl).forEach(function(t){KR.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Jl[e]=Jl[t]})});function DE(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Jl.hasOwnProperty(t)&&Jl[t]?(""+e).trim():e+"px"}function jE(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=DE(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var QR=at({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Zm(t,e){if(e){if(QR[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(H(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(H(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(H(61))}if(e.style!=null&&typeof e.style!="object")throw Error(H(62))}}function eg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var tg=null;function zy(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ng=null,ra=null,sa=null;function Y0(t){if(t=ou(t)){if(typeof ng!="function")throw Error(H(280));var e=t.stateNode;e&&(e=If(e),ng(t.stateNode,t.type,e))}}function $E(t){ra?sa?sa.push(t):sa=[t]:ra=t}function NE(){if(ra){var t=ra,e=sa;if(sa=ra=null,Y0(t),e)for(t=0;t<e.length;t++)Y0(e[t])}}function VE(t,e){return t(e)}function ME(){}var Mp=!1;function OE(t,e,n){if(Mp)return t(e,n);Mp=!0;try{return VE(t,e,n)}finally{Mp=!1,(ra!==null||sa!==null)&&(ME(),NE())}}function wc(t,e){var n=t.stateNode;if(n===null)return null;var r=If(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(H(231,e,typeof n));return n}var rg=!1;if(Kr)try{var bl={};Object.defineProperty(bl,"passive",{get:function(){rg=!0}}),window.addEventListener("test",bl,bl),window.removeEventListener("test",bl,bl)}catch{rg=!1}function YR(t,e,n,r,s,i,o,a,l){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var Zl=!1,ch=null,uh=!1,sg=null,XR={onError:function(t){Zl=!0,ch=t}};function JR(t,e,n,r,s,i,o,a,l){Zl=!1,ch=null,YR.apply(XR,arguments)}function ZR(t,e,n,r,s,i,o,a,l){if(JR.apply(this,arguments),Zl){if(Zl){var d=ch;Zl=!1,ch=null}else throw Error(H(198));uh||(uh=!0,sg=d)}}function yo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function LE(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function X0(t){if(yo(t)!==t)throw Error(H(188))}function ek(t){var e=t.alternate;if(!e){if(e=yo(t),e===null)throw Error(H(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return X0(s),t;if(i===r)return X0(s),e;i=i.sibling}throw Error(H(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(H(189))}}if(n.alternate!==r)throw Error(H(190))}if(n.tag!==3)throw Error(H(188));return n.stateNode.current===n?t:e}function FE(t){return t=ek(t),t!==null?zE(t):null}function zE(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=zE(t);if(e!==null)return e;t=t.sibling}return null}var UE=$n.unstable_scheduleCallback,J0=$n.unstable_cancelCallback,tk=$n.unstable_shouldYield,nk=$n.unstable_requestPaint,ft=$n.unstable_now,rk=$n.unstable_getCurrentPriorityLevel,Uy=$n.unstable_ImmediatePriority,BE=$n.unstable_UserBlockingPriority,dh=$n.unstable_NormalPriority,sk=$n.unstable_LowPriority,GE=$n.unstable_IdlePriority,vf=null,Er=null;function ik(t){if(Er&&typeof Er.onCommitFiberRoot=="function")try{Er.onCommitFiberRoot(vf,t,void 0,(t.current.flags&128)===128)}catch{}}var or=Math.clz32?Math.clz32:lk,ok=Math.log,ak=Math.LN2;function lk(t){return t>>>=0,t===0?32:31-(ok(t)/ak|0)|0}var Hu=64,qu=4194304;function zl(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function hh(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=zl(a):(i&=o,i!==0&&(r=zl(i)))}else o=n&~s,o!==0?r=zl(o):i!==0&&(r=zl(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-or(e),s=1<<n,r|=t[n],e&=~s;return r}function ck(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function uk(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-or(i),a=1<<o,l=s[o];l===-1?(!(a&n)||a&r)&&(s[o]=ck(a,e)):l<=e&&(t.expiredLanes|=a),i&=~a}}function ig(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function WE(){var t=Hu;return Hu<<=1,!(Hu&4194240)&&(Hu=64),t}function Op(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function su(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-or(e),t[e]=n}function dk(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-or(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function By(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-or(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Ne=0;function HE(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qE,Gy,KE,QE,YE,og=!1,Ku=[],zs=null,Us=null,Bs=null,Ic=new Map,Ec=new Map,Ps=[],hk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Z0(t,e){switch(t){case"focusin":case"focusout":zs=null;break;case"dragenter":case"dragleave":Us=null;break;case"mouseover":case"mouseout":Bs=null;break;case"pointerover":case"pointerout":Ic.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Ec.delete(e.pointerId)}}function Al(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=ou(e),e!==null&&Gy(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function fk(t,e,n,r,s){switch(e){case"focusin":return zs=Al(zs,t,e,n,r,s),!0;case"dragenter":return Us=Al(Us,t,e,n,r,s),!0;case"mouseover":return Bs=Al(Bs,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Ic.set(i,Al(Ic.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Ec.set(i,Al(Ec.get(i)||null,t,e,n,r,s)),!0}return!1}function XE(t){var e=Li(t.target);if(e!==null){var n=yo(e);if(n!==null){if(e=n.tag,e===13){if(e=LE(n),e!==null){t.blockedOn=e,YE(t.priority,function(){KE(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function kd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ag(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);tg=r,n.target.dispatchEvent(r),tg=null}else return e=ou(n),e!==null&&Gy(e),t.blockedOn=n,!1;e.shift()}return!0}function ex(t,e,n){kd(t)&&n.delete(e)}function pk(){og=!1,zs!==null&&kd(zs)&&(zs=null),Us!==null&&kd(Us)&&(Us=null),Bs!==null&&kd(Bs)&&(Bs=null),Ic.forEach(ex),Ec.forEach(ex)}function Pl(t,e){t.blockedOn===e&&(t.blockedOn=null,og||(og=!0,$n.unstable_scheduleCallback($n.unstable_NormalPriority,pk)))}function Tc(t){function e(s){return Pl(s,t)}if(0<Ku.length){Pl(Ku[0],t);for(var n=1;n<Ku.length;n++){var r=Ku[n];r.blockedOn===t&&(r.blockedOn=null)}}for(zs!==null&&Pl(zs,t),Us!==null&&Pl(Us,t),Bs!==null&&Pl(Bs,t),Ic.forEach(e),Ec.forEach(e),n=0;n<Ps.length;n++)r=Ps[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Ps.length&&(n=Ps[0],n.blockedOn===null);)XE(n),n.blockedOn===null&&Ps.shift()}var ia=rs.ReactCurrentBatchConfig,fh=!0;function mk(t,e,n,r){var s=Ne,i=ia.transition;ia.transition=null;try{Ne=1,Wy(t,e,n,r)}finally{Ne=s,ia.transition=i}}function gk(t,e,n,r){var s=Ne,i=ia.transition;ia.transition=null;try{Ne=4,Wy(t,e,n,r)}finally{Ne=s,ia.transition=i}}function Wy(t,e,n,r){if(fh){var s=ag(t,e,n,r);if(s===null)Kp(t,e,r,ph,n),Z0(t,r);else if(fk(s,t,e,n,r))r.stopPropagation();else if(Z0(t,r),e&4&&-1<hk.indexOf(t)){for(;s!==null;){var i=ou(s);if(i!==null&&qE(i),i=ag(t,e,n,r),i===null&&Kp(t,e,r,ph,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Kp(t,e,r,null,n)}}var ph=null;function ag(t,e,n,r){if(ph=null,t=zy(r),t=Li(t),t!==null)if(e=yo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=LE(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ph=t,null}function JE(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(rk()){case Uy:return 1;case BE:return 4;case dh:case sk:return 16;case GE:return 536870912;default:return 16}default:return 16}}var $s=null,Hy=null,Dd=null;function ZE(){if(Dd)return Dd;var t,e=Hy,n=e.length,r,s="value"in $s?$s.value:$s.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return Dd=s.slice(t,1<r?1-r:void 0)}function jd(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Qu(){return!0}function tx(){return!1}function Mn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?Qu:tx,this.isPropagationStopped=tx,this}return at(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Qu)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Qu)},persist:function(){},isPersistent:Qu}),e}var qa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},qy=Mn(qa),iu=at({},qa,{view:0,detail:0}),yk=Mn(iu),Lp,Fp,Cl,_f=at({},iu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ky,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Cl&&(Cl&&t.type==="mousemove"?(Lp=t.screenX-Cl.screenX,Fp=t.screenY-Cl.screenY):Fp=Lp=0,Cl=t),Lp)},movementY:function(t){return"movementY"in t?t.movementY:Fp}}),nx=Mn(_f),vk=at({},_f,{dataTransfer:0}),_k=Mn(vk),xk=at({},iu,{relatedTarget:0}),zp=Mn(xk),wk=at({},qa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ik=Mn(wk),Ek=at({},qa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Tk=Mn(Ek),Sk=at({},qa,{data:0}),rx=Mn(Sk),bk={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Ak={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Pk={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Ck(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Pk[t])?!!e[t]:!1}function Ky(){return Ck}var Rk=at({},iu,{key:function(t){if(t.key){var e=bk[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=jd(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Ak[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ky,charCode:function(t){return t.type==="keypress"?jd(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?jd(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),kk=Mn(Rk),Dk=at({},_f,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),sx=Mn(Dk),jk=at({},iu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ky}),$k=Mn(jk),Nk=at({},qa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Vk=Mn(Nk),Mk=at({},_f,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Ok=Mn(Mk),Lk=[9,13,27,32],Qy=Kr&&"CompositionEvent"in window,ec=null;Kr&&"documentMode"in document&&(ec=document.documentMode);var Fk=Kr&&"TextEvent"in window&&!ec,eT=Kr&&(!Qy||ec&&8<ec&&11>=ec),ix=" ",ox=!1;function tT(t,e){switch(t){case"keyup":return Lk.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nT(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Go=!1;function zk(t,e){switch(t){case"compositionend":return nT(e);case"keypress":return e.which!==32?null:(ox=!0,ix);case"textInput":return t=e.data,t===ix&&ox?null:t;default:return null}}function Uk(t,e){if(Go)return t==="compositionend"||!Qy&&tT(t,e)?(t=ZE(),Dd=Hy=$s=null,Go=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return eT&&e.locale!=="ko"?null:e.data;default:return null}}var Bk={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ax(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Bk[t.type]:e==="textarea"}function rT(t,e,n,r){$E(r),e=mh(e,"onChange"),0<e.length&&(n=new qy("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var tc=null,Sc=null;function Gk(t){pT(t,0)}function xf(t){var e=qo(t);if(AE(e))return t}function Wk(t,e){if(t==="change")return e}var sT=!1;if(Kr){var Up;if(Kr){var Bp="oninput"in document;if(!Bp){var lx=document.createElement("div");lx.setAttribute("oninput","return;"),Bp=typeof lx.oninput=="function"}Up=Bp}else Up=!1;sT=Up&&(!document.documentMode||9<document.documentMode)}function cx(){tc&&(tc.detachEvent("onpropertychange",iT),Sc=tc=null)}function iT(t){if(t.propertyName==="value"&&xf(Sc)){var e=[];rT(e,Sc,t,zy(t)),OE(Gk,e)}}function Hk(t,e,n){t==="focusin"?(cx(),tc=e,Sc=n,tc.attachEvent("onpropertychange",iT)):t==="focusout"&&cx()}function qk(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return xf(Sc)}function Kk(t,e){if(t==="click")return xf(e)}function Qk(t,e){if(t==="input"||t==="change")return xf(e)}function Yk(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var dr=typeof Object.is=="function"?Object.is:Yk;function bc(t,e){if(dr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Bm.call(e,s)||!dr(t[s],e[s]))return!1}return!0}function ux(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function dx(t,e){var n=ux(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=ux(n)}}function oT(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?oT(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function aT(){for(var t=window,e=lh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=lh(t.document)}return e}function Yy(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Xk(t){var e=aT(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&oT(n.ownerDocument.documentElement,n)){if(r!==null&&Yy(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=dx(n,i);var o=dx(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Jk=Kr&&"documentMode"in document&&11>=document.documentMode,Wo=null,lg=null,nc=null,cg=!1;function hx(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;cg||Wo==null||Wo!==lh(r)||(r=Wo,"selectionStart"in r&&Yy(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),nc&&bc(nc,r)||(nc=r,r=mh(lg,"onSelect"),0<r.length&&(e=new qy("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Wo)))}function Yu(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ho={animationend:Yu("Animation","AnimationEnd"),animationiteration:Yu("Animation","AnimationIteration"),animationstart:Yu("Animation","AnimationStart"),transitionend:Yu("Transition","TransitionEnd")},Gp={},lT={};Kr&&(lT=document.createElement("div").style,"AnimationEvent"in window||(delete Ho.animationend.animation,delete Ho.animationiteration.animation,delete Ho.animationstart.animation),"TransitionEvent"in window||delete Ho.transitionend.transition);function wf(t){if(Gp[t])return Gp[t];if(!Ho[t])return t;var e=Ho[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in lT)return Gp[t]=e[n];return t}var cT=wf("animationend"),uT=wf("animationiteration"),dT=wf("animationstart"),hT=wf("transitionend"),fT=new Map,fx="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function ui(t,e){fT.set(t,e),go(e,[t])}for(var Wp=0;Wp<fx.length;Wp++){var Hp=fx[Wp],Zk=Hp.toLowerCase(),e2=Hp[0].toUpperCase()+Hp.slice(1);ui(Zk,"on"+e2)}ui(cT,"onAnimationEnd");ui(uT,"onAnimationIteration");ui(dT,"onAnimationStart");ui("dblclick","onDoubleClick");ui("focusin","onFocus");ui("focusout","onBlur");ui(hT,"onTransitionEnd");ma("onMouseEnter",["mouseout","mouseover"]);ma("onMouseLeave",["mouseout","mouseover"]);ma("onPointerEnter",["pointerout","pointerover"]);ma("onPointerLeave",["pointerout","pointerover"]);go("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));go("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));go("onBeforeInput",["compositionend","keypress","textInput","paste"]);go("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));go("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));go("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ul="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),t2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ul));function px(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,ZR(r,e,void 0,t),t.currentTarget=null}function pT(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,d=a.currentTarget;if(a=a.listener,l!==i&&s.isPropagationStopped())break e;px(s,a,d),i=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,d=a.currentTarget,a=a.listener,l!==i&&s.isPropagationStopped())break e;px(s,a,d),i=l}}}if(uh)throw t=sg,uh=!1,sg=null,t}function Ke(t,e){var n=e[pg];n===void 0&&(n=e[pg]=new Set);var r=t+"__bubble";n.has(r)||(mT(e,t,2,!1),n.add(r))}function qp(t,e,n){var r=0;e&&(r|=4),mT(n,t,r,e)}var Xu="_reactListening"+Math.random().toString(36).slice(2);function Ac(t){if(!t[Xu]){t[Xu]=!0,IE.forEach(function(n){n!=="selectionchange"&&(t2.has(n)||qp(n,!1,t),qp(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Xu]||(e[Xu]=!0,qp("selectionchange",!1,e))}}function mT(t,e,n,r){switch(JE(e)){case 1:var s=mk;break;case 4:s=gk;break;default:s=Wy}n=s.bind(null,e,n,t),s=void 0,!rg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Kp(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Li(a),o===null)return;if(l=o.tag,l===5||l===6){r=i=o;continue e}a=a.parentNode}}r=r.return}OE(function(){var d=i,h=zy(n),f=[];e:{var m=fT.get(t);if(m!==void 0){var y=qy,_=t;switch(t){case"keypress":if(jd(n)===0)break e;case"keydown":case"keyup":y=kk;break;case"focusin":_="focus",y=zp;break;case"focusout":_="blur",y=zp;break;case"beforeblur":case"afterblur":y=zp;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=nx;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=_k;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=$k;break;case cT:case uT:case dT:y=Ik;break;case hT:y=Vk;break;case"scroll":y=yk;break;case"wheel":y=Ok;break;case"copy":case"cut":case"paste":y=Tk;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=sx}var S=(e&4)!==0,A=!S&&t==="scroll",I=S?m!==null?m+"Capture":null:m;S=[];for(var w=d,x;w!==null;){x=w;var j=x.stateNode;if(x.tag===5&&j!==null&&(x=j,I!==null&&(j=wc(w,I),j!=null&&S.push(Pc(w,j,x)))),A)break;w=w.return}0<S.length&&(m=new y(m,_,null,n,h),f.push({event:m,listeners:S}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",m&&n!==tg&&(_=n.relatedTarget||n.fromElement)&&(Li(_)||_[Qr]))break e;if((y||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,y?(_=n.relatedTarget||n.toElement,y=d,_=_?Li(_):null,_!==null&&(A=yo(_),_!==A||_.tag!==5&&_.tag!==6)&&(_=null)):(y=null,_=d),y!==_)){if(S=nx,j="onMouseLeave",I="onMouseEnter",w="mouse",(t==="pointerout"||t==="pointerover")&&(S=sx,j="onPointerLeave",I="onPointerEnter",w="pointer"),A=y==null?m:qo(y),x=_==null?m:qo(_),m=new S(j,w+"leave",y,n,h),m.target=A,m.relatedTarget=x,j=null,Li(h)===d&&(S=new S(I,w+"enter",_,n,h),S.target=x,S.relatedTarget=A,j=S),A=j,y&&_)t:{for(S=y,I=_,w=0,x=S;x;x=bo(x))w++;for(x=0,j=I;j;j=bo(j))x++;for(;0<w-x;)S=bo(S),w--;for(;0<x-w;)I=bo(I),x--;for(;w--;){if(S===I||I!==null&&S===I.alternate)break t;S=bo(S),I=bo(I)}S=null}else S=null;y!==null&&mx(f,m,y,S,!1),_!==null&&A!==null&&mx(f,A,_,S,!0)}}e:{if(m=d?qo(d):window,y=m.nodeName&&m.nodeName.toLowerCase(),y==="select"||y==="input"&&m.type==="file")var D=Wk;else if(ax(m))if(sT)D=Qk;else{D=qk;var N=Hk}else(y=m.nodeName)&&y.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(D=Kk);if(D&&(D=D(t,d))){rT(f,D,n,h);break e}N&&N(t,m,d),t==="focusout"&&(N=m._wrapperState)&&N.controlled&&m.type==="number"&&Ym(m,"number",m.value)}switch(N=d?qo(d):window,t){case"focusin":(ax(N)||N.contentEditable==="true")&&(Wo=N,lg=d,nc=null);break;case"focusout":nc=lg=Wo=null;break;case"mousedown":cg=!0;break;case"contextmenu":case"mouseup":case"dragend":cg=!1,hx(f,n,h);break;case"selectionchange":if(Jk)break;case"keydown":case"keyup":hx(f,n,h)}var E;if(Qy)e:{switch(t){case"compositionstart":var v="onCompositionStart";break e;case"compositionend":v="onCompositionEnd";break e;case"compositionupdate":v="onCompositionUpdate";break e}v=void 0}else Go?tT(t,n)&&(v="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(v="onCompositionStart");v&&(eT&&n.locale!=="ko"&&(Go||v!=="onCompositionStart"?v==="onCompositionEnd"&&Go&&(E=ZE()):($s=h,Hy="value"in $s?$s.value:$s.textContent,Go=!0)),N=mh(d,v),0<N.length&&(v=new rx(v,t,null,n,h),f.push({event:v,listeners:N}),E?v.data=E:(E=nT(n),E!==null&&(v.data=E)))),(E=Fk?zk(t,n):Uk(t,n))&&(d=mh(d,"onBeforeInput"),0<d.length&&(h=new rx("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=E))}pT(f,e)})}function Pc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function mh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=wc(t,n),i!=null&&r.unshift(Pc(t,i,s)),i=wc(t,e),i!=null&&r.push(Pc(t,i,s))),t=t.return}return r}function bo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function mx(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,l=a.alternate,d=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&d!==null&&(a=d,s?(l=wc(n,i),l!=null&&o.unshift(Pc(n,l,a))):s||(l=wc(n,i),l!=null&&o.push(Pc(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var n2=/\r\n?/g,r2=/\u0000|\uFFFD/g;function gx(t){return(typeof t=="string"?t:""+t).replace(n2,`
`).replace(r2,"")}function Ju(t,e,n){if(e=gx(e),gx(t)!==e&&n)throw Error(H(425))}function gh(){}var ug=null,dg=null;function hg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var fg=typeof setTimeout=="function"?setTimeout:void 0,s2=typeof clearTimeout=="function"?clearTimeout:void 0,yx=typeof Promise=="function"?Promise:void 0,i2=typeof queueMicrotask=="function"?queueMicrotask:typeof yx<"u"?function(t){return yx.resolve(null).then(t).catch(o2)}:fg;function o2(t){setTimeout(function(){throw t})}function Qp(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Tc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Tc(e)}function Gs(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function vx(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ka=Math.random().toString(36).slice(2),xr="__reactFiber$"+Ka,Cc="__reactProps$"+Ka,Qr="__reactContainer$"+Ka,pg="__reactEvents$"+Ka,a2="__reactListeners$"+Ka,l2="__reactHandles$"+Ka;function Li(t){var e=t[xr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Qr]||n[xr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=vx(t);t!==null;){if(n=t[xr])return n;t=vx(t)}return e}t=n,n=t.parentNode}return null}function ou(t){return t=t[xr]||t[Qr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function qo(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(H(33))}function If(t){return t[Cc]||null}var mg=[],Ko=-1;function di(t){return{current:t}}function Ye(t){0>Ko||(t.current=mg[Ko],mg[Ko]=null,Ko--)}function We(t,e){Ko++,mg[Ko]=t.current,t.current=e}var ii={},tn=di(ii),mn=di(!1),Xi=ii;function ga(t,e){var n=t.type.contextTypes;if(!n)return ii;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function gn(t){return t=t.childContextTypes,t!=null}function yh(){Ye(mn),Ye(tn)}function _x(t,e,n){if(tn.current!==ii)throw Error(H(168));We(tn,e),We(mn,n)}function gT(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(H(108,HR(t)||"Unknown",s));return at({},n,r)}function vh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ii,Xi=tn.current,We(tn,t),We(mn,mn.current),!0}function xx(t,e,n){var r=t.stateNode;if(!r)throw Error(H(169));n?(t=gT(t,e,Xi),r.__reactInternalMemoizedMergedChildContext=t,Ye(mn),Ye(tn),We(tn,t)):Ye(mn),We(mn,n)}var $r=null,Ef=!1,Yp=!1;function yT(t){$r===null?$r=[t]:$r.push(t)}function c2(t){Ef=!0,yT(t)}function hi(){if(!Yp&&$r!==null){Yp=!0;var t=0,e=Ne;try{var n=$r;for(Ne=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}$r=null,Ef=!1}catch(s){throw $r!==null&&($r=$r.slice(t+1)),UE(Uy,hi),s}finally{Ne=e,Yp=!1}}return null}var Qo=[],Yo=0,_h=null,xh=0,zn=[],Un=0,Ji=null,Vr=1,Mr="";function Ri(t,e){Qo[Yo++]=xh,Qo[Yo++]=_h,_h=t,xh=e}function vT(t,e,n){zn[Un++]=Vr,zn[Un++]=Mr,zn[Un++]=Ji,Ji=t;var r=Vr;t=Mr;var s=32-or(r)-1;r&=~(1<<s),n+=1;var i=32-or(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Vr=1<<32-or(e)+s|n<<s|r,Mr=i+t}else Vr=1<<i|n<<s|r,Mr=t}function Xy(t){t.return!==null&&(Ri(t,1),vT(t,1,0))}function Jy(t){for(;t===_h;)_h=Qo[--Yo],Qo[Yo]=null,xh=Qo[--Yo],Qo[Yo]=null;for(;t===Ji;)Ji=zn[--Un],zn[Un]=null,Mr=zn[--Un],zn[Un]=null,Vr=zn[--Un],zn[Un]=null}var Dn=null,Rn=null,Ze=!1,sr=null;function _T(t,e){var n=Gn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function wx(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Dn=t,Rn=Gs(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Dn=t,Rn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Ji!==null?{id:Vr,overflow:Mr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Gn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Dn=t,Rn=null,!0):!1;default:return!1}}function gg(t){return(t.mode&1)!==0&&(t.flags&128)===0}function yg(t){if(Ze){var e=Rn;if(e){var n=e;if(!wx(t,e)){if(gg(t))throw Error(H(418));e=Gs(n.nextSibling);var r=Dn;e&&wx(t,e)?_T(r,n):(t.flags=t.flags&-4097|2,Ze=!1,Dn=t)}}else{if(gg(t))throw Error(H(418));t.flags=t.flags&-4097|2,Ze=!1,Dn=t}}}function Ix(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Dn=t}function Zu(t){if(t!==Dn)return!1;if(!Ze)return Ix(t),Ze=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!hg(t.type,t.memoizedProps)),e&&(e=Rn)){if(gg(t))throw xT(),Error(H(418));for(;e;)_T(t,e),e=Gs(e.nextSibling)}if(Ix(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(H(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Rn=Gs(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Rn=null}}else Rn=Dn?Gs(t.stateNode.nextSibling):null;return!0}function xT(){for(var t=Rn;t;)t=Gs(t.nextSibling)}function ya(){Rn=Dn=null,Ze=!1}function Zy(t){sr===null?sr=[t]:sr.push(t)}var u2=rs.ReactCurrentBatchConfig;function Rl(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(H(309));var r=n.stateNode}if(!r)throw Error(H(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(H(284));if(!n._owner)throw Error(H(290,t))}return t}function ed(t,e){throw t=Object.prototype.toString.call(e),Error(H(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Ex(t){var e=t._init;return e(t._payload)}function wT(t){function e(I,w){if(t){var x=I.deletions;x===null?(I.deletions=[w],I.flags|=16):x.push(w)}}function n(I,w){if(!t)return null;for(;w!==null;)e(I,w),w=w.sibling;return null}function r(I,w){for(I=new Map;w!==null;)w.key!==null?I.set(w.key,w):I.set(w.index,w),w=w.sibling;return I}function s(I,w){return I=Ks(I,w),I.index=0,I.sibling=null,I}function i(I,w,x){return I.index=x,t?(x=I.alternate,x!==null?(x=x.index,x<w?(I.flags|=2,w):x):(I.flags|=2,w)):(I.flags|=1048576,w)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,w,x,j){return w===null||w.tag!==6?(w=rm(x,I.mode,j),w.return=I,w):(w=s(w,x),w.return=I,w)}function l(I,w,x,j){var D=x.type;return D===Bo?h(I,w,x.props.children,j,x.key):w!==null&&(w.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===Ss&&Ex(D)===w.type)?(j=s(w,x.props),j.ref=Rl(I,w,x),j.return=I,j):(j=Fd(x.type,x.key,x.props,null,I.mode,j),j.ref=Rl(I,w,x),j.return=I,j)}function d(I,w,x,j){return w===null||w.tag!==4||w.stateNode.containerInfo!==x.containerInfo||w.stateNode.implementation!==x.implementation?(w=sm(x,I.mode,j),w.return=I,w):(w=s(w,x.children||[]),w.return=I,w)}function h(I,w,x,j,D){return w===null||w.tag!==7?(w=qi(x,I.mode,j,D),w.return=I,w):(w=s(w,x),w.return=I,w)}function f(I,w,x){if(typeof w=="string"&&w!==""||typeof w=="number")return w=rm(""+w,I.mode,x),w.return=I,w;if(typeof w=="object"&&w!==null){switch(w.$$typeof){case Bu:return x=Fd(w.type,w.key,w.props,null,I.mode,x),x.ref=Rl(I,null,w),x.return=I,x;case Uo:return w=sm(w,I.mode,x),w.return=I,w;case Ss:var j=w._init;return f(I,j(w._payload),x)}if(Fl(w)||Sl(w))return w=qi(w,I.mode,x,null),w.return=I,w;ed(I,w)}return null}function m(I,w,x,j){var D=w!==null?w.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return D!==null?null:a(I,w,""+x,j);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Bu:return x.key===D?l(I,w,x,j):null;case Uo:return x.key===D?d(I,w,x,j):null;case Ss:return D=x._init,m(I,w,D(x._payload),j)}if(Fl(x)||Sl(x))return D!==null?null:h(I,w,x,j,null);ed(I,x)}return null}function y(I,w,x,j,D){if(typeof j=="string"&&j!==""||typeof j=="number")return I=I.get(x)||null,a(w,I,""+j,D);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Bu:return I=I.get(j.key===null?x:j.key)||null,l(w,I,j,D);case Uo:return I=I.get(j.key===null?x:j.key)||null,d(w,I,j,D);case Ss:var N=j._init;return y(I,w,x,N(j._payload),D)}if(Fl(j)||Sl(j))return I=I.get(x)||null,h(w,I,j,D,null);ed(w,j)}return null}function _(I,w,x,j){for(var D=null,N=null,E=w,v=w=0,T=null;E!==null&&v<x.length;v++){E.index>v?(T=E,E=null):T=E.sibling;var C=m(I,E,x[v],j);if(C===null){E===null&&(E=T);break}t&&E&&C.alternate===null&&e(I,E),w=i(C,w,v),N===null?D=C:N.sibling=C,N=C,E=T}if(v===x.length)return n(I,E),Ze&&Ri(I,v),D;if(E===null){for(;v<x.length;v++)E=f(I,x[v],j),E!==null&&(w=i(E,w,v),N===null?D=E:N.sibling=E,N=E);return Ze&&Ri(I,v),D}for(E=r(I,E);v<x.length;v++)T=y(E,I,v,x[v],j),T!==null&&(t&&T.alternate!==null&&E.delete(T.key===null?v:T.key),w=i(T,w,v),N===null?D=T:N.sibling=T,N=T);return t&&E.forEach(function(k){return e(I,k)}),Ze&&Ri(I,v),D}function S(I,w,x,j){var D=Sl(x);if(typeof D!="function")throw Error(H(150));if(x=D.call(x),x==null)throw Error(H(151));for(var N=D=null,E=w,v=w=0,T=null,C=x.next();E!==null&&!C.done;v++,C=x.next()){E.index>v?(T=E,E=null):T=E.sibling;var k=m(I,E,C.value,j);if(k===null){E===null&&(E=T);break}t&&E&&k.alternate===null&&e(I,E),w=i(k,w,v),N===null?D=k:N.sibling=k,N=k,E=T}if(C.done)return n(I,E),Ze&&Ri(I,v),D;if(E===null){for(;!C.done;v++,C=x.next())C=f(I,C.value,j),C!==null&&(w=i(C,w,v),N===null?D=C:N.sibling=C,N=C);return Ze&&Ri(I,v),D}for(E=r(I,E);!C.done;v++,C=x.next())C=y(E,I,v,C.value,j),C!==null&&(t&&C.alternate!==null&&E.delete(C.key===null?v:C.key),w=i(C,w,v),N===null?D=C:N.sibling=C,N=C);return t&&E.forEach(function(P){return e(I,P)}),Ze&&Ri(I,v),D}function A(I,w,x,j){if(typeof x=="object"&&x!==null&&x.type===Bo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Bu:e:{for(var D=x.key,N=w;N!==null;){if(N.key===D){if(D=x.type,D===Bo){if(N.tag===7){n(I,N.sibling),w=s(N,x.props.children),w.return=I,I=w;break e}}else if(N.elementType===D||typeof D=="object"&&D!==null&&D.$$typeof===Ss&&Ex(D)===N.type){n(I,N.sibling),w=s(N,x.props),w.ref=Rl(I,N,x),w.return=I,I=w;break e}n(I,N);break}else e(I,N);N=N.sibling}x.type===Bo?(w=qi(x.props.children,I.mode,j,x.key),w.return=I,I=w):(j=Fd(x.type,x.key,x.props,null,I.mode,j),j.ref=Rl(I,w,x),j.return=I,I=j)}return o(I);case Uo:e:{for(N=x.key;w!==null;){if(w.key===N)if(w.tag===4&&w.stateNode.containerInfo===x.containerInfo&&w.stateNode.implementation===x.implementation){n(I,w.sibling),w=s(w,x.children||[]),w.return=I,I=w;break e}else{n(I,w);break}else e(I,w);w=w.sibling}w=sm(x,I.mode,j),w.return=I,I=w}return o(I);case Ss:return N=x._init,A(I,w,N(x._payload),j)}if(Fl(x))return _(I,w,x,j);if(Sl(x))return S(I,w,x,j);ed(I,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,w!==null&&w.tag===6?(n(I,w.sibling),w=s(w,x),w.return=I,I=w):(n(I,w),w=rm(x,I.mode,j),w.return=I,I=w),o(I)):n(I,w)}return A}var va=wT(!0),IT=wT(!1),wh=di(null),Ih=null,Xo=null,ev=null;function tv(){ev=Xo=Ih=null}function nv(t){var e=wh.current;Ye(wh),t._currentValue=e}function vg(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function oa(t,e){Ih=t,ev=Xo=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(hn=!0),t.firstContext=null)}function qn(t){var e=t._currentValue;if(ev!==t)if(t={context:t,memoizedValue:e,next:null},Xo===null){if(Ih===null)throw Error(H(308));Xo=t,Ih.dependencies={lanes:0,firstContext:t}}else Xo=Xo.next=t;return e}var Fi=null;function rv(t){Fi===null?Fi=[t]:Fi.push(t)}function ET(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,rv(e)):(n.next=s.next,s.next=n),e.interleaved=n,Yr(t,r)}function Yr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var bs=!1;function sv(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function TT(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ur(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Ws(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ce&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Yr(t,n)}return s=r.interleaved,s===null?(e.next=e,rv(r)):(e.next=s.next,s.next=e),r.interleaved=e,Yr(t,n)}function $d(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,By(t,n)}}function Tx(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Eh(t,e,n,r){var s=t.updateQueue;bs=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,d=l.next;l.next=null,o===null?i=d:o.next=d,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=l))}if(i!==null){var f=s.baseState;o=0,h=d=l=null,a=i;do{var m=a.lane,y=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,S=a;switch(m=e,y=n,S.tag){case 1:if(_=S.payload,typeof _=="function"){f=_.call(y,f,m);break e}f=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=S.payload,m=typeof _=="function"?_.call(y,f,m):_,m==null)break e;f=at({},f,m);break e;case 2:bs=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else y={eventTime:y,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=y,l=f):h=h.next=y,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(l=f),s.baseState=l,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);eo|=o,t.lanes=o,t.memoizedState=f}}function Sx(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(H(191,s));s.call(r)}}}var au={},Tr=di(au),Rc=di(au),kc=di(au);function zi(t){if(t===au)throw Error(H(174));return t}function iv(t,e){switch(We(kc,e),We(Rc,t),We(Tr,au),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Jm(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Jm(e,t)}Ye(Tr),We(Tr,e)}function _a(){Ye(Tr),Ye(Rc),Ye(kc)}function ST(t){zi(kc.current);var e=zi(Tr.current),n=Jm(e,t.type);e!==n&&(We(Rc,t),We(Tr,n))}function ov(t){Rc.current===t&&(Ye(Tr),Ye(Rc))}var nt=di(0);function Th(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Xp=[];function av(){for(var t=0;t<Xp.length;t++)Xp[t]._workInProgressVersionPrimary=null;Xp.length=0}var Nd=rs.ReactCurrentDispatcher,Jp=rs.ReactCurrentBatchConfig,Zi=0,ot=null,bt=null,$t=null,Sh=!1,rc=!1,Dc=0,d2=0;function qt(){throw Error(H(321))}function lv(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!dr(t[n],e[n]))return!1;return!0}function cv(t,e,n,r,s,i){if(Zi=i,ot=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Nd.current=t===null||t.memoizedState===null?m2:g2,t=n(r,s),rc){i=0;do{if(rc=!1,Dc=0,25<=i)throw Error(H(301));i+=1,$t=bt=null,e.updateQueue=null,Nd.current=y2,t=n(r,s)}while(rc)}if(Nd.current=bh,e=bt!==null&&bt.next!==null,Zi=0,$t=bt=ot=null,Sh=!1,e)throw Error(H(300));return t}function uv(){var t=Dc!==0;return Dc=0,t}function mr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?ot.memoizedState=$t=t:$t=$t.next=t,$t}function Kn(){if(bt===null){var t=ot.alternate;t=t!==null?t.memoizedState:null}else t=bt.next;var e=$t===null?ot.memoizedState:$t.next;if(e!==null)$t=e,bt=t;else{if(t===null)throw Error(H(310));bt=t,t={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},$t===null?ot.memoizedState=$t=t:$t=$t.next=t}return $t}function jc(t,e){return typeof e=="function"?e(t):e}function Zp(t){var e=Kn(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=bt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,l=null,d=i;do{var h=d.lane;if((Zi&h)===h)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(a=l=f,o=r):l=l.next=f,ot.lanes|=h,eo|=h}d=d.next}while(d!==null&&d!==i);l===null?o=r:l.next=a,dr(r,e.memoizedState)||(hn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,ot.lanes|=i,eo|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function em(t){var e=Kn(),n=e.queue;if(n===null)throw Error(H(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);dr(i,e.memoizedState)||(hn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function bT(){}function AT(t,e){var n=ot,r=Kn(),s=e(),i=!dr(r.memoizedState,s);if(i&&(r.memoizedState=s,hn=!0),r=r.queue,dv(RT.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||$t!==null&&$t.memoizedState.tag&1){if(n.flags|=2048,$c(9,CT.bind(null,n,r,s,e),void 0,null),Mt===null)throw Error(H(349));Zi&30||PT(n,e,s)}return s}function PT(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=ot.updateQueue,e===null?(e={lastEffect:null,stores:null},ot.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function CT(t,e,n,r){e.value=n,e.getSnapshot=r,kT(e)&&DT(t)}function RT(t,e,n){return n(function(){kT(e)&&DT(t)})}function kT(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!dr(t,n)}catch{return!0}}function DT(t){var e=Yr(t,1);e!==null&&ar(e,t,1,-1)}function bx(t){var e=mr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:jc,lastRenderedState:t},e.queue=t,t=t.dispatch=p2.bind(null,ot,t),[e.memoizedState,t]}function $c(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=ot.updateQueue,e===null?(e={lastEffect:null,stores:null},ot.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function jT(){return Kn().memoizedState}function Vd(t,e,n,r){var s=mr();ot.flags|=t,s.memoizedState=$c(1|e,n,void 0,r===void 0?null:r)}function Tf(t,e,n,r){var s=Kn();r=r===void 0?null:r;var i=void 0;if(bt!==null){var o=bt.memoizedState;if(i=o.destroy,r!==null&&lv(r,o.deps)){s.memoizedState=$c(e,n,i,r);return}}ot.flags|=t,s.memoizedState=$c(1|e,n,i,r)}function Ax(t,e){return Vd(8390656,8,t,e)}function dv(t,e){return Tf(2048,8,t,e)}function $T(t,e){return Tf(4,2,t,e)}function NT(t,e){return Tf(4,4,t,e)}function VT(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function MT(t,e,n){return n=n!=null?n.concat([t]):null,Tf(4,4,VT.bind(null,e,t),n)}function hv(){}function OT(t,e){var n=Kn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&lv(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function LT(t,e){var n=Kn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&lv(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function FT(t,e,n){return Zi&21?(dr(n,e)||(n=WE(),ot.lanes|=n,eo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,hn=!0),t.memoizedState=n)}function h2(t,e){var n=Ne;Ne=n!==0&&4>n?n:4,t(!0);var r=Jp.transition;Jp.transition={};try{t(!1),e()}finally{Ne=n,Jp.transition=r}}function zT(){return Kn().memoizedState}function f2(t,e,n){var r=qs(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},UT(t))BT(e,n);else if(n=ET(t,e,n,r),n!==null){var s=on();ar(n,t,r,s),GT(n,e,r)}}function p2(t,e,n){var r=qs(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(UT(t))BT(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,dr(a,o)){var l=e.interleaved;l===null?(s.next=s,rv(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}n=ET(t,e,s,r),n!==null&&(s=on(),ar(n,t,r,s),GT(n,e,r))}}function UT(t){var e=t.alternate;return t===ot||e!==null&&e===ot}function BT(t,e){rc=Sh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function GT(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,By(t,n)}}var bh={readContext:qn,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useInsertionEffect:qt,useLayoutEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useMutableSource:qt,useSyncExternalStore:qt,useId:qt,unstable_isNewReconciler:!1},m2={readContext:qn,useCallback:function(t,e){return mr().memoizedState=[t,e===void 0?null:e],t},useContext:qn,useEffect:Ax,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Vd(4194308,4,VT.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Vd(4194308,4,t,e)},useInsertionEffect:function(t,e){return Vd(4,2,t,e)},useMemo:function(t,e){var n=mr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=mr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=f2.bind(null,ot,t),[r.memoizedState,t]},useRef:function(t){var e=mr();return t={current:t},e.memoizedState=t},useState:bx,useDebugValue:hv,useDeferredValue:function(t){return mr().memoizedState=t},useTransition:function(){var t=bx(!1),e=t[0];return t=h2.bind(null,t[1]),mr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=ot,s=mr();if(Ze){if(n===void 0)throw Error(H(407));n=n()}else{if(n=e(),Mt===null)throw Error(H(349));Zi&30||PT(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,Ax(RT.bind(null,r,i,t),[t]),r.flags|=2048,$c(9,CT.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=mr(),e=Mt.identifierPrefix;if(Ze){var n=Mr,r=Vr;n=(r&~(1<<32-or(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Dc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=d2++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},g2={readContext:qn,useCallback:OT,useContext:qn,useEffect:dv,useImperativeHandle:MT,useInsertionEffect:$T,useLayoutEffect:NT,useMemo:LT,useReducer:Zp,useRef:jT,useState:function(){return Zp(jc)},useDebugValue:hv,useDeferredValue:function(t){var e=Kn();return FT(e,bt.memoizedState,t)},useTransition:function(){var t=Zp(jc)[0],e=Kn().memoizedState;return[t,e]},useMutableSource:bT,useSyncExternalStore:AT,useId:zT,unstable_isNewReconciler:!1},y2={readContext:qn,useCallback:OT,useContext:qn,useEffect:dv,useImperativeHandle:MT,useInsertionEffect:$T,useLayoutEffect:NT,useMemo:LT,useReducer:em,useRef:jT,useState:function(){return em(jc)},useDebugValue:hv,useDeferredValue:function(t){var e=Kn();return bt===null?e.memoizedState=t:FT(e,bt.memoizedState,t)},useTransition:function(){var t=em(jc)[0],e=Kn().memoizedState;return[t,e]},useMutableSource:bT,useSyncExternalStore:AT,useId:zT,unstable_isNewReconciler:!1};function tr(t,e){if(t&&t.defaultProps){e=at({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function _g(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:at({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Sf={isMounted:function(t){return(t=t._reactInternals)?yo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=on(),s=qs(t),i=Ur(r,s);i.payload=e,n!=null&&(i.callback=n),e=Ws(t,i,s),e!==null&&(ar(e,t,s,r),$d(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=on(),s=qs(t),i=Ur(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Ws(t,i,s),e!==null&&(ar(e,t,s,r),$d(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=on(),r=qs(t),s=Ur(n,r);s.tag=2,e!=null&&(s.callback=e),e=Ws(t,s,r),e!==null&&(ar(e,t,r,n),$d(e,t,r))}};function Px(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!bc(n,r)||!bc(s,i):!0}function WT(t,e,n){var r=!1,s=ii,i=e.contextType;return typeof i=="object"&&i!==null?i=qn(i):(s=gn(e)?Xi:tn.current,r=e.contextTypes,i=(r=r!=null)?ga(t,s):ii),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Sf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function Cx(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Sf.enqueueReplaceState(e,e.state,null)}function xg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},sv(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=qn(i):(i=gn(e)?Xi:tn.current,s.context=ga(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(_g(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Sf.enqueueReplaceState(s,s.state,null),Eh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function xa(t,e){try{var n="",r=e;do n+=WR(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function tm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function wg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var v2=typeof WeakMap=="function"?WeakMap:Map;function HT(t,e,n){n=Ur(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Ph||(Ph=!0,kg=r),wg(t,e)},n}function qT(t,e,n){n=Ur(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){wg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){wg(t,e),typeof r!="function"&&(Hs===null?Hs=new Set([this]):Hs.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Rx(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new v2;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=D2.bind(null,t,e,n),e.then(t,t))}function kx(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Dx(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ur(-1,1),e.tag=2,Ws(n,e,1))),n.lanes|=1),t)}var _2=rs.ReactCurrentOwner,hn=!1;function rn(t,e,n,r){e.child=t===null?IT(e,null,n,r):va(e,t.child,n,r)}function jx(t,e,n,r,s){n=n.render;var i=e.ref;return oa(e,s),r=cv(t,e,n,r,i,s),n=uv(),t!==null&&!hn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Xr(t,e,s)):(Ze&&n&&Xy(e),e.flags|=1,rn(t,e,r,s),e.child)}function $x(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!xv(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,KT(t,e,i,r,s)):(t=Fd(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:bc,n(o,r)&&t.ref===e.ref)return Xr(t,e,s)}return e.flags|=1,t=Ks(i,r),t.ref=e.ref,t.return=e,e.child=t}function KT(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(bc(i,r)&&t.ref===e.ref)if(hn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(hn=!0);else return e.lanes=t.lanes,Xr(t,e,s)}return Ig(t,e,n,r,s)}function QT(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},We(Zo,Sn),Sn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,We(Zo,Sn),Sn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,We(Zo,Sn),Sn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,We(Zo,Sn),Sn|=r;return rn(t,e,s,n),e.child}function YT(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Ig(t,e,n,r,s){var i=gn(n)?Xi:tn.current;return i=ga(e,i),oa(e,s),n=cv(t,e,n,r,i,s),r=uv(),t!==null&&!hn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Xr(t,e,s)):(Ze&&r&&Xy(e),e.flags|=1,rn(t,e,n,s),e.child)}function Nx(t,e,n,r,s){if(gn(n)){var i=!0;vh(e)}else i=!1;if(oa(e,s),e.stateNode===null)Md(t,e),WT(e,n,r),xg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=qn(d):(d=gn(n)?Xi:tn.current,d=ga(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==d)&&Cx(e,o,r,d),bs=!1;var m=e.memoizedState;o.state=m,Eh(e,r,o,s),l=e.memoizedState,a!==r||m!==l||mn.current||bs?(typeof h=="function"&&(_g(e,n,h,r),l=e.memoizedState),(a=bs||Px(e,n,a,r,m,l,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),o.props=r,o.state=l,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,TT(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:tr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=qn(l):(l=gn(n)?Xi:tn.current,l=ga(e,l));var y=n.getDerivedStateFromProps;(h=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==l)&&Cx(e,o,r,l),bs=!1,m=e.memoizedState,o.state=m,Eh(e,r,o,s);var _=e.memoizedState;a!==f||m!==_||mn.current||bs?(typeof y=="function"&&(_g(e,n,y,r),_=e.memoizedState),(d=bs||Px(e,n,d,r,m,_,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=_),o.props=r,o.state=_,o.context=l,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Eg(t,e,n,r,i,s)}function Eg(t,e,n,r,s,i){YT(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&xx(e,n,!1),Xr(t,e,i);r=e.stateNode,_2.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=va(e,t.child,null,i),e.child=va(e,null,a,i)):rn(t,e,a,i),e.memoizedState=r.state,s&&xx(e,n,!0),e.child}function XT(t){var e=t.stateNode;e.pendingContext?_x(t,e.pendingContext,e.pendingContext!==e.context):e.context&&_x(t,e.context,!1),iv(t,e.containerInfo)}function Vx(t,e,n,r,s){return ya(),Zy(s),e.flags|=256,rn(t,e,n,r),e.child}var Tg={dehydrated:null,treeContext:null,retryLane:0};function Sg(t){return{baseLanes:t,cachePool:null,transitions:null}}function JT(t,e,n){var r=e.pendingProps,s=nt.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),We(nt,s&1),t===null)return yg(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Pf(o,r,0,null),t=qi(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Sg(n),e.memoizedState=Tg,t):fv(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return x2(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=Ks(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=Ks(a,i):(i=qi(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Sg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Tg,r}return i=t.child,t=i.sibling,r=Ks(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function fv(t,e){return e=Pf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function td(t,e,n,r){return r!==null&&Zy(r),va(e,t.child,null,n),t=fv(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function x2(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=tm(Error(H(422))),td(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Pf({mode:"visible",children:r.children},s,0,null),i=qi(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&va(e,t.child,null,o),e.child.memoizedState=Sg(o),e.memoizedState=Tg,i);if(!(e.mode&1))return td(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(H(419)),r=tm(i,r,void 0),td(t,e,o,r)}if(a=(o&t.childLanes)!==0,hn||a){if(r=Mt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Yr(t,s),ar(r,t,s,-1))}return _v(),r=tm(Error(H(421))),td(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=j2.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Rn=Gs(s.nextSibling),Dn=e,Ze=!0,sr=null,t!==null&&(zn[Un++]=Vr,zn[Un++]=Mr,zn[Un++]=Ji,Vr=t.id,Mr=t.overflow,Ji=e),e=fv(e,r.children),e.flags|=4096,e)}function Mx(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),vg(t.return,e,n)}function nm(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function ZT(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(rn(t,e,r.children,n),r=nt.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Mx(t,n,e);else if(t.tag===19)Mx(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(We(nt,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Th(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),nm(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Th(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}nm(e,!0,n,null,i);break;case"together":nm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Md(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Xr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),eo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(H(153));if(e.child!==null){for(t=e.child,n=Ks(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ks(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function w2(t,e,n){switch(e.tag){case 3:XT(e),ya();break;case 5:ST(e);break;case 1:gn(e.type)&&vh(e);break;case 4:iv(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;We(wh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(We(nt,nt.current&1),e.flags|=128,null):n&e.child.childLanes?JT(t,e,n):(We(nt,nt.current&1),t=Xr(t,e,n),t!==null?t.sibling:null);We(nt,nt.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return ZT(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),We(nt,nt.current),r)break;return null;case 22:case 23:return e.lanes=0,QT(t,e,n)}return Xr(t,e,n)}var eS,bg,tS,nS;eS=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};bg=function(){};tS=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,zi(Tr.current);var i=null;switch(n){case"input":s=Km(t,s),r=Km(t,r),i=[];break;case"select":s=at({},s,{value:void 0}),r=at({},r,{value:void 0}),i=[];break;case"textarea":s=Xm(t,s),r=Xm(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=gh)}Zm(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(_c.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var l=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&l!==a&&(l!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(i||(i=[]),i.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(_c.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&Ke("scroll",t),i||a===l||(i=[])):(i=i||[]).push(d,l))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};nS=function(t,e,n,r){n!==r&&(e.flags|=4)};function kl(t,e){if(!Ze)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function I2(t,e,n){var r=e.pendingProps;switch(Jy(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(e),null;case 1:return gn(e.type)&&yh(),Kt(e),null;case 3:return r=e.stateNode,_a(),Ye(mn),Ye(tn),av(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Zu(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,sr!==null&&($g(sr),sr=null))),bg(t,e),Kt(e),null;case 5:ov(e);var s=zi(kc.current);if(n=e.type,t!==null&&e.stateNode!=null)tS(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(H(166));return Kt(e),null}if(t=zi(Tr.current),Zu(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[xr]=e,r[Cc]=i,t=(e.mode&1)!==0,n){case"dialog":Ke("cancel",r),Ke("close",r);break;case"iframe":case"object":case"embed":Ke("load",r);break;case"video":case"audio":for(s=0;s<Ul.length;s++)Ke(Ul[s],r);break;case"source":Ke("error",r);break;case"img":case"image":case"link":Ke("error",r),Ke("load",r);break;case"details":Ke("toggle",r);break;case"input":H0(r,i),Ke("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ke("invalid",r);break;case"textarea":K0(r,i),Ke("invalid",r)}Zm(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&Ju(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&Ju(r.textContent,a,t),s=["children",""+a]):_c.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ke("scroll",r)}switch(n){case"input":Gu(r),q0(r,i,!0);break;case"textarea":Gu(r),Q0(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=gh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=RE(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[xr]=e,t[Cc]=r,eS(t,e,!1,!1),e.stateNode=t;e:{switch(o=eg(n,r),n){case"dialog":Ke("cancel",t),Ke("close",t),s=r;break;case"iframe":case"object":case"embed":Ke("load",t),s=r;break;case"video":case"audio":for(s=0;s<Ul.length;s++)Ke(Ul[s],t);s=r;break;case"source":Ke("error",t),s=r;break;case"img":case"image":case"link":Ke("error",t),Ke("load",t),s=r;break;case"details":Ke("toggle",t),s=r;break;case"input":H0(t,r),s=Km(t,r),Ke("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=at({},r,{value:void 0}),Ke("invalid",t);break;case"textarea":K0(t,r),s=Xm(t,r),Ke("invalid",t);break;default:s=r}Zm(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?jE(t,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&kE(t,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&xc(t,l):typeof l=="number"&&xc(t,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(_c.hasOwnProperty(i)?l!=null&&i==="onScroll"&&Ke("scroll",t):l!=null&&My(t,i,l,o))}switch(n){case"input":Gu(t),q0(t,r,!1);break;case"textarea":Gu(t),Q0(t);break;case"option":r.value!=null&&t.setAttribute("value",""+si(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?na(t,!!r.multiple,i,!1):r.defaultValue!=null&&na(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=gh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Kt(e),null;case 6:if(t&&e.stateNode!=null)nS(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(H(166));if(n=zi(kc.current),zi(Tr.current),Zu(e)){if(r=e.stateNode,n=e.memoizedProps,r[xr]=e,(i=r.nodeValue!==n)&&(t=Dn,t!==null))switch(t.tag){case 3:Ju(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&Ju(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[xr]=e,e.stateNode=r}return Kt(e),null;case 13:if(Ye(nt),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Ze&&Rn!==null&&e.mode&1&&!(e.flags&128))xT(),ya(),e.flags|=98560,i=!1;else if(i=Zu(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(H(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(H(317));i[xr]=e}else ya(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kt(e),i=!1}else sr!==null&&($g(sr),sr=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||nt.current&1?Pt===0&&(Pt=3):_v())),e.updateQueue!==null&&(e.flags|=4),Kt(e),null);case 4:return _a(),bg(t,e),t===null&&Ac(e.stateNode.containerInfo),Kt(e),null;case 10:return nv(e.type._context),Kt(e),null;case 17:return gn(e.type)&&yh(),Kt(e),null;case 19:if(Ye(nt),i=e.memoizedState,i===null)return Kt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)kl(i,!1);else{if(Pt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Th(t),o!==null){for(e.flags|=128,kl(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return We(nt,nt.current&1|2),e.child}t=t.sibling}i.tail!==null&&ft()>wa&&(e.flags|=128,r=!0,kl(i,!1),e.lanes=4194304)}else{if(!r)if(t=Th(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),kl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!Ze)return Kt(e),null}else 2*ft()-i.renderingStartTime>wa&&n!==1073741824&&(e.flags|=128,r=!0,kl(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ft(),e.sibling=null,n=nt.current,We(nt,r?n&1|2:n&1),e):(Kt(e),null);case 22:case 23:return vv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Sn&1073741824&&(Kt(e),e.subtreeFlags&6&&(e.flags|=8192)):Kt(e),null;case 24:return null;case 25:return null}throw Error(H(156,e.tag))}function E2(t,e){switch(Jy(e),e.tag){case 1:return gn(e.type)&&yh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return _a(),Ye(mn),Ye(tn),av(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return ov(e),null;case 13:if(Ye(nt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(H(340));ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ye(nt),null;case 4:return _a(),null;case 10:return nv(e.type._context),null;case 22:case 23:return vv(),null;case 24:return null;default:return null}}var nd=!1,Jt=!1,T2=typeof WeakSet=="function"?WeakSet:Set,se=null;function Jo(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){ct(t,e,r)}else n.current=null}function Ag(t,e,n){try{n()}catch(r){ct(t,e,r)}}var Ox=!1;function S2(t,e){if(ug=fh,t=aT(),Yy(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var y;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(y=f.firstChild)!==null;)m=f,f=y;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(l=o),(y=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=y}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(dg={focusedElem:t,selectionRange:n},fh=!1,se=e;se!==null;)if(e=se,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,se=t;else for(;se!==null;){e=se;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var S=_.memoizedProps,A=_.memoizedState,I=e.stateNode,w=I.getSnapshotBeforeUpdate(e.elementType===e.type?S:tr(e.type,S),A);I.__reactInternalSnapshotBeforeUpdate=w}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(H(163))}}catch(j){ct(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,se=t;break}se=e.return}return _=Ox,Ox=!1,_}function sc(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Ag(e,n,i)}s=s.next}while(s!==r)}}function bf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Pg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function rS(t){var e=t.alternate;e!==null&&(t.alternate=null,rS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[xr],delete e[Cc],delete e[pg],delete e[a2],delete e[l2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function sS(t){return t.tag===5||t.tag===3||t.tag===4}function Lx(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||sS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Cg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=gh));else if(r!==4&&(t=t.child,t!==null))for(Cg(t,e,n),t=t.sibling;t!==null;)Cg(t,e,n),t=t.sibling}function Rg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(Rg(t,e,n),t=t.sibling;t!==null;)Rg(t,e,n),t=t.sibling}var Ft=null,nr=!1;function vs(t,e,n){for(n=n.child;n!==null;)iS(t,e,n),n=n.sibling}function iS(t,e,n){if(Er&&typeof Er.onCommitFiberUnmount=="function")try{Er.onCommitFiberUnmount(vf,n)}catch{}switch(n.tag){case 5:Jt||Jo(n,e);case 6:var r=Ft,s=nr;Ft=null,vs(t,e,n),Ft=r,nr=s,Ft!==null&&(nr?(t=Ft,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ft.removeChild(n.stateNode));break;case 18:Ft!==null&&(nr?(t=Ft,n=n.stateNode,t.nodeType===8?Qp(t.parentNode,n):t.nodeType===1&&Qp(t,n),Tc(t)):Qp(Ft,n.stateNode));break;case 4:r=Ft,s=nr,Ft=n.stateNode.containerInfo,nr=!0,vs(t,e,n),Ft=r,nr=s;break;case 0:case 11:case 14:case 15:if(!Jt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Ag(n,e,o),s=s.next}while(s!==r)}vs(t,e,n);break;case 1:if(!Jt&&(Jo(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){ct(n,e,a)}vs(t,e,n);break;case 21:vs(t,e,n);break;case 22:n.mode&1?(Jt=(r=Jt)||n.memoizedState!==null,vs(t,e,n),Jt=r):vs(t,e,n);break;default:vs(t,e,n)}}function Fx(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new T2),e.forEach(function(r){var s=$2.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Jn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ft=a.stateNode,nr=!1;break e;case 3:Ft=a.stateNode.containerInfo,nr=!0;break e;case 4:Ft=a.stateNode.containerInfo,nr=!0;break e}a=a.return}if(Ft===null)throw Error(H(160));iS(i,o,s),Ft=null,nr=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(d){ct(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)oS(e,t),e=e.sibling}function oS(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Jn(e,t),pr(t),r&4){try{sc(3,t,t.return),bf(3,t)}catch(S){ct(t,t.return,S)}try{sc(5,t,t.return)}catch(S){ct(t,t.return,S)}}break;case 1:Jn(e,t),pr(t),r&512&&n!==null&&Jo(n,n.return);break;case 5:if(Jn(e,t),pr(t),r&512&&n!==null&&Jo(n,n.return),t.flags&32){var s=t.stateNode;try{xc(s,"")}catch(S){ct(t,t.return,S)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&PE(s,i),eg(a,o);var d=eg(a,i);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?jE(s,f):h==="dangerouslySetInnerHTML"?kE(s,f):h==="children"?xc(s,f):My(s,h,f,d)}switch(a){case"input":Qm(s,i);break;case"textarea":CE(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var y=i.value;y!=null?na(s,!!i.multiple,y,!1):m!==!!i.multiple&&(i.defaultValue!=null?na(s,!!i.multiple,i.defaultValue,!0):na(s,!!i.multiple,i.multiple?[]:"",!1))}s[Cc]=i}catch(S){ct(t,t.return,S)}}break;case 6:if(Jn(e,t),pr(t),r&4){if(t.stateNode===null)throw Error(H(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(S){ct(t,t.return,S)}}break;case 3:if(Jn(e,t),pr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Tc(e.containerInfo)}catch(S){ct(t,t.return,S)}break;case 4:Jn(e,t),pr(t);break;case 13:Jn(e,t),pr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(gv=ft())),r&4&&Fx(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Jt=(d=Jt)||h,Jn(e,t),Jt=d):Jn(e,t),pr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(se=t,h=t.child;h!==null;){for(f=se=h;se!==null;){switch(m=se,y=m.child,m.tag){case 0:case 11:case 14:case 15:sc(4,m,m.return);break;case 1:Jo(m,m.return);var _=m.stateNode;if(typeof _.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(S){ct(r,n,S)}}break;case 5:Jo(m,m.return);break;case 22:if(m.memoizedState!==null){Ux(f);continue}}y!==null?(y.return=m,se=y):Ux(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=DE("display",o))}catch(S){ct(t,t.return,S)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(S){ct(t,t.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Jn(e,t),pr(t),r&4&&Fx(t);break;case 21:break;default:Jn(e,t),pr(t)}}function pr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(sS(n)){var r=n;break e}n=n.return}throw Error(H(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(xc(s,""),r.flags&=-33);var i=Lx(t);Rg(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Lx(t);Cg(t,a,o);break;default:throw Error(H(161))}}catch(l){ct(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function b2(t,e,n){se=t,aS(t)}function aS(t,e,n){for(var r=(t.mode&1)!==0;se!==null;){var s=se,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||nd;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||Jt;a=nd;var d=Jt;if(nd=o,(Jt=l)&&!d)for(se=s;se!==null;)o=se,l=o.child,o.tag===22&&o.memoizedState!==null?Bx(s):l!==null?(l.return=o,se=l):Bx(s);for(;i!==null;)se=i,aS(i),i=i.sibling;se=s,nd=a,Jt=d}zx(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,se=i):zx(t)}}function zx(t){for(;se!==null;){var e=se;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Jt||bf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Jt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:tr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Sx(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Sx(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Tc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(H(163))}Jt||e.flags&512&&Pg(e)}catch(m){ct(e,e.return,m)}}if(e===t){se=null;break}if(n=e.sibling,n!==null){n.return=e.return,se=n;break}se=e.return}}function Ux(t){for(;se!==null;){var e=se;if(e===t){se=null;break}var n=e.sibling;if(n!==null){n.return=e.return,se=n;break}se=e.return}}function Bx(t){for(;se!==null;){var e=se;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{bf(4,e)}catch(l){ct(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(l){ct(e,s,l)}}var i=e.return;try{Pg(e)}catch(l){ct(e,i,l)}break;case 5:var o=e.return;try{Pg(e)}catch(l){ct(e,o,l)}}}catch(l){ct(e,e.return,l)}if(e===t){se=null;break}var a=e.sibling;if(a!==null){a.return=e.return,se=a;break}se=e.return}}var A2=Math.ceil,Ah=rs.ReactCurrentDispatcher,pv=rs.ReactCurrentOwner,Hn=rs.ReactCurrentBatchConfig,Ce=0,Mt=null,wt=null,Bt=0,Sn=0,Zo=di(0),Pt=0,Nc=null,eo=0,Af=0,mv=0,ic=null,dn=null,gv=0,wa=1/0,Dr=null,Ph=!1,kg=null,Hs=null,rd=!1,Ns=null,Ch=0,oc=0,Dg=null,Od=-1,Ld=0;function on(){return Ce&6?ft():Od!==-1?Od:Od=ft()}function qs(t){return t.mode&1?Ce&2&&Bt!==0?Bt&-Bt:u2.transition!==null?(Ld===0&&(Ld=WE()),Ld):(t=Ne,t!==0||(t=window.event,t=t===void 0?16:JE(t.type)),t):1}function ar(t,e,n,r){if(50<oc)throw oc=0,Dg=null,Error(H(185));su(t,n,r),(!(Ce&2)||t!==Mt)&&(t===Mt&&(!(Ce&2)&&(Af|=n),Pt===4&&Cs(t,Bt)),yn(t,r),n===1&&Ce===0&&!(e.mode&1)&&(wa=ft()+500,Ef&&hi()))}function yn(t,e){var n=t.callbackNode;uk(t,e);var r=hh(t,t===Mt?Bt:0);if(r===0)n!==null&&J0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&J0(n),e===1)t.tag===0?c2(Gx.bind(null,t)):yT(Gx.bind(null,t)),i2(function(){!(Ce&6)&&hi()}),n=null;else{switch(HE(r)){case 1:n=Uy;break;case 4:n=BE;break;case 16:n=dh;break;case 536870912:n=GE;break;default:n=dh}n=mS(n,lS.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lS(t,e){if(Od=-1,Ld=0,Ce&6)throw Error(H(327));var n=t.callbackNode;if(aa()&&t.callbackNode!==n)return null;var r=hh(t,t===Mt?Bt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Rh(t,r);else{e=r;var s=Ce;Ce|=2;var i=uS();(Mt!==t||Bt!==e)&&(Dr=null,wa=ft()+500,Hi(t,e));do try{R2();break}catch(a){cS(t,a)}while(!0);tv(),Ah.current=i,Ce=s,wt!==null?e=0:(Mt=null,Bt=0,e=Pt)}if(e!==0){if(e===2&&(s=ig(t),s!==0&&(r=s,e=jg(t,s))),e===1)throw n=Nc,Hi(t,0),Cs(t,r),yn(t,ft()),n;if(e===6)Cs(t,r);else{if(s=t.current.alternate,!(r&30)&&!P2(s)&&(e=Rh(t,r),e===2&&(i=ig(t),i!==0&&(r=i,e=jg(t,i))),e===1))throw n=Nc,Hi(t,0),Cs(t,r),yn(t,ft()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(H(345));case 2:ki(t,dn,Dr);break;case 3:if(Cs(t,r),(r&130023424)===r&&(e=gv+500-ft(),10<e)){if(hh(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){on(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=fg(ki.bind(null,t,dn,Dr),e);break}ki(t,dn,Dr);break;case 4:if(Cs(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-or(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=ft()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*A2(r/1960))-r,10<r){t.timeoutHandle=fg(ki.bind(null,t,dn,Dr),r);break}ki(t,dn,Dr);break;case 5:ki(t,dn,Dr);break;default:throw Error(H(329))}}}return yn(t,ft()),t.callbackNode===n?lS.bind(null,t):null}function jg(t,e){var n=ic;return t.current.memoizedState.isDehydrated&&(Hi(t,e).flags|=256),t=Rh(t,e),t!==2&&(e=dn,dn=n,e!==null&&$g(e)),t}function $g(t){dn===null?dn=t:dn.push.apply(dn,t)}function P2(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!dr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Cs(t,e){for(e&=~mv,e&=~Af,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-or(e),r=1<<n;t[n]=-1,e&=~r}}function Gx(t){if(Ce&6)throw Error(H(327));aa();var e=hh(t,0);if(!(e&1))return yn(t,ft()),null;var n=Rh(t,e);if(t.tag!==0&&n===2){var r=ig(t);r!==0&&(e=r,n=jg(t,r))}if(n===1)throw n=Nc,Hi(t,0),Cs(t,e),yn(t,ft()),n;if(n===6)throw Error(H(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ki(t,dn,Dr),yn(t,ft()),null}function yv(t,e){var n=Ce;Ce|=1;try{return t(e)}finally{Ce=n,Ce===0&&(wa=ft()+500,Ef&&hi())}}function to(t){Ns!==null&&Ns.tag===0&&!(Ce&6)&&aa();var e=Ce;Ce|=1;var n=Hn.transition,r=Ne;try{if(Hn.transition=null,Ne=1,t)return t()}finally{Ne=r,Hn.transition=n,Ce=e,!(Ce&6)&&hi()}}function vv(){Sn=Zo.current,Ye(Zo)}function Hi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,s2(n)),wt!==null)for(n=wt.return;n!==null;){var r=n;switch(Jy(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&yh();break;case 3:_a(),Ye(mn),Ye(tn),av();break;case 5:ov(r);break;case 4:_a();break;case 13:Ye(nt);break;case 19:Ye(nt);break;case 10:nv(r.type._context);break;case 22:case 23:vv()}n=n.return}if(Mt=t,wt=t=Ks(t.current,null),Bt=Sn=e,Pt=0,Nc=null,mv=Af=eo=0,dn=ic=null,Fi!==null){for(e=0;e<Fi.length;e++)if(n=Fi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Fi=null}return t}function cS(t,e){do{var n=wt;try{if(tv(),Nd.current=bh,Sh){for(var r=ot.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Sh=!1}if(Zi=0,$t=bt=ot=null,rc=!1,Dc=0,pv.current=null,n===null||n.return===null){Pt=1,Nc=e,wt=null;break}e:{var i=t,o=n.return,a=n,l=e;if(e=Bt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var y=kx(o);if(y!==null){y.flags&=-257,Dx(y,o,a,i,e),y.mode&1&&Rx(i,d,e),e=y,l=d;var _=e.updateQueue;if(_===null){var S=new Set;S.add(l),e.updateQueue=S}else _.add(l);break e}else{if(!(e&1)){Rx(i,d,e),_v();break e}l=Error(H(426))}}else if(Ze&&a.mode&1){var A=kx(o);if(A!==null){!(A.flags&65536)&&(A.flags|=256),Dx(A,o,a,i,e),Zy(xa(l,a));break e}}i=l=xa(l,a),Pt!==4&&(Pt=2),ic===null?ic=[i]:ic.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=HT(i,l,e);Tx(i,I);break e;case 1:a=l;var w=i.type,x=i.stateNode;if(!(i.flags&128)&&(typeof w.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Hs===null||!Hs.has(x)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=qT(i,a,e);Tx(i,j);break e}}i=i.return}while(i!==null)}hS(n)}catch(D){e=D,wt===n&&n!==null&&(wt=n=n.return);continue}break}while(!0)}function uS(){var t=Ah.current;return Ah.current=bh,t===null?bh:t}function _v(){(Pt===0||Pt===3||Pt===2)&&(Pt=4),Mt===null||!(eo&268435455)&&!(Af&268435455)||Cs(Mt,Bt)}function Rh(t,e){var n=Ce;Ce|=2;var r=uS();(Mt!==t||Bt!==e)&&(Dr=null,Hi(t,e));do try{C2();break}catch(s){cS(t,s)}while(!0);if(tv(),Ce=n,Ah.current=r,wt!==null)throw Error(H(261));return Mt=null,Bt=0,Pt}function C2(){for(;wt!==null;)dS(wt)}function R2(){for(;wt!==null&&!tk();)dS(wt)}function dS(t){var e=pS(t.alternate,t,Sn);t.memoizedProps=t.pendingProps,e===null?hS(t):wt=e,pv.current=null}function hS(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=E2(n,e),n!==null){n.flags&=32767,wt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Pt=6,wt=null;return}}else if(n=I2(n,e,Sn),n!==null){wt=n;return}if(e=e.sibling,e!==null){wt=e;return}wt=e=t}while(e!==null);Pt===0&&(Pt=5)}function ki(t,e,n){var r=Ne,s=Hn.transition;try{Hn.transition=null,Ne=1,k2(t,e,n,r)}finally{Hn.transition=s,Ne=r}return null}function k2(t,e,n,r){do aa();while(Ns!==null);if(Ce&6)throw Error(H(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(H(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(dk(t,i),t===Mt&&(wt=Mt=null,Bt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||rd||(rd=!0,mS(dh,function(){return aa(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Hn.transition,Hn.transition=null;var o=Ne;Ne=1;var a=Ce;Ce|=4,pv.current=null,S2(t,n),oS(n,t),Xk(dg),fh=!!ug,dg=ug=null,t.current=n,b2(n),nk(),Ce=a,Ne=o,Hn.transition=i}else t.current=n;if(rd&&(rd=!1,Ns=t,Ch=s),i=t.pendingLanes,i===0&&(Hs=null),ik(n.stateNode),yn(t,ft()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Ph)throw Ph=!1,t=kg,kg=null,t;return Ch&1&&t.tag!==0&&aa(),i=t.pendingLanes,i&1?t===Dg?oc++:(oc=0,Dg=t):oc=0,hi(),null}function aa(){if(Ns!==null){var t=HE(Ch),e=Hn.transition,n=Ne;try{if(Hn.transition=null,Ne=16>t?16:t,Ns===null)var r=!1;else{if(t=Ns,Ns=null,Ch=0,Ce&6)throw Error(H(331));var s=Ce;for(Ce|=4,se=t.current;se!==null;){var i=se,o=i.child;if(se.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var d=a[l];for(se=d;se!==null;){var h=se;switch(h.tag){case 0:case 11:case 15:sc(8,h,i)}var f=h.child;if(f!==null)f.return=h,se=f;else for(;se!==null;){h=se;var m=h.sibling,y=h.return;if(rS(h),h===d){se=null;break}if(m!==null){m.return=y,se=m;break}se=y}}}var _=i.alternate;if(_!==null){var S=_.child;if(S!==null){_.child=null;do{var A=S.sibling;S.sibling=null,S=A}while(S!==null)}}se=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,se=o;else e:for(;se!==null;){if(i=se,i.flags&2048)switch(i.tag){case 0:case 11:case 15:sc(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,se=I;break e}se=i.return}}var w=t.current;for(se=w;se!==null;){o=se;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,se=x;else e:for(o=w;se!==null;){if(a=se,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:bf(9,a)}}catch(D){ct(a,a.return,D)}if(a===o){se=null;break e}var j=a.sibling;if(j!==null){j.return=a.return,se=j;break e}se=a.return}}if(Ce=s,hi(),Er&&typeof Er.onPostCommitFiberRoot=="function")try{Er.onPostCommitFiberRoot(vf,t)}catch{}r=!0}return r}finally{Ne=n,Hn.transition=e}}return!1}function Wx(t,e,n){e=xa(n,e),e=HT(t,e,1),t=Ws(t,e,1),e=on(),t!==null&&(su(t,1,e),yn(t,e))}function ct(t,e,n){if(t.tag===3)Wx(t,t,n);else for(;e!==null;){if(e.tag===3){Wx(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Hs===null||!Hs.has(r))){t=xa(n,t),t=qT(e,t,1),e=Ws(e,t,1),t=on(),e!==null&&(su(e,1,t),yn(e,t));break}}e=e.return}}function D2(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=on(),t.pingedLanes|=t.suspendedLanes&n,Mt===t&&(Bt&n)===n&&(Pt===4||Pt===3&&(Bt&130023424)===Bt&&500>ft()-gv?Hi(t,0):mv|=n),yn(t,e)}function fS(t,e){e===0&&(t.mode&1?(e=qu,qu<<=1,!(qu&130023424)&&(qu=4194304)):e=1);var n=on();t=Yr(t,e),t!==null&&(su(t,e,n),yn(t,n))}function j2(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),fS(t,n)}function $2(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(H(314))}r!==null&&r.delete(e),fS(t,n)}var pS;pS=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||mn.current)hn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return hn=!1,w2(t,e,n);hn=!!(t.flags&131072)}else hn=!1,Ze&&e.flags&1048576&&vT(e,xh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Md(t,e),t=e.pendingProps;var s=ga(e,tn.current);oa(e,n),s=cv(null,e,r,t,s,n);var i=uv();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,gn(r)?(i=!0,vh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,sv(e),s.updater=Sf,e.stateNode=s,s._reactInternals=e,xg(e,r,t,n),e=Eg(null,e,r,!0,i,n)):(e.tag=0,Ze&&i&&Xy(e),rn(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Md(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=V2(r),t=tr(r,t),s){case 0:e=Ig(null,e,r,t,n);break e;case 1:e=Nx(null,e,r,t,n);break e;case 11:e=jx(null,e,r,t,n);break e;case 14:e=$x(null,e,r,tr(r.type,t),n);break e}throw Error(H(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:tr(r,s),Ig(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:tr(r,s),Nx(t,e,r,s,n);case 3:e:{if(XT(e),t===null)throw Error(H(387));r=e.pendingProps,i=e.memoizedState,s=i.element,TT(t,e),Eh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=xa(Error(H(423)),e),e=Vx(t,e,r,n,s);break e}else if(r!==s){s=xa(Error(H(424)),e),e=Vx(t,e,r,n,s);break e}else for(Rn=Gs(e.stateNode.containerInfo.firstChild),Dn=e,Ze=!0,sr=null,n=IT(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ya(),r===s){e=Xr(t,e,n);break e}rn(t,e,r,n)}e=e.child}return e;case 5:return ST(e),t===null&&yg(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,hg(r,s)?o=null:i!==null&&hg(r,i)&&(e.flags|=32),YT(t,e),rn(t,e,o,n),e.child;case 6:return t===null&&yg(e),null;case 13:return JT(t,e,n);case 4:return iv(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=va(e,null,r,n):rn(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:tr(r,s),jx(t,e,r,s,n);case 7:return rn(t,e,e.pendingProps,n),e.child;case 8:return rn(t,e,e.pendingProps.children,n),e.child;case 12:return rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,We(wh,r._currentValue),r._currentValue=o,i!==null)if(dr(i.value,o)){if(i.children===s.children&&!mn.current){e=Xr(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=Ur(-1,n&-n),l.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?l.next=l:(l.next=h.next,h.next=l),d.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),vg(i.return,n,e),a.lanes|=n;break}l=l.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(H(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),vg(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}rn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,oa(e,n),s=qn(s),r=r(s),e.flags|=1,rn(t,e,r,n),e.child;case 14:return r=e.type,s=tr(r,e.pendingProps),s=tr(r.type,s),$x(t,e,r,s,n);case 15:return KT(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:tr(r,s),Md(t,e),e.tag=1,gn(r)?(t=!0,vh(e)):t=!1,oa(e,n),WT(e,r,s),xg(e,r,s,n),Eg(null,e,r,!0,t,n);case 19:return ZT(t,e,n);case 22:return QT(t,e,n)}throw Error(H(156,e.tag))};function mS(t,e){return UE(t,e)}function N2(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,n,r){return new N2(t,e,n,r)}function xv(t){return t=t.prototype,!(!t||!t.isReactComponent)}function V2(t){if(typeof t=="function")return xv(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Ly)return 11;if(t===Fy)return 14}return 2}function Ks(t,e){var n=t.alternate;return n===null?(n=Gn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Fd(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")xv(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Bo:return qi(n.children,s,i,e);case Oy:o=8,s|=8;break;case Gm:return t=Gn(12,n,e,s|2),t.elementType=Gm,t.lanes=i,t;case Wm:return t=Gn(13,n,e,s),t.elementType=Wm,t.lanes=i,t;case Hm:return t=Gn(19,n,e,s),t.elementType=Hm,t.lanes=i,t;case SE:return Pf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case EE:o=10;break e;case TE:o=9;break e;case Ly:o=11;break e;case Fy:o=14;break e;case Ss:o=16,r=null;break e}throw Error(H(130,t==null?t:typeof t,""))}return e=Gn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function qi(t,e,n,r){return t=Gn(7,t,r,e),t.lanes=n,t}function Pf(t,e,n,r){return t=Gn(22,t,r,e),t.elementType=SE,t.lanes=n,t.stateNode={isHidden:!1},t}function rm(t,e,n){return t=Gn(6,t,null,e),t.lanes=n,t}function sm(t,e,n){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function M2(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Op(0),this.expirationTimes=Op(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Op(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function wv(t,e,n,r,s,i,o,a,l){return t=new M2(t,e,n,a,l),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Gn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},sv(i),t}function O2(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Uo,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function gS(t){if(!t)return ii;t=t._reactInternals;e:{if(yo(t)!==t||t.tag!==1)throw Error(H(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(gn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(H(171))}if(t.tag===1){var n=t.type;if(gn(n))return gT(t,n,e)}return e}function yS(t,e,n,r,s,i,o,a,l){return t=wv(n,r,!0,t,s,i,o,a,l),t.context=gS(null),n=t.current,r=on(),s=qs(n),i=Ur(r,s),i.callback=e??null,Ws(n,i,s),t.current.lanes=s,su(t,s,r),yn(t,r),t}function Cf(t,e,n,r){var s=e.current,i=on(),o=qs(s);return n=gS(n),e.context===null?e.context=n:e.pendingContext=n,e=Ur(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Ws(s,e,o),t!==null&&(ar(t,s,o,i),$d(t,s,o)),o}function kh(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Hx(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Iv(t,e){Hx(t,e),(t=t.alternate)&&Hx(t,e)}function L2(){return null}var vS=typeof reportError=="function"?reportError:function(t){console.error(t)};function Ev(t){this._internalRoot=t}Rf.prototype.render=Ev.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(H(409));Cf(t,e,null,null)};Rf.prototype.unmount=Ev.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;to(function(){Cf(null,t,null,null)}),e[Qr]=null}};function Rf(t){this._internalRoot=t}Rf.prototype.unstable_scheduleHydration=function(t){if(t){var e=QE();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ps.length&&e!==0&&e<Ps[n].priority;n++);Ps.splice(n,0,t),n===0&&XE(t)}};function Tv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function kf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function qx(){}function F2(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=kh(o);i.call(d)}}var o=yS(e,r,t,0,null,!1,!1,"",qx);return t._reactRootContainer=o,t[Qr]=o.current,Ac(t.nodeType===8?t.parentNode:t),to(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=kh(l);a.call(d)}}var l=wv(t,0,!1,null,null,!1,!1,"",qx);return t._reactRootContainer=l,t[Qr]=l.current,Ac(t.nodeType===8?t.parentNode:t),to(function(){Cf(e,l,n,r)}),l}function Df(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var l=kh(o);a.call(l)}}Cf(e,o,t,s)}else o=F2(n,e,t,s,r);return kh(o)}qE=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=zl(e.pendingLanes);n!==0&&(By(e,n|1),yn(e,ft()),!(Ce&6)&&(wa=ft()+500,hi()))}break;case 13:to(function(){var r=Yr(t,1);if(r!==null){var s=on();ar(r,t,1,s)}}),Iv(t,1)}};Gy=function(t){if(t.tag===13){var e=Yr(t,134217728);if(e!==null){var n=on();ar(e,t,134217728,n)}Iv(t,134217728)}};KE=function(t){if(t.tag===13){var e=qs(t),n=Yr(t,e);if(n!==null){var r=on();ar(n,t,e,r)}Iv(t,e)}};QE=function(){return Ne};YE=function(t,e){var n=Ne;try{return Ne=t,e()}finally{Ne=n}};ng=function(t,e,n){switch(e){case"input":if(Qm(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=If(r);if(!s)throw Error(H(90));AE(r),Qm(r,s)}}}break;case"textarea":CE(t,n);break;case"select":e=n.value,e!=null&&na(t,!!n.multiple,e,!1)}};VE=yv;ME=to;var z2={usingClientEntryPoint:!1,Events:[ou,qo,If,$E,NE,yv]},Dl={findFiberByHostInstance:Li,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},U2={bundleType:Dl.bundleType,version:Dl.version,rendererPackageName:Dl.rendererPackageName,rendererConfig:Dl.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=FE(t),t===null?null:t.stateNode},findFiberByHostInstance:Dl.findFiberByHostInstance||L2,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sd.isDisabled&&sd.supportsFiber)try{vf=sd.inject(U2),Er=sd}catch{}}Vn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=z2;Vn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Tv(e))throw Error(H(200));return O2(t,e,null,n)};Vn.createRoot=function(t,e){if(!Tv(t))throw Error(H(299));var n=!1,r="",s=vS;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=wv(t,1,!1,null,null,n,!1,r,s),t[Qr]=e.current,Ac(t.nodeType===8?t.parentNode:t),new Ev(e)};Vn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(H(188)):(t=Object.keys(t).join(","),Error(H(268,t)));return t=FE(e),t=t===null?null:t.stateNode,t};Vn.flushSync=function(t){return to(t)};Vn.hydrate=function(t,e,n){if(!kf(e))throw Error(H(200));return Df(null,t,e,!0,n)};Vn.hydrateRoot=function(t,e,n){if(!Tv(t))throw Error(H(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=vS;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=yS(e,null,t,1,n??null,s,!1,i,o),t[Qr]=e.current,Ac(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Rf(e)};Vn.render=function(t,e,n){if(!kf(e))throw Error(H(200));return Df(null,t,e,!1,n)};Vn.unmountComponentAtNode=function(t){if(!kf(t))throw Error(H(40));return t._reactRootContainer?(to(function(){Df(null,null,t,!1,function(){t._reactRootContainer=null,t[Qr]=null})}),!0):!1};Vn.unstable_batchedUpdates=yv;Vn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!kf(n))throw Error(H(200));if(t==null||t._reactInternals===void 0)throw Error(H(38));return Df(t,e,n,!1,r)};Vn.version="18.3.1-next-f1338f8080-20240426";function _S(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(_S)}catch(t){console.error(t)}}_S(),_E.exports=Vn;var B2=_E.exports,Kx=B2;Um.createRoot=Kx.createRoot,Um.hydrateRoot=Kx.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Vc(){return Vc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Vc.apply(this,arguments)}var Vs;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Vs||(Vs={}));const Qx="popstate";function G2(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return Ng("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:Dh(s)}return H2(e,n,null,t)}function Et(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Sv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function W2(){return Math.random().toString(36).substr(2,8)}function Yx(t,e){return{usr:t.state,key:t.key,idx:e}}function Ng(t,e,n,r){return n===void 0&&(n=null),Vc({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?Qa(e):e,{state:n,key:e&&e.key||r||W2()})}function Dh(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function Qa(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function H2(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Vs.Pop,l=null,d=h();d==null&&(d=0,o.replaceState(Vc({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Vs.Pop;let A=h(),I=A==null?null:A-d;d=A,l&&l({action:a,location:S.location,delta:I})}function m(A,I){a=Vs.Push;let w=Ng(S.location,A,I);d=h()+1;let x=Yx(w,d),j=S.createHref(w);try{o.pushState(x,"",j)}catch(D){if(D instanceof DOMException&&D.name==="DataCloneError")throw D;s.location.assign(j)}i&&l&&l({action:a,location:S.location,delta:1})}function y(A,I){a=Vs.Replace;let w=Ng(S.location,A,I);d=h();let x=Yx(w,d),j=S.createHref(w);o.replaceState(x,"",j),i&&l&&l({action:a,location:S.location,delta:0})}function _(A){let I=s.location.origin!=="null"?s.location.origin:s.location.href,w=typeof A=="string"?A:Dh(A);return w=w.replace(/ $/,"%20"),Et(I,"No window.location.(origin|href) available to create URL for href: "+w),new URL(w,I)}let S={get action(){return a},get location(){return t(s,o)},listen(A){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(Qx,f),l=A,()=>{s.removeEventListener(Qx,f),l=null}},createHref(A){return e(s,A)},createURL:_,encodeLocation(A){let I=_(A);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:y,go(A){return o.go(A)}};return S}var Xx;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Xx||(Xx={}));function q2(t,e,n){return n===void 0&&(n="/"),K2(t,e,n)}function K2(t,e,n,r){let s=typeof e=="string"?Qa(e):e,i=bv(s.pathname||"/",n);if(i==null)return null;let o=xS(t);Q2(o);let a=null;for(let l=0;a==null&&l<o.length;++l){let d=aD(i);a=sD(o[l],d)}return a}function xS(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(Et(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let d=Qs([r,l.relativePath]),h=n.concat(l);i.children&&i.children.length>0&&(Et(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),xS(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:nD(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let l of wS(i.path))s(i,o,l)}),e}function wS(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=wS(r.join("/")),a=[];return a.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&a.push(...o),a.map(l=>t.startsWith("/")&&l===""?"/":l)}function Q2(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:rD(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const Y2=/^:[\w-]+$/,X2=3,J2=2,Z2=1,eD=10,tD=-2,Jx=t=>t==="*";function nD(t,e){let n=t.split("/"),r=n.length;return n.some(Jx)&&(r+=tD),e&&(r+=J2),n.filter(s=>!Jx(s)).reduce((s,i)=>s+(Y2.test(i)?X2:i===""?Z2:eD),r)}function rD(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function sD(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let l=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=iD({path:l.relativePath,caseSensitive:l.caseSensitive,end:d},h),m=l.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:Qs([i,f.pathname]),pathnameBase:hD(Qs([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=Qs([i,f.pathnameBase]))}return o}function iD(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=oD(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:y}=h;if(m==="*"){let S=a[f]||"";o=i.slice(0,i.length-S.length).replace(/(.)\/+$/,"$1")}const _=a[f];return y&&!_?d[m]=void 0:d[m]=(_||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function oD(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Sv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function aD(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Sv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function bv(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const lD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,cD=t=>lD.test(t);function uD(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?Qa(t):t,i;if(n)if(cD(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Sv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=Zx(n.substring(1),"/"):i=Zx(n,e)}else i=e;return{pathname:i,search:fD(r),hash:pD(s)}}function Zx(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function im(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function dD(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function IS(t,e){let n=dD(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function ES(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=Qa(t):(s=Vc({},t),Et(!s.pathname||!s.pathname.includes("?"),im("?","pathname","search",s)),Et(!s.pathname||!s.pathname.includes("#"),im("#","pathname","hash",s)),Et(!s.search||!s.search.includes("#"),im("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let l=uD(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(d||h)&&(l.pathname+="/"),l}const Qs=t=>t.join("/").replace(/\/\/+/g,"/"),hD=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),fD=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,pD=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function mD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const TS=["post","put","patch","delete"];new Set(TS);const gD=["get",...TS];new Set(gD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Mc(){return Mc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Mc.apply(this,arguments)}const Av=V.createContext(null),yD=V.createContext(null),vo=V.createContext(null),jf=V.createContext(null),fi=V.createContext({outlet:null,matches:[],isDataRoute:!1}),SS=V.createContext(null);function vD(t,e){let{relative:n}=e===void 0?{}:e;lu()||Et(!1);let{basename:r,navigator:s}=V.useContext(vo),{hash:i,pathname:o,search:a}=AS(t,{relative:n}),l=o;return r!=="/"&&(l=o==="/"?r:Qs([r,o])),s.createHref({pathname:l,search:a,hash:i})}function lu(){return V.useContext(jf)!=null}function cu(){return lu()||Et(!1),V.useContext(jf).location}function bS(t){V.useContext(vo).static||V.useLayoutEffect(t)}function _o(){let{isDataRoute:t}=V.useContext(fi);return t?kD():_D()}function _D(){lu()||Et(!1);let t=V.useContext(Av),{basename:e,future:n,navigator:r}=V.useContext(vo),{matches:s}=V.useContext(fi),{pathname:i}=cu(),o=JSON.stringify(IS(s,n.v7_relativeSplatPath)),a=V.useRef(!1);return bS(()=>{a.current=!0}),V.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=ES(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:Qs([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function $f(){let{matches:t}=V.useContext(fi),e=t[t.length-1];return e?e.params:{}}function AS(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=V.useContext(vo),{matches:s}=V.useContext(fi),{pathname:i}=cu(),o=JSON.stringify(IS(s,r.v7_relativeSplatPath));return V.useMemo(()=>ES(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function xD(t,e){return wD(t,e)}function wD(t,e,n,r){lu()||Et(!1);let{navigator:s}=V.useContext(vo),{matches:i}=V.useContext(fi),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let d=cu(),h;if(e){var f;let A=typeof e=="string"?Qa(e):e;l==="/"||(f=A.pathname)!=null&&f.startsWith(l)||Et(!1),h=A}else h=d;let m=h.pathname||"/",y=m;if(l!=="/"){let A=l.replace(/^\//,"").split("/");y="/"+m.replace(/^\//,"").split("/").slice(A.length).join("/")}let _=q2(t,{pathname:y}),S=bD(_&&_.map(A=>Object.assign({},A,{params:Object.assign({},a,A.params),pathname:Qs([l,s.encodeLocation?s.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?l:Qs([l,s.encodeLocation?s.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),i,n,r);return e&&S?V.createElement(jf.Provider,{value:{location:Mc({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Vs.Pop}},S):S}function ID(){let t=RD(),e=mD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return V.createElement(V.Fragment,null,V.createElement("h2",null,"Unexpected Application Error!"),V.createElement("h3",{style:{fontStyle:"italic"}},e),n?V.createElement("pre",{style:s},n):null,null)}const ED=V.createElement(ID,null);class TD extends V.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?V.createElement(fi.Provider,{value:this.props.routeContext},V.createElement(SS.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function SD(t){let{routeContext:e,match:n,children:r}=t,s=V.useContext(Av);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),V.createElement(fi.Provider,{value:e},r)}function bD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||Et(!1),o=o.slice(0,Math.min(o.length,h+1))}let l=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:y}=n,_=f.route.loader&&m[f.route.id]===void 0&&(!y||y[f.route.id]===void 0);if(f.route.lazy||_){l=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let y,_=!1,S=null,A=null;n&&(y=a&&f.route.id?a[f.route.id]:void 0,S=f.route.errorElement||ED,l&&(d<0&&m===0?(DD("route-fallback"),_=!0,A=null):d===m&&(_=!0,A=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),w=()=>{let x;return y?x=S:_?x=A:f.route.Component?x=V.createElement(f.route.Component,null):f.route.element?x=f.route.element:x=h,V.createElement(SD,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:x})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?V.createElement(TD,{location:n.location,revalidation:n.revalidation,component:S,error:y,children:w(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):w()},null)}var PS=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(PS||{}),CS=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(CS||{});function AD(t){let e=V.useContext(Av);return e||Et(!1),e}function PD(t){let e=V.useContext(yD);return e||Et(!1),e}function CD(t){let e=V.useContext(fi);return e||Et(!1),e}function RS(t){let e=CD(),n=e.matches[e.matches.length-1];return n.route.id||Et(!1),n.route.id}function RD(){var t;let e=V.useContext(SS),n=PD(),r=RS();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function kD(){let{router:t}=AD(PS.UseNavigateStable),e=RS(CS.UseNavigateStable),n=V.useRef(!1);return bS(()=>{n.current=!0}),V.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,Mc({fromRouteId:e},i)))},[t,e])}const ew={};function DD(t,e,n){ew[t]||(ew[t]=!0)}function jD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function En(t){Et(!1)}function $D(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Vs.Pop,navigator:i,static:o=!1,future:a}=t;lu()&&Et(!1);let l=e.replace(/^\/*/,"/"),d=V.useMemo(()=>({basename:l,navigator:i,static:o,future:Mc({v7_relativeSplatPath:!1},a)}),[l,a,i,o]);typeof r=="string"&&(r=Qa(r));let{pathname:h="/",search:f="",hash:m="",state:y=null,key:_="default"}=r,S=V.useMemo(()=>{let A=bv(h,l);return A==null?null:{location:{pathname:A,search:f,hash:m,state:y,key:_},navigationType:s}},[l,h,f,m,y,_,s]);return S==null?null:V.createElement(vo.Provider,{value:d},V.createElement(jf.Provider,{children:n,value:S}))}function ND(t){let{children:e,location:n}=t;return xD(Vg(e),n)}new Promise(()=>{});function Vg(t,e){e===void 0&&(e=[]);let n=[];return V.Children.forEach(t,(r,s)=>{if(!V.isValidElement(r))return;let i=[...e,s];if(r.type===V.Fragment){n.push.apply(n,Vg(r.props.children,i));return}r.type!==En&&Et(!1),!r.props.index||!r.props.children||Et(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Vg(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Mg(){return Mg=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Mg.apply(this,arguments)}function VD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function MD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function OD(t,e){return t.button===0&&(!e||e==="_self")&&!MD(t)}const LD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],FD="6";try{window.__reactRouterVersion=FD}catch{}const zD="startTransition",tw=DR[zD];function UD(t){let{basename:e,children:n,future:r,window:s}=t,i=V.useRef();i.current==null&&(i.current=G2({window:s,v5Compat:!0}));let o=i.current,[a,l]=V.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=V.useCallback(f=>{d&&tw?tw(()=>l(f)):l(f)},[l,d]);return V.useLayoutEffect(()=>o.listen(h),[o,h]),V.useEffect(()=>jD(r),[r]),V.createElement($D,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const BD=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",GD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Jr=V.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:l,to:d,preventScrollReset:h,viewTransition:f}=e,m=VD(e,LD),{basename:y}=V.useContext(vo),_,S=!1;if(typeof d=="string"&&GD.test(d)&&(_=d,BD))try{let x=new URL(window.location.href),j=d.startsWith("//")?new URL(x.protocol+d):new URL(d),D=bv(j.pathname,y);j.origin===x.origin&&D!=null?d=D+j.search+j.hash:S=!0}catch{}let A=vD(d,{relative:s}),I=WD(d,{replace:o,state:a,target:l,preventScrollReset:h,relative:s,viewTransition:f});function w(x){r&&r(x),x.defaultPrevented||I(x)}return V.createElement("a",Mg({},m,{href:_||A,onClick:S||i?r:w,ref:n,target:l}))});var nw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(nw||(nw={}));var rw;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(rw||(rw={}));function WD(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,l=_o(),d=cu(),h=AS(t,{relative:o});return V.useCallback(f=>{if(OD(f,n)){f.preventDefault();let m=r!==void 0?r:Dh(d)===Dh(h);l(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,l,h,r,s,n,t,i,o,a])}var Vt=function(){return Vt=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Vt.apply(this,arguments)};function Ia(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var Qe="-ms-",ac="-moz-",De="-webkit-",kS="comm",Nf="rule",Pv="decl",HD="@import",DS="@keyframes",qD="@layer",jS=Math.abs,Cv=String.fromCharCode,Og=Object.assign;function KD(t,e){return Nt(t,0)^45?(((e<<2^Nt(t,0))<<2^Nt(t,1))<<2^Nt(t,2))<<2^Nt(t,3):0}function $S(t){return t.trim()}function jr(t,e){return(t=e.exec(t))?t[0]:t}function we(t,e,n){return t.replace(e,n)}function zd(t,e,n){return t.indexOf(e,n)}function Nt(t,e){return t.charCodeAt(e)|0}function Ea(t,e,n){return t.slice(e,n)}function vr(t){return t.length}function NS(t){return t.length}function Bl(t,e){return e.push(t),t}function QD(t,e){return t.map(e).join("")}function sw(t,e){return t.filter(function(n){return!jr(n,e)})}var Vf=1,Ta=1,VS=0,Qn=0,xt=0,Ya="";function Mf(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:Vf,column:Ta,length:o,return:"",siblings:a}}function Ts(t,e){return Og(Mf("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Ao(t){for(;t.root;)t=Ts(t.root,{children:[t]});Bl(t,t.siblings)}function YD(){return xt}function XD(){return xt=Qn>0?Nt(Ya,--Qn):0,Ta--,xt===10&&(Ta=1,Vf--),xt}function lr(){return xt=Qn<VS?Nt(Ya,Qn++):0,Ta++,xt===10&&(Ta=1,Vf++),xt}function Ki(){return Nt(Ya,Qn)}function Ud(){return Qn}function Of(t,e){return Ea(Ya,t,e)}function Lg(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function JD(t){return Vf=Ta=1,VS=vr(Ya=t),Qn=0,[]}function ZD(t){return Ya="",t}function om(t){return $S(Of(Qn-1,Fg(t===91?t+2:t===40?t+1:t)))}function ej(t){for(;(xt=Ki())&&xt<33;)lr();return Lg(t)>2||Lg(xt)>3?"":" "}function tj(t,e){for(;--e&&lr()&&!(xt<48||xt>102||xt>57&&xt<65||xt>70&&xt<97););return Of(t,Ud()+(e<6&&Ki()==32&&lr()==32))}function Fg(t){for(;lr();)switch(xt){case t:return Qn;case 34:case 39:t!==34&&t!==39&&Fg(xt);break;case 40:t===41&&Fg(t);break;case 92:lr();break}return Qn}function nj(t,e){for(;lr()&&t+xt!==57;)if(t+xt===84&&Ki()===47)break;return"/*"+Of(e,Qn-1)+"*"+Cv(t===47?t:lr())}function rj(t){for(;!Lg(Ki());)lr();return Of(t,Qn)}function sj(t){return ZD(Bd("",null,null,null,[""],t=JD(t),0,[0],t))}function Bd(t,e,n,r,s,i,o,a,l){for(var d=0,h=0,f=o,m=0,y=0,_=0,S=1,A=1,I=1,w=0,x="",j=s,D=i,N=r,E=x;A;)switch(_=w,w=lr()){case 40:if(_!=108&&Nt(E,f-1)==58){zd(E+=we(om(w),"&","&\f"),"&\f",jS(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:E+=om(w);break;case 9:case 10:case 13:case 32:E+=ej(_);break;case 92:E+=tj(Ud()-1,7);continue;case 47:switch(Ki()){case 42:case 47:Bl(ij(nj(lr(),Ud()),e,n,l),l);break;default:E+="/"}break;case 123*S:a[d++]=vr(E)*I;case 125*S:case 59:case 0:switch(w){case 0:case 125:A=0;case 59+h:I==-1&&(E=we(E,/\f/g,"")),y>0&&vr(E)-f&&Bl(y>32?ow(E+";",r,n,f-1,l):ow(we(E," ","")+";",r,n,f-2,l),l);break;case 59:E+=";";default:if(Bl(N=iw(E,e,n,d,h,s,a,x,j=[],D=[],f,i),i),w===123)if(h===0)Bd(E,e,N,N,j,i,f,a,D);else switch(m===99&&Nt(E,3)===110?100:m){case 100:case 108:case 109:case 115:Bd(t,N,N,r&&Bl(iw(t,N,N,0,0,s,a,x,s,j=[],f,D),D),s,D,f,a,r?j:D);break;default:Bd(E,N,N,N,[""],D,0,a,D)}}d=h=y=0,S=I=1,x=E="",f=o;break;case 58:f=1+vr(E),y=_;default:if(S<1){if(w==123)--S;else if(w==125&&S++==0&&XD()==125)continue}switch(E+=Cv(w),w*S){case 38:I=h>0?1:(E+="\f",-1);break;case 44:a[d++]=(vr(E)-1)*I,I=1;break;case 64:Ki()===45&&(E+=om(lr())),m=Ki(),h=f=vr(x=E+=rj(Ud())),w++;break;case 45:_===45&&vr(E)==2&&(S=0)}}return i}function iw(t,e,n,r,s,i,o,a,l,d,h,f){for(var m=s-1,y=s===0?i:[""],_=NS(y),S=0,A=0,I=0;S<r;++S)for(var w=0,x=Ea(t,m+1,m=jS(A=o[S])),j=t;w<_;++w)(j=$S(A>0?y[w]+" "+x:we(x,/&\f/g,y[w])))&&(l[I++]=j);return Mf(t,e,n,s===0?Nf:a,l,d,h,f)}function ij(t,e,n,r){return Mf(t,e,n,kS,Cv(YD()),Ea(t,2,-2),0,r)}function ow(t,e,n,r,s){return Mf(t,e,n,Pv,Ea(t,0,r),Ea(t,r+1,-1),r,s)}function MS(t,e,n){switch(KD(t,e)){case 5103:return De+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return De+t+t;case 4789:return ac+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return De+t+ac+t+Qe+t+t;case 5936:switch(Nt(t,e+11)){case 114:return De+t+Qe+we(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return De+t+Qe+we(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return De+t+Qe+we(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return De+t+Qe+t+t;case 6165:return De+t+Qe+"flex-"+t+t;case 5187:return De+t+we(t,/(\w+).+(:[^]+)/,De+"box-$1$2"+Qe+"flex-$1$2")+t;case 5443:return De+t+Qe+"flex-item-"+we(t,/flex-|-self/g,"")+(jr(t,/flex-|baseline/)?"":Qe+"grid-row-"+we(t,/flex-|-self/g,""))+t;case 4675:return De+t+Qe+"flex-line-pack"+we(t,/align-content|flex-|-self/g,"")+t;case 5548:return De+t+Qe+we(t,"shrink","negative")+t;case 5292:return De+t+Qe+we(t,"basis","preferred-size")+t;case 6060:return De+"box-"+we(t,"-grow","")+De+t+Qe+we(t,"grow","positive")+t;case 4554:return De+we(t,/([^-])(transform)/g,"$1"+De+"$2")+t;case 6187:return we(we(we(t,/(zoom-|grab)/,De+"$1"),/(image-set)/,De+"$1"),t,"")+t;case 5495:case 3959:return we(t,/(image-set\([^]*)/,De+"$1$`$1");case 4968:return we(we(t,/(.+:)(flex-)?(.*)/,De+"box-pack:$3"+Qe+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+De+t+t;case 4200:if(!jr(t,/flex-|baseline/))return Qe+"grid-column-align"+Ea(t,e)+t;break;case 2592:case 3360:return Qe+we(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,jr(r.props,/grid-\w+-end/)})?~zd(t+(n=n[e].value),"span",0)?t:Qe+we(t,"-start","")+t+Qe+"grid-row-span:"+(~zd(n,"span",0)?jr(n,/\d+/):+jr(n,/\d+/)-+jr(t,/\d+/))+";":Qe+we(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return jr(r.props,/grid-\w+-start/)})?t:Qe+we(we(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return we(t,/(.+)-inline(.+)/,De+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(vr(t)-1-e>6)switch(Nt(t,e+1)){case 109:if(Nt(t,e+4)!==45)break;case 102:return we(t,/(.+:)(.+)-([^]+)/,"$1"+De+"$2-$3$1"+ac+(Nt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~zd(t,"stretch",0)?MS(we(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return we(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,l,d){return Qe+s+":"+i+d+(o?Qe+s+"-span:"+(a?l:+l-+i)+d:"")+t});case 4949:if(Nt(t,e+6)===121)return we(t,":",":"+De)+t;break;case 6444:switch(Nt(t,Nt(t,14)===45?18:11)){case 120:return we(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+De+(Nt(t,14)===45?"inline-":"")+"box$3$1"+De+"$2$3$1"+Qe+"$2box$3")+t;case 100:return we(t,":",":"+Qe)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return we(t,"scroll-","scroll-snap-")+t}return t}function jh(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function oj(t,e,n,r){switch(t.type){case qD:if(t.children.length)break;case HD:case Pv:return t.return=t.return||t.value;case kS:return"";case DS:return t.return=t.value+"{"+jh(t.children,r)+"}";case Nf:if(!vr(t.value=t.props.join(",")))return""}return vr(n=jh(t.children,r))?t.return=t.value+"{"+n+"}":""}function aj(t){var e=NS(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function lj(t){return function(e){e.root||(e=e.return)&&t(e)}}function cj(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case Pv:t.return=MS(t.value,t.length,n);return;case DS:return jh([Ts(t,{value:we(t.value,"@","@"+De)})],r);case Nf:if(t.length)return QD(n=t.props,function(s){switch(jr(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Ao(Ts(t,{props:[we(s,/:(read-\w+)/,":"+ac+"$1")]})),Ao(Ts(t,{props:[s]})),Og(t,{props:sw(n,r)});break;case"::placeholder":Ao(Ts(t,{props:[we(s,/:(plac\w+)/,":"+De+"input-$1")]})),Ao(Ts(t,{props:[we(s,/:(plac\w+)/,":"+ac+"$1")]})),Ao(Ts(t,{props:[we(s,/:(plac\w+)/,Qe+"input-$1")]})),Ao(Ts(t,{props:[s]})),Og(t,{props:sw(n,r)});break}return""})}}var uj={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Tn={},Sa=typeof process<"u"&&Tn!==void 0&&(Tn.REACT_APP_SC_ATTR||Tn.SC_ATTR)||"data-styled",OS="active",LS="data-styled-version",Lf="6.1.19",Rv=`/*!sc*/
`,$h=typeof window<"u"&&typeof document<"u",dj=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&Tn!==void 0&&Tn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&Tn.REACT_APP_SC_DISABLE_SPEEDY!==""?Tn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&Tn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&Tn!==void 0&&Tn.SC_DISABLE_SPEEDY!==void 0&&Tn.SC_DISABLE_SPEEDY!==""&&Tn.SC_DISABLE_SPEEDY!=="false"&&Tn.SC_DISABLE_SPEEDY),hj={},Ff=Object.freeze([]),ba=Object.freeze({});function FS(t,e,n){return n===void 0&&(n=ba),t.theme!==n.theme&&t.theme||e||n.theme}var zS=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),fj=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,pj=/(^-|-$)/g;function aw(t){return t.replace(fj,"-").replace(pj,"")}var mj=/(a)(d)/gi,id=52,lw=function(t){return String.fromCharCode(t+(t>25?39:97))};function zg(t){var e,n="";for(e=Math.abs(t);e>id;e=e/id|0)n=lw(e%id)+n;return(lw(e%id)+n).replace(mj,"$1-$2")}var am,US=5381,ea=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},BS=function(t){return ea(US,t)};function kv(t){return zg(BS(t)>>>0)}function gj(t){return t.displayName||t.name||"Component"}function lm(t){return typeof t=="string"&&!0}var GS=typeof Symbol=="function"&&Symbol.for,WS=GS?Symbol.for("react.memo"):60115,yj=GS?Symbol.for("react.forward_ref"):60112,vj={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},_j={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},HS={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},xj=((am={})[yj]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},am[WS]=HS,am);function cw(t){return("type"in(e=t)&&e.type.$$typeof)===WS?HS:"$$typeof"in t?xj[t.$$typeof]:vj;var e}var wj=Object.defineProperty,Ij=Object.getOwnPropertyNames,uw=Object.getOwnPropertySymbols,Ej=Object.getOwnPropertyDescriptor,Tj=Object.getPrototypeOf,dw=Object.prototype;function qS(t,e,n){if(typeof e!="string"){if(dw){var r=Tj(e);r&&r!==dw&&qS(t,r,n)}var s=Ij(e);uw&&(s=s.concat(uw(e)));for(var i=cw(t),o=cw(e),a=0;a<s.length;++a){var l=s[a];if(!(l in _j||n&&n[l]||o&&l in o||i&&l in i)){var d=Ej(e,l);try{wj(t,l,d)}catch{}}}}return t}function no(t){return typeof t=="function"}function Dv(t){return typeof t=="object"&&"styledComponentId"in t}function Ui(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function Nh(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function Oc(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function Ug(t,e,n){if(n===void 0&&(n=!1),!n&&!Oc(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=Ug(t[r],e[r]);else if(Oc(e))for(var r in e)t[r]=Ug(t[r],e[r]);return t}function jv(t,e){Object.defineProperty(t,"toString",{value:e})}function ro(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var Sj=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw ro(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),l=(o=0,n.length);o<l;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(Rv);return n},t}(),Gd=new Map,Vh=new Map,Wd=1,od=function(t){if(Gd.has(t))return Gd.get(t);for(;Vh.has(Wd);)Wd++;var e=Wd++;return Gd.set(t,e),Vh.set(e,t),e},bj=function(t,e){Wd=e+1,Gd.set(t,e),Vh.set(e,t)},Aj="style[".concat(Sa,"][").concat(LS,'="').concat(Lf,'"]'),Pj=new RegExp("^".concat(Sa,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),Cj=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},Rj=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(Rv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var l=a.match(Pj);if(l){var d=0|parseInt(l[1],10),h=l[2];d!==0&&(bj(h,d),Cj(t,h,l[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},hw=function(t){for(var e=document.querySelectorAll(Aj),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Sa)!==OS&&(Rj(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function kj(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var KS=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var l=Array.from(a.querySelectorAll("style[".concat(Sa,"]")));return l[l.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Sa,OS),r.setAttribute(LS,Lf);var o=kj();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},Dj=function(){function t(e){this.element=KS(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw ro(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),jj=function(){function t(e){this.element=KS(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),$j=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),fw=$h,Nj={isServer:!$h,useCSSOMInjection:!dj},Mh=function(){function t(e,n,r){e===void 0&&(e=ba),n===void 0&&(n={});var s=this;this.options=Vt(Vt({},Nj),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&$h&&fw&&(fw=!1,hw(this)),jv(this,function(){return function(i){for(var o=i.getTag(),a=o.length,l="",d=function(f){var m=function(I){return Vh.get(I)}(f);if(m===void 0)return"continue";var y=i.names.get(m),_=o.getGroup(f);if(y===void 0||!y.size||_.length===0)return"continue";var S="".concat(Sa,".g").concat(f,'[id="').concat(m,'"]'),A="";y!==void 0&&y.forEach(function(I){I.length>0&&(A+="".concat(I,","))}),l+="".concat(_).concat(S,'{content:"').concat(A,'"}').concat(Rv)},h=0;h<a;h++)d(h);return l}(s)})}return t.registerId=function(e){return od(e)},t.prototype.rehydrate=function(){!this.server&&$h&&hw(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Vt(Vt({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new $j(s):r?new Dj(s):new jj(s)}(this.options),new Sj(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(od(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(od(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(od(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),Vj=/&/g,Mj=/^\s*\/\/.*$/gm;function QS(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=QS(n.children,e)),n})}function Oj(t){var e,n,r,s=ba,i=s.options,o=i===void 0?ba:i,a=s.plugins,l=a===void 0?Ff:a,d=function(m,y,_){return _.startsWith(n)&&_.endsWith(n)&&_.replaceAll(n,"").length>0?".".concat(e):m},h=l.slice();h.push(function(m){m.type===Nf&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(Vj,n).replace(r,d))}),o.prefix&&h.push(cj),h.push(oj);var f=function(m,y,_,S){y===void 0&&(y=""),_===void 0&&(_=""),S===void 0&&(S="&"),e=S,n=y,r=new RegExp("\\".concat(n,"\\b"),"g");var A=m.replace(Mj,""),I=sj(_||y?"".concat(_," ").concat(y," { ").concat(A," }"):A);o.namespace&&(I=QS(I,o.namespace));var w=[];return jh(I,aj(h.concat(lj(function(x){return w.push(x)})))),w};return f.hash=l.length?l.reduce(function(m,y){return y.name||ro(15),ea(m,y.name)},US).toString():"",f}var Lj=new Mh,Bg=Oj(),YS=sn.createContext({shouldForwardProp:void 0,styleSheet:Lj,stylis:Bg});YS.Consumer;sn.createContext(void 0);function Gg(){return V.useContext(YS)}var XS=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=Bg);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,jv(this,function(){throw ro(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=Bg),this.name+e.hash},t}(),Fj=function(t){return t>="A"&&t<="Z"};function pw(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;Fj(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var JS=function(t){return t==null||t===!1||t===""},ZS=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!JS(i)&&(Array.isArray(i)&&i.isCss||no(i)?r.push("".concat(pw(s),":"),i,";"):Oc(i)?r.push.apply(r,Ia(Ia(["".concat(s," {")],ZS(i),!1),["}"],!1)):r.push("".concat(pw(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in uj||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function Ys(t,e,n,r){if(JS(t))return[];if(Dv(t))return[".".concat(t.styledComponentId)];if(no(t)){if(!no(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return Ys(s,e,n,r)}var i;return t instanceof XS?n?(t.inject(n,r),[t.getName(r)]):[t]:Oc(t)?ZS(t):Array.isArray(t)?Array.prototype.concat.apply(Ff,t.map(function(o){return Ys(o,e,n,r)})):[t.toString()]}function eb(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(no(n)&&!Dv(n))return!1}return!0}var zj=BS(Lf),Uj=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&eb(e),this.componentId=n,this.baseHash=ea(zj,n),this.baseStyle=r,Mh.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=Ui(s,this.staticRulesId);else{var i=Nh(Ys(this.rules,e,n,r)),o=zg(ea(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=Ui(s,o),this.staticRulesId=o}else{for(var l=ea(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=Nh(Ys(f,e,n,r));l=ea(l,m+h),d+=m}}if(d){var y=zg(l>>>0);n.hasNameForId(this.componentId,y)||n.insertRules(this.componentId,y,r(d,".".concat(y),void 0,this.componentId)),s=Ui(s,y)}}return s},t}(),Lc=sn.createContext(void 0);Lc.Consumer;function Bj(t){var e=sn.useContext(Lc),n=V.useMemo(function(){return function(r,s){if(!r)throw ro(14);if(no(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw ro(8);return s?Vt(Vt({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?sn.createElement(Lc.Provider,{value:n},t.children):null}var cm={};function Gj(t,e,n){var r=Dv(t),s=t,i=!lm(t),o=e.attrs,a=o===void 0?Ff:o,l=e.componentId,d=l===void 0?function(j,D){var N=typeof j!="string"?"sc":aw(j);cm[N]=(cm[N]||0)+1;var E="".concat(N,"-").concat(kv(Lf+N+cm[N]));return D?"".concat(D,"-").concat(E):E}(e.displayName,e.parentComponentId):l,h=e.displayName,f=h===void 0?function(j){return lm(j)?"styled.".concat(j):"Styled(".concat(gj(j),")")}(t):h,m=e.displayName&&e.componentId?"".concat(aw(e.displayName),"-").concat(e.componentId):e.componentId||d,y=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,_=e.shouldForwardProp;if(r&&s.shouldForwardProp){var S=s.shouldForwardProp;if(e.shouldForwardProp){var A=e.shouldForwardProp;_=function(j,D){return S(j,D)&&A(j,D)}}else _=S}var I=new Uj(n,m,r?s.componentStyle:void 0);function w(j,D){return function(N,E,v){var T=N.attrs,C=N.componentStyle,k=N.defaultProps,P=N.foldedComponentIds,R=N.styledComponentId,J=N.target,me=sn.useContext(Lc),Ie=Gg(),Le=N.shouldForwardProp||Ie.shouldForwardProp,K=FS(E,me,k)||ba,ne=function(be,_e,Ue){for(var dt,Ht=Vt(Vt({},_e),{className:void 0,theme:Ue}),Q=0;Q<be.length;Q+=1){var B=no(dt=be[Q])?dt(Ht):dt;for(var W in B)Ht[W]=W==="className"?Ui(Ht[W],B[W]):W==="style"?Vt(Vt({},Ht[W]),B[W]):B[W]}return _e.className&&(Ht.className=Ui(Ht.className,_e.className)),Ht}(T,E,K),re=ne.as||J,ve={};for(var de in ne)ne[de]===void 0||de[0]==="$"||de==="as"||de==="theme"&&ne.theme===K||(de==="forwardedAs"?ve.as=ne.forwardedAs:Le&&!Le(de,re)||(ve[de]=ne[de]));var U=function(be,_e){var Ue=Gg(),dt=be.generateAndInjectStyles(_e,Ue.styleSheet,Ue.stylis);return dt}(C,ne),q=Ui(P,R);return U&&(q+=" "+U),ne.className&&(q+=" "+ne.className),ve[lm(re)&&!zS.has(re)?"class":"className"]=q,v&&(ve.ref=v),V.createElement(re,ve)}(x,j,D)}w.displayName=f;var x=sn.forwardRef(w);return x.attrs=y,x.componentStyle=I,x.displayName=f,x.shouldForwardProp=_,x.foldedComponentIds=r?Ui(s.foldedComponentIds,s.styledComponentId):"",x.styledComponentId=m,x.target=r?s.target:t,Object.defineProperty(x,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=r?function(D){for(var N=[],E=1;E<arguments.length;E++)N[E-1]=arguments[E];for(var v=0,T=N;v<T.length;v++)Ug(D,T[v],!0);return D}({},s.defaultProps,j):j}}),jv(x,function(){return".".concat(x.styledComponentId)}),i&&qS(x,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),x}function mw(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var gw=function(t){return Object.assign(t,{isCss:!0})};function Wn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(no(t)||Oc(t))return gw(Ys(mw(Ff,Ia([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?Ys(r):gw(Ys(mw(r,e)))}function Wg(t,e,n){if(n===void 0&&(n=ba),!e)throw ro(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,Wn.apply(void 0,Ia([s],i,!1)))};return r.attrs=function(s){return Wg(t,e,Vt(Vt({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return Wg(t,e,Vt(Vt({},n),s))},r}var tb=function(t){return Wg(Gj,t)},$=tb;zS.forEach(function(t){$[t]=tb(t)});var Wj=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=eb(e),Mh.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(Nh(Ys(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&Mh.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function Hj(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=Wn.apply(void 0,Ia([t],e,!1)),s="sc-global-".concat(kv(JSON.stringify(r))),i=new Wj(r,s),o=function(l){var d=Gg(),h=sn.useContext(Lc),f=sn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,l,d.styleSheet,h,d.stylis),sn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,l,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,l,d.styleSheet,h,d.stylis]),null};function a(l,d,h,f,m){if(i.isStatic)i.renderStyles(l,hj,h,m);else{var y=Vt(Vt({},d),{theme:FS(d,f,o.defaultProps)});i.renderStyles(l,y,h,m)}}return sn.memo(o)}function Wt(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=Nh(Wn.apply(void 0,Ia([t],e,!1))),s=kv(r);return new XS(s,r)}const qj=()=>{};var yw={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nb=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},Kj=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},rb={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,l=s+2<t.length,d=l?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,y=d&63;l||(y=64,o||(m=64)),r.push(n[h],n[f],n[m],n[y])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(nb(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):Kj(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new Qj;const m=i<<2|a>>4;if(r.push(m),d!==64){const y=a<<4&240|d>>2;if(r.push(y),f!==64){const _=d<<6&192|f;r.push(_)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Qj extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Yj=function(t){const e=nb(t);return rb.encodeByteArray(e,!0)},sb=function(t){return Yj(t).replace(/\./g,"")},ib=function(t){try{return rb.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function ob(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const Xj=()=>ob().__FIREBASE_DEFAULTS__,Jj=()=>{if(typeof process>"u"||typeof yw>"u")return;const t=yw.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Zj=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&ib(t[1]);return e&&JSON.parse(e)},zf=()=>{try{return qj()||Xj()||Jj()||Zj()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},e$=t=>{var e,n;return(n=(e=zf())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},ab=()=>{var t;return(t=zf())==null?void 0:t.config},lb=t=>{var e;return(e=zf())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t${constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function Xa(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function cb(t){return(await fetch(t,{credentials:"include"})).ok}const lc={};function n$(){const t={prod:[],emulator:[]};for(const e of Object.keys(lc))lc[e]?t.emulator.push(e):t.prod.push(e);return t}function r$(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let vw=!1;function s$(t,e){if(typeof window>"u"||typeof document>"u"||!Xa(window.location.host)||lc[t]===e||lc[t]||vw)return;lc[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=n$().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,y){m.setAttribute("width","24"),m.setAttribute("id",y),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{vw=!0,o()},m}function h(m,y){m.setAttribute("id",y),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=r$(r),y=n("text"),_=document.getElementById(y)||document.createElement("span"),S=n("learnmore"),A=document.getElementById(S)||document.createElement("a"),I=n("preprendIcon"),w=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const x=m.element;a(x),h(A,S);const j=d();l(w,I),x.append(w,_,A,j),document.body.appendChild(x)}i?(_.innerText="Preview backend disconnected.",w.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(w.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,_.innerText="Preview backend running in this workspace."),_.setAttribute("id",y)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ct(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function i$(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ct())}function ub(){var e;const t=(e=zf())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function o$(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function a$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function l$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function c$(){const t=Ct();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function db(){return!ub()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function hb(){return!ub()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function fb(){try{return typeof indexedDB=="object"}catch{return!1}}function u$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d$="FirebaseError";class ss extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=d$,Object.setPrototypeOf(this,ss.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,uu.prototype.create)}}class uu{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?h$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ss(s,a,r)}}function h$(t,e){return t.replace(f$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const f$=/\{\$([^}]+)}/g;function p$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function so(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(_w(i)&&_w(o)){if(!so(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function _w(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function du(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Gl(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Wl(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function m$(t,e){const n=new g$(t,e);return n.subscribe.bind(n)}class g${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");y$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=um),s.error===void 0&&(s.error=um),s.complete===void 0&&(s.complete=um);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function y$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function um(){}/**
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
 */function ut(t){return t&&t._delegate?t._delegate:t}class io{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Di="[DEFAULT]";/**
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
 */class v${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new t$;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(x$(e))try{this.getOrInitializeService({instanceIdentifier:Di})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Di){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Di){return this.instances.has(e)}getOptions(e=Di){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:_$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Di){return this.component?this.component.multipleInstances?e:Di:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function _$(t){return t===Di?void 0:t}function x$(t){return t.instantiationMode==="EAGER"}/**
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
 */class w${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new v$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Se||(Se={}));const I$={debug:Se.DEBUG,verbose:Se.VERBOSE,info:Se.INFO,warn:Se.WARN,error:Se.ERROR,silent:Se.SILENT},E$=Se.INFO,T$={[Se.DEBUG]:"log",[Se.VERBOSE]:"log",[Se.INFO]:"info",[Se.WARN]:"warn",[Se.ERROR]:"error"},S$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=T$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class $v{constructor(e){this.name=e,this._logLevel=E$,this._logHandler=S$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?I$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Se.DEBUG,...e),this._logHandler(this,Se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Se.VERBOSE,...e),this._logHandler(this,Se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Se.INFO,...e),this._logHandler(this,Se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Se.WARN,...e),this._logHandler(this,Se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Se.ERROR,...e),this._logHandler(this,Se.ERROR,...e)}}const b$=(t,e)=>e.some(n=>t instanceof n);let xw,ww;function A$(){return xw||(xw=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function P$(){return ww||(ww=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const pb=new WeakMap,Hg=new WeakMap,mb=new WeakMap,dm=new WeakMap,Nv=new WeakMap;function C$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(Xs(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&pb.set(n,t)}).catch(()=>{}),Nv.set(e,t),e}function R$(t){if(Hg.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});Hg.set(t,e)}let qg={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Hg.get(t);if(e==="objectStoreNames")return t.objectStoreNames||mb.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Xs(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function k$(t){qg=t(qg)}function D$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(hm(this),e,...n);return mb.set(r,e.sort?e.sort():[e]),Xs(r)}:P$().includes(t)?function(...e){return t.apply(hm(this),e),Xs(pb.get(this))}:function(...e){return Xs(t.apply(hm(this),e))}}function j$(t){return typeof t=="function"?D$(t):(t instanceof IDBTransaction&&R$(t),b$(t,A$())?new Proxy(t,qg):t)}function Xs(t){if(t instanceof IDBRequest)return C$(t);if(dm.has(t))return dm.get(t);const e=j$(t);return e!==t&&(dm.set(t,e),Nv.set(e,t)),e}const hm=t=>Nv.get(t);function $$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=Xs(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Xs(o.result),l.oldVersion,l.newVersion,Xs(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const N$=["get","getKey","getAll","getAllKeys","count"],V$=["put","add","delete","clear"],fm=new Map;function Iw(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(fm.get(e))return fm.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=V$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||N$.includes(n)))return;const i=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&l.done]))[0]};return fm.set(e,i),i}k$(t=>({...t,get:(e,n,r)=>Iw(e,n)||t.get(e,n,r),has:(e,n)=>!!Iw(e,n)||t.has(e,n)}));/**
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
 */class M${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(O$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function O$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Kg="@firebase/app",Ew="0.14.6";/**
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
 */const Zr=new $v("@firebase/app"),L$="@firebase/app-compat",F$="@firebase/analytics-compat",z$="@firebase/analytics",U$="@firebase/app-check-compat",B$="@firebase/app-check",G$="@firebase/auth",W$="@firebase/auth-compat",H$="@firebase/database",q$="@firebase/data-connect",K$="@firebase/database-compat",Q$="@firebase/functions",Y$="@firebase/functions-compat",X$="@firebase/installations",J$="@firebase/installations-compat",Z$="@firebase/messaging",eN="@firebase/messaging-compat",tN="@firebase/performance",nN="@firebase/performance-compat",rN="@firebase/remote-config",sN="@firebase/remote-config-compat",iN="@firebase/storage",oN="@firebase/storage-compat",aN="@firebase/firestore",lN="@firebase/ai",cN="@firebase/firestore-compat",uN="firebase",dN="12.6.0";/**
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
 */const Qg="[DEFAULT]",hN={[Kg]:"fire-core",[L$]:"fire-core-compat",[z$]:"fire-analytics",[F$]:"fire-analytics-compat",[B$]:"fire-app-check",[U$]:"fire-app-check-compat",[G$]:"fire-auth",[W$]:"fire-auth-compat",[H$]:"fire-rtdb",[q$]:"fire-data-connect",[K$]:"fire-rtdb-compat",[Q$]:"fire-fn",[Y$]:"fire-fn-compat",[X$]:"fire-iid",[J$]:"fire-iid-compat",[Z$]:"fire-fcm",[eN]:"fire-fcm-compat",[tN]:"fire-perf",[nN]:"fire-perf-compat",[rN]:"fire-rc",[sN]:"fire-rc-compat",[iN]:"fire-gcs",[oN]:"fire-gcs-compat",[aN]:"fire-fst",[cN]:"fire-fst-compat",[lN]:"fire-vertex","fire-js":"fire-js",[uN]:"fire-js-all"};/**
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
 */const Oh=new Map,fN=new Map,Yg=new Map;function Tw(t,e){try{t.container.addComponent(e)}catch(n){Zr.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Aa(t){const e=t.name;if(Yg.has(e))return Zr.debug(`There were multiple attempts to register component ${e}.`),!1;Yg.set(e,t);for(const n of Oh.values())Tw(n,t);for(const n of fN.values())Tw(n,t);return!0}function Vv(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Pn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const pN={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Js=new uu("app","Firebase",pN);/**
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
 */class mN{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new io("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Js.create("app-deleted",{appName:this._name})}}/**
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
 */const Ja=dN;function gb(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Qg,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw Js.create("bad-app-name",{appName:String(s)});if(n||(n=ab()),!n)throw Js.create("no-options");const i=Oh.get(s);if(i){if(so(n,i.options)&&so(r,i.config))return i;throw Js.create("duplicate-app",{appName:s})}const o=new w$(s);for(const l of Yg.values())o.addComponent(l);const a=new mN(n,r,o);return Oh.set(s,a),a}function gN(t=Qg){const e=Oh.get(t);if(!e&&t===Qg&&ab())return gb();if(!e)throw Js.create("no-app",{appName:t});return e}function Zs(t,e,n){let r=hN[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Zr.warn(o.join(" "));return}Aa(new io(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const yN="firebase-heartbeat-database",vN=1,Fc="firebase-heartbeat-store";let pm=null;function yb(){return pm||(pm=$$(yN,vN,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Fc)}catch(n){console.warn(n)}}}}).catch(t=>{throw Js.create("idb-open",{originalErrorMessage:t.message})})),pm}async function _N(t){try{const n=(await yb()).transaction(Fc),r=await n.objectStore(Fc).get(vb(t));return await n.done,r}catch(e){if(e instanceof ss)Zr.warn(e.message);else{const n=Js.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Zr.warn(n.message)}}}async function Sw(t,e){try{const r=(await yb()).transaction(Fc,"readwrite");await r.objectStore(Fc).put(e,vb(t)),await r.done}catch(n){if(n instanceof ss)Zr.warn(n.message);else{const r=Js.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Zr.warn(r.message)}}}function vb(t){return`${t.name}!${t.options.appId}`}/**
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
 */const xN=1024,wN=30;class IN{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new TN(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=bw();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>wN){const o=SN(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){Zr.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=bw(),{heartbeatsToSend:r,unsentEntries:s}=EN(this._heartbeatsCache.heartbeats),i=sb(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return Zr.warn(n),""}}}function bw(){return new Date().toISOString().substring(0,10)}function EN(t,e=xN){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Aw(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Aw(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class TN{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return fb()?u$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await _N(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Sw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Sw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Aw(t){return sb(JSON.stringify({version:2,heartbeats:t})).length}function SN(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function bN(t){Aa(new io("platform-logger",e=>new M$(e),"PRIVATE")),Aa(new io("heartbeat",e=>new IN(e),"PRIVATE")),Zs(Kg,Ew,t),Zs(Kg,Ew,"esm2020"),Zs("fire-js","")}bN("");var Pw=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var ei,_b;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,v){function T(){}T.prototype=v.prototype,E.F=v.prototype,E.prototype=new T,E.prototype.constructor=E,E.D=function(C,k,P){for(var R=Array(arguments.length-2),J=2;J<arguments.length;J++)R[J-2]=arguments[J];return v.prototype[k].apply(C,R)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,v,T){T||(T=0);const C=Array(16);if(typeof v=="string")for(var k=0;k<16;++k)C[k]=v.charCodeAt(T++)|v.charCodeAt(T++)<<8|v.charCodeAt(T++)<<16|v.charCodeAt(T++)<<24;else for(k=0;k<16;++k)C[k]=v[T++]|v[T++]<<8|v[T++]<<16|v[T++]<<24;v=E.g[0],T=E.g[1],k=E.g[2];let P=E.g[3],R;R=v+(P^T&(k^P))+C[0]+3614090360&4294967295,v=T+(R<<7&4294967295|R>>>25),R=P+(k^v&(T^k))+C[1]+3905402710&4294967295,P=v+(R<<12&4294967295|R>>>20),R=k+(T^P&(v^T))+C[2]+606105819&4294967295,k=P+(R<<17&4294967295|R>>>15),R=T+(v^k&(P^v))+C[3]+3250441966&4294967295,T=k+(R<<22&4294967295|R>>>10),R=v+(P^T&(k^P))+C[4]+4118548399&4294967295,v=T+(R<<7&4294967295|R>>>25),R=P+(k^v&(T^k))+C[5]+1200080426&4294967295,P=v+(R<<12&4294967295|R>>>20),R=k+(T^P&(v^T))+C[6]+2821735955&4294967295,k=P+(R<<17&4294967295|R>>>15),R=T+(v^k&(P^v))+C[7]+4249261313&4294967295,T=k+(R<<22&4294967295|R>>>10),R=v+(P^T&(k^P))+C[8]+1770035416&4294967295,v=T+(R<<7&4294967295|R>>>25),R=P+(k^v&(T^k))+C[9]+2336552879&4294967295,P=v+(R<<12&4294967295|R>>>20),R=k+(T^P&(v^T))+C[10]+4294925233&4294967295,k=P+(R<<17&4294967295|R>>>15),R=T+(v^k&(P^v))+C[11]+2304563134&4294967295,T=k+(R<<22&4294967295|R>>>10),R=v+(P^T&(k^P))+C[12]+1804603682&4294967295,v=T+(R<<7&4294967295|R>>>25),R=P+(k^v&(T^k))+C[13]+4254626195&4294967295,P=v+(R<<12&4294967295|R>>>20),R=k+(T^P&(v^T))+C[14]+2792965006&4294967295,k=P+(R<<17&4294967295|R>>>15),R=T+(v^k&(P^v))+C[15]+1236535329&4294967295,T=k+(R<<22&4294967295|R>>>10),R=v+(k^P&(T^k))+C[1]+4129170786&4294967295,v=T+(R<<5&4294967295|R>>>27),R=P+(T^k&(v^T))+C[6]+3225465664&4294967295,P=v+(R<<9&4294967295|R>>>23),R=k+(v^T&(P^v))+C[11]+643717713&4294967295,k=P+(R<<14&4294967295|R>>>18),R=T+(P^v&(k^P))+C[0]+3921069994&4294967295,T=k+(R<<20&4294967295|R>>>12),R=v+(k^P&(T^k))+C[5]+3593408605&4294967295,v=T+(R<<5&4294967295|R>>>27),R=P+(T^k&(v^T))+C[10]+38016083&4294967295,P=v+(R<<9&4294967295|R>>>23),R=k+(v^T&(P^v))+C[15]+3634488961&4294967295,k=P+(R<<14&4294967295|R>>>18),R=T+(P^v&(k^P))+C[4]+3889429448&4294967295,T=k+(R<<20&4294967295|R>>>12),R=v+(k^P&(T^k))+C[9]+568446438&4294967295,v=T+(R<<5&4294967295|R>>>27),R=P+(T^k&(v^T))+C[14]+3275163606&4294967295,P=v+(R<<9&4294967295|R>>>23),R=k+(v^T&(P^v))+C[3]+4107603335&4294967295,k=P+(R<<14&4294967295|R>>>18),R=T+(P^v&(k^P))+C[8]+1163531501&4294967295,T=k+(R<<20&4294967295|R>>>12),R=v+(k^P&(T^k))+C[13]+2850285829&4294967295,v=T+(R<<5&4294967295|R>>>27),R=P+(T^k&(v^T))+C[2]+4243563512&4294967295,P=v+(R<<9&4294967295|R>>>23),R=k+(v^T&(P^v))+C[7]+1735328473&4294967295,k=P+(R<<14&4294967295|R>>>18),R=T+(P^v&(k^P))+C[12]+2368359562&4294967295,T=k+(R<<20&4294967295|R>>>12),R=v+(T^k^P)+C[5]+4294588738&4294967295,v=T+(R<<4&4294967295|R>>>28),R=P+(v^T^k)+C[8]+2272392833&4294967295,P=v+(R<<11&4294967295|R>>>21),R=k+(P^v^T)+C[11]+1839030562&4294967295,k=P+(R<<16&4294967295|R>>>16),R=T+(k^P^v)+C[14]+4259657740&4294967295,T=k+(R<<23&4294967295|R>>>9),R=v+(T^k^P)+C[1]+2763975236&4294967295,v=T+(R<<4&4294967295|R>>>28),R=P+(v^T^k)+C[4]+1272893353&4294967295,P=v+(R<<11&4294967295|R>>>21),R=k+(P^v^T)+C[7]+4139469664&4294967295,k=P+(R<<16&4294967295|R>>>16),R=T+(k^P^v)+C[10]+3200236656&4294967295,T=k+(R<<23&4294967295|R>>>9),R=v+(T^k^P)+C[13]+681279174&4294967295,v=T+(R<<4&4294967295|R>>>28),R=P+(v^T^k)+C[0]+3936430074&4294967295,P=v+(R<<11&4294967295|R>>>21),R=k+(P^v^T)+C[3]+3572445317&4294967295,k=P+(R<<16&4294967295|R>>>16),R=T+(k^P^v)+C[6]+76029189&4294967295,T=k+(R<<23&4294967295|R>>>9),R=v+(T^k^P)+C[9]+3654602809&4294967295,v=T+(R<<4&4294967295|R>>>28),R=P+(v^T^k)+C[12]+3873151461&4294967295,P=v+(R<<11&4294967295|R>>>21),R=k+(P^v^T)+C[15]+530742520&4294967295,k=P+(R<<16&4294967295|R>>>16),R=T+(k^P^v)+C[2]+3299628645&4294967295,T=k+(R<<23&4294967295|R>>>9),R=v+(k^(T|~P))+C[0]+4096336452&4294967295,v=T+(R<<6&4294967295|R>>>26),R=P+(T^(v|~k))+C[7]+1126891415&4294967295,P=v+(R<<10&4294967295|R>>>22),R=k+(v^(P|~T))+C[14]+2878612391&4294967295,k=P+(R<<15&4294967295|R>>>17),R=T+(P^(k|~v))+C[5]+4237533241&4294967295,T=k+(R<<21&4294967295|R>>>11),R=v+(k^(T|~P))+C[12]+1700485571&4294967295,v=T+(R<<6&4294967295|R>>>26),R=P+(T^(v|~k))+C[3]+2399980690&4294967295,P=v+(R<<10&4294967295|R>>>22),R=k+(v^(P|~T))+C[10]+4293915773&4294967295,k=P+(R<<15&4294967295|R>>>17),R=T+(P^(k|~v))+C[1]+2240044497&4294967295,T=k+(R<<21&4294967295|R>>>11),R=v+(k^(T|~P))+C[8]+1873313359&4294967295,v=T+(R<<6&4294967295|R>>>26),R=P+(T^(v|~k))+C[15]+4264355552&4294967295,P=v+(R<<10&4294967295|R>>>22),R=k+(v^(P|~T))+C[6]+2734768916&4294967295,k=P+(R<<15&4294967295|R>>>17),R=T+(P^(k|~v))+C[13]+1309151649&4294967295,T=k+(R<<21&4294967295|R>>>11),R=v+(k^(T|~P))+C[4]+4149444226&4294967295,v=T+(R<<6&4294967295|R>>>26),R=P+(T^(v|~k))+C[11]+3174756917&4294967295,P=v+(R<<10&4294967295|R>>>22),R=k+(v^(P|~T))+C[2]+718787259&4294967295,k=P+(R<<15&4294967295|R>>>17),R=T+(P^(k|~v))+C[9]+3951481745&4294967295,E.g[0]=E.g[0]+v&4294967295,E.g[1]=E.g[1]+(k+(R<<21&4294967295|R>>>11))&4294967295,E.g[2]=E.g[2]+k&4294967295,E.g[3]=E.g[3]+P&4294967295}r.prototype.v=function(E,v){v===void 0&&(v=E.length);const T=v-this.blockSize,C=this.C;let k=this.h,P=0;for(;P<v;){if(k==0)for(;P<=T;)s(this,E,P),P+=this.blockSize;if(typeof E=="string"){for(;P<v;)if(C[k++]=E.charCodeAt(P++),k==this.blockSize){s(this,C),k=0;break}}else for(;P<v;)if(C[k++]=E[P++],k==this.blockSize){s(this,C),k=0;break}}this.h=k,this.o+=v},r.prototype.A=function(){var E=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);E[0]=128;for(var v=1;v<E.length-8;++v)E[v]=0;v=this.o*8;for(var T=E.length-8;T<E.length;++T)E[T]=v&255,v/=256;for(this.v(E),E=Array(16),v=0,T=0;T<4;++T)for(let C=0;C<32;C+=8)E[v++]=this.g[T]>>>C&255;return E};function i(E,v){var T=a;return Object.prototype.hasOwnProperty.call(T,E)?T[E]:T[E]=v(E)}function o(E,v){this.h=v;const T=[];let C=!0;for(let k=E.length-1;k>=0;k--){const P=E[k]|0;C&&P==v||(T[k]=P,C=!1)}this.g=T}var a={};function l(E){return-128<=E&&E<128?i(E,function(v){return new o([v|0],v<0?-1:0)}):new o([E|0],E<0?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return f;if(E<0)return A(d(-E));const v=[];let T=1;for(let C=0;E>=T;C++)v[C]=E/T|0,T*=4294967296;return new o(v,0)}function h(E,v){if(E.length==0)throw Error("number format error: empty string");if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(E.charAt(0)=="-")return A(h(E.substring(1),v));if(E.indexOf("-")>=0)throw Error('number format error: interior "-" character');const T=d(Math.pow(v,8));let C=f;for(let P=0;P<E.length;P+=8){var k=Math.min(8,E.length-P);const R=parseInt(E.substring(P,P+k),v);k<8?(k=d(Math.pow(v,k)),C=C.j(k).add(d(R))):(C=C.j(T),C=C.add(d(R)))}return C}var f=l(0),m=l(1),y=l(16777216);t=o.prototype,t.m=function(){if(S(this))return-A(this).m();let E=0,v=1;for(let T=0;T<this.g.length;T++){const C=this.i(T);E+=(C>=0?C:4294967296+C)*v,v*=4294967296}return E},t.toString=function(E){if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(_(this))return"0";if(S(this))return"-"+A(this).toString(E);const v=d(Math.pow(E,6));var T=this;let C="";for(;;){const k=j(T,v).g;T=I(T,k.j(v));let P=((T.g.length>0?T.g[0]:T.h)>>>0).toString(E);if(T=k,_(T))return P+C;for(;P.length<6;)P="0"+P;C=P+C}},t.i=function(E){return E<0?0:E<this.g.length?this.g[E]:this.h};function _(E){if(E.h!=0)return!1;for(let v=0;v<E.g.length;v++)if(E.g[v]!=0)return!1;return!0}function S(E){return E.h==-1}t.l=function(E){return E=I(this,E),S(E)?-1:_(E)?0:1};function A(E){const v=E.g.length,T=[];for(let C=0;C<v;C++)T[C]=~E.g[C];return new o(T,~E.h).add(m)}t.abs=function(){return S(this)?A(this):this},t.add=function(E){const v=Math.max(this.g.length,E.g.length),T=[];let C=0;for(let k=0;k<=v;k++){let P=C+(this.i(k)&65535)+(E.i(k)&65535),R=(P>>>16)+(this.i(k)>>>16)+(E.i(k)>>>16);C=R>>>16,P&=65535,R&=65535,T[k]=R<<16|P}return new o(T,T[T.length-1]&-2147483648?-1:0)};function I(E,v){return E.add(A(v))}t.j=function(E){if(_(this)||_(E))return f;if(S(this))return S(E)?A(this).j(A(E)):A(A(this).j(E));if(S(E))return A(this.j(A(E)));if(this.l(y)<0&&E.l(y)<0)return d(this.m()*E.m());const v=this.g.length+E.g.length,T=[];for(var C=0;C<2*v;C++)T[C]=0;for(C=0;C<this.g.length;C++)for(let k=0;k<E.g.length;k++){const P=this.i(C)>>>16,R=this.i(C)&65535,J=E.i(k)>>>16,me=E.i(k)&65535;T[2*C+2*k]+=R*me,w(T,2*C+2*k),T[2*C+2*k+1]+=P*me,w(T,2*C+2*k+1),T[2*C+2*k+1]+=R*J,w(T,2*C+2*k+1),T[2*C+2*k+2]+=P*J,w(T,2*C+2*k+2)}for(E=0;E<v;E++)T[E]=T[2*E+1]<<16|T[2*E];for(E=v;E<2*v;E++)T[E]=0;return new o(T,0)};function w(E,v){for(;(E[v]&65535)!=E[v];)E[v+1]+=E[v]>>>16,E[v]&=65535,v++}function x(E,v){this.g=E,this.h=v}function j(E,v){if(_(v))throw Error("division by zero");if(_(E))return new x(f,f);if(S(E))return v=j(A(E),v),new x(A(v.g),A(v.h));if(S(v))return v=j(E,A(v)),new x(A(v.g),v.h);if(E.g.length>30){if(S(E)||S(v))throw Error("slowDivide_ only works with positive integers.");for(var T=m,C=v;C.l(E)<=0;)T=D(T),C=D(C);var k=N(T,1),P=N(C,1);for(C=N(C,2),T=N(T,2);!_(C);){var R=P.add(C);R.l(E)<=0&&(k=k.add(T),P=R),C=N(C,1),T=N(T,1)}return v=I(E,k.j(v)),new x(k,v)}for(k=f;E.l(v)>=0;){for(T=Math.max(1,Math.floor(E.m()/v.m())),C=Math.ceil(Math.log(T)/Math.LN2),C=C<=48?1:Math.pow(2,C-48),P=d(T),R=P.j(v);S(R)||R.l(E)>0;)T-=C,P=d(T),R=P.j(v);_(P)&&(P=m),k=k.add(P),E=I(E,R)}return new x(k,E)}t.B=function(E){return j(this,E).h},t.and=function(E){const v=Math.max(this.g.length,E.g.length),T=[];for(let C=0;C<v;C++)T[C]=this.i(C)&E.i(C);return new o(T,this.h&E.h)},t.or=function(E){const v=Math.max(this.g.length,E.g.length),T=[];for(let C=0;C<v;C++)T[C]=this.i(C)|E.i(C);return new o(T,this.h|E.h)},t.xor=function(E){const v=Math.max(this.g.length,E.g.length),T=[];for(let C=0;C<v;C++)T[C]=this.i(C)^E.i(C);return new o(T,this.h^E.h)};function D(E){const v=E.g.length+1,T=[];for(let C=0;C<v;C++)T[C]=E.i(C)<<1|E.i(C-1)>>>31;return new o(T,E.h)}function N(E,v){const T=v>>5;v%=32;const C=E.g.length-T,k=[];for(let P=0;P<C;P++)k[P]=v>0?E.i(P+T)>>>v|E.i(P+T+1)<<32-v:E.i(P+T);return new o(k,E.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,_b=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,ei=o}).apply(typeof Pw<"u"?Pw:typeof self<"u"?self:typeof window<"u"?window:{});var ad=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var xb,Hl,wb,Hd,Xg,Ib,Eb,Tb;(function(){var t,e=Object.defineProperty;function n(c){c=[typeof globalThis=="object"&&globalThis,c,typeof window=="object"&&window,typeof self=="object"&&self,typeof ad=="object"&&ad];for(var p=0;p<c.length;++p){var g=c[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(c,p){if(p)e:{var g=r;c=c.split(".");for(var b=0;b<c.length-1;b++){var O=c[b];if(!(O in g))break e;g=g[O]}c=c[c.length-1],b=g[c],p=p(b),p!=b&&p!=null&&e(g,c,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(c){return c||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(c){return c||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(c){return c||function(p){var g=[],b;for(b in p)Object.prototype.hasOwnProperty.call(p,b)&&g.push([b,p[b]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(c){var p=typeof c;return p=="object"&&c!=null||p=="function"}function l(c,p,g){return c.call.apply(c.bind,arguments)}function d(c,p,g){return d=l,d.apply(null,arguments)}function h(c,p){var g=Array.prototype.slice.call(arguments,1);return function(){var b=g.slice();return b.push.apply(b,arguments),c.apply(this,b)}}function f(c,p){function g(){}g.prototype=p.prototype,c.Z=p.prototype,c.prototype=new g,c.prototype.constructor=c,c.Ob=function(b,O,L){for(var X=Array(arguments.length-2),xe=2;xe<arguments.length;xe++)X[xe-2]=arguments[xe];return p.prototype[O].apply(b,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?c=>c&&AsyncContext.Snapshot.wrap(c):c=>c;function y(c){const p=c.length;if(p>0){const g=Array(p);for(let b=0;b<p;b++)g[b]=c[b];return g}return[]}function _(c,p){for(let b=1;b<arguments.length;b++){const O=arguments[b];var g=typeof O;if(g=g!="object"?g:O?Array.isArray(O)?"array":g:"null",g=="array"||g=="object"&&typeof O.length=="number"){g=c.length||0;const L=O.length||0;c.length=g+L;for(let X=0;X<L;X++)c[g+X]=O[X]}else c.push(O)}}class S{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function A(c){o.setTimeout(()=>{throw c},0)}function I(){var c=E;let p=null;return c.g&&(p=c.g,c.g=c.g.next,c.g||(c.h=null),p.next=null),p}class w{constructor(){this.h=this.g=null}add(p,g){const b=x.get();b.set(p,g),this.h?this.h.next=b:this.g=b,this.h=b}}var x=new S(()=>new j,c=>c.reset());class j{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let D,N=!1,E=new w,v=()=>{const c=Promise.resolve(void 0);D=()=>{c.then(T)}};function T(){for(var c;c=I();){try{c.h.call(c.g)}catch(g){A(g)}var p=x;p.j(c),p.h<100&&(p.h++,c.next=p.g,p.g=c)}N=!1}function C(){this.u=this.u,this.C=this.C}C.prototype.u=!1,C.prototype.dispose=function(){this.u||(this.u=!0,this.N())},C.prototype[Symbol.dispose]=function(){this.dispose()},C.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(c,p){this.type=c,this.g=this.target=p,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var P=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var c=!1,p=Object.defineProperty({},"passive",{get:function(){c=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return c}();function R(c){return/^[\s\xa0]*$/.test(c)}function J(c,p){k.call(this,c?c.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,c&&this.init(c,p)}f(J,k),J.prototype.init=function(c,p){const g=this.type=c.type,b=c.changedTouches&&c.changedTouches.length?c.changedTouches[0]:null;this.target=c.target||c.srcElement,this.g=p,p=c.relatedTarget,p||(g=="mouseover"?p=c.fromElement:g=="mouseout"&&(p=c.toElement)),this.relatedTarget=p,b?(this.clientX=b.clientX!==void 0?b.clientX:b.pageX,this.clientY=b.clientY!==void 0?b.clientY:b.pageY,this.screenX=b.screenX||0,this.screenY=b.screenY||0):(this.clientX=c.clientX!==void 0?c.clientX:c.pageX,this.clientY=c.clientY!==void 0?c.clientY:c.pageY,this.screenX=c.screenX||0,this.screenY=c.screenY||0),this.button=c.button,this.key=c.key||"",this.ctrlKey=c.ctrlKey,this.altKey=c.altKey,this.shiftKey=c.shiftKey,this.metaKey=c.metaKey,this.pointerId=c.pointerId||0,this.pointerType=c.pointerType,this.state=c.state,this.i=c,c.defaultPrevented&&J.Z.h.call(this)},J.prototype.h=function(){J.Z.h.call(this);const c=this.i;c.preventDefault?c.preventDefault():c.returnValue=!1};var me="closure_listenable_"+(Math.random()*1e6|0),Ie=0;function Le(c,p,g,b,O){this.listener=c,this.proxy=null,this.src=p,this.type=g,this.capture=!!b,this.ha=O,this.key=++Ie,this.da=this.fa=!1}function K(c){c.da=!0,c.listener=null,c.proxy=null,c.src=null,c.ha=null}function ne(c,p,g){for(const b in c)p.call(g,c[b],b,c)}function re(c,p){for(const g in c)p.call(void 0,c[g],g,c)}function ve(c){const p={};for(const g in c)p[g]=c[g];return p}const de="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function U(c,p){let g,b;for(let O=1;O<arguments.length;O++){b=arguments[O];for(g in b)c[g]=b[g];for(let L=0;L<de.length;L++)g=de[L],Object.prototype.hasOwnProperty.call(b,g)&&(c[g]=b[g])}}function q(c){this.src=c,this.g={},this.h=0}q.prototype.add=function(c,p,g,b,O){const L=c.toString();c=this.g[L],c||(c=this.g[L]=[],this.h++);const X=_e(c,p,b,O);return X>-1?(p=c[X],g||(p.fa=!1)):(p=new Le(p,this.src,L,!!b,O),p.fa=g,c.push(p)),p};function be(c,p){const g=p.type;if(g in c.g){var b=c.g[g],O=Array.prototype.indexOf.call(b,p,void 0),L;(L=O>=0)&&Array.prototype.splice.call(b,O,1),L&&(K(p),c.g[g].length==0&&(delete c.g[g],c.h--))}}function _e(c,p,g,b){for(let O=0;O<c.length;++O){const L=c[O];if(!L.da&&L.listener==p&&L.capture==!!g&&L.ha==b)return O}return-1}var Ue="closure_lm_"+(Math.random()*1e6|0),dt={};function Ht(c,p,g,b,O){if(Array.isArray(p)){for(let L=0;L<p.length;L++)Ht(c,p[L],g,b,O);return null}return g=Fe(g),c&&c[me]?c.J(p,g,a(b)?!!b.capture:!1,O):Q(c,p,g,!1,b,O)}function Q(c,p,g,b,O,L){if(!p)throw Error("Invalid event type");const X=a(O)?!!O.capture:!!O;let xe=Lt(c);if(xe||(c[Ue]=xe=new q(c)),g=xe.add(p,g,b,X,L),g.proxy)return g;if(b=B(),g.proxy=b,b.src=c,b.listener=g,c.addEventListener)P||(O=X),O===void 0&&(O=!1),c.addEventListener(p.toString(),b,O);else if(c.attachEvent)c.attachEvent(Be(p.toString()),b);else if(c.addListener&&c.removeListener)c.addListener(b);else throw Error("addEventListener and attachEvent are unavailable.");return g}function B(){function c(g){return p.call(c.src,c.listener,g)}const p=Xe;return c}function W(c,p,g,b,O){if(Array.isArray(p))for(var L=0;L<p.length;L++)W(c,p[L],g,b,O);else b=a(b)?!!b.capture:!!b,g=Fe(g),c&&c[me]?(c=c.i,L=String(p).toString(),L in c.g&&(p=c.g[L],g=_e(p,g,b,O),g>-1&&(K(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete c.g[L],c.h--)))):c&&(c=Lt(c))&&(p=c.g[p.toString()],c=-1,p&&(c=_e(p,g,b,O)),(g=c>-1?p[c]:null)&&he(g))}function he(c){if(typeof c!="number"&&c&&!c.da){var p=c.src;if(p&&p[me])be(p.i,c);else{var g=c.type,b=c.proxy;p.removeEventListener?p.removeEventListener(g,b,c.capture):p.detachEvent?p.detachEvent(Be(g),b):p.addListener&&p.removeListener&&p.removeListener(b),(g=Lt(p))?(be(g,c),g.h==0&&(g.src=null,p[Ue]=null)):K(c)}}}function Be(c){return c in dt?dt[c]:dt[c]="on"+c}function Xe(c,p){if(c.da)c=!0;else{p=new J(p,this);const g=c.listener,b=c.ha||c.src;c.fa&&he(c),c=g.call(b,p)}return c}function Lt(c){return c=c[Ue],c instanceof q?c:null}var Ge="__closure_events_fn_"+(Math.random()*1e9>>>0);function Fe(c){return typeof c=="function"?c:(c[Ge]||(c[Ge]=function(p){return c.handleEvent(p)}),c[Ge])}function ht(){C.call(this),this.i=new q(this),this.M=this,this.G=null}f(ht,C),ht.prototype[me]=!0,ht.prototype.removeEventListener=function(c,p,g,b){W(this,c,p,g,b)};function kt(c,p){var g,b=c.G;if(b)for(g=[];b;b=b.G)g.push(b);if(c=c.M,b=p.type||p,typeof p=="string")p=new k(p,c);else if(p instanceof k)p.target=p.target||c;else{var O=p;p=new k(b,c),U(p,O)}O=!0;let L,X;if(g)for(X=g.length-1;X>=0;X--)L=p.g=g[X],O=wi(L,b,!0,p)&&O;if(L=p.g=c,O=wi(L,b,!0,p)&&O,O=wi(L,b,!1,p)&&O,g)for(X=0;X<g.length;X++)L=p.g=g[X],O=wi(L,b,!1,p)&&O}ht.prototype.N=function(){if(ht.Z.N.call(this),this.i){var c=this.i;for(const p in c.g){const g=c.g[p];for(let b=0;b<g.length;b++)K(g[b]);delete c.g[p],c.h--}}this.G=null},ht.prototype.J=function(c,p,g,b){return this.i.add(String(c),p,!1,g,b)},ht.prototype.K=function(c,p,g,b){return this.i.add(String(c),p,!0,g,b)};function wi(c,p,g,b){if(p=c.i.g[String(p)],!p)return!0;p=p.concat();let O=!0;for(let L=0;L<p.length;++L){const X=p[L];if(X&&!X.da&&X.capture==g){const xe=X.listener,Tt=X.ha||X.src;X.fa&&be(c.i,X),O=xe.call(Tt,b)!==!1&&O}}return O&&!b.defaultPrevented}function yp(c,p){if(typeof c!="function")if(c&&typeof c.handleEvent=="function")c=d(c.handleEvent,c);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(c,p||0)}function cl(c){c.g=yp(()=>{c.g=null,c.i&&(c.i=!1,cl(c))},c.l);const p=c.h;c.h=null,c.m.apply(null,p)}class Au extends C{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:cl(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function Ii(c){C.call(this),this.h=c,this.g={}}f(Ii,C);var Pu=[];function Cu(c){ne(c.g,function(p,g){this.g.hasOwnProperty(g)&&he(p)},c),c.g={}}Ii.prototype.N=function(){Ii.Z.N.call(this),Cu(this)},Ii.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var ul=o.JSON.stringify,vp=o.JSON.parse,dl=class{stringify(c){return o.JSON.stringify(c,void 0)}parse(c){return o.JSON.parse(c,void 0)}};function Ru(){}function Ei(){}var On={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Io(){k.call(this,"d")}f(Io,k);function Ln(){k.call(this,"c")}f(Ln,k);var Xn={},ku=null;function F(){return ku=ku||new ht}Xn.Ia="serverreachability";function te(c){k.call(this,Xn.Ia,c)}f(te,k);function pe(c){const p=F();kt(p,new te(p))}Xn.STAT_EVENT="statevent";function ke(c,p){k.call(this,Xn.STAT_EVENT,c),this.stat=p}f(ke,k);function tt(c){const p=F();kt(p,new ke(p,c))}Xn.Ja="timingevent";function kr(c,p){k.call(this,Xn.Ja,c),this.size=p}f(kr,k);function hl(c,p){if(typeof c!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){c()},p)}function fl(){this.g=!0}fl.prototype.ua=function(){this.g=!1};function qC(c,p,g,b,O,L){c.info(function(){if(c.g)if(L){var X="",xe=L.split("&");for(let ze=0;ze<xe.length;ze++){var Tt=xe[ze].split("=");if(Tt.length>1){const Dt=Tt[0];Tt=Tt[1];const fr=Dt.split("_");X=fr.length>=2&&fr[1]=="type"?X+(Dt+"="+Tt+"&"):X+(Dt+"=redacted&")}}}else X=null;else X=L;return"XMLHTTP REQ ("+b+") [attempt "+O+"]: "+p+`
`+g+`
`+X})}function KC(c,p,g,b,O,L,X){c.info(function(){return"XMLHTTP RESP ("+b+") [ attempt "+O+"]: "+p+`
`+g+`
`+L+" "+X})}function Eo(c,p,g,b){c.info(function(){return"XMLHTTP TEXT ("+p+"): "+YC(c,g)+(b?" "+b:"")})}function QC(c,p){c.info(function(){return"TIMEOUT: "+p})}fl.prototype.info=function(){};function YC(c,p){if(!c.g)return p;if(!p)return null;try{const L=JSON.parse(p);if(L){for(c=0;c<L.length;c++)if(Array.isArray(L[c])){var g=L[c];if(!(g.length<2)){var b=g[1];if(Array.isArray(b)&&!(b.length<1)){var O=b[0];if(O!="noop"&&O!="stop"&&O!="close")for(let X=1;X<b.length;X++)b[X]=""}}}}return ul(L)}catch{return p}}var Du={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},t0={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},n0;function _p(){}f(_p,Ru),_p.prototype.g=function(){return new XMLHttpRequest},n0=new _p;function pl(c){return encodeURIComponent(String(c))}function XC(c){var p=1;c=c.split(":");const g=[];for(;p>0&&c.length;)g.push(c.shift()),p--;return c.length&&g.push(c.join(":")),g}function hs(c,p,g,b){this.j=c,this.i=p,this.l=g,this.S=b||1,this.V=new Ii(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new r0}function r0(){this.i=null,this.g="",this.h=!1}var s0={},xp={};function wp(c,p,g){c.M=1,c.A=$u(hr(p)),c.u=g,c.R=!0,i0(c,null)}function i0(c,p){c.F=Date.now(),ju(c),c.B=hr(c.A);var g=c.B,b=c.S;Array.isArray(b)||(b=[String(b)]),v0(g.i,"t",b),c.C=0,g=c.j.L,c.h=new r0,c.g=V0(c.j,g?p:null,!c.u),c.P>0&&(c.O=new Au(d(c.Y,c,c.g),c.P)),p=c.V,g=c.g,b=c.ba;var O="readystatechange";Array.isArray(O)||(O&&(Pu[0]=O.toString()),O=Pu);for(let L=0;L<O.length;L++){const X=Ht(g,O[L],b||p.handleEvent,!1,p.h||p);if(!X)break;p.g[X.key]=X}p=c.J?ve(c.J):{},c.u?(c.v||(c.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",c.g.ea(c.B,c.v,c.u,p)):(c.v="GET",c.g.ea(c.B,c.v,null,p)),pe(),qC(c.i,c.v,c.B,c.l,c.S,c.u)}hs.prototype.ba=function(c){c=c.target;const p=this.O;p&&ms(c)==3?p.j():this.Y(c)},hs.prototype.Y=function(c){try{if(c==this.g)e:{const xe=ms(this.g),Tt=this.g.ya(),ze=this.g.ca();if(!(xe<3)&&(xe!=3||this.g&&(this.h.h||this.g.la()||S0(this.g)))){this.K||xe!=4||Tt==7||(Tt==8||ze<=0?pe(3):pe(2)),Ip(this);var p=this.g.ca();this.X=p;var g=JC(this);if(this.o=p==200,KC(this.i,this.v,this.B,this.l,this.S,xe,p),this.o){if(this.U&&!this.L){t:{if(this.g){var b,O=this.g;if((b=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!R(b)){var L=b;break t}}L=null}if(c=L)Eo(this.i,this.l,c,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Ep(this,c);else{this.o=!1,this.m=3,tt(12),Ti(this),ml(this);break e}}if(this.R){c=!0;let Dt;for(;!this.K&&this.C<g.length;)if(Dt=ZC(this,g),Dt==xp){xe==4&&(this.m=4,tt(14),c=!1),Eo(this.i,this.l,null,"[Incomplete Response]");break}else if(Dt==s0){this.m=4,tt(15),Eo(this.i,this.l,g,"[Invalid Chunk]"),c=!1;break}else Eo(this.i,this.l,Dt,null),Ep(this,Dt);if(o0(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),xe!=4||g.length!=0||this.h.h||(this.m=1,tt(16),c=!1),this.o=this.o&&c,!c)Eo(this.i,this.l,g,"[Invalid Chunked Response]"),Ti(this),ml(this);else if(g.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),kp(X),X.P=!0,tt(11))}}else Eo(this.i,this.l,g,null),Ep(this,g);xe==4&&Ti(this),this.o&&!this.K&&(xe==4?D0(this.j,this):(this.o=!1,ju(this)))}else fR(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,tt(12)):(this.m=0,tt(13)),Ti(this),ml(this)}}}catch{}finally{}};function JC(c){if(!o0(c))return c.g.la();const p=S0(c.g);if(p==="")return"";let g="";const b=p.length,O=ms(c.g)==4;if(!c.h.i){if(typeof TextDecoder>"u")return Ti(c),ml(c),"";c.h.i=new o.TextDecoder}for(let L=0;L<b;L++)c.h.h=!0,g+=c.h.i.decode(p[L],{stream:!(O&&L==b-1)});return p.length=0,c.h.g+=g,c.C=0,c.h.g}function o0(c){return c.g?c.v=="GET"&&c.M!=2&&c.j.Aa:!1}function ZC(c,p){var g=c.C,b=p.indexOf(`
`,g);return b==-1?xp:(g=Number(p.substring(g,b)),isNaN(g)?s0:(b+=1,b+g>p.length?xp:(p=p.slice(b,b+g),c.C=b+g,p)))}hs.prototype.cancel=function(){this.K=!0,Ti(this)};function ju(c){c.T=Date.now()+c.H,a0(c,c.H)}function a0(c,p){if(c.D!=null)throw Error("WatchDog timer not null");c.D=hl(d(c.aa,c),p)}function Ip(c){c.D&&(o.clearTimeout(c.D),c.D=null)}hs.prototype.aa=function(){this.D=null;const c=Date.now();c-this.T>=0?(QC(this.i,this.B),this.M!=2&&(pe(),tt(17)),Ti(this),this.m=2,ml(this)):a0(this,this.T-c)};function ml(c){c.j.I==0||c.K||D0(c.j,c)}function Ti(c){Ip(c);var p=c.O;p&&typeof p.dispose=="function"&&p.dispose(),c.O=null,Cu(c.V),c.g&&(p=c.g,c.g=null,p.abort(),p.dispose())}function Ep(c,p){try{var g=c.j;if(g.I!=0&&(g.g==c||Tp(g.h,c))){if(!c.L&&Tp(g.h,c)&&g.I==3){try{var b=g.Ba.g.parse(p)}catch{b=null}if(Array.isArray(b)&&b.length==3){var O=b;if(O[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<c.F)Lu(g),Mu(g);else break e;Rp(g),tt(18)}}else g.xa=O[1],0<g.xa-g.K&&O[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=hl(d(g.Va,g),6e3));u0(g.h)<=1&&g.ta&&(g.ta=void 0)}else bi(g,11)}else if((c.L||g.g==c)&&Lu(g),!R(p))for(O=g.Ba.g.parse(p),p=0;p<O.length;p++){let ze=O[p];const Dt=ze[0];if(!(Dt<=g.K))if(g.K=Dt,ze=ze[1],g.I==2)if(ze[0]=="c"){g.M=ze[1],g.ba=ze[2];const fr=ze[3];fr!=null&&(g.ka=fr,g.j.info("VER="+g.ka));const Ai=ze[4];Ai!=null&&(g.za=Ai,g.j.info("SVER="+g.za));const gs=ze[5];gs!=null&&typeof gs=="number"&&gs>0&&(b=1.5*gs,g.O=b,g.j.info("backChannelRequestTimeoutMs_="+b)),b=g;const ys=c.g;if(ys){const zu=ys.g?ys.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(zu){var L=b.h;L.g||zu.indexOf("spdy")==-1&&zu.indexOf("quic")==-1&&zu.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(Sp(L,L.h),L.h=null))}if(b.G){const Dp=ys.g?ys.g.getResponseHeader("X-HTTP-Session-Id"):null;Dp&&(b.wa=Dp,qe(b.J,b.G,Dp))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-c.F,g.j.info("Handshake RTT: "+g.T+"ms")),b=g;var X=c;if(b.na=N0(b,b.L?b.ba:null,b.W),X.L){d0(b.h,X);var xe=X,Tt=b.O;Tt&&(xe.H=Tt),xe.D&&(Ip(xe),ju(xe)),b.g=X}else R0(b);g.i.length>0&&Ou(g)}else ze[0]!="stop"&&ze[0]!="close"||bi(g,7);else g.I==3&&(ze[0]=="stop"||ze[0]=="close"?ze[0]=="stop"?bi(g,7):Cp(g):ze[0]!="noop"&&g.l&&g.l.qa(ze),g.A=0)}}pe(4)}catch{}}var eR=class{constructor(c,p){this.g=c,this.map=p}};function l0(c){this.l=c||10,o.PerformanceNavigationTiming?(c=o.performance.getEntriesByType("navigation"),c=c.length>0&&(c[0].nextHopProtocol=="hq"||c[0].nextHopProtocol=="h2")):c=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=c?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function c0(c){return c.h?!0:c.g?c.g.size>=c.j:!1}function u0(c){return c.h?1:c.g?c.g.size:0}function Tp(c,p){return c.h?c.h==p:c.g?c.g.has(p):!1}function Sp(c,p){c.g?c.g.add(p):c.h=p}function d0(c,p){c.h&&c.h==p?c.h=null:c.g&&c.g.has(p)&&c.g.delete(p)}l0.prototype.cancel=function(){if(this.i=h0(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const c of this.g.values())c.cancel();this.g.clear()}};function h0(c){if(c.h!=null)return c.i.concat(c.h.G);if(c.g!=null&&c.g.size!==0){let p=c.i;for(const g of c.g.values())p=p.concat(g.G);return p}return y(c.i)}var f0=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function tR(c,p){if(c){c=c.split("&");for(let g=0;g<c.length;g++){const b=c[g].indexOf("=");let O,L=null;b>=0?(O=c[g].substring(0,b),L=c[g].substring(b+1)):O=c[g],p(O,L?decodeURIComponent(L.replace(/\+/g," ")):"")}}}function fs(c){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;c instanceof fs?(this.l=c.l,gl(this,c.j),this.o=c.o,this.g=c.g,yl(this,c.u),this.h=c.h,bp(this,_0(c.i)),this.m=c.m):c&&(p=String(c).match(f0))?(this.l=!1,gl(this,p[1]||"",!0),this.o=vl(p[2]||""),this.g=vl(p[3]||"",!0),yl(this,p[4]),this.h=vl(p[5]||"",!0),bp(this,p[6]||"",!0),this.m=vl(p[7]||"")):(this.l=!1,this.i=new xl(null,this.l))}fs.prototype.toString=function(){const c=[];var p=this.j;p&&c.push(_l(p,p0,!0),":");var g=this.g;return(g||p=="file")&&(c.push("//"),(p=this.o)&&c.push(_l(p,p0,!0),"@"),c.push(pl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&c.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&c.push("/"),c.push(_l(g,g.charAt(0)=="/"?sR:rR,!0))),(g=this.i.toString())&&c.push("?",g),(g=this.m)&&c.push("#",_l(g,oR)),c.join("")},fs.prototype.resolve=function(c){const p=hr(this);let g=!!c.j;g?gl(p,c.j):g=!!c.o,g?p.o=c.o:g=!!c.g,g?p.g=c.g:g=c.u!=null;var b=c.h;if(g)yl(p,c.u);else if(g=!!c.h){if(b.charAt(0)!="/")if(this.g&&!this.h)b="/"+b;else{var O=p.h.lastIndexOf("/");O!=-1&&(b=p.h.slice(0,O+1)+b)}if(O=b,O==".."||O==".")b="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){b=O.lastIndexOf("/",0)==0,O=O.split("/");const L=[];for(let X=0;X<O.length;){const xe=O[X++];xe=="."?b&&X==O.length&&L.push(""):xe==".."?((L.length>1||L.length==1&&L[0]!="")&&L.pop(),b&&X==O.length&&L.push("")):(L.push(xe),b=!0)}b=L.join("/")}else b=O}return g?p.h=b:g=c.i.toString()!=="",g?bp(p,_0(c.i)):g=!!c.m,g&&(p.m=c.m),p};function hr(c){return new fs(c)}function gl(c,p,g){c.j=g?vl(p,!0):p,c.j&&(c.j=c.j.replace(/:$/,""))}function yl(c,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);c.u=p}else c.u=null}function bp(c,p,g){p instanceof xl?(c.i=p,aR(c.i,c.l)):(g||(p=_l(p,iR)),c.i=new xl(p,c.l))}function qe(c,p,g){c.i.set(p,g)}function $u(c){return qe(c,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),c}function vl(c,p){return c?p?decodeURI(c.replace(/%25/g,"%2525")):decodeURIComponent(c):""}function _l(c,p,g){return typeof c=="string"?(c=encodeURI(c).replace(p,nR),g&&(c=c.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),c):null}function nR(c){return c=c.charCodeAt(0),"%"+(c>>4&15).toString(16)+(c&15).toString(16)}var p0=/[#\/\?@]/g,rR=/[#\?:]/g,sR=/[#\?]/g,iR=/[#\?@]/g,oR=/#/g;function xl(c,p){this.h=this.g=null,this.i=c||null,this.j=!!p}function Si(c){c.g||(c.g=new Map,c.h=0,c.i&&tR(c.i,function(p,g){c.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=xl.prototype,t.add=function(c,p){Si(this),this.i=null,c=To(this,c);let g=this.g.get(c);return g||this.g.set(c,g=[]),g.push(p),this.h+=1,this};function m0(c,p){Si(c),p=To(c,p),c.g.has(p)&&(c.i=null,c.h-=c.g.get(p).length,c.g.delete(p))}function g0(c,p){return Si(c),p=To(c,p),c.g.has(p)}t.forEach=function(c,p){Si(this),this.g.forEach(function(g,b){g.forEach(function(O){c.call(p,O,b,this)},this)},this)};function y0(c,p){Si(c);let g=[];if(typeof p=="string")g0(c,p)&&(g=g.concat(c.g.get(To(c,p))));else for(c=Array.from(c.g.values()),p=0;p<c.length;p++)g=g.concat(c[p]);return g}t.set=function(c,p){return Si(this),this.i=null,c=To(this,c),g0(this,c)&&(this.h-=this.g.get(c).length),this.g.set(c,[p]),this.h+=1,this},t.get=function(c,p){return c?(c=y0(this,c),c.length>0?String(c[0]):p):p};function v0(c,p,g){m0(c,p),g.length>0&&(c.i=null,c.g.set(To(c,p),y(g)),c.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const c=[],p=Array.from(this.g.keys());for(let b=0;b<p.length;b++){var g=p[b];const O=pl(g);g=y0(this,g);for(let L=0;L<g.length;L++){let X=O;g[L]!==""&&(X+="="+pl(g[L])),c.push(X)}}return this.i=c.join("&")};function _0(c){const p=new xl;return p.i=c.i,c.g&&(p.g=new Map(c.g),p.h=c.h),p}function To(c,p){return p=String(p),c.j&&(p=p.toLowerCase()),p}function aR(c,p){p&&!c.j&&(Si(c),c.i=null,c.g.forEach(function(g,b){const O=b.toLowerCase();b!=O&&(m0(this,b),v0(this,O,g))},c)),c.j=p}function lR(c,p){const g=new fl;if(o.Image){const b=new Image;b.onload=h(ps,g,"TestLoadImage: loaded",!0,p,b),b.onerror=h(ps,g,"TestLoadImage: error",!1,p,b),b.onabort=h(ps,g,"TestLoadImage: abort",!1,p,b),b.ontimeout=h(ps,g,"TestLoadImage: timeout",!1,p,b),o.setTimeout(function(){b.ontimeout&&b.ontimeout()},1e4),b.src=c}else p(!1)}function cR(c,p){const g=new fl,b=new AbortController,O=setTimeout(()=>{b.abort(),ps(g,"TestPingServer: timeout",!1,p)},1e4);fetch(c,{signal:b.signal}).then(L=>{clearTimeout(O),L.ok?ps(g,"TestPingServer: ok",!0,p):ps(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(O),ps(g,"TestPingServer: error",!1,p)})}function ps(c,p,g,b,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),b(g)}catch{}}function uR(){this.g=new dl}function Ap(c){this.i=c.Sb||null,this.h=c.ab||!1}f(Ap,Ru),Ap.prototype.g=function(){return new Nu(this.i,this.h)};function Nu(c,p){ht.call(this),this.H=c,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Nu,ht),t=Nu.prototype,t.open=function(c,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=c,this.D=p,this.readyState=1,Il(this)},t.send=function(c){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};c&&(p.body=c),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,wl(this)),this.readyState=0},t.Pa=function(c){if(this.g&&(this.l=c,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=c.headers,this.readyState=2,Il(this)),this.g&&(this.readyState=3,Il(this),this.g)))if(this.responseType==="arraybuffer")c.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in c){if(this.j=c.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;x0(this)}else c.text().then(this.Oa.bind(this),this.ga.bind(this))};function x0(c){c.j.read().then(c.Ma.bind(c)).catch(c.ga.bind(c))}t.Ma=function(c){if(this.g){if(this.o&&c.value)this.response.push(c.value);else if(!this.o){var p=c.value?c.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!c.done}))&&(this.response=this.responseText+=p)}c.done?wl(this):Il(this),this.readyState==3&&x0(this)}},t.Oa=function(c){this.g&&(this.response=this.responseText=c,wl(this))},t.Na=function(c){this.g&&(this.response=c,wl(this))},t.ga=function(){this.g&&wl(this)};function wl(c){c.readyState=4,c.l=null,c.j=null,c.B=null,Il(c)}t.setRequestHeader=function(c,p){this.A.append(c,p)},t.getResponseHeader=function(c){return this.h&&this.h.get(c.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const c=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,c.push(g[0]+": "+g[1]),g=p.next();return c.join(`\r
`)};function Il(c){c.onreadystatechange&&c.onreadystatechange.call(c)}Object.defineProperty(Nu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(c){this.m=c?"include":"same-origin"}});function w0(c){let p="";return ne(c,function(g,b){p+=b,p+=":",p+=g,p+=`\r
`}),p}function Pp(c,p,g){e:{for(b in g){var b=!1;break e}b=!0}b||(g=w0(g),typeof c=="string"?g!=null&&pl(g):qe(c,p,g))}function lt(c){ht.call(this),this.headers=new Map,this.L=c||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(lt,ht);var dR=/^https?$/i,hR=["POST","PUT"];t=lt.prototype,t.Fa=function(c){this.H=c},t.ea=function(c,p,g,b){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+c);p=p?p.toUpperCase():"GET",this.D=c,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():n0.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(c),!0),this.B=!1}catch(L){I0(this,L);return}if(c=g||"",g=new Map(this.headers),b)if(Object.getPrototypeOf(b)===Object.prototype)for(var O in b)g.set(O,b[O]);else if(typeof b.keys=="function"&&typeof b.get=="function")for(const L of b.keys())g.set(L,b.get(L));else throw Error("Unknown input type for opt_headers: "+String(b));b=Array.from(g.keys()).find(L=>L.toLowerCase()=="content-type"),O=o.FormData&&c instanceof o.FormData,!(Array.prototype.indexOf.call(hR,p,void 0)>=0)||b||O||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,X]of g)this.g.setRequestHeader(L,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(c),this.v=!1}catch(L){I0(this,L)}};function I0(c,p){c.h=!1,c.g&&(c.j=!0,c.g.abort(),c.j=!1),c.l=p,c.o=5,E0(c),Vu(c)}function E0(c){c.A||(c.A=!0,kt(c,"complete"),kt(c,"error"))}t.abort=function(c){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=c||7,kt(this,"complete"),kt(this,"abort"),Vu(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Vu(this,!0)),lt.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?T0(this):this.Xa())},t.Xa=function(){T0(this)};function T0(c){if(c.h&&typeof i<"u"){if(c.v&&ms(c)==4)setTimeout(c.Ca.bind(c),0);else if(kt(c,"readystatechange"),ms(c)==4){c.h=!1;try{const L=c.ca();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var b;if(b=L===0){let X=String(c.D).match(f0)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),b=!dR.test(X?X.toLowerCase():"")}g=b}if(g)kt(c,"complete"),kt(c,"success");else{c.o=6;try{var O=ms(c)>2?c.g.statusText:""}catch{O=""}c.l=O+" ["+c.ca()+"]",E0(c)}}finally{Vu(c)}}}}function Vu(c,p){if(c.g){c.m&&(clearTimeout(c.m),c.m=null);const g=c.g;c.g=null,p||kt(c,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function ms(c){return c.g?c.g.readyState:0}t.ca=function(){try{return ms(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(c){if(this.g){var p=this.g.responseText;return c&&p.indexOf(c)==0&&(p=p.substring(c.length)),vp(p)}};function S0(c){try{if(!c.g)return null;if("response"in c.g)return c.g.response;switch(c.F){case"":case"text":return c.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in c.g)return c.g.mozResponseArrayBuffer}return null}catch{return null}}function fR(c){const p={};c=(c.g&&ms(c)>=2&&c.g.getAllResponseHeaders()||"").split(`\r
`);for(let b=0;b<c.length;b++){if(R(c[b]))continue;var g=XC(c[b]);const O=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const L=p[O]||[];p[O]=L,L.push(g)}re(p,function(b){return b.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function El(c,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[c]||p}function b0(c){this.za=0,this.i=[],this.j=new fl,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=El("failFast",!1,c),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=El("baseRetryDelayMs",5e3,c),this.Za=El("retryDelaySeedMs",1e4,c),this.Ta=El("forwardChannelMaxRetries",2,c),this.va=El("forwardChannelRequestTimeoutMs",2e4,c),this.ma=c&&c.xmlHttpFactory||void 0,this.Ua=c&&c.Rb||void 0,this.Aa=c&&c.useFetchStreams||!1,this.O=void 0,this.L=c&&c.supportsCrossDomainXhr||!1,this.M="",this.h=new l0(c&&c.concurrentRequestLimit),this.Ba=new uR,this.S=c&&c.fastHandshake||!1,this.R=c&&c.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=c&&c.Pb||!1,c&&c.ua&&this.j.ua(),c&&c.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&c&&c.detectBufferingProxy||!1,this.ia=void 0,c&&c.longPollingTimeout&&c.longPollingTimeout>0&&(this.ia=c.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=b0.prototype,t.ka=8,t.I=1,t.connect=function(c,p,g,b){tt(0),this.W=c,this.H=p||{},g&&b!==void 0&&(this.H.OSID=g,this.H.OAID=b),this.F=this.X,this.J=N0(this,null,this.W),Ou(this)};function Cp(c){if(A0(c),c.I==3){var p=c.V++,g=hr(c.J);if(qe(g,"SID",c.M),qe(g,"RID",p),qe(g,"TYPE","terminate"),Tl(c,g),p=new hs(c,c.j,p),p.M=2,p.A=$u(hr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=V0(p.j,null),p.g.ea(p.A)),p.F=Date.now(),ju(p)}$0(c)}function Mu(c){c.g&&(kp(c),c.g.cancel(),c.g=null)}function A0(c){Mu(c),c.v&&(o.clearTimeout(c.v),c.v=null),Lu(c),c.h.cancel(),c.m&&(typeof c.m=="number"&&o.clearTimeout(c.m),c.m=null)}function Ou(c){if(!c0(c.h)&&!c.m){c.m=!0;var p=c.Ea;D||v(),N||(D(),N=!0),E.add(p,c),c.D=0}}function pR(c,p){return u0(c.h)>=c.h.j-(c.m?1:0)?!1:c.m?(c.i=p.G.concat(c.i),!0):c.I==1||c.I==2||c.D>=(c.Sa?0:c.Ta)?!1:(c.m=hl(d(c.Ea,c,p),j0(c,c.D)),c.D++,!0)}t.Ea=function(c){if(this.m)if(this.m=null,this.I==1){if(!c){this.V=Math.floor(Math.random()*1e5),c=this.V++;const O=new hs(this,this.j,c);let L=this.o;if(this.U&&(L?(L=ve(L),U(L,this.U)):L=this.U),this.u!==null||this.R||(O.J=L,L=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var b=this.i[g];if("__data__"in b.map&&(b=b.map.__data__,typeof b=="string")){b=b.length;break t}b=void 0}if(b===void 0)break;if(p+=b,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=C0(this,O,p),g=hr(this.J),qe(g,"RID",c),qe(g,"CVER",22),this.G&&qe(g,"X-HTTP-Session-Id",this.G),Tl(this,g),L&&(this.R?p="headers="+pl(w0(L))+"&"+p:this.u&&Pp(g,this.u,L)),Sp(this.h,O),this.Ra&&qe(g,"TYPE","init"),this.S?(qe(g,"$req",p),qe(g,"SID","null"),O.U=!0,wp(O,g,null)):wp(O,g,p),this.I=2}}else this.I==3&&(c?P0(this,c):this.i.length==0||c0(this.h)||P0(this))};function P0(c,p){var g;p?g=p.l:g=c.V++;const b=hr(c.J);qe(b,"SID",c.M),qe(b,"RID",g),qe(b,"AID",c.K),Tl(c,b),c.u&&c.o&&Pp(b,c.u,c.o),g=new hs(c,c.j,g,c.D+1),c.u===null&&(g.J=c.o),p&&(c.i=p.G.concat(c.i)),p=C0(c,g,1e3),g.H=Math.round(c.va*.5)+Math.round(c.va*.5*Math.random()),Sp(c.h,g),wp(g,b,p)}function Tl(c,p){c.H&&ne(c.H,function(g,b){qe(p,b,g)}),c.l&&ne({},function(g,b){qe(p,b,g)})}function C0(c,p,g){g=Math.min(c.i.length,g);const b=c.l?d(c.l.Ka,c.l,c):null;e:{var O=c.i;let xe=-1;for(;;){const Tt=["count="+g];xe==-1?g>0?(xe=O[0].g,Tt.push("ofs="+xe)):xe=0:Tt.push("ofs="+xe);let ze=!0;for(let Dt=0;Dt<g;Dt++){var L=O[Dt].g;const fr=O[Dt].map;if(L-=xe,L<0)xe=Math.max(0,O[Dt].g-100),ze=!1;else try{L="req"+L+"_"||"";try{var X=fr instanceof Map?fr:Object.entries(fr);for(const[Ai,gs]of X){let ys=gs;a(gs)&&(ys=ul(gs)),Tt.push(L+Ai+"="+encodeURIComponent(ys))}}catch(Ai){throw Tt.push(L+"type="+encodeURIComponent("_badmap")),Ai}}catch{b&&b(fr)}}if(ze){X=Tt.join("&");break e}}X=void 0}return c=c.i.splice(0,g),p.G=c,X}function R0(c){if(!c.g&&!c.v){c.Y=1;var p=c.Da;D||v(),N||(D(),N=!0),E.add(p,c),c.A=0}}function Rp(c){return c.g||c.v||c.A>=3?!1:(c.Y++,c.v=hl(d(c.Da,c),j0(c,c.A)),c.A++,!0)}t.Da=function(){if(this.v=null,k0(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var c=4*this.T;this.j.info("BP detection timer enabled: "+c),this.B=hl(d(this.Wa,this),c)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,tt(10),Mu(this),k0(this))};function kp(c){c.B!=null&&(o.clearTimeout(c.B),c.B=null)}function k0(c){c.g=new hs(c,c.j,"rpc",c.Y),c.u===null&&(c.g.J=c.o),c.g.P=0;var p=hr(c.na);qe(p,"RID","rpc"),qe(p,"SID",c.M),qe(p,"AID",c.K),qe(p,"CI",c.F?"0":"1"),!c.F&&c.ia&&qe(p,"TO",c.ia),qe(p,"TYPE","xmlhttp"),Tl(c,p),c.u&&c.o&&Pp(p,c.u,c.o),c.O&&(c.g.H=c.O);var g=c.g;c=c.ba,g.M=1,g.A=$u(hr(p)),g.u=null,g.R=!0,i0(g,c)}t.Va=function(){this.C!=null&&(this.C=null,Mu(this),Rp(this),tt(19))};function Lu(c){c.C!=null&&(o.clearTimeout(c.C),c.C=null)}function D0(c,p){var g=null;if(c.g==p){Lu(c),kp(c),c.g=null;var b=2}else if(Tp(c.h,p))g=p.G,d0(c.h,p),b=1;else return;if(c.I!=0){if(p.o)if(b==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var O=c.D;b=F(),kt(b,new kr(b,g)),Ou(c)}else R0(c);else if(O=p.m,O==3||O==0&&p.X>0||!(b==1&&pR(c,p)||b==2&&Rp(c)))switch(g&&g.length>0&&(p=c.h,p.i=p.i.concat(g)),O){case 1:bi(c,5);break;case 4:bi(c,10);break;case 3:bi(c,6);break;default:bi(c,2)}}}function j0(c,p){let g=c.Qa+Math.floor(Math.random()*c.Za);return c.isActive()||(g*=2),g*p}function bi(c,p){if(c.j.info("Error code "+p),p==2){var g=d(c.bb,c),b=c.Ua;const O=!b;b=new fs(b||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||gl(b,"https"),$u(b),O?lR(b.toString(),g):cR(b.toString(),g)}else tt(2);c.I=0,c.l&&c.l.pa(p),$0(c),A0(c)}t.bb=function(c){c?(this.j.info("Successfully pinged google.com"),tt(2)):(this.j.info("Failed to ping google.com"),tt(1))};function $0(c){if(c.I=0,c.ja=[],c.l){const p=h0(c.h);(p.length!=0||c.i.length!=0)&&(_(c.ja,p),_(c.ja,c.i),c.h.i.length=0,y(c.i),c.i.length=0),c.l.oa()}}function N0(c,p,g){var b=g instanceof fs?hr(g):new fs(g);if(b.g!="")p&&(b.g=p+"."+b.g),yl(b,b.u);else{var O=o.location;b=O.protocol,p=p?p+"."+O.hostname:O.hostname,O=+O.port;const L=new fs(null);b&&gl(L,b),p&&(L.g=p),O&&yl(L,O),g&&(L.h=g),b=L}return g=c.G,p=c.wa,g&&p&&qe(b,g,p),qe(b,"VER",c.ka),Tl(c,b),b}function V0(c,p,g){if(p&&!c.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=c.Aa&&!c.ma?new lt(new Ap({ab:g})):new lt(c.ma),p.Fa(c.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function M0(){}t=M0.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Fu(){}Fu.prototype.g=function(c,p){return new xn(c,p)};function xn(c,p){ht.call(this),this.g=new b0(p),this.l=c,this.h=p&&p.messageUrlParams||null,c=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(c?c["X-Client-Protocol"]="webchannel":c={"X-Client-Protocol":"webchannel"}),this.g.o=c,c=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(c?c["X-WebChannel-Content-Type"]=p.messageContentType:c={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(c?c["X-WebChannel-Client-Profile"]=p.sa:c={"X-WebChannel-Client-Profile":p.sa}),this.g.U=c,(c=p&&p.Qb)&&!R(c)&&(this.g.u=c),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!R(p)&&(this.g.G=p,c=this.h,c!==null&&p in c&&(c=this.h,p in c&&delete c[p])),this.j=new So(this)}f(xn,ht),xn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},xn.prototype.close=function(){Cp(this.g)},xn.prototype.o=function(c){var p=this.g;if(typeof c=="string"){var g={};g.__data__=c,c=g}else this.v&&(g={},g.__data__=ul(c),c=g);p.i.push(new eR(p.Ya++,c)),p.I==3&&Ou(p)},xn.prototype.N=function(){this.g.l=null,delete this.j,Cp(this.g),delete this.g,xn.Z.N.call(this)};function O0(c){Io.call(this),c.__headers__&&(this.headers=c.__headers__,this.statusCode=c.__status__,delete c.__headers__,delete c.__status__);var p=c.__sm__;if(p){e:{for(const g in p){c=g;break e}c=void 0}(this.i=c)&&(c=this.i,p=p!==null&&c in p?p[c]:void 0),this.data=p}else this.data=c}f(O0,Io);function L0(){Ln.call(this),this.status=1}f(L0,Ln);function So(c){this.g=c}f(So,M0),So.prototype.ra=function(){kt(this.g,"a")},So.prototype.qa=function(c){kt(this.g,new O0(c))},So.prototype.pa=function(c){kt(this.g,new L0)},So.prototype.oa=function(){kt(this.g,"b")},Fu.prototype.createWebChannel=Fu.prototype.g,xn.prototype.send=xn.prototype.o,xn.prototype.open=xn.prototype.m,xn.prototype.close=xn.prototype.close,Tb=function(){return new Fu},Eb=function(){return F()},Ib=Xn,Xg={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Du.NO_ERROR=0,Du.TIMEOUT=8,Du.HTTP_ERROR=6,Hd=Du,t0.COMPLETE="complete",wb=t0,Ei.EventType=On,On.OPEN="a",On.CLOSE="b",On.ERROR="c",On.MESSAGE="d",ht.prototype.listen=ht.prototype.J,Hl=Ei,lt.prototype.listenOnce=lt.prototype.K,lt.prototype.getLastError=lt.prototype.Ha,lt.prototype.getLastErrorCode=lt.prototype.ya,lt.prototype.getStatus=lt.prototype.ca,lt.prototype.getResponseJson=lt.prototype.La,lt.prototype.getResponseText=lt.prototype.la,lt.prototype.send=lt.prototype.ea,lt.prototype.setWithCredentials=lt.prototype.Fa,xb=lt}).apply(typeof ad<"u"?ad:typeof self<"u"?self:typeof window<"u"?window:{});const Cw="@firebase/firestore",Rw="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Yt.UNAUTHENTICATED=new Yt(null),Yt.GOOGLE_CREDENTIALS=new Yt("google-credentials-uid"),Yt.FIRST_PARTY=new Yt("first-party-uid"),Yt.MOCK_USER=new Yt("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Za="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oo=new $v("@firebase/firestore");function Mo(){return oo.logLevel}function G(t,...e){if(oo.logLevel<=Se.DEBUG){const n=e.map(Mv);oo.debug(`Firestore (${Za}): ${t}`,...n)}}function pt(t,...e){if(oo.logLevel<=Se.ERROR){const n=e.map(Mv);oo.error(`Firestore (${Za}): ${t}`,...n)}}function zc(t,...e){if(oo.logLevel<=Se.WARN){const n=e.map(Mv);oo.warn(`Firestore (${Za}): ${t}`,...n)}}function Mv(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ee(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Sb(t,r,n)}function Sb(t,e,n){let r=`FIRESTORE (${Za}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw pt(r),new Error(r)}function oe(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Sb(e,s,r)}function ie(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Y extends ss{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cr{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AN{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class PN{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Yt.UNAUTHENTICATED))}shutdown(){}}class CN{constructor(e){this.t=e,this.currentUser=Yt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){oe(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,n(l)):Promise.resolve();let i=new cr;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new cr,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},a=l=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new cr)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(oe(typeof r.accessToken=="string",31837,{l:r}),new AN(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return oe(e===null||typeof e=="string",2055,{h:e}),new Yt(e)}}class RN{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Yt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class kN{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new RN(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Yt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class kw{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class DN{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Pn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){oe(this.o===void 0,3512);const r=i=>{i.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,G("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new kw(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(oe(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new kw(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jN(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ov{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=jN(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function ye(t,e){return t<e?-1:t>e?1:0}function Jg(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return mm(s)===mm(i)?ye(s,i):mm(s)?1:-1}return ye(t.length,e.length)}const $N=55296,NN=57343;function mm(t){const e=t.charCodeAt(0);return e>=$N&&e<=NN}function Pa(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function bb(t){return t+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dw="__name__";class gr{constructor(e,n,r){n===void 0?n=0:n>e.length&&ee(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ee(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return gr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof gr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=gr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return ye(e.length,n.length)}static compareSegments(e,n){const r=gr.isNumericId(e),s=gr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?gr.extractNumericId(e).compare(gr.extractNumericId(n)):Jg(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return ei.fromString(e.substring(4,e.length-2))}}class Re extends gr{construct(e,n,r){return new Re(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Y(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new Re(n)}static emptyPath(){return new Re([])}}const VN=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class rt extends gr{construct(e,n,r){return new rt(e,n,r)}static isValidIdentifier(e){return VN.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),rt.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Dw}static keyField(){return new rt([Dw])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Y(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Y(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new Y(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Y(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new rt(n)}static emptyPath(){return new rt([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(e){this.path=e}static fromPath(e){return new Z(Re.fromString(e))}static fromName(e){return new Z(Re.fromString(e).popFirst(5))}static empty(){return new Z(Re.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Re.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Re.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Z(new Re(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ab(t,e,n){if(!n)throw new Y(z.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function MN(t,e,n,r){if(e===!0&&r===!0)throw new Y(z.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function jw(t){if(!Z.isDocumentKey(t))throw new Y(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function $w(t){if(Z.isDocumentKey(t))throw new Y(z.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Pb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Lv(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ee(12329,{type:typeof t})}function vn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Lv(t);throw new Y(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function It(t,e){const n={typeString:t};return e&&(n.value=e),n}function hu(t,e){if(!Pb(t))throw new Y(z.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Y(z.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nw=-62135596800,Vw=1e6;class $e{static now(){return $e.fromMillis(Date.now())}static fromDate(e){return $e.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Vw);return new $e(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Y(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Y(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Nw)throw new Y(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Vw}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:$e._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(hu(e,$e._jsonSchema))return new $e(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Nw;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}$e._jsonSchemaVersion="firestore/timestamp/1.0",$e._jsonSchema={type:It("string",$e._jsonSchemaVersion),seconds:It("number"),nanoseconds:It("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class le{static fromTimestamp(e){return new le(e)}static min(){return new le(new $e(0,0))}static max(){return new le(new $e(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ca=-1;class Lh{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function Zg(t){return t.fields.find(e=>e.kind===2)}function ji(t){return t.fields.filter(e=>e.kind!==2)}Lh.UNKNOWN_ID=-1;class qd{constructor(e,n){this.fieldPath=e,this.kind=n}}class Uc{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new Uc(0,Nn.min())}}function Cb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=le.fromTimestamp(r===1e9?new $e(n+1,0):new $e(n,r));return new Nn(s,Z.empty(),e)}function Rb(t){return new Nn(t.readTime,t.key,Ca)}class Nn{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Nn(le.min(),Z.empty(),Ca)}static max(){return new Nn(le.max(),Z.empty(),Ca)}}function Fv(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=Z.comparator(t.documentKey,e.documentKey),n!==0?n:ye(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Db{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pi(t){if(t.code!==z.FAILED_PRECONDITION||t.message!==kb)throw t;G("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ee(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new M((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof M?n:M.resolve(n)}catch(n){return M.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):M.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):M.reject(n)}static resolve(e){return new M((n,r)=>{n(e)})}static reject(e){return new M((n,r)=>{r(e)})}static waitFor(e){return new M((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},l=>r(l))}),o=!0,i===s&&n()})}static or(e){let n=M.resolve(!1);for(const r of e)n=n.next(s=>s?M.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new M((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let l=0;l<i;l++){const d=l;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new M((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const An="SimpleDb";class Uf{static open(e,n,r,s){try{return new Uf(n,e.transaction(s,r))}catch(i){throw new cc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new cr,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new cc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=zv(r.target.error);this.S.reject(new cc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(G(An,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new LN(n)}}class ti{static delete(e){return G(An,"Removing database:",e),Ni(ob().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!fb())return!1;if(ti.F())return!0;const e=Ct(),n=ti.M(e),r=0<n&&n<10,s=jb(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,ti.M(Ct())===12.2&&pt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(G(An,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new cc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Y(z.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Y(z.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new cc(e,o))},s.onupgradeneeded=i=>{G(An,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{G(An,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=Uf.open(this.db,e,i?"readonly":"readwrite",r),l=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),M.reject(d))).toPromise();return l.catch(()=>{}),await a.D,l}catch(a){const l=a,d=l.name!=="FirebaseError"&&o<3;if(G(An,"Transaction failed with error:",l.message,"Retrying:",d),this.close(),!d)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function jb(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class ON{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return Ni(this.U.delete())}}class cc extends Y{constructor(e,n){super(z.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function mi(t){return t.name==="IndexedDbTransactionError"}class LN{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(G(An,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(G(An,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),Ni(r)}add(e){return G(An,"ADD",this.store.name,e,e),Ni(this.store.add(e))}get(e){return Ni(this.store.get(e)).next(n=>(n===void 0&&(n=null),G(An,"GET",this.store.name,e,n),n))}delete(e){return G(An,"DELETE",this.store.name,e),Ni(this.store.delete(e))}count(){return G(An,"COUNT",this.store.name),Ni(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new M((o,a)=>{i.onerror=l=>{a(l.target.error)},i.onsuccess=l=>{o(l.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,l)=>{o.push(l)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new M((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){G(An,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new M((r,s)=>{n.onerror=i=>{const o=zv(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new M((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const l=new ON(a),d=n(a.primaryKey,a.value,l);if(d instanceof M){const h=d.catch(f=>(l.done(),M.reject(f)));r.push(h)}l.isDone?s():l.G===null?a.continue():a.continue(l.G)}}).next(()=>M.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function Ni(t){return new M((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=zv(r.target.error);n(s)}})}let Mw=!1;function zv(t){const e=ti.M(Ct());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Y("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return Mw||(Mw=!0,setTimeout(()=>{throw r},0)),r}}return t}const uc="IndexBackfiller";class FN{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){G(uc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();G(uc,`Documents written: ${n}`)}catch(n){mi(n)?G(uc,"Ignoring IndexedDB error during index backfill: ",n):await pi(n)}await this.re(6e4)})}}class zN{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return M.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return G(uc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(G(uc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=Rb(i);Fv(o,r)>0&&(r=o)}),new Nn(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class fn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}fn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qi=-1;function fu(t){return t==null}function Bc(t){return t===0&&1/t==-1/0}function $b(t){return typeof t=="number"&&Number.isInteger(t)&&!Bc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fh="";function en(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=Ow(e)),e=UN(t.get(n),e);return Ow(e)}function UN(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Fh:n+="";break;default:n+=i}}return n}function Ow(t){return t+Fh+""}function wr(t){const e=t.length;if(oe(e>=2,64408,{path:t}),e===2)return oe(t.charAt(0)===Fh&&t.charAt(1)==="",56145,{path:t}),Re.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(Fh,i);switch((o<0||o>n)&&ee(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let l;s.length===0?l=a:(s+=a,l=s,s=""),r.push(l);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:ee(61167,{path:t})}i=o+2}return new Re(r)}/**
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
 */const $i="remoteDocuments",pu="owner",Po="owner",Gc="mutationQueues",BN="userId",rr="mutations",Lw="batchId",Bi="userMutationsIndex",Fw=["userId","batchId"];/**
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
 */function Kd(t,e){return[t,en(e)]}function Nb(t,e,n){return[t,en(e),n]}const GN={},Ra="documentMutations",zh="remoteDocumentsV14",WN=["prefixPath","collectionGroup","readTime","documentId"],Qd="documentKeyIndex",HN=["prefixPath","collectionGroup","documentId"],Vb="collectionGroupIndex",qN=["collectionGroup","readTime","prefixPath","documentId"],Wc="remoteDocumentGlobal",ey="remoteDocumentGlobalKey",ka="targets",Mb="queryTargetsIndex",KN=["canonicalId","targetId"],Da="targetDocuments",QN=["targetId","path"],Uv="documentTargetsIndex",YN=["path","targetId"],Uh="targetGlobalKey",Yi="targetGlobal",Hc="collectionParents",XN=["collectionId","parent"],ja="clientMetadata",JN="clientId",Bf="bundles",ZN="bundleId",Gf="namedQueries",e4="name",Bv="indexConfiguration",t4="indexId",ty="collectionGroupIndex",n4="collectionGroup",dc="indexState",r4=["indexId","uid"],Ob="sequenceNumberIndex",s4=["uid","sequenceNumber"],hc="indexEntries",i4=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Lb="documentKeyIndex",o4=["indexId","uid","orderedDocumentKey"],Wf="documentOverlays",a4=["userId","collectionPath","documentId"],ny="collectionPathOverlayIndex",l4=["userId","collectionPath","largestBatchId"],Fb="collectionGroupOverlayIndex",c4=["userId","collectionGroup","largestBatchId"],Gv="globals",u4="name",zb=[Gc,rr,Ra,$i,ka,pu,Yi,Da,ja,Wc,Hc,Bf,Gf],d4=[...zb,Wf],Ub=[Gc,rr,Ra,zh,ka,pu,Yi,Da,ja,Wc,Hc,Bf,Gf,Wf],Bb=Ub,Wv=[...Bb,Bv,dc,hc],h4=Wv,Gb=[...Wv,Gv],f4=Gb;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ry extends Db{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function Rt(t,e){const n=ie(t);return ti.O(n.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function zw(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function gi(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Wb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class He{constructor(e,n){this.comparator=e,this.root=n||zt.EMPTY}insert(e,n){return new He(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,zt.BLACK,null,null))}remove(e){return new He(this.comparator,this.root.remove(e,this.comparator).copy(null,null,zt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new ld(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new ld(this.root,e,this.comparator,!1)}getReverseIterator(){return new ld(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new ld(this.root,e,this.comparator,!0)}}class ld{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class zt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??zt.RED,this.left=s??zt.EMPTY,this.right=i??zt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new zt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return zt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return zt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,zt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,zt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ee(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ee(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ee(27949);return e+(this.isRed()?0:1)}}zt.EMPTY=null,zt.RED=!0,zt.BLACK=!1;zt.EMPTY=new class{constructor(){this.size=0}get key(){throw ee(57766)}get value(){throw ee(16141)}get color(){throw ee(16727)}get left(){throw ee(29726)}get right(){throw ee(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new zt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ve{constructor(e){this.comparator=e,this.data=new He(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Uw(this.data.getIterator())}getIteratorFrom(e){return new Uw(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Ve)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Ve(this.comparator);return n.data=e,n}}class Uw{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Co(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pn{constructor(e){this.fields=e,e.sort(rt.comparator)}static empty(){return new pn([])}unionWith(e){let n=new Ve(rt.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new pn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Pa(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Hb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Hb("Invalid base64 string: "+i):i}}(e);return new mt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new mt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}mt.EMPTY_BYTE_STRING=new mt("");const p4=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function es(t){if(oe(!!t,39018),typeof t=="string"){let e=0;const n=p4.exec(t);if(oe(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Je(t.seconds),nanos:Je(t.nanos)}}function Je(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ts(t){return typeof t=="string"?mt.fromBase64String(t):mt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qb="server_timestamp",Kb="__type__",Qb="__previous_value__",Yb="__local_write_time__";function Hv(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Kb])==null?void 0:r.stringValue)===qb}function Hf(t){const e=t.mapValue.fields[Qb];return Hv(e)?Hf(e):e}function qc(t){const e=es(t.mapValue.fields[Yb].timestampValue);return new $e(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m4{constructor(e,n,r,s,i,o,a,l,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=h}}const Bh="(default)";class ao{constructor(e,n){this.projectId=e,this.database=n||Bh}static empty(){return new ao("","")}get isDefaultDatabase(){return this.database===Bh}isEqual(e){return e instanceof ao&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qv="__type__",Xb="__max__",Ms={mapValue:{fields:{__type__:{stringValue:Xb}}}},Kv="__vector__",$a="value",Yd={nullValue:"NULL_VALUE"};function oi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Hv(t)?4:Jb(t)?9007199254740991:qf(t)?10:11:ee(28295,{value:t})}function Pr(t,e){if(t===e)return!0;const n=oi(t);if(n!==oi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return qc(t).isEqual(qc(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=es(s.timestampValue),a=es(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ts(s.bytesValue).isEqual(ts(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return Je(s.geoPointValue.latitude)===Je(i.geoPointValue.latitude)&&Je(s.geoPointValue.longitude)===Je(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return Je(s.integerValue)===Je(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=Je(s.doubleValue),a=Je(i.doubleValue);return o===a?Bc(o)===Bc(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return Pa(t.arrayValue.values||[],e.arrayValue.values||[],Pr);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(zw(o)!==zw(a))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(a[l]===void 0||!Pr(o[l],a[l])))return!1;return!0}(t,e);default:return ee(52216,{left:t})}}function Kc(t,e){return(t.values||[]).find(n=>Pr(n,e))!==void 0}function ai(t,e){if(t===e)return 0;const n=oi(t),r=oi(e);if(n!==r)return ye(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return ye(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=Je(i.integerValue||i.doubleValue),l=Je(o.integerValue||o.doubleValue);return a<l?-1:a>l?1:a===l?0:isNaN(a)?isNaN(l)?0:-1:1}(t,e);case 3:return Bw(t.timestampValue,e.timestampValue);case 4:return Bw(qc(t),qc(e));case 5:return Jg(t.stringValue,e.stringValue);case 6:return function(i,o){const a=ts(i),l=ts(o);return a.compareTo(l)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),l=o.split("/");for(let d=0;d<a.length&&d<l.length;d++){const h=ye(a[d],l[d]);if(h!==0)return h}return ye(a.length,l.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=ye(Je(i.latitude),Je(o.latitude));return a!==0?a:ye(Je(i.longitude),Je(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Gw(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,y,_,S;const a=i.fields||{},l=o.fields||{},d=(m=a[$a])==null?void 0:m.arrayValue,h=(y=l[$a])==null?void 0:y.arrayValue,f=ye(((_=d==null?void 0:d.values)==null?void 0:_.length)||0,((S=h==null?void 0:h.values)==null?void 0:S.length)||0);return f!==0?f:Gw(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Ms.mapValue&&o===Ms.mapValue)return 0;if(i===Ms.mapValue)return 1;if(o===Ms.mapValue)return-1;const a=i.fields||{},l=Object.keys(a),d=o.fields||{},h=Object.keys(d);l.sort(),h.sort();for(let f=0;f<l.length&&f<h.length;++f){const m=Jg(l[f],h[f]);if(m!==0)return m;const y=ai(a[l[f]],d[h[f]]);if(y!==0)return y}return ye(l.length,h.length)}(t.mapValue,e.mapValue);default:throw ee(23264,{he:n})}}function Bw(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ye(t,e);const n=es(t),r=es(e),s=ye(n.seconds,r.seconds);return s!==0?s:ye(n.nanos,r.nanos)}function Gw(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=ai(n[s],r[s]);if(i)return i}return ye(n.length,r.length)}function Na(t){return sy(t)}function sy(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=es(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ts(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return Z.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=sy(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${sy(n.fields[o])}`;return s+"}"}(t.mapValue):ee(61005,{value:t})}function Xd(t){switch(oi(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Hf(t);return e?16+Xd(e):16;case 5:return 2*t.stringValue.length;case 6:return ts(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+Xd(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return gi(r.fields,(i,o)=>{s+=i.length+Xd(o)}),s}(t.mapValue);default:throw ee(13486,{value:t})}}function Qv(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function iy(t){return!!t&&"integerValue"in t}function Qc(t){return!!t&&"arrayValue"in t}function Ww(t){return!!t&&"nullValue"in t}function Hw(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Jd(t){return!!t&&"mapValue"in t}function qf(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[qv])==null?void 0:r.stringValue)===Kv}function fc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return gi(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=fc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=fc(t.arrayValue.values[n]);return e}return{...t}}function Jb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Xb}const Zb={mapValue:{fields:{[qv]:{stringValue:Kv},[$a]:{arrayValue:{}}}}};function g4(t){return"nullValue"in t?Yd:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?Qv(ao.empty(),Z.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?qf(t)?Zb:{mapValue:{}}:ee(35942,{value:t})}function y4(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?Qv(ao.empty(),Z.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Zb:"mapValue"in t?qf(t)?{mapValue:{}}:Ms:ee(61959,{value:t})}function qw(t,e){const n=ai(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function Kw(t,e){const n=ai(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut{constructor(e){this.value=e}static empty(){return new Ut({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Jd(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=fc(n)}setAll(e){let n=rt.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=fc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Jd(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Pr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Jd(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){gi(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ut(fc(this.value))}}function eA(t){const e=[];return gi(t.fields,(n,r)=>{const s=new rt([n]);if(Jd(r)){const i=eA(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new pn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class et{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new et(e,0,le.min(),le.min(),le.min(),Ut.empty(),0)}static newFoundDocument(e,n,r,s){return new et(e,1,n,le.min(),r,s,0)}static newNoDocument(e,n){return new et(e,2,n,le.min(),le.min(),Ut.empty(),0)}static newUnknownDocument(e,n){return new et(e,3,n,le.min(),le.min(),Ut.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(le.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ut.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ut.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=le.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof et&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new et(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Va{constructor(e,n){this.position=e,this.inclusive=n}}function Qw(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=Z.comparator(Z.fromName(o.referenceValue),n.key):r=ai(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function Yw(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Pr(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class Gh{constructor(e,n="asc"){this.field=e,this.dir=n}}function v4(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class tA{}class Ae extends tA{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new _4(e,n,r):n==="array-contains"?new I4(e,r):n==="in"?new aA(e,r):n==="not-in"?new E4(e,r):n==="array-contains-any"?new T4(e,r):new Ae(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new x4(e,r):new w4(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(ai(n,this.value)):n!==null&&oi(this.value)===oi(n)&&this.matchesComparison(ai(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ee(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Oe extends tA{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Oe(e,n)}matches(e){return Ma(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Ma(t){return t.op==="and"}function oy(t){return t.op==="or"}function Yv(t){return nA(t)&&Ma(t)}function nA(t){for(const e of t.filters)if(e instanceof Oe)return!1;return!0}function ay(t){if(t instanceof Ae)return t.field.canonicalString()+t.op.toString()+Na(t.value);if(Yv(t))return t.filters.map(e=>ay(e)).join(",");{const e=t.filters.map(n=>ay(n)).join(",");return`${t.op}(${e})`}}function rA(t,e){return t instanceof Ae?function(r,s){return s instanceof Ae&&r.op===s.op&&r.field.isEqual(s.field)&&Pr(r.value,s.value)}(t,e):t instanceof Oe?function(r,s){return s instanceof Oe&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&rA(o,s.filters[a]),!0):!1}(t,e):void ee(19439)}function sA(t,e){const n=t.filters.concat(e);return Oe.create(n,t.op)}function iA(t){return t instanceof Ae?function(n){return`${n.field.canonicalString()} ${n.op} ${Na(n.value)}`}(t):t instanceof Oe?function(n){return n.op.toString()+" {"+n.getFilters().map(iA).join(" ,")+"}"}(t):"Filter"}class _4 extends Ae{constructor(e,n,r){super(e,n,r),this.key=Z.fromName(r.referenceValue)}matches(e){const n=Z.comparator(e.key,this.key);return this.matchesComparison(n)}}class x4 extends Ae{constructor(e,n){super(e,"in",n),this.keys=oA("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class w4 extends Ae{constructor(e,n){super(e,"not-in",n),this.keys=oA("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function oA(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>Z.fromName(r.referenceValue))}class I4 extends Ae{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Qc(n)&&Kc(n.arrayValue,this.value)}}class aA extends Ae{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Kc(this.value.arrayValue,n)}}class E4 extends Ae{constructor(e,n){super(e,"not-in",n)}matches(e){if(Kc(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Kc(this.value.arrayValue,n)}}class T4 extends Ae{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Qc(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>Kc(this.value.arrayValue,r))}}/**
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
 */class S4{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function ly(t,e=null,n=[],r=[],s=null,i=null,o=null){return new S4(t,e,n,r,s,i,o)}function lo(t){const e=ie(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>ay(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),fu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Na(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Na(r)).join(",")),e.Te=n}return e.Te}function mu(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!v4(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!rA(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Yw(t.startAt,e.startAt)&&Yw(t.endAt,e.endAt)}function Wh(t){return Z.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function Hh(t,e){return t.filters.filter(n=>n instanceof Ae&&n.field.isEqual(e))}function Xw(t,e,n){let r=Yd,s=!0;for(const i of Hh(t,e)){let o=Yd,a=!0;switch(i.op){case"<":case"<=":o=g4(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=Yd}qw({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];qw({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function Jw(t,e,n){let r=Ms,s=!0;for(const i of Hh(t,e)){let o=Ms,a=!0;switch(i.op){case">=":case">":o=y4(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Ms}Kw({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];Kw({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kf{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function lA(t,e,n,r,s,i,o,a){return new Kf(t,e,n,r,s,i,o,a)}function gu(t){return new Kf(t)}function Zw(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function b4(t){return t.collectionGroup!==null}function pc(t){const e=ie(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Ve(rt.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new Gh(i,r))}),n.has(rt.keyField().canonicalString())||e.Ie.push(new Gh(rt.keyField(),r))}return e.Ie}function jn(t){const e=ie(t);return e.Ee||(e.Ee=A4(e,pc(t))),e.Ee}function A4(t,e){if(t.limitType==="F")return ly(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Gh(s.field,i)});const n=t.endAt?new Va(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Va(t.startAt.position,t.startAt.inclusive):null;return ly(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function cy(t,e,n){return new Kf(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Qf(t,e){return mu(jn(t),jn(e))&&t.limitType===e.limitType}function cA(t){return`${lo(jn(t))}|lt:${t.limitType}`}function Oo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>iA(s)).join(", ")}]`),fu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Na(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Na(s)).join(",")),`Target(${r})`}(jn(t))}; limitType=${t.limitType})`}function yu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):Z.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of pc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,l){const d=Qw(o,a,l);return o.inclusive?d<=0:d<0}(r.startAt,pc(r),s)||r.endAt&&!function(o,a,l){const d=Qw(o,a,l);return o.inclusive?d>=0:d>0}(r.endAt,pc(r),s))}(t,e)}function uA(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function dA(t){return(e,n)=>{let r=!1;for(const s of pc(t)){const i=P4(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function P4(t,e,n){const r=t.field.isKeyField()?Z.comparator(e.key,n.key):function(i,o,a){const l=o.data.field(i),d=a.data.field(i);return l!==null&&d!==null?ai(l,d):ee(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ee(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class is{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){gi(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Wb(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C4=new He(Z.comparator);function kn(){return C4}const hA=new He(Z.comparator);function ql(...t){let e=hA;for(const n of t)e=e.insert(n.key,n);return e}function fA(t){let e=hA;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Ir(){return mc()}function pA(){return mc()}function mc(){return new is(t=>t.toString(),(t,e)=>t.isEqual(e))}const R4=new He(Z.comparator),k4=new Ve(Z.comparator);function Ee(...t){let e=k4;for(const n of t)e=e.add(n);return e}const D4=new Ve(ye);function Xv(){return D4}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jv(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Bc(e)?"-0":e}}function mA(t){return{integerValue:""+t}}function j4(t,e){return $b(e)?mA(e):Jv(t,e)}/**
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
 */class Yf{constructor(){this._=void 0}}function $4(t,e,n){return t instanceof Yc?function(s,i){const o={fields:{[Kb]:{stringValue:qb},[Yb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Hv(i)&&(i=Hf(i)),i&&(o.fields[Qb]=i),{mapValue:o}}(n,e):t instanceof Oa?yA(t,e):t instanceof La?vA(t,e):function(s,i){const o=gA(s,i),a=eI(o)+eI(s.Ae);return iy(o)&&iy(s.Ae)?mA(a):Jv(s.serializer,a)}(t,e)}function N4(t,e,n){return t instanceof Oa?yA(t,e):t instanceof La?vA(t,e):n}function gA(t,e){return t instanceof Xc?function(r){return iy(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Yc extends Yf{}class Oa extends Yf{constructor(e){super(),this.elements=e}}function yA(t,e){const n=_A(e);for(const r of t.elements)n.some(s=>Pr(s,r))||n.push(r);return{arrayValue:{values:n}}}class La extends Yf{constructor(e){super(),this.elements=e}}function vA(t,e){let n=_A(e);for(const r of t.elements)n=n.filter(s=>!Pr(s,r));return{arrayValue:{values:n}}}class Xc extends Yf{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function eI(t){return Je(t.integerValue||t.doubleValue)}function _A(t){return Qc(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V4{constructor(e,n){this.field=e,this.transform=n}}function M4(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Oa&&s instanceof Oa||r instanceof La&&s instanceof La?Pa(r.elements,s.elements,Pr):r instanceof Xc&&s instanceof Xc?Pr(r.Ae,s.Ae):r instanceof Yc&&s instanceof Yc}(t.transform,e.transform)}class O4{constructor(e,n){this.version=e,this.transformResults=n}}class st{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new st}static exists(e){return new st(void 0,e)}static updateTime(e){return new st(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Zd(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Xf{}function xA(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new tl(t.key,st.none()):new el(t.key,t.data,st.none());{const n=t.data,r=Ut.empty();let s=new Ve(rt.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new os(t.key,r,new pn(s.toArray()),st.none())}}function L4(t,e,n){t instanceof el?function(s,i,o){const a=s.value.clone(),l=nI(s.fieldTransforms,i,o.transformResults);a.setAll(l),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof os?function(s,i,o){if(!Zd(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=nI(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(wA(s)),l.setAll(a),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function gc(t,e,n,r){return t instanceof el?function(i,o,a,l){if(!Zd(i.precondition,o))return a;const d=i.value.clone(),h=rI(i.fieldTransforms,l,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof os?function(i,o,a,l){if(!Zd(i.precondition,o))return a;const d=rI(i.fieldTransforms,l,o),h=o.data;return h.setAll(wA(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return Zd(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function F4(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=gA(r.transform,s||null);i!=null&&(n===null&&(n=Ut.empty()),n.set(r.field,i))}return n||null}function tI(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Pa(r,s,(i,o)=>M4(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class el extends Xf{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class os extends Xf{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function wA(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function nI(t,e,n){const r=new Map;oe(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,N4(o,a,n[s]))}return r}function rI(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,$4(i,o,e))}return r}class tl extends Xf{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Zv extends Xf{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class e_{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&L4(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=gc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=gc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=pA();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const l=xA(o,a);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(le.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Pa(this.mutations,e.mutations,(n,r)=>tI(n,r))&&Pa(this.baseMutations,e.baseMutations,(n,r)=>tI(n,r))}}class t_{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){oe(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return R4}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new t_(e,n,r,s)}}/**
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
 */class n_{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z4{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var gt,Pe;function IA(t){switch(t){case z.OK:return ee(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ee(15467,{code:t})}}function EA(t){if(t===void 0)return pt("GRPC error has no .code"),z.UNKNOWN;switch(t){case gt.OK:return z.OK;case gt.CANCELLED:return z.CANCELLED;case gt.UNKNOWN:return z.UNKNOWN;case gt.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case gt.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case gt.INTERNAL:return z.INTERNAL;case gt.UNAVAILABLE:return z.UNAVAILABLE;case gt.UNAUTHENTICATED:return z.UNAUTHENTICATED;case gt.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case gt.NOT_FOUND:return z.NOT_FOUND;case gt.ALREADY_EXISTS:return z.ALREADY_EXISTS;case gt.PERMISSION_DENIED:return z.PERMISSION_DENIED;case gt.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case gt.ABORTED:return z.ABORTED;case gt.OUT_OF_RANGE:return z.OUT_OF_RANGE;case gt.UNIMPLEMENTED:return z.UNIMPLEMENTED;case gt.DATA_LOSS:return z.DATA_LOSS;default:return ee(39323,{code:t})}}(Pe=gt||(gt={}))[Pe.OK=0]="OK",Pe[Pe.CANCELLED=1]="CANCELLED",Pe[Pe.UNKNOWN=2]="UNKNOWN",Pe[Pe.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Pe[Pe.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Pe[Pe.NOT_FOUND=5]="NOT_FOUND",Pe[Pe.ALREADY_EXISTS=6]="ALREADY_EXISTS",Pe[Pe.PERMISSION_DENIED=7]="PERMISSION_DENIED",Pe[Pe.UNAUTHENTICATED=16]="UNAUTHENTICATED",Pe[Pe.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Pe[Pe.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Pe[Pe.ABORTED=10]="ABORTED",Pe[Pe.OUT_OF_RANGE=11]="OUT_OF_RANGE",Pe[Pe.UNIMPLEMENTED=12]="UNIMPLEMENTED",Pe[Pe.INTERNAL=13]="INTERNAL",Pe[Pe.UNAVAILABLE=14]="UNAVAILABLE",Pe[Pe.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function U4(){return new TextEncoder}/**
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
 */const B4=new ei([4294967295,4294967295],0);function sI(t){const e=U4().encode(t),n=new _b;return n.update(e),new Uint8Array(n.digest())}function iI(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new ei([n,r],0),new ei([s,i],0)]}class r_{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Kl(`Invalid padding: ${n}`);if(r<0)throw new Kl(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Kl(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Kl(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=ei.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(ei.fromNumber(r)));return s.compare(B4)===1&&(s=new ei([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=sI(e),[r,s]=iI(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new r_(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=sI(e),[r,s]=iI(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Kl extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,_u.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new vu(le.min(),s,new He(ye),kn(),Ee())}}class _u{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new _u(r,n,Ee(),Ee(),Ee())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eh{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class TA{constructor(e,n){this.targetId=e,this.Ce=n}}class SA{constructor(e,n,r=mt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class oI{constructor(){this.ve=0,this.Fe=aI(),this.Me=mt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ee(),n=Ee(),r=Ee();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ee(38017,{changeType:i})}}),new _u(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=aI()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,oe(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class G4{constructor(e){this.Ge=e,this.ze=new Map,this.je=kn(),this.Je=cd(),this.He=cd(),this.Ye=new He(ye)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ee(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(Wh(i))if(r===0){const o=new Z(i.path);this.et(n,o,et.newNoDocument(o,le.min()))}else oe(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),l=a?this.ct(a,e,o):1;if(l!==0){this.it(n);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=ts(r).toUint8Array()}catch(l){if(l instanceof Hb)return zc("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{a=new r_(o,s,i)}catch(l){return zc(l instanceof Kl?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&Wh(a.target)){const l=new Z(a.target.path);this.It(l).has(o)||this.Et(o,l)||this.et(o,l,et.newNoDocument(l,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ee();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(l=>{const d=this.ot(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new vu(e,n,this.Ye,this.je,r);return this.je=kn(),this.Je=cd(),this.He=cd(),this.Ye=new He(ye),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new oI,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Ve(ye),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Ve(ye),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||G("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new oI),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function cd(){return new He(Z.comparator)}function aI(){return new He(Z.comparator)}const W4={asc:"ASCENDING",desc:"DESCENDING"},H4={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},q4={and:"AND",or:"OR"};class K4{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function uy(t,e){return t.useProto3Json||fu(e)?e:{value:e}}function Fa(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function bA(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function Q4(t,e){return Fa(t,e.toTimestamp())}function Ot(t){return oe(!!t,49232),le.fromTimestamp(function(n){const r=es(n);return new $e(r.seconds,r.nanos)}(t))}function s_(t,e){return dy(t,e).canonicalString()}function dy(t,e){const n=function(s){return new Re(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function AA(t){const e=Re.fromString(t);return oe(VA(e),10190,{key:e.toString()}),e}function Jc(t,e){return s_(t.databaseId,e.path)}function Br(t,e){const n=AA(e);if(n.get(1)!==t.databaseId.projectId)throw new Y(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Y(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new Z(RA(n))}function PA(t,e){return s_(t.databaseId,e)}function CA(t){const e=AA(t);return e.length===4?Re.emptyPath():RA(e)}function hy(t){return new Re(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function RA(t){return oe(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function lI(t,e,n){return{name:Jc(t,e),fields:n.value.mapValue.fields}}function Y4(t,e,n){const r=Br(t,e.name),s=Ot(e.updateTime),i=e.createTime?Ot(e.createTime):le.min(),o=new Ut({mapValue:{fields:e.fields}}),a=et.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function X4(t,e){return"found"in e?function(r,s){oe(!!s.found,43571),s.found.name,s.found.updateTime;const i=Br(r,s.found.name),o=Ot(s.found.updateTime),a=s.found.createTime?Ot(s.found.createTime):le.min(),l=new Ut({mapValue:{fields:s.found.fields}});return et.newFoundDocument(i,o,a,l)}(t,e):"missing"in e?function(r,s){oe(!!s.missing,3894),oe(!!s.readTime,22933);const i=Br(r,s.missing),o=Ot(s.readTime);return et.newNoDocument(i,o)}(t,e):ee(7234,{result:e})}function J4(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ee(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(oe(h===void 0||typeof h=="string",58123),mt.fromBase64String(h||"")):(oe(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),mt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?z.UNKNOWN:EA(d.code);return new Y(h,d.message||"")}(o);n=new SA(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Br(t,r.document.name),i=Ot(r.document.updateTime),o=r.document.createTime?Ot(r.document.createTime):le.min(),a=new Ut({mapValue:{fields:r.document.fields}}),l=et.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new eh(d,h,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Br(t,r.document),i=r.readTime?Ot(r.readTime):le.min(),o=et.newNoDocument(s,i),a=r.removedTargetIds||[];n=new eh([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Br(t,r.document),i=r.removedTargetIds||[];n=new eh([],i,s,null)}else{if(!("filter"in e))return ee(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new z4(s,i),a=r.targetId;n=new TA(a,o)}}return n}function Zc(t,e){let n;if(e instanceof el)n={update:lI(t,e.key,e.value)};else if(e instanceof tl)n={delete:Jc(t,e.key)};else if(e instanceof os)n={update:lI(t,e.key,e.data),updateMask:sV(e.fieldMask)};else{if(!(e instanceof Zv))return ee(16599,{Vt:e.type});n={verify:Jc(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof Yc)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Oa)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof La)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof Xc)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw ee(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:Q4(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ee(27497)}(t,e.precondition)),n}function fy(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?st.updateTime(Ot(i.updateTime)):i.exists!==void 0?st.exists(i.exists):st.none()}(e.currentDocument):st.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let l=null;if("setToServerValue"in a)oe(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),l=new Yc;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];l=new Oa(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];l=new La(h)}else"increment"in a?l=new Xc(o,a.increment):ee(16584,{proto:a});const d=rt.fromServerFormat(a.fieldPath);return new V4(d,l)}(t,s)):[];if(e.update){e.update.name;const s=Br(t,e.update.name),i=new Ut({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(l){const d=l.fieldPaths||[];return new pn(d.map(h=>rt.fromServerFormat(h)))}(e.updateMask);return new os(s,i,o,n,r)}return new el(s,i,n,r)}if(e.delete){const s=Br(t,e.delete);return new tl(s,n)}if(e.verify){const s=Br(t,e.verify);return new Zv(s,n)}return ee(1463,{proto:e})}function Z4(t,e){return t&&t.length>0?(oe(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Ot(s.updateTime):Ot(i);return o.isEqual(le.min())&&(o=Ot(i)),new O4(o,s.transformResults||[])}(n,e))):[]}function kA(t,e){return{documents:[PA(t,e.path)]}}function DA(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=PA(t,s);const i=function(d){if(d.length!==0)return NA(Oe.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:Lo(m.field),direction:tV(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=uy(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function jA(t){let e=CA(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){oe(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=$A(f);return m instanceof Oe&&Yv(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(_){return new Gh(Fo(_.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(_.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,fu(m)?null:m}(n.limit));let l=null;n.startAt&&(l=function(f){const m=!!f.before,y=f.values||[];return new Va(y,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,y=f.values||[];return new Va(y,m)}(n.endAt)),lA(e,s,o,i,a,"F",l,d)}function eV(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ee(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function $A(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=Fo(n.unaryFilter.field);return Ae.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=Fo(n.unaryFilter.field);return Ae.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=Fo(n.unaryFilter.field);return Ae.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=Fo(n.unaryFilter.field);return Ae.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ee(61313);default:return ee(60726)}}(t):t.fieldFilter!==void 0?function(n){return Ae.create(Fo(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ee(58110);default:return ee(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Oe.create(n.compositeFilter.filters.map(r=>$A(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ee(1026)}}(n.compositeFilter.op))}(t):ee(30097,{filter:t})}function tV(t){return W4[t]}function nV(t){return H4[t]}function rV(t){return q4[t]}function Lo(t){return{fieldPath:t.canonicalString()}}function Fo(t){return rt.fromServerFormat(t.fieldPath)}function NA(t){return t instanceof Ae?function(n){if(n.op==="=="){if(Hw(n.value))return{unaryFilter:{field:Lo(n.field),op:"IS_NAN"}};if(Ww(n.value))return{unaryFilter:{field:Lo(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Hw(n.value))return{unaryFilter:{field:Lo(n.field),op:"IS_NOT_NAN"}};if(Ww(n.value))return{unaryFilter:{field:Lo(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Lo(n.field),op:nV(n.op),value:n.value}}}(t):t instanceof Oe?function(n){const r=n.getFilters().map(s=>NA(s));return r.length===1?r[0]:{compositeFilter:{op:rV(n.op),filters:r}}}(t):ee(54877,{filter:t})}function sV(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function VA(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Or{constructor(e,n,r,s,i=le.min(),o=le.min(),a=mt.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=l}withSequenceNumber(e){return new Or(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Or(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Or(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Or(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MA{constructor(e){this.yt=e}}function iV(t,e){let n;if(e.document)n=Y4(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=Z.fromSegments(e.noDocument.path),s=uo(e.noDocument.readTime);n=et.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return ee(56709);{const r=Z.fromSegments(e.unknownDocument.path),s=uo(e.unknownDocument.version);n=et.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new $e(s[0],s[1]);return le.fromTimestamp(i)}(e.readTime)),n}function cI(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:qh(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:Jc(i,o.key),fields:o.data.value.mapValue.fields,updateTime:Fa(i,o.version.toTimestamp()),createTime:Fa(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:co(e.version)};else{if(!e.isUnknownDocument())return ee(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:co(e.version)}}return r}function qh(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function co(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function uo(t){const e=new $e(t.seconds,t.nanoseconds);return le.fromTimestamp(e)}function Vi(t,e){const n=(e.baseMutations||[]).map(i=>fy(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>fy(t.yt,i)),s=$e.fromMillis(e.localWriteTimeMs);return new e_(e.batchId,s,n,r)}function Ql(t){const e=uo(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?uo(t.lastLimboFreeSnapshotVersion):le.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return oe(o===1,1966,{count:o}),jn(gu(CA(i.documents[0])))}(t.query):function(i){return jn(jA(i))}(t.query),new Or(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,mt.fromBase64String(t.resumeToken))}function OA(t,e){const n=co(e.snapshotVersion),r=co(e.lastLimboFreeSnapshotVersion);let s;s=Wh(e.target)?kA(t.yt,e.target):DA(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:lo(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function LA(t){const e=jA({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?cy(e,e.limit,"L"):e}function gm(t,e){return new n_(e.largestBatchId,fy(t.yt,e.overlayMutation))}function uI(t,e){const n=e.path.lastSegment();return[t,en(e.path.popLast()),n]}function dI(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:co(r.readTime),documentKey:en(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oV{getBundleMetadata(e,n){return hI(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:uo(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return hI(e).put(function(s){return{bundleId:s.id,createTime:co(Ot(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return fI(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:LA(i.bundledQuery),readTime:uo(i.readTime)}}(r)})}saveNamedQuery(e,n){return fI(e).put(function(s){return{name:s.name,readTime:co(Ot(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function hI(t){return Rt(t,Bf)}function fI(t){return Rt(t,Gf)}/**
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
 */class Jf{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new Jf(e,r)}getOverlay(e,n){return jl(e).get(uI(this.userId,n)).next(r=>r?gm(this.serializer,r):null)}getOverlays(e,n){const r=Ir();return M.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new n_(n,o);s.push(this.St(e,a))}),M.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(en(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(jl(e).Z(ny,a))}),M.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Ir(),i=en(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return jl(e).J(ny,o).next(a=>{for(const l of a){const d=gm(this.serializer,l);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Ir();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return jl(e).ee({index:Fb,range:a},(l,d,h)=>{const f=gm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return jl(e).put(function(s,i,o){const[a,l,d]=uI(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:Zc(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function jl(t){return Rt(t,Wf)}/**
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
 */class aV{bt(e){return Rt(e,Gv)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?mt.fromUint8Array(r):mt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Mi{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(Je(e.integerValue));else if("doubleValue"in e){const r=Je(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),Bc(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=es(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(ts(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Jb(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):qf(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):ee(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=$a,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(Je(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),Z.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Mi.Kt=new Mi;/**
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
 */const Ro=255;function lV(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function pI(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=lV(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class cV{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=pI(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=pI(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Ro),this.sn(255)}_n(){this.an(Ro),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Ro?(this.sn(Ro),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Ro?(this.an(Ro),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class uV{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class dV{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class $l{constructor(){this.cn=new cV,this.ln=new uV(this.cn),this.hn=new dV(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Oi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Oi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:th(this.En),directionalValue:th(this.dn),orderedDocumentKey:th(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function _s(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=mI(t.En,e.En),n!==0?n:(n=mI(t.dn,e.dn),n!==0?n:Z.comparator(t.In,e.In)))}function mI(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function th(t){return hb()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function gI(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class yI{constructor(e){this.mn=new Ve((n,r)=>rt.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(oe(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=Zg(e);if(n!==void 0&&!this.wn(n))return!1;const r=ji(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const l=r[i];if(!this.Sn(a,l)||!this.bn(this.fn[o++],l))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Ve(rt.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new qd(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new qd(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new qd(r.field,r.dir==="asc"?0:1)));return new Lh(Lh.UNKNOWN_ID,this.collectionId,n,Uc.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function FA(t){var n,r;if(oe(t instanceof Ae||t instanceof Oe,20012),t instanceof Ae){if(t instanceof aA){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>Ae.create(t.field,"==",i)))||[];return Oe.create(s,"or")}return t}const e=t.filters.map(s=>FA(s));return Oe.create(e,t.op)}function hV(t){if(t.getFilters().length===0)return[];const e=gy(FA(t));return oe(zA(e),7391),py(e)||my(e)?[e]:e.getFilters()}function py(t){return t instanceof Ae}function my(t){return t instanceof Oe&&Yv(t)}function zA(t){return py(t)||my(t)||function(n){if(n instanceof Oe&&oy(n)){for(const r of n.getFilters())if(!py(r)&&!my(r))return!1;return!0}return!1}(t)}function gy(t){if(oe(t instanceof Ae||t instanceof Oe,34018),t instanceof Ae)return t;if(t.filters.length===1)return gy(t.filters[0]);const e=t.filters.map(r=>gy(r));let n=Oe.create(e,t.op);return n=Kh(n),zA(n)?n:(oe(n instanceof Oe,64498),oe(Ma(n),40251),oe(n.filters.length>1,57927),n.filters.reduce((r,s)=>i_(r,s)))}function i_(t,e){let n;return oe(t instanceof Ae||t instanceof Oe,38388),oe(e instanceof Ae||e instanceof Oe,25473),n=t instanceof Ae?e instanceof Ae?function(s,i){return Oe.create([s,i],"and")}(t,e):vI(t,e):e instanceof Ae?vI(e,t):function(s,i){if(oe(s.filters.length>0&&i.filters.length>0,48005),Ma(s)&&Ma(i))return sA(s,i.getFilters());const o=oy(s)?s:i,a=oy(s)?i:s,l=o.filters.map(d=>i_(d,a));return Oe.create(l,"or")}(t,e),Kh(n)}function vI(t,e){if(Ma(e))return sA(e,t.getFilters());{const n=e.filters.map(r=>i_(t,r));return Oe.create(n,"or")}}function Kh(t){if(oe(t instanceof Ae||t instanceof Oe,11850),t instanceof Ae)return t;const e=t.getFilters();if(e.length===1)return Kh(e[0]);if(nA(t))return t;const n=e.map(s=>Kh(s)),r=[];return n.forEach(s=>{s instanceof Ae?r.push(s):s instanceof Oe&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Oe.create(r,t.op)}/**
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
 */class fV{constructor(){this.Cn=new o_}addToCollectionParentIndex(e,n){return this.Cn.add(n),M.resolve()}getCollectionParents(e,n){return M.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return M.resolve()}deleteFieldIndex(e,n){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,n){return M.resolve()}getDocumentsMatchingTarget(e,n){return M.resolve(null)}getIndexType(e,n){return M.resolve(0)}getFieldIndexes(e,n){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,n){return M.resolve(Nn.min())}getMinOffsetFromCollectionGroup(e,n){return M.resolve(Nn.min())}updateCollectionGroup(e,n,r){return M.resolve()}updateIndexEntries(e,n){return M.resolve()}}class o_{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Ve(Re.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ve(Re.comparator)).toArray()}}/**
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
 */const _I="IndexedDbIndexManager",ud=new Uint8Array(0);class pV{constructor(e,n){this.databaseId=n,this.vn=new o_,this.Fn=new is(r=>lo(r),(r,s)=>mu(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:en(s)};return xI(e).put(i)}return M.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[bb(n),""],!1,!0);return xI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(wr(o.parent))}return r})}addFieldIndex(e,n){const r=Nl(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(l=>[l.fieldPath.canonicalString(),l.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=Do(e);return i.next(a=>{o.put(dI(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Nl(e),s=Do(e),i=ko(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Nl(e),r=ko(e),s=Do(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return M.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new yI(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=ko(e);let s=!0;const i=new Map;return M.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Ee();const a=[];return M.forEach(i,(l,d)=>{G(_I,`Using index ${function(x){return`id=${x.indexId}|cg=${x.collectionGroup}|f=${x.fields.map(j=>`${j.fieldPath}:${j.kind}`).join(",")}`}(l)} to execute ${lo(n)}`);const h=function(x,j){const D=Zg(j);if(D===void 0)return null;for(const N of Hh(x,D.fieldPath))switch(N.op){case"array-contains-any":return N.value.arrayValue.values||[];case"array-contains":return[N.value]}return null}(d,l),f=function(x,j){const D=new Map;for(const N of ji(j))for(const E of Hh(x,N.fieldPath))switch(E.op){case"==":case"in":D.set(N.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return D.set(N.fieldPath.canonicalString(),E.value),Array.from(D.values())}return null}(d,l),m=function(x,j){const D=[];let N=!0;for(const E of ji(j)){const v=E.kind===0?Xw(x,E.fieldPath,x.startAt):Jw(x,E.fieldPath,x.startAt);D.push(v.value),N&&(N=v.inclusive)}return new Va(D,N)}(d,l),y=function(x,j){const D=[];let N=!0;for(const E of ji(j)){const v=E.kind===0?Jw(x,E.fieldPath,x.endAt):Xw(x,E.fieldPath,x.endAt);D.push(v.value),N&&(N=v.inclusive)}return new Va(D,N)}(d,l),_=this.On(l,d,m),S=this.On(l,d,y),A=this.Nn(l,d,f),I=this.Bn(l.indexId,h,_,m.inclusive,S,y.inclusive,A);return M.forEach(I,w=>r.Y(w,n.limit).next(x=>{x.forEach(j=>{const D=Z.fromSegments(j.documentKey);o.has(D)||(o=o.add(D),a.push(D))})}))}).next(()=>a)}return M.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=hV(Oe.create(e.filters,"and")).map(r=>ly(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const l=(n!=null?n.length:1)*Math.max(r.length,i.length),d=l/(n!=null?n.length:1),h=[];for(let f=0;f<l;++f){const m=n?this.Ln(n[f/d]):ud,y=this.kn(e,m,r[f%d],s),_=this.qn(e,m,i[f%d],o),S=a.map(A=>this.kn(e,m,A,!0));h.push(...this.createRange(y,_,S))}return h}kn(e,n,r,s){const i=new Oi(e,Z.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Oi(e,Z.empty(),n,r);return s?i.An():i}xn(e,n){const r=new yI(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return M.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(l){let d=new Ve(rt.comparator),h=!1;for(const f of l.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of l.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new $l;for(const s of ji(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Mi.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new $l;return Mi.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new $l;return Mi.Kt.Dt(Qv(this.databaseId,n),r.Pn(function(i){const o=ji(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new $l);let i=0;for(const o of ji(e)){const a=r[i++];for(const l of s)if(this.Un(n,o.fieldPath)&&Qc(a))s=this.Kn(s,o,a);else{const d=l.Pn(o.kind);Mi.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const l=new $l;l.seed(a.un()),Mi.Kt.Dt(o,l.Pn(n.kind)),i.push(l)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof Ae&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Nl(e),s=Do(e);return(n?r.J(ty,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return M.forEach(i,a=>s.get([a.indexId,this.uid]).next(l=>{o.push(function(h,f){const m=f?new Uc(f.sequenceNumber,new Nn(uo(f.readTime),new Z(wr(f.documentKey)),f.largestBatchId)):Uc.empty(),y=h.fields.map(([_,S])=>new qd(rt.fromServerFormat(_),S));return new Lh(h.indexId,h.collectionGroup,y,m)}(a,l))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ye(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Nl(e),i=Do(e);return this.Gn(e).next(o=>s.J(ty,IDBKeyRange.bound(n,n)).next(a=>M.forEach(a,l=>i.put(dI(l.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return M.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?M.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),M.forEach(a,l=>this.zn(e,s,l).next(d=>{const h=this.jn(i,l);return d.isEqual(h)?M.resolve():this.Jn(e,i,l,d,h)}))))})}Hn(e,n,r,s){return ko(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return ko(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=ko(e);let i=new Ve(_s);return s.ee({index:Lb,range:IDBKeyRange.only([r.indexId,this.uid,th(this.$n(r,n))])},(o,a)=>{i=i.add(new Oi(r.indexId,n,gI(a.arrayValue),gI(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Ve(_s);const s=this.Qn(n,e);if(s==null)return r;const i=Zg(n);if(i!=null){const o=e.data.field(i.fieldPath);if(Qc(o))for(const a of o.arrayValue.values||[])r=r.add(new Oi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Oi(n.indexId,e.key,ud,s));return r}Jn(e,n,r,s,i){G(_I,"Updating index entries for document '%s'",n.key);const o=[];return function(l,d,h,f,m){const y=l.getIterator(),_=d.getIterator();let S=Co(y),A=Co(_);for(;S||A;){let I=!1,w=!1;if(S&&A){const x=h(S,A);x<0?w=!0:x>0&&(I=!0)}else S!=null?w=!0:I=!0;I?(f(A),A=Co(_)):w?(m(S),S=Co(y)):(S=Co(y),A=Co(_))}}(s,i,_s,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),M.waitFor(o)}Gn(e){let n=1;return Do(e).ee({index:Ob,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>_s(o,a)).filter((o,a,l)=>!a||_s(o,l[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=_s(o,e),l=_s(o,n);if(a===0)s[0]=e.An();else if(a>0&&l<0)s.push(o),s.push(o.An());else if(l>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,ud,Z.empty()),l=s[o+1].Vn(this.uid,ud,Z.empty());i.push(IDBKeyRange.bound(a,l))}return i}Zn(e,n){return _s(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(wI)}getMinOffset(e,n){return M.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||ee(44426))).next(wI)}}function xI(t){return Rt(t,Hc)}function ko(t){return Rt(t,hc)}function Nl(t){return Rt(t,Bv)}function Do(t){return Rt(t,dc)}function wI(t){oe(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;Fv(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Nn(e.readTime,e.documentKey,n)}/**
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
 */const II={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},UA=41943040;class Xt{static withCacheSize(e){return new Xt(e,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BA(t,e,n){const r=t.store(rr),s=t.store(Ra),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const l=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(l.next(()=>{oe(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=Nb(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return M.waitFor(i).next(()=>d)}function Qh(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw ee(14731);e=t.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xt.DEFAULT_COLLECTION_PERCENTILE=10,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Xt.DEFAULT=new Xt(UA,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Xt.DISABLED=new Xt(-1,0,0);class Zf{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){oe(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Zf(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return xs(e).ee({index:Bi,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=zo(e),o=xs(e);return o.add({}).next(a=>{oe(typeof a=="number",49019);const l=new e_(a,n,r,s),d=function(y,_,S){const A=S.baseMutations.map(w=>Zc(y.yt,w)),I=S.mutations.map(w=>Zc(y.yt,w));return{userId:_,batchId:S.batchId,localWriteTimeMs:S.localWriteTime.toMillis(),baseMutations:A,mutations:I}}(this.serializer,this.userId,l),h=[];let f=new Ve((m,y)=>ye(m.canonicalString(),y.canonicalString()));for(const m of s){const y=Nb(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(y,GN))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=l.keys()}),M.waitFor(h).next(()=>l)})}lookupMutationBatch(e,n){return xs(e).get(n).next(r=>r?(oe(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Vi(this.serializer,r)):null)}er(e,n){return this.Xn[n]?M.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return xs(e).ee({index:Bi,range:s},(o,a,l)=>{a.userId===this.userId&&(oe(a.batchId>=r,47524,{tr:r}),i=Vi(this.serializer,a)),l.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=Qi;return xs(e).ee({index:Bi,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,Qi],[this.userId,Number.POSITIVE_INFINITY]);return xs(e).J(Bi,n).next(r=>r.map(s=>Vi(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=Kd(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return zo(e).ee({range:s},(o,a,l)=>{const[d,h,f]=o,m=wr(h);if(d===this.userId&&n.path.isEqual(m))return xs(e).get(f).next(y=>{if(!y)throw ee(61480,{nr:o,batchId:f});oe(y.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:y.userId,batchId:f}),i.push(Vi(this.serializer,y))});l.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Ve(ye);const s=[];return n.forEach(i=>{const o=Kd(this.userId,i.path),a=IDBKeyRange.lowerBound(o),l=zo(e).ee({range:a},(d,h,f)=>{const[m,y,_]=d,S=wr(y);m===this.userId&&i.path.isEqual(S)?r=r.add(_):f.done()});s.push(l)}),M.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=Kd(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Ve(ye);return zo(e).ee({range:o},(l,d,h)=>{const[f,m,y]=l,_=wr(m);f===this.userId&&r.isPrefixOf(_)?_.length===s&&(a=a.add(y)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(xs(e).get(i).next(o=>{if(o===null)throw ee(35274,{batchId:i});oe(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Vi(this.serializer,o))}))}),M.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return BA(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),M.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return M.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return zo(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const l=wr(i[1]);s.push(l)}else a.done()}).next(()=>{oe(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return GA(e,this.userId,n)}_r(e){return WA(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:Qi,lastStreamToken:""})}}function GA(t,e,n){const r=Kd(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return zo(t).ee({range:i,X:!0},(a,l,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function xs(t){return Rt(t,rr)}function zo(t){return Rt(t,Ra)}function WA(t){return Rt(t,Gc)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ho{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new ho(0)}static cr(){return new ho(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mV{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new ho(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>le.fromTimestamp(new $e(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>jo(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(oe(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return jo(e).ee((o,a)=>{const l=Ql(a);l.sequenceNumber<=n&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))}).next(()=>M.waitFor(i)).next(()=>s)}forEachTarget(e,n){return jo(e).ee((r,s)=>{const i=Ql(s);n(i)})}lr(e){return EI(e).get(Uh).next(n=>(oe(n!==null,2888),n))}hr(e,n){return EI(e).put(Uh,n)}Pr(e,n){return jo(e).put(OA(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=lo(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return jo(e).ee({range:s,index:Mb},(o,a,l)=>{const d=Ql(a);mu(n,d.target)&&(i=d,l.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Rs(e);return n.forEach(o=>{const a=en(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),M.waitFor(s)}removeMatchingKeys(e,n,r){const s=Rs(e);return M.forEach(n,i=>{const o=en(i.path);return M.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Rs(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Rs(e);let i=Ee();return s.ee({range:r,X:!0},(o,a,l)=>{const d=wr(o[1]),h=new Z(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=en(n.path),s=IDBKeyRange.bound([r],[bb(r)],!1,!0);let i=0;return Rs(e).ee({index:Uv,X:!0,range:s},([o,a],l,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return jo(e).get(n).next(r=>r?Ql(r):null)}}function jo(t){return Rt(t,ka)}function EI(t){return Rt(t,Yi)}function Rs(t){return Rt(t,Da)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const TI="LruGarbageCollector",HA=1048576;function SI([t,e],[n,r]){const s=ye(t,n);return s===0?ye(e,r):s}class gV{constructor(e){this.Ir=e,this.buffer=new Ve(SI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();SI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class qA{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){G(TI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){mi(n)?G(TI,"Ignoring IndexedDB error during garbage collection: ",n):await pi(n)}await this.Vr(3e5)})}}class yV{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return M.resolve(fn.ce);const r=new gV(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(II)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),II):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,l,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,l=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Mo()<=Se.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(l-a)+`ms
	Removed ${f} documents in `+(d-l)+`ms
Total Duration: ${d-h}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function KA(t,e){return new yV(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vV{constructor(e,n){this.db=e,this.garbageCollector=KA(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return dd(e,r)}removeReference(e,n,r){return dd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return dd(e,n)}br(e,n){return function(s,i){let o=!1;return WA(s).te(a=>GA(s,a,i).next(l=>(l&&(o=!0),M.resolve(!l)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const l=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,le.min()),Rs(e).delete(function(f){return[0,en(f.path)]}(o))))});s.push(l)}}).next(()=>M.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return dd(e,n)}Sr(e,n){const r=Rs(e);let s,i=fn.ce;return r.ee({index:Uv},([o,a],{path:l,sequenceNumber:d})=>{o===0?(i!==fn.ce&&n(new Z(wr(s)),i),i=d,s=l):i=fn.ce}).next(()=>{i!==fn.ce&&n(new Z(wr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function dd(t,e){return Rs(t).put(function(r,s){return{targetId:0,path:en(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QA{constructor(){this.changes=new is(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,et.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?M.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _V{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return Pi(e).put(r)}removeEntry(e,n,r){return Pi(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],qh(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=et.newInvalidDocument(n);return Pi(e).ee({index:Qd,range:IDBKeyRange.only(Vl(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:et.newInvalidDocument(n)};return Pi(e).ee({index:Qd,range:IDBKeyRange.only(Vl(n))},(s,i)=>{r={document:this.Cr(n,i),size:Qh(i)}}).next(()=>r)}getEntries(e,n){let r=kn();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=kn(),s=new He(Z.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,Qh(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return M.resolve();let s=new Ve(PI);n.forEach(l=>s=s.add(l));const i=IDBKeyRange.bound(Vl(s.first()),Vl(s.last())),o=s.getIterator();let a=o.getNext();return Pi(e).ee({index:Qd,range:i},(l,d,h)=>{const f=Z.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&PI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(Vl(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),qh(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Pi(e).J(IDBKeyRange.bound(a,l,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=kn();for(const f of d){const m=this.Cr(Z.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(yu(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=kn();const o=AI(n,r),a=AI(n,Nn.max());return Pi(e).ee({index:Vb,range:IDBKeyRange.bound(o,a,!0)},(l,d,h)=>{const f=this.Cr(Z.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new xV(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return bI(e).get(ey).next(n=>(oe(!!n,20021),n))}Dr(e,n){return bI(e).put(ey,n)}Cr(e,n){if(n){const r=iV(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(le.min())))return r}return et.newInvalidDocument(e)}}function YA(t){return new _V(t)}class xV extends QA{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new is(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Ve((i,o)=>ye(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const l=cI(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=Qh(l);r+=d-a.size,n.push(this.Nr.addEntry(e,i,l))}else if(r-=a.size,this.trackRemovals){const l=cI(this.Nr.serializer,o.convertToNoDocument(le.min()));n.push(this.Nr.addEntry(e,i,l))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),M.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function bI(t){return Rt(t,Wc)}function Pi(t){return Rt(t,zh)}function Vl(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function AI(t,e){const n=e.documentKey.path.toArray();return[t,qh(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function PI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=ye(n[i],r[i]),s)return s;return s=ye(n.length,r.length),s||(s=ye(n[n.length-2],r[r.length-2]),s||ye(n[n.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class wV{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XA{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&gc(r.mutation,s,pn.empty(),$e.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ee()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ee()){const s=Ir();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=ql();return i.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Ir();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ee()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=kn();const o=mc(),a=function(){return mc()}();return n.forEach((l,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof os)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),gc(h.mutation,d,h.mutation.getFieldMask(),$e.now())):o.set(d.key,pn.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new wV(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=mc();let s=new He((o,a)=>o-a),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const d=n.get(l);if(d===null)return;let h=r.get(l)||pn.empty();h=a.applyToLocalView(d,h),r.set(l,h);const f=(s.get(a.batchId)||Ee()).add(l);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),d=l.key,h=l.value,f=pA();h.forEach(m=>{if(!i.has(m)){const y=xA(n.get(m),r.get(m));y!==null&&f.set(m,y),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return M.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return Z.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):b4(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):M.resolve(Ir());let a=Ca,l=i;return o.next(d=>M.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?M.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{l=l.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,Ee())).next(h=>({batchId:a,changes:fA(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new Z(n)).next(r=>{let s=ql();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=ql();return this.indexManager.getCollectionParents(e,i).next(a=>M.forEach(a,l=>{const d=function(f,m){return new Kf(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((l,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,et.newInvalidDocument(h)))});let a=ql();return o.forEach((l,d)=>{const h=i.get(l);h!==void 0&&gc(h.mutation,d,pn.empty(),$e.now()),yu(n,d)&&(a=a.insert(l,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IV{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return M.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Ot(s.createTime)}}(n)),M.resolve()}getNamedQuery(e,n){return M.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:LA(s.bundledQuery),readTime:Ot(s.readTime)}}(n)),M.resolve()}}/**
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
 */class EV{constructor(){this.overlays=new He(Z.comparator),this.qr=new Map}getOverlay(e,n){return M.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Ir();return M.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),M.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),M.resolve()}getOverlaysForCollection(e,n,r){const s=Ir(),i=n.length+1,o=new Z(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,d=l.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return M.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new He((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Ir(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Ir(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return M.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new n_(n,r));let i=this.qr.get(n);i===void 0&&(i=Ee(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class TV{constructor(){this.sessionToken=mt.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,M.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a_{constructor(){this.Qr=new Ve(jt.$r),this.Ur=new Ve(jt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new jt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new jt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new Z(new Re([])),r=new jt(n,e),s=new jt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new Z(new Re([])),r=new jt(n,e),s=new jt(n,e+1);let i=Ee();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new jt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class jt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return Z.comparator(e.key,n.key)||ye(e.Yr,n.Yr)}static Kr(e,n){return ye(e.Yr,n.Yr)||Z.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SV{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Ve(jt.$r)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new e_(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new jt(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return M.resolve(o)}lookupMutationBatch(e,n){return M.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?Qi:this.tr-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new jt(n,0),s=new jt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Ve(ye);return n.forEach(s=>{const i=new jt(s,0),o=new jt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),M.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;Z.isDocumentKey(i)||(i=i.child(""));const o=new jt(new Z(i),0);let a=new Ve(ye);return this.Zr.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(l.Yr)),!0)},o),M.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){oe(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return M.forEach(n.mutations,s=>{const i=new jt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new jt(n,0),s=this.Zr.firstAfterOrEqual(r);return M.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bV{constructor(e){this.ri=e,this.docs=function(){return new He(Z.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return M.resolve(r?r.document.mutableCopy():et.newInvalidDocument(n))}getEntries(e,n){let r=kn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():et.newInvalidDocument(s))}),M.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=kn();const o=n.path,a=new Z(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:d,value:{document:h}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||Fv(Rb(h),r)<=0||(s.has(h.key)||yu(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return M.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ee(9500)}ii(e,n){return M.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new AV(this)}getSize(e){return M.resolve(this.size)}}class AV extends QA{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),M.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PV{constructor(e){this.persistence=e,this.si=new is(n=>lo(n),mu),this.lastRemoteSnapshotVersion=le.min(),this.highestTargetId=0,this.oi=0,this._i=new a_,this.targetCount=0,this.ai=ho.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),M.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new ho(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,M.resolve()}updateTargetData(e,n){return this.Pr(n),M.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return M.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),M.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),M.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return M.resolve(r)}containsKey(e,n){return M.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l_{constructor(e,n){this.ui={},this.overlays={},this.ci=new fn(0),this.li=!1,this.li=!0,this.hi=new TV,this.referenceDelegate=e(this),this.Pi=new PV(this),this.indexManager=new fV,this.remoteDocumentCache=function(s){return new bV(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new MA(n),this.Ii=new IV(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new EV,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new SV(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){G("MemoryPersistence","Starting transaction:",e);const s=new CV(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return M.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class CV extends Db{constructor(e){super(),this.currentSequenceNumber=e}}class ep{constructor(e){this.persistence=e,this.Ri=new a_,this.Vi=null}static mi(e){return new ep(e)}get fi(){if(this.Vi)return this.Vi;throw ee(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),M.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),M.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),M.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.fi,r=>{const s=Z.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,le.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return M.or([()=>M.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class Yh{constructor(e,n){this.persistence=e,this.pi=new is(r=>en(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=KA(this,n)}static mi(e,n){return new Yh(e,n)}Ei(){}di(e){return M.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return M.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?M.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,le.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),M.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),M.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=Xd(e.data.value)),n}br(e,n,r){return M.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return M.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RV{constructor(e){this.serializer=e}k(e,n,r,s){const i=new Uf("createOrUpgrade",n);r<1&&s>=1&&(function(l){l.createObjectStore(pu)}(e),function(l){l.createObjectStore(Gc,{keyPath:BN}),l.createObjectStore(rr,{keyPath:Lw,autoIncrement:!0}).createIndex(Bi,Fw,{unique:!0}),l.createObjectStore(Ra)}(e),CI(e),function(l){l.createObjectStore($i)}(e));let o=M.resolve();return r<3&&s>=3&&(r!==0&&(function(l){l.deleteObjectStore(Da),l.deleteObjectStore(ka),l.deleteObjectStore(Yi)}(e),CI(e)),o=o.next(()=>function(l){const d=l.store(Yi),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:le.min().toTimestamp(),targetCount:0};return d.put(Uh,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(l,d){return d.store(rr).J().next(f=>{l.deleteObjectStore(rr),l.createObjectStore(rr,{keyPath:Lw,autoIncrement:!0}).createIndex(Bi,Fw,{unique:!0});const m=d.store(rr),y=f.map(_=>m.put(_));return M.waitFor(y)})}(e,i))),o=o.next(()=>{(function(l){l.createObjectStore(ja,{keyPath:JN})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(l){l.createObjectStore(Wc)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(l){l.createObjectStore(Bf,{keyPath:ZN})})(e),function(l){l.createObjectStore(Gf,{keyPath:e4})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(l){const d=l.createObjectStore(Wf,{keyPath:a4});d.createIndex(ny,l4,{unique:!1}),d.createIndex(Fb,c4,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(l){const d=l.createObjectStore(zh,{keyPath:WN});d.createIndex(Qd,HN),d.createIndex(Vb,qN)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore($i))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(l){l.createObjectStore(Bv,{keyPath:t4,autoIncrement:!0}).createIndex(ty,n4,{unique:!1}),l.createObjectStore(dc,{keyPath:r4}).createIndex(Ob,s4,{unique:!1}),l.createObjectStore(hc,{keyPath:i4}).createIndex(Lb,o4,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(dc).clear()}).next(()=>{n.objectStore(hc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(l){l.createObjectStore(Gv,{keyPath:u4})})(e)})),r<18&&s>=18&&hb()&&(o=o.next(()=>{n.objectStore(dc).clear()}).next(()=>{n.objectStore(hc).clear()})),o}wi(e){let n=0;return e.store($i).ee((r,s)=>{n+=Qh(s)}).next(()=>{const r={byteSize:n};return e.store(Wc).put(ey,r)})}yi(e){const n=e.store(Gc),r=e.store(rr);return n.J().next(s=>M.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,Qi],[i.userId,i.lastAcknowledgedBatchId]);return r.J(Bi,o).next(a=>M.forEach(a,l=>{oe(l.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:l.batchId});const d=Vi(this.serializer,l);return BA(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(Da),r=e.store($i);return e.store(Yi).get(Uh).next(s=>{const i=[];return r.ee((o,a)=>{const l=new Re(o),d=function(f){return[0,en(f)]}(l);i.push(n.get(d).next(h=>h?M.resolve():(f=>n.put({targetId:0,path:en(f),sequenceNumber:s.highestListenSequenceNumber}))(l)))}).next(()=>M.waitFor(i))})}bi(e,n){e.createObjectStore(Hc,{keyPath:XN});const r=n.store(Hc),s=new o_,i=o=>{if(s.add(o)){const a=o.lastSegment(),l=o.popLast();return r.put({collectionId:a,parent:en(l)})}};return n.store($i).ee({X:!0},(o,a)=>{const l=new Re(o);return i(l.popLast())}).next(()=>n.store(Ra).ee({X:!0},([o,a,l],d)=>{const h=wr(a);return i(h.popLast())}))}Di(e){const n=e.store(ka);return n.ee((r,s)=>{const i=Ql(s),o=OA(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store($i),s=[];return r.ee((i,o)=>{const a=n.store(zh),l=function(f){return f.document?new Z(Re.fromString(f.document.name).popFirst(5)):f.noDocument?Z.fromSegments(f.noDocument.path):f.unknownDocument?Z.fromSegments(f.unknownDocument.path):ee(36783)}(o).path.toArray(),d={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>M.waitFor(s))}Fi(e,n){const r=n.store(rr),s=YA(this.serializer),i=new l_(ep.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(l=>{let d=a.get(l.userId)??Ee();Vi(this.serializer,l).keys().forEach(h=>d=d.add(h)),a.set(l.userId,d)}),M.forEach(a,(l,d)=>{const h=new Yt(d),f=Jf.wt(this.serializer,h),m=i.getIndexManager(h),y=Zf.wt(h,this.serializer,m,i.referenceDelegate);return new XA(s,y,f,m).recalculateAndSaveOverlaysForDocumentKeys(new ry(n,fn.ce),l).next()})})}}function CI(t){t.createObjectStore(Da,{keyPath:QN}).createIndex(Uv,YN,{unique:!0}),t.createObjectStore(ka,{keyPath:"targetId"}).createIndex(Mb,KN,{unique:!0}),t.createObjectStore(Yi)}const ws="IndexedDbPersistence",ym=18e5,vm=5e3,_m="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",kV="main";class c_{constructor(e,n,r,s,i,o,a,l,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!c_.v())throw new Y(z.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new vV(this,s),this.$i=n+kV,this.serializer=new MA(l),this.Ui=new ti(this.$i,this.Ni,new RV(this.serializer)),this.hi=new aV,this.Pi=new mV(this.referenceDelegate,this.serializer),this.remoteDocumentCache=YA(this.serializer),this.Ii=new oV,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&pt(ws,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Y(z.FAILED_PRECONDITION,_m);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new fn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>hd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(mi(e))return G(ws,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return G(ws,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return Ml(e).get(Po).next(n=>M.resolve(this.es(n)))}ts(e){return hd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,ym)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=Rt(n,ja);return r.J().next(s=>{const i=this.ss(s,ym),o=s.filter(a=>i.indexOf(a)===-1);return M.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?M.resolve(!0):Ml(e).get(Po).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,vm)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Y(z.FAILED_PRECONDITION,_m);return!1}}return!(!this.networkEnabled||!this.inForeground)||hd(e).J().next(r=>this.ss(r,vm).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&G(ws,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[pu,ja],e=>{const n=new ry(e,fn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>hd(e).J().next(n=>this.ss(n,ym).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Zf.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new pV(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Jf.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){G(ws,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(l){return l===18?f4:l===17?Gb:l===16?h4:l===15?Wv:l===14?Bb:l===13?Ub:l===12?d4:l===11?zb:void ee(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new ry(a,this.ci?this.ci.next():fn.ce),n==="readwrite-primary"?this.Hi(o).next(l=>!!l||this.Yi(o)).next(l=>{if(!l)throw pt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Y(z.FAILED_PRECONDITION,kb);return r(o)}).next(l=>this.Xi(o).next(()=>l)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return Ml(e).get(Po).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,vm)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Y(z.FAILED_PRECONDITION,_m)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Ml(e).put(Po,n)}static v(){return ti.v()}Zi(e){const n=Ml(e);return n.get(Po).next(r=>this.es(r)?(G(ws,"Releasing primary lease."),n.delete(Po)):M.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(pt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;db()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return G(ws,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return pt(ws,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){pt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Ml(t){return Rt(t,pu)}function hd(t){return Rt(t,ja)}function JA(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u_{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ee(),s=Ee();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new u_(e,n.fromCache,r,s)}}/**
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
 */class DV{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class ZA{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return db()?8:jb(Ct())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new DV;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Mo()<=Se.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",Oo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),M.resolve()):(Mo()<=Se.DEBUG&&G("QueryEngine","Query:",Oo(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Mo()<=Se.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",Oo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,jn(n))):M.resolve())}ys(e,n){if(Zw(n))return M.resolve(null);let r=jn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=cy(n,null,"F"),r=jn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ee(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.Ds(n,a);return this.Cs(n,d,o,l.readTime)?this.ys(e,cy(n,null,"F")):this.vs(e,d,n,l)}))})))}ws(e,n,r,s){return Zw(n)||s.isEqual(le.min())?M.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?M.resolve(null):(Mo()<=Se.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Oo(n)),this.vs(e,o,n,Cb(s,Ca)).next(a=>a))})}Ds(e,n){let r=new Ve(dA(e));return n.forEach((s,i)=>{yu(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Mo()<=Se.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",Oo(n)),this.ps.getDocumentsMatchingQuery(e,n,Nn.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d_="LocalStore",jV=3e8;class $V{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new He(ye),this.xs=new is(i=>lo(i),mu),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new XA(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function eP(t,e,n,r){return new $V(t,e,n,r)}async function tP(t,e){const n=ie(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let l=Ee();for(const d of s){o.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}return n.localDocuments.getDocuments(r,l).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function NV(t,e){const n=ie(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,l,d,h){const f=d.batch,m=f.keys();let y=M.resolve();return m.forEach(_=>{y=y.next(()=>h.getEntry(l,_)).next(S=>{const A=d.docVersions.get(_);oe(A!==null,48541),S.version.compareTo(A)<0&&(f.applyToRemoteDocument(S,d),S.isValidDocument()&&(S.setReadTime(d.commitVersion),h.addEntry(S)))})}),y.next(()=>a.mutationQueue.removeMutationBatch(l,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let l=Ee();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(l=l.add(a.batch.mutations[d].key));return l}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function nP(t){const e=ie(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function VV(t,e){const n=ie(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let y=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?y=y.withResumeToken(mt.EMPTY_BYTE_STRING,le.min()).withLastLimboFreeSnapshotVersion(le.min()):h.resumeToken.approximateByteSize()>0&&(y=y.withResumeToken(h.resumeToken,r)),s=s.insert(f,y),function(S,A,I){return S.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=jV?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,y,h)&&a.push(n.Pi.updateTargetData(i,y))});let l=kn(),d=Ee();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(MV(i,o,e.documentUpdates).next(h=>{l=h.ks,d=h.qs})),!r.isEqual(le.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return M.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(n.Ms=s,i))}function MV(t,e,n){let r=Ee(),s=Ee();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=kn();return n.forEach((a,l)=>{const d=i.get(a);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),l.isNoDocument()&&l.version.isEqual(le.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):G(d_,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",l.version)}),{ks:o,qs:s}})}function OV(t,e){const n=ie(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Qi),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Xh(t,e){const n=ie(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,M.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Or(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function za(t,e,n){const r=ie(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!mi(o))throw o;G(d_,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function yy(t,e,n){const r=ie(t);let s=le.min(),i=Ee();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,d,h){const f=ie(l),m=f.xs.get(h);return m!==void 0?M.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,jn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(l=>{i=l})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:le.min(),n?i:Ee())).next(a=>(iP(r,uA(e),a),{documents:a,Qs:i})))}function rP(t,e){const n=ie(t),r=ie(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function sP(t,e){const n=ie(t),r=n.Os.get(e)||le.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,Cb(r,Ca),Number.MAX_SAFE_INTEGER)).then(s=>(iP(n,e,s),s))}function iP(t,e,n){let r=t.Os.get(e)||le.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const oP="firestore_clients";function RI(t,e){return`${oP}_${t}_${e}`}const aP="firestore_mutations";function kI(t,e,n){let r=`${aP}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const lP="firestore_targets";function xm(t,e){return`${lP}_${t}_${e}`}/**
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
 */const _r="SharedClientState";class Jh{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Y(s.error.code,s.error.message))),o?new Jh(e,n,s.state,i):(pt(_r,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class yc{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Y(r.error.code,r.error.message))),i?new yc(e,r.state,s):(pt(_r,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Zh{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Xv();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=$b(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Zh(e,i):(pt(_r,`Failed to parse client data for instance '${e}': ${n}`),null)}}class h_{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new h_(n.clientId,n.onlineState):(pt(_r,`Failed to parse online state: ${e}`),null)}}class vy{constructor(){this.activeTargetIds=Xv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class wm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new He(ye),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=RI(this.persistenceKey,this.Js),this.no=function(l){return`firestore_sequence_number_${l}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new vy),this.ro=new RegExp(`^${oP}_${o}_([^_]*)$`),this.io=new RegExp(`^${aP}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${lP}_${o}_(\\d+)$`),this.oo=function(l){return`firestore_online_state_${l}`}(this.persistenceKey),this._o=function(l){return`firestore_bundle_loaded_v2_${l}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(RI(this.persistenceKey,r));if(s){const i=Zh.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(xm(this.persistenceKey,e));if(s){const i=yc.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(xm(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return G(_r,"READ",e,n),n}setItem(e,n){G(_r,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){G(_r,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(G(_r,"EVENT",n.key,n.newValue),n.key===this.eo)return void pt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=fn.ce;if(i!=null)try{const a=JSON.parse(i);oe(typeof a=="number",30636,{So:i}),o=a}catch(a){pt(_r,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==fn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new Jh(this.currentUser,e,n,r),i=kI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=kI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=xm(this.persistenceKey,e),i=new yc(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Zh.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return Jh.Ws(new Yt(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return yc.Ws(s,n)}uo(e){return h_.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);G(_r,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(l=>{s.has(l)||o.push(l)}),s.forEach(l=>{i.has(l)||a.push(l)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Xv();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class cP{constructor(){this.Mo=new vy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new vy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class LV{Oo(e){}shutdown(){}}/**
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
 */const DI="ConnectivityMonitor";class jI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){G(DI,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){G(DI,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let fd=null;function _y(){return fd===null?fd=function(){return 268435456+Math.round(2147483648*Math.random())}():fd++,"0x"+fd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Im="RestConnection",FV={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class zV{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===Bh?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=_y(),a=this.zo(e,n.toUriEncodedString());G(Im,`Sending RPC '${e}' ${o}:`,a,r);const l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,s,i);const{host:d}=new URL(a),h=Xa(d);return this.Jo(e,a,l,r,h).then(f=>(G(Im,`Received RPC '${e}' ${o}: `,f),f),f=>{throw zc(Im,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Za}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=FV[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UV{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qt="WebChannelConnection";class BV extends zV{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=_y();return new Promise((a,l)=>{const d=new xb;d.setWithCredentials(!0),d.listenOnce(wb.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Hd.NO_ERROR:const f=d.getResponseJson();G(Qt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case Hd.TIMEOUT:G(Qt,`RPC '${e}' ${o} timed out`),l(new Y(z.DEADLINE_EXCEEDED,"Request time out"));break;case Hd.HTTP_ERROR:const m=d.getStatus();if(G(Qt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let y=d.getResponseJson();Array.isArray(y)&&(y=y[0]);const _=y==null?void 0:y.error;if(_&&_.status&&_.message){const S=function(I){const w=I.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(w)>=0?w:z.UNKNOWN}(_.status);l(new Y(S,_.message))}else l(new Y(z.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new Y(z.UNAVAILABLE,"Connection failed."));break;default:ee(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{G(Qt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);G(Qt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=_y(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Tb(),a=Eb(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,n,r),l.encodeInitMessageHeaders=!0;const h=i.join("");G(Qt,`Creating RPC '${e}' stream ${s}: ${h}`,l);const f=o.createWebChannel(h,l);this.I_(f);let m=!1,y=!1;const _=new UV({Yo:A=>{y?G(Qt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(G(Qt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),G(Qt,`RPC '${e}' stream ${s} sending:`,A),f.send(A))},Zo:()=>f.close()}),S=(A,I,w)=>{A.listen(I,x=>{try{w(x)}catch(j){setTimeout(()=>{throw j},0)}})};return S(f,Hl.EventType.OPEN,()=>{y||(G(Qt,`RPC '${e}' stream ${s} transport opened.`),_.o_())}),S(f,Hl.EventType.CLOSE,()=>{y||(y=!0,G(Qt,`RPC '${e}' stream ${s} transport closed`),_.a_(),this.E_(f))}),S(f,Hl.EventType.ERROR,A=>{y||(y=!0,zc(Qt,`RPC '${e}' stream ${s} transport errored. Name:`,A.name,"Message:",A.message),_.a_(new Y(z.UNAVAILABLE,"The operation could not be completed")))}),S(f,Hl.EventType.MESSAGE,A=>{var I;if(!y){const w=A.data[0];oe(!!w,16349);const x=w,j=(x==null?void 0:x.error)||((I=x[0])==null?void 0:I.error);if(j){G(Qt,`RPC '${e}' stream ${s} received error:`,j);const D=j.status;let N=function(T){const C=gt[T];if(C!==void 0)return EA(C)}(D),E=j.message;N===void 0&&(N=z.INTERNAL,E="Unknown error status: "+D+" with message "+j.message),y=!0,_.a_(new Y(N,E)),f.close()}else G(Qt,`RPC '${e}' stream ${s} received:`,w),_.u_(w)}}),S(a,Ib.STAT_EVENT,A=>{A.stat===Xg.PROXY?G(Qt,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===Xg.NOPROXY&&G(Qt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{_.__()},0),_}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function uP(){return typeof window<"u"?window:null}function nh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tp(t){return new K4(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f_{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&G("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $I="PersistentStream";class dP{constructor(e,n,r,s,i,o,a,l){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new f_(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===z.RESOURCE_EXHAUSTED?(pt(n.toString()),pt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Y(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return G($I,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(G($I,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class GV extends dP{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=J4(this.serializer,e),r=function(i){if(!("targetChange"in i))return le.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?le.min():o.readTime?Ot(o.readTime):le.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=hy(this.serializer),n.addTarget=function(i,o){let a;const l=o.target;if(a=Wh(l)?{documents:kA(i,l)}:{query:DA(i,l).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=bA(i,o.resumeToken);const d=uy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(le.min())>0){a.readTime=Fa(i,o.snapshotVersion.toTimestamp());const d=uy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=eV(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=hy(this.serializer),n.removeTarget=e,this.q_(n)}}class WV extends dP{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return oe(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,oe(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){oe(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=Z4(e.writeResults,e.commitTime),r=Ot(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=hy(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>Zc(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HV{}class qV extends HV{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Y(z.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,dy(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(z.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,dy(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Y(z.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class KV{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(pt(n),this.aa=!1):G("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fo="RemoteStore";class QV{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{xo(this)&&(G(fo,"Restarting streams for network reachability change."),await async function(l){const d=ie(l);d.Ea.add(4),await xu(d),d.Ra.set("Unknown"),d.Ea.delete(4),await np(d)}(this))})}),this.Ra=new KV(r,s)}}async function np(t){if(xo(t))for(const e of t.da)await e(!0)}async function xu(t){for(const e of t.da)await e(!1)}function rp(t,e){const n=ie(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),g_(n)?m_(n):rl(n).O_()&&p_(n,e))}function Ua(t,e){const n=ie(t),r=rl(n);n.Ia.delete(e),r.O_()&&hP(n,e),n.Ia.size===0&&(r.O_()?r.L_():xo(n)&&n.Ra.set("Unknown"))}function p_(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(le.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}rl(t).Y_(e)}function hP(t,e){t.Va.Ue(e),rl(t).Z_(e)}function m_(t){t.Va=new G4({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),rl(t).start(),t.Ra.ua()}function g_(t){return xo(t)&&!rl(t).x_()&&t.Ia.size>0}function xo(t){return ie(t).Ea.size===0}function fP(t){t.Va=void 0}async function YV(t){t.Ra.set("Online")}async function XV(t){t.Ia.forEach((e,n)=>{p_(t,e)})}async function JV(t,e){fP(t),g_(t)?(t.Ra.ha(e),m_(t)):t.Ra.set("Unknown")}async function ZV(t,e,n){if(t.Ra.set("Online"),e instanceof SA&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){G(fo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ef(t,r)}else if(e instanceof eh?t.Va.Ze(e):e instanceof TA?t.Va.st(e):t.Va.tt(e),!n.isEqual(le.min()))try{const r=await nP(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(l.resumeToken,o))}}),a.targetMismatches.forEach((l,d)=>{const h=i.Ia.get(l);if(!h)return;i.Ia.set(l,h.withResumeToken(mt.EMPTY_BYTE_STRING,h.snapshotVersion)),hP(i,l);const f=new Or(h.target,l,d,h.sequenceNumber);p_(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){G(fo,"Failed to raise snapshot:",r),await ef(t,r)}}async function ef(t,e,n){if(!mi(e))throw e;t.Ea.add(1),await xu(t),t.Ra.set("Offline"),n||(n=()=>nP(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{G(fo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await np(t)})}function pP(t,e){return e().catch(n=>ef(t,n,e))}async function nl(t){const e=ie(t),n=li(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Qi;for(;eM(e);)try{const s=await OV(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,tM(e,s)}catch(s){await ef(e,s)}mP(e)&&gP(e)}function eM(t){return xo(t)&&t.Ta.length<10}function tM(t,e){t.Ta.push(e);const n=li(t);n.O_()&&n.X_&&n.ea(e.mutations)}function mP(t){return xo(t)&&!li(t).x_()&&t.Ta.length>0}function gP(t){li(t).start()}async function nM(t){li(t).ra()}async function rM(t){const e=li(t);for(const n of t.Ta)e.ea(n.mutations)}async function sM(t,e,n){const r=t.Ta.shift(),s=t_.from(r,e,n);await pP(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await nl(t)}async function iM(t,e){e&&li(t).X_&&await async function(r,s){if(function(o){return IA(o)&&o!==z.ABORTED}(s.code)){const i=r.Ta.shift();li(r).B_(),await pP(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await nl(r)}}(t,e),mP(t)&&gP(t)}async function NI(t,e){const n=ie(t);n.asyncQueue.verifyOperationInProgress(),G(fo,"RemoteStore received new credentials");const r=xo(n);n.Ea.add(3),await xu(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await np(n)}async function xy(t,e){const n=ie(t);e?(n.Ea.delete(2),await np(n)):e||(n.Ea.add(2),await xu(n),n.Ra.set("Unknown"))}function rl(t){return t.ma||(t.ma=function(n,r,s){const i=ie(n);return i.sa(),new GV(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:YV.bind(null,t),t_:XV.bind(null,t),r_:JV.bind(null,t),H_:ZV.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),g_(t)?m_(t):t.Ra.set("Unknown")):(await t.ma.stop(),fP(t))})),t.ma}function li(t){return t.fa||(t.fa=function(n,r,s){const i=ie(n);return i.sa(),new WV(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:nM.bind(null,t),r_:iM.bind(null,t),ta:rM.bind(null,t),na:sM.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await nl(t)):(await t.fa.stop(),t.Ta.length>0&&(G(fo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y_{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new cr,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new y_(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function sp(t,e){if(pt("AsyncQueue",`${e}: ${t}`),mi(t))return new Y(z.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class la{static emptySet(e){return new la(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||Z.comparator(n.key,r.key):(n,r)=>Z.comparator(n.key,r.key),this.keyedMap=ql(),this.sortedSet=new He(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof la)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new la;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VI{constructor(){this.ga=new He(Z.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ee(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ba{constructor(e,n,r,s,i,o,a,l,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new Ba(e,n,la.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Qf(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oM{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class aM{constructor(){this.queries=MI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=ie(n),i=s.queries;s.queries=MI(),i.forEach((o,a)=>{for(const l of a.Sa)l.onError(r)})})(this,new Y(z.ABORTED,"Firestore shutting down"))}}function MI(){return new is(t=>cA(t),Qf)}async function yP(t,e){const n=ie(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new oM,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=sp(o,`Initialization of query '${Oo(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&v_(n)}async function vP(t,e){const n=ie(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function lM(t,e){const n=ie(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&v_(n)}function cM(t,e,n){const r=ie(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function v_(t){t.Ca.forEach(e=>{e.next()})}var wy,OI;(OI=wy||(wy={})).Ma="default",OI.Cache="cache";class _P{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Ba(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=Ba.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==wy.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xP{constructor(e){this.key=e}}class wP{constructor(e){this.key=e}}class uM{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ee(),this.mutatedKeys=Ee(),this.eu=dA(e),this.tu=new la(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new VI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),y=yu(this.query,f)?f:null,_=!!m&&this.mutatedKeys.has(m.key),S=!!y&&(y.hasLocalMutations||this.mutatedKeys.has(y.key)&&y.hasCommittedMutations);let A=!1;m&&y?m.data.isEqual(y.data)?_!==S&&(r.track({type:3,doc:y}),A=!0):this.su(m,y)||(r.track({type:2,doc:y}),A=!0,(l&&this.eu(y,l)>0||d&&this.eu(y,d)<0)&&(a=!0)):!m&&y?(r.track({type:0,doc:y}),A=!0):m&&!y&&(r.track({type:1,doc:m}),A=!0,(l||d)&&(a=!0)),A&&(y?(o=o.add(y),i=S?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(y,_){const S=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ee(20277,{Rt:A})}};return S(y)-S(_)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],l=this.Xa.size===0&&this.current&&!s?1:0,d=l!==this.Za;return this.Za=l,o.length!==0||d?{snapshot:new Ba(this.query,e.tu,i,o,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new VI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ee(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new wP(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new xP(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ee();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return Ba.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const sl="SyncEngine";class dM{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class hM{constructor(e){this.key=e,this.hu=!1}}class fM{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new is(a=>cA(a),Qf),this.Iu=new Map,this.Eu=new Set,this.du=new He(Z.comparator),this.Au=new Map,this.Ru=new a_,this.Vu={},this.mu=new Map,this.fu=ho.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function pM(t,e,n=!0){const r=ip(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await IP(r,e,n,!0),s}async function mM(t,e){const n=ip(t);await IP(n,e,!0,!1)}async function IP(t,e,n,r){const s=await Xh(t.localStore,jn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await __(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&rp(t.remoteStore,s),a}async function __(t,e,n,r,s){t.pu=(f,m,y)=>async function(S,A,I,w){let x=A.view.ru(I);x.Cs&&(x=await yy(S.localStore,A.query,!1).then(({documents:E})=>A.view.ru(E,x)));const j=w&&w.targetChanges.get(A.targetId),D=w&&w.targetMismatches.get(A.targetId)!=null,N=A.view.applyChanges(x,S.isPrimaryClient,j,D);return Iy(S,A.targetId,N.au),N.snapshot}(t,f,m,y);const i=await yy(t.localStore,e,!0),o=new uM(e,i.Qs),a=o.ru(i.documents),l=_u.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,l);Iy(t,n,d.au);const h=new dM(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function gM(t,e,n){const r=ie(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!Qf(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await za(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&Ua(r.remoteStore,s.targetId),Ga(r,s.targetId)}).catch(pi)):(Ga(r,s.targetId),await za(r.localStore,s.targetId,!0))}async function yM(t,e){const n=ie(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Ua(n.remoteStore,r.targetId))}async function vM(t,e,n){const r=E_(t);try{const s=await function(o,a){const l=ie(o),d=$e.now(),h=a.reduce((y,_)=>y.add(_.key),Ee());let f,m;return l.persistence.runTransaction("Locally write mutations","readwrite",y=>{let _=kn(),S=Ee();return l.Ns.getEntries(y,h).next(A=>{_=A,_.forEach((I,w)=>{w.isValidDocument()||(S=S.add(I))})}).next(()=>l.localDocuments.getOverlayedDocuments(y,_)).next(A=>{f=A;const I=[];for(const w of a){const x=F4(w,f.get(w.key).overlayedDocument);x!=null&&I.push(new os(w.key,x,eA(x.value.mapValue),st.exists(!0)))}return l.mutationQueue.addMutationBatch(y,d,I,a)}).next(A=>{m=A;const I=A.applyToLocalDocumentSet(f,S);return l.documentOverlayCache.saveOverlays(y,A.batchId,I)})}).then(()=>({batchId:m.batchId,changes:fA(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,l){let d=o.Vu[o.currentUser.toKey()];d||(d=new He(ye)),d=d.insert(a,l),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await yi(r,s.changes),await nl(r.remoteStore)}catch(s){const i=sp(s,"Failed to persist write");n.reject(i)}}async function EP(t,e){const n=ie(t);try{const r=await VV(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(oe(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?oe(o.hu,14607):s.removedDocuments.size>0&&(oe(o.hu,42227),o.hu=!1))}),await yi(n,r,e)}catch(r){await pi(r)}}function LI(t,e,n){const r=ie(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const l=ie(o);l.onlineState=a;let d=!1;l.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&v_(l)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function _M(t,e,n){const r=ie(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new He(Z.comparator);o=o.insert(i,et.newNoDocument(i,le.min()));const a=Ee().add(i),l=new vu(le.min(),new Map,new He(ye),o,a);await EP(r,l),r.du=r.du.remove(i),r.Au.delete(e),I_(r)}else await za(r.localStore,e,!1).then(()=>Ga(r,e,n)).catch(pi)}async function xM(t,e){const n=ie(t),r=e.batch.batchId;try{const s=await NV(n.localStore,e);w_(n,r,null),x_(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await yi(n,s)}catch(s){await pi(s)}}async function wM(t,e,n){const r=ie(t);try{const s=await function(o,a){const l=ie(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return l.mutationQueue.lookupMutationBatch(d,a).next(f=>(oe(f!==null,37113),h=f.keys(),l.mutationQueue.removeMutationBatch(d,f))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>l.localDocuments.getDocuments(d,h))})}(r.localStore,e);w_(r,e,n),x_(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await yi(r,s)}catch(s){await pi(s)}}function x_(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function w_(t,e,n){const r=ie(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function Ga(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||TP(t,r)})}function TP(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(Ua(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),I_(t))}function Iy(t,e,n){for(const r of n)r instanceof xP?(t.Ru.addReference(r.key,e),IM(t,r)):r instanceof wP?(G(sl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||TP(t,r.key)):ee(19791,{wu:r})}function IM(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(G(sl,"New document in limbo: "+n),t.Eu.add(r),I_(t))}function I_(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new Z(Re.fromString(e)),r=t.fu.next();t.Au.set(r,new hM(n)),t.du=t.du.insert(n,r),rp(t.remoteStore,new Or(jn(gu(n.path)),r,"TargetPurposeLimboResolution",fn.ce))}}async function yi(t,e,n){const r=ie(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,l)=>{o.push(r.pu(l,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(l.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(l.targetId,f?"current":"not-current")}if(d){s.push(d);const f=u_.As(l.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(l,d){const h=ie(l);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>M.forEach(d,m=>M.forEach(m.Es,y=>h.persistence.referenceDelegate.addReference(f,m.targetId,y)).next(()=>M.forEach(m.ds,y=>h.persistence.referenceDelegate.removeReference(f,m.targetId,y)))))}catch(f){if(!mi(f))throw f;G(d_,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const y=h.Ms.get(m),_=y.snapshotVersion,S=y.withLastLimboFreeSnapshotVersion(_);h.Ms=h.Ms.insert(m,S)}}}(r.localStore,i))}async function EM(t,e){const n=ie(t);if(!n.currentUser.isEqual(e)){G(sl,"User change. New user:",e.toKey());const r=await tP(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(l=>{l.reject(new Y(z.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await yi(n,r.Ls)}}function TM(t,e){const n=ie(t),r=n.Au.get(e);if(r&&r.hu)return Ee().add(r.key);{let s=Ee();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function SM(t,e){const n=ie(t),r=await yy(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Iy(n,e.targetId,s.au),s}async function bM(t,e){const n=ie(t);return sP(n.localStore,e).then(r=>yi(n,r))}async function AM(t,e,n,r){const s=ie(t),i=await function(a,l){const d=ie(a),h=ie(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,l).next(m=>m?d.localDocuments.getDocuments(f,m):M.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await nl(s.remoteStore):n==="acknowledged"||n==="rejected"?(w_(s,e,r||null),x_(s,e),function(a,l){ie(ie(a).mutationQueue).ir(l)}(s.localStore,e)):ee(6720,"Unknown batchState",{Su:n}),await yi(s,i)):G(sl,"Cannot apply mutation batch with id: "+e)}async function PM(t,e){const n=ie(t);if(ip(n),E_(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await FI(n,r.toArray());n.gu=!0,await xy(n.remoteStore,!0);for(const i of s)rp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(Ga(n,o),za(n.localStore,o,!0))),Ua(n.remoteStore,o)}),await s,await FI(n,r),function(o){const a=ie(o);a.Au.forEach((l,d)=>{Ua(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new He(Z.comparator)}(n),n.gu=!1,await xy(n.remoteStore,!1)}}async function FI(t,e,n){const r=ie(t),s=[],i=[];for(const o of e){let a;const l=r.Iu.get(o);if(l&&l.length!==0){a=await Xh(r.localStore,jn(l[0]));for(const d of l){const h=r.Tu.get(d),f=await SM(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await rP(r.localStore,o);a=await Xh(r.localStore,d),await __(r,SP(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function SP(t){return lA(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function CM(t){return function(n){return ie(ie(n).persistence).Ts()}(ie(t).localStore)}async function RM(t,e,n,r){const s=ie(t);if(s.gu)return void G(sl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await sP(s.localStore,uA(i[0])),a=vu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",mt.EMPTY_BYTE_STRING);await yi(s,o,a);break}case"rejected":await za(s.localStore,e,!0),Ga(s,e,r);break;default:ee(64155,n)}}async function kM(t,e,n){const r=ip(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){G(sl,"Adding an already active target "+s);continue}const i=await rP(r.localStore,s),o=await Xh(r.localStore,i);await __(r,SP(i),o.targetId,!1,o.resumeToken),rp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await za(r.localStore,s,!1).then(()=>{Ua(r.remoteStore,s),Ga(r,s)}).catch(pi)}}function ip(t){const e=ie(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=EP.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=TM.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=_M.bind(null,e),e.Pu.H_=lM.bind(null,e.eventManager),e.Pu.yu=cM.bind(null,e.eventManager),e}function E_(t){const e=ie(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=xM.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=wM.bind(null,e),e}class eu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=tp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return eP(this.persistence,new ZA,e.initialUser,this.serializer)}Cu(e){return new l_(ep.mi,this.serializer)}Du(e){return new cP}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}eu.provider={build:()=>new eu};class DM extends eu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){oe(this.persistence.referenceDelegate instanceof Yh,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new qA(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new l_(r=>Yh.mi(r,n),this.serializer)}}class bP extends eu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await E_(this.xu.syncEngine),await nl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return eP(this.persistence,new ZA,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new qA(r,e.asyncQueue,n)}Mu(e,n){const r=new zN(n,this.persistence);return new FN(e.asyncQueue,r)}Cu(e){const n=JA(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new c_(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,uP(),nh(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new cP}}class jM extends bP{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof wm&&(this.sharedClientState.syncEngine={Co:AM.bind(null,n),vo:RM.bind(null,n),Fo:kM.bind(null,n),Ts:CM.bind(null,n),Do:bM.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await PM(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=uP();if(!wm.v(n))throw new Y(z.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=JA(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new wm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class tu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>LI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=EM.bind(null,this.syncEngine),await xy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new aM}()}createDatastore(e){const n=tp(e.databaseInfo.databaseId),r=function(i){return new BV(i)}(e.databaseInfo);return function(i,o,a,l){return new qV(i,o,a,l)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new QV(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>LI(this.syncEngine,n,0),function(){return jI.v()?new jI:new LV}())}createSyncEngine(e,n){return function(s,i,o,a,l,d,h){const f=new fM(s,i,o,a,l,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=ie(s);G(fo,"RemoteStore shutting down."),i.Ea.add(5),await xu(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}tu.provider={build:()=>new tu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class AP{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):pt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $M{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(z.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=ie(s),a={documents:i.map(f=>Jc(o.serializer,f))},l=await o.Ho("BatchGetDocuments",o.serializer.databaseId,Re.emptyPath(),a,i.length),d=new Map;l.forEach(f=>{const m=X4(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());oe(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new tl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=Z.fromPath(r);this.mutations.push(new Zv(s,this.precondition(s)))}),await async function(r,s){const i=ie(r),o={writes:s.map(a=>Zc(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,Re.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw ee(50498,{Gu:e.constructor.name});n=le.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Y(z.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(le.min())?st.exists(!1):st.updateTime(n):st.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(le.min()))throw new Y(z.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return st.updateTime(n)}return st.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class NM{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new f_(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new $M(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!fu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!IA(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ci="FirestoreClient";class VM{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Yt.UNAUTHENTICATED,this.clientId=Ov.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{G(ci,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(G(ci,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new cr;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=sp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Em(t,e){t.asyncQueue.verifyOperationInProgress(),G(ci,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await tP(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function zI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await PP(t);G(ci,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>NI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>NI(e.remoteStore,s)),t._onlineComponents=e}async function PP(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){G(ci,"Using user provided OfflineComponentProvider");try{await Em(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===z.FAILED_PRECONDITION||s.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;zc("Error using user provided cache. Falling back to memory cache: "+n),await Em(t,new eu)}}else G(ci,"Using default OfflineComponentProvider"),await Em(t,new DM(void 0));return t._offlineComponents}async function T_(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(G(ci,"Using user provided OnlineComponentProvider"),await zI(t,t._uninitializedComponentsProvider._online)):(G(ci,"Using default OnlineComponentProvider"),await zI(t,new tu))),t._onlineComponents}function MM(t){return PP(t).then(e=>e.localStore)}function OM(t){return T_(t).then(e=>e.syncEngine)}function LM(t){return T_(t).then(e=>e.datastore)}async function Ey(t){const e=await T_(t),n=e.eventManager;return n.onListen=pM.bind(null,e.syncEngine),n.onUnlisten=gM.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=mM.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=yM.bind(null,e.syncEngine),n}function FM(t,e){const n=new cr;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=ie(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Y(z.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const l=sp(a,`Failed to get document '${i} from cache`);o.reject(l)}}(await MM(t),e,n)),n.promise}function zM(t,e,n={}){const r=new cr;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,l,d){const h=new AP({next:m=>{h.Nu(),o.enqueueAndForget(()=>vP(i,f));const y=m.docs.has(a);!y&&m.fromCache?d.reject(new Y(z.UNAVAILABLE,"Failed to get document because the client is offline.")):y&&m.fromCache&&l&&l.source==="server"?d.reject(new Y(z.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new _P(gu(a.path),h,{includeMetadataChanges:!0,qa:!0});return yP(i,f)}(await Ey(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function CP(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UI=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UM="firestore.googleapis.com",BI=!0;class GI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=UM,this.ssl=BI}else this.host=e.host,this.ssl=e.ssl??BI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=UA;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<HA)throw new Y(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}MN("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=CP(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Y(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class S_{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new GI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new GI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new PN;switch(r.type){case"firstParty":return new kN(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Y(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=UI.get(n);r&&(G("ComponentProvider","Removing Datastore"),UI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class op{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new op(this.firestore,e,this._query)}}class it{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ni(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new it(this.firestore,e,this._key)}toJSON(){return{type:it._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(hu(n,it._jsonSchema))return new it(e,r||null,new Z(Re.fromString(n.referencePath)))}}it._jsonSchemaVersion="firestore/documentReference/1.0",it._jsonSchema={type:It("string",it._jsonSchemaVersion),referencePath:It("string")};class ni extends op{constructor(e,n,r){super(e,n,gu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new it(this.firestore,null,new Z(e))}withConverter(e){return new ni(this.firestore,e,this._path)}}function ta(t,e,...n){if(t=ut(t),Ab("collection","path",e),t instanceof S_){const r=Re.fromString(e,...n);return $w(r),new ni(t,null,r)}{if(!(t instanceof it||t instanceof ni))throw new Y(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Re.fromString(e,...n));return $w(r),new ni(t.firestore,null,r)}}function yt(t,e,...n){if(t=ut(t),arguments.length===1&&(e=Ov.newId()),Ab("doc","path",e),t instanceof S_){const r=Re.fromString(e,...n);return jw(r),new it(t,null,new Z(r))}{if(!(t instanceof it||t instanceof ni))throw new Y(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Re.fromString(e,...n));return jw(r),new it(t.firestore,t instanceof ni?t.converter:null,new Z(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WI="AsyncQueue";class HI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new f_(this,"async_queue_retry"),this._c=()=>{const r=nh();r&&G(WI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=nh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=nh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new cr;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!mi(e))throw e;G(WI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,pt("INTERNAL UNHANDLED ERROR: ",qI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=y_.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ee(47125,{Pc:qI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function qI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function KI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class Cr extends S_{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new HI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new HI(e),this._firestoreClient=void 0,await e}}}function BM(t,e,n){n||(n=Bh);const r=Vv(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(so(i,e))return s;throw new Y(z.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(z.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<HA)throw new Y(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Xa(e.host)&&cb(e.host),r.initialize({options:e,instanceIdentifier:n})}function il(t){if(t._terminated)throw new Y(z.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||GM(t),t._firestoreClient}function GM(t){var r,s,i;const e=t._freezeSettings(),n=function(a,l,d,h){return new m4(a,l,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,CP(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new VM(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const l=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(l),_online:l}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Cn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Cn(mt.fromBase64String(e))}catch(n){throw new Y(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Cn(mt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Cn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(hu(e,Cn._jsonSchema))return Cn.fromBase64String(e.bytes)}}Cn._jsonSchemaVersion="firestore/bytes/1.0",Cn._jsonSchema={type:It("string",Cn._jsonSchemaVersion),bytes:It("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ol{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Y(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new rt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b_{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Y(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Y(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Sr._jsonSchemaVersion}}static fromJSON(e){if(hu(e,Sr._jsonSchema))return new Sr(e.latitude,e.longitude)}}Sr._jsonSchemaVersion="firestore/geoPoint/1.0",Sr._jsonSchema={type:It("string",Sr._jsonSchemaVersion),latitude:It("number"),longitude:It("number")};/**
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
 */class br{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:br._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(hu(e,br._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new br(e.vectorValues);throw new Y(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}br._jsonSchemaVersion="firestore/vectorValue/1.0",br._jsonSchema={type:It("string",br._jsonSchemaVersion),vectorValues:It("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WM=/^__.*__$/;class HM{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new os(e,this.data,this.fieldMask,n,this.fieldTransforms):new el(e,this.data,n,this.fieldTransforms)}}class RP{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new os(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function kP(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ee(40011,{Ac:t})}}class A_{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new A_({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return tf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(kP(this.Ac)&&WM.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class qM{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||tp(e)}Cc(e,n,r,s=!1){return new A_({Ac:e,methodName:n,Dc:r,path:rt.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function ap(t){const e=t._freezeSettings(),n=tp(t._databaseId);return new qM(t._databaseId,!!e.ignoreUndefinedProperties,n)}function P_(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);k_("Data must be an object, but it was:",o,r);const a=DP(r,o);let l,d;if(i.merge)l=new pn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=Ty(e,f,n);if(!o.contains(m))throw new Y(z.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);$P(h,m)||h.push(m)}l=new pn(h),d=o.fieldTransforms.filter(f=>l.covers(f.field))}else l=null,d=o.fieldTransforms;return new HM(new Ut(a),l,d)}class wu extends b_{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof wu}}function C_(t,e,n,r){const s=t.Cc(1,e,n);k_("Data must be an object, but it was:",s,r);const i=[],o=Ut.empty();gi(r,(l,d)=>{const h=D_(e,l,n);d=ut(d);const f=s.yc(h);if(d instanceof wu)i.push(h);else{const m=lp(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new pn(i);return new RP(o,a,s.fieldTransforms)}function R_(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[Ty(e,r,n)],l=[s];if(i.length%2!=0)throw new Y(z.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(Ty(e,i[m])),l.push(i[m+1]);const d=[],h=Ut.empty();for(let m=a.length-1;m>=0;--m)if(!$P(d,a[m])){const y=a[m];let _=l[m];_=ut(_);const S=o.yc(y);if(_ instanceof wu)d.push(y);else{const A=lp(_,S);A!=null&&(d.push(y),h.set(y,A))}}const f=new pn(d);return new RP(h,f,o.fieldTransforms)}function lp(t,e){if(jP(t=ut(t)))return k_("Unsupported field value:",e,t),DP(t,e);if(t instanceof b_)return function(r,s){if(!kP(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let l=lp(a,s.wc(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=ut(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return j4(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=$e.fromDate(r);return{timestampValue:Fa(s.serializer,i)}}if(r instanceof $e){const i=new $e(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:Fa(s.serializer,i)}}if(r instanceof Sr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Cn)return{bytesValue:bA(s.serializer,r._byteString)};if(r instanceof it){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:s_(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof br)return function(o,a){return{mapValue:{fields:{[qv]:{stringValue:Kv},[$a]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Jv(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${Lv(r)}`)}(t,e)}function DP(t,e){const n={};return Wb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):gi(t,(r,s)=>{const i=lp(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function jP(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof $e||t instanceof Sr||t instanceof Cn||t instanceof it||t instanceof b_||t instanceof br)}function k_(t,e,n){if(!jP(n)||!Pb(n)){const r=Lv(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Ty(t,e,n){if((e=ut(e))instanceof ol)return e._internalPath;if(typeof e=="string")return D_(t,e);throw tf("Field path arguments must be of type string or ",t,!1,void 0,n)}const KM=new RegExp("[~\\*/\\[\\]]");function D_(t,e,n){if(e.search(KM)>=0)throw tf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new ol(...e.split("."))._internalPath}catch{throw tf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function tf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new Y(z.INVALID_ARGUMENT,a+t+l)}function $P(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new it(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new QM(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(NP("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class QM extends nf{data(){return super.data()}}function NP(t,e){return typeof e=="string"?D_(t,e):e instanceof ol?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YM(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class VP{convertValue(e,n="none"){switch(oi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Je(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ts(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ee(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return gi(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[$a].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>Je(o.doubleValue));return new br(n)}convertGeoPoint(e){return new Sr(Je(e.latitude),Je(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Hf(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(qc(e));default:return null}}convertTimestamp(e){const n=es(e);return new $e(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Re.fromString(e);oe(VA(r),9688,{name:e});const s=new ao(r.get(1),r.get(3)),i=new Z(r.popFirst(5));return s.isEqual(n)||pt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function j_(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class XM extends VP{constructor(e){super(),this.firestore=e}convertBytes(e){return new Cn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,n)}}class Gi{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Gr extends nf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new rh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(NP("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Gr._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Gr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Gr._jsonSchema={type:It("string",Gr._jsonSchemaVersion),bundleSource:It("string","DocumentSnapshot"),bundleName:It("string"),bundle:It("string")};class rh extends Gr{data(e={}){return super.data(e)}}class ca{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new Gi(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new rh(this._firestore,this._userDataWriter,r.key,r,new Gi(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Y(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const l=new rh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Gi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const l=new rh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Gi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:JM(a.type),doc:l,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=ca._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Ov.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function JM(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ee(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZM(t){t=vn(t,it);const e=vn(t.firestore,Cr);return zM(il(e),t._key).then(n=>OP(e,t,n))}ca._jsonSchemaVersion="firestore/querySnapshot/1.0",ca._jsonSchema={type:It("string",ca._jsonSchemaVersion),bundleSource:It("string","QuerySnapshot"),bundleName:It("string"),bundle:It("string")};class cp extends VP{constructor(e){super(),this.firestore=e}convertBytes(e){return new Cn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new it(this.firestore,null,n)}}function eO(t){t=vn(t,it);const e=vn(t.firestore,Cr),n=il(e),r=new cp(e);return FM(n,t._key).then(s=>new Gr(e,r,t._key,s,new Gi(s!==null&&s.hasLocalMutations,!0),t.converter))}function yr(t,e,n){t=vn(t,it);const r=vn(t.firestore,Cr),s=j_(t.converter,e,n);return up(r,[P_(ap(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,st.none())])}function MP(t,e,n,...r){t=vn(t,it);const s=vn(t.firestore,Cr),i=ap(s);let o;return o=typeof(e=ut(e))=="string"||e instanceof ol?R_(i,"updateDoc",t._key,e,n,r):C_(i,"updateDoc",t._key,e),up(s,[o.toMutation(t._key,st.exists(!0))])}function Yl(t){return up(vn(t.firestore,Cr),[new tl(t._key,st.none())])}function Os(t,...e){var l,d,h;t=ut(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||KI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(KI(e[r])){const f=e[r];e[r]=(l=f.next)==null?void 0:l.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof it)o=vn(t.firestore,Cr),a=gu(t._key.path),i={next:f=>{e[r]&&e[r](OP(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=vn(t,op);o=vn(f.firestore,Cr),a=f._query;const m=new cp(o);i={next:y=>{e[r]&&e[r](new ca(o,m,f,y))},error:e[r+1],complete:e[r+2]},YM(t._query)}return function(m,y,_,S){const A=new AP(S),I=new _P(y,A,_);return m.asyncQueue.enqueueAndForget(async()=>yP(await Ey(m),I)),()=>{A.Nu(),m.asyncQueue.enqueueAndForget(async()=>vP(await Ey(m),I))}}(il(o),a,s,i)}function up(t,e){return function(r,s){const i=new cr;return r.asyncQueue.enqueueAndForget(async()=>vM(await OM(r),s,i)),i.promise}(il(t),e)}function OP(t,e,n){const r=n.docs.get(e._key),s=new cp(t);return new Gr(t,s,e._key,r,new Gi(n.hasPendingWrites,n.fromCache),e.converter)}class tO{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=iO(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function nO(t){return new tO(t)}class rO{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=tu.provider,this._offlineComponentProvider={build:n=>new bP(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class sO{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=tu.provider,this._offlineComponentProvider={build:n=>new jM(n,e==null?void 0:e.cacheSizeBytes)}}}function iO(t){return new rO(t==null?void 0:t.forceOwnership)}function oO(){return new sO}/**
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
 */const aO={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lO{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=ap(e)}set(e,n,r){this._verifyNotCommitted();const s=Ls(e,this._firestore),i=j_(s.converter,n,r),o=P_(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,st.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Ls(e,this._firestore);let o;return o=typeof(n=ut(n))=="string"||n instanceof ol?R_(this._dataReader,"WriteBatch.update",i._key,n,r,s):C_(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,st.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Ls(e,this._firestore);return this._mutations=this._mutations.concat(new tl(n._key,st.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Y(z.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Ls(t,e){if((t=ut(t)).firestore!==e)throw new Y(z.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cO{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=ap(e)}get(e){const n=Ls(e,this._firestore),r=new XM(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return ee(24041);const i=s[0];if(i.isFoundDocument())return new nf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new nf(this._firestore,r,n._key,null,n.converter);throw ee(18433,{doc:i})})}set(e,n,r){const s=Ls(e,this._firestore),i=j_(s.converter,n,r),o=P_(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Ls(e,this._firestore);let o;return o=typeof(n=ut(n))=="string"||n instanceof ol?R_(this._dataReader,"Transaction.update",i._key,n,r,s):C_(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Ls(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uO extends cO{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Ls(e,this._firestore),r=new cp(this._firestore);return super.get(e).then(s=>new Gr(this._firestore,r,n._key,s._document,new Gi(!1,!1),n.converter))}}function dO(t,e,n){t=vn(t,Cr);const r={...aO,...n};return function(i){if(i.maxAttempts<1)throw new Y(z.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const l=new cr;return i.asyncQueue.enqueueAndForget(async()=>{const d=await LM(i);new NM(i.asyncQueue,d,a,o,l).ju()}),l.promise}(il(t),s=>e(new uO(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hO(){return new wu("deleteField")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fO(t){return il(t=vn(t,Cr)),new lO(t,e=>up(t,e))}(function(e,n=!0){(function(s){Za=s})(Ja),Aa(new io("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new Cr(new CN(r.getProvider("auth-internal")),new DN(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Y(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ao(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),Zs(Cw,Rw,e),Zs(Cw,Rw,"esm2020")})();var pO="firebase",mO="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Zs(pO,mO,"app");function LP(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const gO=LP,FP=new uu("auth","Firebase",LP());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rf=new $v("@firebase/auth");function yO(t,...e){rf.logLevel<=Se.WARN&&rf.warn(`Auth (${Ja}): ${t}`,...e)}function sh(t,...e){rf.logLevel<=Se.ERROR&&rf.error(`Auth (${Ja}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yn(t,...e){throw N_(t,...e)}function ur(t,...e){return N_(t,...e)}function $_(t,e,n){const r={...gO(),[e]:n};return new uu("auth","Firebase",r).create(e,{appName:t.name})}function Wr(t){return $_(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function vO(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Yn(t,"argument-error"),$_(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function N_(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return FP.create(t,...e)}function fe(t,e,...n){if(!t)throw N_(e,...n)}function Lr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw sh(e),new Error(e)}function ns(t,e){t||Lr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function _O(){return QI()==="http:"||QI()==="https:"}function QI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xO(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(_O()||a$()||"connection"in navigator)?navigator.onLine:!0}function wO(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Iu{constructor(e,n){this.shortDelay=e,this.longDelay=n,ns(n>e,"Short delay should be less than long delay!"),this.isMobile=i$()||l$()}get(){return xO()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function V_(t,e){ns(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zP{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Lr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Lr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Lr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const IO={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const EO=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],TO=new Iu(3e4,6e4);function as(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Rr(t,e,n,r,s={}){return UP(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=du({key:t.config.apiKey,...o}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:l,...i};return o$()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Xa(t.emulatorConfig.host)&&(d.credentials="include"),zP.fetch()(await BP(t,t.config.apiHost,n,a),d)})}async function UP(t,e,n){t._canInitEmulator=!1;const r={...IO,...e};try{const s=new bO(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw pd(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[l,d]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw pd(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw pd(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw pd(t,"user-disabled",o);const h=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw $_(t,h,d);Yn(t,h)}}catch(s){if(s instanceof ss)throw s;Yn(t,"network-request-failed",{message:String(s)})}}async function Eu(t,e,n,r,s={}){const i=await Rr(t,e,n,r,s);return"mfaPendingCredential"in i&&Yn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function BP(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?V_(t.config,s):`${t.config.apiScheme}://${s}`;return EO.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function SO(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class bO{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(ur(this.auth,"network-request-failed")),TO.get())})}}function pd(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=ur(t,e,r);return s.customData._tokenResponse=n,s}function YI(t){return t!==void 0&&t.enterprise!==void 0}class AO{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return SO(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function PO(t,e){return Rr(t,"GET","/v2/recaptchaConfig",as(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function CO(t,e){return Rr(t,"POST","/v1/accounts:delete",e)}async function sf(t,e){return Rr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function RO(t,e=!1){const n=ut(t),r=await n.getIdToken(e),s=M_(r);fe(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:vc(Tm(s.auth_time)),issuedAtTime:vc(Tm(s.iat)),expirationTime:vc(Tm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Tm(t){return Number(t)*1e3}function M_(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return sh("JWT malformed, contained fewer than 3 sections"),null;try{const s=ib(n);return s?JSON.parse(s):(sh("Failed to decode base64 JWT payload"),null)}catch(s){return sh("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function XI(t){const e=M_(t);return fe(e,"internal-error"),fe(typeof e.exp<"u","internal-error"),fe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Wa(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ss&&kO(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function kO({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class DO{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class by{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=vc(this.lastLoginAt),this.creationTime=vc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function of(t){var f;const e=t.auth,n=await t.getIdToken(),r=await Wa(t,sf(e,{idToken:n}));fe(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?GP(s.providerUserInfo):[],o=$O(t.providerData,i),a=t.isAnonymous,l=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?l:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new by(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function jO(t){const e=ut(t);await of(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function $O(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function GP(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NO(t,e){const n=await UP(t,{},async()=>{const r=du({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await BP(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:r};return t.emulatorConfig&&Xa(t.emulatorConfig.host)&&(l.credentials="include"),zP.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function VO(t,e){return Rr(t,"POST","/v2/accounts:revokeToken",as(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ua{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){fe(e.idToken,"internal-error"),fe(typeof e.idToken<"u","internal-error"),fe(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):XI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){fe(e.length!==0,"internal-error");const n=XI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(fe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await NO(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new ua;return r&&(fe(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(fe(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(fe(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ua,this.toJSON())}_performRefresh(){return Lr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Is(t,e){fe(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class ir{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new DO(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new by(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Wa(this,this.stsTokenManager.getToken(this.auth,e));return fe(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return RO(this,e)}reload(){return jO(this)}_assign(e){this!==e&&(fe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new ir({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){fe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await of(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Pn(this.auth.app))return Promise.reject(Wr(this.auth));const e=await this.getIdToken();return await Wa(this,CO(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:y,providerData:_,stsTokenManager:S}=n;fe(f&&S,e,"internal-error");const A=ua.fromJSON(this.name,S);fe(typeof f=="string",e,"internal-error"),Is(r,e.name),Is(s,e.name),fe(typeof m=="boolean",e,"internal-error"),fe(typeof y=="boolean",e,"internal-error"),Is(i,e.name),Is(o,e.name),Is(a,e.name),Is(l,e.name),Is(d,e.name),Is(h,e.name);const I=new ir({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:y,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:A,createdAt:d,lastLoginAt:h});return _&&Array.isArray(_)&&(I.providerData=_.map(w=>({...w}))),l&&(I._redirectEventId=l),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new ua;s.updateFromServerResponse(n);const i=new ir({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await of(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];fe(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?GP(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new ua;a.updateFromIdToken(r);const l=new ir({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new by(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,d),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JI=new Map;function Fr(t){ns(t instanceof Function,"Expected a class definition");let e=JI.get(t);return e?(ns(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,JI.set(t,e),e)}/**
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
 */class WP{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}WP.type="NONE";const ZI=WP;/**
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
 */function ih(t,e,n){return`firebase:${t}:${e}:${n}`}class da{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=ih(this.userKey,s.apiKey,i),this.fullPersistenceKey=ih("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await sf(this.auth,{idToken:e}).catch(()=>{});return n?ir._fromGetAccountInfoResponse(this.auth,n,e):null}return ir._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new da(Fr(ZI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Fr(ZI);const o=ih(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await sf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await ir._fromGetAccountInfoResponse(e,m,h)}else f=ir._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new da(i,e,r):(i=l[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new da(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function e1(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(QP(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(HP(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(XP(e))return"Blackberry";if(JP(e))return"Webos";if(qP(e))return"Safari";if((e.includes("chrome/")||KP(e))&&!e.includes("edge/"))return"Chrome";if(YP(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function HP(t=Ct()){return/firefox\//i.test(t)}function qP(t=Ct()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function KP(t=Ct()){return/crios\//i.test(t)}function QP(t=Ct()){return/iemobile/i.test(t)}function YP(t=Ct()){return/android/i.test(t)}function XP(t=Ct()){return/blackberry/i.test(t)}function JP(t=Ct()){return/webos/i.test(t)}function O_(t=Ct()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function MO(t=Ct()){var e;return O_(t)&&!!((e=window.navigator)!=null&&e.standalone)}function OO(){return c$()&&document.documentMode===10}function ZP(t=Ct()){return O_(t)||YP(t)||JP(t)||XP(t)||/windows phone/i.test(t)||QP(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function eC(t,e=[]){let n;switch(t){case"Browser":n=e1(Ct());break;case"Worker":n=`${e1(Ct())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Ja}/${r}`}/**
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
 */class LO{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const l=e(i);o(l)}catch(l){a(l)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function FO(t,e={}){return Rr(t,"GET","/v2/passwordPolicy",as(t,e))}/**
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
 */const zO=6;class UO{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??zO,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BO{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new t1(this),this.idTokenSubscription=new t1(this),this.beforeStateQueue=new LO(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=FP,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Fr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await da.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await sf(this,{idToken:e}),r=await ir._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Pn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(r=l.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return fe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await of(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=wO()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Pn(this.app))return Promise.reject(Wr(this));const n=e?ut(e):null;return n&&fe(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&fe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Pn(this.app)?Promise.reject(Wr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Pn(this.app)?Promise.reject(Wr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Fr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await FO(this),n=new UO(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new uu("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await VO(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Fr(e)||this._popupRedirectResolver;fe(n,this,"argument-error"),this.redirectPersistenceManager=await da.create(this,[Fr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(fe(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return fe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=eC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Pn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&yO(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function ls(t){return ut(t)}class t1{constructor(e){this.auth=e,this.observer=null,this.addObserver=m$(n=>this.observer=n)}get next(){return fe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let dp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function GO(t){dp=t}function tC(t){return dp.loadJS(t)}function WO(){return dp.recaptchaEnterpriseScript}function HO(){return dp.gapiScript}function qO(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class KO{constructor(){this.enterprise=new QO}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class QO{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const YO="recaptcha-enterprise",nC="NO_RECAPTCHA";class XO{constructor(e){this.type=YO,this.auth=ls(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{PO(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new AO(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(l=>{a(l)})})}function s(i,o,a){const l=window.grecaptcha;YI(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(nC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new KO().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&YI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=WO();l.length!==0&&(l+=a),tC(l).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function n1(t,e,n,r=!1,s=!1){const i=new XO(t);let o;if(s)o=nC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const l=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const l=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function af(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await n1(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await n1(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function JO(t,e){const n=Vv(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(so(i,e??{}))return s;Yn(s,"already-initialized")}return n.initialize({options:e})}function ZO(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Fr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function eL(t,e,n){const r=ls(t);fe(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=rC(e),{host:o,port:a}=tL(e),l=a===null?"":`:${a}`,d={url:`${i}//${o}${l}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){fe(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),fe(so(d,r.config.emulator)&&so(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,Xa(o)?(cb(`${i}//${o}${l}`),s$("Auth",!0)):nL()}function rC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function tL(t){const e=rC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:r1(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:r1(o)}}}function r1(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function nL(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L_{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Lr("not implemented")}_getIdTokenResponse(e){return Lr("not implemented")}_linkToIdToken(e,n){return Lr("not implemented")}_getReauthenticationResolver(e){return Lr("not implemented")}}async function rL(t,e){return Rr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sL(t,e){return Eu(t,"POST","/v1/accounts:signInWithPassword",as(t,e))}async function iL(t,e){return Rr(t,"POST","/v1/accounts:sendOobCode",as(t,e))}async function oL(t,e){return iL(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function aL(t,e){return Eu(t,"POST","/v1/accounts:signInWithEmailLink",as(t,e))}async function lL(t,e){return Eu(t,"POST","/v1/accounts:signInWithEmailLink",as(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu extends L_{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new nu(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new nu(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return af(e,n,"signInWithPassword",sL);case"emailLink":return aL(e,{email:this._email,oobCode:this._password});default:Yn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return af(e,r,"signUpPassword",rL);case"emailLink":return lL(e,{idToken:n,email:this._email,oobCode:this._password});default:Yn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ha(t,e){return Eu(t,"POST","/v1/accounts:signInWithIdp",as(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cL="http://localhost";class po extends L_{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new po(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Yn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new po(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ha(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,ha(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ha(e,n)}buildRequest(){const e={requestUri:cL,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=du(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function uL(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function dL(t){const e=Gl(Wl(t)).link,n=e?Gl(Wl(e)).deep_link_id:null,r=Gl(Wl(t)).deep_link_id;return(r?Gl(Wl(r)).link:null)||r||n||e||t}class F_{constructor(e){const n=Gl(Wl(e)),r=n.apiKey??null,s=n.oobCode??null,i=uL(n.mode??null);fe(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=dL(e);try{return new F_(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class al{constructor(){this.providerId=al.PROVIDER_ID}static credential(e,n){return nu._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=F_.parseLink(n);return fe(r,"argument-error"),nu._fromEmailAndCode(e,r.code,r.tenantId)}}al.PROVIDER_ID="password";al.EMAIL_PASSWORD_SIGN_IN_METHOD="password";al.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Tu extends z_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ks extends Tu{constructor(){super("facebook.com")}static credential(e){return po._fromParams({providerId:ks.PROVIDER_ID,signInMethod:ks.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return ks.credentialFromTaggedObject(e)}static credentialFromError(e){return ks.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return ks.credential(e.oauthAccessToken)}catch{return null}}}ks.FACEBOOK_SIGN_IN_METHOD="facebook.com";ks.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nr extends Tu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return po._fromParams({providerId:Nr.PROVIDER_ID,signInMethod:Nr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Nr.credentialFromTaggedObject(e)}static credentialFromError(e){return Nr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Nr.credential(n,r)}catch{return null}}}Nr.GOOGLE_SIGN_IN_METHOD="google.com";Nr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ds extends Tu{constructor(){super("github.com")}static credential(e){return po._fromParams({providerId:Ds.PROVIDER_ID,signInMethod:Ds.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ds.credentialFromTaggedObject(e)}static credentialFromError(e){return Ds.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ds.credential(e.oauthAccessToken)}catch{return null}}}Ds.GITHUB_SIGN_IN_METHOD="github.com";Ds.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class js extends Tu{constructor(){super("twitter.com")}static credential(e,n){return po._fromParams({providerId:js.PROVIDER_ID,signInMethod:js.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return js.credentialFromTaggedObject(e)}static credentialFromError(e){return js.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return js.credential(n,r)}catch{return null}}}js.TWITTER_SIGN_IN_METHOD="twitter.com";js.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function hL(t,e){return Eu(t,"POST","/v1/accounts:signUp",as(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await ir._fromIdTokenResponse(e,r,s),o=s1(r);return new mo({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=s1(r);return new mo({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function s1(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lf extends ss{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,lf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new lf(e,n,r,s)}}function sC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?lf._fromErrorAndOperation(t,i,e,r):i})}async function fL(t,e,n=!1){const r=await Wa(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return mo._forOperation(t,"link",r)}/**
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
 */async function pL(t,e,n=!1){const{auth:r}=t;if(Pn(r.app))return Promise.reject(Wr(r));const s="reauthenticate";try{const i=await Wa(t,sC(r,s,e,t),n);fe(i.idToken,r,"internal-error");const o=M_(i.idToken);fe(o,r,"internal-error");const{sub:a}=o;return fe(t.uid===a,r,"user-mismatch"),mo._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Yn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iC(t,e,n=!1){if(Pn(t.app))return Promise.reject(Wr(t));const r="signIn",s=await sC(t,r,e),i=await mo._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function mL(t,e){return iC(ls(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oC(t){const e=ls(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function gL(t,e,n){const r=ls(t);await af(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",oL)}async function yL(t,e,n){if(Pn(t.app))return Promise.reject(Wr(t));const r=ls(t),o=await af(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",hL).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&oC(t),l}),a=await mo._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function vL(t,e,n){return Pn(t.app)?Promise.reject(Wr(t)):mL(ut(t),al.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&oC(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _L(t,e){return Rr(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xL(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=ut(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await Wa(r,_L(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:l})=>l==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function wL(t,e,n,r){return ut(t).onIdTokenChanged(e,n,r)}function IL(t,e,n){return ut(t).beforeAuthStateChanged(e,n)}function EL(t,e,n,r){return ut(t).onAuthStateChanged(e,n,r)}function TL(t){return ut(t).signOut()}const cf="__sak";/**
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
 */class aC{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(cf,"1"),this.storage.removeItem(cf),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SL=1e3,bL=10;class lC extends aC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ZP(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);OO()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,bL):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},SL)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}lC.type="LOCAL";const AL=lC;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cC extends aC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}cC.type="SESSION";const uC=cC;/**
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
 */function PL(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class hp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new hp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),l=await PL(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}hp.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U_(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class CL{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,l)=>{const d=U_("",20);s.port1.start();const h=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ar(){return window}function RL(t){Ar().location.href=t}/**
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
 */function dC(){return typeof Ar().WorkerGlobalScope<"u"&&typeof Ar().importScripts=="function"}async function kL(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function DL(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function jL(){return dC()?self:null}/**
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
 */const hC="firebaseLocalStorageDb",$L=1,uf="firebaseLocalStorage",fC="fbase_key";class Su{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function fp(t,e){return t.transaction([uf],e?"readwrite":"readonly").objectStore(uf)}function NL(){const t=indexedDB.deleteDatabase(hC);return new Su(t).toPromise()}function Ay(){const t=indexedDB.open(hC,$L);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(uf,{keyPath:fC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(uf)?e(r):(r.close(),await NL(),e(await Ay()))})})}async function i1(t,e,n){const r=fp(t,!0).put({[fC]:e,value:n});return new Su(r).toPromise()}async function VL(t,e){const n=fp(t,!1).get(e),r=await new Su(n).toPromise();return r===void 0?null:r.value}function o1(t,e){const n=fp(t,!0).delete(e);return new Su(n).toPromise()}const ML=800,OL=3;class pC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ay(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>OL)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return dC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=hp._getInstance(jL()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await kL(),!this.activeServiceWorker)return;this.sender=new CL(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||DL()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ay();return await i1(e,cf,"1"),await o1(e,cf),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>i1(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>VL(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>o1(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=fp(s,!1).getAll();return new Su(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),ML)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}pC.type="LOCAL";const LL=pC;new Iu(3e4,6e4);/**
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
 */function mC(t,e){return e?Fr(e):(fe(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class B_ extends L_{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ha(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ha(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ha(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function FL(t){return iC(t.auth,new B_(t),t.bypassAuthState)}function zL(t){const{auth:e,user:n}=t;return fe(n,e,"internal-error"),pL(n,new B_(t),t.bypassAuthState)}async function UL(t){const{auth:e,user:n}=t;return fe(n,e,"internal-error"),fL(n,new B_(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gC{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return FL;case"linkViaPopup":case"linkViaRedirect":return UL;case"reauthViaPopup":case"reauthViaRedirect":return zL;default:Yn(this.auth,"internal-error")}}resolve(e){ns(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ns(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const BL=new Iu(2e3,1e4);async function GL(t,e,n){if(Pn(t.app))return Promise.reject(ur(t,"operation-not-supported-in-this-environment"));const r=ls(t);vO(t,e,z_);const s=mC(r,n);return new Wi(r,"signInViaPopup",e,s).executeNotNull()}class Wi extends gC{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Wi.currentPopupAction&&Wi.currentPopupAction.cancel(),Wi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return fe(e,this.auth,"internal-error"),e}async onExecution(){ns(this.filter.length===1,"Popup operations only handle one event");const e=U_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(ur(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(ur(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Wi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(ur(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,BL.get())};e()}}Wi.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WL="pendingRedirect",oh=new Map;class HL extends gC{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=oh.get(this.auth._key());if(!e){try{const r=await qL(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}oh.set(this.auth._key(),e)}return this.bypassAuthState||oh.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function qL(t,e){const n=YL(e),r=QL(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function KL(t,e){oh.set(t._key(),e)}function QL(t){return Fr(t._redirectPersistence)}function YL(t){return ih(WL,t.config.apiKey,t.name)}async function XL(t,e,n=!1){if(Pn(t.app))return Promise.reject(Wr(t));const r=ls(t),s=mC(r,e),o=await new HL(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JL=10*60*1e3;class ZL{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!e6(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!yC(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(ur(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=JL&&this.cachedEventUids.clear(),this.cachedEventUids.has(a1(e))}saveEventToCache(e){this.cachedEventUids.add(a1(e)),this.lastProcessedEventTime=Date.now()}}function a1(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function yC({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function e6(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return yC(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function t6(t,e={}){return Rr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const n6=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,r6=/^https?/;async function s6(t){if(t.config.emulator)return;const{authorizedDomains:e}=await t6(t);for(const n of e)try{if(i6(n))return}catch{}Yn(t,"unauthorized-domain")}function i6(t){const e=Sy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!r6.test(n))return!1;if(n6.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const o6=new Iu(3e4,6e4);function l1(){const t=Ar().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function a6(t){return new Promise((e,n)=>{var s,i,o;function r(){l1(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{l1(),n(ur(t,"network-request-failed"))},timeout:o6.get()})}if((i=(s=Ar().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Ar().gapi)!=null&&o.load)r();else{const a=qO("iframefcb");return Ar()[a]=()=>{gapi.load?r():n(ur(t,"network-request-failed"))},tC(`${HO()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw ah=null,e})}let ah=null;function l6(t){return ah=ah||a6(t),ah}/**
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
 */const c6=new Iu(5e3,15e3),u6="__/auth/iframe",d6="emulator/auth/iframe",h6={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},f6=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function p6(t){const e=t.config;fe(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?V_(e,d6):`https://${t.config.authDomain}/${u6}`,r={apiKey:e.apiKey,appName:t.name,v:Ja},s=f6.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${du(r).slice(1)}`}async function m6(t){const e=await l6(t),n=Ar().gapi;return fe(n,t,"internal-error"),e.open({where:document.body,url:p6(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:h6,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=ur(t,"network-request-failed"),a=Ar().setTimeout(()=>{i(o)},c6.get());function l(){Ar().clearTimeout(a),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const g6={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},y6=500,v6=600,_6="_blank",x6="http://localhost";class c1{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function w6(t,e,n,r=y6,s=v6){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const l={...g6,width:r.toString(),height:s.toString(),top:i,left:o},d=Ct().toLowerCase();n&&(a=KP(d)?_6:n),HP(d)&&(e=e||x6,l.scrollbars="yes");const h=Object.entries(l).reduce((m,[y,_])=>`${m}${y}=${_},`,"");if(MO(d)&&a!=="_self")return I6(e||"",a),new c1(null);const f=window.open(e||"",a,h);fe(f,t,"popup-blocked");try{f.focus()}catch{}return new c1(f)}function I6(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const E6="__/auth/handler",T6="emulator/auth/handler",S6=encodeURIComponent("fac");async function u1(t,e,n,r,s,i){fe(t.config.authDomain,t,"auth-domain-config-required"),fe(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Ja,eventId:s};if(e instanceof z_){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",p$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Tu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const l=await t._getAppCheckToken(),d=l?`#${S6}=${encodeURIComponent(l)}`:"";return`${b6(t)}?${du(a).slice(1)}${d}`}function b6({config:t}){return t.emulator?V_(t,T6):`https://${t.authDomain}/${E6}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sm="webStorageSupport";class A6{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=uC,this._completeRedirectFn=XL,this._overrideRedirectResult=KL}async _openPopup(e,n,r,s){var o;ns((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await u1(e,n,r,Sy(),s);return w6(e,i,U_())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await u1(e,n,r,Sy(),s);return RL(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(ns(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await m6(e),r=new ZL(e);return n.register("authEvent",s=>(fe(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Sm,{type:Sm},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Sm];i!==void 0&&n(!!i),Yn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=s6(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return ZP()||qP()||O_()}}const P6=A6;var d1="@firebase/auth",h1="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class C6{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){fe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function R6(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function k6(t){Aa(new io("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;fe(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:eC(t)},d=new BO(r,s,i,l);return ZO(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Aa(new io("auth-internal",e=>{const n=ls(e.getProvider("auth").getImmediate());return(r=>new C6(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Zs(d1,h1,R6(t)),Zs(d1,h1,"esm2020")}/**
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
 */const D6=5*60,j6=lb("authIdTokenMaxAge")||D6;let f1=null;const $6=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>j6)return;const s=n==null?void 0:n.token;f1!==s&&(f1=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function N6(t=gN()){const e=Vv(t,"auth");if(e.isInitialized())return e.getImmediate();const n=JO(t,{popupRedirectResolver:P6,persistence:[LL,AL,uC]}),r=lb("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=$6(i.toString());IL(n,o,()=>o(n.currentUser)),wL(n,a=>o(a))}}const s=e$("auth");return s&&eL(n,`http://${s}`),n}function V6(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}GO({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=ur("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",V6().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});k6("Browser");const M6={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},vC=gb(M6),Me=BM(vC,{ignoreUndefinedProperties:!0,localCache:nO({tabManager:oO()})}),$o=N6(vC),wo=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),bu=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),G_=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},W_=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=G_(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},_C=(t,e)=>t>e?"W":t<e?"L":"D",H_=t=>t==="W"?3:t==="D"?1:0,ll=t=>{const e=[];return wo(t).forEach(n=>{bu(n.matches).forEach(r=>{const{team1:s,team2:i}=W_(n,r),o=(a,l)=>{const d=l?r.score1:r.score2,h=l?r.score2:r.score1,f=l?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:l?r.team1Id:r.team2Id,opponentTeamId:l?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:_C(d,h),teammates:f.filter(m=>m!==a),opponents:l?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},O6=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const l=i,d=_C(o,a);l.matchesPlayed++,l.goalsFor+=o,l.goalsAgainst+=a,l.goalDifference=l.goalsFor-l.goalsAgainst,l.points+=H_(d),d==="W"?l.wins++:d==="L"?l.losses++:l.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},md=t=>Math.round(t*100)/100,L6=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),xC=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,L6(s)));const r=new Map;return ll(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=H_(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const l=n.get(o.assistPlayerId);l&&l.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?md(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?md(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?md(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?md(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},q_=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return ll([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=H_(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},F6=t=>{const[e]=q_(t);return e&&e.mvpScore>0?e.playerId:void 0},wC=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},p1={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},m1=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,IC=(t,e)=>bu(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),z6=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=IC(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=m1(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[l,d]=n.filter(([h,f])=>!o.has(m1(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:l,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},U6=(t,e,n,r=s=>s)=>n==="round-robin"?z6(t,e):B6(t,e,r),g1=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},B6=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=IC(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=g1(r,s.team1Id),h=g1(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},l=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:l,reason:o}},K_=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),G6=(t,e)=>Math.floor(K_(t,e)/6e4)+1,bm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},W6=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),H6=(t,e)=>t.runningSince===null?t:{...t,elapsedMs:K_(t,e),runningSince:null},q6=(t,e)=>t.runningSince!==null?t:{...t,runningSince:e},df=(t,e)=>t.filter(n=>n.teamId===e).length,K6=(t,e)=>{const n=[...t.goals,e];return{...t,goals:n,score1:df(n,t.team1Id),score2:df(n,t.team2Id)}},Q6=t=>{const e=t.goals.slice(0,-1);return{...t,goals:e,score1:df(e,t.team1Id),score2:df(e,t.team2Id)}},Y6=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),As=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,Bn=1e3,y1=10,X6=40,J6=24,Z6=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),e3=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},v1=t=>t.reduce((e,n)=>e+n,0)/t.length,EC=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:Bn,matches:0,provisional:!0,lastChange:0,peak:Bn}),e[a]),s=()=>{const a=Object.values(e);return a.length?v1(a.map(l=>l.rating)):Bn};let i=0;const o={};return wo(t).forEach(a=>{const l=new Map,d=i;bu(a.matches).forEach(h=>{const{team1:f,team2:m}=W_(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(D=>{l.has(D)||l.set(D,r(D).rating)});const y=s(),_=D=>D.length?v1(D.map(N=>r(N).rating)):y,S=_(f),A=_(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,x=e3(h.score1-h.score2)*(I-Z6(S,A)),j=(D,N)=>{const E=r(D),v=E.matches<y1?X6:J6;E.rating+=v*N,E.matches++,E.provisional=E.matches<y1};f.forEach(D=>j(D,x)),m.forEach(D=>j(D,-x))}),l.size!==0&&(i=Bn-s(),l.forEach((h,f)=>{const m=r(f),y=m.rating+i;m.lastChange=y-(h+d),o[f]=Math.max(o[f]??Bn,y),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:y})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??Bn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(l=>l.rating=Math.round(l.rating))),{ratings:e,history:n}},_1=()=>({matches:0,wins:0,draws:0,losses:0}),x1=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,zr=t=>t.matches===0?0:t.wins/t.matches,TC=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:_1(),against:_1()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return ll(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},SC=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},Q_=(t,e)=>zr(e)-zr(t)||x1(e)-x1(t)||e.matches-t.matches,t3=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>Q_(s.together,i.together))},n3=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>Q_(s.against,i.against))},bC=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>Q_(r.record,s.record))},hf={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів",description:"Зіграно 100 матчів",repeatable:!1}},r3=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],s3=t=>{const e=[],n=wo(t),r=new Map,s=l=>(r.has(l)||r.set(l,{goals:0,assists:0,matches:0}),r.get(l)),i=new Map,o=new Map,a=new Map;return ll(n).forEach(l=>{a.has(l.gameDay.id)||a.set(l.gameDay.id,[]),a.get(l.gameDay.id).push(l)}),n.forEach(l=>{const d={gameDayId:l.id,date:l.date},h=new Map,f=_=>{h.has(_)||h.set(_,{...s(_)})},m=new Map;bu(l.matches).forEach(_=>{const S=new Map;_.goals.forEach(A=>{f(A.playerId),s(A.playerId).goals++,S.set(A.playerId,(S.get(A.playerId)||0)+1),A.assistPlayerId&&(f(A.assistPlayerId),s(A.assistPlayerId).assists++,m.set(A.assistPlayerId,(m.get(A.assistPlayerId)||0)+1))}),S.forEach((A,I)=>{A>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:_.id}):A===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:_.id})})});const y=a.get(l.id)||[];if(y.forEach(_=>{f(_.playerId),s(_.playerId).matches++;const S=_.result==="W"?(i.get(_.playerId)||0)+1:0;i.set(_.playerId,S),S>0&&S%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:_.playerId,matchId:_.match.id})}),m.forEach((_,S)=>{_>=3&&e.push({...d,achievementId:"playmaker",playerId:S})}),l.matches.length>0){const _=new Set(y.map(A=>A.playerId));new Set([...o.keys(),..._]).forEach(A=>{const I=_.has(A)?(o.get(A)||0)+1:0;o.set(A,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:A})})}l.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:l.mvpPlayerId}),h.forEach((_,S)=>{const A=s(S);r3.forEach(I=>{_[I.kind]<I.at&&A[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:S})})})}),e},i3=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:hf[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},AC=V.createContext(void 0),w1="futsal-league:season",o3=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],ff=()=>typeof navigator<"u"&&navigator.onLine===!1,I1=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},St=async(t,e)=>{if(ff()){e().catch(n=>I1(t,n));return}try{await e()}catch(n){throw I1(t,n),n}},Ci=async(t,e)=>{const n=yt(Me,"gameDays",t);if(ff()){const r=await eO(n),s={id:r.id,...r.data()};return MP(n,e(s))}return dO(Me,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},a3=({children:t})=>{const[e,n]=V.useState([]),[r,s]=V.useState([]),[i,o]=V.useState([]),[a,l]=V.useState([]),[d,h]=V.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=V.useState(()=>{try{return localStorage.getItem(w1)??""}catch{return""}}),y=B=>{m(B);try{localStorage.setItem(w1,B)}catch{}},[_,S]=V.useState(!1),[A,I]=V.useState(()=>!ff());V.useEffect(()=>{const B=()=>I(!ff());return window.addEventListener("online",B),window.addEventListener("offline",B),()=>{window.removeEventListener("online",B),window.removeEventListener("offline",B)}},[]),V.useEffect(()=>{const B=Ge=>h(Fe=>Fe[Ge]?Fe:{...Fe,[Ge]:!0}),W=Ge=>Fe=>{console.error(`Firebase ${Ge} error:`,Fe),S(!1),B(Ge)},he=Os(ta(Me,"teams"),{includeMetadataChanges:!0},Ge=>{n(Ge.empty?o3:Ge.docs.map(Fe=>({id:Fe.id,...Fe.data()}))),S(!Ge.metadata.fromCache),B("teams")},W("teams")),Be=Os(ta(Me,"players"),Ge=>{s(Ge.docs.map(Fe=>({id:Fe.id,...Fe.data()}))),B("players")},W("players")),Xe=Os(ta(Me,"gameDays"),Ge=>{o(Ge.docs.map(Fe=>({id:Fe.id,...Fe.data()}))),B("gameDays")},W("gameDays")),Lt=Os(ta(Me,"seasons"),Ge=>{l(Ge.docs.map(Fe=>({id:Fe.id,...Fe.data()})).sort((Fe,ht)=>Fe.startDate<ht.startDate?1:-1)),B("seasons")},W("seasons"));return()=>{he(),Be(),Xe(),Lt()}},[]);const w=!(d.teams&&d.players&&d.gameDays&&d.seasons);V.useEffect(()=>{d.seasons&&f&&!a.some(B=>B.id===f)&&m("")},[d.seasons,a,f]);const x=B=>St("додавання команди",()=>yr(yt(Me,"teams",As()),{name:B.name,color:B.color})),j=async(B,W)=>{const{id:he,...Be}={...e.find(Xe=>Xe.id===B),...W};await St("оновлення команди",()=>yr(yt(Me,"teams",B),Be,{merge:!0}))},D=B=>St("видалення команди",()=>Yl(yt(Me,"teams",B))),N=B=>St("додавання гравця",()=>yr(yt(Me,"players",As()),{name:B.name})),E=(B,W)=>St("оновлення гравця",()=>{const{id:he,...Be}=W;return yr(yt(Me,"players",B),Be,{merge:!0})}),v=B=>St("видалення гравця",()=>Yl(yt(Me,"players",B))),T=async B=>{const W=As();return await St("створення ігрового дня",()=>yr(yt(Me,"gameDays",W),B)),{...B,id:W}},C=(B,W)=>St("оновлення ігрового дня",()=>Ci(B,he=>{const{id:Be,...Xe}=W;return Xe.playerTeamAssignments&&(Xe.playerTeamAssignments=Xe.playerTeamAssignments.map(Lt=>{const Ge=he.playerTeamAssignments.find(Fe=>Fe.playerId===Lt.playerId);return Ge&&Ge.teamId===Lt.teamId?Ge:Lt})),Xe})),k=B=>St("видалення ігрового дня",()=>Yl(yt(Me,"gameDays",B))),P=B=>i.find(W=>W.id===B),R=B=>St("зміна активного дня",()=>{const W=fO(Me);return i.forEach(he=>W.update(yt(Me,"gameDays",he.id),{isActive:he.id===B})),W.commit()}),J=()=>i.find(B=>B.isActive),me=(B,W)=>St("додавання матчу",()=>Ci(B,he=>({matches:[...he.matches,{...W,id:As(),gameDayId:B}]}))),Ie=(B,W,he)=>St("оновлення матчу",()=>Ci(B,Be=>({matches:Be.matches.map(Xe=>Xe.id===W?{...Xe,...he}:Xe)}))),Le=(B,W)=>St("видалення матчу",()=>Ci(B,he=>({matches:he.matches.filter(Be=>Be.id!==W)}))),K=(B,W)=>St("live-матч",()=>Ci(B,he=>({liveMatch:W(he.liveMatch??null,he)}))),ne=B=>St("завершення матчу",()=>Ci(B,W=>W.liveMatch?{matches:[...W.matches,Y6(W.liveMatch,As(),B)],liveMatch:null}:{liveMatch:null})),re=(B,W,he,Be)=>St("трансфер",()=>Ci(B,Xe=>({playerTeamAssignments:Xe.playerTeamAssignments.map(Lt=>Lt.playerId!==W?Lt:{...Lt,teamId:Be,transfers:[...Lt.transfers||[],{fromTeamId:he,toTeamId:Be,timestamp:Date.now()}]})}))),ve=B=>St("створення сезону",()=>yr(yt(Me,"seasons",As()),B)),de=(B,W)=>St("оновлення сезону",()=>yr(yt(Me,"seasons",B),W)),U=B=>St("видалення сезону",()=>Yl(yt(Me,"seasons",B))),q=V.useMemo(()=>xC(r,i),[r,i]),be=V.useMemo(()=>TC(i),[i]),_e=V.useMemo(()=>EC(i),[i]),Ue=V.useMemo(()=>s3(i),[i]),Q={isLoading:w,isFirebaseConnected:_&&A,teams:e,addTeam:x,updateTeam:j,deleteTeam:D,players:r,addPlayer:N,updatePlayer:E,deletePlayer:v,gameDays:i,addGameDay:T,updateGameDay:C,deleteGameDay:k,getGameDay:P,setActiveGameDay:R,getActiveGameDay:J,addMatch:me,updateMatch:Ie,deleteMatch:Le,transferPlayer:re,updateLiveMatch:K,finishLiveMatch:ne,seasons:a,addSeason:ve,updateSeason:de,deleteSeason:U,selectedSeasonId:f,setSelectedSeasonId:y,getTeamDayStats:B=>{const W=P(B);return W?O6(W,e):[]},getPlayerStats:()=>q,achievementEvents:Ue,elo:_e,chemistry:be};return u.jsx(AC.Provider,{value:Q,children:t})},nn=()=>{const t=V.useContext(AC);if(!t)throw new Error("useApp must be used within AppProvider");return t},PC=V.createContext(void 0),l3=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},E1=async(t,e)=>{var i;const n=yt(Me,"users",t.uid);if((await ZM(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await yr(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},c3=({children:t})=>{const[e,n]=V.useState(null),[r,s]=V.useState(null),[i,o]=V.useState(!1),[a,l]=V.useState(null),[d,h]=V.useState(null),[f,m]=V.useState(!0);V.useEffect(()=>{let D,N;const E=EL($o,async v=>{if(D==null||D(),N==null||N(),m(!0),!v){n(null),s(null),o(!1),m(!1);return}n({uid:v.uid,email:v.email});try{await E1(v)}catch(P){console.error("Error creating user profile:",P)}let T=!1,C=!1;const k=()=>T&&C&&m(!1);D=Os(yt(Me,"admins",v.uid),P=>{o(P.exists()),T=!0,k()},P=>{console.error("Error checking admin status:",P),o(!1),T=!0,k()}),N=Os(yt(Me,"users",v.uid),P=>{s(P.exists()?{uid:P.id,...P.data()}:null),C=!0,k()},P=>{console.error("Error loading profile:",P),C=!0,k()})});return()=>{E(),D==null||D(),N==null||N()}},[]);const y=async D=>{l(null),h(null);try{return await D(),!0}catch(N){const E=l3(N);return E&&l(E),!1}},j={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(D,N)=>y(()=>vL($o,D,N)),signUp:(D,N,E)=>y(async()=>{const v=await yL($o,D,N);await xL(v.user,{displayName:E}),await E1(v.user,E)}),signInWithGoogle:()=>y(()=>GL($o,new Nr)),resetPassword:async D=>{const N=await y(()=>gL($o,D));return N&&h("Лист для відновлення пароля надіслано на пошту"),N},updateDisplayName:async D=>{e&&await yr(yt(Me,"users",e.uid),{displayName:D.trim().slice(0,60)},{merge:!0})},signOut:async()=>{l(null);try{await TL($o)}catch(D){console.error("Sign out error:",D)}},error:a,info:d,clearError:()=>{l(null),h(null)}};return u.jsx(PC.Provider,{value:j,children:t})},cs=()=>{const t=V.useContext(PC);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},u3=Wt`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Wt`
  from { opacity: 0; }
  to { opacity: 1; }
`;Wt`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Wt`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.6; }
`;const d3=Hj`
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    font-family: 'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    background: ${({theme:t})=>t.colors.background};
    color: ${({theme:t})=>t.colors.text.primary};
    min-height: 100vh;
    line-height: 1.5;
    
    /* Subtle field pattern background */
    background-image: 
      radial-gradient(ellipse at 50% 0%, rgba(34, 197, 94, 0.08) 0%, transparent 50%),
      radial-gradient(ellipse at 80% 80%, rgba(34, 197, 94, 0.04) 0%, transparent 40%),
      radial-gradient(ellipse at 20% 90%, rgba(16, 185, 129, 0.05) 0%, transparent 40%);
    background-attachment: fixed;
  }

  button, input, select, textarea {
    font-family: inherit;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Outfit', sans-serif;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  /* Scrollbar styling */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }

  ::-webkit-scrollbar-track {
    background: ${({theme:t})=>t.colors.surface};
    border-radius: 4px;
  }

  ::-webkit-scrollbar-thumb {
    background: ${({theme:t})=>t.colors.border};
    border-radius: 4px;
    
    &:hover {
      background: ${({theme:t})=>t.colors.text.disabled};
    }
  }

  /* Selection color */
  ::selection {
    background: rgba(34, 197, 94, 0.3);
    color: inherit;
  }
`,h3={colors:{primary:"#22c55e",primaryHover:"#16a34a",primaryLight:"rgba(34, 197, 94, 0.15)",secondary:"#f59e0b",secondaryHover:"#d97706",success:"#10b981",warning:"#f59e0b",error:"#ef4444",info:"#3b82f6",background:"#0f1419",backgroundSecondary:"#151c24",surface:"#1c2632",surfaceHover:"#243040",surfaceElevated:"#263344",text:{primary:"#f8fafc",secondary:"#94a3b8",disabled:"#64748b",accent:"#22c55e"},border:"#2d3d4f",borderLight:"#374151",gradients:{primary:"linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",card:"linear-gradient(135deg, #1c2632 0%, #263344 100%)",hero:"linear-gradient(135deg, rgba(34, 197, 94, 0.2) 0%, rgba(16, 163, 74, 0.05) 100%)",glow:"radial-gradient(circle at center, rgba(34, 197, 94, 0.3) 0%, transparent 70%)"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"64px"},borderRadius:{sm:"6px",md:"12px",lg:"16px",xl:"24px",full:"9999px"},shadows:{sm:"0 2px 8px rgba(0, 0, 0, 0.25)",md:"0 4px 16px rgba(0, 0, 0, 0.3)",lg:"0 8px 32px rgba(0, 0, 0, 0.4)",glow:"0 0 20px rgba(34, 197, 94, 0.3)",glowStrong:"0 0 40px rgba(34, 197, 94, 0.4)"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)"},typography:{heading:"'Outfit', sans-serif",body:"'DM Sans', sans-serif"}},f3=()=>{const[t,e]=V.useState(null);return V.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},p3=$.nav`
  background: rgba(28, 38, 50, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  position: sticky;
  top: 0;
  z-index: 100;
  transition: all ${({theme:t})=>t.transitions.normal};
`,m3=$.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 ${({theme:t})=>t.spacing.lg};
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 480px) {
    padding: 0 ${({theme:t})=>t.spacing.md};
  }
`,CC=$(Jr)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};
  font-size: 20px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  text-decoration: none;
  padding: ${({theme:t})=>t.spacing.md} 0;
  white-space: nowrap;
  letter-spacing: -0.02em;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  /* Gradient text effect */
  background: linear-gradient(135deg, #22c55e 0%, #10b981 50%, #059669 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  
  &:hover {
    transform: scale(1.02);
  }

  @media (max-width: 480px) {
    font-size: 18px;
  }
`,g3=$.span`
  font-size: 24px;
  filter: drop-shadow(0 0 8px rgba(34, 197, 94, 0.5));
  transition: transform ${({theme:t})=>t.transitions.fast};
  
  ${CC}:hover & {
    transform: rotate(20deg);
  }

  @media (max-width: 480px) {
    font-size: 20px;
  }
`,y3=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.xs};
  align-items: center;

  @media (max-width: 768px) {
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    flex-direction: column;
    background: rgba(28, 38, 50, 0.98);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border-bottom: 1px solid ${({theme:t})=>t.colors.border};
    padding: ${({$isOpen:t})=>t?"8px 0":"0"};
    max-height: ${({$isOpen:t})=>t?"500px":"0"};
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    gap: 0;
  }
`,v3=$(Jr)`
  position: relative;
  padding: ${({theme:t})=>t.spacing.md} ${({theme:t})=>t.spacing.md};
  text-decoration: none;
  font-weight: 600;
  font-size: 14px;
  font-family: ${({theme:t})=>t.typography.heading};
  letter-spacing: 0.01em;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  transition: all ${({theme:t})=>t.transitions.fast};
  
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    background: ${({theme:t})=>t.colors.primaryLight};
  }
  
  /* Active indicator dot */
  ${({$active:t,theme:e})=>t&&`
    &::before {
      content: '';
      position: absolute;
      bottom: 8px;
      left: 50%;
      transform: translateX(-50%);
      width: 4px;
      height: 4px;
      background: ${e.colors.primary};
      border-radius: 50%;
    }
  `}

  @media (max-width: 768px) {
    border-radius: 0;
    padding: 14px ${({theme:t})=>t.spacing.lg};
    width: 100%;
    
    &::before {
      display: none;
    }
    
    /* Mobile active indicator - left bar */
    border-left: 3px solid ${({theme:t,$active:e})=>e?t.colors.primary:"transparent"};
    background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  }
`,_3=$.button`
  display: none;
  background: none;
  border: none;
  width: 40px;
  height: 40px;
  cursor: pointer;
  position: relative;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  transition: background ${({theme:t})=>t.transitions.fast};
  
  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
  }
  
  /* Hamburger icon lines */
  span {
    display: block;
    width: 20px;
    height: 2px;
    background: ${({theme:t})=>t.colors.text.primary};
    position: absolute;
    left: 50%;
    transform: translateX(-50%);
    transition: all ${({theme:t})=>t.transitions.fast};
    border-radius: 1px;
    
    &:nth-child(1) {
      top: ${({$isOpen:t})=>t?"19px":"12px"};
      transform: translateX(-50%) ${({$isOpen:t})=>t?"rotate(45deg)":"rotate(0)"};
    }
    
    &:nth-child(2) {
      top: 19px;
      opacity: ${({$isOpen:t})=>t?0:1};
      transform: translateX(-50%);
    }
    
    &:nth-child(3) {
      top: ${({$isOpen:t})=>t?"19px":"26px"};
      transform: translateX(-50%) ${({$isOpen:t})=>t?"rotate(-45deg)":"rotate(0)"};
    }
  }

  @media (max-width: 768px) {
    display: block;
  }
`,x3=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
  margin-left: ${({theme:t})=>t.spacing.md};
  padding-left: ${({theme:t})=>t.spacing.md};
  border-left: 1px solid ${({theme:t})=>t.colors.border};

  @media (max-width: 768px) {
    margin-left: 0;
    padding-left: 0;
    border-left: none;
    padding: ${({theme:t})=>t.spacing.md} ${({theme:t})=>t.spacing.lg};
    border-top: 1px solid ${({theme:t})=>t.colors.border};
    width: 100%;
    justify-content: center;
    flex-direction: column;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,T1=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};
`,S1=$.div`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: white;
  text-transform: uppercase;
`,b1=$.span`
  font-size: 13px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};

  @media (max-width: 480px) {
    display: none;
  }
`,Am=$.button`
  padding: 8px 16px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  font-family: ${({theme:t})=>t.typography.heading};
  
  ${({$variant:t,theme:e})=>t==="login"?`
    background: ${e.colors.gradients.primary};
    color: white;
    box-shadow: 0 2px 8px rgba(34, 197, 94, 0.3);
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
    }
  `:`
    background: ${e.colors.surfaceElevated};
    color: ${e.colors.text.secondary};
    border: 1px solid ${e.colors.border};
    
    &:hover {
      background: ${e.colors.surfaceHover};
      color: ${e.colors.text.primary};
    }
  `}
`,A1=$.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 6px 12px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  
  &::before {
    content: '👁';
  }
`,w3=Wt`
  from { opacity: 0; }
  to { opacity: 1; }
`,I3=Wt`
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
`,E3=$.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
  animation: ${w3} 0.2s ease;
  padding: ${({theme:t})=>t.spacing.md};
`,T3=$.div`
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.xl};
  width: 100%;
  max-width: 360px;
  animation: ${I3} 0.3s ease;
`,S3=$.h2`
  font-size: 20px;
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  text-align: center;
  
  span {
    display: block;
    font-size: 32px;
    margin-bottom: ${({theme:t})=>t.spacing.sm};
  }
`,b3=$.form`
  display: flex;
  flex-direction: column;
  gap: ${({theme:t})=>t.spacing.md};
`,Pm=$.div`
  display: flex;
  flex-direction: column;
  gap: ${({theme:t})=>t.spacing.xs};
`,Cm=$.label`
  font-size: 13px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Rm=$.input`
  padding: 12px 14px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: ${({theme:t})=>t.colors.text.primary};
  font-size: 14px;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.primary};
    box-shadow: 0 0 0 3px ${({theme:t})=>t.colors.primaryLight};
  }
  
  &::placeholder {
    color: ${({theme:t})=>t.colors.text.disabled};
  }
`,A3=$.div`
  background: rgba(239, 68, 68, 0.1);
  border: 1px solid rgba(239, 68, 68, 0.3);
  color: #ef4444;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 13px;
  text-align: center;
`,P3=$.div`
  background: rgba(34, 197, 94, 0.1);
  border: 1px solid rgba(34, 197, 94, 0.3);
  color: #22c55e;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 13px;
  text-align: center;
`,C3=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,P1=$.button`
  flex: 1;
  padding: 8px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.primary:"transparent"};
  color: ${({$active:t,theme:e})=>t?"white":e.colors.text.secondary};
`,R3=$.button`
  background: none;
  border: none;
  padding: 0;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 3px;
  align-self: flex-end;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
  }
`,k3=$.div`
  display: flex;
  align-items: center;
  gap: 10px;
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 12px;

  &::before,
  &::after {
    content: '';
    flex: 1;
    height: 1px;
    background: ${({theme:t})=>t.colors.border};
  }
`,D3=$.button`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  padding: 12px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px solid ${({theme:t})=>t.colors.border};
  background: ${({theme:t})=>t.colors.surface};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;

  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
  }
  &:disabled {
    opacity: 0.6;
    cursor: default;
  }
`,j3=$(Jr)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};
  color: inherit;
  text-decoration: none;
`,$3=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.sm};
  margin-top: ${({theme:t})=>t.spacing.sm};
`,N3=$.button`
  flex: 1;
  padding: 12px 16px;
  background: ${({theme:t})=>t.colors.gradients.primary};
  color: white;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  font-weight: 600;
  font-family: ${({theme:t})=>t.typography.heading};
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:hover {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(34, 197, 94, 0.4);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`,V3=$.button`
  padding: 12px 16px;
  background: ${({theme:t})=>t.colors.surfaceElevated};
  color: ${({theme:t})=>t.colors.text.secondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,M3=()=>u.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[u.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),u.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),u.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),u.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),O3=()=>{var de;const t=cu(),[e,n]=V.useState(!1),[r,s]=V.useState(!1),[i,o]=V.useState("login"),[a,l]=V.useState(""),[d,h]=V.useState(""),[f,m]=V.useState(""),[y,_]=V.useState(!1),{user:S,profile:A,isAuthenticated:I,isAdmin:w,signIn:x,signUp:j,signInWithGoogle:D,resetPassword:N,signOut:E,error:v,info:T,clearError:C}=cs(),k=f3(),P=()=>n(!1),R=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/chemistry",label:"Хімія"},{path:"/records",label:"Рекорди"},...w?[{path:"/admin",label:"⚙️ Адмін"}]:[]],J=U=>{o(U),h(""),C()},me=()=>{P(),s(!0),o("login"),l(""),h(""),m(""),C()},Ie=()=>{s(!1),h(""),C()},Le=async U=>{U.preventDefault(),_(!0);let q=!1;i==="login"?q=await x(a,d):i==="register"?q=await j(a,d,f.trim()):await N(a),_(!1),q&&Ie()},K=async()=>{_(!0);const U=await D();_(!1),U&&Ie()},ne=async()=>{P(),await E()},re=(A==null?void 0:A.displayName)||((de=S==null?void 0:S.email)==null?void 0:de.split("@")[0])||"User",ve=!!a&&!y&&(i==="reset"||d.length>=6)&&(i!=="register"||f.trim().length>0);return u.jsxs(u.Fragment,{children:[u.jsx(p3,{children:u.jsxs(m3,{children:[u.jsxs(CC,{to:"/",onClick:P,children:[u.jsx(g3,{children:"⚽"}),"Futsal League"]}),u.jsxs(_3,{onClick:()=>n(!e),$isOpen:e,"aria-label":"Toggle menu",children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{})]}),u.jsxs(y3,{$isOpen:e,children:[R.map(U=>u.jsx(v3,{to:U.path,$active:t.pathname===U.path,onClick:P,children:U.label},U.path)),u.jsxs(x3,{children:[k&&u.jsx(Am,{$variant:"logout",onClick:()=>{P(),k()},title:"Встановити як застосунок",children:"📲 Встановити"}),I&&S?u.jsxs(u.Fragment,{children:[A!=null&&A.playerId?u.jsx(j3,{to:`/players/${A.playerId}`,onClick:P,title:"Мій профіль гравця",children:u.jsxs(T1,{children:[u.jsx(S1,{children:re[0].toUpperCase()}),u.jsx(b1,{children:re})]})}):u.jsxs(T1,{title:S.email??"",children:[u.jsx(S1,{children:re[0].toUpperCase()}),u.jsx(b1,{children:re})]}),!w&&!(A!=null&&A.playerId)&&u.jsx(A1,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),u.jsx(Am,{$variant:"logout",onClick:ne,children:"Вийти"})]}):u.jsxs(u.Fragment,{children:[u.jsx(A1,{children:"Гість"}),u.jsx(Am,{$variant:"login",onClick:me,children:"🔐 Увійти"})]})]})]})]})}),r&&u.jsx(E3,{onClick:Ie,children:u.jsxs(T3,{onClick:U=>U.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[u.jsxs(S3,{children:[u.jsx("span",{children:"⚽"}),i==="register"?"Реєстрація":i==="reset"?"Відновлення пароля":"Вхід"]}),i!=="reset"&&u.jsxs(C3,{children:[u.jsx(P1,{type:"button",$active:i==="login",onClick:()=>J("login"),children:"Вхід"}),u.jsx(P1,{type:"button",$active:i==="register",onClick:()=>J("register"),children:"Реєстрація"})]}),u.jsxs(b3,{onSubmit:Le,children:[v&&u.jsx(A3,{children:v}),T&&u.jsx(P3,{children:T}),i==="register"&&u.jsxs(Pm,{children:[u.jsx(Cm,{children:"Ім'я"}),u.jsx(Rm,{type:"text",value:f,onChange:U=>m(U.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),u.jsxs(Pm,{children:[u.jsx(Cm,{children:"Email"}),u.jsx(Rm,{type:"email",value:a,onChange:U=>l(U.target.value),placeholder:"Введіть email",autoFocus:i!=="register",autoComplete:"email"})]}),i!=="reset"&&u.jsxs(Pm,{children:[u.jsx(Cm,{children:"Пароль"}),u.jsx(Rm,{type:"password",value:d,onChange:U=>h(U.target.value),placeholder:i==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:i==="register"?"new-password":"current-password"})]}),i==="login"&&u.jsx(R3,{type:"button",onClick:()=>J("reset"),children:"Забули пароль?"}),u.jsxs($3,{children:[u.jsx(V3,{type:"button",onClick:i==="reset"?()=>J("login"):Ie,children:i==="reset"?"← Назад":"Скасувати"}),u.jsx(N3,{type:"submit",disabled:!ve,children:y?"Зачекайте...":i==="register"?"Створити акаунт":i==="reset"?"Надіслати лист":"Увійти"})]}),i!=="reset"&&u.jsxs(u.Fragment,{children:[u.jsx(k3,{children:"або"}),u.jsxs(D3,{type:"button",onClick:K,disabled:y,children:[u.jsx(M3,{}),"Продовжити з Google"]})]})]})]})})]})},an=$.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.lg};
  animation: ${u3} 0.5s ease;

  @media (max-width: 480px) {
    padding: ${({theme:t})=>t.spacing.md};
  }
`,ge=$.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  border: 1px solid ${({theme:t})=>t.colors.border};
  transition: all ${({theme:t})=>t.transitions.normal};
  position: relative;
  overflow: hidden;
  
  /* Subtle inner glow */
  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(
      90deg,
      transparent,
      rgba(34, 197, 94, 0.3),
      transparent
    );
    opacity: ${({$variant:t})=>t==="glow"?1:0};
    transition: opacity ${({theme:t})=>t.transitions.normal};
  }

  &:hover::before {
    opacity: 1;
  }

  ${({$variant:t,theme:e})=>t==="glow"&&Wn`
    box-shadow: ${e.shadows.glow};
  `}

  @media (max-width: 480px) {
    padding: ${({theme:t})=>t.spacing.md};
    border-radius: ${({theme:t})=>t.borderRadius.md};
  }
`,L3={primary:Wn`
    background: ${({theme:t})=>t.colors.gradients.primary};
    color: white;
    border: none;
    box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
    
    &:hover:not(:disabled) {
      box-shadow: 0 6px 20px rgba(34, 197, 94, 0.5);
      transform: translateY(-2px);
    }
    
    &:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: 0 2px 8px rgba(34, 197, 94, 0.3);
    }
  `,secondary:Wn`
    background: ${({theme:t})=>t.colors.surfaceElevated};
    color: ${({theme:t})=>t.colors.text.primary};
    border: 1px solid ${({theme:t})=>t.colors.border};
    
    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.surfaceHover};
      border-color: ${({theme:t})=>t.colors.borderLight};
      transform: translateY(-1px);
    }
  `,danger:Wn`
    background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
    color: white;
    border: none;
    box-shadow: 0 4px 14px rgba(239, 68, 68, 0.3);
    
    &:hover:not(:disabled) {
      box-shadow: 0 6px 20px rgba(239, 68, 68, 0.4);
      transform: translateY(-2px);
    }
  `,ghost:Wn`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.secondary};
    border: none;
    
    &:hover:not(:disabled) {
      color: ${({theme:t})=>t.colors.text.primary};
      background: ${({theme:t})=>t.colors.surfaceHover};
    }
  `},ae=$.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: ${({$size:t})=>{switch(t){case"sm":return"8px 14px";case"lg":return"14px 24px";default:return"12px 20px"}}};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: ${({$size:t})=>{switch(t){case"sm":return"13px";case"lg":return"16px";default:return"14px"}}};
  font-weight: 600;
  font-family: ${({theme:t})=>t.typography.heading};
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  white-space: nowrap;
  width: ${({$fullWidth:t})=>t?"100%":"auto"};
  
  ${({$variant:t="primary"})=>L3[t]}

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none !important;
    box-shadow: none !important;
  }

  @media (max-width: 480px) {
    padding: 12px 18px;
    font-size: 14px;
  }
`,Hr=$.input`
  padding: 14px 18px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 15px;
  color: ${({theme:t})=>t.colors.text.primary};
  width: 100%;
  transition: all ${({theme:t})=>t.transitions.fast};
  -webkit-appearance: none;

  &::placeholder {
    color: ${({theme:t})=>t.colors.text.disabled};
  }

  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.primary};
    box-shadow: 0 0 0 3px ${({theme:t})=>t.colors.primaryLight};
  }
  
  &:hover:not(:focus) {
    border-color: ${({theme:t})=>t.colors.borderLight};
  }

  @media (max-width: 480px) {
    padding: 14px 16px;
  }
`,bn=$.select`
  padding: 14px 18px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 15px;
  color: ${({theme:t})=>t.colors.text.primary};
  width: 100%;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  -webkit-appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='%2394a3b8' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 14px center;
  background-size: 16px;
  padding-right: 44px;

  &:focus {
    outline: none;
    border-color: ${({theme:t})=>t.colors.primary};
    box-shadow: 0 0 0 3px ${({theme:t})=>t.colors.primaryLight};
  }
  
  &:hover:not(:focus) {
    border-color: ${({theme:t})=>t.colors.borderLight};
  }
  
  option {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.primary};
  }

  @media (max-width: 480px) {
    padding: 14px 16px;
    padding-right: 44px;
  }
`,_t=$.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 13px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  font-family: ${({theme:t})=>t.typography.heading};
`,At=$.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,us=$.h1`
  font-size: 32px;
  font-weight: 800;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: ${({theme:t})=>t.typography.heading};
  letter-spacing: -0.03em;
  
  /* Green gradient underline */
  position: relative;
  display: inline-block;
  
  &::after {
    content: '';
    position: absolute;
    bottom: -4px;
    left: 0;
    width: 40px;
    height: 3px;
    background: ${({theme:t})=>t.colors.gradients.primary};
    border-radius: 2px;
  }

  @media (max-width: 480px) {
    font-size: 24px;
    margin-bottom: ${({theme:t})=>t.spacing.md};
  }
`,je=$.h2`
  font-size: 20px;
  font-weight: 700;
  margin-bottom: ${({theme:t})=>t.spacing.md};
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: ${({theme:t})=>t.typography.heading};
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};

  @media (max-width: 480px) {
    font-size: 18px;
  }
`,vi=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  
  /* Hide scrollbar but keep functionality */
  scrollbar-width: thin;

  @media (max-width: 480px) {
    margin: 0 -${({theme:t})=>t.spacing.md};
    padding: 0 ${({theme:t})=>t.spacing.md};
  }
`,_i=$.table`
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: 14px;
  min-width: 500px;

  @media (max-width: 480px) {
    font-size: 13px;
    min-width: 400px;
  }
`,ue=$.th`
  text-align: left;
  padding: ${({theme:t})=>t.spacing.md};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  font-weight: 600;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  text-transform: uppercase;
  letter-spacing: 0.05em;
  white-space: nowrap;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  
  &:first-child {
    border-radius: ${({theme:t})=>t.borderRadius.md} 0 0 0;
  }
  
  &:last-child {
    border-radius: 0 ${({theme:t})=>t.borderRadius.md} 0 0;
  }

  @media (max-width: 480px) {
    padding: 12px 10px;
  }
`,ce=$.td`
  padding: ${({theme:t})=>t.spacing.md};
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 480px) {
    padding: 12px 10px;
  }
`,xi=$.tr`
  transition: background ${({theme:t})=>t.transitions.fast};

  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
  }
  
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
`;const fa=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,Y_=$.span`
  display: inline-flex;
  align-items: center;
  padding: 5px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 600;
  white-space: nowrap;
  font-family: ${({theme:t})=>t.typography.heading};
  
  ${({$color:t,$variant:e,theme:n})=>e==="outline"?Wn`
    background: transparent;
    border: 1px solid ${t||n.colors.border};
    color: ${t||n.colors.text.secondary};
  `:Wn`
    background: ${t||n.colors.surfaceElevated};
    color: white;
    text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  `}
`,ln=$.div`
  text-align: center;
  padding: ${({theme:t})=>t.spacing.xxl};
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 15px;
  
  /* Subtle icon placeholder */
  &::before {
    content: '⚽';
    display: block;
    font-size: 48px;
    margin-bottom: ${({theme:t})=>t.spacing.md};
    opacity: 0.3;
  }

  p {
    margin: ${({theme:t})=>t.spacing.xs} 0;
  }

  @media (max-width: 480px) {
    padding: ${({theme:t})=>t.spacing.xl};
    font-size: 14px;
  }
`,Zt=$.div`
  display: flex;
  gap: 10px;
  flex-wrap: wrap;

  @media (max-width: 480px) {
    width: 100%;
    
    & > button {
      flex: 1;
      min-width: 0;
    }
  }
`,ds=$.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};

  @media (max-width: 480px) {
    flex-direction: column;
    align-items: stretch;
  }
`;$.div`
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  
  .stat-value {
    font-size: 28px;
    font-weight: 800;
    color: ${({theme:t})=>t.colors.primary};
    font-family: ${({theme:t})=>t.typography.heading};
    line-height: 1;
  }
  
  .stat-label {
    font-size: 12px;
    color: ${({theme:t})=>t.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: ${({theme:t})=>t.spacing.xs};
  }
`;$.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({theme:t})=>t.colors.surfaceElevated};
  border: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.secondary};
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  
  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
    color: ${({theme:t})=>t.colors.text.primary};
    border-color: ${({theme:t})=>t.colors.borderLight};
  }
  
  &:active {
    transform: scale(0.95);
  }
`;$.hr`
  border: none;
  height: 1px;
  background: ${({theme:t})=>t.colors.border};
  margin: ${({theme:t})=>t.spacing.lg} 0;
`;const RC=Wt`
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`,F3=$(ge)`
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.normal};
  animation: ${RC} 0.4s ease forwards;
  animation-delay: ${({$index:t})=>t*.05}s;
  opacity: 0;
  
  /* Hover glow effect */
  &::after {
    content: '';
    position: absolute;
    inset: 0;
    border-radius: inherit;
    opacity: 0;
    transition: opacity ${({theme:t})=>t.transitions.normal};
    background: ${({theme:t})=>t.colors.gradients.hero};
    pointer-events: none;
  }

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({theme:t})=>t.shadows.lg};
    border-color: ${({theme:t})=>t.colors.primary};
    
    &::after {
      opacity: 1;
    }
  }

  @media (max-width: 480px) {
    &:hover {
      transform: none;
    }
  }
`,z3=$.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  position: relative;
  z-index: 1;
`,U3=$.h3`
  font-size: 18px;
  font-weight: 700;
  margin: 0;
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: ${({theme:t})=>t.typography.heading};

  @media (max-width: 480px) {
    font-size: 16px;
  }
`,B3=$.div`
  display: inline-flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.xs};
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  z-index: 1;
  
  /* Calendar icon */
  &::before {
    content: '📅';
    font-size: 14px;
  }
`,G3=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  font-size: 14px;
  flex-wrap: wrap;
  position: relative;
  z-index: 1;

  @media (max-width: 480px) {
    font-size: 13px;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,C1=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({theme:t})=>t.colors.text.secondary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  
  .stat-icon {
    font-size: 14px;
  }
  
  .stat-value {
    font-weight: 600;
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,W3=$.div`
  margin-top: ${({theme:t})=>t.spacing.lg};
  padding-top: ${({theme:t})=>t.spacing.md};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  position: relative;
  z-index: 1;
`,H3=$.div`
  text-align: center;
  padding: ${({theme:t})=>t.spacing.xxxl} ${({theme:t})=>t.spacing.lg};
  
  h2 {
    font-size: 24px;
    margin-bottom: ${({theme:t})=>t.spacing.md};
    color: ${({theme:t})=>t.colors.text.primary};
  }
  
  p {
    color: ${({theme:t})=>t.colors.text.secondary};
    margin-bottom: ${({theme:t})=>t.spacing.xl};
    max-width: 400px;
    margin-left: auto;
    margin-right: auto;
  }
`,q3=$.div`
  font-size: 64px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  filter: drop-shadow(0 0 30px rgba(34, 197, 94, 0.4));
`,K3=$(ge)`
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Q3=$.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: ${({theme:t})=>t.spacing.md};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  animation: ${RC} 0.3s ease forwards;
  animation-delay: ${({$index:t})=>t*.05}s;
  opacity: 0;
  
  &:last-child {
    margin-bottom: 0;
  }
  
  &:hover {
    background: ${({theme:t})=>t.colors.surfaceHover};
    transform: translateX(4px);
  }

  @media (max-width: 600px) {
    flex-direction: column;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,Y3=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
  flex: 1;

  @media (max-width: 600px) {
    width: 100%;
    justify-content: center;
  }
`,R1=$.span`
  display: inline-flex;
  align-items: center;
  padding: 6px 14px;
  background: ${({$color:t})=>t};
  color: white;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 13px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  white-space: nowrap;

  @media (max-width: 480px) {
    padding: 4px 10px;
    font-size: 12px;
  }
`,X3=$.div`
  font-size: 20px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
  min-width: 60px;
  text-align: center;

  @media (max-width: 480px) {
    font-size: 18px;
  }
`,J3=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  margin: 0 2px;
`,Z3=$.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 2px;

  @media (max-width: 600px) {
    align-items: center;
    width: 100%;
    padding-top: ${({theme:t})=>t.spacing.sm};
    border-top: 1px solid ${({theme:t})=>t.colors.border};
  }
`,eF=$.span`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,tF=$.span`
  font-size: 11px;
  color: ${({theme:t})=>t.colors.text.disabled};
`,nF=$.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,rF=()=>{const{gameDays:t,teams:e,deleteGameDay:n}=nn(),{isAdmin:r}=cs(),s=_o(),i=[...t].sort((y,_)=>new Date(_.date).getTime()-new Date(y.date).getTime()),a=t.flatMap(y=>y.matches.map(_=>({..._,gameDayName:y.name,gameDayDate:y.date}))).sort((y,_)=>_.timestamp-y.timestamp).slice(0,5),l=y=>{var _;return((_=e.find(S=>S.id===y))==null?void 0:_.name)||"?"},d=y=>{var _;return((_=e.find(S=>S.id===y))==null?void 0:_.color)||"#64748b"},h=y=>new Date(y).toLocaleDateString("uk-UA",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"}),f=y=>{s(`/game-day/${y}`)},m=async(y,_)=>{y.stopPropagation(),window.confirm("Ви впевнені, що хочете видалити цей ігровий день?")&&await n(_)};return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsx(us,{style:{margin:0},children:"Ігрові дні"}),r&&u.jsx(ae,{onClick:()=>s("/game-day/new"),children:"+ Створити"})]}),a.length>0&&u.jsxs(K3,{children:[u.jsx(nF,{children:u.jsx(je,{style:{margin:0},children:"🔥 Останні матчі"})}),a.map((y,_)=>u.jsxs(Q3,{$index:_,onClick:()=>s(`/game-day/${y.gameDayId}`),children:[u.jsxs(Y3,{children:[u.jsx(R1,{$color:d(y.team1Id),children:l(y.team1Id)}),u.jsxs(X3,{children:[y.score1,u.jsx(J3,{children:":"}),y.score2]}),u.jsx(R1,{$color:d(y.team2Id),children:l(y.team2Id)})]}),u.jsxs(Z3,{children:[u.jsx(eF,{children:h(y.timestamp)}),u.jsx(tF,{children:y.gameDayName})]})]},y.id))]}),i.length===0?u.jsx(ge,{$variant:"glow",children:u.jsxs(H3,{children:[u.jsx(q3,{children:"⚽"}),u.jsx("h2",{children:"Ласкаво просимо!"}),u.jsx("p",{children:r?"Ще немає ігрових днів. Створіть перший ігровий день, щоб почати відстежувати матчі та статистику.":"Ще немає ігрових днів. Увійдіть, щоб створювати та редагувати дані."}),r&&u.jsx(ae,{onClick:()=>s("/game-day/new"),$size:"lg",children:"+ Створити перший ігровий день"})]})}):u.jsxs(u.Fragment,{children:[u.jsx(je,{style:{marginTop:"8px"},children:"📅 Всі ігрові дні"}),i.map((y,_)=>u.jsxs(F3,{onClick:()=>f(y.id),$index:_,children:[u.jsx(z3,{children:u.jsx(U3,{children:y.name})}),u.jsx(B3,{children:new Date(y.date).toLocaleDateString("uk-UA",{weekday:"long",year:"numeric",month:"long",day:"numeric"})}),u.jsxs(G3,{children:[u.jsxs(C1,{children:[u.jsx("span",{className:"stat-icon",children:"🏆"}),u.jsx("span",{children:"Матчів:"}),u.jsx("span",{className:"stat-value",children:y.matches.length})]}),u.jsxs(C1,{children:[u.jsx("span",{className:"stat-icon",children:"👥"}),u.jsx("span",{children:"Гравців:"}),u.jsx("span",{className:"stat-value",children:y.playerTeamAssignments.length})]})]}),r&&u.jsx(W3,{children:u.jsxs(Zt,{children:[u.jsx(ae,{$variant:"secondary",onClick:S=>{S.stopPropagation(),s(`/game-day/${y.id}/edit`)},children:"✎ Редагувати"}),u.jsx(ae,{$variant:"danger",onClick:S=>m(S,y.id),children:"✕ Видалити"})]})})]},y.id))]})]})},sF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},iF=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:l=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(T=>[T,n(T)])),m=(T,C)=>{var P;if(!r||o===0)return 0;const k=(P=SC(r,T,C))==null?void 0:P.together;return k&&k.matches>=a?zr(k)-l:0},y=T=>{const C=T.map(R=>R.length?R.reduce((J,me)=>J+f.get(me),0)/R.length:0),k=Math.max(...C)-Math.min(...C);if(!r||o===0)return k;const P=T.map(R=>{let J=0;for(let me=0;me<R.length;me++)for(let Ie=me+1;Ie<R.length;Ie++)J+=m(R[me],R[Ie]);return J});return k+o*(Math.max(...P)-Math.min(...P))},_=sF(i),S=T=>{const C=e.map(()=>[]);return T.forEach((k,P)=>{const R=Math.floor(P/h),J=P%h;C[R%2===0?J:h-1-J].push(k)}),C},A=T=>{let C=y(T),k=!0;for(;k;){k=!1;for(let P=0;P<h;P++)for(let R=P+1;R<h;R++)for(let J=0;J<T[P].length;J++)for(let me=0;me<T[R].length;me++){[T[P][J],T[R][me]]=[T[R][me],T[P][J]];const Ie=y(T);Ie<C-1e-9?(C=Ie,k=!0):[T[P][J],T[R][me]]=[T[R][me],T[P][J]]}}return C},I=[...t].sort((T,C)=>f.get(C)-f.get(T)),w=[];for(let T=0;T<d;T++){const C=T===0?I:[...t].sort((P,R)=>f.get(R)+(_()-.5)*120-(f.get(P)+(_()-.5)*120)),k=S(C);w.push({teams:k,cost:A(k)})}const x=Math.min(...w.map(T=>T.cost)),j=w.filter(T=>T.cost<=x+8),D=j[Math.floor(_()*j.length)],N={},E={};D.teams.forEach((T,C)=>{E[e[C]]=T.length?Math.round(T.reduce((k,P)=>k+f.get(P),0)/T.length):0,T.forEach(k=>N[k]=e[C])});const v=Object.values(E);return{assignment:N,strength:E,spread:Math.max(...v)-Math.min(...v)}},kC=3,DC=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=W_(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<kC).map(([s,i])=>({teamId:s,players:i}))}},jC=t=>t.incompleteMatches===0&&t.thinTeams.length===0,oF=t=>wo(t).map(e=>({day:e,report:DC(e)})).filter(({report:e})=>e.matches>0&&!jC(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),aF=(t,e)=>wo(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),lF=Wt`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,cF=$.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${lF} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,uF=$.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,dF=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.sm};
  padding: 10px 16px;
  background: ${({$color:t})=>t};
  color: white;
  font-weight: 700;
  font-size: 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  box-shadow: 0 2px 8px ${({$color:t})=>`${t}50`};
  font-family: ${({theme:t})=>t.typography.heading};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
`,hF=$.span`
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
`,k1=$.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,km=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,fF=$.div`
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
`,pF=$.div`
  margin-top: ${({theme:t})=>t.spacing.lg};
  padding: 12px 16px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px solid rgba(245, 158, 11, 0.4);
  background: rgba(245, 158, 11, 0.08);
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.primary};

  ul {
    margin: 6px 0 6px 18px;
  }
  span {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,mF=$.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,gF=$.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,D1=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,j1=$.button`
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
`,yF=$.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,vF=$(ge)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,$1=()=>{const{id:t}=$f(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:l,getPlayerStats:d}=nn(),{isAdmin:h,isLoading:f}=cs(),m=_o(),y=!!t,_=t?o(t):void 0;V.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[S,A]=V.useState(""),[I,w]=V.useState(new Date().toISOString().split("T")[0]),[x,j]=V.useState([]);V.useEffect(()=>{y&&_&&(A(_.name),w(_.date),j(_.playerTeamAssignments.map(Q=>({playerId:Q.playerId,teamId:Q.teamId}))))},[y,_]);const D=Q=>{var B;return((B=a.ratings[Q])==null?void 0:B.rating)??Bn},N=!_||_.matches.length===0,[E,v]=V.useState(new Set),[T,C]=V.useState([]),[k,P]=V.useState(1);V.useEffect(()=>{_&&v(new Set(_.playerTeamAssignments.map(Q=>Q.playerId)))},[_]),V.useEffect(()=>{T.length===0&&n.length>0&&C(n.map(Q=>Q.id))},[n,T.length]);const R=(Q,B)=>{const W=new Set(Q);return W.has(B)?W.delete(B):W.add(B),W},J=Q=>{if(E.size<T.length){alert("Гравців менше, ніж команд");return}const{assignment:B}=iF(Array.from(E),T,D,l,{seed:Q,baselineWinRate:wC(d())});P(Q),j(Object.entries(B).map(([W,he])=>({playerId:W,teamId:he})))},me=[...e].sort((Q,B)=>D(B.id)-D(Q.id)),Ie=new Set(x.map(Q=>Q.playerId)),Le=()=>{if(n.length===0)return;const Q=e.find(B=>!Ie.has(B.id));if(!Q){alert("Всі гравці вже додані");return}j([...x,{playerId:Q.id,teamId:n[0].id}])},K=Q=>{j(x.filter((B,W)=>W!==Q))},ne=(Q,B)=>{if(x.some((Be,Xe)=>Xe!==Q&&Be.playerId===B)){alert("Цей гравець вже доданий до іншої команди");return}const he=[...x];he[Q].playerId=B,j(he)},re=(Q,B)=>{const W=[...x];W[Q].teamId=B,j(W)},ve=async Q=>{if(Q.preventDefault(),!S.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(y&&t)await i(t,{name:S.trim(),date:I,playerTeamAssignments:x.map(B=>({playerId:B.playerId,teamId:B.teamId}))}),m(`/game-day/${t}`);else{const B=await s({name:S.trim(),date:I,playerTeamAssignments:x.map(W=>({playerId:W.playerId,teamId:W.teamId})),matches:[],isActive:!1});m(`/game-day/${B.id}`)}},de=aF(r,t),U=()=>{if(!de||x.length>0&&!window.confirm(`Замінити поточний склад складом з «${de.name}»?`))return;const Q=new Set(e.map(W=>W.id)),B=de.playerTeamAssignments.filter(W=>Q.has(W.playerId)).map(W=>{var he;return{playerId:W.playerId,teamId:(he=W.transfers)!=null&&he.length?W.transfers[0].fromTeamId:W.teamId}});j(B),v(new Set(B.map(W=>W.playerId)))},q=n.map(Q=>({team:Q,size:x.filter(B=>B.teamId===Q.id).length})),be=q.filter(Q=>Q.size>0),_e=x.length===0?[]:[...q.filter(Q=>Q.size===0&&be.length>=2).map(Q=>`«${Q.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...q.filter(Q=>Q.size>0&&Q.size<kC).map(Q=>`У «${Q.team.name}» лише ${Q.size} ${Q.size===1?"гравець":"гравці"}`)],Ue=n.map(Q=>({team:Q,players:x.map((B,W)=>({...B,index:W})).filter(B=>B.teamId===Q.id)})),dt=e.length-Ie.size,Ht=e.length>0?x.length/e.length*100:0;return u.jsxs(an,{children:[u.jsx(ds,{children:u.jsx(us,{style:{margin:0},children:y?"✏️ Редагувати ігровий день":"🆕 Створити ігровий день"})}),u.jsx(vF,{children:u.jsxs("form",{onSubmit:ve,children:[u.jsxs(At,{children:[u.jsx(_t,{children:"Назва"}),u.jsx(Hr,{type:"text",value:S,onChange:Q=>A(Q.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"Дата"}),u.jsx(Hr,{type:"date",value:I,onChange:Q=>w(Q.target.value)})]}),u.jsx(At,{children:u.jsxs(fa,{children:[u.jsxs("div",{style:{flex:1},children:[u.jsx(_t,{style:{margin:0},children:"👥 Гравці та команди"}),u.jsxs(km,{children:["Додано: ",x.length," з ",e.length," гравців"]}),u.jsx(fF,{$percentage:Ht})]}),u.jsxs(Zt,{children:[de&&u.jsx(ae,{type:"button",$variant:"secondary",onClick:U,title:`Скопіювати склад з «${de.name}»`,children:"↺ Як минулого разу"}),u.jsx(ae,{type:"button",onClick:Le,disabled:dt===0,children:"+ Додати гравця"})]})]})}),N&&e.length>0&&n.length>=2&&u.jsxs(mF,{children:[u.jsx(gF,{children:"⚖️ Автоподіл за рейтингом"}),u.jsx(km,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а пари з дуже сильною «хімією» розведуться."}),u.jsx(D1,{children:me.map(Q=>u.jsxs(j1,{type:"button",$active:E.has(Q.id),onClick:()=>v(R(E,Q.id)),children:[E.has(Q.id)?"✓ ":"",Q.name,u.jsx("small",{children:D(Q.id)})]},Q.id))}),u.jsx(km,{style:{margin:0},children:"Команди:"}),u.jsx(D1,{children:n.map(Q=>u.jsx(j1,{type:"button",$color:Q.color,$active:T.includes(Q.id),onClick:()=>{const B=T.includes(Q.id)?T.filter(W=>W!==Q.id):n.filter(W=>W.id===Q.id||T.includes(W.id)).map(W=>W.id);B.length>=2&&C(B)},children:Q.name},Q.id))}),u.jsxs(Zt,{children:[u.jsxs(ae,{type:"button",onClick:()=>J(k),disabled:E.size<2,children:["⚖️ Розподілити (",E.size,")"]}),u.jsx(ae,{type:"button",$variant:"secondary",onClick:()=>J(k+1),disabled:E.size<2||x.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&u.jsx(k1,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),Ue.map(({team:Q,players:B})=>u.jsxs(uF,{children:[u.jsxs(dF,{$color:Q.color,children:[Q.name,u.jsx(hF,{children:B.length}),B.length>0&&u.jsxs(yF,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(B.reduce((W,he)=>W+D(he.playerId),0)/B.length)]})]}),B.length===0?u.jsx(k1,{children:"Немає гравців у цій команді"}):B.map(W=>u.jsxs(cF,{children:[u.jsx(bn,{value:W.playerId,onChange:he=>ne(W.index,he.target.value),style:{flex:2},children:e.map(he=>{const Be=Ie.has(he.id)&&he.id!==W.playerId;return u.jsxs("option",{value:he.id,disabled:Be,children:[he.name,Be?" (вже додано)":""]},he.id)})}),u.jsx(bn,{value:W.teamId,onChange:he=>re(W.index,he.target.value),style:{flex:1},children:n.map(he=>u.jsx("option",{value:he.id,children:he.name},he.id))}),u.jsx(ae,{type:"button",$variant:"danger",$size:"sm",onClick:()=>K(W.index),children:"✕"})]},W.index))]},Q.id)),_e.length>0&&u.jsxs(pF,{role:"status",children:[u.jsx("strong",{children:"⚠️ Неповний склад"}),u.jsx("ul",{children:_e.map(Q=>u.jsx("li",{children:Q},Q))}),u.jsx("span",{children:"Рейтинг і хімія рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),u.jsxs(Zt,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #2d3d4f)"},children:[u.jsx(ae,{type:"submit",children:y?"✓ Зберегти зміни":"+ Створити ігровий день"}),u.jsx(ae,{type:"button",$variant:"ghost",onClick:()=>m(y?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},_F=1080,xF=1350,wF=$.div`
  width: ${_F}px;
  min-height: ${xF}px;
  padding: 64px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: 36px;
  font-family: 'DM Sans', -apple-system, sans-serif;
  color: #f8fafc;
  background:
    radial-gradient(ellipse at 50% -10%, rgba(34, 197, 94, 0.35) 0%, transparent 55%),
    radial-gradient(ellipse at 100% 100%, rgba(16, 185, 129, 0.15) 0%, transparent 45%),
    #0f1419;
`,IF=$.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-end;

  .brand {
    font-family: 'Outfit', sans-serif;
    font-size: 30px;
    font-weight: 800;
    color: #22c55e;
  }
  .title {
    font-family: 'Outfit', sans-serif;
    font-size: 60px;
    font-weight: 800;
    line-height: 1.05;
    margin-top: 8px;
  }
  .date {
    font-size: 26px;
    color: #94a3b8;
    margin-top: 6px;
  }
  .matches {
    text-align: right;
    font-size: 24px;
    color: #94a3b8;
    b {
      display: block;
      font-family: 'Outfit', sans-serif;
      font-size: 56px;
      color: #f8fafc;
      line-height: 1;
    }
  }
`,Xl=$.div`
  background: rgba(28, 38, 50, 0.85);
  border: 1px solid #2d3d4f;
  border-radius: 28px;
  padding: 28px 32px;
`,gd=$.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #94a3b8;
  margin-bottom: 16px;
`,N1=$.div`
  display: grid;
  grid-template-columns: 48px 1fr 90px 120px 90px;
  align-items: center;
  padding: 12px 0;
  font-size: 30px;
  font-weight: ${({$first:t})=>t?800:600};
  border-top: 1px solid #2d3d4f;

  &:first-of-type {
    border-top: none;
  }

  .num {
    text-align: center;
    color: #94a3b8;
    font-size: 26px;
  }
  .pts {
    text-align: right;
    font-family: 'Outfit', sans-serif;
    font-size: 38px;
  }
`,EF=$.span`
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
`,TF=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`,Dm=$.div`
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
    font-family: 'Outfit', sans-serif;
  }
`,SF=$(Xl)`
  display: flex;
  align-items: center;
  gap: 28px;
  background: linear-gradient(135deg, rgba(34, 197, 94, 0.25) 0%, rgba(28, 38, 50, 0.9) 70%);
  border-color: rgba(34, 197, 94, 0.5);

  .medal {
    font-size: 84px;
  }
  .label {
    font-size: 22px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: #22c55e;
  }
  .name {
    font-family: 'Outfit', sans-serif;
    font-size: 52px;
    font-weight: 800;
  }
  .meta {
    font-size: 26px;
    color: #94a3b8;
  }
`,bF=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,AF=$.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #2d3d4f;
`,PF=$.div`
  margin-top: auto;
  font-size: 20px;
  color: #64748b;
  text-align: center;
`,$C=V.forwardRef(({gameDay:t,standings:e,dayStats:n,achievements:r,players:s},i)=>{const o=f=>{var m;return((m=s.find(y=>y.id===f))==null?void 0:m.name)??"?"},a=n.filter(f=>f.goals>0).sort((f,m)=>m.goals-f.goals||m.assists-f.assists).slice(0,5),l=n.filter(f=>f.assists>0).sort((f,m)=>m.assists-f.assists).slice(0,5),d=t.mvpPlayerId?n.find(f=>f.playerId===t.mvpPlayerId):void 0,h=e.filter(f=>f.matchesPlayed>0);return u.jsxs(wF,{ref:i,children:[u.jsxs(IF,{children:[u.jsxs("div",{children:[u.jsx("div",{className:"brand",children:"⚽ Futsal League"}),u.jsx("div",{className:"title",children:t.name}),u.jsx("div",{className:"date",children:new Date(t.date).toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),u.jsxs("div",{className:"matches",children:[u.jsx("b",{children:t.matches.length}),"матчів"]})]}),u.jsxs(Xl,{children:[u.jsx(gd,{children:"🏆 Таблиця дня"}),u.jsxs(N1,{$first:!1,style:{fontSize:20,color:"#64748b",padding:"0 0 8px"},children:[u.jsx("span",{}),u.jsx("span",{}),u.jsx("span",{className:"num",style:{fontSize:20},children:"І"}),u.jsx("span",{className:"num",style:{fontSize:20},children:"В-Н-П"}),u.jsx("span",{className:"pts",style:{fontSize:20},children:"О"})]}),h.map((f,m)=>u.jsxs(N1,{$first:m===0,children:[u.jsx("span",{children:m===0?"🥇":m===1?"🥈":m===2?"🥉":m+1}),u.jsx(EF,{$color:f.teamColor,children:f.teamName}),u.jsx("span",{className:"num",children:f.matchesPlayed}),u.jsxs("span",{className:"num",children:[f.wins,"-",f.draws,"-",f.losses]}),u.jsx("span",{className:"pts",children:f.points})]},f.teamId))]}),t.mvpPlayerId&&u.jsxs(SF,{children:[u.jsx("div",{className:"medal",children:"🏅"}),u.jsxs("div",{children:[u.jsx("div",{className:"label",children:"MVP дня"}),u.jsx("div",{className:"name",children:o(t.mvpPlayerId)}),d&&u.jsxs("div",{className:"meta",children:["⚽ ",d.goals," · 🅰️ ",d.assists," · ",d.wins,"В ",d.draws,"Н ",d.losses,"П"]})]})]}),u.jsxs(TF,{style:l.length===0?{gridTemplateColumns:"1fr"}:void 0,children:[u.jsxs(Xl,{children:[u.jsx(gd,{children:"⚽ Бомбардири"}),a.length===0&&u.jsx(Dm,{style:{color:"#64748b"},children:"—"}),a.map(f=>u.jsxs(Dm,{children:[u.jsx("span",{children:o(f.playerId)}),u.jsx("b",{children:f.goals})]},f.playerId))]}),l.length>0&&u.jsxs(Xl,{children:[u.jsx(gd,{children:"🅰️ Асистенти"}),l.map(f=>u.jsxs(Dm,{children:[u.jsx("span",{children:o(f.playerId)}),u.jsx("b",{children:f.assists})]},f.playerId))]})]}),r.length>0&&u.jsxs(Xl,{children:[u.jsx(gd,{children:"🎖️ Досягнення дня"}),u.jsx(bF,{children:r.slice(0,8).map((f,m)=>u.jsxs(AF,{children:[hf[f.achievementId].icon," ",hf[f.achievementId].title," — ",o(f.playerId)]},m))})]}),u.jsx(PF,{children:`${window.location.host}/futsal-league/`.replace(/\/$/,"")})]})});$C.displayName="ShareCard";function CF(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;const n=document.implementation.createHTMLDocument(),r=n.createElement("base"),s=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(s),e&&(r.href=e),s.href=t,s.href}const RF=(()=>{let t=0;const e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function qr(t){const e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function pf(t,e){const r=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return r?parseFloat(r.replace("px","")):0}function kF(t){const e=pf(t,"border-left-width"),n=pf(t,"border-right-width");return t.clientWidth+e+n}function DF(t){const e=pf(t,"border-top-width"),n=pf(t,"border-bottom-width");return t.clientHeight+e+n}function NC(t,e={}){const n=e.width||kF(t),r=e.height||DF(t);return{width:n,height:r}}function jF(){let t,e;try{e=process}catch{}const n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}const wn=16384;function $F(t){(t.width>wn||t.height>wn)&&(t.width>wn&&t.height>wn?t.width>t.height?(t.height*=wn/t.width,t.width=wn):(t.width*=wn/t.height,t.height=wn):t.width>wn?(t.height*=wn/t.width,t.width=wn):(t.width*=wn/t.height,t.height=wn))}function NF(t,e={}){return t.toBlob?new Promise(n=>{t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)}):new Promise(n=>{const r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),s=r.length,i=new Uint8Array(s);for(let o=0;o<s;o+=1)i[o]=r.charCodeAt(o);n(new Blob([i],{type:e.type?e.type:"image/png"}))})}function mf(t){return new Promise((e,n)=>{const r=new Image;r.decode=()=>e(r),r.onload=()=>e(r),r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t})}async function VF(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function MF(t,e,n){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return s.setAttribute("width",`${e}`),s.setAttribute("height",`${n}`),s.setAttribute("viewBox",`0 0 ${e} ${n}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),s.appendChild(i),i.appendChild(t),VF(s)}const _n=(t,e)=>{if(t instanceof e)return!0;const n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||_n(n,e)};function OF(t){const e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function LF(t){return qr(t).map(e=>{const n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return`${e}: ${n}${r?" !important":""};`}).join(" ")}function FF(t,e,n){const r=`.${t}:${e}`,s=n.cssText?OF(n):LF(n);return document.createTextNode(`${r}{${s}}`)}function V1(t,e,n){const r=window.getComputedStyle(t,n),s=r.getPropertyValue("content");if(s===""||s==="none")return;const i=RF();try{e.className=`${e.className} ${i}`}catch{return}const o=document.createElement("style");o.appendChild(FF(i,n,r)),e.appendChild(o)}function zF(t,e){V1(t,e,":before"),V1(t,e,":after")}const M1="application/font-woff",O1="image/jpeg",UF={woff:M1,woff2:M1,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:O1,jpeg:O1,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function BF(t){const e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function X_(t){const e=BF(t).toLowerCase();return UF[e]||""}function GF(t){return t.split(/,/)[1]}function Py(t){return t.search(/^(data:)/)!==-1}function WF(t,e){return`data:${e};base64,${t}`}async function VC(t,e,n){const r=await fetch(t,e);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);const s=await r.blob();return new Promise((i,o)=>{const a=new FileReader;a.onerror=o,a.onloadend=()=>{try{i(n({res:r,result:a.result}))}catch(l){o(l)}},a.readAsDataURL(s)})}const jm={};function HF(t,e,n){let r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?`[${e}]${r}`:r}async function J_(t,e,n){const r=HF(t,e,n.includeQueryParams);if(jm[r]!=null)return jm[r];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let s;try{const i=await VC(t,n.fetchRequestInit,({res:o,result:a})=>(e||(e=o.headers.get("Content-Type")||""),GF(a)));s=WF(i,e)}catch(i){s=n.imagePlaceholder||"";let o=`Failed to fetch resource: ${t}`;i&&(o=typeof i=="string"?i:i.message),o&&console.warn(o)}return jm[r]=s,s}async function qF(t){const e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):mf(e)}async function KF(t,e){if(t.currentSrc){const i=document.createElement("canvas"),o=i.getContext("2d");i.width=t.clientWidth,i.height=t.clientHeight,o==null||o.drawImage(t,0,0,i.width,i.height);const a=i.toDataURL();return mf(a)}const n=t.poster,r=X_(n),s=await J_(n,r,e);return mf(s)}async function QF(t){var e;try{if(!((e=t==null?void 0:t.contentDocument)===null||e===void 0)&&e.body)return await pp(t.contentDocument.body,{},!0)}catch{}return t.cloneNode(!1)}async function YF(t,e){return _n(t,HTMLCanvasElement)?qF(t):_n(t,HTMLVideoElement)?KF(t,e):_n(t,HTMLIFrameElement)?QF(t):t.cloneNode(!1)}const XF=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT";async function JF(t,e,n){var r,s;let i=[];return XF(t)&&t.assignedNodes?i=qr(t.assignedNodes()):_n(t,HTMLIFrameElement)&&(!((r=t.contentDocument)===null||r===void 0)&&r.body)?i=qr(t.contentDocument.body.childNodes):i=qr(((s=t.shadowRoot)!==null&&s!==void 0?s:t).childNodes),i.length===0||_n(t,HTMLVideoElement)||await i.reduce((o,a)=>o.then(()=>pp(a,n)).then(l=>{l&&e.appendChild(l)}),Promise.resolve()),e}function ZF(t,e){const n=e.style;if(!n)return;const r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):qr(r).forEach(s=>{let i=r.getPropertyValue(s);s==="font-size"&&i.endsWith("px")&&(i=`${Math.floor(parseFloat(i.substring(0,i.length-2)))-.1}px`),_n(t,HTMLIFrameElement)&&s==="display"&&i==="inline"&&(i="block"),s==="d"&&e.getAttribute("d")&&(i=`path(${e.getAttribute("d")})`),n.setProperty(s,i,r.getPropertyPriority(s))})}function e5(t,e){_n(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),_n(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function t5(t,e){if(_n(t,HTMLSelectElement)){const n=e,r=Array.from(n.children).find(s=>t.value===s.getAttribute("value"));r&&r.setAttribute("selected","")}}function n5(t,e){return _n(e,Element)&&(ZF(t,e),zF(t,e),e5(t,e),t5(t,e)),e}async function r5(t,e){const n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;const r={};for(let i=0;i<n.length;i++){const a=n[i].getAttribute("xlink:href");if(a){const l=t.querySelector(a),d=document.querySelector(a);!l&&d&&!r[a]&&(r[a]=await pp(d,e,!0))}}const s=Object.values(r);if(s.length){const i="http://www.w3.org/1999/xhtml",o=document.createElementNS(i,"svg");o.setAttribute("xmlns",i),o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.style.display="none";const a=document.createElementNS(i,"defs");o.appendChild(a);for(let l=0;l<s.length;l++)a.appendChild(s[l]);t.appendChild(o)}return t}async function pp(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(r=>YF(r,e)).then(r=>JF(t,r,e)).then(r=>n5(t,r)).then(r=>r5(r,e))}const MC=/url\((['"]?)([^'"]+?)\1\)/g,s5=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,i5=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function o5(t){const e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function a5(t){const e=[];return t.replace(MC,(n,r,s)=>(e.push(s),n)),e.filter(n=>!Py(n))}async function l5(t,e,n,r,s){try{const i=n?CF(e,n):e,o=X_(e);let a;return s||(a=await J_(i,o,r)),t.replace(o5(e),`$1${a}$3`)}catch{}return t}function c5(t,{preferredFontFormat:e}){return e?t.replace(i5,n=>{for(;;){const[r,,s]=s5.exec(n)||[];if(!s)return"";if(s===e)return`src: ${r};`}}):t}function OC(t){return t.search(MC)!==-1}async function LC(t,e,n){if(!OC(t))return t;const r=c5(t,n);return a5(r).reduce((i,o)=>i.then(a=>l5(a,o,e,n)),Promise.resolve(r))}async function yd(t,e,n){var r;const s=(r=e.style)===null||r===void 0?void 0:r.getPropertyValue(t);if(s){const i=await LC(s,null,n);return e.style.setProperty(t,i,e.style.getPropertyPriority(t)),!0}return!1}async function u5(t,e){await yd("background",t,e)||await yd("background-image",t,e),await yd("mask",t,e)||await yd("mask-image",t,e)}async function d5(t,e){const n=_n(t,HTMLImageElement);if(!(n&&!Py(t.src))&&!(_n(t,SVGImageElement)&&!Py(t.href.baseVal)))return;const r=n?t.src:t.href.baseVal,s=await J_(r,X_(r),e);await new Promise((i,o)=>{t.onload=i,t.onerror=o;const a=t;a.decode&&(a.decode=i),a.loading==="lazy"&&(a.loading="eager"),n?(t.srcset="",t.src=s):t.href.baseVal=s})}async function h5(t,e){const r=qr(t.childNodes).map(s=>FC(s,e));await Promise.all(r).then(()=>t)}async function FC(t,e){_n(t,Element)&&(await u5(t,e),await d5(t,e),await h5(t,e))}function f5(t,e){const{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);const r=e.style;return r!=null&&Object.keys(r).forEach(s=>{n[s]=r[s]}),t}const L1={};async function F1(t){let e=L1[t];if(e!=null)return e;const r=await(await fetch(t)).text();return e={url:t,cssText:r},L1[t]=e,e}async function z1(t,e){let n=t.cssText;const r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async o=>{let a=o.replace(r,"$1");return a.startsWith("https://")||(a=new URL(a,t.url).href),VC(a,e.fetchRequestInit,({result:l})=>(n=n.replace(o,`url(${l})`),[o,l]))});return Promise.all(i).then(()=>n)}function U1(t){if(t==null)return[];const e=[],n=/(\/\*[\s\S]*?\*\/)/gi;let r=t.replace(n,"");const s=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){const l=s.exec(r);if(l===null)break;e.push(l[0])}r=r.replace(s,"");const i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",a=new RegExp(o,"gi");for(;;){let l=i.exec(r);if(l===null){if(l=a.exec(r),l===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;e.push(l[0])}return e}async function p5(t,e){const n=[],r=[];return t.forEach(s=>{if("cssRules"in s)try{qr(s.cssRules||[]).forEach((i,o)=>{if(i.type===CSSRule.IMPORT_RULE){let a=o+1;const l=i.href,d=F1(l).then(h=>z1(h,e)).then(h=>U1(h).forEach(f=>{try{s.insertRule(f,f.startsWith("@import")?a+=1:s.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(h=>{console.error("Error loading remote css",h.toString())});r.push(d)}})}catch(i){const o=t.find(a=>a.href==null)||document.styleSheets[0];s.href!=null&&r.push(F1(s.href).then(a=>z1(a,e)).then(a=>U1(a).forEach(l=>{o.insertRule(l,s.cssRules.length)})).catch(a=>{console.error("Error loading remote stylesheet",a)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(t.forEach(s=>{if("cssRules"in s)try{qr(s.cssRules||[]).forEach(i=>{n.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${s.href}`,i)}}),n))}function m5(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>OC(e.style.getPropertyValue("src")))}async function g5(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");const n=qr(t.ownerDocument.styleSheets),r=await p5(n,e);return m5(r)}async function y5(t,e){const n=await g5(t,e);return(await Promise.all(n.map(s=>{const i=s.parentStyleSheet?s.parentStyleSheet.href:null;return LC(s.cssText,i,e)}))).join(`
`)}async function v5(t,e){const n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await y5(t,e);if(n){const r=document.createElement("style"),s=document.createTextNode(n);r.appendChild(s),t.firstChild?t.insertBefore(r,t.firstChild):t.appendChild(r)}}async function _5(t,e={}){const{width:n,height:r}=NC(t,e),s=await pp(t,e,!0);return await v5(s,e),await FC(s,e),f5(s,e),await MF(s,n,r)}async function x5(t,e={}){const{width:n,height:r}=NC(t,e),s=await _5(t,e),i=await mf(s),o=document.createElement("canvas"),a=o.getContext("2d"),l=e.pixelRatio||jF(),d=e.canvasWidth||n,h=e.canvasHeight||r;return o.width=d*l,o.height=h*l,e.skipAutoScale||$F(o),o.style.width=`${d}`,o.style.height=`${h}`,e.backgroundColor&&(a.fillStyle=e.backgroundColor,a.fillRect(0,0,o.width,o.height)),a.drawImage(i,0,0,o.width,o.height),o}async function w5(t,e={}){const n=await x5(t,e);return await NF(n)}let Ol=null;const I5=t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)}),E5=()=>Ol||(Ol=(async()=>{const t=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!t)return;const r=((await(await fetch(t.href)).text()).match(/@font-face\s*{[^}]*}/g)??[]).filter(i=>/U\+0000-00FF|U\+0400-045F|U\+0301/.test(i));return(await Promise.all(r.map(async i=>{var l;const o=(l=i.match(/url\((https:[^)]+)\)/))==null?void 0:l[1];if(!o)return i;const a=await I5(await(await fetch(o)).blob());return i.replace(o,a)}))).join(`
`)})().catch(t=>{console.warn("Could not embed web fonts",t),Ol=null}),Ol),T5=async(t,e,n)=>{var l;const r=await E5(),s=await w5(t,{pixelRatio:1,backgroundColor:"#0f1419",...r?{fontEmbedCSS:r}:{skipFonts:!0}});if(!s)throw new Error("Не вдалося створити зображення");const i=new File([s],e,{type:"image/png"});if((l=navigator.canShare)!=null&&l.call(navigator,{files:[i]}))try{return await navigator.share({files:[i],title:n}),"shared"}catch(d){if((d==null?void 0:d.name)==="AbortError")return"cancelled"}const o=URL.createObjectURL(s),a=document.createElement("a");return a.href=o,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"},mp=Wt`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,S5=Wt`
  0% { transform: scale(0.8); opacity: 0; }
  50% { transform: scale(1.1); }
  100% { transform: scale(1); opacity: 1; }
`,$m=$.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: white;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 700;
  font-size: 14px;
  white-space: nowrap;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  box-shadow: 0 2px 8px ${({$color:t})=>`${t}50`};
  font-family: ${({theme:t})=>t.typography.heading};

  @media (max-width: 480px) {
    padding: 6px 12px;
    font-size: 13px;
  }
`,b5=$.div`
  font-size: 32px;
  font-weight: 800;
  text-align: center;
  min-width: 80px;
  color: ${({theme:t})=>t.colors.text.primary};
  font-family: ${({theme:t})=>t.typography.heading};
  letter-spacing: -0.02em;
  animation: ${S5} 0.5s ease;

  @media (max-width: 480px) {
    font-size: 24px;
    min-width: 60px;
  }
`,A5=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  margin: 0 4px;
`,P5=$(ge)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  animation: ${mp} 0.3s ease forwards;
  animation-delay: ${({$index:t})=>(t||0)*.05}s;
  opacity: 0;
`,C5=$.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  text-transform: uppercase;
  letter-spacing: 0.1em;
  
  &::before {
    content: '';
    width: 4px;
    height: 4px;
    background: ${({theme:t})=>t.colors.primary};
    border-radius: 50%;
  }
`,R5=$.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};

  @media (max-width: 600px) {
    flex-direction: column;
    gap: ${({theme:t})=>t.spacing.md};
  }
`,k5=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;
  flex: 1;
  justify-content: center;

  @media (max-width: 480px) {
    gap: ${({theme:t})=>t.spacing.sm};
    flex-wrap: wrap;
    justify-content: center;
  }
`,D5=$.div`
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
`,j5=$.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,$5=$(ge)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${mp} 0.3s ease;
`,N5=$.div`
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
`,V5=$.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,B1=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,M5=Wt`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,O5=$.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${M5} 1.2s ease-in-out infinite;
`,L5=$(Jr)`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 14px 18px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px solid rgba(239, 68, 68, 0.45);
  background: rgba(239, 68, 68, 0.1);
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  font-size: 15px;

  strong {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 18px;
  }
`,F5=$.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  justify-content: space-between;
  padding: 14px 18px;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  border: 1px solid rgba(245, 158, 11, 0.4);
  background: rgba(245, 158, 11, 0.08);
  font-size: 14px;

  > div {
    flex: 1;
    min-width: 240px;
  }
  span {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,z5=$.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,U5=$.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,G1=$.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,B5=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,G5=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,W1=$.input`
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
    box-shadow: 0 0 0 3px ${({theme:t})=>t.colors.primaryLight};
  }
`,H1=$.div`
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
`,W5=$.div`
  display: flex;
  gap: 10px;

  @media (max-width: 600px) {
    width: 100%;
    flex-direction: column;
  }
`,H5=$.div`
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
  animation: ${mp} 0.2s ease;
`,q5=$(ge)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${mp} 0.3s ease;
`,K5=$.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,Q5=$.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  
  &::before {
    content: '📅';
  }
`,Y5=$(xi)`
  ${({$rank:t,theme:e})=>t===1&&`
    background: ${e.colors.primaryLight};
    
    td:first-child {
      position: relative;
      
      &::before {
        content: '👑';
        position: absolute;
        left: -8px;
        top: 50%;
        transform: translateY(-50%);
        font-size: 14px;
      }
    }
  `}
`,X5=$.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  background: ${({theme:t})=>t.colors.gradients.primary};
  color: white;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 700;
  font-size: 14px;
  box-shadow: 0 2px 8px rgba(34, 197, 94, 0.3);
`,J5=()=>{const{id:t}=$f(),e=_o(),{isAdmin:n}=cs(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:l,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,achievementEvents:m}=nn(),[y,_]=V.useState(!1),[S,A]=V.useState(!1),[I,w]=V.useState(null),[x,j]=V.useState(""),[D,N]=V.useState(""),[E,v]=V.useState("0"),[T,C]=V.useState("0"),[k,P]=V.useState([]),[R,J]=V.useState(null),me=V.useRef(null),[Ie,Le]=V.useState(!1),[K,ne]=V.useState(""),[re,ve]=V.useState(""),[de,U]=V.useState(""),q=r(t||"");if(V.useEffect(()=>{s.length>=2&&!x&&!D&&(j(s[0].id),N(s[1].id))},[s,x,D]),V.useEffect(()=>{if(x&&x===D){const F=s.find(te=>te.id!==x);F&&N(F.id)}},[x,D,s]),V.useEffect(()=>{if(K&&q){const F=q.playerTeamAssignments.find(te=>te.playerId===K);F&&(ve(F.teamId),de===F.teamId&&U(""))}},[K,q,de]),!q)return u.jsx(an,{children:u.jsxs(ge,{$variant:"glow",children:[u.jsx(ln,{children:u.jsx("p",{children:"Ігровий день не знайдено"})}),u.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:u.jsx(ae,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const be=d(q.id),_e=F=>{var te;return((te=s.find(pe=>pe.id===F))==null?void 0:te.name)||"?"},Ue=F=>{var te;return((te=s.find(pe=>pe.id===F))==null?void 0:te.color)||"#64748b"},dt=F=>{var te;return((te=i.find(pe=>pe.id===F))==null?void 0:te.name)||"?"},Ht=F=>{const te=R??Number.MAX_SAFE_INTEGER;return q.playerTeamAssignments.filter(pe=>G_(q,pe.playerId,te)===F).map(pe=>i.find(ke=>ke.id===pe.playerId)).filter(pe=>!!pe)},Q=()=>s.filter(F=>F.id!==x),B=()=>s.filter(F=>F.id!==re),W=F=>{const te=parseInt(F,10);return isNaN(te)?0:Math.max(0,te)},he=F=>k.filter(te=>te.teamId===F).length,Be=W(E),Xe=W(T),Lt=he(x),Ge=he(D),Fe=Lt>Be,ht=Ge>Xe,kt=Fe||ht,wi=F=>{const te=Ht(F);if(te.length===0){alert("У цій команді немає гравців");return}P([...k,{playerId:te[0].id,teamId:F,assistPlayerId:""}])},yp=F=>{P(k.filter((te,pe)=>pe!==F))},cl=(F,te,pe)=>{P(k.map((ke,tt)=>{if(tt!==F)return ke;const kr={...ke,[te]:pe};return kr.assistPlayerId===kr.playerId&&(kr.assistPlayerId=""),kr}))},Au=()=>{v("0"),C("0"),P([]),_(!1),w(null),J(null),s.length>=2&&(j(s[0].id),N(s[1].id))},Ii=async()=>{if(x===D){alert("Виберіть різні команди");return}if(kt){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const F=k.map(te=>({id:As(),playerId:te.playerId,teamId:te.teamId,...te.assistPlayerId?{assistPlayerId:te.assistPlayerId}:{},...te.minute?{minute:te.minute}:{}}));I?await a(q.id,I,{team1Id:x,team2Id:D,score1:Be,score2:Xe,goals:F}):await o(q.id,{team1Id:x,team2Id:D,score1:Be,score2:Xe,goals:F,timestamp:Date.now()}),Au()},Pu=F=>{w(F.id),j(F.team1Id),N(F.team2Id),v(F.score1.toString()),C(F.score2.toString()),J(F.timestamp),P(F.goals.map(te=>({playerId:te.playerId,teamId:te.teamId,assistPlayerId:te.assistPlayerId||"",minute:te.minute}))),_(!0)},Cu=()=>{Au()},ul=async()=>{if(!K||!re||!de){alert("Заповніть всі поля");return}if(re===de){alert("Виберіть різні команди");return}await h(q.id,K,re,de),A(!1),ne(""),ve(""),U("")},vp=F=>{const te=new Map;return F.forEach(pe=>{const ke=`${pe.playerId}|${pe.assistPlayerId||""}`,tt=te.get(ke)??{playerId:pe.playerId,assistPlayerId:pe.assistPlayerId,count:0,minutes:[]};tt.count++,pe.minute&&tt.minutes.push(pe.minute),te.set(ke,tt)}),Array.from(te.values())},dl=q_(q),Ru=new Map(dl.map(F=>[F.playerId,F])),Ei=F6(q),On=q.mvpPlayerId?Ru.get(q.mvpPlayerId):void 0,Io=F=>f(q.id,{mvpPlayerId:F}),Ln=DC(q),Xn=m.filter(F=>F.gameDayId===q.id),ku=async()=>{if(me.current){Le(!0);try{await T5(me.current,`futsal-${q.date}.png`,q.name)}catch(F){console.error("Share failed:",F),alert("Не вдалося створити картинку")}finally{Le(!1)}}};return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsxs("div",{children:[u.jsx(us,{style:{marginBottom:"8px"},children:q.name}),u.jsx(Q5,{children:new Date(q.date).toLocaleDateString("uk-UA",{weekday:"long",year:"numeric",month:"long",day:"numeric"})})]}),u.jsxs(W5,{children:[q.matches.length>0&&u.jsx(ae,{$variant:"secondary",onClick:ku,disabled:Ie,children:Ie?"⏳ Готуємо...":"📤 Поділитися"}),n&&!q.liveMatch&&u.jsx(ae,{onClick:()=>e(`/game-day/${q.id}/live`),children:"🔴 Live-режим"}),n&&u.jsx(ae,{$variant:"secondary",onClick:()=>A(!0),children:"🔄 Трансфер"}),u.jsx(ae,{$variant:"ghost",onClick:()=>e("/"),children:"← Назад"})]})]}),q.liveMatch&&u.jsxs(L5,{to:`/game-day/${q.id}/live`,children:[u.jsxs("span",{children:[u.jsx(O5,{})," Наживо: ",_e(q.liveMatch.team1Id)," ",u.jsxs("strong",{children:[q.liveMatch.score1,":",q.liveMatch.score2]})," ",_e(q.liveMatch.team2Id)]}),u.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),Ln.matches>0&&!jC(Ln)&&u.jsxs(F5,{role:"status",children:[u.jsxs("div",{children:[u.jsx("strong",{children:"⚠️ Неповний склад."})," ",Ln.incompleteMatches>0&&u.jsxs(u.Fragment,{children:["У ",Ln.incompleteMatches," з ",Ln.matches," матчів не записано жодного гравця"," ",Ln.missingTeamIds.map(F=>`«${_e(F)}»`).join(", "),"."," "]}),Ln.thinTeams.length>0&&u.jsxs(u.Fragment,{children:["Мало гравців у"," ",Ln.thinTeams.map(F=>`«${_e(F.teamId)}» (${F.players})`).join(", "),"."," "]}),u.jsx("span",{children:"Рейтинг і хімія цього дня рахуються наближено."})]}),n&&u.jsx(ae,{$size:"sm",onClick:()=>e(`/game-day/${q.id}/edit`),children:"✏️ Доповнити склад"})]}),u.jsxs(ge,{children:[u.jsx(je,{children:"🏆 Турнірна таблиця"}),be.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Немає даних"}),u.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{style:{width:"50px"},children:"#"}),u.jsx(ue,{children:"Команда"}),u.jsx(ue,{style:{textAlign:"center"},children:"І"}),u.jsx(ue,{style:{textAlign:"center"},children:"В"}),u.jsx(ue,{style:{textAlign:"center"},children:"Н"}),u.jsx(ue,{style:{textAlign:"center"},children:"П"}),u.jsx(ue,{style:{textAlign:"center"},children:"ЗГ"}),u.jsx(ue,{style:{textAlign:"center"},children:"ПГ"}),u.jsx(ue,{style:{textAlign:"center"},children:"РГ"}),u.jsx(ue,{style:{textAlign:"center"},children:"О"})]})}),u.jsx("tbody",{children:be.map((F,te)=>u.jsxs(Y5,{$rank:te+1,children:[u.jsx(ce,{style:{fontWeight:600},children:te+1}),u.jsx(ce,{children:u.jsx($m,{$color:F.teamColor,children:F.teamName})}),u.jsx(ce,{style:{textAlign:"center"},children:F.matchesPlayed}),u.jsx(ce,{style:{textAlign:"center",color:"#22c55e",fontWeight:600},children:F.wins}),u.jsx(ce,{style:{textAlign:"center"},children:F.draws}),u.jsx(ce,{style:{textAlign:"center",color:"#ef4444"},children:F.losses}),u.jsx(ce,{style:{textAlign:"center"},children:F.goalsFor}),u.jsx(ce,{style:{textAlign:"center"},children:F.goalsAgainst}),u.jsx(ce,{style:{textAlign:"center",fontWeight:600},children:F.goalDifference>0?`+${F.goalDifference}`:F.goalDifference}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(X5,{children:F.points})})]},F.teamId))})]})})]}),q.matches.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"🏅 MVP дня"}),u.jsxs(z5,{children:[u.jsx("div",{style:{flex:1,minWidth:"200px"},children:q.mvpPlayerId?u.jsxs(u.Fragment,{children:[u.jsx(U5,{children:dt(q.mvpPlayerId)}),On&&u.jsxs(G1,{children:["⚽ ",On.goals," · 🅰️ ",On.assists," · ",On.wins,"В ",On.draws,"Н ",On.losses,"П"]})]}):u.jsxs(G1,{children:["Ще не обрано",Ei&&u.jsxs(u.Fragment,{children:[" · за статистикою кандидат: ",u.jsx("strong",{children:dt(Ei)})]})]})}),n&&u.jsxs(Zt,{children:[u.jsxs(bn,{"aria-label":"MVP дня",value:q.mvpPlayerId||"",onChange:F=>Io(F.target.value),style:{minWidth:"200px"},children:[u.jsx("option",{value:"",children:"— не обрано —"}),dl.map(F=>u.jsxs("option",{value:F.playerId,children:[dt(F.playerId)," (⚽",F.goals," 🅰️",F.assists," · ",F.points," оч.)"]},F.playerId))]}),!q.mvpPlayerId&&Ei&&u.jsx(ae,{$size:"sm",onClick:()=>Io(Ei),children:"✓ Обрати кандидата"})]})]})]}),Xn.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"🎖️ Досягнення дня"}),u.jsx(B5,{children:Xn.map((F,te)=>{const pe=hf[F.achievementId];return u.jsxs(G5,{title:pe.description,children:[pe.icon," ",pe.title," — ",dt(F.playerId)]},te)})})]}),u.jsxs(ge,{children:[u.jsxs(fa,{style:{marginBottom:"20px"},children:[u.jsx(je,{style:{margin:0,flex:1},children:"⚽ Матчі"}),n&&!y&&u.jsx(ae,{onClick:()=>_(!0),children:"+ Додати матч"})]}),n&&y&&u.jsxs($5,{children:[u.jsx(je,{style:{fontSize:"16px",marginBottom:"20px"},children:I?"✏️ Редагування матчу":"🆕 Новий матч"}),u.jsxs(fa,{style:{marginBottom:"20px"},children:[u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsx(_t,{children:"Команда 1"}),u.jsx(bn,{value:x,onChange:F=>j(F.target.value),children:s.map(F=>u.jsx("option",{value:F.id,children:F.name},F.id))})]}),u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsx(_t,{children:"Команда 2"}),u.jsx(bn,{value:D,onChange:F=>N(F.target.value),children:Q().map(F=>u.jsx("option",{value:F.id,children:F.name},F.id))})]})]}),u.jsxs(fa,{style:{marginBottom:"20px"},children:[u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsxs(_t,{children:["Рахунок ",_e(x)]}),u.jsx(W1,{type:"text",inputMode:"numeric",value:E,onChange:F=>{const te=F.target.value;(te===""||/^\d+$/.test(te))&&v(te)},onBlur:()=>{E===""&&v("0")}}),Fe&&u.jsxs(H1,{children:["Голів (",Lt,") більше ніж рахунок (",Be,")"]})]}),u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsxs(_t,{children:["Рахунок ",_e(D)]}),u.jsx(W1,{type:"text",inputMode:"numeric",value:T,onChange:F=>{const te=F.target.value;(te===""||/^\d+$/.test(te))&&C(te)},onBlur:()=>{T===""&&C("0")}}),ht&&u.jsxs(H1,{children:["Голів (",Ge,") більше ніж рахунок (",Xe,")"]})]})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"Голи та асисти (необов'язково)"}),u.jsxs(Zt,{children:[u.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>wi(x),children:["⚽ + ",_e(x)]}),u.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>wi(D),children:["⚽ + ",_e(D)]})]})]}),k.map((F,te)=>{const pe=Ht(F.teamId);return u.jsxs(N5,{children:[u.jsx(Y_,{$color:Ue(F.teamId),children:_e(F.teamId)}),u.jsx(bn,{"aria-label":"Автор голу",value:F.playerId,onChange:ke=>cl(te,"playerId",ke.target.value),style:{flex:1,minWidth:"140px"},children:pe.map(ke=>u.jsxs("option",{value:ke.id,children:["⚽ ",ke.name]},ke.id))}),u.jsx(V5,{children:"пас"}),u.jsxs(bn,{"aria-label":"Асистент",value:F.assistPlayerId,onChange:ke=>cl(te,"assistPlayerId",ke.target.value),style:{flex:1,minWidth:"140px"},children:[u.jsx("option",{value:"",children:"— без асиста —"}),pe.filter(ke=>ke.id!==F.playerId).map(ke=>u.jsxs("option",{value:ke.id,children:["🅰️ ",ke.name]},ke.id))]}),u.jsx(K5,{children:u.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>yp(te),children:"✕"})})]},te)}),u.jsxs(Zt,{style:{marginTop:"20px"},children:[u.jsx(ae,{onClick:Ii,disabled:kt,children:I?"✓ Зберегти":"+ Додати"}),u.jsx(ae,{$variant:"ghost",onClick:Cu,children:"Скасувати"})]})]}),q.matches.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Ще немає матчів"}),u.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):q.matches.map((F,te)=>u.jsxs(P5,{$index:te,children:[u.jsxs(C5,{children:["Матч #",te+1]}),u.jsxs(R5,{children:[u.jsxs(k5,{children:[u.jsx($m,{$color:Ue(F.team1Id),children:_e(F.team1Id)}),u.jsxs(b5,{children:[F.score1,u.jsx(A5,{children:":"}),F.score2]}),u.jsx($m,{$color:Ue(F.team2Id),children:_e(F.team2Id)})]}),n&&u.jsxs(Zt,{children:[u.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Pu(F),disabled:I===F.id,children:"✎ Редагувати"}),u.jsx(ae,{$variant:"danger",$size:"sm",onClick:async()=>{window.confirm("Видалити цей матч?")&&await l(q.id,F.id)},children:"✕"})]})]}),F.goals.length>0&&u.jsxs(D5,{children:[u.jsx("strong",{children:"Голи: "}),vp(F.goals).map((pe,ke,tt)=>u.jsxs(j5,{children:[dt(pe.playerId),pe.count>1&&` ×${pe.count}`,pe.assistPlayerId&&u.jsxs(B1,{children:[" (🅰️ ",dt(pe.assistPlayerId),")"]}),pe.minutes.length>0&&u.jsxs(B1,{children:[" ",pe.minutes.map(kr=>`${kr}'`).join(", ")]}),ke<tt.length-1&&", "]},ke))]})]},F.id))]}),q.matches.length>0&&u.jsx("div",{style:{position:"fixed",left:-2e4,top:0,pointerEvents:"none"},"aria-hidden":"true",children:u.jsx($C,{ref:me,gameDay:q,standings:be,dayStats:dl,achievements:Xn,players:i,teams:s})}),n&&S&&u.jsx(H5,{onClick:()=>A(!1),children:u.jsxs(q5,{onClick:F=>F.stopPropagation(),children:[u.jsx(je,{children:"🔄 Трансфер гравця"}),u.jsxs(At,{children:[u.jsx(_t,{children:"Гравець"}),u.jsxs(bn,{value:K,onChange:F=>ne(F.target.value),children:[u.jsx("option",{value:"",children:"Виберіть гравця"}),q.playerTeamAssignments.map(F=>{const te=i.find(ke=>ke.id===F.playerId),pe=s.find(ke=>ke.id===F.teamId);return u.jsxs("option",{value:F.playerId,children:[te==null?void 0:te.name," (",pe==null?void 0:pe.name,")"]},F.playerId)})]})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"З команди"}),u.jsx(bn,{value:re,disabled:!0,style:{opacity:.7},children:u.jsx("option",{value:"",children:re?_e(re):"Автоматично"})})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"До команди"}),u.jsxs(bn,{value:de,onChange:F=>U(F.target.value),disabled:!re,children:[u.jsx("option",{value:"",children:"Виберіть команду"}),B().map(F=>u.jsx("option",{value:F.id,children:F.name},F.id))]})]}),u.jsxs(Zt,{children:[u.jsx(ae,{onClick:ul,disabled:!de,children:"✓ Трансфер"}),u.jsx(ae,{$variant:"ghost",onClick:()=>A(!1),children:"Скасувати"})]})]})})]})},Z5=$(Jr)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,ri=({playerId:t,children:e})=>u.jsx(Z5,{to:`/players/${t}`,children:e}),e9=Wt`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,t9=$(ge)`
  animation: ${e9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,n9=$.div`
  width: 36px;
  height: 36px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: white;
  text-transform: uppercase;
  flex-shrink: 0;
`,r9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,s9=$.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,i9=$.span`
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
`,o9=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,a9=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=nn(),{isAdmin:s}=cs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState(null),[f,m]=V.useState(""),y=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),l(""),o(!1)},_=(w,x)=>{h(w),m(x)},S=async w=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(w,{name:f.trim()}),h(null),m("")},A=async w=>{window.confirm("Видалити цього гравця?")&&await r(w)},I=w=>w.split(" ").map(x=>x[0]).join("").slice(0,2);return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[u.jsx(us,{style:{margin:0},children:"Гравці"}),u.jsx(i9,{children:t.length})]}),s&&u.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&u.jsxs(t9,{children:[u.jsx(je,{children:"👤 Новий гравець"}),u.jsxs(At,{children:[u.jsx(_t,{children:"Імʼя гравця"}),u.jsx(Hr,{type:"text",value:a,onChange:w=>l(w.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:w=>w.key==="Enter"&&y(),autoFocus:!0})]}),u.jsxs(Zt,{children:[u.jsx(ae,{onClick:y,children:"Додати"}),u.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),u.jsx(ge,{children:t.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Ще немає гравців"}),u.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{style:{width:"50px"},children:"#"}),u.jsx(ue,{children:"Гравець"}),s&&u.jsx(ue,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),u.jsx("tbody",{children:t.map((w,x)=>u.jsxs(xi,{children:[u.jsx(ce,{children:u.jsx(o9,{children:x+1})}),u.jsx(ce,{children:d===w.id?u.jsx(Hr,{type:"text",value:f,onChange:j=>m(j.target.value),onKeyPress:j=>j.key==="Enter"&&S(w.id),autoFocus:!0,style:{maxWidth:"300px"}}):u.jsxs(r9,{children:[u.jsx(n9,{children:I(w.name)}),u.jsx(s9,{children:u.jsx(ri,{playerId:w.id,children:w.name})})]})}),s&&u.jsx(ce,{style:{textAlign:"right"},children:u.jsx(Zt,{style:{justifyContent:"flex-end"},children:d===w.id?u.jsxs(u.Fragment,{children:[u.jsx(ae,{$size:"sm",onClick:()=>S(w.id),children:"✓ Зберегти"}),u.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):u.jsxs(u.Fragment,{children:[u.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>_(w.id,w.name),children:"✎"}),u.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>A(w.id),children:"✕"})]})})})]},w.id))})]})})})]})},l9=Wt`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,c9=$(ge)`
  animation: ${l9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,u9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,q1=$.input`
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
    box-shadow: 0 0 0 3px ${({theme:t})=>t.colors.primaryLight};
  }

  &::-webkit-color-swatch-wrapper {
    padding: 4px;
  }
  
  &::-webkit-color-swatch {
    border: none;
    border-radius: 4px;
  }
`,d9=$.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: white;
  font-weight: 600;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.3);
`,h9=$.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: white;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  box-shadow: 0 2px 8px ${({$color:t})=>`${t}40`};
`,f9=$.span`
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
`,p9=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,m9=$.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,g9=$.button`
  width: 32px;
  height: 32px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({$color:t})=>t};
  border: 3px solid ${({$isSelected:t})=>t?"white":"transparent"};
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  box-shadow: ${({$isSelected:t})=>t?"0 0 0 2px rgba(34, 197, 94, 0.5)":"none"};
  
  &:hover {
    transform: scale(1.1);
  }
`,y9=["#ef4444","#f97316","#f59e0b","#22c55e","#10b981","#06b6d4","#3b82f6","#6366f1","#8b5cf6","#ec4899","#64748b","#1e293b"],v9=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=nn(),{isAdmin:s}=cs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState("#3b82f6"),[f,m]=V.useState(null),[y,_]=V.useState(""),[S,A]=V.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),l(""),h("#3b82f6"),o(!1)},w=(D,N,E)=>{m(D),_(N),A(E)},x=async D=>{if(!y.trim()){alert("Введіть назву команди");return}await n(D,{name:y.trim(),color:S}),m(null),_(""),A("")},j=async D=>{window.confirm("Видалити цю команду?")&&await r(D)};return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[u.jsx(us,{style:{margin:0},children:"Команди"}),u.jsx(f9,{children:t.length})]}),s&&u.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&u.jsxs(c9,{children:[u.jsx(je,{children:"🏆 Нова команда"}),u.jsxs(At,{children:[u.jsx(_t,{children:"Назва команди"}),u.jsx(Hr,{type:"text",value:a,onChange:D=>l(D.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"Колір команди"}),u.jsxs(u9,{children:[u.jsx(q1,{type:"color",value:d,onChange:D=>h(D.target.value)}),u.jsx(d9,{$color:d,children:a||"Нова команда"})]}),u.jsx(m9,{children:y9.map(D=>u.jsx(g9,{$color:D,$isSelected:d===D,onClick:()=>h(D),type:"button"},D))})]}),u.jsxs(Zt,{children:[u.jsx(ae,{onClick:I,children:"Створити команду"}),u.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),u.jsx(ge,{children:t.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Ще немає команд"}),u.jsx("p",{children:"Створіть команди для проведення матчів"})]}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{style:{width:"50px"},children:"#"}),u.jsx(ue,{children:"Команда"}),s&&u.jsx(ue,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),u.jsx("tbody",{children:t.map((D,N)=>u.jsxs(xi,{children:[u.jsx(ce,{children:u.jsx(p9,{children:N+1})}),u.jsx(ce,{children:f===D.id?u.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[u.jsx(Hr,{type:"text",value:y,onChange:E=>_(E.target.value),style:{maxWidth:"200px"}}),u.jsx(q1,{type:"color",value:S,onChange:E=>A(E.target.value),style:{width:"48px",height:"40px"}})]}):u.jsx(h9,{$color:D.color,children:D.name})}),s&&u.jsx(ce,{style:{textAlign:"right"},children:u.jsx(Zt,{style:{justifyContent:"flex-end"},children:f===D.id?u.jsxs(u.Fragment,{children:[u.jsx(ae,{$size:"sm",onClick:()=>x(D.id),children:"✓ Зберегти"}),u.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):u.jsxs(u.Fragment,{children:[u.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>w(D.id,D.name,D.color),children:"✎"}),u.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>j(D.id),children:"✕"})]})})})]},D.id))})]})})})]})},_9=$.label`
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
`,K1=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Z_=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=nn();if(t.length===0)return null;const r=t.find(s=>s.id===e);return u.jsxs(_9,{title:r?`${K1(r.startDate)} — ${K1(r.endDate)}`:"Уся історія",children:["📅 Сезон",u.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[u.jsx("option",{value:"",children:"Весь час"}),t.map(s=>u.jsx("option",{value:s.id,children:s.name},s.id))]})]})},x9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,w9=$.div`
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
`,I9=({awards:t,title:e,playerName:n})=>t.length===0?null:u.jsxs(ge,{children:[u.jsx(je,{children:e}),u.jsx(x9,{children:t.map(r=>u.jsxs(w9,{children:[u.jsxs("div",{className:"head",children:[u.jsx("span",{className:"icon",children:r.icon}),r.title]}),u.jsx("div",{className:"names",children:r.winners.map((s,i)=>u.jsxs(sn.Fragment,{children:[i>0&&", ",s.map((o,a)=>u.jsxs(sn.Fragment,{children:[a>0&&" + ",u.jsx(ri,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),u.jsx("div",{className:"value",children:r.value})]},r.id))})]}),Cy=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,No=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},Q1=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},E9=(t,e,n,r)=>{const s=e.filter(x=>x.totalMatches>0);if(s.length===0)return[];const i=[],o=x=>x.map(j=>[j.playerId]),a=No(s,x=>x.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${Q1(a[0].totalGoals,"гол","голи","голів")}`});const l=No(s,x=>x.totalAssists);l.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(l),value:`${l[0].totalAssists} ${Q1(l[0].totalAssists,"асист","асисти","асистів")}`});const d=No(s,x=>x.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(x=>x.totalMatches)),f=s.filter(x=>x.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=No(f,x=>x.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const y=No(s,x=>x.gameDaysPlayed);y.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(y),value:`${y[0].gameDaysPlayed} з ${t.filter(x=>x.matches.length>0).length} днів`});const _=No(s,x=>x.cleanSheets);_.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(_),value:`${_[0].cleanSheets} сухих матчів`});const[S]=bC(n,5);S&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[S.a,S.b]],value:`${Math.round(zr(S.record)*100)}% перемог разом (${S.record.matches} матчів)`});const A=new Set(t.map(x=>x.id));let I=0,w=[];return Object.entries(r.history).forEach(([x,j])=>{const D=j.findIndex(T=>A.has(T.gameDayId));if(D<0)return;let N=D;j.forEach((T,C)=>A.has(T.gameDayId)&&(N=C));const E=D>0?j[D-1].rating:Bn,v=j[N].rating-E;v>I?(I=v,w=[x]):v===I&&v>0&&w.push(x)}),w.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:w.map(x=>[x]),value:`+${I} рейтингу`}),i},e0=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=nn(),i=n.find(h=>h.id===r)??null,o=V.useMemo(()=>Cy(t,i),[t,i]),a=V.useMemo(()=>xC(e,o),[e,o]),l=V.useMemo(()=>i?EC(o):s,[i,o,s]),d=V.useMemo(()=>TC(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:l,careerElo:s,chemistry:d}},T9=Wt`
  0%, 100% { box-shadow: 0 0 0 0 rgba(34, 197, 94, 0.4); }
  50% { box-shadow: 0 0 0 8px rgba(34, 197, 94, 0); }
`,S9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Fn=$.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,b9=$.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 700;
  font-size: 13px;
  
  ${({$rank:t,theme:e})=>t===1?`
      background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
      color: #78350f;
      box-shadow: 0 2px 8px rgba(251, 191, 36, 0.4);
    `:t===2?`
      background: linear-gradient(135deg, #d1d5db 0%, #9ca3af 100%);
      color: #1f2937;
    `:t===3?`
      background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
      color: white;
    `:`
      background: ${e.colors.backgroundSecondary};
      color: ${e.colors.text.secondary};
    `}
`,A9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,P9=$.div`
  width: 40px;
  height: 40px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  font-size: 14px;
  color: white;
  text-transform: uppercase;
  flex-shrink: 0;
  
  ${({$rank:t})=>t===1&&Wn`
    animation: ${T9} 2s ease-in-out infinite;
  `}
`,C9=$.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,R9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Vo=$.div`
  background: ${({theme:t,$variant:e})=>e==="primary"?t.colors.gradients.primary:t.colors.surface};
  border: 1px solid ${({theme:t,$variant:e})=>e==="primary"?"transparent":t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  text-align: center;
  
  ${({$variant:t})=>t==="primary"&&`
    box-shadow: 0 4px 20px rgba(34, 197, 94, 0.3);
  `}
  
  .stat-icon {
    font-size: 24px;
    margin-bottom: ${({theme:t})=>t.spacing.xs};
  }
  
  .stat-value {
    font-size: 28px;
    font-weight: 800;
    font-family: ${({theme:t})=>t.typography.heading};
    color: ${({$variant:t,theme:e})=>t==="primary"?"white":e.colors.text.primary};
    line-height: 1;
  }
  
  .stat-label {
    font-size: 11px;
    color: ${({$variant:t,theme:e})=>t==="primary"?"rgba(255,255,255,0.9)":e.colors.text.secondary};
    text-transform: uppercase;
    letter-spacing: 0.05em;
    margin-top: ${({theme:t})=>t.spacing.xs};
  }
`,Y1=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,k9=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,vd=$.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all ${({theme:t})=>t.transitions.fast};
  font-family: ${({theme:t})=>t.typography.heading};
  
  background: ${({$active:t,theme:e})=>t?e.colors.primary:"transparent"};
  color: ${({$active:t,theme:e})=>t?"white":e.colors.text.secondary};
  
  &:hover {
    background: ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.surfaceHover};
  }
`,D9=$.div`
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
`,j9=$.div`
  display: flex;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
`,Nm=$.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,_d=$.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 4px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  background: ${({$value:t})=>t>=1?"rgba(34, 197, 94, 0.2)":t>=.5?"rgba(59, 130, 246, 0.2)":"rgba(100, 116, 139, 0.2)"};
  color: ${({$value:t})=>t>=1?"#22c55e":t>=.5?"#3b82f6":"#94a3b8"};
`,$9=()=>{const{teams:t,players:e}=nn(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=e0(),l=V.useMemo(()=>E9(r,s,a,o),[r,s,a,o]),d=v=>{var T;return((T=e.find(C=>C.id===v))==null?void 0:T.name)??"?"},[h,f]=V.useState("rating"),m=v=>i.ratings[v],y=v=>{var T;return((T=t.find(C=>C.id===v))==null?void 0:T.name)||"?"},_=v=>{var T;return((T=t.find(C=>C.id===v))==null?void 0:T.color)||"#64748b"},S=s.filter(v=>v.totalMatches>0||v.totalGoals>0),A=h==="rating"?[...S].sort((v,T)=>{var C,k;return(((C=m(T.playerId))==null?void 0:C.rating)??0)-(((k=m(v.playerId))==null?void 0:k.rating)??0)}):S,I=v=>v.split(" ").map(T=>T[0]).join("").slice(0,2),w=S.reduce((v,T)=>v+T.totalGoals,0),x=S.reduce((v,T)=>v+T.totalAssists,0),j=S.reduce((v,T)=>v+T.totalMatches,0),D=S.length,N=S.length>0?Math.round(S.reduce((v,T)=>v+T.winRate,0)/S.length):0,E=S.reduce((v,T)=>v+T.cleanSheets,0);return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsx(us,{style:{margin:0},children:"Статистика гравців"}),u.jsx(Z_,{})]}),u.jsx(I9,{awards:l,title:n?`🏆 Нагороди сезону «${n.name}»`:"🏆 Нагороди за весь час",playerName:d}),S.length>0&&u.jsxs(R9,{children:[u.jsxs(Vo,{$variant:"primary",children:[u.jsx("div",{className:"stat-icon",children:"⚽"}),u.jsx("div",{className:"stat-value",children:w}),u.jsx("div",{className:"stat-label",children:"Голів"})]}),u.jsxs(Vo,{children:[u.jsx("div",{className:"stat-icon",children:"🅰️"}),u.jsx("div",{className:"stat-value",children:x}),u.jsx("div",{className:"stat-label",children:"Асистів"})]}),u.jsxs(Vo,{children:[u.jsx("div",{className:"stat-icon",children:"🏆"}),u.jsx("div",{className:"stat-value",children:j}),u.jsx("div",{className:"stat-label",children:"Ігор"})]}),u.jsxs(Vo,{children:[u.jsx("div",{className:"stat-icon",children:"👥"}),u.jsx("div",{className:"stat-value",children:D}),u.jsx("div",{className:"stat-label",children:"Гравців"})]}),u.jsxs(Vo,{children:[u.jsx("div",{className:"stat-icon",children:"📈"}),u.jsxs("div",{className:"stat-value",children:[N,"%"]}),u.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),u.jsxs(Vo,{children:[u.jsx("div",{className:"stat-icon",children:"🧤"}),u.jsx("div",{className:"stat-value",children:E}),u.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),u.jsxs(ge,{children:[u.jsxs(k9,{children:[u.jsx(vd,{$active:h==="rating",onClick:()=>f("rating"),children:"⭐ Рейтинг"}),u.jsx(vd,{$active:h==="goals",onClick:()=>f("goals"),children:"⚽ Голи"}),u.jsx(vd,{$active:h==="results",onClick:()=>f("results"),children:"🏆 Результати"}),u.jsx(vd,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:"📊 Коефіцієнти"})]}),S.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Ще немає статистики"}),u.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{style:{width:"50px"},children:"#"}),u.jsx(ue,{children:"Гравець"}),h==="rating"&&u.jsxs(u.Fragment,{children:[u.jsx(ue,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"⭐ Рейтинг"}),u.jsx(ue,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),u.jsx(ue,{style:{textAlign:"center"},children:"Пік"}),u.jsx(ue,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&u.jsxs(u.Fragment,{children:[u.jsx(ue,{style:{textAlign:"center"},children:"⚽ Голи"}),u.jsx(ue,{style:{textAlign:"center"},children:"🅰️ Асисти"}),u.jsx(ue,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),u.jsx(ue,{style:{textAlign:"center"},children:"Ігор"}),u.jsx(ue,{style:{textAlign:"center"},children:"Голів/гра"}),u.jsx(ue,{children:"По командах"})]}),h==="results"&&u.jsxs(u.Fragment,{children:[u.jsx(ue,{style:{textAlign:"center"},children:"В/Н/П"}),u.jsx(ue,{style:{textAlign:"center"},children:"Вінрейт"}),u.jsx(ue,{style:{textAlign:"center"},children:"Очки"}),u.jsx(ue,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&u.jsxs(u.Fragment,{children:[u.jsx(ue,{style:{textAlign:"center"},children:"Г/гра"}),u.jsx(ue,{style:{textAlign:"center"},children:"Г/день"}),u.jsx(ue,{style:{textAlign:"center"},children:"Оч/гра"}),u.jsx(ue,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),u.jsx("tbody",{children:A.map((v,T)=>u.jsxs(xi,{children:[u.jsx(ce,{children:u.jsx(b9,{$rank:T+1,children:T+1})}),u.jsx(ce,{children:u.jsxs(A9,{children:[u.jsx(P9,{$rank:T+1,children:I(v.playerName)}),u.jsxs("div",{children:[u.jsx(C9,{children:u.jsx(ri,{playerId:v.playerId,children:v.playerName})}),u.jsxs("div",{style:{fontSize:"12px",color:"#64748b"},children:[v.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const C=m(v.playerId);return C?u.jsxs(u.Fragment,{children:[u.jsxs(ce,{style:{textAlign:"center"},children:[u.jsx(Fn,{$variant:"goals",children:C.rating}),C.provisional&&u.jsx("div",{style:{fontSize:"11px",color:"#64748b"},title:"Мало матчів, рейтинг ще калібрується",children:"калібрування"})]}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$size:"sm",$variant:C.lastChange>0?"wins":C.lastChange<0?"losses":"default",children:C.lastChange>0?`▲ ${C.lastChange}`:C.lastChange<0?`▼ ${-C.lastChange}`:"—"})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$size:"sm",children:C.peak})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$variant:"matches",$size:"sm",children:v.totalMatches})})]}):u.jsxs(u.Fragment,{children:[u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Y1,{children:"—"})}),u.jsx(ce,{}),u.jsx(ce,{}),u.jsx(ce,{style:{textAlign:"center"},children:v.totalMatches})]})})(),h==="goals"&&u.jsxs(u.Fragment,{children:[u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$variant:"goals",children:v.totalGoals})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{children:v.totalAssists})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$variant:"wins",children:v.goalContributions})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$variant:"matches",children:v.totalMatches})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(_d,{$value:v.goalsPerMatch,children:v.goalsPerMatch.toFixed(2)})}),u.jsx(ce,{children:u.jsx(S9,{children:Object.entries(v.goalsByTeam).length>0?Object.entries(v.goalsByTeam).map(([C,k])=>u.jsxs(Y_,{$color:_(C),children:[y(C),": ",k]},C)):u.jsx(Y1,{children:"—"})})})]}),h==="results"&&u.jsxs(u.Fragment,{children:[u.jsx(ce,{style:{textAlign:"center"},children:u.jsxs(j9,{children:[u.jsxs(Nm,{$type:"win",children:[v.wins,"В"]}),u.jsxs(Nm,{$type:"draw",children:[v.draws,"Н"]}),u.jsxs(Nm,{$type:"loss",children:[v.losses,"П"]})]})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsxs("div",{children:[u.jsxs(Fn,{$variant:v.winRate>=50?"wins":"default",$size:"sm",children:[v.winRate,"%"]}),u.jsx(D9,{$value:v.winRate,$color:v.winRate>=50?"#22c55e":"#64748b"})]})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{$variant:"goals",children:v.points})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(Fn,{children:v.cleanSheets})})]}),h==="coefficients"&&u.jsxs(u.Fragment,{children:[u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(_d,{$value:v.goalsPerMatch,children:v.goalsPerMatch.toFixed(2)})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(_d,{$value:v.goalsPerGameDay,children:v.goalsPerGameDay.toFixed(2)})}),u.jsx(ce,{style:{textAlign:"center"},children:u.jsx(_d,{$value:v.pointsPerMatch,children:v.pointsPerMatch.toFixed(2)})}),u.jsxs(ce,{style:{textAlign:"center"},children:[u.jsxs(Fn,{$variant:v.goalDifference>0?"wins":v.goalDifference<0?"losses":"default",children:[v.goalDifference>0?"+":"",v.goalDifference]}),u.jsxs("div",{style:{fontSize:"11px",color:"#64748b"},children:[v.teamGoalsFor,":",v.teamGoalsAgainst]})]})]})]},v.playerId))})]})})]})]})},N9=[3,5,10],V9=$.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,M9=$.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,O9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,L9=$.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,F9=$.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,z9=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,U9=$.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,B9=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,G9=$.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,W9=$.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,H9=$.th`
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
`,q9=(t,e)=>{const n=Math.max(-1,Math.min(1,(t-e)/.3));return n>=0?`rgba(34, 197, 94, ${.15+.7*n})`:`rgba(239, 68, 68, ${.15+.7*-n})`},Vm=$.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({theme:t})=>t.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,K9=$.div`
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
    background: linear-gradient(90deg, rgba(239, 68, 68, 0.85), rgba(148, 163, 184, 0.2), rgba(34, 197, 94, 0.85));
  }
`,X1=t=>`${Math.round(t*100)}%`,Q9=()=>{const{players:t}=nn(),{chemistry:e,playerStats:n}=e0(),[r,s]=V.useState(3),i=m=>{var y;return((y=t.find(_=>_.id===m))==null?void 0:y.name)??"?"},o=V.useMemo(()=>bC(e,r),[e,r]),a=o.slice(0,5),l=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(m=>m.totalMatches>0).sort((m,y)=>y.totalMatches-m.totalMatches).map(m=>m.playerId),h=wC(n),f=m=>u.jsxs(L9,{children:[u.jsxs(F9,{children:[u.jsx(ri,{playerId:m.a,children:i(m.a)})," + ",u.jsx(ri,{playerId:m.b,children:i(m.b)}),u.jsxs(z9,{children:[m.record.matches," матчів разом · ",m.record.wins,"В ",m.record.draws,"Н ",m.record.losses,"П"]})]}),u.jsx(U9,{$value:zr(m.record)-h+.5,title:"Відсоток перемог разом",children:X1(zr(m.record))})]},`${m.a}-${m.b}`);return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsx(us,{style:{margin:0},children:"🧪 Хімія"}),u.jsx(Z_,{})]}),u.jsx(ge,{children:u.jsxs(V9,{children:["Мінімум матчів разом:",N9.map(m=>u.jsxs(M9,{$active:r===m,onClick:()=>s(m),children:[m,"+"]},m))]})}),o.length===0?u.jsx(ge,{children:u.jsxs(ln,{children:[u.jsx("p",{children:"Замало даних"}),u.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):u.jsxs(O9,{children:[u.jsxs(ge,{children:[u.jsx(je,{children:"💚 Найкращі зв'язки"}),a.map(f)]}),l.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"💔 Не складається"}),l.map(f)]})]}),d.length>1&&u.jsxs(ge,{children:[u.jsx(je,{children:"🗺️ Карта: % перемог разом"}),u.jsx(B9,{children:u.jsxs(G9,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx("th",{}),d.map(m=>u.jsx(H9,{children:u.jsx("span",{children:i(m)})},m))]})}),u.jsx("tbody",{children:d.map(m=>u.jsxs("tr",{children:[u.jsx(W9,{children:u.jsx(ri,{playerId:m,children:i(m)})}),d.map(y=>{var S;if(m===y)return u.jsx(Vm,{},y);const _=(S=SC(e,m,y))==null?void 0:S.together;return!_||_.matches<r?u.jsx(Vm,{title:`${i(m)} + ${i(y)}: ${(_==null?void 0:_.matches)??0} матчів`,children:"·"},y):u.jsx(Vm,{$bg:q9(zr(_),h),title:`${i(m)} + ${i(y)}: ${_.wins}В ${_.draws}Н ${_.losses}П (${_.matches} матчів)`,children:Math.round(zr(_)*100)},y)})]},m))})]})}),u.jsxs(K9,{children:["гірше ",u.jsx("span",{className:"bar"})," краще · середнє по лізі ",X1(h)," · «·» — менше ",r," ","матчів разом"]})]})]})},vt={line:"#22c55e",goals:"#16a34a",assists:"#3b82f6",grid:"#2d3d4f",axisText:"#94a3b8",surface:"#1c2632"},zC=(t=600)=>{const e=V.useRef(null),[n,r]=V.useState(t);return V.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var l;const a=(l=o[0])==null?void 0:l.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},UC=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},gf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),BC=$.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,GC=$.div`
  position: absolute;
  left: ${({$x:t})=>t}px;
  top: ${({$y:t})=>t}px;
  transform: translate(${({$flip:t})=>t?"calc(-100% - 12px)":"12px"}, -50%);
  pointer-events: none;
  background: ${({theme:t})=>t.colors.surfaceElevated};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  box-shadow: ${({theme:t})=>t.shadows.md};
  padding: 8px 10px;
  font-size: 12px;
  line-height: 1.5;
  color: ${({theme:t})=>t.colors.text.primary};
  white-space: nowrap;
  z-index: 2;

  .muted {
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,xd=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,Y9=$.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,Mm=200,In={top:16,right:44,bottom:26,left:40},X9=({points:t})=>{const{ref:e,width:n}=zC(),[r,s]=V.useState(null),i=[{gameDayId:"start",date:"",rating:Bn},...t],o=i.map(x=>x.rating),a=UC(Math.min(...o),Math.max(...o)),l=a[0],d=a[a.length-1],h=Math.max(n-In.left-In.right,10),f=Mm-In.top-In.bottom,m=x=>In.left+(i.length===1?h/2:x/(i.length-1)*h),y=x=>In.top+f-(x-l)/(d-l||1)*f,_=i.map((x,j)=>`${j===0?"M":"L"}${m(j)},${y(x.rating)}`).join(" "),S=`${_} L${m(i.length-1)},${y(l)} L${m(0)},${y(l)} Z`,A=x=>{const j=x.currentTarget.getBoundingClientRect(),D=x.clientX-j.left,N=Math.round(D/j.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,N)))},I=i[i.length-1],w=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return u.jsxs(BC,{ref:e,children:[u.jsxs("svg",{width:n,height:Mm,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(x=>u.jsxs("g",{children:[u.jsx("line",{x1:In.left,x2:In.left+h,y1:y(x),y2:y(x),stroke:vt.grid,strokeWidth:1}),u.jsx("text",{x:In.left-8,y:y(x),dy:"0.32em",textAnchor:"end",fontSize:11,fill:vt.axisText,children:x})]},x)),i.map((x,j)=>j>0&&(j-1)%w===0?u.jsx("text",{x:m(j),y:Mm-6,textAnchor:"middle",fontSize:11,fill:vt.axisText,children:gf(x.date)},x.gameDayId):null),u.jsx("path",{d:S,fill:vt.line,opacity:.1}),u.jsx("path",{d:_,fill:"none",stroke:vt.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),u.jsx("circle",{cx:m(i.length-1),cy:y(I.rating),r:5,fill:vt.line,stroke:vt.surface,strokeWidth:2}),u.jsx("text",{x:m(i.length-1)+10,y:y(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#f8fafc",children:I.rating}),r!==null&&u.jsxs("g",{pointerEvents:"none",children:[u.jsx("line",{x1:m(r),x2:m(r),y1:In.top,y2:In.top+f,stroke:vt.axisText,strokeWidth:1}),u.jsx("circle",{cx:m(r),cy:y(i[r].rating),r:5,fill:vt.line,stroke:vt.surface,strokeWidth:2})]}),u.jsx("rect",{x:In.left,y:In.top,width:h,height:f,fill:"transparent",onPointerMove:A,onPointerDown:A,onPointerLeave:()=>s(null)})]}),r!==null&&u.jsxs(GC,{$x:m(r),$y:y(i[r].rating),$flip:m(r)>n*.6,children:[u.jsx("div",{className:"muted",children:r===0?"Старт":gf(i[r].date)}),u.jsxs("div",{children:[u.jsx("strong",{children:i[r].rating}),r>0&&u.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},Om=180,Zn={top:16,right:8,bottom:26,left:32},J9=2,J1=4,Z1=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},Z9=({days:t})=>{const{ref:e,width:n}=zC(),[r,s]=V.useState(null),i=Math.max(1,...t.map(A=>A.goals+A.assists)),o=UC(0,i,3),a=o[o.length-1],l=Math.max(n-Zn.left-Zn.right,10),d=Om-Zn.top-Zn.bottom,h=l/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=A=>Zn.left+h*A+h/2,y=A=>A/a*d,_=Zn.top+d,S=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(l/60))));return u.jsxs(BC,{ref:e,children:[u.jsxs(Y9,{children:[u.jsxs("span",{children:[u.jsx(xd,{$color:vt.goals}),"Голи"]}),u.jsxs("span",{children:[u.jsx(xd,{$color:vt.assists}),"Асисти"]})]}),u.jsxs("svg",{width:n,height:Om,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(A=>u.jsxs("g",{children:[u.jsx("line",{x1:Zn.left,x2:Zn.left+l,y1:_-y(A),y2:_-y(A),stroke:vt.grid,strokeWidth:1}),u.jsx("text",{x:Zn.left-8,y:_-y(A),dy:"0.32em",textAnchor:"end",fontSize:11,fill:vt.axisText,children:A})]},A)),t.map((A,I)=>{const w=m(I)-f/2,x=y(A.goals),j=y(A.assists),D=A.assists===0;return u.jsxs("g",{opacity:r===null||r===I?1:.5,children:[x>0&&(D?u.jsx("path",{d:Z1(w,_-x,f,x,J1),fill:vt.goals}):u.jsx("rect",{x:w,y:_-x,width:f,height:x,fill:vt.goals})),j>0&&u.jsx("path",{d:Z1(w,_-x-j-(x>0?J9:0),f,j,J1),fill:vt.assists}),I%S===0&&u.jsx("text",{x:m(I),y:Om-6,textAnchor:"middle",fontSize:11,fill:vt.axisText,children:gf(A.date)}),u.jsx("rect",{x:Zn.left+h*I,y:Zn.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},A.gameDayId)})]}),r!==null&&u.jsxs(GC,{$x:m(r),$y:_-y(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[u.jsx("div",{className:"muted",children:gf(t[r].date)}),u.jsxs("div",{children:[u.jsx(xd,{$color:vt.goals}),"Голи: ",u.jsx("strong",{children:t[r].goals})]}),u.jsxs("div",{children:[u.jsx(xd,{$color:vt.assists}),"Асисти: ",u.jsx("strong",{children:t[r].assists})]})]})]})},wd=3,ez=$(ge)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,tz=$.div`
  width: 72px;
  height: 72px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.gradients.primary};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 26px;
  font-weight: 800;
  color: white;
  text-transform: uppercase;
  flex-shrink: 0;
`,nz=$.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,rz=$.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,sz=$.div`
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
`,iz=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Es=$.div`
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
`,oz=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,az=$.span`
  width: 30px;
  height: 30px;
  border-radius: 8px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 13px;
  font-weight: 800;
  color: white;
  background: ${({$r:t,theme:e})=>t==="W"?e.colors.success:t==="L"?e.colors.error:e.colors.text.disabled};
`,eE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,lz=$.div`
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
`,Id=$.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,cz=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,uz=$.div`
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
`,Ed=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,dz=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Td=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),hz=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,fz=()=>{const{id:t=""}=$f(),e=_o(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:l}=nn(),d=n.find(P=>P.id===t),h=l().find(P=>P.playerId===t),f=i.ratings[t],m=i.history[t]??[],y=P=>{var R;return((R=n.find(J=>J.id===P))==null?void 0:R.name)??"?"},_=P=>r.find(R=>R.id===P),S=V.useMemo(()=>{const P=Object.values(i.ratings).sort((J,me)=>me.rating-J.rating),R=P.findIndex(J=>J.playerId===t);return R>=0?{place:R+1,of:P.length}:null},[i,t]),A=V.useMemo(()=>ll(s).filter(P=>P.playerId===t),[s,t]),I=A.slice(-10),w=V.useMemo(()=>{const P=new Map(m.map((R,J)=>[R.gameDayId,{rating:R.rating,prev:J>0?m[J-1].rating:Bn}]));return wo(s).map(R=>{const J=q_(R).find(Le=>Le.playerId===t);if(!J||J.matches===0)return null;const me=Array.from(new Set(A.filter(Le=>Le.gameDay.id===R.id).map(Le=>Le.teamId))),Ie=P.get(R.id);return{day:R,s:J,teamIds:me,rating:Ie==null?void 0:Ie.rating,change:Ie?Ie.rating-Ie.prev:void 0}}).filter(R=>R!==null)},[s,t,A,m]),x=w.map(P=>({gameDayId:P.day.id,date:P.day.date,goals:P.s.goals,assists:P.s.assists})),j=t3(o,t,wd),D=n3(o,t,wd),N=i3(a,t);if(!d)return u.jsx(an,{children:u.jsxs(ge,{children:[u.jsx(ln,{children:u.jsx("p",{children:"Гравця не знайдено"})}),u.jsx("div",{style:{textAlign:"center"},children:u.jsx(ae,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const E=(P,R)=>{const J=P[R],me=zr(J);return u.jsxs(lz,{children:[u.jsxs("div",{children:[u.jsx(ri,{playerId:P.otherId,children:y(P.otherId)}),u.jsxs("div",{className:"meta",children:[J.matches," матчів · ",hz(J)]})]}),u.jsxs("span",{className:"rate",children:[Math.round(me*100),"%"]})]},`${R}-${P.otherId}`)},v=j.slice(0,3),T=j.slice(Math.max(v.length,j.length-3)).reverse(),C=D.slice(0,3),k=D.slice(Math.max(C.length,D.length-3)).reverse();return u.jsxs(an,{children:[u.jsxs(ez,{children:[u.jsx(tz,{children:dz(d.name)}),u.jsxs("div",{children:[u.jsx(nz,{children:d.name}),u.jsxs(rz,{children:[h&&u.jsxs("span",{children:["📅 ",h.gameDaysPlayed," ігрових днів"]}),S&&u.jsxs("span",{children:["🏆 #",S.place," з ",S.of," у рейтингу"]}),h&&h.mvpCount>0&&u.jsxs("span",{children:["🏅 MVP ×",h.mvpCount]})]})]}),u.jsxs(sz,{children:[u.jsx("div",{className:"value",children:(f==null?void 0:f.rating)??Bn}),u.jsxs("div",{className:"label",children:["⭐ Рейтинг",f!=null&&f.provisional?" · калібрування":"",f&&f.lastChange!==0&&u.jsxs(u.Fragment,{children:[" · ",f.lastChange>0?`▲${f.lastChange}`:`▼${-f.lastChange}`]})]})]})]}),h&&h.totalMatches>0?u.jsxs(u.Fragment,{children:[u.jsxs(iz,{children:[u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.totalMatches}),u.jsx("div",{className:"label",children:"Матчів"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.totalGoals}),u.jsx("div",{className:"label",children:"Голів"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.totalAssists}),u.jsx("div",{className:"label",children:"Асистів"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.goalContributions}),u.jsx("div",{className:"label",children:"Гол+пас"})]}),u.jsxs(Es,{children:[u.jsxs("div",{className:"value",children:[h.winRate,"%"]}),u.jsx("div",{className:"label",children:"Перемог"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.pointsPerMatch.toFixed(2)}),u.jsx("div",{className:"label",children:"Очок/матч"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:h.cleanSheets}),u.jsx("div",{className:"label",children:"Сухих"})]}),u.jsxs(Es,{children:[u.jsx("div",{className:"value",children:(f==null?void 0:f.peak)??Bn}),u.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),u.jsxs(ge,{children:[u.jsxs(je,{children:["📈 Форма (останні ",I.length,")"]}),u.jsx(oz,{children:I.map(P=>{var R,J;return u.jsx(az,{$r:P.result,title:`${Td(P.gameDay.date)}: ${((R=_(P.teamId))==null?void 0:R.name)??"?"} ${P.goalsFor}:${P.goalsAgainst} ${((J=_(P.opponentTeamId))==null?void 0:J.name)??"?"}`,children:P.result==="W"?"В":P.result==="L"?"П":"Н"},`${P.match.id}`)})})]}),u.jsxs(eE,{children:[u.jsxs(ge,{children:[u.jsx(je,{children:"⭐ Рейтинг"}),m.length>0?u.jsx(X9,{points:m}):u.jsx(Ed,{children:"Ще немає даних"})]}),u.jsxs(ge,{children:[u.jsx(je,{children:"⚽ Голи та асисти по днях"}),u.jsx(Z9,{days:x})]})]}),u.jsxs(eE,{children:[u.jsxs(ge,{children:[u.jsx(je,{children:"🤝 Партнери"}),j.length===0?u.jsxs(Ed,{children:["Потрібно хоча б ",wd," матчі разом"]}):u.jsxs(u.Fragment,{children:[u.jsx(Id,{children:"Найкраще разом"}),v.map(P=>E(P,"together")),T.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(Id,{children:"Не складається"}),T.map(P=>E(P,"together"))]})]})]}),u.jsxs(ge,{children:[u.jsx(je,{children:"⚔️ Суперники"}),D.length===0?u.jsxs(Ed,{children:["Потрібно хоча б ",wd," матчі один проти одного"]}):u.jsxs(u.Fragment,{children:[u.jsx(Id,{children:"Найзручніші"}),C.map(P=>E(P,"against")),k.length>0&&u.jsxs(u.Fragment,{children:[u.jsx(Id,{children:"Найнезручніші"}),k.map(P=>E(P,"against"))]})]})]})]}),N.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"🎖️ Досягнення"}),u.jsx(cz,{children:N.map(P=>u.jsxs(uz,{title:P.def.description,children:[u.jsx("div",{className:"icon",children:P.def.icon}),u.jsxs("div",{className:"title",children:[P.def.title,P.def.repeatable&&P.count>1&&u.jsxs(Ed,{children:[" ×",P.count]})]}),u.jsx("div",{className:"desc",children:P.def.description}),u.jsx("div",{className:"desc",children:P.count>1?`Останнє: ${Td(P.lastDate)}`:Td(P.firstDate)})]},P.def.id))})]}),u.jsxs(ge,{children:[u.jsx(je,{children:"📅 Історія"}),u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{children:"День"}),u.jsx(ue,{children:"Команда"}),u.jsx(ue,{style:{textAlign:"center"},children:"В/Н/П"}),u.jsx(ue,{style:{textAlign:"center"},children:"⚽"}),u.jsx(ue,{style:{textAlign:"center"},children:"🅰️"}),u.jsx(ue,{style:{textAlign:"center"},children:"⭐"})]})}),u.jsx("tbody",{children:[...w].reverse().map(P=>u.jsxs(xi,{children:[u.jsxs(ce,{children:[u.jsx(Jr,{to:`/game-day/${P.day.id}`,style:{color:"inherit",fontWeight:600},children:P.day.name}),P.day.mvpPlayerId===t&&" 🏅",u.jsx("div",{style:{fontSize:"12px",color:"#94a3b8"},children:Td(P.day.date)})]}),u.jsx(ce,{children:P.teamIds.map(R=>{var J,me;return u.jsx(Y_,{$color:(J=_(R))==null?void 0:J.color,style:{marginRight:4},children:((me=_(R))==null?void 0:me.name)??"?"},R)})}),u.jsxs(ce,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[P.s.wins,"/",P.s.draws,"/",P.s.losses]}),u.jsx(ce,{style:{textAlign:"center"},children:P.s.goals||"—"}),u.jsx(ce,{style:{textAlign:"center"},children:P.s.assists||"—"}),u.jsxs(ce,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[P.rating??"—",P.change!==void 0&&P.change!==0&&u.jsxs("span",{style:{fontSize:"12px",color:P.change>0?"#10b981":"#ef4444"},children:[" ",P.change>0?`+${P.change}`:P.change]})]})]},P.day.id))})]})})]})]}):u.jsx(ge,{children:u.jsx(ln,{children:u.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),u.jsx("div",{children:u.jsx(ae,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},pz=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Lm=$.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.primary:"transparent"};
  color: ${({$active:t,theme:e})=>t?"white":e.colors.text.secondary};
`,Fs=$.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,mz=$.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,pa=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Ry=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),gz=()=>{const{user:t}=cs(),{players:e}=nn(),[n,r]=V.useState(null),[s,i]=V.useState(new Set),[o,a]=V.useState(null);V.useEffect(()=>{const _=Os(ta(Me,"users"),A=>r(A.docs.map(I=>({uid:I.id,...I.data()})).sort((I,w)=>I.displayName.localeCompare(w.displayName,"uk"))),A=>{console.error("Error loading users:",A),r([])}),S=Os(ta(Me,"admins"),A=>i(new Set(A.docs.map(I=>I.id))));return()=>{_(),S()}},[]);const l=async(_,S)=>{a(_);try{await S()}catch(A){console.error(A),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(_,S)=>l(_.uid,()=>MP(yt(Me,"users",_.uid),{playerId:S||hO()})),h=_=>{if(window.confirm(`Зробити ${_.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return l(_.uid,()=>yr(yt(Me,"admins",_.uid),{email:_.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=_=>{if(window.confirm(`Забрати права адміністратора в ${_.displayName}?`))return l(_.uid,()=>Yl(yt(Me,"admins",_.uid)))};if(n===null)return u.jsx(Fs,{children:"Завантаження..."});const m=new Map(n.filter(_=>_.playerId).map(_=>[_.playerId,_])),y=_=>{var S;return(S=e.find(A=>A.id===_))==null?void 0:S.name};return u.jsxs(ge,{children:[u.jsxs(je,{children:["👥 Користувачі (",n.length,")"]}),u.jsx(Fs,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати не можна."}),n.length===0?u.jsx(ln,{children:u.jsx("p",{children:"Ще ніхто не зареєструвався"})}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{children:"Користувач"}),u.jsx(ue,{children:"Гравець"}),u.jsx(ue,{children:"Роль"}),u.jsx(ue,{style:{textAlign:"right"},children:"Дії"})]})}),u.jsx("tbody",{children:n.map(_=>{const S=s.has(_.uid),A=_.uid===(t==null?void 0:t.uid);return u.jsxs(xi,{children:[u.jsxs(ce,{children:[u.jsx("strong",{children:_.displayName}),A&&u.jsx(pa,{as:"span",children:" (ви)"}),u.jsx(pa,{children:_.email??"—"})]}),u.jsxs(ce,{children:[u.jsxs(bn,{"aria-label":`Гравець для ${_.displayName}`,value:_.playerId??"",disabled:o===_.uid,onChange:I=>d(_,I.target.value),style:{minWidth:"180px"},children:[u.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((I,w)=>I.name.localeCompare(w.name,"uk")).map(I=>{const w=m.get(I.id);return u.jsxs("option",{value:I.id,children:[I.name,w&&w.uid!==_.uid?` (вже: ${w.displayName})`:""]},I.id)})]}),_.playerId&&!y(_.playerId)&&u.jsx(pa,{children:"Гравця видалено"})]}),u.jsx(ce,{children:u.jsx(mz,{$admin:S,children:S?"⚙️ Адмін":"Гравець"})}),u.jsx(ce,{style:{textAlign:"right"},children:S?u.jsx(ae,{$variant:"ghost",$size:"sm",disabled:A||o===_.uid,title:A?"Свої права забрати не можна":void 0,onClick:()=>f(_),children:"Забрати адміна"}):u.jsx(ae,{$variant:"secondary",$size:"sm",disabled:o===_.uid,onClick:()=>h(_),children:"Зробити адміном"})})]},_.uid)})})]})})]})},yz=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=nn(),[i,o]=V.useState(null),[a,l]=V.useState(""),[d,h]=V.useState(""),[f,m]=V.useState(""),y=e.map(N=>N.date).sort(),_=()=>{o(null),l(""),h(""),m("")},S=N=>{o(N.id),l(N.name),h(N.startDate),m(N.endDate)},A=N=>{l(String(N)),h(`${N}-01-01`),m(`${N}-12-31`)},I=()=>{y.length!==0&&(l(`${y[0].slice(0,4)}/${y[y.length-1].slice(2,4)}`),h(y[0]),m(y[y.length-1]))},w=t.filter(N=>N.id!==i&&d&&f&&N.startDate<=f&&d<=N.endDate),x=a.trim()&&d&&f&&d<=f,j=async()=>{if(!x)return;const N={name:a.trim(),startDate:d,endDate:f};i?await r(i,N):await n(N),_()},D=new Date().getFullYear();return u.jsxs(u.Fragment,{children:[u.jsxs(ge,{children:[u.jsx(je,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),u.jsx(Fs,{children:"Сезон — це діапазон дат. Статистика, хімія, рекорди й нагороди фільтруються за вибраним сезоном."}),u.jsxs(Zt,{style:{marginBottom:"16px"},children:[u.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A(D),children:[D," рік"]}),u.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A(D+1),children:[D+1," рік"]}),y.length>0&&u.jsx(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),u.jsxs(At,{children:[u.jsx(_t,{children:"Назва"}),u.jsx(Hr,{value:a,onChange:N=>l(N.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),u.jsxs(fa,{children:[u.jsxs(At,{style:{flex:1},children:[u.jsx(_t,{children:"Початок"}),u.jsx(Hr,{type:"date",value:d,onChange:N=>h(N.target.value)})]}),u.jsxs(At,{style:{flex:1},children:[u.jsx(_t,{children:"Кінець"}),u.jsx(Hr,{type:"date",value:f,onChange:N=>m(N.target.value)})]})]}),d&&f&&d>f&&u.jsx(Fs,{style:{color:"#ef4444"},children:"Кінець раніше за початок"}),w.length>0&&u.jsxs(Fs,{style:{color:"#f59e0b"},children:["⚠️ Перетинається з: ",w.map(N=>N.name).join(", ")]}),x&&u.jsxs(Fs,{children:["Ігрових днів у цьому діапазоні: ",Cy(e,{startDate:d,endDate:f}).length]}),u.jsxs(Zt,{children:[u.jsx(ae,{onClick:j,disabled:!x,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&u.jsx(ae,{$variant:"ghost",onClick:_,children:"Скасувати"})]})]}),u.jsxs(ge,{children:[u.jsxs(je,{children:["📅 Сезони (",t.length,")"]}),t.length===0?u.jsxs(ln,{children:[u.jsx("p",{children:"Сезонів ще немає"}),u.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{children:"Назва"}),u.jsx(ue,{children:"Дати"}),u.jsx(ue,{style:{textAlign:"center"},children:"Днів"}),u.jsx(ue,{style:{textAlign:"right"},children:"Дії"})]})}),u.jsx("tbody",{children:t.map(N=>u.jsxs(xi,{children:[u.jsx(ce,{children:u.jsx("strong",{children:N.name})}),u.jsxs(ce,{children:[Ry(N.startDate)," — ",Ry(N.endDate)]}),u.jsx(ce,{style:{textAlign:"center"},children:Cy(e,N).length}),u.jsx(ce,{style:{textAlign:"right"},children:u.jsxs(Zt,{style:{justifyContent:"flex-end"},children:[u.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>S(N),children:"✎"}),u.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${N.name}»? Ігрові дні залишаться.`)&&s(N.id),children:"✕"})]})})]},N.id))})]})})]})]})},vz=()=>{const{gameDays:t,teams:e}=nn(),n=_o(),r=oF(t),s=t.filter(l=>l.matches.length>0),i=s.reduce((l,d)=>l+d.matches.length,0),o=r.reduce((l,d)=>l+d.report.incompleteMatches,0),a=l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"};return u.jsxs(ge,{children:[u.jsx(je,{children:"📋 Неповні склади"}),u.jsxs(Fs,{children:["Рейтинг і хімія рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?u.jsx(ln,{children:u.jsx("p",{children:"🎉 Усі склади повні"})}):u.jsx(vi,{children:u.jsxs(_i,{children:[u.jsx("thead",{children:u.jsxs("tr",{children:[u.jsx(ue,{children:"День"}),u.jsx(ue,{style:{textAlign:"center"},children:"Матчів без складу"}),u.jsx(ue,{children:"Чого бракує"}),u.jsx(ue,{style:{textAlign:"right"}})]})}),u.jsx("tbody",{children:r.map(({day:l,report:d})=>u.jsxs(xi,{children:[u.jsxs(ce,{children:[u.jsx("strong",{children:l.name}),u.jsx(pa,{children:Ry(l.date)})]}),u.jsxs(ce,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),u.jsxs(ce,{children:[d.missingTeamIds.length>0&&u.jsxs(pa,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&u.jsxs(pa,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),u.jsx(ce,{style:{textAlign:"right"},children:u.jsx(ae,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${l.id}/edit`),children:"✏️ Доповнити"})})]},l.id))})]})}),s.length>0&&u.jsxs(Fs,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},_z=()=>{const{isAdmin:t,isLoading:e}=cs(),n=_o(),[r,s]=V.useState("users");return V.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?u.jsxs(an,{children:[u.jsx(ds,{children:u.jsx(us,{style:{margin:0},children:"⚙️ Адміністрування"})}),u.jsxs(pz,{children:[u.jsx(Lm,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),u.jsx(Lm,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),u.jsx(Lm,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?u.jsx(gz,{}):r==="seasons"?u.jsx(yz,{}):u.jsx(vz,{})]}):null},xz=3,gp=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Sd=gp("гол","голи","голів"),bd=gp("матч","матчі","матчів"),wz=gp("день","дні","днів"),Iz=gp("асист","асисти","асистів"),Ez=t=>String(t),er=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,xz),Fm=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},Tz=(t,e,n)=>{const r=wo(t),s=ll(r),i=[],o=[],a=[],l=[],d=[],h=[];r.forEach(_=>{const S={gameDayId:_.id,date:_.date},A=new Map,I=new Map;let w=0;_.matches.forEach(x=>{const j=`${e(x.team1Id)} ${x.score1}:${x.score2} ${e(x.team2Id)}`;i.push({...S,value:Math.abs(x.score1-x.score2),playerIds:[],detail:j}),o.push({...S,value:x.score1+x.score2,playerIds:[],detail:j}),w+=x.score1+x.score2;const D=new Map;x.goals.forEach(N=>{D.set(N.playerId,(D.get(N.playerId)??0)+1),A.set(N.playerId,(A.get(N.playerId)??0)+1),N.assistPlayerId&&I.set(N.assistPlayerId,(I.get(N.assistPlayerId)??0)+1)}),D.forEach((N,E)=>l.push({...S,value:N,playerIds:[E],detail:j}))}),a.push({...S,value:w,playerIds:[],detail:bd(_.matches.length)}),A.forEach((x,j)=>d.push({...S,value:x,playerIds:[j]})),I.forEach((x,j)=>h.push({...S,value:x,playerIds:[j]}))});const f=new Map,m=new Map;r.filter(_=>_.matches.length>0).forEach(_=>{const S=new Set(s.filter(A=>A.gameDay.id===_.id).map(A=>A.playerId));new Set([...f.keys(),...S]).forEach(A=>{var w;const I=S.has(A)?(f.get(A)??0)+1:0;f.set(A,I),I>(((w=m.get(A))==null?void 0:w.value)??0)&&m.set(A,{value:I,playerIds:[A],gameDayId:_.id,date:_.date})})});const y=Object.values(n.ratings).map(_=>{var A;const S=(A=n.history[_.playerId])==null?void 0:A.find(I=>I.rating===_.peak);return{value:_.peak,playerIds:[_.playerId],gameDayId:S==null?void 0:S.gameDayId,date:S==null?void 0:S.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:_=>`різниця ${_}`,entries:er(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Sd,entries:er(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Sd,entries:er(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Sd,entries:er(l)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Sd,entries:er(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:Iz,entries:er(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:bd,entries:er(Fm(s,_=>_.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:bd,entries:er(Fm(s,_=>_.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:bd,entries:er(Fm(s,_=>_.match.goals.some(S=>S.playerId===_.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:wz,entries:er(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:Ez,entries:er(y)}].filter(_=>_.entries.length>0)},Sz=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,bz=$(ge)`
  margin: 0;
`,Az=$.div`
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
`,Pz=$.div`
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
`,tE=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",Cz=["🥇","🥈","🥉"],Rz=()=>{const{players:t,teams:e}=nn(),{season:n,gameDays:r,elo:s}=e0(),i=V.useMemo(()=>Tz(r,l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var l;return((l=t.find(d=>d.id===a))==null?void 0:l.name)??"?"};return u.jsxs(an,{children:[u.jsxs(ds,{children:[u.jsxs(us,{style:{margin:0},children:["🏆 Рекорди",n?` · ${n.name}`:""]}),u.jsx(Z_,{})]}),i.length===0?u.jsx(ge,{children:u.jsxs(ln,{children:[u.jsx("p",{children:"Ще немає рекордів"}),u.jsx("p",{children:"Зіграйте кілька матчів"})]})}):u.jsx(Sz,{children:i.map(a=>u.jsxs(bz,{children:[u.jsxs(Az,{children:[u.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((l,d)=>u.jsxs(Pz,{$first:d===0,children:[u.jsx("span",{className:"place",children:Cz[d]}),u.jsxs("div",{className:"who",children:[l.playerIds.length>0?l.playerIds.map(h=>u.jsx(ri,{playerId:h,children:o(h)},h)):l.detail,u.jsxs("div",{className:"meta",children:[l.playerIds.length>0&&l.detail&&`${l.detail} · `,l.gameDayId?u.jsx(Jr,{to:`/game-day/${l.gameDayId}`,children:tE(l.date)}):tE(l.date)]})]}),u.jsx("span",{className:"value",children:a.unit(l.value)})]},d))]},a.id))})]})},kz=[5,6,7,8,10,12,15],nE="futsal-league:live-duration",rE="futsal-league:live-rotation",Dz=(t,e=250)=>{const[n,r]=V.useState(()=>Date.now());return V.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},jz=t=>{V.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},WC=Wt`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,$z=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${WC} 1.2s ease-in-out infinite;
`,sE=$.div`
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
`,Nz=$(ge)`
  text-align: center;
  padding: 24px 16px;
`,Vz=$.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,iE=$.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: clamp(16px, 4vw, 24px);
  font-weight: 800;
  padding: 10px 8px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  background: ${({$color:t})=>t};
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
`,Mz=$.div`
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
`,Oz=$.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&Wn`
      animation: ${WC} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,Lz=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Ad=$.button`
  min-height: 72px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: ${({$color:t,theme:e})=>t??e.colors.primary};
  color: white;
  font-size: 20px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  cursor: pointer;
  box-shadow: ${({theme:t})=>t.shadows.md};
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.25);
  touch-action: manipulation;

  &:active {
    transform: scale(0.98);
  }
  &:disabled {
    opacity: 0.5;
  }
`,zm=$.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,Fz=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,zz=$.div`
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
`,Uz=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,Bz=$.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,oE=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Pd=$.button`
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
`,aE=$.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,Gz=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,Wz=$.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,Hz=()=>{const{id:t=""}=$f(),{getGameDay:e,teams:n,players:r,updateLiveMatch:s,finishLiveMatch:i}=nn(),{isAdmin:o}=cs(),a=e(t),l=(a==null?void 0:a.liveMatch)??null,d=Dz(!!l&&l.runningSince!==null);jz(!!l&&o);const[h,f]=V.useState(null),[m,y]=V.useState(!1),[_,S]=V.useState(()=>{try{return localStorage.getItem(rE)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),A=U=>{S(U);try{localStorage.setItem(rE,U)}catch{}},[I,w]=V.useState(()=>{try{return Number(localStorage.getItem(nE))||7}catch{return 7}}),x=U=>n.find(q=>q.id===U),j=U=>{var q;return((q=x(U))==null?void 0:q.name)??"?"},D=U=>{var q;return((q=x(U))==null?void 0:q.color)??"#64748b"},N=U=>{var q;return((q=r.find(be=>be.id===U))==null?void 0:q.name)??"?"},E=V.useMemo(()=>{if(!a)return[];const U=n.filter(q=>a.playerTeamAssignments.some(be=>be.teamId===q.id)).map(q=>q.id);return U.length>=2?U:n.map(q=>q.id)},[a,n]),v=a?U6(a,E,_,j):null,[T,C]=V.useState(""),[k,P]=V.useState(""),R=(a==null?void 0:a.matches.length)??0;if(V.useEffect(()=>{v&&(C(v.team1Id),P(v.team2Id))},[R,_,v==null?void 0:v.team1Id,v==null?void 0:v.team2Id]),!a)return u.jsx(an,{children:u.jsx(ge,{children:u.jsx(ln,{children:u.jsx("p",{children:"Ігровий день не знайдено"})})})});const J=async U=>{y(!0);try{await U()}finally{y(!1)}},me=()=>{try{localStorage.setItem(nE,String(I))}catch{}return J(()=>s(a.id,U=>U??W6(T,k,I,Date.now())))},Ie=(U,q,be)=>{f(null);const _e=Date.now();return J(()=>s(a.id,Ue=>{if(!Ue)return Ue;const dt={id:As(),playerId:q,teamId:U,minute:G6(Ue,_e),...be?{assistPlayerId:be}:{}};return K6(Ue,dt)}))},Le=(U,q)=>a.playerTeamAssignments.filter(be=>G_(a,be.playerId,U.startedAt)===q).map(be=>r.find(_e=>_e.id===be.playerId)).filter(be=>!!be).sort((be,_e)=>be.name.localeCompare(_e.name,"uk")),K=bu(a.matches).slice(-5).reverse();if(!l)return u.jsxs(an,{children:[u.jsxs(sE,{children:[u.jsxs("h1",{children:["🔴 Live · ",a.name]}),u.jsx(Jr,{to:`/game-day/${a.id}`,children:"← До дня"})]}),o?u.jsxs(ge,{children:[u.jsxs(je,{children:["Наступний матч #",a.matches.length+1]}),u.jsx(zm,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(p1).map(U=>u.jsx(aE,{role:"radio","aria-checked":_===U,$active:_===U,onClick:()=>A(U),children:p1[U]},U))}),v&&u.jsxs(Gz,{children:["💡 ",v.reason]}),u.jsxs(fa,{style:{marginBottom:16},children:[u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsx(_t,{children:"Команда 1"}),u.jsx(bn,{value:T,onChange:U=>C(U.target.value),"aria-label":"Команда 1",children:n.map(U=>u.jsx("option",{value:U.id,children:U.name},U.id))})]}),u.jsxs(At,{style:{flex:1,margin:0},children:[u.jsx(_t,{children:"Команда 2"}),u.jsx(bn,{value:k,onChange:U=>P(U.target.value),"aria-label":"Команда 2",children:n.filter(U=>U.id!==T).map(U=>u.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),u.jsx(_t,{children:"Тривалість, хв"}),u.jsx(zm,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:kz.map(U=>u.jsx(aE,{$active:I===U,onClick:()=>w(U),children:U},U))}),u.jsx(Ad,{style:{width:"100%"},onClick:me,disabled:m||!T||!k||T===k,children:"▶️ Почати матч"})]}):u.jsx(ge,{children:u.jsxs(ln,{children:[u.jsx("p",{children:"Зараз матч не йде"}),u.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),K.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"Останні матчі"}),K.map(U=>u.jsxs(Wz,{children:[u.jsxs("span",{children:[j(U.team1Id)," — ",j(U.team2Id)]}),u.jsxs("strong",{children:[U.score1,":",U.score2]})]},U.id))]})]});const ne=K_(l,d),re=l.durationMin*6e4-ne,ve=re<0,de=l.runningSince===null;return u.jsxs(an,{children:[u.jsxs(sE,{children:[u.jsxs("h1",{children:[u.jsx($z,{}),"Матч #",a.matches.length+1]}),u.jsx(Jr,{to:`/game-day/${a.id}`,children:"← До дня"})]}),u.jsxs(Nz,{children:[u.jsxs(Vz,{children:[u.jsx(iE,{$color:D(l.team1Id),children:j(l.team1Id)}),u.jsxs(Mz,{"aria-live":"polite",children:[l.score1,u.jsx("span",{children:":"}),l.score2]}),u.jsx(iE,{$color:D(l.team2Id),children:j(l.team2Id)})]}),u.jsxs(Oz,{$over:ve,$paused:de,"aria-label":"Час матчу",children:[bm(ne),u.jsxs("small",{children:[de?"⏸ пауза · ":"",ve?`час вийшов · +${bm(re)}`:`залишилось ${bm(re)}`]})]}),o&&u.jsxs(u.Fragment,{children:[u.jsxs(Lz,{children:[u.jsxs(Ad,{$color:D(l.team1Id),onClick:()=>f({teamId:l.team1Id,step:"scorer"}),disabled:m,children:["⚽ Гол ",j(l.team1Id)]}),u.jsxs(Ad,{$color:D(l.team2Id),onClick:()=>f({teamId:l.team2Id,step:"scorer"}),disabled:m,children:["⚽ Гол ",j(l.team2Id)]})]}),u.jsxs(zm,{children:[de?u.jsx(ae,{$variant:"secondary",onClick:()=>J(()=>s(a.id,U=>U&&q6(U,Date.now()))),children:"▶️ Продовжити"}):u.jsx(ae,{$variant:"secondary",onClick:()=>J(()=>s(a.id,U=>U&&H6(U,Date.now()))),children:"⏸ Пауза"}),u.jsx(ae,{$variant:"ghost",disabled:l.goals.length===0||m,onClick:()=>J(()=>s(a.id,U=>U&&Q6(U))),children:"↶ Скасувати гол"})]})]})]}),l.goals.length>0&&u.jsxs(ge,{children:[u.jsx(je,{children:"Голи"}),u.jsx(Fz,{children:[...l.goals].reverse().map(U=>u.jsxs(zz,{$color:D(U.teamId),children:[u.jsxs("span",{className:"minute",children:[U.minute,"'"]}),u.jsxs("span",{children:["⚽ ",U.playerId?N(U.playerId):"Невідомий автор",U.assistPlayerId&&u.jsxs("span",{className:"assist",children:[" · 🅰️ ",N(U.assistPlayerId)]})]})]},U.id))})]}),o&&u.jsx(ge,{children:u.jsxs(qz,{children:[u.jsx(Ad,{onClick:()=>window.confirm(`Завершити матч з рахунком ${l.score1}:${l.score2}?`)&&J(()=>i(a.id)),disabled:m,children:"🏁 Завершити матч"}),u.jsx(ae,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&J(()=>s(a.id,()=>null)),disabled:m,children:"✕ Скасувати матч"})]})}),h&&u.jsx(Uz,{onClick:()=>f(null),children:u.jsxs(Bz,{onClick:U=>U.stopPropagation(),role:"dialog","aria-label":"Гол",children:[h.step==="scorer"?u.jsxs(u.Fragment,{children:[u.jsxs(je,{style:{marginBottom:0},children:["⚽ Хто забив за «",j(h.teamId),"»?"]}),u.jsxs(oE,{children:[Le(l,h.teamId).map(U=>u.jsx(Pd,{onClick:()=>f({teamId:h.teamId,step:"assist",scorerId:U.id}),children:U.name},U.id)),u.jsx(Pd,{$muted:!0,onClick:()=>Ie(h.teamId,""),children:"Невідомо"})]})]}):u.jsxs(u.Fragment,{children:[u.jsxs(je,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",N(h.scorerId),"?"]}),u.jsxs(oE,{children:[Le(l,h.teamId).filter(U=>U.id!==h.scorerId).map(U=>u.jsx(Pd,{onClick:()=>Ie(h.teamId,h.scorerId,U.id),children:U.name},U.id)),u.jsx(Pd,{$muted:!0,onClick:()=>Ie(h.teamId,h.scorerId),children:"Без асиста"})]})]}),u.jsx(ae,{$variant:"ghost",onClick:()=>f(null),style:{width:"100%"},children:"Скасувати"})]})})]})},qz=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  /* keep the floating connection badge from covering "Скасувати матч" */
  padding-bottom: 56px;
`,Kz=Wt`
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
`,HC=Wt`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.7; transform: scale(0.98); }
`,Qz=$.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  background: ${({theme:t})=>t.colors.background};
  color: ${({theme:t})=>t.colors.text.secondary};
`,Yz=$.div`
  width: 48px;
  height: 48px;
  border: 3px solid ${({theme:t})=>t.colors.border};
  border-top-color: ${({theme:t})=>t.colors.primary};
  border-radius: 50%;
  animation: ${Kz} 0.8s linear infinite;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Xz=$.div`
  font-size: 16px;
  font-weight: 500;
  animation: ${HC} 1.5s ease-in-out infinite;
`,Jz=$.div`
  position: fixed;
  bottom: 20px;
  right: 20px;
  padding: 10px 18px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 13px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
  z-index: 1000;
  transition: all ${({theme:t})=>t.transitions.normal};
  cursor: default;
  
  background: ${({$connected:t})=>t?"rgba(34, 197, 94, 0.15)":"rgba(245, 158, 11, 0.15)"};
  color: ${({$connected:t})=>t?"#22c55e":"#f59e0b"};
  border: 1px solid ${({$connected:t})=>t?"rgba(34, 197, 94, 0.3)":"rgba(245, 158, 11, 0.3)"};
  backdrop-filter: blur(8px);
  
  &:hover {
    transform: scale(1.02);
    box-shadow: ${({$connected:t})=>t?"0 4px 20px rgba(34, 197, 94, 0.2)":"0 4px 20px rgba(245, 158, 11, 0.2)"};
  }
`,Zz=$.span`
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: ${({$connected:t})=>t?"#22c55e":"#f59e0b"};
  box-shadow: ${({$connected:t})=>t?"0 0 8px #22c55e":"0 0 8px #f59e0b"};
  animation: ${HC} 2s ease-in-out infinite;
`,eU=$.span`
  font-size: 14px;
`,tU=()=>{const{isLoading:t,isFirebaseConnected:e}=nn();return t?u.jsxs(Qz,{children:[u.jsx(Yz,{}),u.jsx(Xz,{children:"Завантаження..."})]}):u.jsxs(u.Fragment,{children:[u.jsxs(UD,{basename:"/futsal-league",children:[u.jsx(O3,{}),u.jsxs(ND,{children:[u.jsx(En,{path:"/",element:u.jsx(rF,{})}),u.jsx(En,{path:"/game-day/new",element:u.jsx($1,{})}),u.jsx(En,{path:"/game-day/:id",element:u.jsx(J5,{})}),u.jsx(En,{path:"/game-day/:id/edit",element:u.jsx($1,{})}),u.jsx(En,{path:"/game-day/:id/live",element:u.jsx(Hz,{})}),u.jsx(En,{path:"/players",element:u.jsx(a9,{})}),u.jsx(En,{path:"/players/:id",element:u.jsx(fz,{})}),u.jsx(En,{path:"/teams",element:u.jsx(v9,{})}),u.jsx(En,{path:"/stats",element:u.jsx($9,{})}),u.jsx(En,{path:"/chemistry",element:u.jsx(Q9,{})}),u.jsx(En,{path:"/admin",element:u.jsx(_z,{})}),u.jsx(En,{path:"/records",element:u.jsx(Rz,{})})]})]}),u.jsxs(Jz,{$connected:e,title:e?"Дані синхронізовано":"Немає зʼєднання: зміни збережуться і синхронізуються пізніше",children:[u.jsx(Zz,{$connected:e}),u.jsx(eU,{children:e?"☁️":"📴"}),e?"Онлайн":"Офлайн"]})]})};function nU(){return u.jsxs(Bj,{theme:h3,children:[u.jsx(d3,{}),u.jsx(c3,{children:u.jsx(a3,{children:u.jsx(tU,{})})})]})}Um.createRoot(document.getElementById("root")).render(u.jsx(sn.StrictMode,{children:u.jsx(nU,{})}));
