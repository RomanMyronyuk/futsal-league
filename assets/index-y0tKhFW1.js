function ek(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function tk(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var OE={exports:{}},kf={},LE={exports:{}},Ae={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var du=Symbol.for("react.element"),nk=Symbol.for("react.portal"),rk=Symbol.for("react.fragment"),sk=Symbol.for("react.strict_mode"),ik=Symbol.for("react.profiler"),ok=Symbol.for("react.provider"),ak=Symbol.for("react.context"),lk=Symbol.for("react.forward_ref"),ck=Symbol.for("react.suspense"),uk=Symbol.for("react.memo"),dk=Symbol.for("react.lazy"),r0=Symbol.iterator;function hk(t){return t===null||typeof t!="object"?null:(t=r0&&t[r0]||t["@@iterator"],typeof t=="function"?t:null)}var FE={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},zE=Object.assign,UE={};function el(t,e,n){this.props=t,this.context=e,this.refs=UE,this.updater=n||FE}el.prototype.isReactComponent={};el.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};el.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function BE(){}BE.prototype=el.prototype;function By(t,e,n){this.props=t,this.context=e,this.refs=UE,this.updater=n||FE}var Gy=By.prototype=new BE;Gy.constructor=By;zE(Gy,el.prototype);Gy.isPureReactComponent=!0;var s0=Array.isArray,GE=Object.prototype.hasOwnProperty,Wy={current:null},WE={key:!0,ref:!0,__self:!0,__source:!0};function HE(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)GE.call(e,r)&&!WE.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),d=0;d<a;d++)l[d]=arguments[d+2];s.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:du,type:t,key:i,ref:o,props:s,_owner:Wy.current}}function fk(t,e){return{$$typeof:du,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hy(t){return typeof t=="object"&&t!==null&&t.$$typeof===du}function pk(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var i0=/\/+/g;function Hp(t,e){return typeof t=="object"&&t!==null&&t.key!=null?pk(""+t.key):e.toString(36)}function Fd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case du:case nk:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+Hp(o,0):r,s0(s)?(n="",t!=null&&(n=t.replace(i0,"$&/")+"/"),Fd(s,e,n,"",function(d){return d})):s!=null&&(Hy(s)&&(s=fk(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(i0,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",s0(t))for(var a=0;a<t.length;a++){i=t[a];var l=r+Hp(i,a);o+=Fd(i,e,n,l,s)}else if(l=hk(t),typeof l=="function")for(t=l.call(t),a=0;!(i=t.next()).done;)i=i.value,l=r+Hp(i,a++),o+=Fd(i,e,n,l,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Yu(t,e,n){if(t==null)return t;var r=[],s=0;return Fd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function mk(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var cn={current:null},zd={transition:null},gk={ReactCurrentDispatcher:cn,ReactCurrentBatchConfig:zd,ReactCurrentOwner:Wy};function qE(){throw Error("act(...) is not supported in production builds of React.")}Ae.Children={map:Yu,forEach:function(t,e,n){Yu(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Yu(t,function(){e++}),e},toArray:function(t){return Yu(t,function(e){return e})||[]},only:function(t){if(!Hy(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Ae.Component=el;Ae.Fragment=rk;Ae.Profiler=ik;Ae.PureComponent=By;Ae.StrictMode=sk;Ae.Suspense=ck;Ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gk;Ae.act=qE;Ae.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=zE({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=Wy.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)GE.call(e,l)&&!WE.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var d=0;d<l;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:du,type:t.type,key:s,ref:i,props:r,_owner:o}};Ae.createContext=function(t){return t={$$typeof:ak,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:ok,_context:t},t.Consumer=t};Ae.createElement=HE;Ae.createFactory=function(t){var e=HE.bind(null,t);return e.type=t,e};Ae.createRef=function(){return{current:null}};Ae.forwardRef=function(t){return{$$typeof:lk,render:t}};Ae.isValidElement=Hy;Ae.lazy=function(t){return{$$typeof:dk,_payload:{_status:-1,_result:t},_init:mk}};Ae.memo=function(t,e){return{$$typeof:uk,type:t,compare:e===void 0?null:e}};Ae.startTransition=function(t){var e=zd.transition;zd.transition={};try{t()}finally{zd.transition=e}};Ae.unstable_act=qE;Ae.useCallback=function(t,e){return cn.current.useCallback(t,e)};Ae.useContext=function(t){return cn.current.useContext(t)};Ae.useDebugValue=function(){};Ae.useDeferredValue=function(t){return cn.current.useDeferredValue(t)};Ae.useEffect=function(t,e){return cn.current.useEffect(t,e)};Ae.useId=function(){return cn.current.useId()};Ae.useImperativeHandle=function(t,e,n){return cn.current.useImperativeHandle(t,e,n)};Ae.useInsertionEffect=function(t,e){return cn.current.useInsertionEffect(t,e)};Ae.useLayoutEffect=function(t,e){return cn.current.useLayoutEffect(t,e)};Ae.useMemo=function(t,e){return cn.current.useMemo(t,e)};Ae.useReducer=function(t,e,n){return cn.current.useReducer(t,e,n)};Ae.useRef=function(t){return cn.current.useRef(t)};Ae.useState=function(t){return cn.current.useState(t)};Ae.useSyncExternalStore=function(t,e,n){return cn.current.useSyncExternalStore(t,e,n)};Ae.useTransition=function(){return cn.current.useTransition()};Ae.version="18.3.1";LE.exports=Ae;var V=LE.exports;const sn=tk(V),yk=ek({__proto__:null,default:sn},[V]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vk=V,xk=Symbol.for("react.element"),_k=Symbol.for("react.fragment"),wk=Object.prototype.hasOwnProperty,Ik=vk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Ek={key:!0,ref:!0,__self:!0,__source:!0};function KE(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)wk.call(e,r)&&!Ek.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:xk,type:t,key:i,ref:o,props:s,_owner:Ik.current}}kf.Fragment=_k;kf.jsx=KE;kf.jsxs=KE;OE.exports=kf;var c=OE.exports,Zm={},QE={exports:{}},On={},YE={exports:{}},JE={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(K,J){var ce=K.length;K.push(J);e:for(;0<ce;){var de=ce-1>>>1,fe=K[de];if(0<s(fe,J))K[de]=J,K[ce]=fe,ce=de;else break e}}function n(K){return K.length===0?null:K[0]}function r(K){if(K.length===0)return null;var J=K[0],ce=K.pop();if(ce!==J){K[0]=ce;e:for(var de=0,fe=K.length,Ne=fe>>>1;de<Ne;){var De=2*(de+1)-1,Z=K[De],le=De+1,be=K[le];if(0>s(Z,ce))le<fe&&0>s(be,Z)?(K[de]=be,K[le]=ce,de=le):(K[de]=Z,K[De]=ce,de=De);else if(le<fe&&0>s(be,ce))K[de]=be,K[le]=ce,de=le;else break e}}return J}function s(K,J){var ce=K.sortIndex-J.sortIndex;return ce!==0?ce:K.id-J.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],d=[],h=1,f=null,m=3,w=!1,v=!1,S=!1,A=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function x(K){for(var J=n(d);J!==null;){if(J.callback===null)r(d);else if(J.startTime<=K)r(d),J.sortIndex=J.expirationTime,e(l,J);else break;J=n(d)}}function j(K){if(S=!1,x(K),!v)if(n(l)!==null)v=!0,Ie($);else{var J=n(d);J!==null&&Le(j,J.startTime-K)}}function $(K,J){v=!1,S&&(S=!1,I(y),y=-1),w=!0;var ce=m;try{for(x(J),f=n(l);f!==null&&(!(f.expirationTime>J)||K&&!k());){var de=f.callback;if(typeof de=="function"){f.callback=null,m=f.priorityLevel;var fe=de(f.expirationTime<=J);J=t.unstable_now(),typeof fe=="function"?f.callback=fe:f===n(l)&&r(l),x(J)}else r(l);f=n(l)}if(f!==null)var Ne=!0;else{var De=n(d);De!==null&&Le(j,De.startTime-J),Ne=!1}return Ne}finally{f=null,m=ce,w=!1}}var N=!1,E=null,y=-1,T=5,R=-1;function k(){return!(t.unstable_now()-R<T)}function C(){if(E!==null){var K=t.unstable_now();R=K;var J=!0;try{J=E(!0,K)}finally{J?b():(N=!1,E=null)}}else N=!1}var b;if(typeof _=="function")b=function(){_(C)};else if(typeof MessageChannel<"u"){var ee=new MessageChannel,ge=ee.port2;ee.port1.onmessage=C,b=function(){ge.postMessage(null)}}else b=function(){A(C,0)};function Ie(K){E=K,N||(N=!0,b())}function Le(K,J){y=A(function(){K(t.unstable_now())},J)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(K){K.callback=null},t.unstable_continueExecution=function(){v||w||(v=!0,Ie($))},t.unstable_forceFrameRate=function(K){0>K||125<K?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):T=0<K?Math.floor(1e3/K):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(K){switch(m){case 1:case 2:case 3:var J=3;break;default:J=m}var ce=m;m=J;try{return K()}finally{m=ce}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(K,J){switch(K){case 1:case 2:case 3:case 4:case 5:break;default:K=3}var ce=m;m=K;try{return J()}finally{m=ce}},t.unstable_scheduleCallback=function(K,J,ce){var de=t.unstable_now();switch(typeof ce=="object"&&ce!==null?(ce=ce.delay,ce=typeof ce=="number"&&0<ce?de+ce:de):ce=de,K){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=ce+fe,K={id:h++,callback:J,priorityLevel:K,startTime:ce,expirationTime:fe,sortIndex:-1},ce>de?(K.sortIndex=ce,e(d,K),n(l)===null&&K===n(d)&&(S?(I(y),y=-1):S=!0,Le(j,ce-de))):(K.sortIndex=fe,e(l,K),v||w||(v=!0,Ie($))),K},t.unstable_shouldYield=k,t.unstable_wrapCallback=function(K){var J=m;return function(){var ce=m;m=J;try{return K.apply(this,arguments)}finally{m=ce}}}})(JE);YE.exports=JE;var Tk=YE.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sk=V,Vn=Tk;function q(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var XE=new Set,bc={};function vo(t,e){Ia(t,e),Ia(t+"Capture",e)}function Ia(t,e){for(bc[t]=e,t=0;t<e.length;t++)XE.add(e[t])}var Xr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),eg=Object.prototype.hasOwnProperty,Ak=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,o0={},a0={};function bk(t){return eg.call(a0,t)?!0:eg.call(o0,t)?!1:Ak.test(t)?a0[t]=!0:(o0[t]=!0,!1)}function Pk(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Ck(t,e,n,r){if(e===null||typeof e>"u"||Pk(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function un(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Wt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Wt[t]=new un(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Wt[e]=new un(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Wt[t]=new un(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Wt[t]=new un(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Wt[t]=new un(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Wt[t]=new un(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Wt[t]=new un(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Wt[t]=new un(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Wt[t]=new un(t,5,!1,t.toLowerCase(),null,!1,!1)});var qy=/[\-:]([a-z])/g;function Ky(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(qy,Ky);Wt[e]=new un(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(qy,Ky);Wt[e]=new un(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(qy,Ky);Wt[e]=new un(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Wt[t]=new un(t,1,!1,t.toLowerCase(),null,!1,!1)});Wt.xlinkHref=new un("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Wt[t]=new un(t,1,!1,t.toLowerCase(),null,!0,!0)});function Qy(t,e,n,r){var s=Wt.hasOwnProperty(e)?Wt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Ck(e,n,s,r)&&(n=null),r||s===null?bk(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var os=Sk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ju=Symbol.for("react.element"),Qo=Symbol.for("react.portal"),Yo=Symbol.for("react.fragment"),Yy=Symbol.for("react.strict_mode"),tg=Symbol.for("react.profiler"),ZE=Symbol.for("react.provider"),eT=Symbol.for("react.context"),Jy=Symbol.for("react.forward_ref"),ng=Symbol.for("react.suspense"),rg=Symbol.for("react.suspense_list"),Xy=Symbol.for("react.memo"),Cs=Symbol.for("react.lazy"),tT=Symbol.for("react.offscreen"),l0=Symbol.iterator;function jl(t){return t===null||typeof t!="object"?null:(t=l0&&t[l0]||t["@@iterator"],typeof t=="function"?t:null)}var ct=Object.assign,qp;function Hl(t){if(qp===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);qp=e&&e[1]||""}return`
`+qp+t}var Kp=!1;function Qp(t,e){if(!t||Kp)return"";Kp=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var l=`
`+s[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Kp=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Hl(t):""}function Rk(t){switch(t.tag){case 5:return Hl(t.type);case 16:return Hl("Lazy");case 13:return Hl("Suspense");case 19:return Hl("SuspenseList");case 0:case 2:case 15:return t=Qp(t.type,!1),t;case 11:return t=Qp(t.type.render,!1),t;case 1:return t=Qp(t.type,!0),t;default:return""}}function sg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Yo:return"Fragment";case Qo:return"Portal";case tg:return"Profiler";case Yy:return"StrictMode";case ng:return"Suspense";case rg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case eT:return(t.displayName||"Context")+".Consumer";case ZE:return(t._context.displayName||"Context")+".Provider";case Jy:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Xy:return e=t.displayName||null,e!==null?e:sg(t.type)||"Memo";case Cs:e=t._payload,t=t._init;try{return sg(t(e))}catch{}}return null}function kk(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return sg(e);case 8:return e===Yy?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function li(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function nT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function jk(t){var e=nT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Xu(t){t._valueTracker||(t._valueTracker=jk(t))}function rT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=nT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function _h(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ig(t,e){var n=e.checked;return ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function c0(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=li(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function sT(t,e){e=e.checked,e!=null&&Qy(t,"checked",e,!1)}function og(t,e){sT(t,e);var n=li(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ag(t,e.type,n):e.hasOwnProperty("defaultValue")&&ag(t,e.type,li(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function u0(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function ag(t,e,n){(e!=="number"||_h(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ql=Array.isArray;function ca(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+li(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function lg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(q(91));return ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function d0(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(q(92));if(ql(n)){if(1<n.length)throw Error(q(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:li(n)}}function iT(t,e){var n=li(e.value),r=li(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function h0(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function oT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function cg(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?oT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Zu,aT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Zu=Zu||document.createElement("div"),Zu.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Zu.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Pc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ic={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Dk=["Webkit","ms","Moz","O"];Object.keys(ic).forEach(function(t){Dk.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ic[e]=ic[t]})});function lT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ic.hasOwnProperty(t)&&ic[t]?(""+e).trim():e+"px"}function cT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=lT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var Nk=ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ug(t,e){if(e){if(Nk[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(q(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(q(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(q(61))}if(e.style!=null&&typeof e.style!="object")throw Error(q(62))}}function dg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var hg=null;function Zy(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var fg=null,ua=null,da=null;function f0(t){if(t=pu(t)){if(typeof fg!="function")throw Error(q(280));var e=t.stateNode;e&&(e=Vf(e),fg(t.stateNode,t.type,e))}}function uT(t){ua?da?da.push(t):da=[t]:ua=t}function dT(){if(ua){var t=ua,e=da;if(da=ua=null,f0(t),e)for(t=0;t<e.length;t++)f0(e[t])}}function hT(t,e){return t(e)}function fT(){}var Yp=!1;function pT(t,e,n){if(Yp)return t(e,n);Yp=!0;try{return hT(t,e,n)}finally{Yp=!1,(ua!==null||da!==null)&&(fT(),dT())}}function Cc(t,e){var n=t.stateNode;if(n===null)return null;var r=Vf(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(q(231,e,typeof n));return n}var pg=!1;if(Xr)try{var Dl={};Object.defineProperty(Dl,"passive",{get:function(){pg=!0}}),window.addEventListener("test",Dl,Dl),window.removeEventListener("test",Dl,Dl)}catch{pg=!1}function $k(t,e,n,r,s,i,o,a,l){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var oc=!1,wh=null,Ih=!1,mg=null,Vk={onError:function(t){oc=!0,wh=t}};function Mk(t,e,n,r,s,i,o,a,l){oc=!1,wh=null,$k.apply(Vk,arguments)}function Ok(t,e,n,r,s,i,o,a,l){if(Mk.apply(this,arguments),oc){if(oc){var d=wh;oc=!1,wh=null}else throw Error(q(198));Ih||(Ih=!0,mg=d)}}function xo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function mT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function p0(t){if(xo(t)!==t)throw Error(q(188))}function Lk(t){var e=t.alternate;if(!e){if(e=xo(t),e===null)throw Error(q(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return p0(s),t;if(i===r)return p0(s),e;i=i.sibling}throw Error(q(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(q(189))}}if(n.alternate!==r)throw Error(q(190))}if(n.tag!==3)throw Error(q(188));return n.stateNode.current===n?t:e}function gT(t){return t=Lk(t),t!==null?yT(t):null}function yT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=yT(t);if(e!==null)return e;t=t.sibling}return null}var vT=Vn.unstable_scheduleCallback,m0=Vn.unstable_cancelCallback,Fk=Vn.unstable_shouldYield,zk=Vn.unstable_requestPaint,ft=Vn.unstable_now,Uk=Vn.unstable_getCurrentPriorityLevel,ev=Vn.unstable_ImmediatePriority,xT=Vn.unstable_UserBlockingPriority,Eh=Vn.unstable_NormalPriority,Bk=Vn.unstable_LowPriority,_T=Vn.unstable_IdlePriority,jf=null,Cr=null;function Gk(t){if(Cr&&typeof Cr.onCommitFiberRoot=="function")try{Cr.onCommitFiberRoot(jf,t,void 0,(t.current.flags&128)===128)}catch{}}var ar=Math.clz32?Math.clz32:qk,Wk=Math.log,Hk=Math.LN2;function qk(t){return t>>>=0,t===0?32:31-(Wk(t)/Hk|0)|0}var ed=64,td=4194304;function Kl(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Th(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=Kl(a):(i&=o,i!==0&&(r=Kl(i)))}else o=n&~s,o!==0?r=Kl(o):i!==0&&(r=Kl(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-ar(e),s=1<<n,r|=t[n],e&=~s;return r}function Kk(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Qk(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-ar(i),a=1<<o,l=s[o];l===-1?(!(a&n)||a&r)&&(s[o]=Kk(a,e)):l<=e&&(t.expiredLanes|=a),i&=~a}}function gg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function wT(){var t=ed;return ed<<=1,!(ed&4194240)&&(ed=64),t}function Jp(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function hu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-ar(e),t[e]=n}function Yk(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-ar(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function tv(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-ar(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Me=0;function IT(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var ET,nv,TT,ST,AT,yg=!1,nd=[],Ws=null,Hs=null,qs=null,Rc=new Map,kc=new Map,js=[],Jk="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function g0(t,e){switch(t){case"focusin":case"focusout":Ws=null;break;case"dragenter":case"dragleave":Hs=null;break;case"mouseover":case"mouseout":qs=null;break;case"pointerover":case"pointerout":Rc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":kc.delete(e.pointerId)}}function Nl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=pu(e),e!==null&&nv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function Xk(t,e,n,r,s){switch(e){case"focusin":return Ws=Nl(Ws,t,e,n,r,s),!0;case"dragenter":return Hs=Nl(Hs,t,e,n,r,s),!0;case"mouseover":return qs=Nl(qs,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Rc.set(i,Nl(Rc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,kc.set(i,Nl(kc.get(i)||null,t,e,n,r,s)),!0}return!1}function bT(t){var e=zi(t.target);if(e!==null){var n=xo(e);if(n!==null){if(e=n.tag,e===13){if(e=mT(n),e!==null){t.blockedOn=e,AT(t.priority,function(){TT(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ud(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=vg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);hg=r,n.target.dispatchEvent(r),hg=null}else return e=pu(n),e!==null&&nv(e),t.blockedOn=n,!1;e.shift()}return!0}function y0(t,e,n){Ud(t)&&n.delete(e)}function Zk(){yg=!1,Ws!==null&&Ud(Ws)&&(Ws=null),Hs!==null&&Ud(Hs)&&(Hs=null),qs!==null&&Ud(qs)&&(qs=null),Rc.forEach(y0),kc.forEach(y0)}function $l(t,e){t.blockedOn===e&&(t.blockedOn=null,yg||(yg=!0,Vn.unstable_scheduleCallback(Vn.unstable_NormalPriority,Zk)))}function jc(t){function e(s){return $l(s,t)}if(0<nd.length){$l(nd[0],t);for(var n=1;n<nd.length;n++){var r=nd[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Ws!==null&&$l(Ws,t),Hs!==null&&$l(Hs,t),qs!==null&&$l(qs,t),Rc.forEach(e),kc.forEach(e),n=0;n<js.length;n++)r=js[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<js.length&&(n=js[0],n.blockedOn===null);)bT(n),n.blockedOn===null&&js.shift()}var ha=os.ReactCurrentBatchConfig,Sh=!0;function e2(t,e,n,r){var s=Me,i=ha.transition;ha.transition=null;try{Me=1,rv(t,e,n,r)}finally{Me=s,ha.transition=i}}function t2(t,e,n,r){var s=Me,i=ha.transition;ha.transition=null;try{Me=4,rv(t,e,n,r)}finally{Me=s,ha.transition=i}}function rv(t,e,n,r){if(Sh){var s=vg(t,e,n,r);if(s===null)am(t,e,r,Ah,n),g0(t,r);else if(Xk(s,t,e,n,r))r.stopPropagation();else if(g0(t,r),e&4&&-1<Jk.indexOf(t)){for(;s!==null;){var i=pu(s);if(i!==null&&ET(i),i=vg(t,e,n,r),i===null&&am(t,e,r,Ah,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else am(t,e,r,null,n)}}var Ah=null;function vg(t,e,n,r){if(Ah=null,t=Zy(r),t=zi(t),t!==null)if(e=xo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=mT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ah=t,null}function PT(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Uk()){case ev:return 1;case xT:return 4;case Eh:case Bk:return 16;case _T:return 536870912;default:return 16}default:return 16}}var Os=null,sv=null,Bd=null;function CT(){if(Bd)return Bd;var t,e=sv,n=e.length,r,s="value"in Os?Os.value:Os.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return Bd=s.slice(t,1<r?1-r:void 0)}function Gd(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function rd(){return!0}function v0(){return!1}function Ln(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?rd:v0,this.isPropagationStopped=v0,this}return ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=rd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=rd)},persist:function(){},isPersistent:rd}),e}var tl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},iv=Ln(tl),fu=ct({},tl,{view:0,detail:0}),n2=Ln(fu),Xp,Zp,Vl,Df=ct({},fu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ov,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Vl&&(Vl&&t.type==="mousemove"?(Xp=t.screenX-Vl.screenX,Zp=t.screenY-Vl.screenY):Zp=Xp=0,Vl=t),Xp)},movementY:function(t){return"movementY"in t?t.movementY:Zp}}),x0=Ln(Df),r2=ct({},Df,{dataTransfer:0}),s2=Ln(r2),i2=ct({},fu,{relatedTarget:0}),em=Ln(i2),o2=ct({},tl,{animationName:0,elapsedTime:0,pseudoElement:0}),a2=Ln(o2),l2=ct({},tl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),c2=Ln(l2),u2=ct({},tl,{data:0}),_0=Ln(u2),d2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},h2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},f2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function p2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=f2[t])?!!e[t]:!1}function ov(){return p2}var m2=ct({},fu,{key:function(t){if(t.key){var e=d2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Gd(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?h2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ov,charCode:function(t){return t.type==="keypress"?Gd(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Gd(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),g2=Ln(m2),y2=ct({},Df,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),w0=Ln(y2),v2=ct({},fu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ov}),x2=Ln(v2),_2=ct({},tl,{propertyName:0,elapsedTime:0,pseudoElement:0}),w2=Ln(_2),I2=ct({},Df,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),E2=Ln(I2),T2=[9,13,27,32],av=Xr&&"CompositionEvent"in window,ac=null;Xr&&"documentMode"in document&&(ac=document.documentMode);var S2=Xr&&"TextEvent"in window&&!ac,RT=Xr&&(!av||ac&&8<ac&&11>=ac),I0=" ",E0=!1;function kT(t,e){switch(t){case"keyup":return T2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jT(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Jo=!1;function A2(t,e){switch(t){case"compositionend":return jT(e);case"keypress":return e.which!==32?null:(E0=!0,I0);case"textInput":return t=e.data,t===I0&&E0?null:t;default:return null}}function b2(t,e){if(Jo)return t==="compositionend"||!av&&kT(t,e)?(t=CT(),Bd=sv=Os=null,Jo=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return RT&&e.locale!=="ko"?null:e.data;default:return null}}var P2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function T0(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!P2[t.type]:e==="textarea"}function DT(t,e,n,r){uT(r),e=bh(e,"onChange"),0<e.length&&(n=new iv("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var lc=null,Dc=null;function C2(t){GT(t,0)}function Nf(t){var e=ea(t);if(rT(e))return t}function R2(t,e){if(t==="change")return e}var NT=!1;if(Xr){var tm;if(Xr){var nm="oninput"in document;if(!nm){var S0=document.createElement("div");S0.setAttribute("oninput","return;"),nm=typeof S0.oninput=="function"}tm=nm}else tm=!1;NT=tm&&(!document.documentMode||9<document.documentMode)}function A0(){lc&&(lc.detachEvent("onpropertychange",$T),Dc=lc=null)}function $T(t){if(t.propertyName==="value"&&Nf(Dc)){var e=[];DT(e,Dc,t,Zy(t)),pT(C2,e)}}function k2(t,e,n){t==="focusin"?(A0(),lc=e,Dc=n,lc.attachEvent("onpropertychange",$T)):t==="focusout"&&A0()}function j2(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Nf(Dc)}function D2(t,e){if(t==="click")return Nf(e)}function N2(t,e){if(t==="input"||t==="change")return Nf(e)}function $2(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var hr=typeof Object.is=="function"?Object.is:$2;function Nc(t,e){if(hr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!eg.call(e,s)||!hr(t[s],e[s]))return!1}return!0}function b0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function P0(t,e){var n=b0(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=b0(n)}}function VT(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?VT(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function MT(){for(var t=window,e=_h();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=_h(t.document)}return e}function lv(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function V2(t){var e=MT(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&VT(n.ownerDocument.documentElement,n)){if(r!==null&&lv(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=P0(n,i);var o=P0(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var M2=Xr&&"documentMode"in document&&11>=document.documentMode,Xo=null,xg=null,cc=null,_g=!1;function C0(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;_g||Xo==null||Xo!==_h(r)||(r=Xo,"selectionStart"in r&&lv(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),cc&&Nc(cc,r)||(cc=r,r=bh(xg,"onSelect"),0<r.length&&(e=new iv("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Xo)))}function sd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Zo={animationend:sd("Animation","AnimationEnd"),animationiteration:sd("Animation","AnimationIteration"),animationstart:sd("Animation","AnimationStart"),transitionend:sd("Transition","TransitionEnd")},rm={},OT={};Xr&&(OT=document.createElement("div").style,"AnimationEvent"in window||(delete Zo.animationend.animation,delete Zo.animationiteration.animation,delete Zo.animationstart.animation),"TransitionEvent"in window||delete Zo.transitionend.transition);function $f(t){if(rm[t])return rm[t];if(!Zo[t])return t;var e=Zo[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in OT)return rm[t]=e[n];return t}var LT=$f("animationend"),FT=$f("animationiteration"),zT=$f("animationstart"),UT=$f("transitionend"),BT=new Map,R0="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function pi(t,e){BT.set(t,e),vo(e,[t])}for(var sm=0;sm<R0.length;sm++){var im=R0[sm],O2=im.toLowerCase(),L2=im[0].toUpperCase()+im.slice(1);pi(O2,"on"+L2)}pi(LT,"onAnimationEnd");pi(FT,"onAnimationIteration");pi(zT,"onAnimationStart");pi("dblclick","onDoubleClick");pi("focusin","onFocus");pi("focusout","onBlur");pi(UT,"onTransitionEnd");Ia("onMouseEnter",["mouseout","mouseover"]);Ia("onMouseLeave",["mouseout","mouseover"]);Ia("onPointerEnter",["pointerout","pointerover"]);Ia("onPointerLeave",["pointerout","pointerover"]);vo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));vo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));vo("onBeforeInput",["compositionend","keypress","textInput","paste"]);vo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));vo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ql="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),F2=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ql));function k0(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,Ok(r,e,void 0,t),t.currentTarget=null}function GT(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,d=a.currentTarget;if(a=a.listener,l!==i&&s.isPropagationStopped())break e;k0(s,a,d),i=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,d=a.currentTarget,a=a.listener,l!==i&&s.isPropagationStopped())break e;k0(s,a,d),i=l}}}if(Ih)throw t=mg,Ih=!1,mg=null,t}function Ye(t,e){var n=e[Sg];n===void 0&&(n=e[Sg]=new Set);var r=t+"__bubble";n.has(r)||(WT(e,t,2,!1),n.add(r))}function om(t,e,n){var r=0;e&&(r|=4),WT(n,t,r,e)}var id="_reactListening"+Math.random().toString(36).slice(2);function $c(t){if(!t[id]){t[id]=!0,XE.forEach(function(n){n!=="selectionchange"&&(F2.has(n)||om(n,!1,t),om(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[id]||(e[id]=!0,om("selectionchange",!1,e))}}function WT(t,e,n,r){switch(PT(e)){case 1:var s=e2;break;case 4:s=t2;break;default:s=rv}n=s.bind(null,e,n,t),s=void 0,!pg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function am(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=zi(a),o===null)return;if(l=o.tag,l===5||l===6){r=i=o;continue e}a=a.parentNode}}r=r.return}pT(function(){var d=i,h=Zy(n),f=[];e:{var m=BT.get(t);if(m!==void 0){var w=iv,v=t;switch(t){case"keypress":if(Gd(n)===0)break e;case"keydown":case"keyup":w=g2;break;case"focusin":v="focus",w=em;break;case"focusout":v="blur",w=em;break;case"beforeblur":case"afterblur":w=em;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=x0;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=s2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=x2;break;case LT:case FT:case zT:w=a2;break;case UT:w=w2;break;case"scroll":w=n2;break;case"wheel":w=E2;break;case"copy":case"cut":case"paste":w=c2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=w0}var S=(e&4)!==0,A=!S&&t==="scroll",I=S?m!==null?m+"Capture":null:m;S=[];for(var _=d,x;_!==null;){x=_;var j=x.stateNode;if(x.tag===5&&j!==null&&(x=j,I!==null&&(j=Cc(_,I),j!=null&&S.push(Vc(_,j,x)))),A)break;_=_.return}0<S.length&&(m=new w(m,v,null,n,h),f.push({event:m,listeners:S}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",w=t==="mouseout"||t==="pointerout",m&&n!==hg&&(v=n.relatedTarget||n.fromElement)&&(zi(v)||v[Zr]))break e;if((w||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,w?(v=n.relatedTarget||n.toElement,w=d,v=v?zi(v):null,v!==null&&(A=xo(v),v!==A||v.tag!==5&&v.tag!==6)&&(v=null)):(w=null,v=d),w!==v)){if(S=x0,j="onMouseLeave",I="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(S=w0,j="onPointerLeave",I="onPointerEnter",_="pointer"),A=w==null?m:ea(w),x=v==null?m:ea(v),m=new S(j,_+"leave",w,n,h),m.target=A,m.relatedTarget=x,j=null,zi(h)===d&&(S=new S(I,_+"enter",v,n,h),S.target=x,S.relatedTarget=A,j=S),A=j,w&&v)t:{for(S=w,I=v,_=0,x=S;x;x=jo(x))_++;for(x=0,j=I;j;j=jo(j))x++;for(;0<_-x;)S=jo(S),_--;for(;0<x-_;)I=jo(I),x--;for(;_--;){if(S===I||I!==null&&S===I.alternate)break t;S=jo(S),I=jo(I)}S=null}else S=null;w!==null&&j0(f,m,w,S,!1),v!==null&&A!==null&&j0(f,A,v,S,!0)}}e:{if(m=d?ea(d):window,w=m.nodeName&&m.nodeName.toLowerCase(),w==="select"||w==="input"&&m.type==="file")var $=R2;else if(T0(m))if(NT)$=N2;else{$=j2;var N=k2}else(w=m.nodeName)&&w.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&($=D2);if($&&($=$(t,d))){DT(f,$,n,h);break e}N&&N(t,m,d),t==="focusout"&&(N=m._wrapperState)&&N.controlled&&m.type==="number"&&ag(m,"number",m.value)}switch(N=d?ea(d):window,t){case"focusin":(T0(N)||N.contentEditable==="true")&&(Xo=N,xg=d,cc=null);break;case"focusout":cc=xg=Xo=null;break;case"mousedown":_g=!0;break;case"contextmenu":case"mouseup":case"dragend":_g=!1,C0(f,n,h);break;case"selectionchange":if(M2)break;case"keydown":case"keyup":C0(f,n,h)}var E;if(av)e:{switch(t){case"compositionstart":var y="onCompositionStart";break e;case"compositionend":y="onCompositionEnd";break e;case"compositionupdate":y="onCompositionUpdate";break e}y=void 0}else Jo?kT(t,n)&&(y="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(y="onCompositionStart");y&&(RT&&n.locale!=="ko"&&(Jo||y!=="onCompositionStart"?y==="onCompositionEnd"&&Jo&&(E=CT()):(Os=h,sv="value"in Os?Os.value:Os.textContent,Jo=!0)),N=bh(d,y),0<N.length&&(y=new _0(y,t,null,n,h),f.push({event:y,listeners:N}),E?y.data=E:(E=jT(n),E!==null&&(y.data=E)))),(E=S2?A2(t,n):b2(t,n))&&(d=bh(d,"onBeforeInput"),0<d.length&&(h=new _0("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=E))}GT(f,e)})}function Vc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function bh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Cc(t,n),i!=null&&r.unshift(Vc(t,i,s)),i=Cc(t,e),i!=null&&r.push(Vc(t,i,s))),t=t.return}return r}function jo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function j0(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,l=a.alternate,d=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&d!==null&&(a=d,s?(l=Cc(n,i),l!=null&&o.unshift(Vc(n,l,a))):s||(l=Cc(n,i),l!=null&&o.push(Vc(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var z2=/\r\n?/g,U2=/\u0000|\uFFFD/g;function D0(t){return(typeof t=="string"?t:""+t).replace(z2,`
`).replace(U2,"")}function od(t,e,n){if(e=D0(e),D0(t)!==e&&n)throw Error(q(425))}function Ph(){}var wg=null,Ig=null;function Eg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Tg=typeof setTimeout=="function"?setTimeout:void 0,B2=typeof clearTimeout=="function"?clearTimeout:void 0,N0=typeof Promise=="function"?Promise:void 0,G2=typeof queueMicrotask=="function"?queueMicrotask:typeof N0<"u"?function(t){return N0.resolve(null).then(t).catch(W2)}:Tg;function W2(t){setTimeout(function(){throw t})}function lm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),jc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);jc(e)}function Ks(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function $0(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var nl=Math.random().toString(36).slice(2),Sr="__reactFiber$"+nl,Mc="__reactProps$"+nl,Zr="__reactContainer$"+nl,Sg="__reactEvents$"+nl,H2="__reactListeners$"+nl,q2="__reactHandles$"+nl;function zi(t){var e=t[Sr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Zr]||n[Sr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=$0(t);t!==null;){if(n=t[Sr])return n;t=$0(t)}return e}t=n,n=t.parentNode}return null}function pu(t){return t=t[Sr]||t[Zr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ea(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(q(33))}function Vf(t){return t[Mc]||null}var Ag=[],ta=-1;function mi(t){return{current:t}}function Xe(t){0>ta||(t.current=Ag[ta],Ag[ta]=null,ta--)}function qe(t,e){ta++,Ag[ta]=t.current,t.current=e}var ci={},tn=mi(ci),vn=mi(!1),Zi=ci;function Ea(t,e){var n=t.type.contextTypes;if(!n)return ci;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function xn(t){return t=t.childContextTypes,t!=null}function Ch(){Xe(vn),Xe(tn)}function V0(t,e,n){if(tn.current!==ci)throw Error(q(168));qe(tn,e),qe(vn,n)}function HT(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(q(108,kk(t)||"Unknown",s));return ct({},n,r)}function Rh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||ci,Zi=tn.current,qe(tn,t),qe(vn,vn.current),!0}function M0(t,e,n){var r=t.stateNode;if(!r)throw Error(q(169));n?(t=HT(t,e,Zi),r.__reactInternalMemoizedMergedChildContext=t,Xe(vn),Xe(tn),qe(tn,t)):Xe(vn),qe(vn,n)}var Lr=null,Mf=!1,cm=!1;function qT(t){Lr===null?Lr=[t]:Lr.push(t)}function K2(t){Mf=!0,qT(t)}function gi(){if(!cm&&Lr!==null){cm=!0;var t=0,e=Me;try{var n=Lr;for(Me=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Lr=null,Mf=!1}catch(s){throw Lr!==null&&(Lr=Lr.slice(t+1)),vT(ev,gi),s}finally{Me=e,cm=!1}}return null}var na=[],ra=0,kh=null,jh=0,Gn=[],Wn=0,eo=null,zr=1,Ur="";function ji(t,e){na[ra++]=jh,na[ra++]=kh,kh=t,jh=e}function KT(t,e,n){Gn[Wn++]=zr,Gn[Wn++]=Ur,Gn[Wn++]=eo,eo=t;var r=zr;t=Ur;var s=32-ar(r)-1;r&=~(1<<s),n+=1;var i=32-ar(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,zr=1<<32-ar(e)+s|n<<s|r,Ur=i+t}else zr=1<<i|n<<s|r,Ur=t}function cv(t){t.return!==null&&(ji(t,1),KT(t,1,0))}function uv(t){for(;t===kh;)kh=na[--ra],na[ra]=null,jh=na[--ra],na[ra]=null;for(;t===eo;)eo=Gn[--Wn],Gn[Wn]=null,Ur=Gn[--Wn],Gn[Wn]=null,zr=Gn[--Wn],Gn[Wn]=null}var Nn=null,jn=null,nt=!1,ir=null;function QT(t,e){var n=qn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function O0(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Nn=t,jn=Ks(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Nn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=eo!==null?{id:zr,overflow:Ur}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=qn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Nn=t,jn=null,!0):!1;default:return!1}}function bg(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Pg(t){if(nt){var e=jn;if(e){var n=e;if(!O0(t,e)){if(bg(t))throw Error(q(418));e=Ks(n.nextSibling);var r=Nn;e&&O0(t,e)?QT(r,n):(t.flags=t.flags&-4097|2,nt=!1,Nn=t)}}else{if(bg(t))throw Error(q(418));t.flags=t.flags&-4097|2,nt=!1,Nn=t}}}function L0(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Nn=t}function ad(t){if(t!==Nn)return!1;if(!nt)return L0(t),nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Eg(t.type,t.memoizedProps)),e&&(e=jn)){if(bg(t))throw YT(),Error(q(418));for(;e;)QT(t,e),e=Ks(e.nextSibling)}if(L0(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(q(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=Ks(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Nn?Ks(t.stateNode.nextSibling):null;return!0}function YT(){for(var t=jn;t;)t=Ks(t.nextSibling)}function Ta(){jn=Nn=null,nt=!1}function dv(t){ir===null?ir=[t]:ir.push(t)}var Q2=os.ReactCurrentBatchConfig;function Ml(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(q(309));var r=n.stateNode}if(!r)throw Error(q(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(q(284));if(!n._owner)throw Error(q(290,t))}return t}function ld(t,e){throw t=Object.prototype.toString.call(e),Error(q(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function F0(t){var e=t._init;return e(t._payload)}function JT(t){function e(I,_){if(t){var x=I.deletions;x===null?(I.deletions=[_],I.flags|=16):x.push(_)}}function n(I,_){if(!t)return null;for(;_!==null;)e(I,_),_=_.sibling;return null}function r(I,_){for(I=new Map;_!==null;)_.key!==null?I.set(_.key,_):I.set(_.index,_),_=_.sibling;return I}function s(I,_){return I=Xs(I,_),I.index=0,I.sibling=null,I}function i(I,_,x){return I.index=x,t?(x=I.alternate,x!==null?(x=x.index,x<_?(I.flags|=2,_):x):(I.flags|=2,_)):(I.flags|=1048576,_)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,_,x,j){return _===null||_.tag!==6?(_=gm(x,I.mode,j),_.return=I,_):(_=s(_,x),_.return=I,_)}function l(I,_,x,j){var $=x.type;return $===Yo?h(I,_,x.props.children,j,x.key):_!==null&&(_.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Cs&&F0($)===_.type)?(j=s(_,x.props),j.ref=Ml(I,_,x),j.return=I,j):(j=Jd(x.type,x.key,x.props,null,I.mode,j),j.ref=Ml(I,_,x),j.return=I,j)}function d(I,_,x,j){return _===null||_.tag!==4||_.stateNode.containerInfo!==x.containerInfo||_.stateNode.implementation!==x.implementation?(_=ym(x,I.mode,j),_.return=I,_):(_=s(_,x.children||[]),_.return=I,_)}function h(I,_,x,j,$){return _===null||_.tag!==7?(_=Qi(x,I.mode,j,$),_.return=I,_):(_=s(_,x),_.return=I,_)}function f(I,_,x){if(typeof _=="string"&&_!==""||typeof _=="number")return _=gm(""+_,I.mode,x),_.return=I,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case Ju:return x=Jd(_.type,_.key,_.props,null,I.mode,x),x.ref=Ml(I,null,_),x.return=I,x;case Qo:return _=ym(_,I.mode,x),_.return=I,_;case Cs:var j=_._init;return f(I,j(_._payload),x)}if(ql(_)||jl(_))return _=Qi(_,I.mode,x,null),_.return=I,_;ld(I,_)}return null}function m(I,_,x,j){var $=_!==null?_.key:null;if(typeof x=="string"&&x!==""||typeof x=="number")return $!==null?null:a(I,_,""+x,j);if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ju:return x.key===$?l(I,_,x,j):null;case Qo:return x.key===$?d(I,_,x,j):null;case Cs:return $=x._init,m(I,_,$(x._payload),j)}if(ql(x)||jl(x))return $!==null?null:h(I,_,x,j,null);ld(I,x)}return null}function w(I,_,x,j,$){if(typeof j=="string"&&j!==""||typeof j=="number")return I=I.get(x)||null,a(_,I,""+j,$);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case Ju:return I=I.get(j.key===null?x:j.key)||null,l(_,I,j,$);case Qo:return I=I.get(j.key===null?x:j.key)||null,d(_,I,j,$);case Cs:var N=j._init;return w(I,_,x,N(j._payload),$)}if(ql(j)||jl(j))return I=I.get(x)||null,h(_,I,j,$,null);ld(_,j)}return null}function v(I,_,x,j){for(var $=null,N=null,E=_,y=_=0,T=null;E!==null&&y<x.length;y++){E.index>y?(T=E,E=null):T=E.sibling;var R=m(I,E,x[y],j);if(R===null){E===null&&(E=T);break}t&&E&&R.alternate===null&&e(I,E),_=i(R,_,y),N===null?$=R:N.sibling=R,N=R,E=T}if(y===x.length)return n(I,E),nt&&ji(I,y),$;if(E===null){for(;y<x.length;y++)E=f(I,x[y],j),E!==null&&(_=i(E,_,y),N===null?$=E:N.sibling=E,N=E);return nt&&ji(I,y),$}for(E=r(I,E);y<x.length;y++)T=w(E,I,y,x[y],j),T!==null&&(t&&T.alternate!==null&&E.delete(T.key===null?y:T.key),_=i(T,_,y),N===null?$=T:N.sibling=T,N=T);return t&&E.forEach(function(k){return e(I,k)}),nt&&ji(I,y),$}function S(I,_,x,j){var $=jl(x);if(typeof $!="function")throw Error(q(150));if(x=$.call(x),x==null)throw Error(q(151));for(var N=$=null,E=_,y=_=0,T=null,R=x.next();E!==null&&!R.done;y++,R=x.next()){E.index>y?(T=E,E=null):T=E.sibling;var k=m(I,E,R.value,j);if(k===null){E===null&&(E=T);break}t&&E&&k.alternate===null&&e(I,E),_=i(k,_,y),N===null?$=k:N.sibling=k,N=k,E=T}if(R.done)return n(I,E),nt&&ji(I,y),$;if(E===null){for(;!R.done;y++,R=x.next())R=f(I,R.value,j),R!==null&&(_=i(R,_,y),N===null?$=R:N.sibling=R,N=R);return nt&&ji(I,y),$}for(E=r(I,E);!R.done;y++,R=x.next())R=w(E,I,y,R.value,j),R!==null&&(t&&R.alternate!==null&&E.delete(R.key===null?y:R.key),_=i(R,_,y),N===null?$=R:N.sibling=R,N=R);return t&&E.forEach(function(C){return e(I,C)}),nt&&ji(I,y),$}function A(I,_,x,j){if(typeof x=="object"&&x!==null&&x.type===Yo&&x.key===null&&(x=x.props.children),typeof x=="object"&&x!==null){switch(x.$$typeof){case Ju:e:{for(var $=x.key,N=_;N!==null;){if(N.key===$){if($=x.type,$===Yo){if(N.tag===7){n(I,N.sibling),_=s(N,x.props.children),_.return=I,I=_;break e}}else if(N.elementType===$||typeof $=="object"&&$!==null&&$.$$typeof===Cs&&F0($)===N.type){n(I,N.sibling),_=s(N,x.props),_.ref=Ml(I,N,x),_.return=I,I=_;break e}n(I,N);break}else e(I,N);N=N.sibling}x.type===Yo?(_=Qi(x.props.children,I.mode,j,x.key),_.return=I,I=_):(j=Jd(x.type,x.key,x.props,null,I.mode,j),j.ref=Ml(I,_,x),j.return=I,I=j)}return o(I);case Qo:e:{for(N=x.key;_!==null;){if(_.key===N)if(_.tag===4&&_.stateNode.containerInfo===x.containerInfo&&_.stateNode.implementation===x.implementation){n(I,_.sibling),_=s(_,x.children||[]),_.return=I,I=_;break e}else{n(I,_);break}else e(I,_);_=_.sibling}_=ym(x,I.mode,j),_.return=I,I=_}return o(I);case Cs:return N=x._init,A(I,_,N(x._payload),j)}if(ql(x))return v(I,_,x,j);if(jl(x))return S(I,_,x,j);ld(I,x)}return typeof x=="string"&&x!==""||typeof x=="number"?(x=""+x,_!==null&&_.tag===6?(n(I,_.sibling),_=s(_,x),_.return=I,I=_):(n(I,_),_=gm(x,I.mode,j),_.return=I,I=_),o(I)):n(I,_)}return A}var Sa=JT(!0),XT=JT(!1),Dh=mi(null),Nh=null,sa=null,hv=null;function fv(){hv=sa=Nh=null}function pv(t){var e=Dh.current;Xe(Dh),t._currentValue=e}function Cg(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function fa(t,e){Nh=t,hv=sa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(fn=!0),t.firstContext=null)}function Qn(t){var e=t._currentValue;if(hv!==t)if(t={context:t,memoizedValue:e,next:null},sa===null){if(Nh===null)throw Error(q(308));sa=t,Nh.dependencies={lanes:0,firstContext:t}}else sa=sa.next=t;return e}var Ui=null;function mv(t){Ui===null?Ui=[t]:Ui.push(t)}function ZT(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,mv(e)):(n.next=s.next,s.next=n),e.interleaved=n,es(t,r)}function es(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Rs=!1;function gv(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function eS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Hr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Qs(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,ke&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,es(t,n)}return s=r.interleaved,s===null?(e.next=e,mv(r)):(e.next=s.next,s.next=e),r.interleaved=e,es(t,n)}function Wd(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,tv(t,n)}}function z0(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function $h(t,e,n,r){var s=t.updateQueue;Rs=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,d=l.next;l.next=null,o===null?i=d:o.next=d,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=l))}if(i!==null){var f=s.baseState;o=0,h=d=l=null,a=i;do{var m=a.lane,w=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:w,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var v=t,S=a;switch(m=e,w=n,S.tag){case 1:if(v=S.payload,typeof v=="function"){f=v.call(w,f,m);break e}f=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=S.payload,m=typeof v=="function"?v.call(w,f,m):v,m==null)break e;f=ct({},f,m);break e;case 2:Rs=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else w={eventTime:w,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=w,l=f):h=h.next=w,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(l=f),s.baseState=l,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);no|=o,t.lanes=o,t.memoizedState=f}}function U0(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(q(191,s));s.call(r)}}}var mu={},Rr=mi(mu),Oc=mi(mu),Lc=mi(mu);function Bi(t){if(t===mu)throw Error(q(174));return t}function yv(t,e){switch(qe(Lc,e),qe(Oc,t),qe(Rr,mu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:cg(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=cg(e,t)}Xe(Rr),qe(Rr,e)}function Aa(){Xe(Rr),Xe(Oc),Xe(Lc)}function tS(t){Bi(Lc.current);var e=Bi(Rr.current),n=cg(e,t.type);e!==n&&(qe(Oc,t),qe(Rr,n))}function vv(t){Oc.current===t&&(Xe(Rr),Xe(Oc))}var st=mi(0);function Vh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var um=[];function xv(){for(var t=0;t<um.length;t++)um[t]._workInProgressVersionPrimary=null;um.length=0}var Hd=os.ReactCurrentDispatcher,dm=os.ReactCurrentBatchConfig,to=0,lt=null,Pt=null,Vt=null,Mh=!1,uc=!1,Fc=0,Y2=0;function qt(){throw Error(q(321))}function _v(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!hr(t[n],e[n]))return!1;return!0}function wv(t,e,n,r,s,i){if(to=i,lt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Hd.current=t===null||t.memoizedState===null?ej:tj,t=n(r,s),uc){i=0;do{if(uc=!1,Fc=0,25<=i)throw Error(q(301));i+=1,Vt=Pt=null,e.updateQueue=null,Hd.current=nj,t=n(r,s)}while(uc)}if(Hd.current=Oh,e=Pt!==null&&Pt.next!==null,to=0,Vt=Pt=lt=null,Mh=!1,e)throw Error(q(300));return t}function Iv(){var t=Fc!==0;return Fc=0,t}function _r(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Vt===null?lt.memoizedState=Vt=t:Vt=Vt.next=t,Vt}function Yn(){if(Pt===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=Pt.next;var e=Vt===null?lt.memoizedState:Vt.next;if(e!==null)Vt=e,Pt=t;else{if(t===null)throw Error(q(310));Pt=t,t={memoizedState:Pt.memoizedState,baseState:Pt.baseState,baseQueue:Pt.baseQueue,queue:Pt.queue,next:null},Vt===null?lt.memoizedState=Vt=t:Vt=Vt.next=t}return Vt}function zc(t,e){return typeof e=="function"?e(t):e}function hm(t){var e=Yn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=Pt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,l=null,d=i;do{var h=d.lane;if((to&h)===h)l!==null&&(l=l.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};l===null?(a=l=f,o=r):l=l.next=f,lt.lanes|=h,no|=h}d=d.next}while(d!==null&&d!==i);l===null?o=r:l.next=a,hr(r,e.memoizedState)||(fn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,lt.lanes|=i,no|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function fm(t){var e=Yn(),n=e.queue;if(n===null)throw Error(q(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);hr(i,e.memoizedState)||(fn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function nS(){}function rS(t,e){var n=lt,r=Yn(),s=e(),i=!hr(r.memoizedState,s);if(i&&(r.memoizedState=s,fn=!0),r=r.queue,Ev(oS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||Vt!==null&&Vt.memoizedState.tag&1){if(n.flags|=2048,Uc(9,iS.bind(null,n,r,s,e),void 0,null),Lt===null)throw Error(q(349));to&30||sS(n,e,s)}return s}function sS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function iS(t,e,n,r){e.value=n,e.getSnapshot=r,aS(e)&&lS(t)}function oS(t,e,n){return n(function(){aS(e)&&lS(t)})}function aS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!hr(t,n)}catch{return!0}}function lS(t){var e=es(t,1);e!==null&&lr(e,t,1,-1)}function B0(t){var e=_r();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:zc,lastRenderedState:t},e.queue=t,t=t.dispatch=Z2.bind(null,lt,t),[e.memoizedState,t]}function Uc(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function cS(){return Yn().memoizedState}function qd(t,e,n,r){var s=_r();lt.flags|=t,s.memoizedState=Uc(1|e,n,void 0,r===void 0?null:r)}function Of(t,e,n,r){var s=Yn();r=r===void 0?null:r;var i=void 0;if(Pt!==null){var o=Pt.memoizedState;if(i=o.destroy,r!==null&&_v(r,o.deps)){s.memoizedState=Uc(e,n,i,r);return}}lt.flags|=t,s.memoizedState=Uc(1|e,n,i,r)}function G0(t,e){return qd(8390656,8,t,e)}function Ev(t,e){return Of(2048,8,t,e)}function uS(t,e){return Of(4,2,t,e)}function dS(t,e){return Of(4,4,t,e)}function hS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function fS(t,e,n){return n=n!=null?n.concat([t]):null,Of(4,4,hS.bind(null,e,t),n)}function Tv(){}function pS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&_v(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function mS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&_v(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function gS(t,e,n){return to&21?(hr(n,e)||(n=wT(),lt.lanes|=n,no|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,fn=!0),t.memoizedState=n)}function J2(t,e){var n=Me;Me=n!==0&&4>n?n:4,t(!0);var r=dm.transition;dm.transition={};try{t(!1),e()}finally{Me=n,dm.transition=r}}function yS(){return Yn().memoizedState}function X2(t,e,n){var r=Js(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},vS(t))xS(e,n);else if(n=ZT(t,e,n,r),n!==null){var s=on();lr(n,t,r,s),_S(n,e,r)}}function Z2(t,e,n){var r=Js(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(vS(t))xS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,hr(a,o)){var l=e.interleaved;l===null?(s.next=s,mv(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}n=ZT(t,e,s,r),n!==null&&(s=on(),lr(n,t,r,s),_S(n,e,r))}}function vS(t){var e=t.alternate;return t===lt||e!==null&&e===lt}function xS(t,e){uc=Mh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function _S(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,tv(t,n)}}var Oh={readContext:Qn,useCallback:qt,useContext:qt,useEffect:qt,useImperativeHandle:qt,useInsertionEffect:qt,useLayoutEffect:qt,useMemo:qt,useReducer:qt,useRef:qt,useState:qt,useDebugValue:qt,useDeferredValue:qt,useTransition:qt,useMutableSource:qt,useSyncExternalStore:qt,useId:qt,unstable_isNewReconciler:!1},ej={readContext:Qn,useCallback:function(t,e){return _r().memoizedState=[t,e===void 0?null:e],t},useContext:Qn,useEffect:G0,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,qd(4194308,4,hS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return qd(4194308,4,t,e)},useInsertionEffect:function(t,e){return qd(4,2,t,e)},useMemo:function(t,e){var n=_r();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=_r();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=X2.bind(null,lt,t),[r.memoizedState,t]},useRef:function(t){var e=_r();return t={current:t},e.memoizedState=t},useState:B0,useDebugValue:Tv,useDeferredValue:function(t){return _r().memoizedState=t},useTransition:function(){var t=B0(!1),e=t[0];return t=J2.bind(null,t[1]),_r().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=lt,s=_r();if(nt){if(n===void 0)throw Error(q(407));n=n()}else{if(n=e(),Lt===null)throw Error(q(349));to&30||sS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,G0(oS.bind(null,r,i,t),[t]),r.flags|=2048,Uc(9,iS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=_r(),e=Lt.identifierPrefix;if(nt){var n=Ur,r=zr;n=(r&~(1<<32-ar(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Fc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Y2++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},tj={readContext:Qn,useCallback:pS,useContext:Qn,useEffect:Ev,useImperativeHandle:fS,useInsertionEffect:uS,useLayoutEffect:dS,useMemo:mS,useReducer:hm,useRef:cS,useState:function(){return hm(zc)},useDebugValue:Tv,useDeferredValue:function(t){var e=Yn();return gS(e,Pt.memoizedState,t)},useTransition:function(){var t=hm(zc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:nS,useSyncExternalStore:rS,useId:yS,unstable_isNewReconciler:!1},nj={readContext:Qn,useCallback:pS,useContext:Qn,useEffect:Ev,useImperativeHandle:fS,useInsertionEffect:uS,useLayoutEffect:dS,useMemo:mS,useReducer:fm,useRef:cS,useState:function(){return fm(zc)},useDebugValue:Tv,useDeferredValue:function(t){var e=Yn();return Pt===null?e.memoizedState=t:gS(e,Pt.memoizedState,t)},useTransition:function(){var t=fm(zc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:nS,useSyncExternalStore:rS,useId:yS,unstable_isNewReconciler:!1};function nr(t,e){if(t&&t.defaultProps){e=ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Rg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Lf={isMounted:function(t){return(t=t._reactInternals)?xo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=on(),s=Js(t),i=Hr(r,s);i.payload=e,n!=null&&(i.callback=n),e=Qs(t,i,s),e!==null&&(lr(e,t,s,r),Wd(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=on(),s=Js(t),i=Hr(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=Qs(t,i,s),e!==null&&(lr(e,t,s,r),Wd(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=on(),r=Js(t),s=Hr(n,r);s.tag=2,e!=null&&(s.callback=e),e=Qs(t,s,r),e!==null&&(lr(e,t,r,n),Wd(e,t,r))}};function W0(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Nc(n,r)||!Nc(s,i):!0}function wS(t,e,n){var r=!1,s=ci,i=e.contextType;return typeof i=="object"&&i!==null?i=Qn(i):(s=xn(e)?Zi:tn.current,r=e.contextTypes,i=(r=r!=null)?Ea(t,s):ci),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Lf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function H0(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Lf.enqueueReplaceState(e,e.state,null)}function kg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},gv(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Qn(i):(i=xn(e)?Zi:tn.current,s.context=Ea(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Rg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Lf.enqueueReplaceState(s,s.state,null),$h(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function ba(t,e){try{var n="",r=e;do n+=Rk(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function pm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function jg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var rj=typeof WeakMap=="function"?WeakMap:Map;function IS(t,e,n){n=Hr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Fh||(Fh=!0,Ug=r),jg(t,e)},n}function ES(t,e,n){n=Hr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){jg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){jg(t,e),typeof r!="function"&&(Ys===null?Ys=new Set([this]):Ys.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function q0(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new rj;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=yj.bind(null,t,e,n),e.then(t,t))}function K0(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Q0(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Hr(-1,1),e.tag=2,Qs(n,e,1))),n.lanes|=1),t)}var sj=os.ReactCurrentOwner,fn=!1;function rn(t,e,n,r){e.child=t===null?XT(e,null,n,r):Sa(e,t.child,n,r)}function Y0(t,e,n,r,s){n=n.render;var i=e.ref;return fa(e,s),r=wv(t,e,n,r,i,s),n=Iv(),t!==null&&!fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(nt&&n&&cv(e),e.flags|=1,rn(t,e,r,s),e.child)}function J0(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!jv(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,TS(t,e,i,r,s)):(t=Jd(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Nc,n(o,r)&&t.ref===e.ref)return ts(t,e,s)}return e.flags|=1,t=Xs(i,r),t.ref=e.ref,t.return=e,e.child=t}function TS(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Nc(i,r)&&t.ref===e.ref)if(fn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(fn=!0);else return e.lanes=t.lanes,ts(t,e,s)}return Dg(t,e,n,r,s)}function SS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},qe(oa,bn),bn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,qe(oa,bn),bn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,qe(oa,bn),bn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,qe(oa,bn),bn|=r;return rn(t,e,s,n),e.child}function AS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Dg(t,e,n,r,s){var i=xn(n)?Zi:tn.current;return i=Ea(e,i),fa(e,s),n=wv(t,e,n,r,i,s),r=Iv(),t!==null&&!fn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,ts(t,e,s)):(nt&&r&&cv(e),e.flags|=1,rn(t,e,n,s),e.child)}function X0(t,e,n,r,s){if(xn(n)){var i=!0;Rh(e)}else i=!1;if(fa(e,s),e.stateNode===null)Kd(t,e),wS(e,n,r),kg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Qn(d):(d=xn(n)?Zi:tn.current,d=Ea(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==d)&&H0(e,o,r,d),Rs=!1;var m=e.memoizedState;o.state=m,$h(e,r,o,s),l=e.memoizedState,a!==r||m!==l||vn.current||Rs?(typeof h=="function"&&(Rg(e,n,h,r),l=e.memoizedState),(a=Rs||W0(e,n,a,r,m,l,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),o.props=r,o.state=l,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,eS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:nr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=Qn(l):(l=xn(n)?Zi:tn.current,l=Ea(e,l));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==l)&&H0(e,o,r,l),Rs=!1,m=e.memoizedState,o.state=m,$h(e,r,o,s);var v=e.memoizedState;a!==f||m!==v||vn.current||Rs?(typeof w=="function"&&(Rg(e,n,w,r),v=e.memoizedState),(d=Rs||W0(e,n,d,r,m,v,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,v,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,v,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=v),o.props=r,o.state=v,o.context=l,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Ng(t,e,n,r,i,s)}function Ng(t,e,n,r,s,i){AS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&M0(e,n,!1),ts(t,e,i);r=e.stateNode,sj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Sa(e,t.child,null,i),e.child=Sa(e,null,a,i)):rn(t,e,a,i),e.memoizedState=r.state,s&&M0(e,n,!0),e.child}function bS(t){var e=t.stateNode;e.pendingContext?V0(t,e.pendingContext,e.pendingContext!==e.context):e.context&&V0(t,e.context,!1),yv(t,e.containerInfo)}function Z0(t,e,n,r,s){return Ta(),dv(s),e.flags|=256,rn(t,e,n,r),e.child}var $g={dehydrated:null,treeContext:null,retryLane:0};function Vg(t){return{baseLanes:t,cachePool:null,transitions:null}}function PS(t,e,n){var r=e.pendingProps,s=st.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),qe(st,s&1),t===null)return Pg(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Uf(o,r,0,null),t=Qi(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Vg(n),e.memoizedState=$g,t):Sv(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return ij(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=Xs(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=Xs(a,i):(i=Qi(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Vg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=$g,r}return i=t.child,t=i.sibling,r=Xs(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Sv(t,e){return e=Uf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function cd(t,e,n,r){return r!==null&&dv(r),Sa(e,t.child,null,n),t=Sv(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function ij(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=pm(Error(q(422))),cd(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Uf({mode:"visible",children:r.children},s,0,null),i=Qi(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Sa(e,t.child,null,o),e.child.memoizedState=Vg(o),e.memoizedState=$g,i);if(!(e.mode&1))return cd(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(q(419)),r=pm(i,r,void 0),cd(t,e,o,r)}if(a=(o&t.childLanes)!==0,fn||a){if(r=Lt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,es(t,s),lr(r,t,s,-1))}return kv(),r=pm(Error(q(421))),cd(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=vj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,jn=Ks(s.nextSibling),Nn=e,nt=!0,ir=null,t!==null&&(Gn[Wn++]=zr,Gn[Wn++]=Ur,Gn[Wn++]=eo,zr=t.id,Ur=t.overflow,eo=e),e=Sv(e,r.children),e.flags|=4096,e)}function ew(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Cg(t.return,e,n)}function mm(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function CS(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(rn(t,e,r.children,n),r=st.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ew(t,n,e);else if(t.tag===19)ew(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(qe(st,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Vh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),mm(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Vh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}mm(e,!0,n,null,i);break;case"together":mm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Kd(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function ts(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),no|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(q(153));if(e.child!==null){for(t=e.child,n=Xs(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Xs(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function oj(t,e,n){switch(e.tag){case 3:bS(e),Ta();break;case 5:tS(e);break;case 1:xn(e.type)&&Rh(e);break;case 4:yv(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;qe(Dh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(qe(st,st.current&1),e.flags|=128,null):n&e.child.childLanes?PS(t,e,n):(qe(st,st.current&1),t=ts(t,e,n),t!==null?t.sibling:null);qe(st,st.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return CS(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),qe(st,st.current),r)break;return null;case 22:case 23:return e.lanes=0,SS(t,e,n)}return ts(t,e,n)}var RS,Mg,kS,jS;RS=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Mg=function(){};kS=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,Bi(Rr.current);var i=null;switch(n){case"input":s=ig(t,s),r=ig(t,r),i=[];break;case"select":s=ct({},s,{value:void 0}),r=ct({},r,{value:void 0}),i=[];break;case"textarea":s=lg(t,s),r=lg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Ph)}ug(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(bc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var l=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&l!==a&&(l!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(i||(i=[]),i.push(d,n)),n=l;else d==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(d,l)):d==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(d,""+l):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(bc.hasOwnProperty(d)?(l!=null&&d==="onScroll"&&Ye("scroll",t),i||a===l||(i=[])):(i=i||[]).push(d,l))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};jS=function(t,e,n,r){n!==r&&(e.flags|=4)};function Ol(t,e){if(!nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Kt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function aj(t,e,n){var r=e.pendingProps;switch(uv(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Kt(e),null;case 1:return xn(e.type)&&Ch(),Kt(e),null;case 3:return r=e.stateNode,Aa(),Xe(vn),Xe(tn),xv(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(ad(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ir!==null&&(Wg(ir),ir=null))),Mg(t,e),Kt(e),null;case 5:vv(e);var s=Bi(Lc.current);if(n=e.type,t!==null&&e.stateNode!=null)kS(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(q(166));return Kt(e),null}if(t=Bi(Rr.current),ad(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Sr]=e,r[Mc]=i,t=(e.mode&1)!==0,n){case"dialog":Ye("cancel",r),Ye("close",r);break;case"iframe":case"object":case"embed":Ye("load",r);break;case"video":case"audio":for(s=0;s<Ql.length;s++)Ye(Ql[s],r);break;case"source":Ye("error",r);break;case"img":case"image":case"link":Ye("error",r),Ye("load",r);break;case"details":Ye("toggle",r);break;case"input":c0(r,i),Ye("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Ye("invalid",r);break;case"textarea":d0(r,i),Ye("invalid",r)}ug(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&od(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&od(r.textContent,a,t),s=["children",""+a]):bc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Ye("scroll",r)}switch(n){case"input":Xu(r),u0(r,i,!0);break;case"textarea":Xu(r),h0(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Ph)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=oT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Sr]=e,t[Mc]=r,RS(t,e,!1,!1),e.stateNode=t;e:{switch(o=dg(n,r),n){case"dialog":Ye("cancel",t),Ye("close",t),s=r;break;case"iframe":case"object":case"embed":Ye("load",t),s=r;break;case"video":case"audio":for(s=0;s<Ql.length;s++)Ye(Ql[s],t);s=r;break;case"source":Ye("error",t),s=r;break;case"img":case"image":case"link":Ye("error",t),Ye("load",t),s=r;break;case"details":Ye("toggle",t),s=r;break;case"input":c0(t,r),s=ig(t,r),Ye("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=ct({},r,{value:void 0}),Ye("invalid",t);break;case"textarea":d0(t,r),s=lg(t,r),Ye("invalid",t);break;default:s=r}ug(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?cT(t,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&aT(t,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Pc(t,l):typeof l=="number"&&Pc(t,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(bc.hasOwnProperty(i)?l!=null&&i==="onScroll"&&Ye("scroll",t):l!=null&&Qy(t,i,l,o))}switch(n){case"input":Xu(t),u0(t,r,!1);break;case"textarea":Xu(t),h0(t);break;case"option":r.value!=null&&t.setAttribute("value",""+li(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?ca(t,!!r.multiple,i,!1):r.defaultValue!=null&&ca(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Ph)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Kt(e),null;case 6:if(t&&e.stateNode!=null)jS(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(q(166));if(n=Bi(Lc.current),Bi(Rr.current),ad(e)){if(r=e.stateNode,n=e.memoizedProps,r[Sr]=e,(i=r.nodeValue!==n)&&(t=Nn,t!==null))switch(t.tag){case 3:od(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&od(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Sr]=e,e.stateNode=r}return Kt(e),null;case 13:if(Xe(st),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(nt&&jn!==null&&e.mode&1&&!(e.flags&128))YT(),Ta(),e.flags|=98560,i=!1;else if(i=ad(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(q(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(q(317));i[Sr]=e}else Ta(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Kt(e),i=!1}else ir!==null&&(Wg(ir),ir=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||st.current&1?Rt===0&&(Rt=3):kv())),e.updateQueue!==null&&(e.flags|=4),Kt(e),null);case 4:return Aa(),Mg(t,e),t===null&&$c(e.stateNode.containerInfo),Kt(e),null;case 10:return pv(e.type._context),Kt(e),null;case 17:return xn(e.type)&&Ch(),Kt(e),null;case 19:if(Xe(st),i=e.memoizedState,i===null)return Kt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Ol(i,!1);else{if(Rt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=Vh(t),o!==null){for(e.flags|=128,Ol(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return qe(st,st.current&1|2),e.child}t=t.sibling}i.tail!==null&&ft()>Pa&&(e.flags|=128,r=!0,Ol(i,!1),e.lanes=4194304)}else{if(!r)if(t=Vh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ol(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!nt)return Kt(e),null}else 2*ft()-i.renderingStartTime>Pa&&n!==1073741824&&(e.flags|=128,r=!0,Ol(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ft(),e.sibling=null,n=st.current,qe(st,r?n&1|2:n&1),e):(Kt(e),null);case 22:case 23:return Rv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?bn&1073741824&&(Kt(e),e.subtreeFlags&6&&(e.flags|=8192)):Kt(e),null;case 24:return null;case 25:return null}throw Error(q(156,e.tag))}function lj(t,e){switch(uv(e),e.tag){case 1:return xn(e.type)&&Ch(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Aa(),Xe(vn),Xe(tn),xv(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return vv(e),null;case 13:if(Xe(st),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(q(340));Ta()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Xe(st),null;case 4:return Aa(),null;case 10:return pv(e.type._context),null;case 22:case 23:return Rv(),null;case 24:return null;default:return null}}var ud=!1,Xt=!1,cj=typeof WeakSet=="function"?WeakSet:Set,re=null;function ia(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){dt(t,e,r)}else n.current=null}function Og(t,e,n){try{n()}catch(r){dt(t,e,r)}}var tw=!1;function uj(t,e){if(wg=Sh,t=MT(),lv(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var w;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(l=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(w=f.firstChild)!==null;)m=f,f=w;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(l=o),(w=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=w}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ig={focusedElem:t,selectionRange:n},Sh=!1,re=e;re!==null;)if(e=re,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,re=t;else for(;re!==null;){e=re;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var S=v.memoizedProps,A=v.memoizedState,I=e.stateNode,_=I.getSnapshotBeforeUpdate(e.elementType===e.type?S:nr(e.type,S),A);I.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var x=e.stateNode.containerInfo;x.nodeType===1?x.textContent="":x.nodeType===9&&x.documentElement&&x.removeChild(x.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(q(163))}}catch(j){dt(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,re=t;break}re=e.return}return v=tw,tw=!1,v}function dc(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Og(e,n,i)}s=s.next}while(s!==r)}}function Ff(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Lg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function DS(t){var e=t.alternate;e!==null&&(t.alternate=null,DS(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Sr],delete e[Mc],delete e[Sg],delete e[H2],delete e[q2])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function NS(t){return t.tag===5||t.tag===3||t.tag===4}function nw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||NS(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Fg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ph));else if(r!==4&&(t=t.child,t!==null))for(Fg(t,e,n),t=t.sibling;t!==null;)Fg(t,e,n),t=t.sibling}function zg(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(zg(t,e,n),t=t.sibling;t!==null;)zg(t,e,n),t=t.sibling}var zt=null,rr=!1;function Is(t,e,n){for(n=n.child;n!==null;)$S(t,e,n),n=n.sibling}function $S(t,e,n){if(Cr&&typeof Cr.onCommitFiberUnmount=="function")try{Cr.onCommitFiberUnmount(jf,n)}catch{}switch(n.tag){case 5:Xt||ia(n,e);case 6:var r=zt,s=rr;zt=null,Is(t,e,n),zt=r,rr=s,zt!==null&&(rr?(t=zt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):zt.removeChild(n.stateNode));break;case 18:zt!==null&&(rr?(t=zt,n=n.stateNode,t.nodeType===8?lm(t.parentNode,n):t.nodeType===1&&lm(t,n),jc(t)):lm(zt,n.stateNode));break;case 4:r=zt,s=rr,zt=n.stateNode.containerInfo,rr=!0,Is(t,e,n),zt=r,rr=s;break;case 0:case 11:case 14:case 15:if(!Xt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Og(n,e,o),s=s.next}while(s!==r)}Is(t,e,n);break;case 1:if(!Xt&&(ia(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){dt(n,e,a)}Is(t,e,n);break;case 21:Is(t,e,n);break;case 22:n.mode&1?(Xt=(r=Xt)||n.memoizedState!==null,Is(t,e,n),Xt=r):Is(t,e,n);break;default:Is(t,e,n)}}function rw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new cj),e.forEach(function(r){var s=xj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function Zn(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:zt=a.stateNode,rr=!1;break e;case 3:zt=a.stateNode.containerInfo,rr=!0;break e;case 4:zt=a.stateNode.containerInfo,rr=!0;break e}a=a.return}if(zt===null)throw Error(q(160));$S(i,o,s),zt=null,rr=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(d){dt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)VS(e,t),e=e.sibling}function VS(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Zn(e,t),xr(t),r&4){try{dc(3,t,t.return),Ff(3,t)}catch(S){dt(t,t.return,S)}try{dc(5,t,t.return)}catch(S){dt(t,t.return,S)}}break;case 1:Zn(e,t),xr(t),r&512&&n!==null&&ia(n,n.return);break;case 5:if(Zn(e,t),xr(t),r&512&&n!==null&&ia(n,n.return),t.flags&32){var s=t.stateNode;try{Pc(s,"")}catch(S){dt(t,t.return,S)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&sT(s,i),dg(a,o);var d=dg(a,i);for(o=0;o<l.length;o+=2){var h=l[o],f=l[o+1];h==="style"?cT(s,f):h==="dangerouslySetInnerHTML"?aT(s,f):h==="children"?Pc(s,f):Qy(s,h,f,d)}switch(a){case"input":og(s,i);break;case"textarea":iT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?ca(s,!!i.multiple,w,!1):m!==!!i.multiple&&(i.defaultValue!=null?ca(s,!!i.multiple,i.defaultValue,!0):ca(s,!!i.multiple,i.multiple?[]:"",!1))}s[Mc]=i}catch(S){dt(t,t.return,S)}}break;case 6:if(Zn(e,t),xr(t),r&4){if(t.stateNode===null)throw Error(q(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(S){dt(t,t.return,S)}}break;case 3:if(Zn(e,t),xr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{jc(e.containerInfo)}catch(S){dt(t,t.return,S)}break;case 4:Zn(e,t),xr(t);break;case 13:Zn(e,t),xr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Pv=ft())),r&4&&rw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Xt=(d=Xt)||h,Zn(e,t),Xt=d):Zn(e,t),xr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(re=t,h=t.child;h!==null;){for(f=re=h;re!==null;){switch(m=re,w=m.child,m.tag){case 0:case 11:case 14:case 15:dc(4,m,m.return);break;case 1:ia(m,m.return);var v=m.stateNode;if(typeof v.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(S){dt(r,n,S)}}break;case 5:ia(m,m.return);break;case 22:if(m.memoizedState!==null){iw(f);continue}}w!==null?(w.return=m,re=w):iw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,l=f.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=lT("display",o))}catch(S){dt(t,t.return,S)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(S){dt(t,t.return,S)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:Zn(e,t),xr(t),r&4&&rw(t);break;case 21:break;default:Zn(e,t),xr(t)}}function xr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(NS(n)){var r=n;break e}n=n.return}throw Error(q(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Pc(s,""),r.flags&=-33);var i=nw(t);zg(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=nw(t);Fg(t,a,o);break;default:throw Error(q(161))}}catch(l){dt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function dj(t,e,n){re=t,MS(t)}function MS(t,e,n){for(var r=(t.mode&1)!==0;re!==null;){var s=re,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||ud;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||Xt;a=ud;var d=Xt;if(ud=o,(Xt=l)&&!d)for(re=s;re!==null;)o=re,l=o.child,o.tag===22&&o.memoizedState!==null?ow(s):l!==null?(l.return=o,re=l):ow(s);for(;i!==null;)re=i,MS(i),i=i.sibling;re=s,ud=a,Xt=d}sw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,re=i):sw(t)}}function sw(t){for(;re!==null;){var e=re;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Xt||Ff(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Xt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:nr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&U0(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}U0(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&jc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(q(163))}Xt||e.flags&512&&Lg(e)}catch(m){dt(e,e.return,m)}}if(e===t){re=null;break}if(n=e.sibling,n!==null){n.return=e.return,re=n;break}re=e.return}}function iw(t){for(;re!==null;){var e=re;if(e===t){re=null;break}var n=e.sibling;if(n!==null){n.return=e.return,re=n;break}re=e.return}}function ow(t){for(;re!==null;){var e=re;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Ff(4,e)}catch(l){dt(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(l){dt(e,s,l)}}var i=e.return;try{Lg(e)}catch(l){dt(e,i,l)}break;case 5:var o=e.return;try{Lg(e)}catch(l){dt(e,o,l)}}}catch(l){dt(e,e.return,l)}if(e===t){re=null;break}var a=e.sibling;if(a!==null){a.return=e.return,re=a;break}re=e.return}}var hj=Math.ceil,Lh=os.ReactCurrentDispatcher,Av=os.ReactCurrentOwner,Kn=os.ReactCurrentBatchConfig,ke=0,Lt=null,Et=null,Gt=0,bn=0,oa=mi(0),Rt=0,Bc=null,no=0,zf=0,bv=0,hc=null,hn=null,Pv=0,Pa=1/0,Mr=null,Fh=!1,Ug=null,Ys=null,dd=!1,Ls=null,zh=0,fc=0,Bg=null,Qd=-1,Yd=0;function on(){return ke&6?ft():Qd!==-1?Qd:Qd=ft()}function Js(t){return t.mode&1?ke&2&&Gt!==0?Gt&-Gt:Q2.transition!==null?(Yd===0&&(Yd=wT()),Yd):(t=Me,t!==0||(t=window.event,t=t===void 0?16:PT(t.type)),t):1}function lr(t,e,n,r){if(50<fc)throw fc=0,Bg=null,Error(q(185));hu(t,n,r),(!(ke&2)||t!==Lt)&&(t===Lt&&(!(ke&2)&&(zf|=n),Rt===4&&Ds(t,Gt)),_n(t,r),n===1&&ke===0&&!(e.mode&1)&&(Pa=ft()+500,Mf&&gi()))}function _n(t,e){var n=t.callbackNode;Qk(t,e);var r=Th(t,t===Lt?Gt:0);if(r===0)n!==null&&m0(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&m0(n),e===1)t.tag===0?K2(aw.bind(null,t)):qT(aw.bind(null,t)),G2(function(){!(ke&6)&&gi()}),n=null;else{switch(IT(r)){case 1:n=ev;break;case 4:n=xT;break;case 16:n=Eh;break;case 536870912:n=_T;break;default:n=Eh}n=WS(n,OS.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function OS(t,e){if(Qd=-1,Yd=0,ke&6)throw Error(q(327));var n=t.callbackNode;if(pa()&&t.callbackNode!==n)return null;var r=Th(t,t===Lt?Gt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Uh(t,r);else{e=r;var s=ke;ke|=2;var i=FS();(Lt!==t||Gt!==e)&&(Mr=null,Pa=ft()+500,Ki(t,e));do try{mj();break}catch(a){LS(t,a)}while(!0);fv(),Lh.current=i,ke=s,Et!==null?e=0:(Lt=null,Gt=0,e=Rt)}if(e!==0){if(e===2&&(s=gg(t),s!==0&&(r=s,e=Gg(t,s))),e===1)throw n=Bc,Ki(t,0),Ds(t,r),_n(t,ft()),n;if(e===6)Ds(t,r);else{if(s=t.current.alternate,!(r&30)&&!fj(s)&&(e=Uh(t,r),e===2&&(i=gg(t),i!==0&&(r=i,e=Gg(t,i))),e===1))throw n=Bc,Ki(t,0),Ds(t,r),_n(t,ft()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(q(345));case 2:Di(t,hn,Mr);break;case 3:if(Ds(t,r),(r&130023424)===r&&(e=Pv+500-ft(),10<e)){if(Th(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){on(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Tg(Di.bind(null,t,hn,Mr),e);break}Di(t,hn,Mr);break;case 4:if(Ds(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-ar(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=ft()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*hj(r/1960))-r,10<r){t.timeoutHandle=Tg(Di.bind(null,t,hn,Mr),r);break}Di(t,hn,Mr);break;case 5:Di(t,hn,Mr);break;default:throw Error(q(329))}}}return _n(t,ft()),t.callbackNode===n?OS.bind(null,t):null}function Gg(t,e){var n=hc;return t.current.memoizedState.isDehydrated&&(Ki(t,e).flags|=256),t=Uh(t,e),t!==2&&(e=hn,hn=n,e!==null&&Wg(e)),t}function Wg(t){hn===null?hn=t:hn.push.apply(hn,t)}function fj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!hr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Ds(t,e){for(e&=~bv,e&=~zf,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-ar(e),r=1<<n;t[n]=-1,e&=~r}}function aw(t){if(ke&6)throw Error(q(327));pa();var e=Th(t,0);if(!(e&1))return _n(t,ft()),null;var n=Uh(t,e);if(t.tag!==0&&n===2){var r=gg(t);r!==0&&(e=r,n=Gg(t,r))}if(n===1)throw n=Bc,Ki(t,0),Ds(t,e),_n(t,ft()),n;if(n===6)throw Error(q(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Di(t,hn,Mr),_n(t,ft()),null}function Cv(t,e){var n=ke;ke|=1;try{return t(e)}finally{ke=n,ke===0&&(Pa=ft()+500,Mf&&gi())}}function ro(t){Ls!==null&&Ls.tag===0&&!(ke&6)&&pa();var e=ke;ke|=1;var n=Kn.transition,r=Me;try{if(Kn.transition=null,Me=1,t)return t()}finally{Me=r,Kn.transition=n,ke=e,!(ke&6)&&gi()}}function Rv(){bn=oa.current,Xe(oa)}function Ki(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,B2(n)),Et!==null)for(n=Et.return;n!==null;){var r=n;switch(uv(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Ch();break;case 3:Aa(),Xe(vn),Xe(tn),xv();break;case 5:vv(r);break;case 4:Aa();break;case 13:Xe(st);break;case 19:Xe(st);break;case 10:pv(r.type._context);break;case 22:case 23:Rv()}n=n.return}if(Lt=t,Et=t=Xs(t.current,null),Gt=bn=e,Rt=0,Bc=null,bv=zf=no=0,hn=hc=null,Ui!==null){for(e=0;e<Ui.length;e++)if(n=Ui[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Ui=null}return t}function LS(t,e){do{var n=Et;try{if(fv(),Hd.current=Oh,Mh){for(var r=lt.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Mh=!1}if(to=0,Vt=Pt=lt=null,uc=!1,Fc=0,Av.current=null,n===null||n.return===null){Rt=1,Bc=e,Et=null;break}e:{var i=t,o=n.return,a=n,l=e;if(e=Gt,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var d=l,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=K0(o);if(w!==null){w.flags&=-257,Q0(w,o,a,i,e),w.mode&1&&q0(i,d,e),e=w,l=d;var v=e.updateQueue;if(v===null){var S=new Set;S.add(l),e.updateQueue=S}else v.add(l);break e}else{if(!(e&1)){q0(i,d,e),kv();break e}l=Error(q(426))}}else if(nt&&a.mode&1){var A=K0(o);if(A!==null){!(A.flags&65536)&&(A.flags|=256),Q0(A,o,a,i,e),dv(ba(l,a));break e}}i=l=ba(l,a),Rt!==4&&(Rt=2),hc===null?hc=[i]:hc.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=IS(i,l,e);z0(i,I);break e;case 1:a=l;var _=i.type,x=i.stateNode;if(!(i.flags&128)&&(typeof _.getDerivedStateFromError=="function"||x!==null&&typeof x.componentDidCatch=="function"&&(Ys===null||!Ys.has(x)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=ES(i,a,e);z0(i,j);break e}}i=i.return}while(i!==null)}US(n)}catch($){e=$,Et===n&&n!==null&&(Et=n=n.return);continue}break}while(!0)}function FS(){var t=Lh.current;return Lh.current=Oh,t===null?Oh:t}function kv(){(Rt===0||Rt===3||Rt===2)&&(Rt=4),Lt===null||!(no&268435455)&&!(zf&268435455)||Ds(Lt,Gt)}function Uh(t,e){var n=ke;ke|=2;var r=FS();(Lt!==t||Gt!==e)&&(Mr=null,Ki(t,e));do try{pj();break}catch(s){LS(t,s)}while(!0);if(fv(),ke=n,Lh.current=r,Et!==null)throw Error(q(261));return Lt=null,Gt=0,Rt}function pj(){for(;Et!==null;)zS(Et)}function mj(){for(;Et!==null&&!Fk();)zS(Et)}function zS(t){var e=GS(t.alternate,t,bn);t.memoizedProps=t.pendingProps,e===null?US(t):Et=e,Av.current=null}function US(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=lj(n,e),n!==null){n.flags&=32767,Et=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Rt=6,Et=null;return}}else if(n=aj(n,e,bn),n!==null){Et=n;return}if(e=e.sibling,e!==null){Et=e;return}Et=e=t}while(e!==null);Rt===0&&(Rt=5)}function Di(t,e,n){var r=Me,s=Kn.transition;try{Kn.transition=null,Me=1,gj(t,e,n,r)}finally{Kn.transition=s,Me=r}return null}function gj(t,e,n,r){do pa();while(Ls!==null);if(ke&6)throw Error(q(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(q(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(Yk(t,i),t===Lt&&(Et=Lt=null,Gt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||dd||(dd=!0,WS(Eh,function(){return pa(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=Kn.transition,Kn.transition=null;var o=Me;Me=1;var a=ke;ke|=4,Av.current=null,uj(t,n),VS(n,t),V2(Ig),Sh=!!wg,Ig=wg=null,t.current=n,dj(n),zk(),ke=a,Me=o,Kn.transition=i}else t.current=n;if(dd&&(dd=!1,Ls=t,zh=s),i=t.pendingLanes,i===0&&(Ys=null),Gk(n.stateNode),_n(t,ft()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Fh)throw Fh=!1,t=Ug,Ug=null,t;return zh&1&&t.tag!==0&&pa(),i=t.pendingLanes,i&1?t===Bg?fc++:(fc=0,Bg=t):fc=0,gi(),null}function pa(){if(Ls!==null){var t=IT(zh),e=Kn.transition,n=Me;try{if(Kn.transition=null,Me=16>t?16:t,Ls===null)var r=!1;else{if(t=Ls,Ls=null,zh=0,ke&6)throw Error(q(331));var s=ke;for(ke|=4,re=t.current;re!==null;){var i=re,o=i.child;if(re.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var d=a[l];for(re=d;re!==null;){var h=re;switch(h.tag){case 0:case 11:case 15:dc(8,h,i)}var f=h.child;if(f!==null)f.return=h,re=f;else for(;re!==null;){h=re;var m=h.sibling,w=h.return;if(DS(h),h===d){re=null;break}if(m!==null){m.return=w,re=m;break}re=w}}}var v=i.alternate;if(v!==null){var S=v.child;if(S!==null){v.child=null;do{var A=S.sibling;S.sibling=null,S=A}while(S!==null)}}re=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,re=o;else e:for(;re!==null;){if(i=re,i.flags&2048)switch(i.tag){case 0:case 11:case 15:dc(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,re=I;break e}re=i.return}}var _=t.current;for(re=_;re!==null;){o=re;var x=o.child;if(o.subtreeFlags&2064&&x!==null)x.return=o,re=x;else e:for(o=_;re!==null;){if(a=re,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Ff(9,a)}}catch($){dt(a,a.return,$)}if(a===o){re=null;break e}var j=a.sibling;if(j!==null){j.return=a.return,re=j;break e}re=a.return}}if(ke=s,gi(),Cr&&typeof Cr.onPostCommitFiberRoot=="function")try{Cr.onPostCommitFiberRoot(jf,t)}catch{}r=!0}return r}finally{Me=n,Kn.transition=e}}return!1}function lw(t,e,n){e=ba(n,e),e=IS(t,e,1),t=Qs(t,e,1),e=on(),t!==null&&(hu(t,1,e),_n(t,e))}function dt(t,e,n){if(t.tag===3)lw(t,t,n);else for(;e!==null;){if(e.tag===3){lw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ys===null||!Ys.has(r))){t=ba(n,t),t=ES(e,t,1),e=Qs(e,t,1),t=on(),e!==null&&(hu(e,1,t),_n(e,t));break}}e=e.return}}function yj(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=on(),t.pingedLanes|=t.suspendedLanes&n,Lt===t&&(Gt&n)===n&&(Rt===4||Rt===3&&(Gt&130023424)===Gt&&500>ft()-Pv?Ki(t,0):bv|=n),_n(t,e)}function BS(t,e){e===0&&(t.mode&1?(e=td,td<<=1,!(td&130023424)&&(td=4194304)):e=1);var n=on();t=es(t,e),t!==null&&(hu(t,e,n),_n(t,n))}function vj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),BS(t,n)}function xj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(q(314))}r!==null&&r.delete(e),BS(t,n)}var GS;GS=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||vn.current)fn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return fn=!1,oj(t,e,n);fn=!!(t.flags&131072)}else fn=!1,nt&&e.flags&1048576&&KT(e,jh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Kd(t,e),t=e.pendingProps;var s=Ea(e,tn.current);fa(e,n),s=wv(null,e,r,t,s,n);var i=Iv();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,xn(r)?(i=!0,Rh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,gv(e),s.updater=Lf,e.stateNode=s,s._reactInternals=e,kg(e,r,t,n),e=Ng(null,e,r,!0,i,n)):(e.tag=0,nt&&i&&cv(e),rn(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Kd(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=wj(r),t=nr(r,t),s){case 0:e=Dg(null,e,r,t,n);break e;case 1:e=X0(null,e,r,t,n);break e;case 11:e=Y0(null,e,r,t,n);break e;case 14:e=J0(null,e,r,nr(r.type,t),n);break e}throw Error(q(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:nr(r,s),Dg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:nr(r,s),X0(t,e,r,s,n);case 3:e:{if(bS(e),t===null)throw Error(q(387));r=e.pendingProps,i=e.memoizedState,s=i.element,eS(t,e),$h(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=ba(Error(q(423)),e),e=Z0(t,e,r,n,s);break e}else if(r!==s){s=ba(Error(q(424)),e),e=Z0(t,e,r,n,s);break e}else for(jn=Ks(e.stateNode.containerInfo.firstChild),Nn=e,nt=!0,ir=null,n=XT(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ta(),r===s){e=ts(t,e,n);break e}rn(t,e,r,n)}e=e.child}return e;case 5:return tS(e),t===null&&Pg(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Eg(r,s)?o=null:i!==null&&Eg(r,i)&&(e.flags|=32),AS(t,e),rn(t,e,o,n),e.child;case 6:return t===null&&Pg(e),null;case 13:return PS(t,e,n);case 4:return yv(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Sa(e,null,r,n):rn(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:nr(r,s),Y0(t,e,r,s,n);case 7:return rn(t,e,e.pendingProps,n),e.child;case 8:return rn(t,e,e.pendingProps.children,n),e.child;case 12:return rn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,qe(Dh,r._currentValue),r._currentValue=o,i!==null)if(hr(i.value,o)){if(i.children===s.children&&!vn.current){e=ts(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=Hr(-1,n&-n),l.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?l.next=l:(l.next=h.next,h.next=l),d.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),Cg(i.return,n,e),a.lanes|=n;break}l=l.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(q(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Cg(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}rn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,fa(e,n),s=Qn(s),r=r(s),e.flags|=1,rn(t,e,r,n),e.child;case 14:return r=e.type,s=nr(r,e.pendingProps),s=nr(r.type,s),J0(t,e,r,s,n);case 15:return TS(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:nr(r,s),Kd(t,e),e.tag=1,xn(r)?(t=!0,Rh(e)):t=!1,fa(e,n),wS(e,r,s),kg(e,r,s,n),Ng(null,e,r,!0,t,n);case 19:return CS(t,e,n);case 22:return SS(t,e,n)}throw Error(q(156,e.tag))};function WS(t,e){return vT(t,e)}function _j(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function qn(t,e,n,r){return new _j(t,e,n,r)}function jv(t){return t=t.prototype,!(!t||!t.isReactComponent)}function wj(t){if(typeof t=="function")return jv(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Jy)return 11;if(t===Xy)return 14}return 2}function Xs(t,e){var n=t.alternate;return n===null?(n=qn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Jd(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")jv(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Yo:return Qi(n.children,s,i,e);case Yy:o=8,s|=8;break;case tg:return t=qn(12,n,e,s|2),t.elementType=tg,t.lanes=i,t;case ng:return t=qn(13,n,e,s),t.elementType=ng,t.lanes=i,t;case rg:return t=qn(19,n,e,s),t.elementType=rg,t.lanes=i,t;case tT:return Uf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ZE:o=10;break e;case eT:o=9;break e;case Jy:o=11;break e;case Xy:o=14;break e;case Cs:o=16,r=null;break e}throw Error(q(130,t==null?t:typeof t,""))}return e=qn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function Qi(t,e,n,r){return t=qn(7,t,r,e),t.lanes=n,t}function Uf(t,e,n,r){return t=qn(22,t,r,e),t.elementType=tT,t.lanes=n,t.stateNode={isHidden:!1},t}function gm(t,e,n){return t=qn(6,t,null,e),t.lanes=n,t}function ym(t,e,n){return e=qn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Ij(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Jp(0),this.expirationTimes=Jp(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Jp(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Dv(t,e,n,r,s,i,o,a,l){return t=new Ij(t,e,n,a,l),e===1?(e=1,i===!0&&(e|=8)):e=0,i=qn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},gv(i),t}function Ej(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qo,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function HS(t){if(!t)return ci;t=t._reactInternals;e:{if(xo(t)!==t||t.tag!==1)throw Error(q(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(xn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(q(171))}if(t.tag===1){var n=t.type;if(xn(n))return HT(t,n,e)}return e}function qS(t,e,n,r,s,i,o,a,l){return t=Dv(n,r,!0,t,s,i,o,a,l),t.context=HS(null),n=t.current,r=on(),s=Js(n),i=Hr(r,s),i.callback=e??null,Qs(n,i,s),t.current.lanes=s,hu(t,s,r),_n(t,r),t}function Bf(t,e,n,r){var s=e.current,i=on(),o=Js(s);return n=HS(n),e.context===null?e.context=n:e.pendingContext=n,e=Hr(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Qs(s,e,o),t!==null&&(lr(t,s,o,i),Wd(t,s,o)),o}function Bh(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function cw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Nv(t,e){cw(t,e),(t=t.alternate)&&cw(t,e)}function Tj(){return null}var KS=typeof reportError=="function"?reportError:function(t){console.error(t)};function $v(t){this._internalRoot=t}Gf.prototype.render=$v.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(q(409));Bf(t,e,null,null)};Gf.prototype.unmount=$v.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ro(function(){Bf(null,t,null,null)}),e[Zr]=null}};function Gf(t){this._internalRoot=t}Gf.prototype.unstable_scheduleHydration=function(t){if(t){var e=ST();t={blockedOn:null,target:t,priority:e};for(var n=0;n<js.length&&e!==0&&e<js[n].priority;n++);js.splice(n,0,t),n===0&&bT(t)}};function Vv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Wf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function uw(){}function Sj(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=Bh(o);i.call(d)}}var o=qS(e,r,t,0,null,!1,!1,"",uw);return t._reactRootContainer=o,t[Zr]=o.current,$c(t.nodeType===8?t.parentNode:t),ro(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=Bh(l);a.call(d)}}var l=Dv(t,0,!1,null,null,!1,!1,"",uw);return t._reactRootContainer=l,t[Zr]=l.current,$c(t.nodeType===8?t.parentNode:t),ro(function(){Bf(e,l,n,r)}),l}function Hf(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var l=Bh(o);a.call(l)}}Bf(e,o,t,s)}else o=Sj(n,e,t,s,r);return Bh(o)}ET=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Kl(e.pendingLanes);n!==0&&(tv(e,n|1),_n(e,ft()),!(ke&6)&&(Pa=ft()+500,gi()))}break;case 13:ro(function(){var r=es(t,1);if(r!==null){var s=on();lr(r,t,1,s)}}),Nv(t,1)}};nv=function(t){if(t.tag===13){var e=es(t,134217728);if(e!==null){var n=on();lr(e,t,134217728,n)}Nv(t,134217728)}};TT=function(t){if(t.tag===13){var e=Js(t),n=es(t,e);if(n!==null){var r=on();lr(n,t,e,r)}Nv(t,e)}};ST=function(){return Me};AT=function(t,e){var n=Me;try{return Me=t,e()}finally{Me=n}};fg=function(t,e,n){switch(e){case"input":if(og(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Vf(r);if(!s)throw Error(q(90));rT(r),og(r,s)}}}break;case"textarea":iT(t,n);break;case"select":e=n.value,e!=null&&ca(t,!!n.multiple,e,!1)}};hT=Cv;fT=ro;var Aj={usingClientEntryPoint:!1,Events:[pu,ea,Vf,uT,dT,Cv]},Ll={findFiberByHostInstance:zi,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},bj={bundleType:Ll.bundleType,version:Ll.version,rendererPackageName:Ll.rendererPackageName,rendererConfig:Ll.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:os.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=gT(t),t===null?null:t.stateNode},findFiberByHostInstance:Ll.findFiberByHostInstance||Tj,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var hd=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!hd.isDisabled&&hd.supportsFiber)try{jf=hd.inject(bj),Cr=hd}catch{}}On.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Aj;On.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Vv(e))throw Error(q(200));return Ej(t,e,null,n)};On.createRoot=function(t,e){if(!Vv(t))throw Error(q(299));var n=!1,r="",s=KS;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Dv(t,1,!1,null,null,n,!1,r,s),t[Zr]=e.current,$c(t.nodeType===8?t.parentNode:t),new $v(e)};On.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(q(188)):(t=Object.keys(t).join(","),Error(q(268,t)));return t=gT(e),t=t===null?null:t.stateNode,t};On.flushSync=function(t){return ro(t)};On.hydrate=function(t,e,n){if(!Wf(e))throw Error(q(200));return Hf(null,t,e,!0,n)};On.hydrateRoot=function(t,e,n){if(!Vv(t))throw Error(q(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=KS;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=qS(e,null,t,1,n??null,s,!1,i,o),t[Zr]=e.current,$c(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Gf(e)};On.render=function(t,e,n){if(!Wf(e))throw Error(q(200));return Hf(null,t,e,!1,n)};On.unmountComponentAtNode=function(t){if(!Wf(t))throw Error(q(40));return t._reactRootContainer?(ro(function(){Hf(null,null,t,!1,function(){t._reactRootContainer=null,t[Zr]=null})}),!0):!1};On.unstable_batchedUpdates=Cv;On.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!Wf(n))throw Error(q(200));if(t==null||t._reactInternals===void 0)throw Error(q(38));return Hf(t,e,n,!1,r)};On.version="18.3.1-next-f1338f8080-20240426";function QS(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(QS)}catch(t){console.error(t)}}QS(),QE.exports=On;var Pj=QE.exports,dw=Pj;Zm.createRoot=dw.createRoot,Zm.hydrateRoot=dw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Gc(){return Gc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Gc.apply(this,arguments)}var Fs;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Fs||(Fs={}));const hw="popstate";function Cj(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return Hg("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:Gh(s)}return kj(e,n,null,t)}function mt(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Mv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function Rj(){return Math.random().toString(36).substr(2,8)}function fw(t,e){return{usr:t.state,key:t.key,idx:e}}function Hg(t,e,n,r){return n===void 0&&(n=null),Gc({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?rl(e):e,{state:n,key:e&&e.key||r||Rj()})}function Gh(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function rl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function kj(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Fs.Pop,l=null,d=h();d==null&&(d=0,o.replaceState(Gc({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Fs.Pop;let A=h(),I=A==null?null:A-d;d=A,l&&l({action:a,location:S.location,delta:I})}function m(A,I){a=Fs.Push;let _=Hg(S.location,A,I);d=h()+1;let x=fw(_,d),j=S.createHref(_);try{o.pushState(x,"",j)}catch($){if($ instanceof DOMException&&$.name==="DataCloneError")throw $;s.location.assign(j)}i&&l&&l({action:a,location:S.location,delta:1})}function w(A,I){a=Fs.Replace;let _=Hg(S.location,A,I);d=h();let x=fw(_,d),j=S.createHref(_);o.replaceState(x,"",j),i&&l&&l({action:a,location:S.location,delta:0})}function v(A){let I=s.location.origin!=="null"?s.location.origin:s.location.href,_=typeof A=="string"?A:Gh(A);return _=_.replace(/ $/,"%20"),mt(I,"No window.location.(origin|href) available to create URL for href: "+_),new URL(_,I)}let S={get action(){return a},get location(){return t(s,o)},listen(A){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(hw,f),l=A,()=>{s.removeEventListener(hw,f),l=null}},createHref(A){return e(s,A)},createURL:v,encodeLocation(A){let I=v(A);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:w,go(A){return o.go(A)}};return S}var pw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(pw||(pw={}));function jj(t,e,n){return n===void 0&&(n="/"),Dj(t,e,n)}function Dj(t,e,n,r){let s=typeof e=="string"?rl(e):e,i=Ov(s.pathname||"/",n);if(i==null)return null;let o=YS(t);Nj(o);let a=null;for(let l=0;a==null&&l<o.length;++l){let d=Hj(i);a=Bj(o[l],d)}return a}function YS(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(mt(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let d=Zs([r,l.relativePath]),h=n.concat(l);i.children&&i.children.length>0&&(mt(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),YS(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:zj(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let l of JS(i.path))s(i,o,l)}),e}function JS(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=JS(r.join("/")),a=[];return a.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&a.push(...o),a.map(l=>t.startsWith("/")&&l===""?"/":l)}function Nj(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:Uj(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const $j=/^:[\w-]+$/,Vj=3,Mj=2,Oj=1,Lj=10,Fj=-2,mw=t=>t==="*";function zj(t,e){let n=t.split("/"),r=n.length;return n.some(mw)&&(r+=Fj),e&&(r+=Mj),n.filter(s=>!mw(s)).reduce((s,i)=>s+($j.test(i)?Vj:i===""?Oj:Lj),r)}function Uj(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function Bj(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let l=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=Gj({path:l.relativePath,caseSensitive:l.caseSensitive,end:d},h),m=l.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:Zs([i,f.pathname]),pathnameBase:Jj(Zs([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=Zs([i,f.pathnameBase]))}return o}function Gj(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=Wj(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:w}=h;if(m==="*"){let S=a[f]||"";o=i.slice(0,i.length-S.length).replace(/(.)\/+$/,"$1")}const v=a[f];return w&&!v?d[m]=void 0:d[m]=(v||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function Wj(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Mv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function Hj(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Mv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Ov(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const qj=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Kj=t=>qj.test(t);function Qj(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?rl(t):t,i;if(n)if(Kj(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Mv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=gw(n.substring(1),"/"):i=gw(n,e)}else i=e;return{pathname:i,search:Xj(r),hash:Zj(s)}}function gw(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function vm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function Yj(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Lv(t,e){let n=Yj(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Fv(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=rl(t):(s=Gc({},t),mt(!s.pathname||!s.pathname.includes("?"),vm("?","pathname","search",s)),mt(!s.pathname||!s.pathname.includes("#"),vm("#","pathname","hash",s)),mt(!s.search||!s.search.includes("#"),vm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let l=Qj(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(d||h)&&(l.pathname+="/"),l}const Zs=t=>t.join("/").replace(/\/\/+/g,"/"),Jj=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),Xj=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,Zj=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function eD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const XS=["post","put","patch","delete"];new Set(XS);const tD=["get",...XS];new Set(tD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Wc(){return Wc=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Wc.apply(this,arguments)}const zv=V.createContext(null),nD=V.createContext(null),yi=V.createContext(null),qf=V.createContext(null),as=V.createContext({outlet:null,matches:[],isDataRoute:!1}),ZS=V.createContext(null);function rD(t,e){let{relative:n}=e===void 0?{}:e;sl()||mt(!1);let{basename:r,navigator:s}=V.useContext(yi),{hash:i,pathname:o,search:a}=tA(t,{relative:n}),l=o;return r!=="/"&&(l=o==="/"?r:Zs([r,o])),s.createHref({pathname:l,search:a,hash:i})}function sl(){return V.useContext(qf)!=null}function il(){return sl()||mt(!1),V.useContext(qf).location}function eA(t){V.useContext(yi).static||V.useLayoutEffect(t)}function vi(){let{isDataRoute:t}=V.useContext(as);return t?gD():sD()}function sD(){sl()||mt(!1);let t=V.useContext(zv),{basename:e,future:n,navigator:r}=V.useContext(yi),{matches:s}=V.useContext(as),{pathname:i}=il(),o=JSON.stringify(Lv(s,n.v7_relativeSplatPath)),a=V.useRef(!1);return eA(()=>{a.current=!0}),V.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=Fv(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:Zs([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function Kf(){let{matches:t}=V.useContext(as),e=t[t.length-1];return e?e.params:{}}function tA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=V.useContext(yi),{matches:s}=V.useContext(as),{pathname:i}=il(),o=JSON.stringify(Lv(s,r.v7_relativeSplatPath));return V.useMemo(()=>Fv(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function iD(t,e){return oD(t,e)}function oD(t,e,n,r){sl()||mt(!1);let{navigator:s}=V.useContext(yi),{matches:i}=V.useContext(as),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let d=il(),h;if(e){var f;let A=typeof e=="string"?rl(e):e;l==="/"||(f=A.pathname)!=null&&f.startsWith(l)||mt(!1),h=A}else h=d;let m=h.pathname||"/",w=m;if(l!=="/"){let A=l.replace(/^\//,"").split("/");w="/"+m.replace(/^\//,"").split("/").slice(A.length).join("/")}let v=jj(t,{pathname:w}),S=dD(v&&v.map(A=>Object.assign({},A,{params:Object.assign({},a,A.params),pathname:Zs([l,s.encodeLocation?s.encodeLocation(A.pathname).pathname:A.pathname]),pathnameBase:A.pathnameBase==="/"?l:Zs([l,s.encodeLocation?s.encodeLocation(A.pathnameBase).pathname:A.pathnameBase])})),i,n,r);return e&&S?V.createElement(qf.Provider,{value:{location:Wc({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Fs.Pop}},S):S}function aD(){let t=mD(),e=eD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return V.createElement(V.Fragment,null,V.createElement("h2",null,"Unexpected Application Error!"),V.createElement("h3",{style:{fontStyle:"italic"}},e),n?V.createElement("pre",{style:s},n):null,null)}const lD=V.createElement(aD,null);class cD extends V.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?V.createElement(as.Provider,{value:this.props.routeContext},V.createElement(ZS.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function uD(t){let{routeContext:e,match:n,children:r}=t,s=V.useContext(zv);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),V.createElement(as.Provider,{value:e},r)}function dD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||mt(!1),o=o.slice(0,Math.min(o.length,h+1))}let l=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:w}=n,v=f.route.loader&&m[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||v){l=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let w,v=!1,S=null,A=null;n&&(w=a&&f.route.id?a[f.route.id]:void 0,S=f.route.errorElement||lD,l&&(d<0&&m===0?(yD("route-fallback"),v=!0,A=null):d===m&&(v=!0,A=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),_=()=>{let x;return w?x=S:v?x=A:f.route.Component?x=V.createElement(f.route.Component,null):f.route.element?x=f.route.element:x=h,V.createElement(uD,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:x})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?V.createElement(cD,{location:n.location,revalidation:n.revalidation,component:S,error:w,children:_(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):_()},null)}var nA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(nA||{}),rA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(rA||{});function hD(t){let e=V.useContext(zv);return e||mt(!1),e}function fD(t){let e=V.useContext(nD);return e||mt(!1),e}function pD(t){let e=V.useContext(as);return e||mt(!1),e}function sA(t){let e=pD(),n=e.matches[e.matches.length-1];return n.route.id||mt(!1),n.route.id}function mD(){var t;let e=V.useContext(ZS),n=fD(),r=sA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function gD(){let{router:t}=hD(nA.UseNavigateStable),e=sA(rA.UseNavigateStable),n=V.useRef(!1);return eA(()=>{n.current=!0}),V.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,Wc({fromRouteId:e},i)))},[t,e])}const yw={};function yD(t,e,n){yw[t]||(yw[t]=!0)}function vD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function xD(t){let{to:e,replace:n,state:r,relative:s}=t;sl()||mt(!1);let{future:i,static:o}=V.useContext(yi),{matches:a}=V.useContext(as),{pathname:l}=il(),d=vi(),h=Fv(e,Lv(a,i.v7_relativeSplatPath),l,s==="path"),f=JSON.stringify(h);return V.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function dn(t){mt(!1)}function _D(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Fs.Pop,navigator:i,static:o=!1,future:a}=t;sl()&&mt(!1);let l=e.replace(/^\/*/,"/"),d=V.useMemo(()=>({basename:l,navigator:i,static:o,future:Wc({v7_relativeSplatPath:!1},a)}),[l,a,i,o]);typeof r=="string"&&(r=rl(r));let{pathname:h="/",search:f="",hash:m="",state:w=null,key:v="default"}=r,S=V.useMemo(()=>{let A=Ov(h,l);return A==null?null:{location:{pathname:A,search:f,hash:m,state:w,key:v},navigationType:s}},[l,h,f,m,w,v,s]);return S==null?null:V.createElement(yi.Provider,{value:d},V.createElement(qf.Provider,{children:n,value:S}))}function wD(t){let{children:e,location:n}=t;return iD(qg(e),n)}new Promise(()=>{});function qg(t,e){e===void 0&&(e=[]);let n=[];return V.Children.forEach(t,(r,s)=>{if(!V.isValidElement(r))return;let i=[...e,s];if(r.type===V.Fragment){n.push.apply(n,qg(r.props.children,i));return}r.type!==dn&&mt(!1),!r.props.index||!r.props.children||mt(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=qg(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Kg(){return Kg=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Kg.apply(this,arguments)}function ID(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function ED(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function TD(t,e){return t.button===0&&(!e||e==="_self")&&!ED(t)}const SD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],AD="6";try{window.__reactRouterVersion=AD}catch{}const bD="startTransition",vw=yk[bD];function PD(t){let{basename:e,children:n,future:r,window:s}=t,i=V.useRef();i.current==null&&(i.current=Cj({window:s,v5Compat:!0}));let o=i.current,[a,l]=V.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=V.useCallback(f=>{d&&vw?vw(()=>l(f)):l(f)},[l,d]);return V.useLayoutEffect(()=>o.listen(h),[o,h]),V.useEffect(()=>vD(r),[r]),V.createElement(_D,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const CD=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",RD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,ln=V.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:l,to:d,preventScrollReset:h,viewTransition:f}=e,m=ID(e,SD),{basename:w}=V.useContext(yi),v,S=!1;if(typeof d=="string"&&RD.test(d)&&(v=d,CD))try{let x=new URL(window.location.href),j=d.startsWith("//")?new URL(x.protocol+d):new URL(d),$=Ov(j.pathname,w);j.origin===x.origin&&$!=null?d=$+j.search+j.hash:S=!0}catch{}let A=rD(d,{relative:s}),I=kD(d,{replace:o,state:a,target:l,preventScrollReset:h,relative:s,viewTransition:f});function _(x){r&&r(x),x.defaultPrevented||I(x)}return V.createElement("a",Kg({},m,{href:v||A,onClick:S||i?r:_,ref:n,target:l}))});var xw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(xw||(xw={}));var _w;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(_w||(_w={}));function kD(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,l=vi(),d=il(),h=tA(t,{relative:o});return V.useCallback(f=>{if(TD(f,n)){f.preventDefault();let m=r!==void 0?r:Gh(d)===Gh(h);l(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,l,h,r,s,n,t,i,o,a])}var Ot=function(){return Ot=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Ot.apply(this,arguments)};function Ca(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var Je="-ms-",pc="-moz-",$e="-webkit-",iA="comm",Qf="rule",Uv="decl",jD="@import",oA="@keyframes",DD="@layer",aA=Math.abs,Bv=String.fromCharCode,Qg=Object.assign;function ND(t,e){return Mt(t,0)^45?(((e<<2^Mt(t,0))<<2^Mt(t,1))<<2^Mt(t,2))<<2^Mt(t,3):0}function lA(t){return t.trim()}function Or(t,e){return(t=e.exec(t))?t[0]:t}function Te(t,e,n){return t.replace(e,n)}function Xd(t,e,n){return t.indexOf(e,n)}function Mt(t,e){return t.charCodeAt(e)|0}function Ra(t,e,n){return t.slice(e,n)}function Er(t){return t.length}function cA(t){return t.length}function Yl(t,e){return e.push(t),t}function $D(t,e){return t.map(e).join("")}function ww(t,e){return t.filter(function(n){return!Or(n,e)})}var Yf=1,ka=1,uA=0,Jn=0,It=0,ol="";function Jf(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:Yf,column:ka,length:o,return:"",siblings:a}}function Ps(t,e){return Qg(Jf("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Do(t){for(;t.root;)t=Ps(t.root,{children:[t]});Yl(t,t.siblings)}function VD(){return It}function MD(){return It=Jn>0?Mt(ol,--Jn):0,ka--,It===10&&(ka=1,Yf--),It}function cr(){return It=Jn<uA?Mt(ol,Jn++):0,ka++,It===10&&(ka=1,Yf++),It}function Yi(){return Mt(ol,Jn)}function Zd(){return Jn}function Xf(t,e){return Ra(ol,t,e)}function Yg(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function OD(t){return Yf=ka=1,uA=Er(ol=t),Jn=0,[]}function LD(t){return ol="",t}function xm(t){return lA(Xf(Jn-1,Jg(t===91?t+2:t===40?t+1:t)))}function FD(t){for(;(It=Yi())&&It<33;)cr();return Yg(t)>2||Yg(It)>3?"":" "}function zD(t,e){for(;--e&&cr()&&!(It<48||It>102||It>57&&It<65||It>70&&It<97););return Xf(t,Zd()+(e<6&&Yi()==32&&cr()==32))}function Jg(t){for(;cr();)switch(It){case t:return Jn;case 34:case 39:t!==34&&t!==39&&Jg(It);break;case 40:t===41&&Jg(t);break;case 92:cr();break}return Jn}function UD(t,e){for(;cr()&&t+It!==57;)if(t+It===84&&Yi()===47)break;return"/*"+Xf(e,Jn-1)+"*"+Bv(t===47?t:cr())}function BD(t){for(;!Yg(Yi());)cr();return Xf(t,Jn)}function GD(t){return LD(eh("",null,null,null,[""],t=OD(t),0,[0],t))}function eh(t,e,n,r,s,i,o,a,l){for(var d=0,h=0,f=o,m=0,w=0,v=0,S=1,A=1,I=1,_=0,x="",j=s,$=i,N=r,E=x;A;)switch(v=_,_=cr()){case 40:if(v!=108&&Mt(E,f-1)==58){Xd(E+=Te(xm(_),"&","&\f"),"&\f",aA(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:E+=xm(_);break;case 9:case 10:case 13:case 32:E+=FD(v);break;case 92:E+=zD(Zd()-1,7);continue;case 47:switch(Yi()){case 42:case 47:Yl(WD(UD(cr(),Zd()),e,n,l),l);break;default:E+="/"}break;case 123*S:a[d++]=Er(E)*I;case 125*S:case 59:case 0:switch(_){case 0:case 125:A=0;case 59+h:I==-1&&(E=Te(E,/\f/g,"")),w>0&&Er(E)-f&&Yl(w>32?Ew(E+";",r,n,f-1,l):Ew(Te(E," ","")+";",r,n,f-2,l),l);break;case 59:E+=";";default:if(Yl(N=Iw(E,e,n,d,h,s,a,x,j=[],$=[],f,i),i),_===123)if(h===0)eh(E,e,N,N,j,i,f,a,$);else switch(m===99&&Mt(E,3)===110?100:m){case 100:case 108:case 109:case 115:eh(t,N,N,r&&Yl(Iw(t,N,N,0,0,s,a,x,s,j=[],f,$),$),s,$,f,a,r?j:$);break;default:eh(E,N,N,N,[""],$,0,a,$)}}d=h=w=0,S=I=1,x=E="",f=o;break;case 58:f=1+Er(E),w=v;default:if(S<1){if(_==123)--S;else if(_==125&&S++==0&&MD()==125)continue}switch(E+=Bv(_),_*S){case 38:I=h>0?1:(E+="\f",-1);break;case 44:a[d++]=(Er(E)-1)*I,I=1;break;case 64:Yi()===45&&(E+=xm(cr())),m=Yi(),h=f=Er(x=E+=BD(Zd())),_++;break;case 45:v===45&&Er(E)==2&&(S=0)}}return i}function Iw(t,e,n,r,s,i,o,a,l,d,h,f){for(var m=s-1,w=s===0?i:[""],v=cA(w),S=0,A=0,I=0;S<r;++S)for(var _=0,x=Ra(t,m+1,m=aA(A=o[S])),j=t;_<v;++_)(j=lA(A>0?w[_]+" "+x:Te(x,/&\f/g,w[_])))&&(l[I++]=j);return Jf(t,e,n,s===0?Qf:a,l,d,h,f)}function WD(t,e,n,r){return Jf(t,e,n,iA,Bv(VD()),Ra(t,2,-2),0,r)}function Ew(t,e,n,r,s){return Jf(t,e,n,Uv,Ra(t,0,r),Ra(t,r+1,-1),r,s)}function dA(t,e,n){switch(ND(t,e)){case 5103:return $e+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return $e+t+t;case 4789:return pc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return $e+t+pc+t+Je+t+t;case 5936:switch(Mt(t,e+11)){case 114:return $e+t+Je+Te(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return $e+t+Je+Te(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return $e+t+Je+Te(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return $e+t+Je+t+t;case 6165:return $e+t+Je+"flex-"+t+t;case 5187:return $e+t+Te(t,/(\w+).+(:[^]+)/,$e+"box-$1$2"+Je+"flex-$1$2")+t;case 5443:return $e+t+Je+"flex-item-"+Te(t,/flex-|-self/g,"")+(Or(t,/flex-|baseline/)?"":Je+"grid-row-"+Te(t,/flex-|-self/g,""))+t;case 4675:return $e+t+Je+"flex-line-pack"+Te(t,/align-content|flex-|-self/g,"")+t;case 5548:return $e+t+Je+Te(t,"shrink","negative")+t;case 5292:return $e+t+Je+Te(t,"basis","preferred-size")+t;case 6060:return $e+"box-"+Te(t,"-grow","")+$e+t+Je+Te(t,"grow","positive")+t;case 4554:return $e+Te(t,/([^-])(transform)/g,"$1"+$e+"$2")+t;case 6187:return Te(Te(Te(t,/(zoom-|grab)/,$e+"$1"),/(image-set)/,$e+"$1"),t,"")+t;case 5495:case 3959:return Te(t,/(image-set\([^]*)/,$e+"$1$`$1");case 4968:return Te(Te(t,/(.+:)(flex-)?(.*)/,$e+"box-pack:$3"+Je+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+$e+t+t;case 4200:if(!Or(t,/flex-|baseline/))return Je+"grid-column-align"+Ra(t,e)+t;break;case 2592:case 3360:return Je+Te(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Or(r.props,/grid-\w+-end/)})?~Xd(t+(n=n[e].value),"span",0)?t:Je+Te(t,"-start","")+t+Je+"grid-row-span:"+(~Xd(n,"span",0)?Or(n,/\d+/):+Or(n,/\d+/)-+Or(t,/\d+/))+";":Je+Te(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Or(r.props,/grid-\w+-start/)})?t:Je+Te(Te(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Te(t,/(.+)-inline(.+)/,$e+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Er(t)-1-e>6)switch(Mt(t,e+1)){case 109:if(Mt(t,e+4)!==45)break;case 102:return Te(t,/(.+:)(.+)-([^]+)/,"$1"+$e+"$2-$3$1"+pc+(Mt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~Xd(t,"stretch",0)?dA(Te(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Te(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,l,d){return Je+s+":"+i+d+(o?Je+s+"-span:"+(a?l:+l-+i)+d:"")+t});case 4949:if(Mt(t,e+6)===121)return Te(t,":",":"+$e)+t;break;case 6444:switch(Mt(t,Mt(t,14)===45?18:11)){case 120:return Te(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+$e+(Mt(t,14)===45?"inline-":"")+"box$3$1"+$e+"$2$3$1"+Je+"$2box$3")+t;case 100:return Te(t,":",":"+Je)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Te(t,"scroll-","scroll-snap-")+t}return t}function Wh(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function HD(t,e,n,r){switch(t.type){case DD:if(t.children.length)break;case jD:case Uv:return t.return=t.return||t.value;case iA:return"";case oA:return t.return=t.value+"{"+Wh(t.children,r)+"}";case Qf:if(!Er(t.value=t.props.join(",")))return""}return Er(n=Wh(t.children,r))?t.return=t.value+"{"+n+"}":""}function qD(t){var e=cA(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function KD(t){return function(e){e.root||(e=e.return)&&t(e)}}function QD(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case Uv:t.return=dA(t.value,t.length,n);return;case oA:return Wh([Ps(t,{value:Te(t.value,"@","@"+$e)})],r);case Qf:if(t.length)return $D(n=t.props,function(s){switch(Or(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Do(Ps(t,{props:[Te(s,/:(read-\w+)/,":"+pc+"$1")]})),Do(Ps(t,{props:[s]})),Qg(t,{props:ww(n,r)});break;case"::placeholder":Do(Ps(t,{props:[Te(s,/:(plac\w+)/,":"+$e+"input-$1")]})),Do(Ps(t,{props:[Te(s,/:(plac\w+)/,":"+pc+"$1")]})),Do(Ps(t,{props:[Te(s,/:(plac\w+)/,Je+"input-$1")]})),Do(Ps(t,{props:[s]})),Qg(t,{props:ww(n,r)});break}return""})}}var YD={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},An={},ja=typeof process<"u"&&An!==void 0&&(An.REACT_APP_SC_ATTR||An.SC_ATTR)||"data-styled",hA="active",fA="data-styled-version",Zf="6.1.19",Gv=`/*!sc*/
`,Hh=typeof window<"u"&&typeof document<"u",JD=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&An!==void 0&&An.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&An.REACT_APP_SC_DISABLE_SPEEDY!==""?An.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&An.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&An!==void 0&&An.SC_DISABLE_SPEEDY!==void 0&&An.SC_DISABLE_SPEEDY!==""&&An.SC_DISABLE_SPEEDY!=="false"&&An.SC_DISABLE_SPEEDY),XD={},ep=Object.freeze([]),Da=Object.freeze({});function pA(t,e,n){return n===void 0&&(n=Da),t.theme!==n.theme&&t.theme||e||n.theme}var mA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),ZD=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,eN=/(^-|-$)/g;function Tw(t){return t.replace(ZD,"-").replace(eN,"")}var tN=/(a)(d)/gi,fd=52,Sw=function(t){return String.fromCharCode(t+(t>25?39:97))};function Xg(t){var e,n="";for(e=Math.abs(t);e>fd;e=e/fd|0)n=Sw(e%fd)+n;return(Sw(e%fd)+n).replace(tN,"$1-$2")}var _m,gA=5381,aa=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},yA=function(t){return aa(gA,t)};function Wv(t){return Xg(yA(t)>>>0)}function nN(t){return t.displayName||t.name||"Component"}function wm(t){return typeof t=="string"&&!0}var vA=typeof Symbol=="function"&&Symbol.for,xA=vA?Symbol.for("react.memo"):60115,rN=vA?Symbol.for("react.forward_ref"):60112,sN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},iN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},_A={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},oN=((_m={})[rN]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},_m[xA]=_A,_m);function Aw(t){return("type"in(e=t)&&e.type.$$typeof)===xA?_A:"$$typeof"in t?oN[t.$$typeof]:sN;var e}var aN=Object.defineProperty,lN=Object.getOwnPropertyNames,bw=Object.getOwnPropertySymbols,cN=Object.getOwnPropertyDescriptor,uN=Object.getPrototypeOf,Pw=Object.prototype;function wA(t,e,n){if(typeof e!="string"){if(Pw){var r=uN(e);r&&r!==Pw&&wA(t,r,n)}var s=lN(e);bw&&(s=s.concat(bw(e)));for(var i=Aw(t),o=Aw(e),a=0;a<s.length;++a){var l=s[a];if(!(l in iN||n&&n[l]||o&&l in o||i&&l in i)){var d=cN(e,l);try{aN(t,l,d)}catch{}}}}return t}function so(t){return typeof t=="function"}function Hv(t){return typeof t=="object"&&"styledComponentId"in t}function Gi(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function qh(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function Hc(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function Zg(t,e,n){if(n===void 0&&(n=!1),!n&&!Hc(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=Zg(t[r],e[r]);else if(Hc(e))for(var r in e)t[r]=Zg(t[r],e[r]);return t}function qv(t,e){Object.defineProperty(t,"toString",{value:e})}function io(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var dN=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw io(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),l=(o=0,n.length);o<l;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(Gv);return n},t}(),th=new Map,Kh=new Map,nh=1,pd=function(t){if(th.has(t))return th.get(t);for(;Kh.has(nh);)nh++;var e=nh++;return th.set(t,e),Kh.set(e,t),e},hN=function(t,e){nh=e+1,th.set(t,e),Kh.set(e,t)},fN="style[".concat(ja,"][").concat(fA,'="').concat(Zf,'"]'),pN=new RegExp("^".concat(ja,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),mN=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},gN=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(Gv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var l=a.match(pN);if(l){var d=0|parseInt(l[1],10),h=l[2];d!==0&&(hN(h,d),mN(t,h,l[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},Cw=function(t){for(var e=document.querySelectorAll(fN),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(ja)!==hA&&(gN(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function yN(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var IA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var l=Array.from(a.querySelectorAll("style[".concat(ja,"]")));return l[l.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(ja,hA),r.setAttribute(fA,Zf);var o=yN();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},vN=function(){function t(e){this.element=IA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw io(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),xN=function(){function t(e){this.element=IA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),_N=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),Rw=Hh,wN={isServer:!Hh,useCSSOMInjection:!JD},Qh=function(){function t(e,n,r){e===void 0&&(e=Da),n===void 0&&(n={});var s=this;this.options=Ot(Ot({},wN),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&Hh&&Rw&&(Rw=!1,Cw(this)),qv(this,function(){return function(i){for(var o=i.getTag(),a=o.length,l="",d=function(f){var m=function(I){return Kh.get(I)}(f);if(m===void 0)return"continue";var w=i.names.get(m),v=o.getGroup(f);if(w===void 0||!w.size||v.length===0)return"continue";var S="".concat(ja,".g").concat(f,'[id="').concat(m,'"]'),A="";w!==void 0&&w.forEach(function(I){I.length>0&&(A+="".concat(I,","))}),l+="".concat(v).concat(S,'{content:"').concat(A,'"}').concat(Gv)},h=0;h<a;h++)d(h);return l}(s)})}return t.registerId=function(e){return pd(e)},t.prototype.rehydrate=function(){!this.server&&Hh&&Cw(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Ot(Ot({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new _N(s):r?new vN(s):new xN(s)}(this.options),new dN(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(pd(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(pd(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(pd(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),IN=/&/g,EN=/^\s*\/\/.*$/gm;function EA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=EA(n.children,e)),n})}function TN(t){var e,n,r,s=Da,i=s.options,o=i===void 0?Da:i,a=s.plugins,l=a===void 0?ep:a,d=function(m,w,v){return v.startsWith(n)&&v.endsWith(n)&&v.replaceAll(n,"").length>0?".".concat(e):m},h=l.slice();h.push(function(m){m.type===Qf&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(IN,n).replace(r,d))}),o.prefix&&h.push(QD),h.push(HD);var f=function(m,w,v,S){w===void 0&&(w=""),v===void 0&&(v=""),S===void 0&&(S="&"),e=S,n=w,r=new RegExp("\\".concat(n,"\\b"),"g");var A=m.replace(EN,""),I=GD(v||w?"".concat(v," ").concat(w," { ").concat(A," }"):A);o.namespace&&(I=EA(I,o.namespace));var _=[];return Wh(I,qD(h.concat(KD(function(x){return _.push(x)})))),_};return f.hash=l.length?l.reduce(function(m,w){return w.name||io(15),aa(m,w.name)},gA).toString():"",f}var SN=new Qh,ey=TN(),TA=sn.createContext({shouldForwardProp:void 0,styleSheet:SN,stylis:ey});TA.Consumer;sn.createContext(void 0);function ty(){return V.useContext(TA)}var SA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=ey);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,qv(this,function(){throw io(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=ey),this.name+e.hash},t}(),AN=function(t){return t>="A"&&t<="Z"};function kw(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;AN(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var AA=function(t){return t==null||t===!1||t===""},bA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!AA(i)&&(Array.isArray(i)&&i.isCss||so(i)?r.push("".concat(kw(s),":"),i,";"):Hc(i)?r.push.apply(r,Ca(Ca(["".concat(s," {")],bA(i),!1),["}"],!1)):r.push("".concat(kw(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in YD||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function ei(t,e,n,r){if(AA(t))return[];if(Hv(t))return[".".concat(t.styledComponentId)];if(so(t)){if(!so(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return ei(s,e,n,r)}var i;return t instanceof SA?n?(t.inject(n,r),[t.getName(r)]):[t]:Hc(t)?bA(t):Array.isArray(t)?Array.prototype.concat.apply(ep,t.map(function(o){return ei(o,e,n,r)})):[t.toString()]}function PA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(so(n)&&!Hv(n))return!1}return!0}var bN=yA(Zf),PN=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&PA(e),this.componentId=n,this.baseHash=aa(bN,n),this.baseStyle=r,Qh.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=Gi(s,this.staticRulesId);else{var i=qh(ei(this.rules,e,n,r)),o=Xg(aa(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=Gi(s,o),this.staticRulesId=o}else{for(var l=aa(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=qh(ei(f,e,n,r));l=aa(l,m+h),d+=m}}if(d){var w=Xg(l>>>0);n.hasNameForId(this.componentId,w)||n.insertRules(this.componentId,w,r(d,".".concat(w),void 0,this.componentId)),s=Gi(s,w)}}return s},t}(),qc=sn.createContext(void 0);qc.Consumer;function CN(t){var e=sn.useContext(qc),n=V.useMemo(function(){return function(r,s){if(!r)throw io(14);if(so(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw io(8);return s?Ot(Ot({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?sn.createElement(qc.Provider,{value:n},t.children):null}var Im={};function RN(t,e,n){var r=Hv(t),s=t,i=!wm(t),o=e.attrs,a=o===void 0?ep:o,l=e.componentId,d=l===void 0?function(j,$){var N=typeof j!="string"?"sc":Tw(j);Im[N]=(Im[N]||0)+1;var E="".concat(N,"-").concat(Wv(Zf+N+Im[N]));return $?"".concat($,"-").concat(E):E}(e.displayName,e.parentComponentId):l,h=e.displayName,f=h===void 0?function(j){return wm(j)?"styled.".concat(j):"Styled(".concat(nN(j),")")}(t):h,m=e.displayName&&e.componentId?"".concat(Tw(e.displayName),"-").concat(e.componentId):e.componentId||d,w=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,v=e.shouldForwardProp;if(r&&s.shouldForwardProp){var S=s.shouldForwardProp;if(e.shouldForwardProp){var A=e.shouldForwardProp;v=function(j,$){return S(j,$)&&A(j,$)}}else v=S}var I=new PN(n,m,r?s.componentStyle:void 0);function _(j,$){return function(N,E,y){var T=N.attrs,R=N.componentStyle,k=N.defaultProps,C=N.foldedComponentIds,b=N.styledComponentId,ee=N.target,ge=sn.useContext(qc),Ie=ty(),Le=N.shouldForwardProp||Ie.shouldForwardProp,K=pA(E,ge,k)||Da,J=function(Z,le,be){for(var G,ve=Ot(Ot({},le),{className:void 0,theme:be}),B=0;B<Z.length;B+=1){var U=so(G=Z[B])?G(ve):G;for(var W in U)ve[W]=W==="className"?Gi(ve[W],U[W]):W==="style"?Ot(Ot({},ve[W]),U[W]):U[W]}return le.className&&(ve.className=Gi(ve.className,le.className)),ve}(T,E,K),ce=J.as||ee,de={};for(var fe in J)J[fe]===void 0||fe[0]==="$"||fe==="as"||fe==="theme"&&J.theme===K||(fe==="forwardedAs"?de.as=J.forwardedAs:Le&&!Le(fe,ce)||(de[fe]=J[fe]));var Ne=function(Z,le){var be=ty(),G=Z.generateAndInjectStyles(le,be.styleSheet,be.stylis);return G}(R,J),De=Gi(C,b);return Ne&&(De+=" "+Ne),J.className&&(De+=" "+J.className),de[wm(ce)&&!mA.has(ce)?"class":"className"]=De,y&&(de.ref=y),V.createElement(ce,de)}(x,j,$)}_.displayName=f;var x=sn.forwardRef(_);return x.attrs=w,x.componentStyle=I,x.displayName=f,x.shouldForwardProp=v,x.foldedComponentIds=r?Gi(s.foldedComponentIds,s.styledComponentId):"",x.styledComponentId=m,x.target=r?s.target:t,Object.defineProperty(x,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=r?function($){for(var N=[],E=1;E<arguments.length;E++)N[E-1]=arguments[E];for(var y=0,T=N;y<T.length;y++)Zg($,T[y],!0);return $}({},s.defaultProps,j):j}}),qv(x,function(){return".".concat(x.styledComponentId)}),i&&wA(x,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),x}function jw(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var Dw=function(t){return Object.assign(t,{isCss:!0})};function pn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(so(t)||Hc(t))return Dw(ei(jw(ep,Ca([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?ei(r):Dw(ei(jw(r,e)))}function ny(t,e,n){if(n===void 0&&(n=Da),!e)throw io(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,pn.apply(void 0,Ca([s],i,!1)))};return r.attrs=function(s){return ny(t,e,Ot(Ot({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return ny(t,e,Ot(Ot({},n),s))},r}var CA=function(t){return ny(RN,t)},D=CA;mA.forEach(function(t){D[t]=CA(t)});var kN=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=PA(e),Qh.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(qh(ei(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&Qh.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function jN(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=pn.apply(void 0,Ca([t],e,!1)),s="sc-global-".concat(Wv(JSON.stringify(r))),i=new kN(r,s),o=function(l){var d=ty(),h=sn.useContext(qc),f=sn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,l,d.styleSheet,h,d.stylis),sn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,l,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,l,d.styleSheet,h,d.stylis]),null};function a(l,d,h,f,m){if(i.isStatic)i.renderStyles(l,XD,h,m);else{var w=Ot(Ot({},d),{theme:pA(d,f,o.defaultProps)});i.renderStyles(l,w,h,m)}}return sn.memo(o)}function Fn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=qh(pn.apply(void 0,Ca([t],e,!1))),s=Wv(r);return new SA(s,r)}const DN=()=>{};var Nw={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RA=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},NN=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},kA={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,l=s+2<t.length,d=l?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,w=d&63;l||(w=64,o||(m=64)),r.push(n[h],n[f],n[m],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(RA(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):NN(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new $N;const m=i<<2|a>>4;if(r.push(m),d!==64){const w=a<<4&240|d>>2;if(r.push(w),f!==64){const v=d<<6&192|f;r.push(v)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class $N extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const VN=function(t){const e=RA(t);return kA.encodeByteArray(e,!0)},jA=function(t){return VN(t).replace(/\./g,"")},DA=function(t){try{return kA.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function NA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const MN=()=>NA().__FIREBASE_DEFAULTS__,ON=()=>{if(typeof process>"u"||typeof Nw>"u")return;const t=Nw.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},LN=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&DA(t[1]);return e&&JSON.parse(e)},tp=()=>{try{return DN()||MN()||ON()||LN()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},FN=t=>{var e,n;return(n=(e=tp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},$A=()=>{var t;return(t=tp())==null?void 0:t.config},VA=t=>{var e;return(e=tp())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zN{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function al(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function MA(t){return(await fetch(t,{credentials:"include"})).ok}const mc={};function UN(){const t={prod:[],emulator:[]};for(const e of Object.keys(mc))mc[e]?t.emulator.push(e):t.prod.push(e);return t}function BN(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let $w=!1;function GN(t,e){if(typeof window>"u"||typeof document>"u"||!al(window.location.host)||mc[t]===e||mc[t]||$w)return;mc[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=UN().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function l(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{$w=!0,o()},m}function h(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=BN(r),w=n("text"),v=document.getElementById(w)||document.createElement("span"),S=n("learnmore"),A=document.getElementById(S)||document.createElement("a"),I=n("preprendIcon"),_=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const x=m.element;a(x),h(A,S);const j=d();l(_,I),x.append(_,v,A,j),document.body.appendChild(x)}i?(v.innerText="Preview backend disconnected.",_.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(_.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,v.innerText="Preview backend running in this workspace."),v.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function kt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function WN(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(kt())}function OA(){var e;const t=(e=tp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function HN(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function qN(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function KN(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function QN(){const t=kt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function LA(){return!OA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function FA(){return!OA()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function zA(){try{return typeof indexedDB=="object"}catch{return!1}}function YN(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JN="FirebaseError";class ls extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=JN,Object.setPrototypeOf(this,ls.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,gu.prototype.create)}}class gu{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?XN(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ls(s,a,r)}}function XN(t,e){return t.replace(ZN,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const ZN=/\{\$([^}]+)}/g;function e$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function oo(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Vw(i)&&Vw(o)){if(!oo(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Vw(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yu(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Jl(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Xl(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function t$(t,e){const n=new n$(t,e);return n.subscribe.bind(n)}class n${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");r$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Em),s.error===void 0&&(s.error=Em),s.complete===void 0&&(s.complete=Em);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function r$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Em(){}/**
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
 */function ht(t){return t&&t._delegate?t._delegate:t}class ao{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Ni="[DEFAULT]";/**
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
 */class s${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new zN;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(o$(e))try{this.getOrInitializeService({instanceIdentifier:Ni})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Ni){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Ni){return this.instances.has(e)}getOptions(e=Ni){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:i$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Ni){return this.component?this.component.multipleInstances?e:Ni:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function i$(t){return t===Ni?void 0:t}function o$(t){return t.instantiationMode==="EAGER"}/**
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
 */class a${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new s$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Pe;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Pe||(Pe={}));const l$={debug:Pe.DEBUG,verbose:Pe.VERBOSE,info:Pe.INFO,warn:Pe.WARN,error:Pe.ERROR,silent:Pe.SILENT},c$=Pe.INFO,u$={[Pe.DEBUG]:"log",[Pe.VERBOSE]:"log",[Pe.INFO]:"info",[Pe.WARN]:"warn",[Pe.ERROR]:"error"},d$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=u$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Kv{constructor(e){this.name=e,this._logLevel=c$,this._logHandler=d$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Pe))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?l$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Pe.DEBUG,...e),this._logHandler(this,Pe.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Pe.VERBOSE,...e),this._logHandler(this,Pe.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Pe.INFO,...e),this._logHandler(this,Pe.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Pe.WARN,...e),this._logHandler(this,Pe.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Pe.ERROR,...e),this._logHandler(this,Pe.ERROR,...e)}}const h$=(t,e)=>e.some(n=>t instanceof n);let Mw,Ow;function f$(){return Mw||(Mw=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function p$(){return Ow||(Ow=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const UA=new WeakMap,ry=new WeakMap,BA=new WeakMap,Tm=new WeakMap,Qv=new WeakMap;function m$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(ti(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&UA.set(n,t)}).catch(()=>{}),Qv.set(e,t),e}function g$(t){if(ry.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});ry.set(t,e)}let sy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return ry.get(t);if(e==="objectStoreNames")return t.objectStoreNames||BA.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ti(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function y$(t){sy=t(sy)}function v$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Sm(this),e,...n);return BA.set(r,e.sort?e.sort():[e]),ti(r)}:p$().includes(t)?function(...e){return t.apply(Sm(this),e),ti(UA.get(this))}:function(...e){return ti(t.apply(Sm(this),e))}}function x$(t){return typeof t=="function"?v$(t):(t instanceof IDBTransaction&&g$(t),h$(t,f$())?new Proxy(t,sy):t)}function ti(t){if(t instanceof IDBRequest)return m$(t);if(Tm.has(t))return Tm.get(t);const e=x$(t);return e!==t&&(Tm.set(t,e),Qv.set(e,t)),e}const Sm=t=>Qv.get(t);function _$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=ti(o);return r&&o.addEventListener("upgradeneeded",l=>{r(ti(o.result),l.oldVersion,l.newVersion,ti(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const w$=["get","getKey","getAll","getAllKeys","count"],I$=["put","add","delete","clear"],Am=new Map;function Lw(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Am.get(e))return Am.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=I$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||w$.includes(n)))return;const i=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let d=l.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&l.done]))[0]};return Am.set(e,i),i}y$(t=>({...t,get:(e,n,r)=>Lw(e,n)||t.get(e,n,r),has:(e,n)=>!!Lw(e,n)||t.has(e,n)}));/**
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
 */class E${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(T$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function T$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const iy="@firebase/app",Fw="0.14.6";/**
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
 */const ns=new Kv("@firebase/app"),S$="@firebase/app-compat",A$="@firebase/analytics-compat",b$="@firebase/analytics",P$="@firebase/app-check-compat",C$="@firebase/app-check",R$="@firebase/auth",k$="@firebase/auth-compat",j$="@firebase/database",D$="@firebase/data-connect",N$="@firebase/database-compat",$$="@firebase/functions",V$="@firebase/functions-compat",M$="@firebase/installations",O$="@firebase/installations-compat",L$="@firebase/messaging",F$="@firebase/messaging-compat",z$="@firebase/performance",U$="@firebase/performance-compat",B$="@firebase/remote-config",G$="@firebase/remote-config-compat",W$="@firebase/storage",H$="@firebase/storage-compat",q$="@firebase/firestore",K$="@firebase/ai",Q$="@firebase/firestore-compat",Y$="firebase",J$="12.6.0";/**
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
 */const oy="[DEFAULT]",X$={[iy]:"fire-core",[S$]:"fire-core-compat",[b$]:"fire-analytics",[A$]:"fire-analytics-compat",[C$]:"fire-app-check",[P$]:"fire-app-check-compat",[R$]:"fire-auth",[k$]:"fire-auth-compat",[j$]:"fire-rtdb",[D$]:"fire-data-connect",[N$]:"fire-rtdb-compat",[$$]:"fire-fn",[V$]:"fire-fn-compat",[M$]:"fire-iid",[O$]:"fire-iid-compat",[L$]:"fire-fcm",[F$]:"fire-fcm-compat",[z$]:"fire-perf",[U$]:"fire-perf-compat",[B$]:"fire-rc",[G$]:"fire-rc-compat",[W$]:"fire-gcs",[H$]:"fire-gcs-compat",[q$]:"fire-fst",[Q$]:"fire-fst-compat",[K$]:"fire-vertex","fire-js":"fire-js",[Y$]:"fire-js-all"};/**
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
 */const Yh=new Map,Z$=new Map,ay=new Map;function zw(t,e){try{t.container.addComponent(e)}catch(n){ns.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Na(t){const e=t.name;if(ay.has(e))return ns.debug(`There were multiple attempts to register component ${e}.`),!1;ay.set(e,t);for(const n of Yh.values())zw(n,t);for(const n of Z$.values())zw(n,t);return!0}function Yv(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Rn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const eV={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ni=new gu("app","Firebase",eV);/**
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
 */class tV{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ao("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ni.create("app-deleted",{appName:this._name})}}/**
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
 */const ll=J$;function GA(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:oy,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw ni.create("bad-app-name",{appName:String(s)});if(n||(n=$A()),!n)throw ni.create("no-options");const i=Yh.get(s);if(i){if(oo(n,i.options)&&oo(r,i.config))return i;throw ni.create("duplicate-app",{appName:s})}const o=new a$(s);for(const l of ay.values())o.addComponent(l);const a=new tV(n,r,o);return Yh.set(s,a),a}function nV(t=oy){const e=Yh.get(t);if(!e&&t===oy&&$A())return GA();if(!e)throw ni.create("no-app",{appName:t});return e}function ri(t,e,n){let r=X$[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ns.warn(o.join(" "));return}Na(new ao(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const rV="firebase-heartbeat-database",sV=1,Kc="firebase-heartbeat-store";let bm=null;function WA(){return bm||(bm=_$(rV,sV,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Kc)}catch(n){console.warn(n)}}}}).catch(t=>{throw ni.create("idb-open",{originalErrorMessage:t.message})})),bm}async function iV(t){try{const n=(await WA()).transaction(Kc),r=await n.objectStore(Kc).get(HA(t));return await n.done,r}catch(e){if(e instanceof ls)ns.warn(e.message);else{const n=ni.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ns.warn(n.message)}}}async function Uw(t,e){try{const r=(await WA()).transaction(Kc,"readwrite");await r.objectStore(Kc).put(e,HA(t)),await r.done}catch(n){if(n instanceof ls)ns.warn(n.message);else{const r=ni.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ns.warn(r.message)}}}function HA(t){return`${t.name}!${t.options.appId}`}/**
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
 */const oV=1024,aV=30;class lV{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new uV(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Bw();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>aV){const o=dV(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ns.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Bw(),{heartbeatsToSend:r,unsentEntries:s}=cV(this._heartbeatsCache.heartbeats),i=jA(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return ns.warn(n),""}}}function Bw(){return new Date().toISOString().substring(0,10)}function cV(t,e=oV){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Gw(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),Gw(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class uV{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return zA()?YN().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await iV(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Uw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return Uw(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function Gw(t){return jA(JSON.stringify({version:2,heartbeats:t})).length}function dV(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function hV(t){Na(new ao("platform-logger",e=>new E$(e),"PRIVATE")),Na(new ao("heartbeat",e=>new lV(e),"PRIVATE")),ri(iy,Fw,t),ri(iy,Fw,"esm2020"),ri("fire-js","")}hV("");var Ww=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var si,qA;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(E,y){function T(){}T.prototype=y.prototype,E.F=y.prototype,E.prototype=new T,E.prototype.constructor=E,E.D=function(R,k,C){for(var b=Array(arguments.length-2),ee=2;ee<arguments.length;ee++)b[ee-2]=arguments[ee];return y.prototype[k].apply(R,b)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(E,y,T){T||(T=0);const R=Array(16);if(typeof y=="string")for(var k=0;k<16;++k)R[k]=y.charCodeAt(T++)|y.charCodeAt(T++)<<8|y.charCodeAt(T++)<<16|y.charCodeAt(T++)<<24;else for(k=0;k<16;++k)R[k]=y[T++]|y[T++]<<8|y[T++]<<16|y[T++]<<24;y=E.g[0],T=E.g[1],k=E.g[2];let C=E.g[3],b;b=y+(C^T&(k^C))+R[0]+3614090360&4294967295,y=T+(b<<7&4294967295|b>>>25),b=C+(k^y&(T^k))+R[1]+3905402710&4294967295,C=y+(b<<12&4294967295|b>>>20),b=k+(T^C&(y^T))+R[2]+606105819&4294967295,k=C+(b<<17&4294967295|b>>>15),b=T+(y^k&(C^y))+R[3]+3250441966&4294967295,T=k+(b<<22&4294967295|b>>>10),b=y+(C^T&(k^C))+R[4]+4118548399&4294967295,y=T+(b<<7&4294967295|b>>>25),b=C+(k^y&(T^k))+R[5]+1200080426&4294967295,C=y+(b<<12&4294967295|b>>>20),b=k+(T^C&(y^T))+R[6]+2821735955&4294967295,k=C+(b<<17&4294967295|b>>>15),b=T+(y^k&(C^y))+R[7]+4249261313&4294967295,T=k+(b<<22&4294967295|b>>>10),b=y+(C^T&(k^C))+R[8]+1770035416&4294967295,y=T+(b<<7&4294967295|b>>>25),b=C+(k^y&(T^k))+R[9]+2336552879&4294967295,C=y+(b<<12&4294967295|b>>>20),b=k+(T^C&(y^T))+R[10]+4294925233&4294967295,k=C+(b<<17&4294967295|b>>>15),b=T+(y^k&(C^y))+R[11]+2304563134&4294967295,T=k+(b<<22&4294967295|b>>>10),b=y+(C^T&(k^C))+R[12]+1804603682&4294967295,y=T+(b<<7&4294967295|b>>>25),b=C+(k^y&(T^k))+R[13]+4254626195&4294967295,C=y+(b<<12&4294967295|b>>>20),b=k+(T^C&(y^T))+R[14]+2792965006&4294967295,k=C+(b<<17&4294967295|b>>>15),b=T+(y^k&(C^y))+R[15]+1236535329&4294967295,T=k+(b<<22&4294967295|b>>>10),b=y+(k^C&(T^k))+R[1]+4129170786&4294967295,y=T+(b<<5&4294967295|b>>>27),b=C+(T^k&(y^T))+R[6]+3225465664&4294967295,C=y+(b<<9&4294967295|b>>>23),b=k+(y^T&(C^y))+R[11]+643717713&4294967295,k=C+(b<<14&4294967295|b>>>18),b=T+(C^y&(k^C))+R[0]+3921069994&4294967295,T=k+(b<<20&4294967295|b>>>12),b=y+(k^C&(T^k))+R[5]+3593408605&4294967295,y=T+(b<<5&4294967295|b>>>27),b=C+(T^k&(y^T))+R[10]+38016083&4294967295,C=y+(b<<9&4294967295|b>>>23),b=k+(y^T&(C^y))+R[15]+3634488961&4294967295,k=C+(b<<14&4294967295|b>>>18),b=T+(C^y&(k^C))+R[4]+3889429448&4294967295,T=k+(b<<20&4294967295|b>>>12),b=y+(k^C&(T^k))+R[9]+568446438&4294967295,y=T+(b<<5&4294967295|b>>>27),b=C+(T^k&(y^T))+R[14]+3275163606&4294967295,C=y+(b<<9&4294967295|b>>>23),b=k+(y^T&(C^y))+R[3]+4107603335&4294967295,k=C+(b<<14&4294967295|b>>>18),b=T+(C^y&(k^C))+R[8]+1163531501&4294967295,T=k+(b<<20&4294967295|b>>>12),b=y+(k^C&(T^k))+R[13]+2850285829&4294967295,y=T+(b<<5&4294967295|b>>>27),b=C+(T^k&(y^T))+R[2]+4243563512&4294967295,C=y+(b<<9&4294967295|b>>>23),b=k+(y^T&(C^y))+R[7]+1735328473&4294967295,k=C+(b<<14&4294967295|b>>>18),b=T+(C^y&(k^C))+R[12]+2368359562&4294967295,T=k+(b<<20&4294967295|b>>>12),b=y+(T^k^C)+R[5]+4294588738&4294967295,y=T+(b<<4&4294967295|b>>>28),b=C+(y^T^k)+R[8]+2272392833&4294967295,C=y+(b<<11&4294967295|b>>>21),b=k+(C^y^T)+R[11]+1839030562&4294967295,k=C+(b<<16&4294967295|b>>>16),b=T+(k^C^y)+R[14]+4259657740&4294967295,T=k+(b<<23&4294967295|b>>>9),b=y+(T^k^C)+R[1]+2763975236&4294967295,y=T+(b<<4&4294967295|b>>>28),b=C+(y^T^k)+R[4]+1272893353&4294967295,C=y+(b<<11&4294967295|b>>>21),b=k+(C^y^T)+R[7]+4139469664&4294967295,k=C+(b<<16&4294967295|b>>>16),b=T+(k^C^y)+R[10]+3200236656&4294967295,T=k+(b<<23&4294967295|b>>>9),b=y+(T^k^C)+R[13]+681279174&4294967295,y=T+(b<<4&4294967295|b>>>28),b=C+(y^T^k)+R[0]+3936430074&4294967295,C=y+(b<<11&4294967295|b>>>21),b=k+(C^y^T)+R[3]+3572445317&4294967295,k=C+(b<<16&4294967295|b>>>16),b=T+(k^C^y)+R[6]+76029189&4294967295,T=k+(b<<23&4294967295|b>>>9),b=y+(T^k^C)+R[9]+3654602809&4294967295,y=T+(b<<4&4294967295|b>>>28),b=C+(y^T^k)+R[12]+3873151461&4294967295,C=y+(b<<11&4294967295|b>>>21),b=k+(C^y^T)+R[15]+530742520&4294967295,k=C+(b<<16&4294967295|b>>>16),b=T+(k^C^y)+R[2]+3299628645&4294967295,T=k+(b<<23&4294967295|b>>>9),b=y+(k^(T|~C))+R[0]+4096336452&4294967295,y=T+(b<<6&4294967295|b>>>26),b=C+(T^(y|~k))+R[7]+1126891415&4294967295,C=y+(b<<10&4294967295|b>>>22),b=k+(y^(C|~T))+R[14]+2878612391&4294967295,k=C+(b<<15&4294967295|b>>>17),b=T+(C^(k|~y))+R[5]+4237533241&4294967295,T=k+(b<<21&4294967295|b>>>11),b=y+(k^(T|~C))+R[12]+1700485571&4294967295,y=T+(b<<6&4294967295|b>>>26),b=C+(T^(y|~k))+R[3]+2399980690&4294967295,C=y+(b<<10&4294967295|b>>>22),b=k+(y^(C|~T))+R[10]+4293915773&4294967295,k=C+(b<<15&4294967295|b>>>17),b=T+(C^(k|~y))+R[1]+2240044497&4294967295,T=k+(b<<21&4294967295|b>>>11),b=y+(k^(T|~C))+R[8]+1873313359&4294967295,y=T+(b<<6&4294967295|b>>>26),b=C+(T^(y|~k))+R[15]+4264355552&4294967295,C=y+(b<<10&4294967295|b>>>22),b=k+(y^(C|~T))+R[6]+2734768916&4294967295,k=C+(b<<15&4294967295|b>>>17),b=T+(C^(k|~y))+R[13]+1309151649&4294967295,T=k+(b<<21&4294967295|b>>>11),b=y+(k^(T|~C))+R[4]+4149444226&4294967295,y=T+(b<<6&4294967295|b>>>26),b=C+(T^(y|~k))+R[11]+3174756917&4294967295,C=y+(b<<10&4294967295|b>>>22),b=k+(y^(C|~T))+R[2]+718787259&4294967295,k=C+(b<<15&4294967295|b>>>17),b=T+(C^(k|~y))+R[9]+3951481745&4294967295,E.g[0]=E.g[0]+y&4294967295,E.g[1]=E.g[1]+(k+(b<<21&4294967295|b>>>11))&4294967295,E.g[2]=E.g[2]+k&4294967295,E.g[3]=E.g[3]+C&4294967295}r.prototype.v=function(E,y){y===void 0&&(y=E.length);const T=y-this.blockSize,R=this.C;let k=this.h,C=0;for(;C<y;){if(k==0)for(;C<=T;)s(this,E,C),C+=this.blockSize;if(typeof E=="string"){for(;C<y;)if(R[k++]=E.charCodeAt(C++),k==this.blockSize){s(this,R),k=0;break}}else for(;C<y;)if(R[k++]=E[C++],k==this.blockSize){s(this,R),k=0;break}}this.h=k,this.o+=y},r.prototype.A=function(){var E=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);E[0]=128;for(var y=1;y<E.length-8;++y)E[y]=0;y=this.o*8;for(var T=E.length-8;T<E.length;++T)E[T]=y&255,y/=256;for(this.v(E),E=Array(16),y=0,T=0;T<4;++T)for(let R=0;R<32;R+=8)E[y++]=this.g[T]>>>R&255;return E};function i(E,y){var T=a;return Object.prototype.hasOwnProperty.call(T,E)?T[E]:T[E]=y(E)}function o(E,y){this.h=y;const T=[];let R=!0;for(let k=E.length-1;k>=0;k--){const C=E[k]|0;R&&C==y||(T[k]=C,R=!1)}this.g=T}var a={};function l(E){return-128<=E&&E<128?i(E,function(y){return new o([y|0],y<0?-1:0)}):new o([E|0],E<0?-1:0)}function d(E){if(isNaN(E)||!isFinite(E))return f;if(E<0)return A(d(-E));const y=[];let T=1;for(let R=0;E>=T;R++)y[R]=E/T|0,T*=4294967296;return new o(y,0)}function h(E,y){if(E.length==0)throw Error("number format error: empty string");if(y=y||10,y<2||36<y)throw Error("radix out of range: "+y);if(E.charAt(0)=="-")return A(h(E.substring(1),y));if(E.indexOf("-")>=0)throw Error('number format error: interior "-" character');const T=d(Math.pow(y,8));let R=f;for(let C=0;C<E.length;C+=8){var k=Math.min(8,E.length-C);const b=parseInt(E.substring(C,C+k),y);k<8?(k=d(Math.pow(y,k)),R=R.j(k).add(d(b))):(R=R.j(T),R=R.add(d(b)))}return R}var f=l(0),m=l(1),w=l(16777216);t=o.prototype,t.m=function(){if(S(this))return-A(this).m();let E=0,y=1;for(let T=0;T<this.g.length;T++){const R=this.i(T);E+=(R>=0?R:4294967296+R)*y,y*=4294967296}return E},t.toString=function(E){if(E=E||10,E<2||36<E)throw Error("radix out of range: "+E);if(v(this))return"0";if(S(this))return"-"+A(this).toString(E);const y=d(Math.pow(E,6));var T=this;let R="";for(;;){const k=j(T,y).g;T=I(T,k.j(y));let C=((T.g.length>0?T.g[0]:T.h)>>>0).toString(E);if(T=k,v(T))return C+R;for(;C.length<6;)C="0"+C;R=C+R}},t.i=function(E){return E<0?0:E<this.g.length?this.g[E]:this.h};function v(E){if(E.h!=0)return!1;for(let y=0;y<E.g.length;y++)if(E.g[y]!=0)return!1;return!0}function S(E){return E.h==-1}t.l=function(E){return E=I(this,E),S(E)?-1:v(E)?0:1};function A(E){const y=E.g.length,T=[];for(let R=0;R<y;R++)T[R]=~E.g[R];return new o(T,~E.h).add(m)}t.abs=function(){return S(this)?A(this):this},t.add=function(E){const y=Math.max(this.g.length,E.g.length),T=[];let R=0;for(let k=0;k<=y;k++){let C=R+(this.i(k)&65535)+(E.i(k)&65535),b=(C>>>16)+(this.i(k)>>>16)+(E.i(k)>>>16);R=b>>>16,C&=65535,b&=65535,T[k]=b<<16|C}return new o(T,T[T.length-1]&-2147483648?-1:0)};function I(E,y){return E.add(A(y))}t.j=function(E){if(v(this)||v(E))return f;if(S(this))return S(E)?A(this).j(A(E)):A(A(this).j(E));if(S(E))return A(this.j(A(E)));if(this.l(w)<0&&E.l(w)<0)return d(this.m()*E.m());const y=this.g.length+E.g.length,T=[];for(var R=0;R<2*y;R++)T[R]=0;for(R=0;R<this.g.length;R++)for(let k=0;k<E.g.length;k++){const C=this.i(R)>>>16,b=this.i(R)&65535,ee=E.i(k)>>>16,ge=E.i(k)&65535;T[2*R+2*k]+=b*ge,_(T,2*R+2*k),T[2*R+2*k+1]+=C*ge,_(T,2*R+2*k+1),T[2*R+2*k+1]+=b*ee,_(T,2*R+2*k+1),T[2*R+2*k+2]+=C*ee,_(T,2*R+2*k+2)}for(E=0;E<y;E++)T[E]=T[2*E+1]<<16|T[2*E];for(E=y;E<2*y;E++)T[E]=0;return new o(T,0)};function _(E,y){for(;(E[y]&65535)!=E[y];)E[y+1]+=E[y]>>>16,E[y]&=65535,y++}function x(E,y){this.g=E,this.h=y}function j(E,y){if(v(y))throw Error("division by zero");if(v(E))return new x(f,f);if(S(E))return y=j(A(E),y),new x(A(y.g),A(y.h));if(S(y))return y=j(E,A(y)),new x(A(y.g),y.h);if(E.g.length>30){if(S(E)||S(y))throw Error("slowDivide_ only works with positive integers.");for(var T=m,R=y;R.l(E)<=0;)T=$(T),R=$(R);var k=N(T,1),C=N(R,1);for(R=N(R,2),T=N(T,2);!v(R);){var b=C.add(R);b.l(E)<=0&&(k=k.add(T),C=b),R=N(R,1),T=N(T,1)}return y=I(E,k.j(y)),new x(k,y)}for(k=f;E.l(y)>=0;){for(T=Math.max(1,Math.floor(E.m()/y.m())),R=Math.ceil(Math.log(T)/Math.LN2),R=R<=48?1:Math.pow(2,R-48),C=d(T),b=C.j(y);S(b)||b.l(E)>0;)T-=R,C=d(T),b=C.j(y);v(C)&&(C=m),k=k.add(C),E=I(E,b)}return new x(k,E)}t.B=function(E){return j(this,E).h},t.and=function(E){const y=Math.max(this.g.length,E.g.length),T=[];for(let R=0;R<y;R++)T[R]=this.i(R)&E.i(R);return new o(T,this.h&E.h)},t.or=function(E){const y=Math.max(this.g.length,E.g.length),T=[];for(let R=0;R<y;R++)T[R]=this.i(R)|E.i(R);return new o(T,this.h|E.h)},t.xor=function(E){const y=Math.max(this.g.length,E.g.length),T=[];for(let R=0;R<y;R++)T[R]=this.i(R)^E.i(R);return new o(T,this.h^E.h)};function $(E){const y=E.g.length+1,T=[];for(let R=0;R<y;R++)T[R]=E.i(R)<<1|E.i(R-1)>>>31;return new o(T,E.h)}function N(E,y){const T=y>>5;y%=32;const R=E.g.length-T,k=[];for(let C=0;C<R;C++)k[C]=y>0?E.i(C+T)>>>y|E.i(C+T+1)<<32-y:E.i(C+T);return new o(k,E.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,qA=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,si=o}).apply(typeof Ww<"u"?Ww:typeof self<"u"?self:typeof window<"u"?window:{});var md=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var KA,Zl,QA,rh,ly,YA,JA,XA;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof md=="object"&&md];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var P=0;P<u.length-1;P++){var O=u[P];if(!(O in g))break e;g=g[O]}u=u[u.length-1],P=g[u],p=p(P),p!=P&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],P;for(P in p)Object.prototype.hasOwnProperty.call(p,P)&&g.push([P,p[P]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function l(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=l,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var P=g.slice();return P.push.apply(P,arguments),u.apply(this,P)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(P,O,L){for(var Y=Array(arguments.length-2),Ee=2;Ee<arguments.length;Ee++)Y[Ee-2]=arguments[Ee];return p.prototype[O].apply(P,Y)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){const p=u.length;if(p>0){const g=Array(p);for(let P=0;P<p;P++)g[P]=u[P];return g}return[]}function v(u,p){for(let P=1;P<arguments.length;P++){const O=arguments[P];var g=typeof O;if(g=g!="object"?g:O?Array.isArray(O)?"array":g:"null",g=="array"||g=="object"&&typeof O.length=="number"){g=u.length||0;const L=O.length||0;u.length=g+L;for(let Y=0;Y<L;Y++)u[g+Y]=O[Y]}else u.push(O)}}class S{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function A(u){o.setTimeout(()=>{throw u},0)}function I(){var u=E;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class _{constructor(){this.h=this.g=null}add(p,g){const P=x.get();P.set(p,g),this.h?this.h.next=P:this.g=P,this.h=P}}var x=new S(()=>new j,u=>u.reset());class j{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let $,N=!1,E=new _,y=()=>{const u=Promise.resolve(void 0);$=()=>{u.then(T)}};function T(){for(var u;u=I();){try{u.h.call(u.g)}catch(g){A(g)}var p=x;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}N=!1}function R(){this.u=this.u,this.C=this.C}R.prototype.u=!1,R.prototype.dispose=function(){this.u||(this.u=!0,this.N())},R.prototype[Symbol.dispose]=function(){this.dispose()},R.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function k(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}k.prototype.h=function(){this.defaultPrevented=!0};var C=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function b(u){return/^[\s\xa0]*$/.test(u)}function ee(u,p){k.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(ee,k),ee.prototype.init=function(u,p){const g=this.type=u.type,P=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,P?(this.clientX=P.clientX!==void 0?P.clientX:P.pageX,this.clientY=P.clientY!==void 0?P.clientY:P.pageY,this.screenX=P.screenX||0,this.screenY=P.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&ee.Z.h.call(this)},ee.prototype.h=function(){ee.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var ge="closure_listenable_"+(Math.random()*1e6|0),Ie=0;function Le(u,p,g,P,O){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!P,this.ha=O,this.key=++Ie,this.da=this.fa=!1}function K(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function J(u,p,g){for(const P in u)p.call(g,u[P],P,u)}function ce(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function de(u){const p={};for(const g in u)p[g]=u[g];return p}const fe="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Ne(u,p){let g,P;for(let O=1;O<arguments.length;O++){P=arguments[O];for(g in P)u[g]=P[g];for(let L=0;L<fe.length;L++)g=fe[L],Object.prototype.hasOwnProperty.call(P,g)&&(u[g]=P[g])}}function De(u){this.src=u,this.g={},this.h=0}De.prototype.add=function(u,p,g,P,O){const L=u.toString();u=this.g[L],u||(u=this.g[L]=[],this.h++);const Y=le(u,p,P,O);return Y>-1?(p=u[Y],g||(p.fa=!1)):(p=new Le(p,this.src,L,!!P,O),p.fa=g,u.push(p)),p};function Z(u,p){const g=p.type;if(g in u.g){var P=u.g[g],O=Array.prototype.indexOf.call(P,p,void 0),L;(L=O>=0)&&Array.prototype.splice.call(P,O,1),L&&(K(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function le(u,p,g,P){for(let O=0;O<u.length;++O){const L=u[O];if(!L.da&&L.listener==p&&L.capture==!!g&&L.ha==P)return O}return-1}var be="closure_lm_"+(Math.random()*1e6|0),G={};function ve(u,p,g,P,O){if(Array.isArray(p)){for(let L=0;L<p.length;L++)ve(u,p[L],g,P,O);return null}return g=He(g),u&&u[ge]?u.J(p,g,a(P)?!!P.capture:!1,O):B(u,p,g,!1,P,O)}function B(u,p,g,P,O,L){if(!p)throw Error("Invalid event type");const Y=a(O)?!!O.capture:!!O;let Ee=St(u);if(Ee||(u[be]=Ee=new De(u)),g=Ee.add(p,g,P,Y,L),g.proxy)return g;if(P=U(),g.proxy=P,P.src=u,P.listener=g,u.addEventListener)C||(O=Y),O===void 0&&(O=!1),u.addEventListener(p.toString(),P,O);else if(u.attachEvent)u.attachEvent(Ze(p.toString()),P);else if(u.addListener&&u.removeListener)u.addListener(P);else throw Error("addEventListener and attachEvent are unavailable.");return g}function U(){function u(g){return p.call(u.src,u.listener,g)}const p=et;return u}function W(u,p,g,P,O){if(Array.isArray(p))for(var L=0;L<p.length;L++)W(u,p[L],g,P,O);else P=a(P)?!!P.capture:!!P,g=He(g),u&&u[ge]?(u=u.i,L=String(p).toString(),L in u.g&&(p=u.g[L],g=le(p,g,P,O),g>-1&&(K(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[L],u.h--)))):u&&(u=St(u))&&(p=u.g[p.toString()],u=-1,p&&(u=le(p,g,P,O)),(g=u>-1?p[u]:null)&&ue(g))}function ue(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[ge])Z(p.i,u);else{var g=u.type,P=u.proxy;p.removeEventListener?p.removeEventListener(g,P,u.capture):p.detachEvent?p.detachEvent(Ze(g),P):p.addListener&&p.removeListener&&p.removeListener(P),(g=St(p))?(Z(g,u),g.h==0&&(g.src=null,p[be]=null)):K(u)}}}function Ze(u){return u in G?G[u]:G[u]="on"+u}function et(u,p){if(u.da)u=!0;else{p=new ee(p,this);const g=u.listener,P=u.ha||u.src;u.fa&&ue(u),u=g.call(P,p)}return u}function St(u){return u=u[be],u instanceof De?u:null}var We="__closure_events_fn_"+(Math.random()*1e9>>>0);function He(u){return typeof u=="function"?u:(u[We]||(u[We]=function(p){return u.handleEvent(p)}),u[We])}function Fe(){R.call(this),this.i=new De(this),this.M=this,this.G=null}f(Fe,R),Fe.prototype[ge]=!0,Fe.prototype.removeEventListener=function(u,p,g,P){W(this,u,p,g,P)};function Dt(u,p){var g,P=u.G;if(P)for(g=[];P;P=P.G)g.push(P);if(u=u.M,P=p.type||p,typeof p=="string")p=new k(p,u);else if(p instanceof k)p.target=p.target||u;else{var O=p;p=new k(P,u),Ne(p,O)}O=!0;let L,Y;if(g)for(Y=g.length-1;Y>=0;Y--)L=p.g=g[Y],O=Si(L,P,!0,p)&&O;if(L=p.g=u,O=Si(L,P,!0,p)&&O,O=Si(L,P,!1,p)&&O,g)for(Y=0;Y<g.length;Y++)L=p.g=g[Y],O=Si(L,P,!1,p)&&O}Fe.prototype.N=function(){if(Fe.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let P=0;P<g.length;P++)K(g[P]);delete u.g[p],u.h--}}this.G=null},Fe.prototype.J=function(u,p,g,P){return this.i.add(String(u),p,!1,g,P)},Fe.prototype.K=function(u,p,g,P){return this.i.add(String(u),p,!0,g,P)};function Si(u,p,g,P){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let O=!0;for(let L=0;L<p.length;++L){const Y=p[L];if(Y&&!Y.da&&Y.capture==g){const Ee=Y.listener,At=Y.ha||Y.src;Y.fa&&Z(u.i,Y),O=Ee.call(At,P)!==!1&&O}}return O&&!P.defaultPrevented}function Nu(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function $u(u){u.g=Nu(()=>{u.g=null,u.i&&(u.i=!1,$u(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Vu extends R{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:$u(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ms(u){R.call(this),this.h=u,this.g={}}f(ms,R);var Mu=[];function Ou(u){J(u.g,function(p,g){this.g.hasOwnProperty(g)&&ue(p)},u),u.g={}}ms.prototype.N=function(){ms.Z.N.call(this),Ou(this)},ms.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var xl=o.JSON.stringify,Rp=o.JSON.parse,kp=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function So(){}function Lu(){}var pr={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function mr(){k.call(this,"d")}f(mr,k);function Ao(){k.call(this,"c")}f(Ao,k);var Ht={},bo=null;function Po(){return bo=bo||new Fe}Ht.Ia="serverreachability";function F(u){k.call(this,Ht.Ia,u)}f(F,k);function te(u){const p=Po();Dt(p,new F(p))}Ht.STAT_EVENT="statevent";function pe(u,p){k.call(this,Ht.STAT_EVENT,u),this.stat=p}f(pe,k);function xe(u){const p=Po();Dt(p,new pe(p,u))}Ht.Ja="timingevent";function gr(u,p){k.call(this,Ht.Ja,u),this.size=p}f(gr,k);function Un(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function _l(){this.g=!0}_l.prototype.ua=function(){this.g=!1};function jR(u,p,g,P,O,L){u.info(function(){if(u.g)if(L){var Y="",Ee=L.split("&");for(let Be=0;Be<Ee.length;Be++){var At=Ee[Be].split("=");if(At.length>1){const Nt=At[0];At=At[1];const vr=Nt.split("_");Y=vr.length>=2&&vr[1]=="type"?Y+(Nt+"="+At+"&"):Y+(Nt+"=redacted&")}}}else Y=null;else Y=L;return"XMLHTTP REQ ("+P+") [attempt "+O+"]: "+p+`
`+g+`
`+Y})}function DR(u,p,g,P,O,L,Y){u.info(function(){return"XMLHTTP RESP ("+P+") [ attempt "+O+"]: "+p+`
`+g+`
`+L+" "+Y})}function Co(u,p,g,P){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+$R(u,g)+(P?" "+P:"")})}function NR(u,p){u.info(function(){return"TIMEOUT: "+p})}_l.prototype.info=function(){};function $R(u,p){if(!u.g)return p;if(!p)return null;try{const L=JSON.parse(p);if(L){for(u=0;u<L.length;u++)if(Array.isArray(L[u])){var g=L[u];if(!(g.length<2)){var P=g[1];if(Array.isArray(P)&&!(P.length<1)){var O=P[0];if(O!="noop"&&O!="stop"&&O!="close")for(let Y=1;Y<P.length;Y++)P[Y]=""}}}}return xl(L)}catch{return p}}var Fu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},v_={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},x_;function jp(){}f(jp,So),jp.prototype.g=function(){return new XMLHttpRequest},x_=new jp;function wl(u){return encodeURIComponent(String(u))}function VR(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function gs(u,p,g,P){this.j=u,this.i=p,this.l=g,this.S=P||1,this.V=new ms(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new __}function __(){this.i=null,this.g="",this.h=!1}var w_={},Dp={};function Np(u,p,g){u.M=1,u.A=Uu(yr(p)),u.u=g,u.R=!0,I_(u,null)}function I_(u,p){u.F=Date.now(),zu(u),u.B=yr(u.A);var g=u.B,P=u.S;Array.isArray(P)||(P=[String(P)]),$_(g.i,"t",P),u.C=0,g=u.j.L,u.h=new __,u.g=Z_(u.j,g?p:null,!u.u),u.P>0&&(u.O=new Vu(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,P=u.ba;var O="readystatechange";Array.isArray(O)||(O&&(Mu[0]=O.toString()),O=Mu);for(let L=0;L<O.length;L++){const Y=ve(g,O[L],P||p.handleEvent,!1,p.h||p);if(!Y)break;p.g[Y.key]=Y}p=u.J?de(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),te(),jR(u.i,u.v,u.B,u.l,u.S,u.u)}gs.prototype.ba=function(u){u=u.target;const p=this.O;p&&xs(u)==3?p.j():this.Y(u)},gs.prototype.Y=function(u){try{if(u==this.g)e:{const Ee=xs(this.g),At=this.g.ya(),Be=this.g.ca();if(!(Ee<3)&&(Ee!=3||this.g&&(this.h.h||this.g.la()||U_(this.g)))){this.K||Ee!=4||At==7||(At==8||Be<=0?te(3):te(2)),$p(this);var p=this.g.ca();this.X=p;var g=MR(this);if(this.o=p==200,DR(this.i,this.v,this.B,this.l,this.S,Ee,p),this.o){if(this.U&&!this.L){t:{if(this.g){var P,O=this.g;if((P=O.g?O.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!b(P)){var L=P;break t}}L=null}if(u=L)Co(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Vp(this,u);else{this.o=!1,this.m=3,xe(12),Ai(this),Il(this);break e}}if(this.R){u=!0;let Nt;for(;!this.K&&this.C<g.length;)if(Nt=OR(this,g),Nt==Dp){Ee==4&&(this.m=4,xe(14),u=!1),Co(this.i,this.l,null,"[Incomplete Response]");break}else if(Nt==w_){this.m=4,xe(15),Co(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else Co(this.i,this.l,Nt,null),Vp(this,Nt);if(E_(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Ee!=4||g.length!=0||this.h.h||(this.m=1,xe(16),u=!1),this.o=this.o&&u,!u)Co(this.i,this.l,g,"[Invalid Chunked Response]"),Ai(this),Il(this);else if(g.length>0&&!this.W){this.W=!0;var Y=this.j;Y.g==this&&Y.aa&&!Y.P&&(Y.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),Gp(Y),Y.P=!0,xe(11))}}else Co(this.i,this.l,g,null),Vp(this,g);Ee==4&&Ai(this),this.o&&!this.K&&(Ee==4?Q_(this.j,this):(this.o=!1,zu(this)))}else XR(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,xe(12)):(this.m=0,xe(13)),Ai(this),Il(this)}}}catch{}finally{}};function MR(u){if(!E_(u))return u.g.la();const p=U_(u.g);if(p==="")return"";let g="";const P=p.length,O=xs(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Ai(u),Il(u),"";u.h.i=new o.TextDecoder}for(let L=0;L<P;L++)u.h.h=!0,g+=u.h.i.decode(p[L],{stream:!(O&&L==P-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function E_(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function OR(u,p){var g=u.C,P=p.indexOf(`
`,g);return P==-1?Dp:(g=Number(p.substring(g,P)),isNaN(g)?w_:(P+=1,P+g>p.length?Dp:(p=p.slice(P,P+g),u.C=P+g,p)))}gs.prototype.cancel=function(){this.K=!0,Ai(this)};function zu(u){u.T=Date.now()+u.H,T_(u,u.H)}function T_(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Un(d(u.aa,u),p)}function $p(u){u.D&&(o.clearTimeout(u.D),u.D=null)}gs.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(NR(this.i,this.B),this.M!=2&&(te(),xe(17)),Ai(this),this.m=2,Il(this)):T_(this,this.T-u)};function Il(u){u.j.I==0||u.K||Q_(u.j,u)}function Ai(u){$p(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Ou(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function Vp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||Mp(g.h,u))){if(!u.L&&Mp(g.h,u)&&g.I==3){try{var P=g.Ba.g.parse(p)}catch{P=null}if(Array.isArray(P)&&P.length==3){var O=P;if(O[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)qu(g),Wu(g);else break e;Bp(g),xe(18)}}else g.xa=O[1],0<g.xa-g.K&&O[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=Un(d(g.Va,g),6e3));b_(g.h)<=1&&g.ta&&(g.ta=void 0)}else Pi(g,11)}else if((u.L||g.g==u)&&qu(g),!b(p))for(O=g.Ba.g.parse(p),p=0;p<O.length;p++){let Be=O[p];const Nt=Be[0];if(!(Nt<=g.K))if(g.K=Nt,Be=Be[1],g.I==2)if(Be[0]=="c"){g.M=Be[1],g.ba=Be[2];const vr=Be[3];vr!=null&&(g.ka=vr,g.j.info("VER="+g.ka));const Ci=Be[4];Ci!=null&&(g.za=Ci,g.j.info("SVER="+g.za));const _s=Be[5];_s!=null&&typeof _s=="number"&&_s>0&&(P=1.5*_s,g.O=P,g.j.info("backChannelRequestTimeoutMs_="+P)),P=g;const ws=u.g;if(ws){const Qu=ws.g?ws.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Qu){var L=P.h;L.g||Qu.indexOf("spdy")==-1&&Qu.indexOf("quic")==-1&&Qu.indexOf("h2")==-1||(L.j=L.l,L.g=new Set,L.h&&(Op(L,L.h),L.h=null))}if(P.G){const Wp=ws.g?ws.g.getResponseHeader("X-HTTP-Session-Id"):null;Wp&&(P.wa=Wp,Qe(P.J,P.G,Wp))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),P=g;var Y=u;if(P.na=X_(P,P.L?P.ba:null,P.W),Y.L){P_(P.h,Y);var Ee=Y,At=P.O;At&&(Ee.H=At),Ee.D&&($p(Ee),zu(Ee)),P.g=Y}else q_(P);g.i.length>0&&Hu(g)}else Be[0]!="stop"&&Be[0]!="close"||Pi(g,7);else g.I==3&&(Be[0]=="stop"||Be[0]=="close"?Be[0]=="stop"?Pi(g,7):Up(g):Be[0]!="noop"&&g.l&&g.l.qa(Be),g.A=0)}}te(4)}catch{}}var LR=class{constructor(u,p){this.g=u,this.map=p}};function S_(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function A_(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function b_(u){return u.h?1:u.g?u.g.size:0}function Mp(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function Op(u,p){u.g?u.g.add(p):u.h=p}function P_(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}S_.prototype.cancel=function(){if(this.i=C_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function C_(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return w(u.i)}var R_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function FR(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const P=u[g].indexOf("=");let O,L=null;P>=0?(O=u[g].substring(0,P),L=u[g].substring(P+1)):O=u[g],p(O,L?decodeURIComponent(L.replace(/\+/g," ")):"")}}}function ys(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof ys?(this.l=u.l,El(this,u.j),this.o=u.o,this.g=u.g,Tl(this,u.u),this.h=u.h,Lp(this,V_(u.i)),this.m=u.m):u&&(p=String(u).match(R_))?(this.l=!1,El(this,p[1]||"",!0),this.o=Sl(p[2]||""),this.g=Sl(p[3]||"",!0),Tl(this,p[4]),this.h=Sl(p[5]||"",!0),Lp(this,p[6]||"",!0),this.m=Sl(p[7]||"")):(this.l=!1,this.i=new bl(null,this.l))}ys.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Al(p,k_,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Al(p,k_,!0),"@"),u.push(wl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Al(g,g.charAt(0)=="/"?BR:UR,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Al(g,WR)),u.join("")},ys.prototype.resolve=function(u){const p=yr(this);let g=!!u.j;g?El(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var P=u.h;if(g)Tl(p,u.u);else if(g=!!u.h){if(P.charAt(0)!="/")if(this.g&&!this.h)P="/"+P;else{var O=p.h.lastIndexOf("/");O!=-1&&(P=p.h.slice(0,O+1)+P)}if(O=P,O==".."||O==".")P="";else if(O.indexOf("./")!=-1||O.indexOf("/.")!=-1){P=O.lastIndexOf("/",0)==0,O=O.split("/");const L=[];for(let Y=0;Y<O.length;){const Ee=O[Y++];Ee=="."?P&&Y==O.length&&L.push(""):Ee==".."?((L.length>1||L.length==1&&L[0]!="")&&L.pop(),P&&Y==O.length&&L.push("")):(L.push(Ee),P=!0)}P=L.join("/")}else P=O}return g?p.h=P:g=u.i.toString()!=="",g?Lp(p,V_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function yr(u){return new ys(u)}function El(u,p,g){u.j=g?Sl(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Tl(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Lp(u,p,g){p instanceof bl?(u.i=p,HR(u.i,u.l)):(g||(p=Al(p,GR)),u.i=new bl(p,u.l))}function Qe(u,p,g){u.i.set(p,g)}function Uu(u){return Qe(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Sl(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Al(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,zR),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function zR(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var k_=/[#\/\?@]/g,UR=/[#\?:]/g,BR=/[#\?]/g,GR=/[#\?@]/g,WR=/#/g;function bl(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function bi(u){u.g||(u.g=new Map,u.h=0,u.i&&FR(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=bl.prototype,t.add=function(u,p){bi(this),this.i=null,u=Ro(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function j_(u,p){bi(u),p=Ro(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function D_(u,p){return bi(u),p=Ro(u,p),u.g.has(p)}t.forEach=function(u,p){bi(this),this.g.forEach(function(g,P){g.forEach(function(O){u.call(p,O,P,this)},this)},this)};function N_(u,p){bi(u);let g=[];if(typeof p=="string")D_(u,p)&&(g=g.concat(u.g.get(Ro(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return bi(this),this.i=null,u=Ro(this,u),D_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=N_(this,u),u.length>0?String(u[0]):p):p};function $_(u,p,g){j_(u,p),g.length>0&&(u.i=null,u.g.set(Ro(u,p),w(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let P=0;P<p.length;P++){var g=p[P];const O=wl(g);g=N_(this,g);for(let L=0;L<g.length;L++){let Y=O;g[L]!==""&&(Y+="="+wl(g[L])),u.push(Y)}}return this.i=u.join("&")};function V_(u){const p=new bl;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Ro(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function HR(u,p){p&&!u.j&&(bi(u),u.i=null,u.g.forEach(function(g,P){const O=P.toLowerCase();P!=O&&(j_(this,P),$_(this,O,g))},u)),u.j=p}function qR(u,p){const g=new _l;if(o.Image){const P=new Image;P.onload=h(vs,g,"TestLoadImage: loaded",!0,p,P),P.onerror=h(vs,g,"TestLoadImage: error",!1,p,P),P.onabort=h(vs,g,"TestLoadImage: abort",!1,p,P),P.ontimeout=h(vs,g,"TestLoadImage: timeout",!1,p,P),o.setTimeout(function(){P.ontimeout&&P.ontimeout()},1e4),P.src=u}else p(!1)}function KR(u,p){const g=new _l,P=new AbortController,O=setTimeout(()=>{P.abort(),vs(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:P.signal}).then(L=>{clearTimeout(O),L.ok?vs(g,"TestPingServer: ok",!0,p):vs(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(O),vs(g,"TestPingServer: error",!1,p)})}function vs(u,p,g,P,O){try{O&&(O.onload=null,O.onerror=null,O.onabort=null,O.ontimeout=null),P(g)}catch{}}function QR(){this.g=new kp}function Fp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Fp,So),Fp.prototype.g=function(){return new Bu(this.i,this.h)};function Bu(u,p){Fe.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Bu,Fe),t=Bu.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,Cl(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Pl(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Cl(this)),this.g&&(this.readyState=3,Cl(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;M_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function M_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Pl(this):Cl(this),this.readyState==3&&M_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Pl(this))},t.Na=function(u){this.g&&(this.response=u,Pl(this))},t.ga=function(){this.g&&Pl(this)};function Pl(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Cl(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function Cl(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Bu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function O_(u){let p="";return J(u,function(g,P){p+=P,p+=":",p+=g,p+=`\r
`}),p}function zp(u,p,g){e:{for(P in g){var P=!1;break e}P=!0}P||(g=O_(g),typeof u=="string"?g!=null&&wl(g):Qe(u,p,g))}function ut(u){Fe.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(ut,Fe);var YR=/^https?$/i,JR=["POST","PUT"];t=ut.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,P){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():x_.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(L){L_(this,L);return}if(u=g||"",g=new Map(this.headers),P)if(Object.getPrototypeOf(P)===Object.prototype)for(var O in P)g.set(O,P[O]);else if(typeof P.keys=="function"&&typeof P.get=="function")for(const L of P.keys())g.set(L,P.get(L));else throw Error("Unknown input type for opt_headers: "+String(P));P=Array.from(g.keys()).find(L=>L.toLowerCase()=="content-type"),O=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(JR,p,void 0)>=0)||P||O||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[L,Y]of g)this.g.setRequestHeader(L,Y);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(L){L_(this,L)}};function L_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,F_(u),Gu(u)}function F_(u){u.A||(u.A=!0,Dt(u,"complete"),Dt(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,Dt(this,"complete"),Dt(this,"abort"),Gu(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Gu(this,!0)),ut.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?z_(this):this.Xa())},t.Xa=function(){z_(this)};function z_(u){if(u.h&&typeof i<"u"){if(u.v&&xs(u)==4)setTimeout(u.Ca.bind(u),0);else if(Dt(u,"readystatechange"),xs(u)==4){u.h=!1;try{const L=u.ca();e:switch(L){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var P;if(P=L===0){let Y=String(u.D).match(R_)[1]||null;!Y&&o.self&&o.self.location&&(Y=o.self.location.protocol.slice(0,-1)),P=!YR.test(Y?Y.toLowerCase():"")}g=P}if(g)Dt(u,"complete"),Dt(u,"success");else{u.o=6;try{var O=xs(u)>2?u.g.statusText:""}catch{O=""}u.l=O+" ["+u.ca()+"]",F_(u)}}finally{Gu(u)}}}}function Gu(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||Dt(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function xs(u){return u.g?u.g.readyState:0}t.ca=function(){try{return xs(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),Rp(p)}};function U_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function XR(u){const p={};u=(u.g&&xs(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let P=0;P<u.length;P++){if(b(u[P]))continue;var g=VR(u[P]);const O=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const L=p[O]||[];p[O]=L,L.push(g)}ce(p,function(P){return P.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Rl(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function B_(u){this.za=0,this.i=[],this.j=new _l,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Rl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Rl("baseRetryDelayMs",5e3,u),this.Za=Rl("retryDelaySeedMs",1e4,u),this.Ta=Rl("forwardChannelMaxRetries",2,u),this.va=Rl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new S_(u&&u.concurrentRequestLimit),this.Ba=new QR,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=B_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,P){xe(0),this.W=u,this.H=p||{},g&&P!==void 0&&(this.H.OSID=g,this.H.OAID=P),this.F=this.X,this.J=X_(this,null,this.W),Hu(this)};function Up(u){if(G_(u),u.I==3){var p=u.V++,g=yr(u.J);if(Qe(g,"SID",u.M),Qe(g,"RID",p),Qe(g,"TYPE","terminate"),kl(u,g),p=new gs(u,u.j,p),p.M=2,p.A=Uu(yr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=Z_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),zu(p)}J_(u)}function Wu(u){u.g&&(Gp(u),u.g.cancel(),u.g=null)}function G_(u){Wu(u),u.v&&(o.clearTimeout(u.v),u.v=null),qu(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function Hu(u){if(!A_(u.h)&&!u.m){u.m=!0;var p=u.Ea;$||y(),N||($(),N=!0),E.add(p,u),u.D=0}}function ZR(u,p){return b_(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Un(d(u.Ea,u,p),Y_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const O=new gs(this,this.j,u);let L=this.o;if(this.U&&(L?(L=de(L),Ne(L,this.U)):L=this.U),this.u!==null||this.R||(O.J=L,L=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var P=this.i[g];if("__data__"in P.map&&(P=P.map.__data__,typeof P=="string")){P=P.length;break t}P=void 0}if(P===void 0)break;if(p+=P,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=H_(this,O,p),g=yr(this.J),Qe(g,"RID",u),Qe(g,"CVER",22),this.G&&Qe(g,"X-HTTP-Session-Id",this.G),kl(this,g),L&&(this.R?p="headers="+wl(O_(L))+"&"+p:this.u&&zp(g,this.u,L)),Op(this.h,O),this.Ra&&Qe(g,"TYPE","init"),this.S?(Qe(g,"$req",p),Qe(g,"SID","null"),O.U=!0,Np(O,g,null)):Np(O,g,p),this.I=2}}else this.I==3&&(u?W_(this,u):this.i.length==0||A_(this.h)||W_(this))};function W_(u,p){var g;p?g=p.l:g=u.V++;const P=yr(u.J);Qe(P,"SID",u.M),Qe(P,"RID",g),Qe(P,"AID",u.K),kl(u,P),u.u&&u.o&&zp(P,u.u,u.o),g=new gs(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=H_(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Op(u.h,g),Np(g,P,p)}function kl(u,p){u.H&&J(u.H,function(g,P){Qe(p,P,g)}),u.l&&J({},function(g,P){Qe(p,P,g)})}function H_(u,p,g){g=Math.min(u.i.length,g);const P=u.l?d(u.l.Ka,u.l,u):null;e:{var O=u.i;let Ee=-1;for(;;){const At=["count="+g];Ee==-1?g>0?(Ee=O[0].g,At.push("ofs="+Ee)):Ee=0:At.push("ofs="+Ee);let Be=!0;for(let Nt=0;Nt<g;Nt++){var L=O[Nt].g;const vr=O[Nt].map;if(L-=Ee,L<0)Ee=Math.max(0,O[Nt].g-100),Be=!1;else try{L="req"+L+"_"||"";try{var Y=vr instanceof Map?vr:Object.entries(vr);for(const[Ci,_s]of Y){let ws=_s;a(_s)&&(ws=xl(_s)),At.push(L+Ci+"="+encodeURIComponent(ws))}}catch(Ci){throw At.push(L+"type="+encodeURIComponent("_badmap")),Ci}}catch{P&&P(vr)}}if(Be){Y=At.join("&");break e}}Y=void 0}return u=u.i.splice(0,g),p.G=u,Y}function q_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;$||y(),N||($(),N=!0),E.add(p,u),u.A=0}}function Bp(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Un(d(u.Da,u),Y_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,K_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Un(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,xe(10),Wu(this),K_(this))};function Gp(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function K_(u){u.g=new gs(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=yr(u.na);Qe(p,"RID","rpc"),Qe(p,"SID",u.M),Qe(p,"AID",u.K),Qe(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&Qe(p,"TO",u.ia),Qe(p,"TYPE","xmlhttp"),kl(u,p),u.u&&u.o&&zp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=Uu(yr(p)),g.u=null,g.R=!0,I_(g,u)}t.Va=function(){this.C!=null&&(this.C=null,Wu(this),Bp(this),xe(19))};function qu(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function Q_(u,p){var g=null;if(u.g==p){qu(u),Gp(u),u.g=null;var P=2}else if(Mp(u.h,p))g=p.G,P_(u.h,p),P=1;else return;if(u.I!=0){if(p.o)if(P==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var O=u.D;P=Po(),Dt(P,new gr(P,g)),Hu(u)}else q_(u);else if(O=p.m,O==3||O==0&&p.X>0||!(P==1&&ZR(u,p)||P==2&&Bp(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),O){case 1:Pi(u,5);break;case 4:Pi(u,10);break;case 3:Pi(u,6);break;default:Pi(u,2)}}}function Y_(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Pi(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),P=u.Ua;const O=!P;P=new ys(P||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||El(P,"https"),Uu(P),O?qR(P.toString(),g):KR(P.toString(),g)}else xe(2);u.I=0,u.l&&u.l.pa(p),J_(u),G_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),xe(2)):(this.j.info("Failed to ping google.com"),xe(1))};function J_(u){if(u.I=0,u.ja=[],u.l){const p=C_(u.h);(p.length!=0||u.i.length!=0)&&(v(u.ja,p),v(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function X_(u,p,g){var P=g instanceof ys?yr(g):new ys(g);if(P.g!="")p&&(P.g=p+"."+P.g),Tl(P,P.u);else{var O=o.location;P=O.protocol,p=p?p+"."+O.hostname:O.hostname,O=+O.port;const L=new ys(null);P&&El(L,P),p&&(L.g=p),O&&Tl(L,O),g&&(L.h=g),P=L}return g=u.G,p=u.wa,g&&p&&Qe(P,g,p),Qe(P,"VER",u.ka),kl(u,P),P}function Z_(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new ut(new Fp({ab:g})):new ut(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function e0(){}t=e0.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function Ku(){}Ku.prototype.g=function(u,p){return new En(u,p)};function En(u,p){Fe.call(this),this.g=new B_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!b(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!b(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new ko(this)}f(En,Fe),En.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},En.prototype.close=function(){Up(this.g)},En.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=xl(u),u=g);p.i.push(new LR(p.Ya++,u)),p.I==3&&Hu(p)},En.prototype.N=function(){this.g.l=null,delete this.j,Up(this.g),delete this.g,En.Z.N.call(this)};function t0(u){mr.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(t0,mr);function n0(){Ao.call(this),this.status=1}f(n0,Ao);function ko(u){this.g=u}f(ko,e0),ko.prototype.ra=function(){Dt(this.g,"a")},ko.prototype.qa=function(u){Dt(this.g,new t0(u))},ko.prototype.pa=function(u){Dt(this.g,new n0)},ko.prototype.oa=function(){Dt(this.g,"b")},Ku.prototype.createWebChannel=Ku.prototype.g,En.prototype.send=En.prototype.o,En.prototype.open=En.prototype.m,En.prototype.close=En.prototype.close,XA=function(){return new Ku},JA=function(){return Po()},YA=Ht,ly={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Fu.NO_ERROR=0,Fu.TIMEOUT=8,Fu.HTTP_ERROR=6,rh=Fu,v_.COMPLETE="complete",QA=v_,Lu.EventType=pr,pr.OPEN="a",pr.CLOSE="b",pr.ERROR="c",pr.MESSAGE="d",Fe.prototype.listen=Fe.prototype.J,Zl=Lu,ut.prototype.listenOnce=ut.prototype.K,ut.prototype.getLastError=ut.prototype.Ha,ut.prototype.getLastErrorCode=ut.prototype.ya,ut.prototype.getStatus=ut.prototype.ca,ut.prototype.getResponseJson=ut.prototype.La,ut.prototype.getResponseText=ut.prototype.la,ut.prototype.send=ut.prototype.ea,ut.prototype.setWithCredentials=ut.prototype.Fa,KA=ut}).apply(typeof md<"u"?md:typeof self<"u"?self:typeof window<"u"?window:{});const Hw="@firebase/firestore",qw="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */let cl="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lo=new Kv("@firebase/firestore");function Go(){return lo.logLevel}function H(t,...e){if(lo.logLevel<=Pe.DEBUG){const n=e.map(Jv);lo.debug(`Firestore (${cl}): ${t}`,...n)}}function pt(t,...e){if(lo.logLevel<=Pe.ERROR){const n=e.map(Jv);lo.error(`Firestore (${cl}): ${t}`,...n)}}function Qc(t,...e){if(lo.logLevel<=Pe.WARN){const n=e.map(Jv);lo.warn(`Firestore (${cl}): ${t}`,...n)}}function Jv(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ne(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,ZA(t,r,n)}function ZA(t,e,n){let r=`FIRESTORE (${cl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw pt(r),new Error(r)}function ie(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||ZA(e,s,r)}function se(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Q extends ls{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ur{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fV{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class pV{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Yt.UNAUTHENTICATED))}shutdown(){}}class mV{constructor(e){this.t=e,this.currentUser=Yt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ie(this.o===void 0,42304);let r=this.i;const s=l=>this.i!==r?(r=this.i,n(l)):Promise.resolve();let i=new ur;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new ur,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const l=i;e.enqueueRetryable(async()=>{await l.promise,await s(this.currentUser)})},a=l=>{H("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=l,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(l=>a(l)),setTimeout(()=>{if(!this.auth){const l=this.t.getImmediate({optional:!0});l?a(l):(H("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new ur)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(H("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ie(typeof r.accessToken=="string",31837,{l:r}),new fV(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ie(e===null||typeof e=="string",2055,{h:e}),new Yt(e)}}class gV{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Yt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class yV{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new gV(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Yt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Kw{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class vV{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Rn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){ie(this.o===void 0,3512);const r=i=>{i.error!=null&&H("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,H("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{H("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):H("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new Kw(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ie(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new Kw(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xV(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xv{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=xV(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function ye(t,e){return t<e?-1:t>e?1:0}function cy(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Pm(s)===Pm(i)?ye(s,i):Pm(s)?1:-1}return ye(t.length,e.length)}const _V=55296,wV=57343;function Pm(t){const e=t.charCodeAt(0);return e>=_V&&e<=wV}function $a(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function eb(t){return t+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qw="__name__";class wr{constructor(e,n,r){n===void 0?n=0:n>e.length&&ne(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ne(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return wr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof wr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=wr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return ye(e.length,n.length)}static compareSegments(e,n){const r=wr.isNumericId(e),s=wr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?wr.extractNumericId(e).compare(wr.extractNumericId(n)):cy(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return si.fromString(e.substring(4,e.length-2))}}class je extends wr{construct(e,n,r){return new je(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Q(z.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new je(n)}static emptyPath(){return new je([])}}const IV=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class it extends wr{construct(e,n,r){return new it(e,n,r)}static isValidIdentifier(e){return IV.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),it.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===Qw}static keyField(){return new it([Qw])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Q(z.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Q(z.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const l=e[s+1];if(l!=="\\"&&l!=="."&&l!=="`")throw new Q(z.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=l,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Q(z.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new it(n)}static emptyPath(){return new it([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class X{constructor(e){this.path=e}static fromPath(e){return new X(je.fromString(e))}static fromName(e){return new X(je.fromString(e).popFirst(5))}static empty(){return new X(je.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&je.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return je.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new X(new je(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tb(t,e,n){if(!n)throw new Q(z.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function EV(t,e,n,r){if(e===!0&&r===!0)throw new Q(z.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Yw(t){if(!X.isDocumentKey(t))throw new Q(z.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function Jw(t){if(X.isDocumentKey(t))throw new Q(z.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function nb(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Zv(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ne(12329,{type:typeof t})}function wn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Q(z.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Zv(t);throw new Q(z.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Tt(t,e){const n={typeString:t};return e&&(n.value=e),n}function vu(t,e){if(!nb(t))throw new Q(z.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Q(z.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xw=-62135596800,Zw=1e6;class Ve{static now(){return Ve.fromMillis(Date.now())}static fromDate(e){return Ve.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*Zw);return new Ve(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Q(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Q(z.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<Xw)throw new Q(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Q(z.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/Zw}_compareTo(e){return this.seconds===e.seconds?ye(this.nanoseconds,e.nanoseconds):ye(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Ve._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(vu(e,Ve._jsonSchema))return new Ve(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-Xw;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Ve._jsonSchemaVersion="firestore/timestamp/1.0",Ve._jsonSchema={type:Tt("string",Ve._jsonSchemaVersion),seconds:Tt("number"),nanoseconds:Tt("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ae{static fromTimestamp(e){return new ae(e)}static min(){return new ae(new Ve(0,0))}static max(){return new ae(new Ve(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Va=-1;class Jh{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function uy(t){return t.fields.find(e=>e.kind===2)}function $i(t){return t.fields.filter(e=>e.kind!==2)}Jh.UNKNOWN_ID=-1;class sh{constructor(e,n){this.fieldPath=e,this.kind=n}}class Yc{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new Yc(0,Mn.min())}}function rb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ae.fromTimestamp(r===1e9?new Ve(n+1,0):new Ve(n,r));return new Mn(s,X.empty(),e)}function sb(t){return new Mn(t.readTime,t.key,Va)}class Mn{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Mn(ae.min(),X.empty(),Va)}static max(){return new Mn(ae.max(),X.empty(),Va)}}function ex(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=X.comparator(t.documentKey,e.documentKey),n!==0?n:ye(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ib="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class ob{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xi(t){if(t.code!==z.FAILED_PRECONDITION||t.message!==ib)throw t;H("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class M{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ne(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new M((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof M?n:M.resolve(n)}catch(n){return M.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):M.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):M.reject(n)}static resolve(e){return new M((n,r)=>{n(e)})}static reject(e){return new M((n,r)=>{r(e)})}static waitFor(e){return new M((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},l=>r(l))}),o=!0,i===s&&n()})}static or(e){let n=M.resolve(!1);for(const r of e)n=n.next(s=>s?M.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new M((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let l=0;l<i;l++){const d=l;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new M((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cn="SimpleDb";class np{static open(e,n,r,s){try{return new np(n,e.transaction(s,r))}catch(i){throw new gc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new ur,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new gc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=tx(r.target.error);this.S.reject(new gc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(H(Cn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new SV(n)}}class ii{static delete(e){return H(Cn,"Removing database:",e),Mi(NA().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!zA())return!1;if(ii.F())return!0;const e=kt(),n=ii.M(e),r=0<n&&n<10,s=ab(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,ii.M(kt())===12.2&&pt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(H(Cn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new gc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Q(z.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Q(z.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new gc(e,o))},s.onupgradeneeded=i=>{H(Cn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{H(Cn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=np.open(this.db,e,i?"readonly":"readwrite",r),l=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),M.reject(d))).toPromise();return l.catch(()=>{}),await a.D,l}catch(a){const l=a,d=l.name!=="FirebaseError"&&o<3;if(H(Cn,"Transaction failed with error:",l.message,"Retrying:",d),this.close(),!d)return Promise.reject(l)}}}close(){this.db&&this.db.close(),this.db=void 0}}function ab(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class TV{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return Mi(this.U.delete())}}class gc extends Q{constructor(e,n){super(z.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function _i(t){return t.name==="IndexedDbTransactionError"}class SV{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(H(Cn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(H(Cn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),Mi(r)}add(e){return H(Cn,"ADD",this.store.name,e,e),Mi(this.store.add(e))}get(e){return Mi(this.store.get(e)).next(n=>(n===void 0&&(n=null),H(Cn,"GET",this.store.name,e,n),n))}delete(e){return H(Cn,"DELETE",this.store.name,e),Mi(this.store.delete(e))}count(){return H(Cn,"COUNT",this.store.name),Mi(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new M((o,a)=>{i.onerror=l=>{a(l.target.error)},i.onsuccess=l=>{o(l.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,l)=>{o.push(l)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new M((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){H(Cn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new M((r,s)=>{n.onerror=i=>{const o=tx(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new M((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const l=new TV(a),d=n(a.primaryKey,a.value,l);if(d instanceof M){const h=d.catch(f=>(l.done(),M.reject(f)));r.push(h)}l.isDone?s():l.G===null?a.continue():a.continue(l.G)}}).next(()=>M.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function Mi(t){return new M((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=tx(r.target.error);n(s)}})}let e1=!1;function tx(t){const e=ii.M(kt());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Q("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return e1||(e1=!0,setTimeout(()=>{throw r},0)),r}}return t}const yc="IndexBackfiller";class AV{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){H(yc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();H(yc,`Documents written: ${n}`)}catch(n){_i(n)?H(yc,"Ignoring IndexedDB error during index backfill: ",n):await xi(n)}await this.re(6e4)})}}class bV{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return M.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return H(yc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(H(yc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=sb(i);ex(o,r)>0&&(r=o)}),new Mn(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class mn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}mn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ji=-1;function xu(t){return t==null}function Jc(t){return t===0&&1/t==-1/0}function lb(t){return typeof t=="number"&&Number.isInteger(t)&&!Jc(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xh="";function Zt(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=t1(e)),e=PV(t.get(n),e);return t1(e)}function PV(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Xh:n+="";break;default:n+=i}}return n}function t1(t){return t+Xh+""}function br(t){const e=t.length;if(ie(e>=2,64408,{path:t}),e===2)return ie(t.charAt(0)===Xh&&t.charAt(1)==="",56145,{path:t}),je.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(Xh,i);switch((o<0||o>n)&&ne(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let l;s.length===0?l=a:(s+=a,l=s,s=""),r.push(l);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:ne(61167,{path:t})}i=o+2}return new je(r)}/**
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
 */const Vi="remoteDocuments",_u="owner",No="owner",Xc="mutationQueues",CV="userId",sr="mutations",n1="batchId",Wi="userMutationsIndex",r1=["userId","batchId"];/**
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
 */function ih(t,e){return[t,Zt(e)]}function cb(t,e,n){return[t,Zt(e),n]}const RV={},Ma="documentMutations",Zh="remoteDocumentsV14",kV=["prefixPath","collectionGroup","readTime","documentId"],oh="documentKeyIndex",jV=["prefixPath","collectionGroup","documentId"],ub="collectionGroupIndex",DV=["collectionGroup","readTime","prefixPath","documentId"],Zc="remoteDocumentGlobal",dy="remoteDocumentGlobalKey",Oa="targets",db="queryTargetsIndex",NV=["canonicalId","targetId"],La="targetDocuments",$V=["targetId","path"],nx="documentTargetsIndex",VV=["path","targetId"],ef="targetGlobalKey",Xi="targetGlobal",eu="collectionParents",MV=["collectionId","parent"],Fa="clientMetadata",OV="clientId",rp="bundles",LV="bundleId",sp="namedQueries",FV="name",rx="indexConfiguration",zV="indexId",hy="collectionGroupIndex",UV="collectionGroup",vc="indexState",BV=["indexId","uid"],hb="sequenceNumberIndex",GV=["uid","sequenceNumber"],xc="indexEntries",WV=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],fb="documentKeyIndex",HV=["indexId","uid","orderedDocumentKey"],ip="documentOverlays",qV=["userId","collectionPath","documentId"],fy="collectionPathOverlayIndex",KV=["userId","collectionPath","largestBatchId"],pb="collectionGroupOverlayIndex",QV=["userId","collectionGroup","largestBatchId"],sx="globals",YV="name",mb=[Xc,sr,Ma,Vi,Oa,_u,Xi,La,Fa,Zc,eu,rp,sp],JV=[...mb,ip],gb=[Xc,sr,Ma,Zh,Oa,_u,Xi,La,Fa,Zc,eu,rp,sp,ip],yb=gb,ix=[...yb,rx,vc,xc],XV=ix,vb=[...ix,sx],ZV=vb;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class py extends ob{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function jt(t,e){const n=se(t);return ii.O(n.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function s1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function wi(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function xb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e,n){this.comparator=e,this.root=n||Ut.EMPTY}insert(e,n){return new Ke(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Ut.BLACK,null,null))}remove(e){return new Ke(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Ut.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new gd(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new gd(this.root,e,this.comparator,!1)}getReverseIterator(){return new gd(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new gd(this.root,e,this.comparator,!0)}}class gd{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Ut{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??Ut.RED,this.left=s??Ut.EMPTY,this.right=i??Ut.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new Ut(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Ut.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return Ut.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Ut.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Ut.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ne(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ne(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ne(27949);return e+(this.isRed()?0:1)}}Ut.EMPTY=null,Ut.RED=!0,Ut.BLACK=!1;Ut.EMPTY=new class{constructor(){this.size=0}get key(){throw ne(57766)}get value(){throw ne(16141)}get color(){throw ne(16727)}get left(){throw ne(29726)}get right(){throw ne(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new Ut(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oe{constructor(e){this.comparator=e,this.data=new Ke(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new i1(this.data.getIterator())}getIteratorFrom(e){return new i1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Oe)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Oe(this.comparator);return n.data=e,n}}class i1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function $o(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn{constructor(e){this.fields=e,e.sort(it.comparator)}static empty(){return new gn([])}unionWith(e){let n=new Oe(it.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new gn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return $a(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class _b extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new _b("Invalid base64 string: "+i):i}}(e);return new gt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new gt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ye(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}gt.EMPTY_BYTE_STRING=new gt("");const eM=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function rs(t){if(ie(!!t,39018),typeof t=="string"){let e=0;const n=eM.exec(t);if(ie(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:tt(t.seconds),nanos:tt(t.nanos)}}function tt(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ss(t){return typeof t=="string"?gt.fromBase64String(t):gt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wb="server_timestamp",Ib="__type__",Eb="__previous_value__",Tb="__local_write_time__";function ox(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Ib])==null?void 0:r.stringValue)===wb}function op(t){const e=t.mapValue.fields[Eb];return ox(e)?op(e):e}function tu(t){const e=rs(t.mapValue.fields[Tb].timestampValue);return new Ve(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tM{constructor(e,n,r,s,i,o,a,l,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=l,this.useFetchStreams=d,this.isUsingEmulator=h}}const tf="(default)";class co{constructor(e,n){this.projectId=e,this.database=n||tf}static empty(){return new co("","")}get isDefaultDatabase(){return this.database===tf}isEqual(e){return e instanceof co&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ax="__type__",Sb="__max__",zs={mapValue:{fields:{__type__:{stringValue:Sb}}}},lx="__vector__",za="value",ah={nullValue:"NULL_VALUE"};function ui(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?ox(t)?4:Ab(t)?9007199254740991:ap(t)?10:11:ne(28295,{value:t})}function Nr(t,e){if(t===e)return!0;const n=ui(t);if(n!==ui(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return tu(t).isEqual(tu(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=rs(s.timestampValue),a=rs(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ss(s.bytesValue).isEqual(ss(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return tt(s.geoPointValue.latitude)===tt(i.geoPointValue.latitude)&&tt(s.geoPointValue.longitude)===tt(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return tt(s.integerValue)===tt(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=tt(s.doubleValue),a=tt(i.doubleValue);return o===a?Jc(o)===Jc(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return $a(t.arrayValue.values||[],e.arrayValue.values||[],Nr);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(s1(o)!==s1(a))return!1;for(const l in o)if(o.hasOwnProperty(l)&&(a[l]===void 0||!Nr(o[l],a[l])))return!1;return!0}(t,e);default:return ne(52216,{left:t})}}function nu(t,e){return(t.values||[]).find(n=>Nr(n,e))!==void 0}function di(t,e){if(t===e)return 0;const n=ui(t),r=ui(e);if(n!==r)return ye(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return ye(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=tt(i.integerValue||i.doubleValue),l=tt(o.integerValue||o.doubleValue);return a<l?-1:a>l?1:a===l?0:isNaN(a)?isNaN(l)?0:-1:1}(t,e);case 3:return o1(t.timestampValue,e.timestampValue);case 4:return o1(tu(t),tu(e));case 5:return cy(t.stringValue,e.stringValue);case 6:return function(i,o){const a=ss(i),l=ss(o);return a.compareTo(l)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),l=o.split("/");for(let d=0;d<a.length&&d<l.length;d++){const h=ye(a[d],l[d]);if(h!==0)return h}return ye(a.length,l.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=ye(tt(i.latitude),tt(o.latitude));return a!==0?a:ye(tt(i.longitude),tt(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return a1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,w,v,S;const a=i.fields||{},l=o.fields||{},d=(m=a[za])==null?void 0:m.arrayValue,h=(w=l[za])==null?void 0:w.arrayValue,f=ye(((v=d==null?void 0:d.values)==null?void 0:v.length)||0,((S=h==null?void 0:h.values)==null?void 0:S.length)||0);return f!==0?f:a1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===zs.mapValue&&o===zs.mapValue)return 0;if(i===zs.mapValue)return 1;if(o===zs.mapValue)return-1;const a=i.fields||{},l=Object.keys(a),d=o.fields||{},h=Object.keys(d);l.sort(),h.sort();for(let f=0;f<l.length&&f<h.length;++f){const m=cy(l[f],h[f]);if(m!==0)return m;const w=di(a[l[f]],d[h[f]]);if(w!==0)return w}return ye(l.length,h.length)}(t.mapValue,e.mapValue);default:throw ne(23264,{he:n})}}function o1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return ye(t,e);const n=rs(t),r=rs(e),s=ye(n.seconds,r.seconds);return s!==0?s:ye(n.nanos,r.nanos)}function a1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=di(n[s],r[s]);if(i)return i}return ye(n.length,r.length)}function Ua(t){return my(t)}function my(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=rs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ss(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return X.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=my(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${my(n.fields[o])}`;return s+"}"}(t.mapValue):ne(61005,{value:t})}function lh(t){switch(ui(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=op(t);return e?16+lh(e):16;case 5:return 2*t.stringValue.length;case 6:return ss(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+lh(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return wi(r.fields,(i,o)=>{s+=i.length+lh(o)}),s}(t.mapValue);default:throw ne(13486,{value:t})}}function cx(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function gy(t){return!!t&&"integerValue"in t}function ru(t){return!!t&&"arrayValue"in t}function l1(t){return!!t&&"nullValue"in t}function c1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function ch(t){return!!t&&"mapValue"in t}function ap(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[ax])==null?void 0:r.stringValue)===lx}function _c(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return wi(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=_c(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=_c(t.arrayValue.values[n]);return e}return{...t}}function Ab(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Sb}const bb={mapValue:{fields:{[ax]:{stringValue:lx},[za]:{arrayValue:{}}}}};function nM(t){return"nullValue"in t?ah:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?cx(co.empty(),X.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?ap(t)?bb:{mapValue:{}}:ne(35942,{value:t})}function rM(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?cx(co.empty(),X.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?bb:"mapValue"in t?ap(t)?{mapValue:{}}:zs:ne(61959,{value:t})}function u1(t,e){const n=di(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function d1(t,e){const n=di(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bt{constructor(e){this.value=e}static empty(){return new Bt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!ch(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=_c(n)}setAll(e){let n=it.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const l=this.getFieldsMap(n);this.applyChanges(l,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=_c(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());ch(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Nr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];ch(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){wi(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Bt(_c(this.value))}}function Pb(t){const e=[];return wi(t.fields,(n,r)=>{const s=new it([n]);if(ch(r)){const i=Pb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new gn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new rt(e,0,ae.min(),ae.min(),ae.min(),Bt.empty(),0)}static newFoundDocument(e,n,r,s){return new rt(e,1,n,ae.min(),r,s,0)}static newNoDocument(e,n){return new rt(e,2,n,ae.min(),ae.min(),Bt.empty(),0)}static newUnknownDocument(e,n){return new rt(e,3,n,ae.min(),ae.min(),Bt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ae.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Bt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Bt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ae.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof rt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new rt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Ba{constructor(e,n){this.position=e,this.inclusive=n}}function h1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=X.comparator(X.fromName(o.referenceValue),n.key):r=di(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function f1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Nr(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class nf{constructor(e,n="asc"){this.field=e,this.dir=n}}function sM(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Cb{}class Ce extends Cb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new iM(e,n,r):n==="array-contains"?new lM(e,r):n==="in"?new $b(e,r):n==="not-in"?new cM(e,r):n==="array-contains-any"?new uM(e,r):new Ce(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new oM(e,r):new aM(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(di(n,this.value)):n!==null&&ui(this.value)===ui(n)&&this.matchesComparison(di(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ne(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ue extends Cb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Ue(e,n)}matches(e){return Ga(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Ga(t){return t.op==="and"}function yy(t){return t.op==="or"}function ux(t){return Rb(t)&&Ga(t)}function Rb(t){for(const e of t.filters)if(e instanceof Ue)return!1;return!0}function vy(t){if(t instanceof Ce)return t.field.canonicalString()+t.op.toString()+Ua(t.value);if(ux(t))return t.filters.map(e=>vy(e)).join(",");{const e=t.filters.map(n=>vy(n)).join(",");return`${t.op}(${e})`}}function kb(t,e){return t instanceof Ce?function(r,s){return s instanceof Ce&&r.op===s.op&&r.field.isEqual(s.field)&&Nr(r.value,s.value)}(t,e):t instanceof Ue?function(r,s){return s instanceof Ue&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&kb(o,s.filters[a]),!0):!1}(t,e):void ne(19439)}function jb(t,e){const n=t.filters.concat(e);return Ue.create(n,t.op)}function Db(t){return t instanceof Ce?function(n){return`${n.field.canonicalString()} ${n.op} ${Ua(n.value)}`}(t):t instanceof Ue?function(n){return n.op.toString()+" {"+n.getFilters().map(Db).join(" ,")+"}"}(t):"Filter"}class iM extends Ce{constructor(e,n,r){super(e,n,r),this.key=X.fromName(r.referenceValue)}matches(e){const n=X.comparator(e.key,this.key);return this.matchesComparison(n)}}class oM extends Ce{constructor(e,n){super(e,"in",n),this.keys=Nb("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class aM extends Ce{constructor(e,n){super(e,"not-in",n),this.keys=Nb("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Nb(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>X.fromName(r.referenceValue))}class lM extends Ce{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return ru(n)&&nu(n.arrayValue,this.value)}}class $b extends Ce{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&nu(this.value.arrayValue,n)}}class cM extends Ce{constructor(e,n){super(e,"not-in",n)}matches(e){if(nu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!nu(this.value.arrayValue,n)}}class uM extends Ce{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!ru(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>nu(this.value.arrayValue,r))}}/**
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
 */class dM{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function xy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new dM(t,e,n,r,s,i,o)}function uo(t){const e=se(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>vy(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),xu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ua(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ua(r)).join(",")),e.Te=n}return e.Te}function wu(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!sM(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!kb(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!f1(t.startAt,e.startAt)&&f1(t.endAt,e.endAt)}function rf(t){return X.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function sf(t,e){return t.filters.filter(n=>n instanceof Ce&&n.field.isEqual(e))}function p1(t,e,n){let r=ah,s=!0;for(const i of sf(t,e)){let o=ah,a=!0;switch(i.op){case"<":case"<=":o=nM(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=ah}u1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];u1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function m1(t,e,n){let r=zs,s=!0;for(const i of sf(t,e)){let o=zs,a=!0;switch(i.op){case">=":case">":o=rM(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=zs}d1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];d1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lp{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,l=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=l,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function Vb(t,e,n,r,s,i,o,a){return new lp(t,e,n,r,s,i,o,a)}function Iu(t){return new lp(t)}function g1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function hM(t){return t.collectionGroup!==null}function wc(t){const e=se(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Oe(it.comparator);return o.filters.forEach(l=>{l.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new nf(i,r))}),n.has(it.keyField().canonicalString())||e.Ie.push(new nf(it.keyField(),r))}return e.Ie}function $n(t){const e=se(t);return e.Ee||(e.Ee=fM(e,wc(t))),e.Ee}function fM(t,e){if(t.limitType==="F")return xy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new nf(s.field,i)});const n=t.endAt?new Ba(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Ba(t.startAt.position,t.startAt.inclusive):null;return xy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function _y(t,e,n){return new lp(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function cp(t,e){return wu($n(t),$n(e))&&t.limitType===e.limitType}function Mb(t){return`${uo($n(t))}|lt:${t.limitType}`}function Wo(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>Db(s)).join(", ")}]`),xu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ua(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ua(s)).join(",")),`Target(${r})`}($n(t))}; limitType=${t.limitType})`}function Eu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):X.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of wc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,l){const d=h1(o,a,l);return o.inclusive?d<=0:d<0}(r.startAt,wc(r),s)||r.endAt&&!function(o,a,l){const d=h1(o,a,l);return o.inclusive?d>=0:d>0}(r.endAt,wc(r),s))}(t,e)}function Ob(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Lb(t){return(e,n)=>{let r=!1;for(const s of wc(t)){const i=pM(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function pM(t,e,n){const r=t.field.isKeyField()?X.comparator(e.key,n.key):function(i,o,a){const l=o.data.field(i),d=a.data.field(i);return l!==null&&d!==null?di(l,d):ne(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ne(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cs{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){wi(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return xb(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mM=new Ke(X.comparator);function Dn(){return mM}const Fb=new Ke(X.comparator);function ec(...t){let e=Fb;for(const n of t)e=e.insert(n.key,n);return e}function zb(t){let e=Fb;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Pr(){return Ic()}function Ub(){return Ic()}function Ic(){return new cs(t=>t.toString(),(t,e)=>t.isEqual(e))}const gM=new Ke(X.comparator),yM=new Oe(X.comparator);function Se(...t){let e=yM;for(const n of t)e=e.add(n);return e}const vM=new Oe(ye);function dx(){return vM}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hx(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Jc(e)?"-0":e}}function Bb(t){return{integerValue:""+t}}function xM(t,e){return lb(e)?Bb(e):hx(t,e)}/**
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
 */class up{constructor(){this._=void 0}}function _M(t,e,n){return t instanceof su?function(s,i){const o={fields:{[Ib]:{stringValue:wb},[Tb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&ox(i)&&(i=op(i)),i&&(o.fields[Eb]=i),{mapValue:o}}(n,e):t instanceof Wa?Wb(t,e):t instanceof Ha?Hb(t,e):function(s,i){const o=Gb(s,i),a=y1(o)+y1(s.Ae);return gy(o)&&gy(s.Ae)?Bb(a):hx(s.serializer,a)}(t,e)}function wM(t,e,n){return t instanceof Wa?Wb(t,e):t instanceof Ha?Hb(t,e):n}function Gb(t,e){return t instanceof iu?function(r){return gy(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class su extends up{}class Wa extends up{constructor(e){super(),this.elements=e}}function Wb(t,e){const n=qb(e);for(const r of t.elements)n.some(s=>Nr(s,r))||n.push(r);return{arrayValue:{values:n}}}class Ha extends up{constructor(e){super(),this.elements=e}}function Hb(t,e){let n=qb(e);for(const r of t.elements)n=n.filter(s=>!Nr(s,r));return{arrayValue:{values:n}}}class iu extends up{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function y1(t){return tt(t.integerValue||t.doubleValue)}function qb(t){return ru(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IM{constructor(e,n){this.field=e,this.transform=n}}function EM(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Wa&&s instanceof Wa||r instanceof Ha&&s instanceof Ha?$a(r.elements,s.elements,Nr):r instanceof iu&&s instanceof iu?Nr(r.Ae,s.Ae):r instanceof su&&s instanceof su}(t.transform,e.transform)}class TM{constructor(e,n){this.version=e,this.transformResults=n}}class ot{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ot}static exists(e){return new ot(void 0,e)}static updateTime(e){return new ot(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function uh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class dp{}function Kb(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new dl(t.key,ot.none()):new ul(t.key,t.data,ot.none());{const n=t.data,r=Bt.empty();let s=new Oe(it.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new us(t.key,r,new gn(s.toArray()),ot.none())}}function SM(t,e,n){t instanceof ul?function(s,i,o){const a=s.value.clone(),l=x1(s.fieldTransforms,i,o.transformResults);a.setAll(l),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof us?function(s,i,o){if(!uh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=x1(s.fieldTransforms,i,o.transformResults),l=i.data;l.setAll(Qb(s)),l.setAll(a),i.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Ec(t,e,n,r){return t instanceof ul?function(i,o,a,l){if(!uh(i.precondition,o))return a;const d=i.value.clone(),h=_1(i.fieldTransforms,l,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof us?function(i,o,a,l){if(!uh(i.precondition,o))return a;const d=_1(i.fieldTransforms,l,o),h=o.data;return h.setAll(Qb(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return uh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function AM(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=Gb(r.transform,s||null);i!=null&&(n===null&&(n=Bt.empty()),n.set(r.field,i))}return n||null}function v1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&$a(r,s,(i,o)=>EM(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class ul extends dp{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class us extends dp{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function Qb(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function x1(t,e,n){const r=new Map;ie(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,wM(o,a,n[s]))}return r}function _1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,_M(i,o,e))}return r}class dl extends dp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class fx extends dp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class px{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&SM(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Ec(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Ec(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Ub();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const l=Kb(o,a);l!==null&&r.set(s.key,l),o.isValidDocument()||o.convertToNoDocument(ae.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Se())}isEqual(e){return this.batchId===e.batchId&&$a(this.mutations,e.mutations,(n,r)=>v1(n,r))&&$a(this.baseMutations,e.baseMutations,(n,r)=>v1(n,r))}}class mx{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){ie(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return gM}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new mx(e,n,r,s)}}/**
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
 */let gx=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class bM{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var yt,Re;function Yb(t){switch(t){case z.OK:return ne(64938);case z.CANCELLED:case z.UNKNOWN:case z.DEADLINE_EXCEEDED:case z.RESOURCE_EXHAUSTED:case z.INTERNAL:case z.UNAVAILABLE:case z.UNAUTHENTICATED:return!1;case z.INVALID_ARGUMENT:case z.NOT_FOUND:case z.ALREADY_EXISTS:case z.PERMISSION_DENIED:case z.FAILED_PRECONDITION:case z.ABORTED:case z.OUT_OF_RANGE:case z.UNIMPLEMENTED:case z.DATA_LOSS:return!0;default:return ne(15467,{code:t})}}function Jb(t){if(t===void 0)return pt("GRPC error has no .code"),z.UNKNOWN;switch(t){case yt.OK:return z.OK;case yt.CANCELLED:return z.CANCELLED;case yt.UNKNOWN:return z.UNKNOWN;case yt.DEADLINE_EXCEEDED:return z.DEADLINE_EXCEEDED;case yt.RESOURCE_EXHAUSTED:return z.RESOURCE_EXHAUSTED;case yt.INTERNAL:return z.INTERNAL;case yt.UNAVAILABLE:return z.UNAVAILABLE;case yt.UNAUTHENTICATED:return z.UNAUTHENTICATED;case yt.INVALID_ARGUMENT:return z.INVALID_ARGUMENT;case yt.NOT_FOUND:return z.NOT_FOUND;case yt.ALREADY_EXISTS:return z.ALREADY_EXISTS;case yt.PERMISSION_DENIED:return z.PERMISSION_DENIED;case yt.FAILED_PRECONDITION:return z.FAILED_PRECONDITION;case yt.ABORTED:return z.ABORTED;case yt.OUT_OF_RANGE:return z.OUT_OF_RANGE;case yt.UNIMPLEMENTED:return z.UNIMPLEMENTED;case yt.DATA_LOSS:return z.DATA_LOSS;default:return ne(39323,{code:t})}}(Re=yt||(yt={}))[Re.OK=0]="OK",Re[Re.CANCELLED=1]="CANCELLED",Re[Re.UNKNOWN=2]="UNKNOWN",Re[Re.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Re[Re.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Re[Re.NOT_FOUND=5]="NOT_FOUND",Re[Re.ALREADY_EXISTS=6]="ALREADY_EXISTS",Re[Re.PERMISSION_DENIED=7]="PERMISSION_DENIED",Re[Re.UNAUTHENTICATED=16]="UNAUTHENTICATED",Re[Re.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Re[Re.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Re[Re.ABORTED=10]="ABORTED",Re[Re.OUT_OF_RANGE=11]="OUT_OF_RANGE",Re[Re.UNIMPLEMENTED=12]="UNIMPLEMENTED",Re[Re.INTERNAL=13]="INTERNAL",Re[Re.UNAVAILABLE=14]="UNAVAILABLE",Re[Re.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function PM(){return new TextEncoder}/**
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
 */const CM=new si([4294967295,4294967295],0);function w1(t){const e=PM().encode(t),n=new qA;return n.update(e),new Uint8Array(n.digest())}function I1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new si([n,r],0),new si([s,i],0)]}class yx{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new tc(`Invalid padding: ${n}`);if(r<0)throw new tc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new tc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new tc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=si.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(si.fromNumber(r)));return s.compare(CM)===1&&(s=new si([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=w1(e),[r,s]=I1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new yx(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=w1(e),[r,s]=I1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class tc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Su.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Tu(ae.min(),s,new Ke(ye),Dn(),Se())}}class Su{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Su(r,n,Se(),Se(),Se())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dh{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class Xb{constructor(e,n){this.targetId=e,this.Ce=n}}class Zb{constructor(e,n,r=gt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class E1{constructor(){this.ve=0,this.Fe=T1(),this.Me=gt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Se(),n=Se(),r=Se();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ne(38017,{changeType:i})}}),new Su(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=T1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ie(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class RM{constructor(e){this.Ge=e,this.ze=new Map,this.je=Dn(),this.Je=yd(),this.He=yd(),this.Ye=new Ke(ye)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ne(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(rf(i))if(r===0){const o=new X(i.path);this.et(n,o,rt.newNoDocument(o,ae.min()))}else ie(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),l=a?this.ct(a,e,o):1;if(l!==0){this.it(n);const d=l===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=ss(r).toUint8Array()}catch(l){if(l instanceof _b)return Qc("Decoding the base64 bloom filter in existence filter failed ("+l.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw l}try{a=new yx(o,s,i)}catch(l){return Qc(l instanceof tc?"BloomFilter error: ":"Applying bloom filter failed: ",l),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&rf(a.target)){const l=new X(a.target.path);this.It(l).has(o)||this.Et(o,l)||this.et(o,l,rt.newNoDocument(l,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Se();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(l=>{const d=this.ot(l);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Tu(e,n,this.Ye,this.je,r);return this.je=Dn(),this.Je=yd(),this.He=yd(),this.Ye=new Ke(ye),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new E1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Oe(ye),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Oe(ye),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||H("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new E1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function yd(){return new Ke(X.comparator)}function T1(){return new Ke(X.comparator)}const kM={asc:"ASCENDING",desc:"DESCENDING"},jM={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},DM={and:"AND",or:"OR"};class NM{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function wy(t,e){return t.useProto3Json||xu(e)?e:{value:e}}function qa(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function eP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function $M(t,e){return qa(t,e.toTimestamp())}function Ft(t){return ie(!!t,49232),ae.fromTimestamp(function(n){const r=rs(n);return new Ve(r.seconds,r.nanos)}(t))}function vx(t,e){return Iy(t,e).canonicalString()}function Iy(t,e){const n=function(s){return new je(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function tP(t){const e=je.fromString(t);return ie(uP(e),10190,{key:e.toString()}),e}function ou(t,e){return vx(t.databaseId,e.path)}function qr(t,e){const n=tP(e);if(n.get(1)!==t.databaseId.projectId)throw new Q(z.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Q(z.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new X(sP(n))}function nP(t,e){return vx(t.databaseId,e)}function rP(t){const e=tP(t);return e.length===4?je.emptyPath():sP(e)}function Ey(t){return new je(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function sP(t){return ie(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function S1(t,e,n){return{name:ou(t,e),fields:n.value.mapValue.fields}}function VM(t,e,n){const r=qr(t,e.name),s=Ft(e.updateTime),i=e.createTime?Ft(e.createTime):ae.min(),o=new Bt({mapValue:{fields:e.fields}}),a=rt.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function MM(t,e){return"found"in e?function(r,s){ie(!!s.found,43571),s.found.name,s.found.updateTime;const i=qr(r,s.found.name),o=Ft(s.found.updateTime),a=s.found.createTime?Ft(s.found.createTime):ae.min(),l=new Bt({mapValue:{fields:s.found.fields}});return rt.newFoundDocument(i,o,a,l)}(t,e):"missing"in e?function(r,s){ie(!!s.missing,3894),ie(!!s.readTime,22933);const i=qr(r,s.missing),o=Ft(s.readTime);return rt.newNoDocument(i,o)}(t,e):ne(7234,{result:e})}function OM(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ne(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(ie(h===void 0||typeof h=="string",58123),gt.fromBase64String(h||"")):(ie(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),gt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?z.UNKNOWN:Jb(d.code);return new Q(h,d.message||"")}(o);n=new Zb(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=qr(t,r.document.name),i=Ft(r.document.updateTime),o=r.document.createTime?Ft(r.document.createTime):ae.min(),a=new Bt({mapValue:{fields:r.document.fields}}),l=rt.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new dh(d,h,l.key,l)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=qr(t,r.document),i=r.readTime?Ft(r.readTime):ae.min(),o=rt.newNoDocument(s,i),a=r.removedTargetIds||[];n=new dh([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=qr(t,r.document),i=r.removedTargetIds||[];n=new dh([],i,s,null)}else{if(!("filter"in e))return ne(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new bM(s,i),a=r.targetId;n=new Xb(a,o)}}return n}function au(t,e){let n;if(e instanceof ul)n={update:S1(t,e.key,e.value)};else if(e instanceof dl)n={delete:ou(t,e.key)};else if(e instanceof us)n={update:S1(t,e.key,e.data),updateMask:GM(e.fieldMask)};else{if(!(e instanceof fx))return ne(16599,{Vt:e.type});n={verify:ou(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof su)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Wa)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Ha)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof iu)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw ne(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:$M(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ne(27497)}(t,e.precondition)),n}function Ty(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?ot.updateTime(Ft(i.updateTime)):i.exists!==void 0?ot.exists(i.exists):ot.none()}(e.currentDocument):ot.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let l=null;if("setToServerValue"in a)ie(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),l=new su;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];l=new Wa(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];l=new Ha(h)}else"increment"in a?l=new iu(o,a.increment):ne(16584,{proto:a});const d=it.fromServerFormat(a.fieldPath);return new IM(d,l)}(t,s)):[];if(e.update){e.update.name;const s=qr(t,e.update.name),i=new Bt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(l){const d=l.fieldPaths||[];return new gn(d.map(h=>it.fromServerFormat(h)))}(e.updateMask);return new us(s,i,o,n,r)}return new ul(s,i,n,r)}if(e.delete){const s=qr(t,e.delete);return new dl(s,n)}if(e.verify){const s=qr(t,e.verify);return new fx(s,n)}return ne(1463,{proto:e})}function LM(t,e){return t&&t.length>0?(ie(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Ft(s.updateTime):Ft(i);return o.isEqual(ae.min())&&(o=Ft(i)),new TM(o,s.transformResults||[])}(n,e))):[]}function iP(t,e){return{documents:[nP(t,e.path)]}}function oP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=nP(t,s);const i=function(d){if(d.length!==0)return cP(Ue.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:Ho(m.field),direction:zM(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=wy(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function aP(t){let e=rP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){ie(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=lP(f);return m instanceof Ue&&ux(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(v){return new nf(qo(v.field),function(A){switch(A){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(v.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,xu(m)?null:m}(n.limit));let l=null;n.startAt&&(l=function(f){const m=!!f.before,w=f.values||[];return new Ba(w,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,w=f.values||[];return new Ba(w,m)}(n.endAt)),Vb(e,s,o,i,a,"F",l,d)}function FM(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ne(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function lP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=qo(n.unaryFilter.field);return Ce.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=qo(n.unaryFilter.field);return Ce.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=qo(n.unaryFilter.field);return Ce.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=qo(n.unaryFilter.field);return Ce.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ne(61313);default:return ne(60726)}}(t):t.fieldFilter!==void 0?function(n){return Ce.create(qo(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ne(58110);default:return ne(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Ue.create(n.compositeFilter.filters.map(r=>lP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ne(1026)}}(n.compositeFilter.op))}(t):ne(30097,{filter:t})}function zM(t){return kM[t]}function UM(t){return jM[t]}function BM(t){return DM[t]}function Ho(t){return{fieldPath:t.canonicalString()}}function qo(t){return it.fromServerFormat(t.fieldPath)}function cP(t){return t instanceof Ce?function(n){if(n.op==="=="){if(c1(n.value))return{unaryFilter:{field:Ho(n.field),op:"IS_NAN"}};if(l1(n.value))return{unaryFilter:{field:Ho(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(c1(n.value))return{unaryFilter:{field:Ho(n.field),op:"IS_NOT_NAN"}};if(l1(n.value))return{unaryFilter:{field:Ho(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Ho(n.field),op:UM(n.op),value:n.value}}}(t):t instanceof Ue?function(n){const r=n.getFilters().map(s=>cP(s));return r.length===1?r[0]:{compositeFilter:{op:BM(n.op),filters:r}}}(t):ne(54877,{filter:t})}function GM(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function uP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(e,n,r,s,i=ae.min(),o=ae.min(),a=gt.EMPTY_BYTE_STRING,l=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=l}withSequenceNumber(e){return new Br(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Br(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Br(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Br(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dP{constructor(e){this.yt=e}}function WM(t,e){let n;if(e.document)n=VM(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=X.fromSegments(e.noDocument.path),s=fo(e.noDocument.readTime);n=rt.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return ne(56709);{const r=X.fromSegments(e.unknownDocument.path),s=fo(e.unknownDocument.version);n=rt.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Ve(s[0],s[1]);return ae.fromTimestamp(i)}(e.readTime)),n}function A1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:of(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:ou(i,o.key),fields:o.data.value.mapValue.fields,updateTime:qa(i,o.version.toTimestamp()),createTime:qa(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:ho(e.version)};else{if(!e.isUnknownDocument())return ne(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:ho(e.version)}}return r}function of(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function ho(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function fo(t){const e=new Ve(t.seconds,t.nanoseconds);return ae.fromTimestamp(e)}function Oi(t,e){const n=(e.baseMutations||[]).map(i=>Ty(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>Ty(t.yt,i)),s=Ve.fromMillis(e.localWriteTimeMs);return new px(e.batchId,s,n,r)}function nc(t){const e=fo(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?fo(t.lastLimboFreeSnapshotVersion):ae.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return ie(o===1,1966,{count:o}),$n(Iu(rP(i.documents[0])))}(t.query):function(i){return $n(aP(i))}(t.query),new Br(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,gt.fromBase64String(t.resumeToken))}function hP(t,e){const n=ho(e.snapshotVersion),r=ho(e.lastLimboFreeSnapshotVersion);let s;s=rf(e.target)?iP(t.yt,e.target):oP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:uo(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function fP(t){const e=aP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?_y(e,e.limit,"L"):e}function Cm(t,e){return new gx(e.largestBatchId,Ty(t.yt,e.overlayMutation))}function b1(t,e){const n=e.path.lastSegment();return[t,Zt(e.path.popLast()),n]}function P1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:ho(r.readTime),documentKey:Zt(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HM{getBundleMetadata(e,n){return C1(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:fo(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return C1(e).put(function(s){return{bundleId:s.id,createTime:ho(Ft(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return R1(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:fP(i.bundledQuery),readTime:fo(i.readTime)}}(r)})}saveNamedQuery(e,n){return R1(e).put(function(s){return{name:s.name,readTime:ho(Ft(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function C1(t){return jt(t,rp)}function R1(t){return jt(t,sp)}/**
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
 */class hp{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new hp(e,r)}getOverlay(e,n){return Fl(e).get(b1(this.userId,n)).next(r=>r?Cm(this.serializer,r):null)}getOverlays(e,n){const r=Pr();return M.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new gx(n,o);s.push(this.St(e,a))}),M.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(Zt(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Fl(e).Z(fy,a))}),M.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Pr(),i=Zt(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Fl(e).J(fy,o).next(a=>{for(const l of a){const d=Cm(this.serializer,l);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Pr();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Fl(e).ee({index:pb,range:a},(l,d,h)=>{const f=Cm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Fl(e).put(function(s,i,o){const[a,l,d]=b1(i,o.mutation.key);return{userId:i,collectionPath:l,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:au(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Fl(t){return jt(t,ip)}/**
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
 */class qM{bt(e){return jt(e,sx)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?gt.fromUint8Array(r):gt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Li{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(tt(e.integerValue));else if("doubleValue"in e){const r=tt(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),Jc(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=rs(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(ss(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Ab(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):ap(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):ne(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=za,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(tt(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),X.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Li.Kt=new Li;/**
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
 */const Vo=255;function KM(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function k1(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=KM(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class QM{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=k1(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=k1(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Vo),this.sn(255)}_n(){this.an(Vo),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Vo?(this.sn(Vo),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Vo?(this.an(Vo),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class YM{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class JM{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class zl{constructor(){this.cn=new QM,this.ln=new YM(this.cn),this.hn=new JM(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Fi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Fi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:hh(this.En),directionalValue:hh(this.dn),orderedDocumentKey:hh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function Es(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=j1(t.En,e.En),n!==0?n:(n=j1(t.dn,e.dn),n!==0?n:X.comparator(t.In,e.In)))}function j1(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function hh(t){return FA()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function D1(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class N1{constructor(e){this.mn=new Oe((n,r)=>it.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(ie(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=uy(e);if(n!==void 0&&!this.wn(n))return!1;const r=$i(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const l=r[i];if(!this.Sn(a,l)||!this.bn(this.fn[o++],l))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Oe(it.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new sh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new sh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new sh(r.field,r.dir==="asc"?0:1)));return new Jh(Jh.UNKNOWN_ID,this.collectionId,n,Yc.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function pP(t){var n,r;if(ie(t instanceof Ce||t instanceof Ue,20012),t instanceof Ce){if(t instanceof $b){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>Ce.create(t.field,"==",i)))||[];return Ue.create(s,"or")}return t}const e=t.filters.map(s=>pP(s));return Ue.create(e,t.op)}function XM(t){if(t.getFilters().length===0)return[];const e=by(pP(t));return ie(mP(e),7391),Sy(e)||Ay(e)?[e]:e.getFilters()}function Sy(t){return t instanceof Ce}function Ay(t){return t instanceof Ue&&ux(t)}function mP(t){return Sy(t)||Ay(t)||function(n){if(n instanceof Ue&&yy(n)){for(const r of n.getFilters())if(!Sy(r)&&!Ay(r))return!1;return!0}return!1}(t)}function by(t){if(ie(t instanceof Ce||t instanceof Ue,34018),t instanceof Ce)return t;if(t.filters.length===1)return by(t.filters[0]);const e=t.filters.map(r=>by(r));let n=Ue.create(e,t.op);return n=af(n),mP(n)?n:(ie(n instanceof Ue,64498),ie(Ga(n),40251),ie(n.filters.length>1,57927),n.filters.reduce((r,s)=>xx(r,s)))}function xx(t,e){let n;return ie(t instanceof Ce||t instanceof Ue,38388),ie(e instanceof Ce||e instanceof Ue,25473),n=t instanceof Ce?e instanceof Ce?function(s,i){return Ue.create([s,i],"and")}(t,e):$1(t,e):e instanceof Ce?$1(e,t):function(s,i){if(ie(s.filters.length>0&&i.filters.length>0,48005),Ga(s)&&Ga(i))return jb(s,i.getFilters());const o=yy(s)?s:i,a=yy(s)?i:s,l=o.filters.map(d=>xx(d,a));return Ue.create(l,"or")}(t,e),af(n)}function $1(t,e){if(Ga(e))return jb(e,t.getFilters());{const n=e.filters.map(r=>xx(t,r));return Ue.create(n,"or")}}function af(t){if(ie(t instanceof Ce||t instanceof Ue,11850),t instanceof Ce)return t;const e=t.getFilters();if(e.length===1)return af(e[0]);if(Rb(t))return t;const n=e.map(s=>af(s)),r=[];return n.forEach(s=>{s instanceof Ce?r.push(s):s instanceof Ue&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Ue.create(r,t.op)}/**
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
 */class ZM{constructor(){this.Cn=new _x}addToCollectionParentIndex(e,n){return this.Cn.add(n),M.resolve()}getCollectionParents(e,n){return M.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return M.resolve()}deleteFieldIndex(e,n){return M.resolve()}deleteAllFieldIndexes(e){return M.resolve()}createTargetIndexes(e,n){return M.resolve()}getDocumentsMatchingTarget(e,n){return M.resolve(null)}getIndexType(e,n){return M.resolve(0)}getFieldIndexes(e,n){return M.resolve([])}getNextCollectionGroupToUpdate(e){return M.resolve(null)}getMinOffset(e,n){return M.resolve(Mn.min())}getMinOffsetFromCollectionGroup(e,n){return M.resolve(Mn.min())}updateCollectionGroup(e,n,r){return M.resolve()}updateIndexEntries(e,n){return M.resolve()}}class _x{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Oe(je.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Oe(je.comparator)).toArray()}}/**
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
 */const V1="IndexedDbIndexManager",vd=new Uint8Array(0);class e4{constructor(e,n){this.databaseId=n,this.vn=new _x,this.Fn=new cs(r=>uo(r),(r,s)=>wu(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:Zt(s)};return M1(e).put(i)}return M.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[eb(n),""],!1,!0);return M1(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(br(o.parent))}return r})}addFieldIndex(e,n){const r=Ul(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(l=>[l.fieldPath.canonicalString(),l.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=Oo(e);return i.next(a=>{o.put(P1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Ul(e),s=Oo(e),i=Mo(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Ul(e),r=Mo(e),s=Oo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return M.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new N1(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Mo(e);let s=!0;const i=new Map;return M.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Se();const a=[];return M.forEach(i,(l,d)=>{H(V1,`Using index ${function(x){return`id=${x.indexId}|cg=${x.collectionGroup}|f=${x.fields.map(j=>`${j.fieldPath}:${j.kind}`).join(",")}`}(l)} to execute ${uo(n)}`);const h=function(x,j){const $=uy(j);if($===void 0)return null;for(const N of sf(x,$.fieldPath))switch(N.op){case"array-contains-any":return N.value.arrayValue.values||[];case"array-contains":return[N.value]}return null}(d,l),f=function(x,j){const $=new Map;for(const N of $i(j))for(const E of sf(x,N.fieldPath))switch(E.op){case"==":case"in":$.set(N.fieldPath.canonicalString(),E.value);break;case"not-in":case"!=":return $.set(N.fieldPath.canonicalString(),E.value),Array.from($.values())}return null}(d,l),m=function(x,j){const $=[];let N=!0;for(const E of $i(j)){const y=E.kind===0?p1(x,E.fieldPath,x.startAt):m1(x,E.fieldPath,x.startAt);$.push(y.value),N&&(N=y.inclusive)}return new Ba($,N)}(d,l),w=function(x,j){const $=[];let N=!0;for(const E of $i(j)){const y=E.kind===0?m1(x,E.fieldPath,x.endAt):p1(x,E.fieldPath,x.endAt);$.push(y.value),N&&(N=y.inclusive)}return new Ba($,N)}(d,l),v=this.On(l,d,m),S=this.On(l,d,w),A=this.Nn(l,d,f),I=this.Bn(l.indexId,h,v,m.inclusive,S,w.inclusive,A);return M.forEach(I,_=>r.Y(_,n.limit).next(x=>{x.forEach(j=>{const $=X.fromSegments(j.documentKey);o.has($)||(o=o.add($),a.push($))})}))}).next(()=>a)}return M.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=XM(Ue.create(e.filters,"and")).map(r=>xy(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const l=(n!=null?n.length:1)*Math.max(r.length,i.length),d=l/(n!=null?n.length:1),h=[];for(let f=0;f<l;++f){const m=n?this.Ln(n[f/d]):vd,w=this.kn(e,m,r[f%d],s),v=this.qn(e,m,i[f%d],o),S=a.map(A=>this.kn(e,m,A,!0));h.push(...this.createRange(w,v,S))}return h}kn(e,n,r,s){const i=new Fi(e,X.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Fi(e,X.empty(),n,r);return s?i.An():i}xn(e,n){const r=new N1(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return M.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(l){let d=new Oe(it.comparator),h=!1;for(const f of l.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of l.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new zl;for(const s of $i(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Li.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new zl;return Li.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new zl;return Li.Kt.Dt(cx(this.databaseId,n),r.Pn(function(i){const o=$i(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new zl);let i=0;for(const o of $i(e)){const a=r[i++];for(const l of s)if(this.Un(n,o.fieldPath)&&ru(a))s=this.Kn(s,o,a);else{const d=l.Pn(o.kind);Li.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const l=new zl;l.seed(a.un()),Li.Kt.Dt(o,l.Pn(n.kind)),i.push(l)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof Ce&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Ul(e),s=Oo(e);return(n?r.J(hy,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return M.forEach(i,a=>s.get([a.indexId,this.uid]).next(l=>{o.push(function(h,f){const m=f?new Yc(f.sequenceNumber,new Mn(fo(f.readTime),new X(br(f.documentKey)),f.largestBatchId)):Yc.empty(),w=h.fields.map(([v,S])=>new sh(it.fromServerFormat(v),S));return new Jh(h.indexId,h.collectionGroup,w,m)}(a,l))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:ye(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Ul(e),i=Oo(e);return this.Gn(e).next(o=>s.J(hy,IDBKeyRange.bound(n,n)).next(a=>M.forEach(a,l=>i.put(P1(l.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return M.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?M.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),M.forEach(a,l=>this.zn(e,s,l).next(d=>{const h=this.jn(i,l);return d.isEqual(h)?M.resolve():this.Jn(e,i,l,d,h)}))))})}Hn(e,n,r,s){return Mo(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Mo(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Mo(e);let i=new Oe(Es);return s.ee({index:fb,range:IDBKeyRange.only([r.indexId,this.uid,hh(this.$n(r,n))])},(o,a)=>{i=i.add(new Fi(r.indexId,n,D1(a.arrayValue),D1(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Oe(Es);const s=this.Qn(n,e);if(s==null)return r;const i=uy(n);if(i!=null){const o=e.data.field(i.fieldPath);if(ru(o))for(const a of o.arrayValue.values||[])r=r.add(new Fi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Fi(n.indexId,e.key,vd,s));return r}Jn(e,n,r,s,i){H(V1,"Updating index entries for document '%s'",n.key);const o=[];return function(l,d,h,f,m){const w=l.getIterator(),v=d.getIterator();let S=$o(w),A=$o(v);for(;S||A;){let I=!1,_=!1;if(S&&A){const x=h(S,A);x<0?_=!0:x>0&&(I=!0)}else S!=null?_=!0:I=!0;I?(f(A),A=$o(v)):_?(m(S),S=$o(w)):(S=$o(w),A=$o(v))}}(s,i,Es,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),M.waitFor(o)}Gn(e){let n=1;return Oo(e).ee({index:hb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>Es(o,a)).filter((o,a,l)=>!a||Es(o,l[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=Es(o,e),l=Es(o,n);if(a===0)s[0]=e.An();else if(a>0&&l<0)s.push(o),s.push(o.An());else if(l>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,vd,X.empty()),l=s[o+1].Vn(this.uid,vd,X.empty());i.push(IDBKeyRange.bound(a,l))}return i}Zn(e,n){return Es(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(O1)}getMinOffset(e,n){return M.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||ne(44426))).next(O1)}}function M1(t){return jt(t,eu)}function Mo(t){return jt(t,xc)}function Ul(t){return jt(t,rx)}function Oo(t){return jt(t,vc)}function O1(t){ie(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;ex(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Mn(e.readTime,e.documentKey,n)}/**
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
 */const L1={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},gP=41943040;class Jt{static withCacheSize(e){return new Jt(e,Jt.DEFAULT_COLLECTION_PERCENTILE,Jt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yP(t,e,n){const r=t.store(sr),s=t.store(Ma),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const l=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(l.next(()=>{ie(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=cb(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return M.waitFor(i).next(()=>d)}function lf(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw ne(14731);e=t.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Jt.DEFAULT_COLLECTION_PERCENTILE=10,Jt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Jt.DEFAULT=new Jt(gP,Jt.DEFAULT_COLLECTION_PERCENTILE,Jt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Jt.DISABLED=new Jt(-1,0,0);class fp{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){ie(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new fp(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ts(e).ee({index:Wi,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=Ko(e),o=Ts(e);return o.add({}).next(a=>{ie(typeof a=="number",49019);const l=new px(a,n,r,s),d=function(w,v,S){const A=S.baseMutations.map(_=>au(w.yt,_)),I=S.mutations.map(_=>au(w.yt,_));return{userId:v,batchId:S.batchId,localWriteTimeMs:S.localWriteTime.toMillis(),baseMutations:A,mutations:I}}(this.serializer,this.userId,l),h=[];let f=new Oe((m,w)=>ye(m.canonicalString(),w.canonicalString()));for(const m of s){const w=cb(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(w,RV))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=l.keys()}),M.waitFor(h).next(()=>l)})}lookupMutationBatch(e,n){return Ts(e).get(n).next(r=>r?(ie(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Oi(this.serializer,r)):null)}er(e,n){return this.Xn[n]?M.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Ts(e).ee({index:Wi,range:s},(o,a,l)=>{a.userId===this.userId&&(ie(a.batchId>=r,47524,{tr:r}),i=Oi(this.serializer,a)),l.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=Ji;return Ts(e).ee({index:Wi,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,Ji],[this.userId,Number.POSITIVE_INFINITY]);return Ts(e).J(Wi,n).next(r=>r.map(s=>Oi(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=ih(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return Ko(e).ee({range:s},(o,a,l)=>{const[d,h,f]=o,m=br(h);if(d===this.userId&&n.path.isEqual(m))return Ts(e).get(f).next(w=>{if(!w)throw ne(61480,{nr:o,batchId:f});ie(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:f}),i.push(Oi(this.serializer,w))});l.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Oe(ye);const s=[];return n.forEach(i=>{const o=ih(this.userId,i.path),a=IDBKeyRange.lowerBound(o),l=Ko(e).ee({range:a},(d,h,f)=>{const[m,w,v]=d,S=br(w);m===this.userId&&i.path.isEqual(S)?r=r.add(v):f.done()});s.push(l)}),M.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=ih(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Oe(ye);return Ko(e).ee({range:o},(l,d,h)=>{const[f,m,w]=l,v=br(m);f===this.userId&&r.isPrefixOf(v)?v.length===s&&(a=a.add(w)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Ts(e).get(i).next(o=>{if(o===null)throw ne(35274,{batchId:i});ie(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Oi(this.serializer,o))}))}),M.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return yP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),M.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return M.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return Ko(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const l=br(i[1]);s.push(l)}else a.done()}).next(()=>{ie(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return vP(e,this.userId,n)}_r(e){return xP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:Ji,lastStreamToken:""})}}function vP(t,e,n){const r=ih(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return Ko(t).ee({range:i,X:!0},(a,l,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Ts(t){return jt(t,sr)}function Ko(t){return jt(t,Ma)}function xP(t){return jt(t,Xc)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class po{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new po(0)}static cr(){return new po(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new po(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>ae.fromTimestamp(new Ve(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>Lo(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(ie(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return Lo(e).ee((o,a)=>{const l=nc(a);l.sequenceNumber<=n&&r.get(l.targetId)===null&&(s++,i.push(this.removeTargetData(e,l)))}).next(()=>M.waitFor(i)).next(()=>s)}forEachTarget(e,n){return Lo(e).ee((r,s)=>{const i=nc(s);n(i)})}lr(e){return F1(e).get(ef).next(n=>(ie(n!==null,2888),n))}hr(e,n){return F1(e).put(ef,n)}Pr(e,n){return Lo(e).put(hP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=uo(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Lo(e).ee({range:s,index:db},(o,a,l)=>{const d=nc(a);wu(n,d.target)&&(i=d,l.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Ns(e);return n.forEach(o=>{const a=Zt(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),M.waitFor(s)}removeMatchingKeys(e,n,r){const s=Ns(e);return M.forEach(n,i=>{const o=Zt(i.path);return M.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Ns(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Ns(e);let i=Se();return s.ee({range:r,X:!0},(o,a,l)=>{const d=br(o[1]),h=new X(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=Zt(n.path),s=IDBKeyRange.bound([r],[eb(r)],!1,!0);let i=0;return Ns(e).ee({index:nx,X:!0,range:s},([o,a],l,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return Lo(e).get(n).next(r=>r?nc(r):null)}}function Lo(t){return jt(t,Oa)}function F1(t){return jt(t,Xi)}function Ns(t){return jt(t,La)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const z1="LruGarbageCollector",_P=1048576;function U1([t,e],[n,r]){const s=ye(t,n);return s===0?ye(e,r):s}class n4{constructor(e){this.Ir=e,this.buffer=new Oe(U1),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();U1(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class wP{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){H(z1,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){_i(n)?H(z1,"Ignoring IndexedDB error during garbage collection: ",n):await xi(n)}await this.Vr(3e5)})}}class r4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return M.resolve(mn.ce);const r=new n4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(H("LruGarbageCollector","Garbage collection skipped; disabled"),M.resolve(L1)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(H("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),L1):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,l,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(H("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,l=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Go()<=Pe.DEBUG&&H("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(l-a)+`ms
	Removed ${f} documents in `+(d-l)+`ms
Total Duration: ${d-h}ms`),M.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function IP(t,e){return new r4(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s4{constructor(e,n){this.db=e,this.garbageCollector=IP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return xd(e,r)}removeReference(e,n,r){return xd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return xd(e,n)}br(e,n){return function(s,i){let o=!1;return xP(s).te(a=>vP(s,a,i).next(l=>(l&&(o=!0),M.resolve(!l)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const l=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,ae.min()),Ns(e).delete(function(f){return[0,Zt(f.path)]}(o))))});s.push(l)}}).next(()=>M.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return xd(e,n)}Sr(e,n){const r=Ns(e);let s,i=mn.ce;return r.ee({index:nx},([o,a],{path:l,sequenceNumber:d})=>{o===0?(i!==mn.ce&&n(new X(br(s)),i),i=d,s=l):i=mn.ce}).next(()=>{i!==mn.ce&&n(new X(br(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function xd(t,e){return Ns(t).put(function(r,s){return{targetId:0,path:Zt(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EP{constructor(){this.changes=new cs(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,rt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?M.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class i4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return Ri(e).put(r)}removeEntry(e,n,r){return Ri(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],of(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=rt.newInvalidDocument(n);return Ri(e).ee({index:oh,range:IDBKeyRange.only(Bl(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:rt.newInvalidDocument(n)};return Ri(e).ee({index:oh,range:IDBKeyRange.only(Bl(n))},(s,i)=>{r={document:this.Cr(n,i),size:lf(i)}}).next(()=>r)}getEntries(e,n){let r=Dn();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=Dn(),s=new Ke(X.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,lf(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return M.resolve();let s=new Oe(W1);n.forEach(l=>s=s.add(l));const i=IDBKeyRange.bound(Bl(s.first()),Bl(s.last())),o=s.getIterator();let a=o.getNext();return Ri(e).ee({index:oh,range:i},(l,d,h)=>{const f=X.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&W1(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(Bl(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),of(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],l=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Ri(e).J(IDBKeyRange.bound(a,l,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=Dn();for(const f of d){const m=this.Cr(X.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(Eu(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=Dn();const o=G1(n,r),a=G1(n,Mn.max());return Ri(e).ee({index:ub,range:IDBKeyRange.bound(o,a,!0)},(l,d,h)=>{const f=this.Cr(X.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new o4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return B1(e).get(dy).next(n=>(ie(!!n,20021),n))}Dr(e,n){return B1(e).put(dy,n)}Cr(e,n){if(n){const r=WM(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(ae.min())))return r}return rt.newInvalidDocument(e)}}function TP(t){return new i4(t)}class o4 extends EP{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new cs(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Oe((i,o)=>ye(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const l=A1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=lf(l);r+=d-a.size,n.push(this.Nr.addEntry(e,i,l))}else if(r-=a.size,this.trackRemovals){const l=A1(this.Nr.serializer,o.convertToNoDocument(ae.min()));n.push(this.Nr.addEntry(e,i,l))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),M.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function B1(t){return jt(t,Zc)}function Ri(t){return jt(t,Zh)}function Bl(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function G1(t,e){const n=e.documentKey.path.toArray();return[t,of(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function W1(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=ye(n[i],r[i]),s)return s;return s=ye(n.length,r.length),s||(s=ye(n[n.length-2],r[r.length-2]),s||ye(n[n.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class a4{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class SP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Ec(r.mutation,s,gn.empty(),Ve.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Se()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Se()){const s=Pr();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=ec();return i.forEach((a,l)=>{o=o.insert(a,l.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Pr();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Se()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=Dn();const o=Ic(),a=function(){return Ic()}();return n.forEach((l,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof us)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Ec(h.mutation,d,h.mutation.getFieldMask(),Ve.now())):o.set(d.key,gn.empty())}),this.recalculateAndSaveOverlays(e,i).next(l=>(l.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new a4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Ic();let s=new Ke((o,a)=>o-a),i=Se();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(l=>{const d=n.get(l);if(d===null)return;let h=r.get(l)||gn.empty();h=a.applyToLocalView(d,h),r.set(l,h);const f=(s.get(a.batchId)||Se()).add(l);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const l=a.getNext(),d=l.key,h=l.value,f=Ub();h.forEach(m=>{if(!i.has(m)){const w=Kb(n.get(m),r.get(m));w!==null&&f.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return M.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return X.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):hM(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):M.resolve(Pr());let a=Va,l=i;return o.next(d=>M.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?M.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{l=l.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,l,d,Se())).next(h=>({batchId:a,changes:zb(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new X(n)).next(r=>{let s=ec();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=ec();return this.indexManager.getCollectionParents(e,i).next(a=>M.forEach(a,l=>{const d=function(f,m){return new lp(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,l.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((l,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,rt.newInvalidDocument(h)))});let a=ec();return o.forEach((l,d)=>{const h=i.get(l);h!==void 0&&Ec(h.mutation,d,gn.empty(),Ve.now()),Eu(n,d)&&(a=a.insert(l,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class l4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return M.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Ft(s.createTime)}}(n)),M.resolve()}getNamedQuery(e,n){return M.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:fP(s.bundledQuery),readTime:Ft(s.readTime)}}(n)),M.resolve()}}/**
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
 */class c4{constructor(){this.overlays=new Ke(X.comparator),this.qr=new Map}getOverlay(e,n){return M.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Pr();return M.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),M.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),M.resolve()}getOverlaysForCollection(e,n,r){const s=Pr(),i=n.length+1,o=new X(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const l=a.getNext().value,d=l.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&l.largestBatchId>r&&s.set(l.getKey(),l)}return M.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Ke((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Pr(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Pr(),l=i.getIterator();for(;l.hasNext()&&(l.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return M.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new gx(n,r));let i=this.qr.get(n);i===void 0&&(i=Se(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class u4{constructor(){this.sessionToken=gt.EMPTY_BYTE_STRING}getSessionToken(e){return M.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,M.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wx{constructor(){this.Qr=new Oe($t.$r),this.Ur=new Oe($t.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new $t(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new $t(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new X(new je([])),r=new $t(n,e),s=new $t(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new X(new je([])),r=new $t(n,e),s=new $t(n,e+1);let i=Se();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new $t(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class $t{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return X.comparator(e.key,n.key)||ye(e.Yr,n.Yr)}static Kr(e,n){return ye(e.Yr,n.Yr)||X.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Oe($t.$r)}checkEmpty(e){return M.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new px(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new $t(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return M.resolve(o)}lookupMutationBatch(e,n){return M.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return M.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return M.resolve(this.mutationQueue.length===0?Ji:this.tr-1)}getAllMutationBatches(e){return M.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new $t(n,0),s=new $t(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),M.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Oe(ye);return n.forEach(s=>{const i=new $t(s,0),o=new $t(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),M.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;X.isDocumentKey(i)||(i=i.child(""));const o=new $t(new X(i),0);let a=new Oe(ye);return this.Zr.forEachWhile(l=>{const d=l.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(l.Yr)),!0)},o),M.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){ie(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return M.forEach(n.mutations,s=>{const i=new $t(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new $t(n,0),s=this.Zr.firstAfterOrEqual(r);return M.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,M.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h4{constructor(e){this.ri=e,this.docs=function(){return new Ke(X.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return M.resolve(r?r.document.mutableCopy():rt.newInvalidDocument(n))}getEntries(e,n){let r=Dn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():rt.newInvalidDocument(s))}),M.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Dn();const o=n.path,a=new X(o.child("__id-9223372036854775808__")),l=this.docs.getIteratorFrom(a);for(;l.hasNext();){const{key:d,value:{document:h}}=l.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||ex(sb(h),r)<=0||(s.has(h.key)||Eu(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return M.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ne(9500)}ii(e,n){return M.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new f4(this)}getSize(e){return M.resolve(this.size)}}class f4 extends EP{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),M.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class p4{constructor(e){this.persistence=e,this.si=new cs(n=>uo(n),wu),this.lastRemoteSnapshotVersion=ae.min(),this.highestTargetId=0,this.oi=0,this._i=new wx,this.targetCount=0,this.ai=po.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),M.resolve()}getLastRemoteSnapshotVersion(e){return M.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return M.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),M.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),M.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new po(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,M.resolve()}updateTargetData(e,n){return this.Pr(n),M.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,M.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),M.waitFor(i).next(()=>s)}getTargetCount(e){return M.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return M.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),M.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),M.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),M.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return M.resolve(r)}containsKey(e,n){return M.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ix{constructor(e,n){this.ui={},this.overlays={},this.ci=new mn(0),this.li=!1,this.li=!0,this.hi=new u4,this.referenceDelegate=e(this),this.Pi=new p4(this),this.indexManager=new ZM,this.remoteDocumentCache=function(s){return new h4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new dP(n),this.Ii=new l4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new c4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new d4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){H("MemoryPersistence","Starting transaction:",e);const s=new m4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return M.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class m4 extends ob{constructor(e){super(),this.currentSequenceNumber=e}}class pp{constructor(e){this.persistence=e,this.Ri=new wx,this.Vi=null}static mi(e){return new pp(e)}get fi(){if(this.Vi)return this.Vi;throw ne(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),M.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),M.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),M.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return M.forEach(this.fi,r=>{const s=X.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,ae.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return M.or([()=>M.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class cf{constructor(e,n){this.persistence=e,this.pi=new cs(r=>Zt(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=IP(this,n)}static mi(e,n){return new cf(e,n)}Ei(){}di(e){return M.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return M.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?M.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,ae.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),M.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),M.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),M.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=lh(e.data.value)),n}br(e,n,r){return M.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return M.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class g4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new np("createOrUpgrade",n);r<1&&s>=1&&(function(l){l.createObjectStore(_u)}(e),function(l){l.createObjectStore(Xc,{keyPath:CV}),l.createObjectStore(sr,{keyPath:n1,autoIncrement:!0}).createIndex(Wi,r1,{unique:!0}),l.createObjectStore(Ma)}(e),H1(e),function(l){l.createObjectStore(Vi)}(e));let o=M.resolve();return r<3&&s>=3&&(r!==0&&(function(l){l.deleteObjectStore(La),l.deleteObjectStore(Oa),l.deleteObjectStore(Xi)}(e),H1(e)),o=o.next(()=>function(l){const d=l.store(Xi),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ae.min().toTimestamp(),targetCount:0};return d.put(ef,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(l,d){return d.store(sr).J().next(f=>{l.deleteObjectStore(sr),l.createObjectStore(sr,{keyPath:n1,autoIncrement:!0}).createIndex(Wi,r1,{unique:!0});const m=d.store(sr),w=f.map(v=>m.put(v));return M.waitFor(w)})}(e,i))),o=o.next(()=>{(function(l){l.createObjectStore(Fa,{keyPath:OV})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(l){l.createObjectStore(Zc)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(l){l.objectStoreNames.contains("remoteDocumentChanges")&&l.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(l){l.createObjectStore(rp,{keyPath:LV})})(e),function(l){l.createObjectStore(sp,{keyPath:FV})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(l){const d=l.createObjectStore(ip,{keyPath:qV});d.createIndex(fy,KV,{unique:!1}),d.createIndex(pb,QV,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(l){const d=l.createObjectStore(Zh,{keyPath:kV});d.createIndex(oh,jV),d.createIndex(ub,DV)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Vi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(l){l.createObjectStore(rx,{keyPath:zV,autoIncrement:!0}).createIndex(hy,UV,{unique:!1}),l.createObjectStore(vc,{keyPath:BV}).createIndex(hb,GV,{unique:!1}),l.createObjectStore(xc,{keyPath:WV}).createIndex(fb,HV,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(vc).clear()}).next(()=>{n.objectStore(xc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(l){l.createObjectStore(sx,{keyPath:YV})})(e)})),r<18&&s>=18&&FA()&&(o=o.next(()=>{n.objectStore(vc).clear()}).next(()=>{n.objectStore(xc).clear()})),o}wi(e){let n=0;return e.store(Vi).ee((r,s)=>{n+=lf(s)}).next(()=>{const r={byteSize:n};return e.store(Zc).put(dy,r)})}yi(e){const n=e.store(Xc),r=e.store(sr);return n.J().next(s=>M.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,Ji],[i.userId,i.lastAcknowledgedBatchId]);return r.J(Wi,o).next(a=>M.forEach(a,l=>{ie(l.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:l.batchId});const d=Oi(this.serializer,l);return yP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(La),r=e.store(Vi);return e.store(Xi).get(ef).next(s=>{const i=[];return r.ee((o,a)=>{const l=new je(o),d=function(f){return[0,Zt(f)]}(l);i.push(n.get(d).next(h=>h?M.resolve():(f=>n.put({targetId:0,path:Zt(f),sequenceNumber:s.highestListenSequenceNumber}))(l)))}).next(()=>M.waitFor(i))})}bi(e,n){e.createObjectStore(eu,{keyPath:MV});const r=n.store(eu),s=new _x,i=o=>{if(s.add(o)){const a=o.lastSegment(),l=o.popLast();return r.put({collectionId:a,parent:Zt(l)})}};return n.store(Vi).ee({X:!0},(o,a)=>{const l=new je(o);return i(l.popLast())}).next(()=>n.store(Ma).ee({X:!0},([o,a,l],d)=>{const h=br(a);return i(h.popLast())}))}Di(e){const n=e.store(Oa);return n.ee((r,s)=>{const i=nc(s),o=hP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Vi),s=[];return r.ee((i,o)=>{const a=n.store(Zh),l=function(f){return f.document?new X(je.fromString(f.document.name).popFirst(5)):f.noDocument?X.fromSegments(f.noDocument.path):f.unknownDocument?X.fromSegments(f.unknownDocument.path):ne(36783)}(o).path.toArray(),d={prefixPath:l.slice(0,l.length-2),collectionGroup:l[l.length-2],documentId:l[l.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>M.waitFor(s))}Fi(e,n){const r=n.store(sr),s=TP(this.serializer),i=new Ix(pp.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(l=>{let d=a.get(l.userId)??Se();Oi(this.serializer,l).keys().forEach(h=>d=d.add(h)),a.set(l.userId,d)}),M.forEach(a,(l,d)=>{const h=new Yt(d),f=hp.wt(this.serializer,h),m=i.getIndexManager(h),w=fp.wt(h,this.serializer,m,i.referenceDelegate);return new SP(s,w,f,m).recalculateAndSaveOverlaysForDocumentKeys(new py(n,mn.ce),l).next()})})}}function H1(t){t.createObjectStore(La,{keyPath:$V}).createIndex(nx,VV,{unique:!0}),t.createObjectStore(Oa,{keyPath:"targetId"}).createIndex(db,NV,{unique:!0}),t.createObjectStore(Xi)}const Ss="IndexedDbPersistence",Rm=18e5,km=5e3,jm="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",y4="main";class Ex{constructor(e,n,r,s,i,o,a,l,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Ex.v())throw new Q(z.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new s4(this,s),this.$i=n+y4,this.serializer=new dP(l),this.Ui=new ii(this.$i,this.Ni,new g4(this.serializer)),this.hi=new qM,this.Pi=new t4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=TP(this.serializer),this.Ii=new HM,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&pt(Ss,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Q(z.FAILED_PRECONDITION,jm);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new mn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>_d(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(_i(e))return H(Ss,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return H(Ss,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return Gl(e).get(No).next(n=>M.resolve(this.es(n)))}ts(e){return _d(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,Rm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=jt(n,Fa);return r.J().next(s=>{const i=this.ss(s,Rm),o=s.filter(a=>i.indexOf(a)===-1);return M.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?M.resolve(!0):Gl(e).get(No).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,km)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Q(z.FAILED_PRECONDITION,jm);return!1}}return!(!this.networkEnabled||!this.inForeground)||_d(e).J().next(r=>this.ss(r,km).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&H(Ss,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[_u,Fa],e=>{const n=new py(e,mn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>_d(e).J().next(n=>this.ss(n,Rm).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return fp.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new e4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return hp.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){H(Ss,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(l){return l===18?ZV:l===17?vb:l===16?XV:l===15?ix:l===14?yb:l===13?gb:l===12?JV:l===11?mb:void ne(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new py(a,this.ci?this.ci.next():mn.ce),n==="readwrite-primary"?this.Hi(o).next(l=>!!l||this.Yi(o)).next(l=>{if(!l)throw pt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Q(z.FAILED_PRECONDITION,ib);return r(o)}).next(l=>this.Xi(o).next(()=>l)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return Gl(e).get(No).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,km)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Q(z.FAILED_PRECONDITION,jm)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return Gl(e).put(No,n)}static v(){return ii.v()}Zi(e){const n=Gl(e);return n.get(No).next(r=>this.es(r)?(H(Ss,"Releasing primary lease."),n.delete(No)):M.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(pt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;LA()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return H(Ss,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return pt(Ss,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){pt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function Gl(t){return jt(t,_u)}function _d(t){return jt(t,Fa)}function AP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tx{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Se(),s=Se();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Tx(e,n.fromCache,r,s)}}/**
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
 */class v4{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class bP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return LA()?8:ab(kt())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new v4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Go()<=Pe.DEBUG&&H("QueryEngine","SDK will not create cache indexes for query:",Wo(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),M.resolve()):(Go()<=Pe.DEBUG&&H("QueryEngine","Query:",Wo(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Go()<=Pe.DEBUG&&H("QueryEngine","The SDK decides to create cache indexes for query:",Wo(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,$n(n))):M.resolve())}ys(e,n){if(g1(n))return M.resolve(null);let r=$n(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=_y(n,null,"F"),r=$n(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Se(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(l=>{const d=this.Ds(n,a);return this.Cs(n,d,o,l.readTime)?this.ys(e,_y(n,null,"F")):this.vs(e,d,n,l)}))})))}ws(e,n,r,s){return g1(n)||s.isEqual(ae.min())?M.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?M.resolve(null):(Go()<=Pe.DEBUG&&H("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),Wo(n)),this.vs(e,o,n,rb(s,Va)).next(a=>a))})}Ds(e,n){let r=new Oe(Lb(e));return n.forEach((s,i)=>{Eu(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Go()<=Pe.DEBUG&&H("QueryEngine","Using full collection scan to execute query:",Wo(n)),this.ps.getDocumentsMatchingQuery(e,n,Mn.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sx="LocalStore",x4=3e8;class _4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Ke(ye),this.xs=new cs(i=>uo(i),wu),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new SP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function PP(t,e,n,r){return new _4(t,e,n,r)}async function CP(t,e){const n=se(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let l=Se();for(const d of s){o.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)l=l.add(h.key)}return n.localDocuments.getDocuments(r,l).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function w4(t,e){const n=se(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,l,d,h){const f=d.batch,m=f.keys();let w=M.resolve();return m.forEach(v=>{w=w.next(()=>h.getEntry(l,v)).next(S=>{const A=d.docVersions.get(v);ie(A!==null,48541),S.version.compareTo(A)<0&&(f.applyToRemoteDocument(S,d),S.isValidDocument()&&(S.setReadTime(d.commitVersion),h.addEntry(S)))})}),w.next(()=>a.mutationQueue.removeMutationBatch(l,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let l=Se();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(l=l.add(a.batch.mutations[d].key));return l}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function RP(t){const e=se(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function I4(t,e){const n=se(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(gt.EMPTY_BYTE_STRING,ae.min()).withLastLimboFreeSnapshotVersion(ae.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,r)),s=s.insert(f,w),function(S,A,I){return S.resumeToken.approximateByteSize()===0||A.snapshotVersion.toMicroseconds()-S.snapshotVersion.toMicroseconds()>=x4?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,w,h)&&a.push(n.Pi.updateTargetData(i,w))});let l=Dn(),d=Se();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(E4(i,o,e.documentUpdates).next(h=>{l=h.ks,d=h.qs})),!r.isEqual(ae.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return M.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,l,d)).next(()=>l)}).then(i=>(n.Ms=s,i))}function E4(t,e,n){let r=Se(),s=Se();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Dn();return n.forEach((a,l)=>{const d=i.get(a);l.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),l.isNoDocument()&&l.version.isEqual(ae.min())?(e.removeEntry(a,l.readTime),o=o.insert(a,l)):!d.isValidDocument()||l.version.compareTo(d.version)>0||l.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(l),o=o.insert(a,l)):H(Sx,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",l.version)}),{ks:o,qs:s}})}function T4(t,e){const n=se(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=Ji),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function uf(t,e){const n=se(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,M.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Br(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function Ka(t,e,n){const r=se(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!_i(o))throw o;H(Sx,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function Py(t,e,n){const r=se(t);let s=ae.min(),i=Se();return r.persistence.runTransaction("Execute query","readwrite",o=>function(l,d,h){const f=se(l),m=f.xs.get(h);return m!==void 0?M.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,$n(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(l=>{i=l})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:ae.min(),n?i:Se())).next(a=>(DP(r,Ob(e),a),{documents:a,Qs:i})))}function kP(t,e){const n=se(t),r=se(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function jP(t,e){const n=se(t),r=n.Os.get(e)||ae.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,rb(r,Va),Number.MAX_SAFE_INTEGER)).then(s=>(DP(n,e,s),s))}function DP(t,e,n){let r=t.Os.get(e)||ae.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const NP="firestore_clients";function q1(t,e){return`${NP}_${t}_${e}`}const $P="firestore_mutations";function K1(t,e,n){let r=`${$P}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const VP="firestore_targets";function Dm(t,e){return`${VP}_${t}_${e}`}/**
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
 */const Tr="SharedClientState";class df{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Q(s.error.code,s.error.message))),o?new df(e,n,s.state,i):(pt(Tr,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Tc{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Q(r.error.code,r.error.message))),i?new Tc(e,r.state,s):(pt(Tr,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class hf{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=dx();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=lb(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new hf(e,i):(pt(Tr,`Failed to parse client data for instance '${e}': ${n}`),null)}}class Ax{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new Ax(n.clientId,n.onlineState):(pt(Tr,`Failed to parse online state: ${e}`),null)}}class Cy{constructor(){this.activeTargetIds=dx()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Nm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Ke(ye),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=q1(this.persistenceKey,this.Js),this.no=function(l){return`firestore_sequence_number_${l}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new Cy),this.ro=new RegExp(`^${NP}_${o}_([^_]*)$`),this.io=new RegExp(`^${$P}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${VP}_${o}_(\\d+)$`),this.oo=function(l){return`firestore_online_state_${l}`}(this.persistenceKey),this._o=function(l){return`firestore_bundle_loaded_v2_${l}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(q1(this.persistenceKey,r));if(s){const i=hf.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Dm(this.persistenceKey,e));if(s){const i=Tc.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Dm(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return H(Tr,"READ",e,n),n}setItem(e,n){H(Tr,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){H(Tr,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(H(Tr,"EVENT",n.key,n.newValue),n.key===this.eo)return void pt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=mn.ce;if(i!=null)try{const a=JSON.parse(i);ie(typeof a=="number",30636,{So:i}),o=a}catch(a){pt(Tr,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==mn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new df(this.currentUser,e,n,r),i=K1(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=K1(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Dm(this.persistenceKey,e),i=new Tc(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return hf.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return df.Ws(new Yt(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return Tc.Ws(s,n)}uo(e){return Ax.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);H(Tr,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(l=>{s.has(l)||o.push(l)}),s.forEach(l=>{i.has(l)||a.push(l)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=dx();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class MP{constructor(){this.Mo=new Cy,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new Cy,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class S4{Oo(e){}shutdown(){}}/**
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
 */const Q1="ConnectivityMonitor";class Y1{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){H(Q1,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){H(Q1,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let wd=null;function Ry(){return wd===null?wd=function(){return 268435456+Math.round(2147483648*Math.random())}():wd++,"0x"+wd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $m="RestConnection",A4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class b4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===tf?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=Ry(),a=this.zo(e,n.toUriEncodedString());H($m,`Sending RPC '${e}' ${o}:`,a,r);const l={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(l,s,i);const{host:d}=new URL(a),h=al(d);return this.Jo(e,a,l,r,h).then(f=>(H($m,`Received RPC '${e}' ${o}: `,f),f),f=>{throw Qc($m,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+cl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=A4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qt="WebChannelConnection";class C4 extends b4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Ry();return new Promise((a,l)=>{const d=new KA;d.setWithCredentials(!0),d.listenOnce(QA.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case rh.NO_ERROR:const f=d.getResponseJson();H(Qt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case rh.TIMEOUT:H(Qt,`RPC '${e}' ${o} timed out`),l(new Q(z.DEADLINE_EXCEEDED,"Request time out"));break;case rh.HTTP_ERROR:const m=d.getStatus();if(H(Qt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const v=w==null?void 0:w.error;if(v&&v.status&&v.message){const S=function(I){const _=I.toLowerCase().replace(/_/g,"-");return Object.values(z).indexOf(_)>=0?_:z.UNKNOWN}(v.status);l(new Q(S,v.message))}else l(new Q(z.UNKNOWN,"Server responded with status "+d.getStatus()))}else l(new Q(z.UNAVAILABLE,"Connection failed."));break;default:ne(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{H(Qt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);H(Qt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Ry(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=XA(),a=JA(),l={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(l.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(l.useFetchStreams=!0),this.jo(l.initMessageHeaders,n,r),l.encodeInitMessageHeaders=!0;const h=i.join("");H(Qt,`Creating RPC '${e}' stream ${s}: ${h}`,l);const f=o.createWebChannel(h,l);this.I_(f);let m=!1,w=!1;const v=new P4({Yo:A=>{w?H(Qt,`Not sending because RPC '${e}' stream ${s} is closed:`,A):(m||(H(Qt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),H(Qt,`RPC '${e}' stream ${s} sending:`,A),f.send(A))},Zo:()=>f.close()}),S=(A,I,_)=>{A.listen(I,x=>{try{_(x)}catch(j){setTimeout(()=>{throw j},0)}})};return S(f,Zl.EventType.OPEN,()=>{w||(H(Qt,`RPC '${e}' stream ${s} transport opened.`),v.o_())}),S(f,Zl.EventType.CLOSE,()=>{w||(w=!0,H(Qt,`RPC '${e}' stream ${s} transport closed`),v.a_(),this.E_(f))}),S(f,Zl.EventType.ERROR,A=>{w||(w=!0,Qc(Qt,`RPC '${e}' stream ${s} transport errored. Name:`,A.name,"Message:",A.message),v.a_(new Q(z.UNAVAILABLE,"The operation could not be completed")))}),S(f,Zl.EventType.MESSAGE,A=>{var I;if(!w){const _=A.data[0];ie(!!_,16349);const x=_,j=(x==null?void 0:x.error)||((I=x[0])==null?void 0:I.error);if(j){H(Qt,`RPC '${e}' stream ${s} received error:`,j);const $=j.status;let N=function(T){const R=yt[T];if(R!==void 0)return Jb(R)}($),E=j.message;N===void 0&&(N=z.INTERNAL,E="Unknown error status: "+$+" with message "+j.message),w=!0,v.a_(new Q(N,E)),f.close()}else H(Qt,`RPC '${e}' stream ${s} received:`,_),v.u_(_)}}),S(a,YA.STAT_EVENT,A=>{A.stat===ly.PROXY?H(Qt,`RPC '${e}' stream ${s} detected buffering proxy`):A.stat===ly.NOPROXY&&H(Qt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{v.__()},0),v}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function OP(){return typeof window<"u"?window:null}function fh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mp(t){return new NM(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bx{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&H("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J1="PersistentStream";class LP{constructor(e,n,r,s,i,o,a,l){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=l,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new bx(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===z.RESOURCE_EXHAUSTED?(pt(n.toString()),pt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===z.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Q(z.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return H(J1,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(H(J1,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class R4 extends LP{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=OM(this.serializer,e),r=function(i){if(!("targetChange"in i))return ae.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ae.min():o.readTime?Ft(o.readTime):ae.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Ey(this.serializer),n.addTarget=function(i,o){let a;const l=o.target;if(a=rf(l)?{documents:iP(i,l)}:{query:oP(i,l).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=eP(i,o.resumeToken);const d=wy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(ae.min())>0){a.readTime=qa(i,o.snapshotVersion.toTimestamp());const d=wy(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=FM(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Ey(this.serializer),n.removeTarget=e,this.q_(n)}}class k4 extends LP{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=LM(e.writeResults,e.commitTime),r=Ft(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Ey(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>au(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class j4{}class D4 extends j4{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Q(z.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,Iy(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Q(z.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,Iy(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===z.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Q(z.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class N4{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(pt(n),this.aa=!1):H("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mo="RemoteStore";class $4{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{_o(this)&&(H(mo,"Restarting streams for network reachability change."),await async function(l){const d=se(l);d.Ea.add(4),await Au(d),d.Ra.set("Unknown"),d.Ea.delete(4),await gp(d)}(this))})}),this.Ra=new N4(r,s)}}async function gp(t){if(_o(t))for(const e of t.da)await e(!0)}async function Au(t){for(const e of t.da)await e(!1)}function yp(t,e){const n=se(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Rx(n)?Cx(n):fl(n).O_()&&Px(n,e))}function Qa(t,e){const n=se(t),r=fl(n);n.Ia.delete(e),r.O_()&&FP(n,e),n.Ia.size===0&&(r.O_()?r.L_():_o(n)&&n.Ra.set("Unknown"))}function Px(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ae.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}fl(t).Y_(e)}function FP(t,e){t.Va.Ue(e),fl(t).Z_(e)}function Cx(t){t.Va=new RM({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),fl(t).start(),t.Ra.ua()}function Rx(t){return _o(t)&&!fl(t).x_()&&t.Ia.size>0}function _o(t){return se(t).Ea.size===0}function zP(t){t.Va=void 0}async function V4(t){t.Ra.set("Online")}async function M4(t){t.Ia.forEach((e,n)=>{Px(t,e)})}async function O4(t,e){zP(t),Rx(t)?(t.Ra.ha(e),Cx(t)):t.Ra.set("Unknown")}async function L4(t,e,n){if(t.Ra.set("Online"),e instanceof Zb&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){H(mo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await ff(t,r)}else if(e instanceof dh?t.Va.Ze(e):e instanceof Xb?t.Va.st(e):t.Va.tt(e),!n.isEqual(ae.min()))try{const r=await RP(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((l,d)=>{if(l.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(l.resumeToken,o))}}),a.targetMismatches.forEach((l,d)=>{const h=i.Ia.get(l);if(!h)return;i.Ia.set(l,h.withResumeToken(gt.EMPTY_BYTE_STRING,h.snapshotVersion)),FP(i,l);const f=new Br(h.target,l,d,h.sequenceNumber);Px(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){H(mo,"Failed to raise snapshot:",r),await ff(t,r)}}async function ff(t,e,n){if(!_i(e))throw e;t.Ea.add(1),await Au(t),t.Ra.set("Offline"),n||(n=()=>RP(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{H(mo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await gp(t)})}function UP(t,e){return e().catch(n=>ff(t,n,e))}async function hl(t){const e=se(t),n=hi(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:Ji;for(;F4(e);)try{const s=await T4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,z4(e,s)}catch(s){await ff(e,s)}BP(e)&&GP(e)}function F4(t){return _o(t)&&t.Ta.length<10}function z4(t,e){t.Ta.push(e);const n=hi(t);n.O_()&&n.X_&&n.ea(e.mutations)}function BP(t){return _o(t)&&!hi(t).x_()&&t.Ta.length>0}function GP(t){hi(t).start()}async function U4(t){hi(t).ra()}async function B4(t){const e=hi(t);for(const n of t.Ta)e.ea(n.mutations)}async function G4(t,e,n){const r=t.Ta.shift(),s=mx.from(r,e,n);await UP(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await hl(t)}async function W4(t,e){e&&hi(t).X_&&await async function(r,s){if(function(o){return Yb(o)&&o!==z.ABORTED}(s.code)){const i=r.Ta.shift();hi(r).B_(),await UP(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await hl(r)}}(t,e),BP(t)&&GP(t)}async function X1(t,e){const n=se(t);n.asyncQueue.verifyOperationInProgress(),H(mo,"RemoteStore received new credentials");const r=_o(n);n.Ea.add(3),await Au(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await gp(n)}async function ky(t,e){const n=se(t);e?(n.Ea.delete(2),await gp(n)):e||(n.Ea.add(2),await Au(n),n.Ra.set("Unknown"))}function fl(t){return t.ma||(t.ma=function(n,r,s){const i=se(n);return i.sa(),new R4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:V4.bind(null,t),t_:M4.bind(null,t),r_:O4.bind(null,t),H_:L4.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),Rx(t)?Cx(t):t.Ra.set("Unknown")):(await t.ma.stop(),zP(t))})),t.ma}function hi(t){return t.fa||(t.fa=function(n,r,s){const i=se(n);return i.sa(),new k4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:U4.bind(null,t),r_:W4.bind(null,t),ta:B4.bind(null,t),na:G4.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await hl(t)):(await t.fa.stop(),t.Ta.length>0&&(H(mo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kx{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new ur,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new kx(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Q(z.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function vp(t,e){if(pt("AsyncQueue",`${e}: ${t}`),_i(t))return new Q(z.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ma{static emptySet(e){return new ma(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||X.comparator(n.key,r.key):(n,r)=>X.comparator(n.key,r.key),this.keyedMap=ec(),this.sortedSet=new Ke(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof ma)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new ma;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z1{constructor(){this.ga=new Ke(X.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ne(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class Ya{constructor(e,n,r,s,i,o,a,l,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=l,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new Ya(e,n,ma.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&cp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H4{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class q4{constructor(){this.queries=eI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=se(n),i=s.queries;s.queries=eI(),i.forEach((o,a)=>{for(const l of a.Sa)l.onError(r)})})(this,new Q(z.ABORTED,"Firestore shutting down"))}}function eI(){return new cs(t=>Mb(t),cp)}async function WP(t,e){const n=se(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new H4,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=vp(o,`Initialization of query '${Wo(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&jx(n)}async function HP(t,e){const n=se(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function K4(t,e){const n=se(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&jx(n)}function Q4(t,e,n){const r=se(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function jx(t){t.Ca.forEach(e=>{e.next()})}var jy,tI;(tI=jy||(jy={})).Ma="default",tI.Cache="cache";class qP{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new Ya(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=Ya.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==jy.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KP{constructor(e){this.key=e}}class QP{constructor(e){this.key=e}}class Y4{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Se(),this.mutatedKeys=Se(),this.eu=Lb(e),this.tu=new ma(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new Z1,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const l=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),w=Eu(this.query,f)?f:null,v=!!m&&this.mutatedKeys.has(m.key),S=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let A=!1;m&&w?m.data.isEqual(w.data)?v!==S&&(r.track({type:3,doc:w}),A=!0):this.su(m,w)||(r.track({type:2,doc:w}),A=!0,(l&&this.eu(w,l)>0||d&&this.eu(w,d)<0)&&(a=!0)):!m&&w?(r.track({type:0,doc:w}),A=!0):m&&!w&&(r.track({type:1,doc:m}),A=!0,(l||d)&&(a=!0)),A&&(w?(o=o.add(w),i=S?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(w,v){const S=A=>{switch(A){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ne(20277,{Rt:A})}};return S(w)-S(v)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],l=this.Xa.size===0&&this.current&&!s?1:0,d=l!==this.Za;return this.Za=l,o.length!==0||d?{snapshot:new Ya(this.query,e.tu,i,o,e.mutatedKeys,l===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new Z1,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Se(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new QP(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new KP(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Se();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return Ya.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const pl="SyncEngine";class J4{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class X4{constructor(e){this.key=e,this.hu=!1}}class Z4{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new cs(a=>Mb(a),cp),this.Iu=new Map,this.Eu=new Set,this.du=new Ke(X.comparator),this.Au=new Map,this.Ru=new wx,this.Vu={},this.mu=new Map,this.fu=po.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function eO(t,e,n=!0){const r=xp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await YP(r,e,n,!0),s}async function tO(t,e){const n=xp(t);await YP(n,e,!0,!1)}async function YP(t,e,n,r){const s=await uf(t.localStore,$n(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await Dx(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&yp(t.remoteStore,s),a}async function Dx(t,e,n,r,s){t.pu=(f,m,w)=>async function(S,A,I,_){let x=A.view.ru(I);x.Cs&&(x=await Py(S.localStore,A.query,!1).then(({documents:E})=>A.view.ru(E,x)));const j=_&&_.targetChanges.get(A.targetId),$=_&&_.targetMismatches.get(A.targetId)!=null,N=A.view.applyChanges(x,S.isPrimaryClient,j,$);return Dy(S,A.targetId,N.au),N.snapshot}(t,f,m,w);const i=await Py(t.localStore,e,!0),o=new Y4(e,i.Qs),a=o.ru(i.documents),l=Su.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,l);Dy(t,n,d.au);const h=new J4(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function nO(t,e,n){const r=se(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!cp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await Ka(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&Qa(r.remoteStore,s.targetId),Ja(r,s.targetId)}).catch(xi)):(Ja(r,s.targetId),await Ka(r.localStore,s.targetId,!0))}async function rO(t,e){const n=se(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),Qa(n.remoteStore,r.targetId))}async function sO(t,e,n){const r=Mx(t);try{const s=await function(o,a){const l=se(o),d=Ve.now(),h=a.reduce((w,v)=>w.add(v.key),Se());let f,m;return l.persistence.runTransaction("Locally write mutations","readwrite",w=>{let v=Dn(),S=Se();return l.Ns.getEntries(w,h).next(A=>{v=A,v.forEach((I,_)=>{_.isValidDocument()||(S=S.add(I))})}).next(()=>l.localDocuments.getOverlayedDocuments(w,v)).next(A=>{f=A;const I=[];for(const _ of a){const x=AM(_,f.get(_.key).overlayedDocument);x!=null&&I.push(new us(_.key,x,Pb(x.value.mapValue),ot.exists(!0)))}return l.mutationQueue.addMutationBatch(w,d,I,a)}).next(A=>{m=A;const I=A.applyToLocalDocumentSet(f,S);return l.documentOverlayCache.saveOverlays(w,A.batchId,I)})}).then(()=>({batchId:m.batchId,changes:zb(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,l){let d=o.Vu[o.currentUser.toKey()];d||(d=new Ke(ye)),d=d.insert(a,l),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ii(r,s.changes),await hl(r.remoteStore)}catch(s){const i=vp(s,"Failed to persist write");n.reject(i)}}async function JP(t,e){const n=se(t);try{const r=await I4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(ie(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?ie(o.hu,14607):s.removedDocuments.size>0&&(ie(o.hu,42227),o.hu=!1))}),await Ii(n,r,e)}catch(r){await xi(r)}}function nI(t,e,n){const r=se(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const l=se(o);l.onlineState=a;let d=!1;l.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&jx(l)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function iO(t,e,n){const r=se(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Ke(X.comparator);o=o.insert(i,rt.newNoDocument(i,ae.min()));const a=Se().add(i),l=new Tu(ae.min(),new Map,new Ke(ye),o,a);await JP(r,l),r.du=r.du.remove(i),r.Au.delete(e),Vx(r)}else await Ka(r.localStore,e,!1).then(()=>Ja(r,e,n)).catch(xi)}async function oO(t,e){const n=se(t),r=e.batch.batchId;try{const s=await w4(n.localStore,e);$x(n,r,null),Nx(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ii(n,s)}catch(s){await xi(s)}}async function aO(t,e,n){const r=se(t);try{const s=await function(o,a){const l=se(o);return l.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return l.mutationQueue.lookupMutationBatch(d,a).next(f=>(ie(f!==null,37113),h=f.keys(),l.mutationQueue.removeMutationBatch(d,f))).next(()=>l.mutationQueue.performConsistencyCheck(d)).next(()=>l.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>l.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>l.localDocuments.getDocuments(d,h))})}(r.localStore,e);$x(r,e,n),Nx(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ii(r,s)}catch(s){await xi(s)}}function Nx(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function $x(t,e,n){const r=se(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function Ja(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||XP(t,r)})}function XP(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(Qa(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Vx(t))}function Dy(t,e,n){for(const r of n)r instanceof KP?(t.Ru.addReference(r.key,e),lO(t,r)):r instanceof QP?(H(pl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||XP(t,r.key)):ne(19791,{wu:r})}function lO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(H(pl,"New document in limbo: "+n),t.Eu.add(r),Vx(t))}function Vx(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new X(je.fromString(e)),r=t.fu.next();t.Au.set(r,new X4(n)),t.du=t.du.insert(n,r),yp(t.remoteStore,new Br($n(Iu(n.path)),r,"TargetPurposeLimboResolution",mn.ce))}}async function Ii(t,e,n){const r=se(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,l)=>{o.push(r.pu(l,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(l.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(l.targetId,f?"current":"not-current")}if(d){s.push(d);const f=Tx.As(l.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(l,d){const h=se(l);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>M.forEach(d,m=>M.forEach(m.Es,w=>h.persistence.referenceDelegate.addReference(f,m.targetId,w)).next(()=>M.forEach(m.ds,w=>h.persistence.referenceDelegate.removeReference(f,m.targetId,w)))))}catch(f){if(!_i(f))throw f;H(Sx,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const w=h.Ms.get(m),v=w.snapshotVersion,S=w.withLastLimboFreeSnapshotVersion(v);h.Ms=h.Ms.insert(m,S)}}}(r.localStore,i))}async function cO(t,e){const n=se(t);if(!n.currentUser.isEqual(e)){H(pl,"User change. New user:",e.toKey());const r=await CP(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(l=>{l.reject(new Q(z.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ii(n,r.Ls)}}function uO(t,e){const n=se(t),r=n.Au.get(e);if(r&&r.hu)return Se().add(r.key);{let s=Se();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function dO(t,e){const n=se(t),r=await Py(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&Dy(n,e.targetId,s.au),s}async function hO(t,e){const n=se(t);return jP(n.localStore,e).then(r=>Ii(n,r))}async function fO(t,e,n,r){const s=se(t),i=await function(a,l){const d=se(a),h=se(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,l).next(m=>m?d.localDocuments.getDocuments(f,m):M.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await hl(s.remoteStore):n==="acknowledged"||n==="rejected"?($x(s,e,r||null),Nx(s,e),function(a,l){se(se(a).mutationQueue).ir(l)}(s.localStore,e)):ne(6720,"Unknown batchState",{Su:n}),await Ii(s,i)):H(pl,"Cannot apply mutation batch with id: "+e)}async function pO(t,e){const n=se(t);if(xp(n),Mx(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await rI(n,r.toArray());n.gu=!0,await ky(n.remoteStore,!0);for(const i of s)yp(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(Ja(n,o),Ka(n.localStore,o,!0))),Qa(n.remoteStore,o)}),await s,await rI(n,r),function(o){const a=se(o);a.Au.forEach((l,d)=>{Qa(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new Ke(X.comparator)}(n),n.gu=!1,await ky(n.remoteStore,!1)}}async function rI(t,e,n){const r=se(t),s=[],i=[];for(const o of e){let a;const l=r.Iu.get(o);if(l&&l.length!==0){a=await uf(r.localStore,$n(l[0]));for(const d of l){const h=r.Tu.get(d),f=await dO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await kP(r.localStore,o);a=await uf(r.localStore,d),await Dx(r,ZP(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function ZP(t){return Vb(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function mO(t){return function(n){return se(se(n).persistence).Ts()}(se(t).localStore)}async function gO(t,e,n,r){const s=se(t);if(s.gu)return void H(pl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await jP(s.localStore,Ob(i[0])),a=Tu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",gt.EMPTY_BYTE_STRING);await Ii(s,o,a);break}case"rejected":await Ka(s.localStore,e,!0),Ja(s,e,r);break;default:ne(64155,n)}}async function yO(t,e,n){const r=xp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){H(pl,"Adding an already active target "+s);continue}const i=await kP(r.localStore,s),o=await uf(r.localStore,i);await Dx(r,ZP(i),o.targetId,!1,o.resumeToken),yp(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await Ka(r.localStore,s,!1).then(()=>{Qa(r.remoteStore,s),Ja(r,s)}).catch(xi)}}function xp(t){const e=se(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=JP.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=uO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=iO.bind(null,e),e.Pu.H_=K4.bind(null,e.eventManager),e.Pu.yu=Q4.bind(null,e.eventManager),e}function Mx(t){const e=se(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=oO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=aO.bind(null,e),e}class lu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=mp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return PP(this.persistence,new bP,e.initialUser,this.serializer)}Cu(e){return new Ix(pp.mi,this.serializer)}Du(e){return new MP}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}lu.provider={build:()=>new lu};class vO extends lu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){ie(this.persistence.referenceDelegate instanceof cf,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new wP(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Jt.withCacheSize(this.cacheSizeBytes):Jt.DEFAULT;return new Ix(r=>cf.mi(r,n),this.serializer)}}class eC extends lu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await Mx(this.xu.syncEngine),await hl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return PP(this.persistence,new bP,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new wP(r,e.asyncQueue,n)}Mu(e,n){const r=new bV(n,this.persistence);return new AV(e.asyncQueue,r)}Cu(e){const n=AP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Jt.withCacheSize(this.cacheSizeBytes):Jt.DEFAULT;return new Ex(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,OP(),fh(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new MP}}class xO extends eC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Nm&&(this.sharedClientState.syncEngine={Co:fO.bind(null,n),vo:gO.bind(null,n),Fo:yO.bind(null,n),Ts:mO.bind(null,n),Do:hO.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await pO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=OP();if(!Nm.v(n))throw new Q(z.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=AP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Nm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class cu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>nI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=cO.bind(null,this.syncEngine),await ky(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new q4}()}createDatastore(e){const n=mp(e.databaseInfo.databaseId),r=function(i){return new C4(i)}(e.databaseInfo);return function(i,o,a,l){return new D4(i,o,a,l)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new $4(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>nI(this.syncEngine,n,0),function(){return Y1.v()?new Y1:new S4}())}createSyncEngine(e,n){return function(s,i,o,a,l,d,h){const f=new Z4(s,i,o,a,l,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=se(s);H(mo,"RemoteStore shutting down."),i.Ea.add(5),await Au(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}cu.provider={build:()=>new cu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class tC{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):pt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _O{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Q(z.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=se(s),a={documents:i.map(f=>ou(o.serializer,f))},l=await o.Ho("BatchGetDocuments",o.serializer.databaseId,je.emptyPath(),a,i.length),d=new Map;l.forEach(f=>{const m=MM(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());ie(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new dl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=X.fromPath(r);this.mutations.push(new fx(s,this.precondition(s)))}),await async function(r,s){const i=se(r),o={writes:s.map(a=>au(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,je.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw ne(50498,{Gu:e.constructor.name});n=ae.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Q(z.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(ae.min())?ot.exists(!1):ot.updateTime(n):ot.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(ae.min()))throw new Q(z.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ot.updateTime(n)}return ot.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class wO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new bx(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new _O(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!xu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!Yb(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fi="FirestoreClient";class IO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Yt.UNAUTHENTICATED,this.clientId=Xv.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{H(fi,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(H(fi,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new ur;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=vp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Vm(t,e){t.asyncQueue.verifyOperationInProgress(),H(fi,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await CP(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function sI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await nC(t);H(fi,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>X1(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>X1(e.remoteStore,s)),t._onlineComponents=e}async function nC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){H(fi,"Using user provided OfflineComponentProvider");try{await Vm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===z.FAILED_PRECONDITION||s.code===z.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;Qc("Error using user provided cache. Falling back to memory cache: "+n),await Vm(t,new lu)}}else H(fi,"Using default OfflineComponentProvider"),await Vm(t,new vO(void 0));return t._offlineComponents}async function Ox(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(H(fi,"Using user provided OnlineComponentProvider"),await sI(t,t._uninitializedComponentsProvider._online)):(H(fi,"Using default OnlineComponentProvider"),await sI(t,new cu))),t._onlineComponents}function EO(t){return nC(t).then(e=>e.localStore)}function TO(t){return Ox(t).then(e=>e.syncEngine)}function SO(t){return Ox(t).then(e=>e.datastore)}async function Ny(t){const e=await Ox(t),n=e.eventManager;return n.onListen=eO.bind(null,e.syncEngine),n.onUnlisten=nO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=tO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=rO.bind(null,e.syncEngine),n}function AO(t,e){const n=new ur;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=se(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Q(z.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const l=vp(a,`Failed to get document '${i} from cache`);o.reject(l)}}(await EO(t),e,n)),n.promise}function bO(t,e,n={}){const r=new ur;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,l,d){const h=new tC({next:m=>{h.Nu(),o.enqueueAndForget(()=>HP(i,f));const w=m.docs.has(a);!w&&m.fromCache?d.reject(new Q(z.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&l&&l.source==="server"?d.reject(new Q(z.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new qP(Iu(a.path),h,{includeMetadataChanges:!0,qa:!0});return WP(i,f)}(await Ny(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function rC(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iI=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PO="firestore.googleapis.com",oI=!0;class aI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Q(z.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=PO,this.ssl=oI}else this.host=e.host,this.ssl=e.ssl??oI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=gP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<_P)throw new Q(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}EV("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=rC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Q(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Q(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Q(z.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class Lx{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new aI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Q(z.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Q(z.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new aI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new pV;switch(r.type){case"firstParty":return new yV(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Q(z.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=iI.get(n);r&&(H("ComponentProvider","Removing Datastore"),iI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _p{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new _p(this.firestore,e,this._query)}}class at{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new oi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new at(this.firestore,e,this._key)}toJSON(){return{type:at._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(vu(n,at._jsonSchema))return new at(e,r||null,new X(je.fromString(n.referencePath)))}}at._jsonSchemaVersion="firestore/documentReference/1.0",at._jsonSchema={type:Tt("string",at._jsonSchemaVersion),referencePath:Tt("string")};class oi extends _p{constructor(e,n,r){super(e,n,Iu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new at(this.firestore,null,new X(e))}withConverter(e){return new oi(this.firestore,e,this._path)}}function la(t,e,...n){if(t=ht(t),tb("collection","path",e),t instanceof Lx){const r=je.fromString(e,...n);return Jw(r),new oi(t,null,r)}{if(!(t instanceof at||t instanceof oi))throw new Q(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(je.fromString(e,...n));return Jw(r),new oi(t.firestore,null,r)}}function vt(t,e,...n){if(t=ht(t),arguments.length===1&&(e=Xv.newId()),tb("doc","path",e),t instanceof Lx){const r=je.fromString(e,...n);return Yw(r),new at(t,null,new X(r))}{if(!(t instanceof at||t instanceof oi))throw new Q(z.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(je.fromString(e,...n));return Yw(r),new at(t.firestore,t instanceof oi?t.converter:null,new X(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lI="AsyncQueue";class cI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new bx(this,"async_queue_retry"),this._c=()=>{const r=fh();r&&H(lI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=fh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=fh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new ur;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!_i(e))throw e;H(lI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,pt("INTERNAL UNHANDLED ERROR: ",uI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=kx.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ne(47125,{Pc:uI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function uI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function dI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class $r extends Lx{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new cI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new cI(e),this._firestoreClient=void 0,await e}}}function CO(t,e,n){n||(n=tf);const r=Yv(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(oo(i,e))return s;throw new Q(z.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Q(z.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<_P)throw new Q(z.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&al(e.host)&&MA(e.host),r.initialize({options:e,instanceIdentifier:n})}function ml(t){if(t._terminated)throw new Q(z.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||RO(t),t._firestoreClient}function RO(t){var r,s,i;const e=t._freezeSettings(),n=function(a,l,d,h){return new tM(a,l,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,rC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new IO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const l=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(l),_online:l}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new kn(gt.fromBase64String(e))}catch(n){throw new Q(z.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new kn(gt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:kn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(vu(e,kn._jsonSchema))return kn.fromBase64String(e.bytes)}}kn._jsonSchemaVersion="firestore/bytes/1.0",kn._jsonSchema={type:Tt("string",kn._jsonSchemaVersion),bytes:Tt("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gl{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Q(z.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new it(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fx{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kr{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Q(z.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Q(z.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ye(this._lat,e._lat)||ye(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:kr._jsonSchemaVersion}}static fromJSON(e){if(vu(e,kr._jsonSchema))return new kr(e.latitude,e.longitude)}}kr._jsonSchemaVersion="firestore/geoPoint/1.0",kr._jsonSchema={type:Tt("string",kr._jsonSchemaVersion),latitude:Tt("number"),longitude:Tt("number")};/**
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
 */class jr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:jr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(vu(e,jr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new jr(e.vectorValues);throw new Q(z.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}jr._jsonSchemaVersion="firestore/vectorValue/1.0",jr._jsonSchema={type:Tt("string",jr._jsonSchemaVersion),vectorValues:Tt("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kO=/^__.*__$/;class jO{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new us(e,this.data,this.fieldMask,n,this.fieldTransforms):new ul(e,this.data,n,this.fieldTransforms)}}class sC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new us(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function iC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ne(40011,{Ac:t})}}class zx{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new zx({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return pf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(iC(this.Ac)&&kO.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class DO{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||mp(e)}Cc(e,n,r,s=!1){return new zx({Ac:e,methodName:n,Dc:r,path:it.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function wp(t){const e=t._freezeSettings(),n=mp(t._databaseId);return new DO(t._databaseId,!!e.ignoreUndefinedProperties,n)}function Ux(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);Wx("Data must be an object, but it was:",o,r);const a=oC(r,o);let l,d;if(i.merge)l=new gn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=$y(e,f,n);if(!o.contains(m))throw new Q(z.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);lC(h,m)||h.push(m)}l=new gn(h),d=o.fieldTransforms.filter(f=>l.covers(f.field))}else l=null,d=o.fieldTransforms;return new jO(new Bt(a),l,d)}class bu extends Fx{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof bu}}function Bx(t,e,n,r){const s=t.Cc(1,e,n);Wx("Data must be an object, but it was:",s,r);const i=[],o=Bt.empty();wi(r,(l,d)=>{const h=Hx(e,l,n);d=ht(d);const f=s.yc(h);if(d instanceof bu)i.push(h);else{const m=Ip(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new gn(i);return new sC(o,a,s.fieldTransforms)}function Gx(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[$y(e,r,n)],l=[s];if(i.length%2!=0)throw new Q(z.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push($y(e,i[m])),l.push(i[m+1]);const d=[],h=Bt.empty();for(let m=a.length-1;m>=0;--m)if(!lC(d,a[m])){const w=a[m];let v=l[m];v=ht(v);const S=o.yc(w);if(v instanceof bu)d.push(w);else{const A=Ip(v,S);A!=null&&(d.push(w),h.set(w,A))}}const f=new gn(d);return new sC(h,f,o.fieldTransforms)}function Ip(t,e){if(aC(t=ht(t)))return Wx("Unsupported field value:",e,t),oC(t,e);if(t instanceof Fx)return function(r,s){if(!iC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let l=Ip(a,s.wc(o));l==null&&(l={nullValue:"NULL_VALUE"}),i.push(l),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=ht(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return xM(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Ve.fromDate(r);return{timestampValue:qa(s.serializer,i)}}if(r instanceof Ve){const i=new Ve(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:qa(s.serializer,i)}}if(r instanceof kr)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof kn)return{bytesValue:eP(s.serializer,r._byteString)};if(r instanceof at){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:vx(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof jr)return function(o,a){return{mapValue:{fields:{[ax]:{stringValue:lx},[za]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return hx(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${Zv(r)}`)}(t,e)}function oC(t,e){const n={};return xb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):wi(t,(r,s)=>{const i=Ip(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function aC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Ve||t instanceof kr||t instanceof kn||t instanceof at||t instanceof Fx||t instanceof jr)}function Wx(t,e,n){if(!aC(n)||!nb(n)){const r=Zv(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function $y(t,e,n){if((e=ht(e))instanceof gl)return e._internalPath;if(typeof e=="string")return Hx(t,e);throw pf("Field path arguments must be of type string or ",t,!1,void 0,n)}const NO=new RegExp("[~\\*/\\[\\]]");function Hx(t,e,n){if(e.search(NO)>=0)throw pf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new gl(...e.split("."))._internalPath}catch{throw pf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function pf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let l="";return(i||o)&&(l+=" (found",i&&(l+=` in field ${r}`),o&&(l+=` in document ${s}`),l+=")"),new Q(z.INVALID_ARGUMENT,a+t+l)}function lC(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new at(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new $O(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(cC("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class $O extends mf{data(){return super.data()}}function cC(t,e){return typeof e=="string"?Hx(t,e):e instanceof gl?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function VO(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Q(z.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class uC{convertValue(e,n="none"){switch(ui(e)){case 0:return null;case 1:return e.booleanValue;case 2:return tt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ss(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ne(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return wi(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[za].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>tt(o.doubleValue));return new jr(n)}convertGeoPoint(e){return new kr(tt(e.latitude),tt(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=op(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(tu(e));default:return null}}convertTimestamp(e){const n=rs(e);return new Ve(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=je.fromString(e);ie(uP(r),9688,{name:e});const s=new co(r.get(1),r.get(3)),i=new X(r.popFirst(5));return s.isEqual(n)||pt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qx(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class MO extends uC{constructor(e){super(),this.firestore=e}convertBytes(e){return new kn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}class Hi{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Kr extends mf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new ph(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(cC("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(z.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Kr._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Kr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Kr._jsonSchema={type:Tt("string",Kr._jsonSchemaVersion),bundleSource:Tt("string","DocumentSnapshot"),bundleName:Tt("string"),bundle:Tt("string")};class ph extends Kr{data(e={}){return super.data(e)}}class ga{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new Hi(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new ph(this._firestore,this._userDataWriter,r.key,r,new Hi(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Q(z.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const l=new ph(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Hi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:l,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const l=new ph(s._firestore,s._userDataWriter,a.doc.key,a.doc,new Hi(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:OO(a.type),doc:l,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Q(z.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=ga._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=Xv.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function OO(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ne(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LO(t){t=wn(t,at);const e=wn(t.firestore,$r);return bO(ml(e),t._key).then(n=>hC(e,t,n))}ga._jsonSchemaVersion="firestore/querySnapshot/1.0",ga._jsonSchema={type:Tt("string",ga._jsonSchemaVersion),bundleSource:Tt("string","QuerySnapshot"),bundleName:Tt("string"),bundle:Tt("string")};class Ep extends uC{constructor(e){super(),this.firestore=e}convertBytes(e){return new kn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}function FO(t){t=wn(t,at);const e=wn(t.firestore,$r),n=ml(e),r=new Ep(e);return AO(n,t._key).then(s=>new Kr(e,r,t._key,s,new Hi(s!==null&&s.hasLocalMutations,!0),t.converter))}function Ir(t,e,n){t=wn(t,at);const r=wn(t.firestore,$r),s=qx(t.converter,e,n);return Tp(r,[Ux(wp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,ot.none())])}function dC(t,e,n,...r){t=wn(t,at);const s=wn(t.firestore,$r),i=wp(s);let o;return o=typeof(e=ht(e))=="string"||e instanceof gl?Gx(i,"updateDoc",t._key,e,n,r):Bx(i,"updateDoc",t._key,e),Tp(s,[o.toMutation(t._key,ot.exists(!0))])}function rc(t){return Tp(wn(t.firestore,$r),[new dl(t._key,ot.none())])}function Us(t,...e){var l,d,h;t=ht(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||dI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(dI(e[r])){const f=e[r];e[r]=(l=f.next)==null?void 0:l.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof at)o=wn(t.firestore,$r),a=Iu(t._key.path),i={next:f=>{e[r]&&e[r](hC(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=wn(t,_p);o=wn(f.firestore,$r),a=f._query;const m=new Ep(o);i={next:w=>{e[r]&&e[r](new ga(o,m,f,w))},error:e[r+1],complete:e[r+2]},VO(t._query)}return function(m,w,v,S){const A=new tC(S),I=new qP(w,A,v);return m.asyncQueue.enqueueAndForget(async()=>WP(await Ny(m),I)),()=>{A.Nu(),m.asyncQueue.enqueueAndForget(async()=>HP(await Ny(m),I))}}(ml(o),a,s,i)}function Tp(t,e){return function(r,s){const i=new ur;return r.asyncQueue.enqueueAndForget(async()=>sO(await TO(r),s,i)),i.promise}(ml(t),e)}function hC(t,e,n){const r=n.docs.get(e._key),s=new Ep(t);return new Kr(t,s,e._key,r,new Hi(n.hasPendingWrites,n.fromCache),e.converter)}class zO{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=WO(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function UO(t){return new zO(t)}class BO{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=cu.provider,this._offlineComponentProvider={build:n=>new eC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class GO{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=cu.provider,this._offlineComponentProvider={build:n=>new xO(n,e==null?void 0:e.cacheSizeBytes)}}}function WO(t){return new BO(t==null?void 0:t.forceOwnership)}function HO(){return new GO}/**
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
 */const qO={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KO{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=wp(e)}set(e,n,r){this._verifyNotCommitted();const s=Bs(e,this._firestore),i=qx(s.converter,n,r),o=Ux(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ot.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Bs(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof gl?Gx(this._dataReader,"WriteBatch.update",i._key,n,r,s):Bx(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,ot.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Bs(e,this._firestore);return this._mutations=this._mutations.concat(new dl(n._key,ot.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Q(z.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Bs(t,e){if((t=ht(t)).firestore!==e)throw new Q(z.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QO{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=wp(e)}get(e){const n=Bs(e,this._firestore),r=new MO(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return ne(24041);const i=s[0];if(i.isFoundDocument())return new mf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new mf(this._firestore,r,n._key,null,n.converter);throw ne(18433,{doc:i})})}set(e,n,r){const s=Bs(e,this._firestore),i=qx(s.converter,n,r),o=Ux(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Bs(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof gl?Gx(this._dataReader,"Transaction.update",i._key,n,r,s):Bx(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Bs(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YO extends QO{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Bs(e,this._firestore),r=new Ep(this._firestore);return super.get(e).then(s=>new Kr(this._firestore,r,n._key,s._document,new Hi(!1,!1),n.converter))}}function JO(t,e,n){t=wn(t,$r);const r={...qO,...n};return function(i){if(i.maxAttempts<1)throw new Q(z.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const l=new ur;return i.asyncQueue.enqueueAndForget(async()=>{const d=await SO(i);new wO(i.asyncQueue,d,a,o,l).ju()}),l.promise}(ml(t),s=>e(new YO(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XO(){return new bu("deleteField")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ZO(t){return ml(t=wn(t,$r)),new KO(t,e=>Tp(t,e))}(function(e,n=!0){(function(s){cl=s})(ll),Na(new ao("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new $r(new mV(r.getProvider("auth-internal")),new vV(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Q(z.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new co(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),ri(Hw,qw,e),ri(Hw,qw,"esm2020")})();var eL="firebase",tL="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ri(eL,tL,"app");function fC(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const nL=fC,pC=new gu("auth","Firebase",fC());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gf=new Kv("@firebase/auth");function rL(t,...e){gf.logLevel<=Pe.WARN&&gf.warn(`Auth (${ll}): ${t}`,...e)}function mh(t,...e){gf.logLevel<=Pe.ERROR&&gf.error(`Auth (${ll}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xn(t,...e){throw Qx(t,...e)}function dr(t,...e){return Qx(t,...e)}function Kx(t,e,n){const r={...nL(),[e]:n};return new gu("auth","Firebase",r).create(e,{appName:t.name})}function Qr(t){return Kx(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function sL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Xn(t,"argument-error"),Kx(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function Qx(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return pC.create(t,...e)}function he(t,e,...n){if(!t)throw Qx(e,...n)}function Gr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw mh(e),new Error(e)}function is(t,e){t||Gr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function iL(){return hI()==="http:"||hI()==="https:"}function hI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(iL()||qN()||"connection"in navigator)?navigator.onLine:!0}function aL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pu{constructor(e,n){this.shortDelay=e,this.longDelay=n,is(n>e,"Short delay should be less than long delay!"),this.isMobile=WN()||KN()}get(){return oL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yx(t,e){is(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Gr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Gr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Gr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],uL=new Pu(3e4,6e4);function ds(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Vr(t,e,n,r,s={}){return gC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=yu({key:t.config.apiKey,...o}).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:l,...i};return HN()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&al(t.emulatorConfig.host)&&(d.credentials="include"),mC.fetch()(await yC(t,t.config.apiHost,n,a),d)})}async function gC(t,e,n){t._canInitEmulator=!1;const r={...lL,...e};try{const s=new hL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Id(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[l,d]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Id(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Id(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw Id(t,"user-disabled",o);const h=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Kx(t,h,d);Xn(t,h)}}catch(s){if(s instanceof ls)throw s;Xn(t,"network-request-failed",{message:String(s)})}}async function Cu(t,e,n,r,s={}){const i=await Vr(t,e,n,r,s);return"mfaPendingCredential"in i&&Xn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function yC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?Yx(t.config,s):`${t.config.apiScheme}://${s}`;return cL.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function dL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class hL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(dr(this.auth,"network-request-failed")),uL.get())})}}function Id(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=dr(t,e,r);return s.customData._tokenResponse=n,s}function fI(t){return t!==void 0&&t.enterprise!==void 0}class fL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return dL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function pL(t,e){return Vr(t,"GET","/v2/recaptchaConfig",ds(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function mL(t,e){return Vr(t,"POST","/v1/accounts:delete",e)}async function yf(t,e){return Vr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function gL(t,e=!1){const n=ht(t),r=await n.getIdToken(e),s=Jx(r);he(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Sc(Mm(s.auth_time)),issuedAtTime:Sc(Mm(s.iat)),expirationTime:Sc(Mm(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Mm(t){return Number(t)*1e3}function Jx(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return mh("JWT malformed, contained fewer than 3 sections"),null;try{const s=DA(n);return s?JSON.parse(s):(mh("Failed to decode base64 JWT payload"),null)}catch(s){return mh("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function pI(t){const e=Jx(t);return he(e,"internal-error"),he(typeof e.exp<"u","internal-error"),he(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Xa(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ls&&yL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function yL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class My{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Sc(this.lastLoginAt),this.creationTime=Sc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function vf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await Xa(t,yf(e,{idToken:n}));he(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?vC(s.providerUserInfo):[],o=_L(t.providerData,i),a=t.isAnonymous,l=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?l:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new My(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function xL(t){const e=ht(t);await vf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function _L(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function vC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function wL(t,e){const n=await gC(t,{},async()=>{const r=yu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await yC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const l={method:"POST",headers:a,body:r};return t.emulatorConfig&&al(t.emulatorConfig.host)&&(l.credentials="include"),mC.fetch()(o,l)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function IL(t,e){return Vr(t,"POST","/v2/accounts:revokeToken",ds(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ya{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){he(e.idToken,"internal-error"),he(typeof e.idToken<"u","internal-error"),he(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):pI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){he(e.length!==0,"internal-error");const n=pI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(he(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await wL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new ya;return r&&(he(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(he(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(he(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ya,this.toJSON())}_performRefresh(){return Gr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function As(t,e){he(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class or{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new vL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new My(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Xa(this,this.stsTokenManager.getToken(this.auth,e));return he(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return gL(this,e)}reload(){return xL(this)}_assign(e){this!==e&&(he(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new or({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){he(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await vf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Rn(this.auth.app))return Promise.reject(Qr(this.auth));const e=await this.getIdToken();return await Xa(this,mL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,l=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:w,providerData:v,stsTokenManager:S}=n;he(f&&S,e,"internal-error");const A=ya.fromJSON(this.name,S);he(typeof f=="string",e,"internal-error"),As(r,e.name),As(s,e.name),he(typeof m=="boolean",e,"internal-error"),he(typeof w=="boolean",e,"internal-error"),As(i,e.name),As(o,e.name),As(a,e.name),As(l,e.name),As(d,e.name),As(h,e.name);const I=new or({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:A,createdAt:d,lastLoginAt:h});return v&&Array.isArray(v)&&(I.providerData=v.map(_=>({..._}))),l&&(I._redirectEventId=l),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new ya;s.updateFromServerResponse(n);const i=new or({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await vf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];he(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?vC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new ya;a.updateFromIdToken(r);const l=new or({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new My(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,d),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mI=new Map;function Wr(t){is(t instanceof Function,"Expected a class definition");let e=mI.get(t);return e?(is(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,mI.set(t,e),e)}/**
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
 */class xC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}xC.type="NONE";const gI=xC;/**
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
 */function gh(t,e,n){return`firebase:${t}:${e}:${n}`}class va{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=gh(this.userKey,s.apiKey,i),this.fullPersistenceKey=gh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await yf(this.auth,{idToken:e}).catch(()=>{});return n?or._fromGetAccountInfoResponse(this.auth,n,e):null}return or._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new va(Wr(gI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Wr(gI);const o=gh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await yf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await or._fromGetAccountInfoResponse(e,m,h)}else f=or._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const l=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new va(i,e,r):(i=l[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new va(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(EC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(_C(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(SC(e))return"Blackberry";if(AC(e))return"Webos";if(wC(e))return"Safari";if((e.includes("chrome/")||IC(e))&&!e.includes("edge/"))return"Chrome";if(TC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function _C(t=kt()){return/firefox\//i.test(t)}function wC(t=kt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function IC(t=kt()){return/crios\//i.test(t)}function EC(t=kt()){return/iemobile/i.test(t)}function TC(t=kt()){return/android/i.test(t)}function SC(t=kt()){return/blackberry/i.test(t)}function AC(t=kt()){return/webos/i.test(t)}function Xx(t=kt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function EL(t=kt()){var e;return Xx(t)&&!!((e=window.navigator)!=null&&e.standalone)}function TL(){return QN()&&document.documentMode===10}function bC(t=kt()){return Xx(t)||TC(t)||AC(t)||SC(t)||/windows phone/i.test(t)||EC(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function PC(t,e=[]){let n;switch(t){case"Browser":n=yI(kt());break;case"Worker":n=`${yI(kt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ll}/${r}`}/**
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
 */class SL{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const l=e(i);o(l)}catch(l){a(l)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function AL(t,e={}){return Vr(t,"GET","/v2/passwordPolicy",ds(t,e))}/**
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
 */const bL=6;class PL{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??bL,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CL{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new vI(this),this.idTokenSubscription=new vI(this),this.beforeStateQueue=new SL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=pC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Wr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await va.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await yf(this,{idToken:e}),r=await or._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Rn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(r=l.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return he(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await vf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=aL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Rn(this.app))return Promise.reject(Qr(this));const n=e?ht(e):null;return n&&he(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&he(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Rn(this.app)?Promise.reject(Qr(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Rn(this.app)?Promise.reject(Qr(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Wr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await AL(this),n=new PL(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new gu("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await IL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Wr(e)||this._popupRedirectResolver;he(n,this,"argument-error"),this.redirectPersistenceManager=await va.create(this,[Wr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(he(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return he(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=PC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Rn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&rL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function hs(t){return ht(t)}class vI{constructor(e){this.auth=e,this.observer=null,this.addObserver=t$(n=>this.observer=n)}get next(){return he(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Sp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function RL(t){Sp=t}function CC(t){return Sp.loadJS(t)}function kL(){return Sp.recaptchaEnterpriseScript}function jL(){return Sp.gapiScript}function DL(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class NL{constructor(){this.enterprise=new $L}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class $L{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const VL="recaptcha-enterprise",RC="NO_RECAPTCHA";class ML{constructor(e){this.type=VL,this.auth=hs(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{pL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new fL(l);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(l=>{a(l)})})}function s(i,o,a){const l=window.grecaptcha;fI(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(RC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new NL().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&fI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=kL();l.length!==0&&(l+=a),CC(l).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function xI(t,e,n,r=!1,s=!1){const i=new ML(t);let o;if(s)o=RC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const l=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const l=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:l,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function xf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await xI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await xI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OL(t,e){const n=Yv(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(oo(i,e??{}))return s;Xn(s,"already-initialized")}return n.initialize({options:e})}function LL(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Wr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function FL(t,e,n){const r=hs(t);he(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=kC(e),{host:o,port:a}=zL(e),l=a===null?"":`:${a}`,d={url:`${i}//${o}${l}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){he(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),he(oo(d,r.config.emulator)&&oo(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,al(o)?(MA(`${i}//${o}${l}`),GN("Auth",!0)):UL()}function kC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function zL(t){const e=kC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:_I(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:_I(o)}}}function _I(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function UL(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zx{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Gr("not implemented")}_getIdTokenResponse(e){return Gr("not implemented")}_linkToIdToken(e,n){return Gr("not implemented")}_getReauthenticationResolver(e){return Gr("not implemented")}}async function BL(t,e){return Vr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function GL(t,e){return Cu(t,"POST","/v1/accounts:signInWithPassword",ds(t,e))}async function WL(t,e){return Vr(t,"POST","/v1/accounts:sendOobCode",ds(t,e))}async function HL(t,e){return WL(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qL(t,e){return Cu(t,"POST","/v1/accounts:signInWithEmailLink",ds(t,e))}async function KL(t,e){return Cu(t,"POST","/v1/accounts:signInWithEmailLink",ds(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uu extends Zx{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new uu(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new uu(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return xf(e,n,"signInWithPassword",GL);case"emailLink":return qL(e,{email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return xf(e,r,"signUpPassword",BL);case"emailLink":return KL(e,{idToken:n,email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xa(t,e){return Cu(t,"POST","/v1/accounts:signInWithIdp",ds(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QL="http://localhost";class go extends Zx{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new go(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Xn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new go(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return xa(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,xa(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,xa(e,n)}buildRequest(){const e={requestUri:QL,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=yu(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YL(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function JL(t){const e=Jl(Xl(t)).link,n=e?Jl(Xl(e)).deep_link_id:null,r=Jl(Xl(t)).deep_link_id;return(r?Jl(Xl(r)).link:null)||r||n||e||t}class e_{constructor(e){const n=Jl(Xl(e)),r=n.apiKey??null,s=n.oobCode??null,i=YL(n.mode??null);he(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=JL(e);try{return new e_(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yl{constructor(){this.providerId=yl.PROVIDER_ID}static credential(e,n){return uu._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=e_.parseLink(n);return he(r,"argument-error"),uu._fromEmailAndCode(e,r.code,r.tenantId)}}yl.PROVIDER_ID="password";yl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";yl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t_{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class Ru extends t_{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s extends Ru{constructor(){super("facebook.com")}static credential(e){return go._fromParams({providerId:$s.PROVIDER_ID,signInMethod:$s.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return $s.credentialFromTaggedObject(e)}static credentialFromError(e){return $s.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return $s.credential(e.oauthAccessToken)}catch{return null}}}$s.FACEBOOK_SIGN_IN_METHOD="facebook.com";$s.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fr extends Ru{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return go._fromParams({providerId:Fr.PROVIDER_ID,signInMethod:Fr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Fr.credentialFromTaggedObject(e)}static credentialFromError(e){return Fr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Fr.credential(n,r)}catch{return null}}}Fr.GOOGLE_SIGN_IN_METHOD="google.com";Fr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vs extends Ru{constructor(){super("github.com")}static credential(e){return go._fromParams({providerId:Vs.PROVIDER_ID,signInMethod:Vs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Vs.credentialFromTaggedObject(e)}static credentialFromError(e){return Vs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Vs.credential(e.oauthAccessToken)}catch{return null}}}Vs.GITHUB_SIGN_IN_METHOD="github.com";Vs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ms extends Ru{constructor(){super("twitter.com")}static credential(e,n){return go._fromParams({providerId:Ms.PROVIDER_ID,signInMethod:Ms.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Ms.credentialFromTaggedObject(e)}static credentialFromError(e){return Ms.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Ms.credential(n,r)}catch{return null}}}Ms.TWITTER_SIGN_IN_METHOD="twitter.com";Ms.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function XL(t,e){return Cu(t,"POST","/v1/accounts:signUp",ds(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await or._fromIdTokenResponse(e,r,s),o=wI(r);return new yo({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=wI(r);return new yo({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function wI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _f extends ls{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,_f.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new _f(e,n,r,s)}}function jC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?_f._fromErrorAndOperation(t,i,e,r):i})}async function ZL(t,e,n=!1){const r=await Xa(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return yo._forOperation(t,"link",r)}/**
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
 */async function e6(t,e,n=!1){const{auth:r}=t;if(Rn(r.app))return Promise.reject(Qr(r));const s="reauthenticate";try{const i=await Xa(t,jC(r,s,e,t),n);he(i.idToken,r,"internal-error");const o=Jx(i.idToken);he(o,r,"internal-error");const{sub:a}=o;return he(t.uid===a,r,"user-mismatch"),yo._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Xn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function DC(t,e,n=!1){if(Rn(t.app))return Promise.reject(Qr(t));const r="signIn",s=await jC(t,r,e),i=await yo._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function t6(t,e){return DC(hs(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NC(t){const e=hs(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function n6(t,e,n){const r=hs(t);await xf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",HL)}async function r6(t,e,n){if(Rn(t.app))return Promise.reject(Qr(t));const r=hs(t),o=await xf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",XL).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&NC(t),l}),a=await yo._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function s6(t,e,n){return Rn(t.app)?Promise.reject(Qr(t)):t6(ht(t),yl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&NC(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function i6(t,e){return Vr(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function o6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=ht(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await Xa(r,i6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:l})=>l==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function a6(t,e,n,r){return ht(t).onIdTokenChanged(e,n,r)}function l6(t,e,n){return ht(t).beforeAuthStateChanged(e,n)}function c6(t,e,n,r){return ht(t).onAuthStateChanged(e,n,r)}function u6(t){return ht(t).signOut()}const wf="__sak";/**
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
 */class $C{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(wf,"1"),this.storage.removeItem(wf),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d6=1e3,h6=10;class VC extends $C{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=bC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);TL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,h6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},d6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}VC.type="LOCAL";const f6=VC;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MC extends $C{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}MC.type="SESSION";const OC=MC;/**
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
 */function p6(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Ap{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Ap(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),l=await p6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ap.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function n_(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class m6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,l)=>{const d=n_("",20);s.port1.start();const h=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Dr(){return window}function g6(t){Dr().location.href=t}/**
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
 */function LC(){return typeof Dr().WorkerGlobalScope<"u"&&typeof Dr().importScripts=="function"}async function y6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function v6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function x6(){return LC()?self:null}/**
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
 */const FC="firebaseLocalStorageDb",_6=1,If="firebaseLocalStorage",zC="fbase_key";class ku{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function bp(t,e){return t.transaction([If],e?"readwrite":"readonly").objectStore(If)}function w6(){const t=indexedDB.deleteDatabase(FC);return new ku(t).toPromise()}function Oy(){const t=indexedDB.open(FC,_6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(If,{keyPath:zC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(If)?e(r):(r.close(),await w6(),e(await Oy()))})})}async function II(t,e,n){const r=bp(t,!0).put({[zC]:e,value:n});return new ku(r).toPromise()}async function I6(t,e){const n=bp(t,!1).get(e),r=await new ku(n).toPromise();return r===void 0?null:r.value}function EI(t,e){const n=bp(t,!0).delete(e);return new ku(n).toPromise()}const E6=800,T6=3;class UC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Oy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>T6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return LC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ap._getInstance(x6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await y6(),!this.activeServiceWorker)return;this.sender=new m6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||v6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Oy();return await II(e,wf,"1"),await EI(e,wf),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>II(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>I6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>EI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=bp(s,!1).getAll();return new ku(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),E6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}UC.type="LOCAL";const S6=UC;new Pu(3e4,6e4);/**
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
 */function BC(t,e){return e?Wr(e):(he(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class r_ extends Zx{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return xa(e,this._buildIdpRequest())}_linkToIdToken(e,n){return xa(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return xa(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function A6(t){return DC(t.auth,new r_(t),t.bypassAuthState)}function b6(t){const{auth:e,user:n}=t;return he(n,e,"internal-error"),e6(n,new r_(t),t.bypassAuthState)}async function P6(t){const{auth:e,user:n}=t;return he(n,e,"internal-error"),ZL(n,new r_(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GC{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return A6;case"linkViaPopup":case"linkViaRedirect":return P6;case"reauthViaPopup":case"reauthViaRedirect":return b6;default:Xn(this.auth,"internal-error")}}resolve(e){is(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){is(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C6=new Pu(2e3,1e4);async function R6(t,e,n){if(Rn(t.app))return Promise.reject(dr(t,"operation-not-supported-in-this-environment"));const r=hs(t);sL(t,e,t_);const s=BC(r,n);return new qi(r,"signInViaPopup",e,s).executeNotNull()}class qi extends GC{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,qi.currentPopupAction&&qi.currentPopupAction.cancel(),qi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return he(e,this.auth,"internal-error"),e}async onExecution(){is(this.filter.length===1,"Popup operations only handle one event");const e=n_();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(dr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(dr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,qi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(dr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,C6.get())};e()}}qi.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const k6="pendingRedirect",yh=new Map;class j6 extends GC{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=yh.get(this.auth._key());if(!e){try{const r=await D6(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}yh.set(this.auth._key(),e)}return this.bypassAuthState||yh.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function D6(t,e){const n=V6(e),r=$6(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function N6(t,e){yh.set(t._key(),e)}function $6(t){return Wr(t._redirectPersistence)}function V6(t){return gh(k6,t.config.apiKey,t.name)}async function M6(t,e,n=!1){if(Rn(t.app))return Promise.reject(Qr(t));const r=hs(t),s=BC(r,e),o=await new j6(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const O6=10*60*1e3;class L6{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!F6(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!WC(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(dr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=O6&&this.cachedEventUids.clear(),this.cachedEventUids.has(TI(e))}saveEventToCache(e){this.cachedEventUids.add(TI(e)),this.lastProcessedEventTime=Date.now()}}function TI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function WC({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function F6(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return WC(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function z6(t,e={}){return Vr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const U6=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,B6=/^https?/;async function G6(t){if(t.config.emulator)return;const{authorizedDomains:e}=await z6(t);for(const n of e)try{if(W6(n))return}catch{}Xn(t,"unauthorized-domain")}function W6(t){const e=Vy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!B6.test(n))return!1;if(U6.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const H6=new Pu(3e4,6e4);function SI(){const t=Dr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function q6(t){return new Promise((e,n)=>{var s,i,o;function r(){SI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{SI(),n(dr(t,"network-request-failed"))},timeout:H6.get()})}if((i=(s=Dr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Dr().gapi)!=null&&o.load)r();else{const a=DL("iframefcb");return Dr()[a]=()=>{gapi.load?r():n(dr(t,"network-request-failed"))},CC(`${jL()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw vh=null,e})}let vh=null;function K6(t){return vh=vh||q6(t),vh}/**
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
 */const Q6=new Pu(5e3,15e3),Y6="__/auth/iframe",J6="emulator/auth/iframe",X6={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Z6=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function e5(t){const e=t.config;he(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Yx(e,J6):`https://${t.config.authDomain}/${Y6}`,r={apiKey:e.apiKey,appName:t.name,v:ll},s=Z6.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${yu(r).slice(1)}`}async function t5(t){const e=await K6(t),n=Dr().gapi;return he(n,t,"internal-error"),e.open({where:document.body,url:e5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:X6,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=dr(t,"network-request-failed"),a=Dr().setTimeout(()=>{i(o)},Q6.get());function l(){Dr().clearTimeout(a),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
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
 */const n5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},r5=500,s5=600,i5="_blank",o5="http://localhost";class AI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function a5(t,e,n,r=r5,s=s5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const l={...n5,width:r.toString(),height:s.toString(),top:i,left:o},d=kt().toLowerCase();n&&(a=IC(d)?i5:n),_C(d)&&(e=e||o5,l.scrollbars="yes");const h=Object.entries(l).reduce((m,[w,v])=>`${m}${w}=${v},`,"");if(EL(d)&&a!=="_self")return l5(e||"",a),new AI(null);const f=window.open(e||"",a,h);he(f,t,"popup-blocked");try{f.focus()}catch{}return new AI(f)}function l5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const c5="__/auth/handler",u5="emulator/auth/handler",d5=encodeURIComponent("fac");async function bI(t,e,n,r,s,i){he(t.config.authDomain,t,"auth-domain-config-required"),he(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:ll,eventId:s};if(e instanceof t_){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",e$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Ru){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const l=await t._getAppCheckToken(),d=l?`#${d5}=${encodeURIComponent(l)}`:"";return`${h5(t)}?${yu(a).slice(1)}${d}`}function h5({config:t}){return t.emulator?Yx(t,u5):`https://${t.authDomain}/${c5}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Om="webStorageSupport";class f5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=OC,this._completeRedirectFn=M6,this._overrideRedirectResult=N6}async _openPopup(e,n,r,s){var o;is((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await bI(e,n,r,Vy(),s);return a5(e,i,n_())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await bI(e,n,r,Vy(),s);return g6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(is(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await t5(e),r=new L6(e);return n.register("authEvent",s=>(he(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Om,{type:Om},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Om];i!==void 0&&n(!!i),Xn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=G6(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return bC()||wC()||Xx()}}const p5=f5;var PI="@firebase/auth",CI="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){he(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function y5(t){Na(new ao("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;he(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:PC(t)},d=new CL(r,s,i,l);return LL(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Na(new ao("auth-internal",e=>{const n=hs(e.getProvider("auth").getImmediate());return(r=>new m5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),ri(PI,CI,g5(t)),ri(PI,CI,"esm2020")}/**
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
 */const v5=5*60,x5=VA("authIdTokenMaxAge")||v5;let RI=null;const _5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>x5)return;const s=n==null?void 0:n.token;RI!==s&&(RI=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function w5(t=nV()){const e=Yv(t,"auth");if(e.isInitialized())return e.getImmediate();const n=OL(t,{popupRedirectResolver:p5,persistence:[S6,f6,OC]}),r=VA("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=_5(i.toString());l6(n,o,()=>o(n.currentUser)),a6(n,a=>o(a))}}const s=FN("auth");return s&&FL(n,`http://${s}`),n}function I5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}RL({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=dr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",I5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});y5("Browser");const E5={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},HC=GA(E5),ze=CO(HC,{ignoreUndefinedProperties:!0,localCache:UO({tabManager:HO()})}),Fo=w5(HC),Ei=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),ju=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),s_=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},i_=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=s_(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},qC=(t,e)=>t>e?"W":t<e?"L":"D",o_=t=>t==="W"?3:t==="D"?1:0,vl=t=>{const e=[];return Ei(t).forEach(n=>{ju(n.matches).forEach(r=>{const{team1:s,team2:i}=i_(n,r),o=(a,l)=>{const d=l?r.score1:r.score2,h=l?r.score2:r.score1,f=l?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:l?r.team1Id:r.team2Id,opponentTeamId:l?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:qC(d,h),teammates:f.filter(m=>m!==a),opponents:l?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},T5=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const l=i,d=qC(o,a);l.matchesPlayed++,l.goalsFor+=o,l.goalsAgainst+=a,l.goalDifference=l.goalsFor-l.goalsAgainst,l.points+=o_(d),d==="W"?l.wins++:d==="L"?l.losses++:l.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Ed=t=>Math.round(t*100)/100,S5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),KC=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,S5(s)));const r=new Map;return vl(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=o_(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const l=n.get(o.assistPlayerId);l&&l.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Ed(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Ed(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Ed(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Ed(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},a_=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return vl([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=o_(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},A5=t=>{const[e]=a_(t);return e&&e.mvpScore>0?e.playerId:void 0},QC=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},kI={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},jI=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,YC=(t,e)=>ju(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),b5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=YC(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=jI(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[l,d]=n.filter(([h,f])=>!o.has(jI(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:l,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},P5=(t,e,n,r=s=>s)=>n==="round-robin"?b5(t,e):C5(t,e,r),DI=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},C5=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=YC(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=DI(r,s.team1Id),h=DI(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},l=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:l,reason:o}},Ef=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),R5=(t,e)=>Math.floor(Ef(t,e)/6e4)+1,Lm=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},k5=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),j5=(t,e)=>t.runningSince===null?t:{...t,elapsedMs:Ef(t,e),runningSince:null},D5=(t,e)=>t.runningSince!==null?t:{...t,runningSince:e},Tf=(t,e)=>t.filter(n=>n.teamId===e).length,N5=(t,e)=>{const n=[...t.goals,e];return{...t,goals:n,score1:Tf(n,t.team1Id),score2:Tf(n,t.team2Id)}},$5=t=>{const e=t.goals.slice(0,-1);return{...t,goals:e,score1:Tf(e,t.team1Id),score2:Tf(e,t.team2Id)}},V5=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),M5=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},ks=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,xt={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},O5=[{name:"Зелені",hex:xt.green},{name:"Сині",hex:xt.blue},{name:"Червоні",hex:xt.red},{name:"Жовті",hex:xt.yellow}],L5={"#4caf50":xt.green,"#22c55e":xt.green,"#10b981":xt.green,"#2196f3":xt.blue,"#3b82f6":xt.blue,"#06b6d4":xt.blue,"#f44336":xt.red,"#ef4444":xt.red,"#f59e0b":xt.yellow,"#ffeb3b":xt.yellow},F5=[[/зелен/i,xt.green],[/син|блак/i,xt.blue],[/червон/i,xt.red],[/жовт/i,xt.yellow]],z5=(t,e)=>{const n=F5.find(([r])=>r.test(t));return n?n[1]:L5[e==null?void 0:e.toLowerCase()]??e},Hn=1e3,NI=10,U5=40,B5=24,G5=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),W5=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},$I=t=>t.reduce((e,n)=>e+n,0)/t.length,JC=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:Hn,matches:0,provisional:!0,lastChange:0,peak:Hn}),e[a]),s=()=>{const a=Object.values(e);return a.length?$I(a.map(l=>l.rating)):Hn};let i=0;const o={};return Ei(t).forEach(a=>{const l=new Map,d=i;ju(a.matches).forEach(h=>{const{team1:f,team2:m}=i_(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach($=>{l.has($)||l.set($,r($).rating)});const w=s(),v=$=>$.length?$I($.map(N=>r(N).rating)):w,S=v(f),A=v(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,x=W5(h.score1-h.score2)*(I-G5(S,A)),j=($,N)=>{const E=r($),y=E.matches<NI?U5:B5;E.rating+=y*N,E.matches++,E.provisional=E.matches<NI};f.forEach($=>j($,x)),m.forEach($=>j($,-x))}),l.size!==0&&(i=Hn-s(),l.forEach((h,f)=>{const m=r(f),w=m.rating+i;m.lastChange=w-(h+d),o[f]=Math.max(o[f]??Hn,w),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:w})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??Hn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(l=>l.rating=Math.round(l.rating))),{ratings:e,history:n}},VI=()=>({matches:0,wins:0,draws:0,losses:0}),MI=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,Ar=t=>t.matches===0?0:t.wins/t.matches,XC=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:VI(),against:VI()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return vl(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},ZC=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},l_=(t,e)=>Ar(e)-Ar(t)||MI(e)-MI(t)||e.matches-t.matches,H5=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>l_(s.together,i.together))},q5=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>l_(s.against,i.against))},eR=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>l_(r.record,s.record))},Sf={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів",description:"Зіграно 100 матчів",repeatable:!1}},K5=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],Q5=t=>{const e=[],n=Ei(t),r=new Map,s=l=>(r.has(l)||r.set(l,{goals:0,assists:0,matches:0}),r.get(l)),i=new Map,o=new Map,a=new Map;return vl(n).forEach(l=>{a.has(l.gameDay.id)||a.set(l.gameDay.id,[]),a.get(l.gameDay.id).push(l)}),n.forEach(l=>{const d={gameDayId:l.id,date:l.date},h=new Map,f=v=>{h.has(v)||h.set(v,{...s(v)})},m=new Map;ju(l.matches).forEach(v=>{const S=new Map;v.goals.forEach(A=>{f(A.playerId),s(A.playerId).goals++,S.set(A.playerId,(S.get(A.playerId)||0)+1),A.assistPlayerId&&(f(A.assistPlayerId),s(A.assistPlayerId).assists++,m.set(A.assistPlayerId,(m.get(A.assistPlayerId)||0)+1))}),S.forEach((A,I)=>{A>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:v.id}):A===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:v.id})})});const w=a.get(l.id)||[];if(w.forEach(v=>{f(v.playerId),s(v.playerId).matches++;const S=v.result==="W"?(i.get(v.playerId)||0)+1:0;i.set(v.playerId,S),S>0&&S%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:v.playerId,matchId:v.match.id})}),m.forEach((v,S)=>{v>=3&&e.push({...d,achievementId:"playmaker",playerId:S})}),l.matches.length>0){const v=new Set(w.map(A=>A.playerId));new Set([...o.keys(),...v]).forEach(A=>{const I=v.has(A)?(o.get(A)||0)+1:0;o.set(A,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:A})})}l.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:l.mvpPlayerId}),h.forEach((v,S)=>{const A=s(S);K5.forEach(I=>{v[I.kind]<I.at&&A[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:S})})})}),e},Y5=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:Sf[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},tR=V.createContext(void 0),OI="futsal-league:season",J5=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Af=()=>typeof navigator<"u"&&navigator.onLine===!1,LI=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},bt=async(t,e)=>{if(Af()){e().catch(n=>LI(t,n));return}try{await e()}catch(n){throw LI(t,n),n}},ki=async(t,e)=>{const n=vt(ze,"gameDays",t);if(Af()){const r=await FO(n),s={id:r.id,...r.data()};return dC(n,e(s))}return JO(ze,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},X5=({children:t})=>{const[e,n]=V.useState([]),[r,s]=V.useState([]),[i,o]=V.useState([]),[a,l]=V.useState([]),[d,h]=V.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=V.useState(()=>{try{return localStorage.getItem(OI)??""}catch{return""}}),w=U=>{m(U);try{localStorage.setItem(OI,U)}catch{}},[v,S]=V.useState(!1),[A,I]=V.useState(()=>!Af());V.useEffect(()=>{const U=()=>I(!Af());return window.addEventListener("online",U),window.addEventListener("offline",U),()=>{window.removeEventListener("online",U),window.removeEventListener("offline",U)}},[]),V.useEffect(()=>{const U=We=>h(He=>He[We]?He:{...He,[We]:!0}),W=We=>He=>{console.error(`Firebase ${We} error:`,He),S(!1),U(We)},ue=Us(la(ze,"teams"),{includeMetadataChanges:!0},We=>{const He=We.empty?J5:We.docs.map(Fe=>({id:Fe.id,...Fe.data()}));n(He.map(Fe=>({...Fe,color:z5(Fe.name,Fe.color)}))),S(!We.metadata.fromCache),U("teams")},W("teams")),Ze=Us(la(ze,"players"),We=>{s(We.docs.map(He=>({id:He.id,...He.data()}))),U("players")},W("players")),et=Us(la(ze,"gameDays"),We=>{o(We.docs.map(He=>({id:He.id,...He.data()}))),U("gameDays")},W("gameDays")),St=Us(la(ze,"seasons"),We=>{l(We.docs.map(He=>({id:He.id,...He.data()})).sort((He,Fe)=>He.startDate<Fe.startDate?1:-1)),U("seasons")},W("seasons"));return()=>{ue(),Ze(),et(),St()}},[]);const _=!(d.teams&&d.players&&d.gameDays&&d.seasons);V.useEffect(()=>{d.seasons&&f&&!a.some(U=>U.id===f)&&m("")},[d.seasons,a,f]);const x=U=>bt("додавання команди",()=>Ir(vt(ze,"teams",ks()),{name:U.name,color:U.color})),j=async(U,W)=>{const{id:ue,...Ze}={...e.find(et=>et.id===U),...W};await bt("оновлення команди",()=>Ir(vt(ze,"teams",U),Ze,{merge:!0}))},$=U=>bt("видалення команди",()=>rc(vt(ze,"teams",U))),N=U=>bt("додавання гравця",()=>Ir(vt(ze,"players",ks()),{name:U.name})),E=(U,W)=>bt("оновлення гравця",()=>{const{id:ue,...Ze}=W;return Ir(vt(ze,"players",U),Ze,{merge:!0})}),y=U=>bt("видалення гравця",()=>rc(vt(ze,"players",U))),T=async U=>{const W=ks();return await bt("створення ігрового дня",()=>Ir(vt(ze,"gameDays",W),U)),{...U,id:W}},R=(U,W)=>bt("оновлення ігрового дня",()=>ki(U,ue=>{const{id:Ze,...et}=W;return et.playerTeamAssignments&&(et.playerTeamAssignments=et.playerTeamAssignments.map(St=>{const We=ue.playerTeamAssignments.find(He=>He.playerId===St.playerId);return We&&We.teamId===St.teamId?We:St})),et})),k=U=>bt("видалення ігрового дня",()=>rc(vt(ze,"gameDays",U))),C=U=>i.find(W=>W.id===U),b=U=>bt("зміна активного дня",()=>{const W=ZO(ze);return i.forEach(ue=>W.update(vt(ze,"gameDays",ue.id),{isActive:ue.id===U})),W.commit()}),ee=()=>i.find(U=>U.isActive),ge=(U,W)=>bt("додавання матчу",()=>ki(U,ue=>({matches:[...ue.matches,{...W,id:ks(),gameDayId:U}]}))),Ie=(U,W,ue)=>bt("оновлення матчу",()=>ki(U,Ze=>({matches:Ze.matches.map(et=>et.id===W?{...et,...ue}:et)}))),Le=(U,W)=>bt("видалення матчу",()=>ki(U,ue=>({matches:ue.matches.filter(Ze=>Ze.id!==W)}))),K=(U,W)=>bt("live-матч",()=>ki(U,ue=>({liveMatch:W(ue.liveMatch??null,ue)}))),J=U=>bt("завершення матчу",()=>ki(U,W=>W.liveMatch?{matches:[...W.matches,V5(W.liveMatch,ks(),U)],liveMatch:null}:{liveMatch:null})),ce=(U,W,ue,Ze)=>bt("трансфер",()=>ki(U,et=>({playerTeamAssignments:et.playerTeamAssignments.map(St=>St.playerId!==W?St:{...St,teamId:Ze,transfers:[...St.transfers||[],{fromTeamId:ue,toTeamId:Ze,timestamp:Date.now()}]})}))),de=U=>bt("створення сезону",()=>Ir(vt(ze,"seasons",ks()),U)),fe=(U,W)=>bt("оновлення сезону",()=>Ir(vt(ze,"seasons",U),W)),Ne=U=>bt("видалення сезону",()=>rc(vt(ze,"seasons",U))),De=V.useMemo(()=>KC(r,i),[r,i]),Z=V.useMemo(()=>XC(i),[i]),le=V.useMemo(()=>JC(i),[i]),be=V.useMemo(()=>Q5(i),[i]),B={isLoading:_,isFirebaseConnected:v&&A,teams:e,addTeam:x,updateTeam:j,deleteTeam:$,players:r,addPlayer:N,updatePlayer:E,deletePlayer:y,gameDays:i,addGameDay:T,updateGameDay:R,deleteGameDay:k,getGameDay:C,setActiveGameDay:b,getActiveGameDay:ee,addMatch:ge,updateMatch:Ie,deleteMatch:Le,transferPlayer:ce,updateLiveMatch:K,finishLiveMatch:J,seasons:a,addSeason:de,updateSeason:fe,deleteSeason:Ne,selectedSeasonId:f,setSelectedSeasonId:w,getTeamDayStats:U=>{const W=C(U);return W?T5(W,e):[]},getPlayerStats:()=>De,achievementEvents:be,elo:le,chemistry:Z};return c.jsx(tR.Provider,{value:B,children:t})},nn=()=>{const t=V.useContext(tR);if(!t)throw new Error("useApp must be used within AppProvider");return t},nR=V.createContext(void 0),Z5=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},FI=async(t,e)=>{var i;const n=vt(ze,"users",t.uid);if((await LO(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await Ir(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},eF=({children:t})=>{const[e,n]=V.useState(null),[r,s]=V.useState(null),[i,o]=V.useState(!1),[a,l]=V.useState(null),[d,h]=V.useState(null),[f,m]=V.useState(!0);V.useEffect(()=>{let $,N;const E=c6(Fo,async y=>{if($==null||$(),N==null||N(),m(!0),!y){n(null),s(null),o(!1),m(!1);return}n({uid:y.uid,email:y.email});try{await FI(y)}catch(C){console.error("Error creating user profile:",C)}let T=!1,R=!1;const k=()=>T&&R&&m(!1);$=Us(vt(ze,"admins",y.uid),C=>{o(C.exists()),T=!0,k()},C=>{console.error("Error checking admin status:",C),o(!1),T=!0,k()}),N=Us(vt(ze,"users",y.uid),C=>{s(C.exists()?{uid:C.id,...C.data()}:null),R=!0,k()},C=>{console.error("Error loading profile:",C),R=!0,k()})});return()=>{E(),$==null||$(),N==null||N()}},[]);const w=async $=>{l(null),h(null);try{return await $(),!0}catch(N){const E=Z5(N);return E&&l(E),!1}},j={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:($,N)=>w(()=>s6(Fo,$,N)),signUp:($,N,E)=>w(async()=>{const y=await r6(Fo,$,N);await o6(y.user,{displayName:E}),await FI(y.user,E)}),signInWithGoogle:()=>w(()=>R6(Fo,new Fr)),resetPassword:async $=>{const N=await w(()=>n6(Fo,$));return N&&h("Лист для відновлення пароля надіслано на пошту"),N},updateDisplayName:async $=>{e&&await Ir(vt(ze,"users",e.uid),{displayName:$.trim().slice(0,60)},{merge:!0})},signOut:async()=>{l(null);try{await u6(Fo)}catch($){console.error("Sign out error:",$)}},error:a,info:d,clearError:()=>{l(null),h(null)}};return c.jsx(nR.Provider,{value:j,children:t})},fs=()=>{const t=V.useContext(nR);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},tF=Fn`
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
`;const c_=64,nF=jN`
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
`,zo="#fffce1",rF={colors:{primary:zo,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:zo,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:zo,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:zo},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${zo}, ${zo})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},sF="modulepreload",iF=function(t){return"/futsal-league/"+t},zI={},oF=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=iF(l),l in zI)return;zI[l]=!0;const d=l.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":sF,d||(f.as="script"),f.crossOrigin="",f.href=l,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,w)=>{f.addEventListener("load",m),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function aF(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,l,d;const h=async(m=!0)=>{await l,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await oF(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const w=()=>{m=!0,a==null||a.addEventListener("controlling",v=>{v.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",v=>{typeof v.isUpdate>"u"?typeof v.isExternal<"u"&&v.isExternal?w():!m&&(r==null||r()):v.isUpdate||r==null||r()}),a.addEventListener("waiting",w)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return l=f(),h}function lF(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,l]=V.useState(!1),[d,h]=V.useState(!1),[f]=V.useState(()=>aF({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){l(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,l],offlineReady:[d,h],updateServiceWorker:f}}const cF=30*60*1e3,uF=Fn`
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
    bottom: calc(${c_+12}px + env(safe-area-inset-bottom, 0px));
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
`,pF=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=lF({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),cF),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?c.jsxs(dF,{role:"status","aria-live":"polite",children:[c.jsxs("div",{className:"text",children:["Доступна нова версія",c.jsx("small",{children:"Оновлення займе секунду"})]}),c.jsx(fF,{onClick:()=>e(!1),children:"Пізніше"}),c.jsx(hF,{onClick:()=>n(!0),children:"Оновити"})]}):null},mF=()=>{const[t,e]=V.useState(null);return V.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},zn=({size:t=22,strokeWidth:e=1.5,children:n})=>c.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),gF=t=>c.jsxs(zn,{...t,children:[c.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),c.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),yF=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),c.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),vF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),xF=t=>c.jsxs(zn,{...t,children:[c.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),c.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),_F=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"5",cy:"12",r:"1"}),c.jsx("circle",{cx:"12",cy:"12",r:"1"}),c.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),rR=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),sR=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"9",cy:"12",r:"5"}),c.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),wF=t=>c.jsx(zn,{...t,strokeWidth:2,children:c.jsx("path",{d:"M12 5v14M5 12h14"})}),IF=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"12",cy:"12",r:"3"}),c.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),UI=t=>c.jsxs(zn,{...t,children:[c.jsx("circle",{cx:"12",cy:"8",r:"4"}),c.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),EF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),TF=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),BI=t=>c.jsx(zn,{...t,children:c.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),ps="(max-width: 767px)",iR="(min-width: 768px)",SF=D.header`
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
`,AF=D.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${ps} {
    padding: 12px 20px;
    gap: 12px;
  }
`,bF=D(ln)`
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

  @media ${ps} {
    font-size: 17px;
  }
`,PF=D.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${ps} {
    display: none;
  }
`,CF=D(ln)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,RF=D.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${ps} {
    margin-left: auto;
  }
`,kF=D.span`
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
`,jF=D.button`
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

  @media ${ps} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,DF=D.span`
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
`,NF=D(ln)`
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

  @media ${ps} {
    span:last-child {
      display: none;
    }
  }
`,$F=D.button`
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

  @media ${ps} {
    display: none;
  }
`,VF=D.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${ps} {
    display: none;
  }
`,MF=D.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${c_}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${iR} {
    display: none;
  }
`,oR=pn`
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
`,Td=D(ln)`
  ${oR}
`,OF=D.button`
  ${oR}
`,GI=D.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${iR} {
    align-items: center;
    padding: 20px;
  }
`,WI=D.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${ps} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,HI=D.div`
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
`,qI=D.button`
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
`,Sd=D(ln)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Fm=D.button`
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
`,LF=D.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,KI=D.button`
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
`,FF=D.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,zm=D.label`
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
`,QI=D.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,zF=D.button`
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
`,YI=D.button`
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
`,UF=D.button`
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
`,BF=D.div`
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
`,GF=()=>c.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[c.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),c.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),c.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),c.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),WF=()=>{const[t,e]=V.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return V.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},HF=()=>{var Z;const t=il(),e=WF(),n=mF(),[r,s]=V.useState(!1),[i,o]=V.useState(!1),[a,l]=V.useState("login"),[d,h]=V.useState(""),[f,m]=V.useState(""),[w,v]=V.useState(""),[S,A]=V.useState(!1),{user:I,profile:_,isAuthenticated:x,isAdmin:j,signIn:$,signUp:N,signInWithGoogle:E,resetPassword:y,signOut:T,error:R,info:k,clearError:C}=fs();V.useEffect(()=>s(!1),[t.pathname]);const b=le=>le==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(le),ee=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},...j?[{path:"/admin",label:"Адмін"}]:[]],ge=["/teams","/duos","/admin"].some(le=>t.pathname.startsWith(le)),Ie=le=>{l(le),m(""),C()},Le=()=>{s(!1),o(!0),l("login"),h(""),m(""),v(""),C()},K=()=>{o(!1),m(""),C()},J=async le=>{le.preventDefault(),A(!0);let be=!1;a==="login"?be=await $(d,f):a==="register"?be=await N(d,f,w.trim()):await y(d),A(!1),be&&K()},ce=async()=>{A(!0);const le=await E();A(!1),le&&K()},de=async()=>{s(!1),await T()},fe=(_==null?void 0:_.displayName)||((Z=I==null?void 0:I.email)==null?void 0:Z.split("@")[0])||"Гравець",Ne=_!=null&&_.playerId?`/players/${_.playerId}`:void 0,De=!!d&&!S&&(a==="reset"||f.length>=6)&&(a!=="register"||w.trim().length>0);return c.jsxs(c.Fragment,{children:[c.jsx(SF,{children:c.jsxs(AF,{children:[c.jsxs(bF,{to:"/","aria-label":"Futsal League — на головну",children:[c.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),c.jsx(PF,{"aria-label":"Основна навігація",children:ee.map(le=>c.jsx(CF,{to:le.path,$active:b(le.path),"aria-current":b(le.path)?"page":void 0,children:le.label},le.path))}),c.jsxs(RF,{children:[!e&&c.jsx(kF,{role:"status",children:"Офлайн"}),x&&I?c.jsxs(c.Fragment,{children:[!j&&!(_!=null&&_.playerId)&&c.jsx(VF,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),c.jsxs(NF,{to:Ne??"#",onClick:le=>!Ne&&le.preventDefault(),title:I.email??"",children:[c.jsx(DF,{children:fe[0]}),c.jsx("span",{children:fe})]}),c.jsx($F,{onClick:de,children:"Вийти"})]}):c.jsx(jF,{onClick:Le,children:"Увійти"})]})]})}),c.jsxs(MF,{"aria-label":"Основна навігація",children:[c.jsxs(Td,{to:"/",$active:b("/"),"aria-current":b("/")?"page":void 0,children:[c.jsx(gF,{}),"Ігрові дні"]}),c.jsxs(Td,{to:"/players",$active:b("/players"),"aria-current":b("/players")?"page":void 0,children:[c.jsx(yF,{}),"Гравці"]}),c.jsxs(Td,{to:"/stats",$active:b("/stats"),"aria-current":b("/stats")?"page":void 0,children:[c.jsx(vF,{}),"Статистика"]}),c.jsxs(Td,{to:"/records",$active:b("/records"),"aria-current":b("/records")?"page":void 0,children:[c.jsx(xF,{}),"Рекорди"]}),c.jsxs(OF,{$active:ge||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[c.jsx(_F,{}),"Ще"]})]}),r&&c.jsx(GI,{onClick:()=>s(!1),children:c.jsxs(WI,{onClick:le=>le.stopPropagation(),role:"dialog","aria-label":"Ще",children:[c.jsxs(HI,{children:[c.jsx("h2",{children:"Ще"}),c.jsx(qI,{onClick:()=>s(!1),"aria-label":"Закрити",children:c.jsx(BI,{})})]}),c.jsxs(Sd,{to:"/teams",children:[c.jsx(rR,{})," Команди"]}),c.jsxs(Sd,{to:"/duos",children:[c.jsx(sR,{})," Дуети"]}),j&&c.jsxs(Sd,{to:"/admin",children:[c.jsx(IF,{})," Адміністрування"]}),Ne&&c.jsxs(Sd,{to:Ne,children:[c.jsx(UI,{})," Мій профіль"]}),n&&c.jsxs(Fm,{onClick:()=>{s(!1),n()},children:[c.jsx(EF,{})," Встановити застосунок"]}),x?c.jsxs(Fm,{onClick:de,children:[c.jsx(TF,{})," Вийти (",fe,")"]}):c.jsxs(Fm,{onClick:Le,children:[c.jsx(UI,{})," Увійти або зареєструватися"]})]})}),i&&c.jsx(GI,{$center:!0,onClick:K,children:c.jsxs(WI,{onClick:le=>le.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[c.jsxs(HI,{children:[c.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),c.jsx(qI,{type:"button",onClick:K,"aria-label":"Закрити",children:c.jsx(BI,{})})]}),a!=="reset"&&c.jsxs(LF,{children:[c.jsx(KI,{type:"button",$active:a==="login",onClick:()=>Ie("login"),children:"Вхід"}),c.jsx(KI,{type:"button",$active:a==="register",onClick:()=>Ie("register"),children:"Реєстрація"})]}),c.jsxs(FF,{onSubmit:J,children:[R&&c.jsx(QI,{$kind:"error",children:R}),k&&c.jsx(QI,{$kind:"info",children:k}),a==="register"&&c.jsxs(zm,{children:["Імʼя",c.jsx("input",{type:"text",value:w,onChange:le=>v(le.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),c.jsxs(zm,{children:["Email",c.jsx("input",{type:"email",value:d,onChange:le=>h(le.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&c.jsxs(zm,{children:["Пароль",c.jsx("input",{type:"password",value:f,onChange:le=>m(le.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&c.jsx(UF,{type:"button",onClick:()=>Ie("reset"),children:"Забули пароль?"}),c.jsx(zF,{type:"submit",disabled:!De,children:S?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?c.jsx(YI,{type:"button",onClick:()=>Ie("login"),children:"Назад до входу"}):c.jsxs(c.Fragment,{children:[c.jsx(BF,{children:"або"}),c.jsxs(YI,{type:"button",onClick:ce,disabled:S,children:[c.jsx(GF,{}),"Продовжити з Google"]})]})]})]})})]})},an=D.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${tF} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 20px ${({theme:t})=>t.spacing.xl};
  }
`,we=D.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 20px;
  }
`,qF={primary:pn`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:pn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:pn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:pn`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},oe=D.button`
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

  ${({$variant:t="primary"})=>qF[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,aR=pn`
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
`,Yr=D.input`
  ${aR}
`,Pn=D.select`
  ${aR}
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
`,wt=D.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Ct=D.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Ti=D.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Ge=D.h2`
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
`,xh=D.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,wo=D.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -20px;
    padding: 0 20px;
  }
`,Io=D.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;
  min-width: 480px;

  @media (max-width: 600px) {
    font-size: 15px;
    min-width: 400px;
  }
`,_e=D.th`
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
`,me=D.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,Eo=D.tr`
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
`;const _a=D.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,u_=D.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?pn`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?pn`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:pn`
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
`;const en=D.div`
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
`,yn=D.div`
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
`,To=D.div`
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
`;const Za="#fffce1",fr="#8a8a7c",Du="#42433d",JI=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},lR=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),Ly=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),cR=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},d_=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},uR=t=>d_(t,"матч","матчі","матчів"),KF=t=>d_(t,"гравець","гравці","гравців"),QF=t=>d_(t,"ігровий день","ігрові дні","ігрових днів"),dR=D.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,XI=({team:t,muted:e,reverse:n,size:r=17})=>c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?fr:(t==null?void 0:t.color)??Za,minWidth:0},children:[n&&c.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),c.jsx(dR,{$color:(t==null?void 0:t.color)??fr,$size:r<20?10:12}),!n&&c.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),hR=({a:t,b:e,size:n})=>c.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[c.jsx("span",{style:{color:t<e?fr:Za},children:t}),c.jsx("span",{style:{color:Du,padding:"0 6px"},children:":"}),c.jsx("span",{style:{color:e<t?fr:Za},children:e})]}),YF=D(ln)`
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
    ${({$c1:t})=>JI(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>JI(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,ZI=D.span`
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
`,eE=D.span`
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
`,JF=D.span`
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
    color: ${fr};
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
`,tE=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var l,d;const o=(e==null?void 0:e.color)??fr,a=(n==null?void 0:n.color)??fr;return c.jsxs(YF,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[c.jsxs(ZI,{children:[c.jsx(eE,{$color:o,"aria-hidden":"true",children:((l=e==null?void 0:e.name)==null?void 0:l[0])??"?"}),c.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),c.jsxs(JF,{children:[c.jsx("span",{className:"tag",children:s}),c.jsx("span",{className:"score",children:c.jsx(hR,{a:t.score1,b:t.score2,size:0})}),c.jsx("span",{className:"when",children:i??lR(t.timestamp)})]}),c.jsxs(ZI,{children:[c.jsx(eE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),c.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},XF=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${Du};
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
    color: ${fr};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,fR=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>c.jsxs(XF,{$clickable:!!s,onClick:s,children:[c.jsxs("div",{className:"line",children:[c.jsx(XI,{team:e,muted:t.score1<t.score2,reverse:!0}),c.jsx("span",{className:"score",children:c.jsx(e3,{a:t.score1,b:t.score2})}),c.jsx(XI,{team:n,muted:t.score2<t.score1})]}),r&&c.jsx("span",{className:"when",children:r}),i]}),ZF=D.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,e3=({a:t,b:e})=>c.jsx(ZF,{children:c.jsx(hR,{a:t,b:e,size:0})}),pR=D.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${Du};
`,t3=D(ln)`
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
    color: ${fr};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${fr};
    padding: 6px 12px;
    border: 1px dashed ${Du};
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
`,n3=D.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${Du};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${fr};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,bf=({value:t,label:e})=>c.jsxs(n3,{children:[c.jsx("b",{children:t}),c.jsx("span",{children:e})]}),r3=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(o=>o.teamId),...t.matches.flatMap(o=>[o.team1Id,o.team2Id])])),r=e.filter(o=>n.includes(o.id)),s=/тест/i.test(t.name),i=!!t.liveMatch;return c.jsxs(t3,{to:`/game-day/${t.id}`,children:[c.jsxs("div",{className:"head",children:[c.jsxs("div",{children:[c.jsx("div",{className:"title",children:Ly(t.date)}),c.jsx("div",{className:"sub",children:cR(t.date)})]}),i?c.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Za},children:"🔴 Наживо"}):s?c.jsx("span",{className:"tag",children:"Тест"}):c.jsx("span",{className:"dots","aria-hidden":"true",children:r.map(o=>c.jsx(dR,{$color:o.color},o.id))})]}),c.jsxs("div",{className:"counters",children:[c.jsx(bf,{value:t.matches.length,label:uR(t.matches.length)}),c.jsx(bf,{value:t.playerTeamAssignments.length,label:KF(t.playerTeamAssignments.length)})]})]})},nE=12,s3=D.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,i3=D.span`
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
`,o3=D.h1`
  position: relative;
  margin: 0;
  font-size: clamp(56px, 11vw, 160px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.9;
  letter-spacing: -0.02em;
`,a3=D.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,l3=D.div`
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
`,c3=D.button`
  flex: 1;
  max-width: 420px;
  height: 52px;
  font-family: inherit;
  font-size: 16px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.onPrimary};
  background: ${({theme:t})=>t.colors.primary};
  border: none;
  border-radius: 9999px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  cursor: pointer;

  @media (max-width: 600px) {
    max-width: none;
  }
`,rE=D(ln)`
  width: 52px;
  height: 52px;
  flex-shrink: 0;
  border-radius: 50%;
  border: 1px solid #2a2b27;
  background: ${({theme:t})=>t.colors.surface};
  color: ${({theme:t})=>t.colors.text.primary};
  display: flex;
  align-items: center;
  justify-content: center;
`,sE=D.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,iE=D.div`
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
`,u3=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,d3=()=>{const{gameDays:t,teams:e}=nn(),{isAdmin:n}=fs(),r=vi(),[s,i]=V.useState(nE),o=A=>e.find(I=>I.id===A),a=V.useMemo(()=>Ei(t).reverse(),[t]),l=t.reduce((A,I)=>A+I.matches.length,0),d=V.useMemo(()=>a.flatMap(A=>[...A.matches].sort((I,_)=>_.timestamp-I.timestamp).map(I=>({m:I,day:A}))).slice(0,6),[a]),h=a.find(A=>A.liveMatch),[f,...m]=d,w=new Date().toISOString().slice(0,10),v=a.find(A=>A.date===w),S=()=>r(h?`/game-day/${h.id}/live`:v?`/game-day/${v.id}/live`:"/game-day/new");return c.jsxs(an,{children:[c.jsxs(s3,{children:[c.jsx(i3,{"aria-hidden":"true",children:"FUTSAL"}),c.jsx(xh,{style:{position:"relative",margin:0},children:"Ліга друзів"}),c.jsx(o3,{children:"Ігрові дні"}),a.length>0&&c.jsxs(a3,{children:[c.jsx(bf,{value:a.length,label:QF(a.length)}),c.jsx(bf,{value:l,label:uR(l)})]}),h!=null&&h.liveMatch?c.jsx("div",{style:{position:"relative",paddingTop:8},children:c.jsx(tE,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:o(h.liveMatch.team1Id),team2:o(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})}):f&&c.jsx("div",{style:{position:"relative",paddingTop:8},children:c.jsx(tE,{match:f.m,team1:o(f.m.team1Id),team2:o(f.m.team2Id),to:`/game-day/${f.day.id}`})}),c.jsxs(l3,{children:[n&&c.jsxs(c3,{onClick:S,children:[c.jsx(wF,{size:20}),h?"До матчу наживо":"Записати матч"]}),c.jsx(rE,{to:"/teams","aria-label":"Команди",title:"Команди",children:c.jsx(rR,{size:20})}),c.jsx(rE,{to:"/duos","aria-label":"Дуети",title:"Дуети",children:c.jsx(sR,{size:20})})]})]}),m.length>0&&c.jsxs(sE,{children:[c.jsxs(iE,{children:[c.jsx(xh,{children:"Останні матчі"}),f&&c.jsx(ln,{to:`/game-day/${f.day.id}`,children:"Усі"})]}),c.jsx(pR,{children:m.map(({m:A,day:I})=>c.jsx(fR,{match:A,team1:o(A.team1Id),team2:o(A.team2Id),caption:lR(A.timestamp),onClick:()=>r(`/game-day/${I.id}`)},A.id))})]}),c.jsxs(sE,{children:[c.jsxs(iE,{children:[c.jsx(xh,{children:"Усі ігрові дні"}),n&&a.length>0&&c.jsx(oe,{$variant:"secondary",onClick:()=>r("/game-day/new"),children:"Новий ігровий день"})]}),a.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Перший ігровий день"}),c.jsx("span",{children:n?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),n&&c.jsx(oe,{onClick:()=>r("/game-day/new"),children:"Створити день"})]}):c.jsxs(c.Fragment,{children:[c.jsx(u3,{children:a.slice(0,s).map(A=>c.jsx(r3,{day:A,teams:e},A.id))}),s<a.length&&c.jsxs(oe,{$variant:"secondary",onClick:()=>i(s+nE),style:{alignSelf:"center"},children:["Показати ще (",a.length-s,")"]})]})]})]})},h3=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},f3=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:l=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(T=>[T,n(T)])),m=(T,R)=>{var C;if(!r||o===0)return 0;const k=(C=ZC(r,T,R))==null?void 0:C.together;return k&&k.matches>=a?Ar(k)-l:0},w=T=>{const R=T.map(b=>b.length?b.reduce((ee,ge)=>ee+f.get(ge),0)/b.length:0),k=Math.max(...R)-Math.min(...R);if(!r||o===0)return k;const C=T.map(b=>{let ee=0;for(let ge=0;ge<b.length;ge++)for(let Ie=ge+1;Ie<b.length;Ie++)ee+=m(b[ge],b[Ie]);return ee});return k+o*(Math.max(...C)-Math.min(...C))},v=h3(i),S=T=>{const R=e.map(()=>[]);return T.forEach((k,C)=>{const b=Math.floor(C/h),ee=C%h;R[b%2===0?ee:h-1-ee].push(k)}),R},A=T=>{let R=w(T),k=!0;for(;k;){k=!1;for(let C=0;C<h;C++)for(let b=C+1;b<h;b++)for(let ee=0;ee<T[C].length;ee++)for(let ge=0;ge<T[b].length;ge++){[T[C][ee],T[b][ge]]=[T[b][ge],T[C][ee]];const Ie=w(T);Ie<R-1e-9?(R=Ie,k=!0):[T[C][ee],T[b][ge]]=[T[b][ge],T[C][ee]]}}return R},I=[...t].sort((T,R)=>f.get(R)-f.get(T)),_=[];for(let T=0;T<d;T++){const R=T===0?I:[...t].sort((C,b)=>f.get(b)+(v()-.5)*120-(f.get(C)+(v()-.5)*120)),k=S(R);_.push({teams:k,cost:A(k)})}const x=Math.min(..._.map(T=>T.cost)),j=_.filter(T=>T.cost<=x+8),$=j[Math.floor(v()*j.length)],N={},E={};$.teams.forEach((T,R)=>{E[e[R]]=T.length?Math.round(T.reduce((k,C)=>k+f.get(C),0)/T.length):0,T.forEach(k=>N[k]=e[R])});const y=Object.values(E);return{assignment:N,strength:E,spread:Math.max(...y)-Math.min(...y)}},mR=3,gR=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=i_(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<mR).map(([s,i])=>({teamId:s,players:i}))}},yR=t=>t.incompleteMatches===0&&t.thinTeams.length===0,p3=t=>Ei(t).map(e=>({day:e,report:gR(e)})).filter(({report:e})=>e.matches>0&&!yR(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),m3=(t,e)=>Ei(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),g3=Fn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,y3=D.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${g3} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,v3=D.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,x3=D.div`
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
`,_3=D.span`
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
`,oE=D.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,Um=D.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,w3=D.div`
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
`,I3=D.div`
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
`,E3=D.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,T3=D.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,aE=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,lE=D.button`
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
`,S3=D.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,A3=D(we)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,cE=()=>{const{id:t}=Kf(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:l,getPlayerStats:d}=nn(),{isAdmin:h,isLoading:f}=fs(),m=vi(),w=!!t,v=t?o(t):void 0;V.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[S,A]=V.useState(""),[I,_]=V.useState(new Date().toISOString().split("T")[0]),[x,j]=V.useState([]);V.useEffect(()=>{w&&v&&(A(v.name),_(v.date),j(v.playerTeamAssignments.map(B=>({playerId:B.playerId,teamId:B.teamId}))))},[w,v]);const $=B=>{var U;return((U=a.ratings[B])==null?void 0:U.rating)??Hn},N=!v||v.matches.length===0,[E,y]=V.useState(new Set),[T,R]=V.useState([]),[k,C]=V.useState(1);V.useEffect(()=>{v&&y(new Set(v.playerTeamAssignments.map(B=>B.playerId)))},[v]),V.useEffect(()=>{T.length===0&&n.length>0&&R(n.map(B=>B.id))},[n,T.length]);const b=(B,U)=>{const W=new Set(B);return W.has(U)?W.delete(U):W.add(U),W},ee=B=>{if(E.size<T.length){alert("Гравців менше, ніж команд");return}const{assignment:U}=f3(Array.from(E),T,$,l,{seed:B,baselineWinRate:QC(d())});C(B),j(Object.entries(U).map(([W,ue])=>({playerId:W,teamId:ue})))},ge=[...e].sort((B,U)=>$(U.id)-$(B.id)),Ie=new Set(x.map(B=>B.playerId)),Le=()=>{if(n.length===0)return;const B=e.find(U=>!Ie.has(U.id));if(!B){alert("Всі гравці вже додані");return}j([...x,{playerId:B.id,teamId:n[0].id}])},K=B=>{j(x.filter((U,W)=>W!==B))},J=(B,U)=>{if(x.some((Ze,et)=>et!==B&&Ze.playerId===U)){alert("Цей гравець вже доданий до іншої команди");return}const ue=[...x];ue[B].playerId=U,j(ue)},ce=(B,U)=>{const W=[...x];W[B].teamId=U,j(W)},de=async B=>{if(B.preventDefault(),!S.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(w&&t)await i(t,{name:S.trim(),date:I,playerTeamAssignments:x.map(U=>({playerId:U.playerId,teamId:U.teamId}))}),m(`/game-day/${t}`);else{const U=await s({name:S.trim(),date:I,playerTeamAssignments:x.map(W=>({playerId:W.playerId,teamId:W.teamId})),matches:[],isActive:!1});m(`/game-day/${U.id}`)}},fe=m3(r,t),Ne=()=>{if(!fe||x.length>0&&!window.confirm(`Замінити поточний склад складом з «${fe.name}»?`))return;const B=new Set(e.map(W=>W.id)),U=fe.playerTeamAssignments.filter(W=>B.has(W.playerId)).map(W=>{var ue;return{playerId:W.playerId,teamId:(ue=W.transfers)!=null&&ue.length?W.transfers[0].fromTeamId:W.teamId}});j(U),y(new Set(U.map(W=>W.playerId)))},De=n.map(B=>({team:B,size:x.filter(U=>U.teamId===B.id).length})),Z=De.filter(B=>B.size>0),le=x.length===0?[]:[...De.filter(B=>B.size===0&&Z.length>=2).map(B=>`«${B.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...De.filter(B=>B.size>0&&B.size<mR).map(B=>`У «${B.team.name}» лише ${B.size} ${B.size===1?"гравець":"гравці"}`)],be=n.map(B=>({team:B,players:x.map((U,W)=>({...U,index:W})).filter(U=>U.teamId===B.id)})),G=e.length-Ie.size,ve=e.length>0?x.length/e.length*100:0;return c.jsxs(an,{children:[c.jsx(To,{children:c.jsx(Ti,{style:{margin:0},children:w?"Склад і назва":"Новий ігровий день"})}),c.jsx(A3,{children:c.jsxs("form",{onSubmit:de,children:[c.jsxs(Ct,{children:[c.jsx(wt,{children:"Назва"}),c.jsx(Yr,{type:"text",value:S,onChange:B=>A(B.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Дата"}),c.jsx(Yr,{type:"date",value:I,onChange:B=>_(B.target.value)})]}),c.jsx(Ct,{children:c.jsxs(_a,{children:[c.jsxs("div",{style:{flex:1},children:[c.jsx(wt,{style:{margin:0},children:"👥 Гравці та команди"}),c.jsxs(Um,{children:["Додано: ",x.length," з ",e.length," гравців"]}),c.jsx(w3,{$percentage:ve})]}),c.jsxs(yn,{children:[fe&&c.jsx(oe,{type:"button",$variant:"secondary",onClick:Ne,title:`Скопіювати склад з «${fe.name}»`,children:"↺ Як минулого разу"}),c.jsx(oe,{type:"button",$variant:"secondary",onClick:Le,disabled:G===0,children:"+ Додати гравця"})]})]})}),N&&e.length>0&&n.length>=2&&c.jsxs(E3,{children:[c.jsx(T3,{children:"⚖️ Автоподіл за рейтингом"}),c.jsx(Um,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),c.jsx(aE,{children:ge.map(B=>c.jsxs(lE,{type:"button",$active:E.has(B.id),onClick:()=>y(b(E,B.id)),children:[E.has(B.id)?"✓ ":"",B.name,c.jsx("small",{children:$(B.id)})]},B.id))}),c.jsx(Um,{style:{margin:0},children:"Команди:"}),c.jsx(aE,{children:n.map(B=>c.jsx(lE,{type:"button",$color:B.color,$active:T.includes(B.id),onClick:()=>{const U=T.includes(B.id)?T.filter(W=>W!==B.id):n.filter(W=>W.id===B.id||T.includes(W.id)).map(W=>W.id);U.length>=2&&R(U)},children:B.name},B.id))}),c.jsxs(yn,{children:[c.jsxs(oe,{type:"button",onClick:()=>ee(k),disabled:E.size<2,children:["⚖️ Розподілити (",E.size,")"]}),c.jsx(oe,{type:"button",$variant:"secondary",onClick:()=>ee(k+1),disabled:E.size<2||x.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&c.jsx(oE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),be.map(({team:B,players:U})=>c.jsxs(v3,{children:[c.jsxs(x3,{$color:B.color,children:[B.name,c.jsx(_3,{children:U.length}),U.length>0&&c.jsxs(S3,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(U.reduce((W,ue)=>W+$(ue.playerId),0)/U.length)]})]}),U.length===0?c.jsx(oE,{children:"Немає гравців у цій команді"}):U.map(W=>c.jsxs(y3,{children:[c.jsx(Pn,{value:W.playerId,onChange:ue=>J(W.index,ue.target.value),style:{flex:2},children:e.map(ue=>{const Ze=Ie.has(ue.id)&&ue.id!==W.playerId;return c.jsxs("option",{value:ue.id,disabled:Ze,children:[ue.name,Ze?" (вже додано)":""]},ue.id)})}),c.jsx(Pn,{value:W.teamId,onChange:ue=>ce(W.index,ue.target.value),style:{flex:1},children:n.map(ue=>c.jsx("option",{value:ue.id,children:ue.name},ue.id))}),c.jsx(oe,{type:"button",$variant:"danger",$size:"sm",onClick:()=>K(W.index),children:"✕"})]},W.index))]},B.id)),le.length>0&&c.jsxs(I3,{role:"status",children:[c.jsx("strong",{children:"⚠️ Неповний склад"}),c.jsx("ul",{children:le.map(B=>c.jsx("li",{children:B},B))}),c.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),c.jsxs(yn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[c.jsx(oe,{type:"submit",children:w?"Зберегти зміни":"Створити ігровий день"}),c.jsx(oe,{type:"button",$variant:"ghost",onClick:()=>m(w?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},b3=1080,P3=1350,C3=D.div`
  width: ${b3}px;
  min-height: ${P3}px;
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
`,R3=D.div`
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
`,sc=D.div`
  background: #191919;
  border: 1px solid #42433d;
  border-radius: 28px;
  padding: 28px 32px;
`,Ad=D.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8a8a7c;
  margin-bottom: 16px;
`,uE=D.div`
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
`,k3=D.span`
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
`,j3=D.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`,Bm=D.div`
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
`,D3=D(sc)`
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
`,N3=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,$3=D.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #42433d;
`,V3=D.div`
  margin-top: auto;
  font-size: 20px;
  color: #8a8a7c;
  text-align: center;
`,vR=V.forwardRef(({gameDay:t,standings:e,dayStats:n,achievements:r,players:s},i)=>{const o=f=>{var m;return((m=s.find(w=>w.id===f))==null?void 0:m.name)??"?"},a=n.filter(f=>f.goals>0).sort((f,m)=>m.goals-f.goals||m.assists-f.assists).slice(0,5),l=n.filter(f=>f.assists>0).sort((f,m)=>m.assists-f.assists).slice(0,5),d=t.mvpPlayerId?n.find(f=>f.playerId===t.mvpPlayerId):void 0,h=e.filter(f=>f.matchesPlayed>0);return c.jsxs(C3,{ref:i,children:[c.jsxs(R3,{children:[c.jsxs("div",{children:[c.jsx("div",{className:"brand",children:"⚽ Futsal League"}),c.jsx("div",{className:"title",children:t.name}),c.jsx("div",{className:"date",children:new Date(t.date).toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),c.jsxs("div",{className:"matches",children:[c.jsx("b",{children:t.matches.length}),"матчів"]})]}),c.jsxs(sc,{children:[c.jsx(Ad,{children:"🏆 Таблиця дня"}),c.jsxs(uE,{$first:!1,style:{fontSize:20,color:"#8a8a7c",padding:"0 0 8px"},children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{className:"num",style:{fontSize:20},children:"І"}),c.jsx("span",{className:"num",style:{fontSize:20},children:"В-Н-П"}),c.jsx("span",{className:"pts",style:{fontSize:20},children:"О"})]}),h.map((f,m)=>c.jsxs(uE,{$first:m===0,children:[c.jsx("span",{children:m===0?"🥇":m===1?"🥈":m===2?"🥉":m+1}),c.jsx(k3,{$color:f.teamColor,children:f.teamName}),c.jsx("span",{className:"num",children:f.matchesPlayed}),c.jsxs("span",{className:"num",children:[f.wins,"-",f.draws,"-",f.losses]}),c.jsx("span",{className:"pts",children:f.points})]},f.teamId))]}),t.mvpPlayerId&&c.jsxs(D3,{children:[c.jsx("div",{className:"medal",children:"🏅"}),c.jsxs("div",{children:[c.jsx("div",{className:"label",children:"MVP дня"}),c.jsx("div",{className:"name",children:o(t.mvpPlayerId)}),d&&c.jsxs("div",{className:"meta",children:["⚽ ",d.goals," · 🅰️ ",d.assists," · ",d.wins,"В ",d.draws,"Н ",d.losses,"П"]})]})]}),c.jsxs(j3,{style:l.length===0?{gridTemplateColumns:"1fr"}:void 0,children:[c.jsxs(sc,{children:[c.jsx(Ad,{children:"⚽ Бомбардири"}),a.length===0&&c.jsx(Bm,{style:{color:"#8a8a7c"},children:"—"}),a.map(f=>c.jsxs(Bm,{children:[c.jsx("span",{children:o(f.playerId)}),c.jsx("b",{children:f.goals})]},f.playerId))]}),l.length>0&&c.jsxs(sc,{children:[c.jsx(Ad,{children:"🅰️ Асистенти"}),l.map(f=>c.jsxs(Bm,{children:[c.jsx("span",{children:o(f.playerId)}),c.jsx("b",{children:f.assists})]},f.playerId))]})]}),r.length>0&&c.jsxs(sc,{children:[c.jsx(Ad,{children:"🎖️ Досягнення дня"}),c.jsx(N3,{children:r.slice(0,8).map((f,m)=>c.jsxs($3,{children:[Sf[f.achievementId].icon," ",Sf[f.achievementId].title," — ",o(f.playerId)]},m))})]}),c.jsx(V3,{children:`${window.location.host}/futsal-league/`.replace(/\/$/,"")})]})});vR.displayName="ShareCard";function M3(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;const n=document.implementation.createHTMLDocument(),r=n.createElement("base"),s=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(s),e&&(r.href=e),s.href=t,s.href}const O3=(()=>{let t=0;const e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function Jr(t){const e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function Pf(t,e){const r=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return r?parseFloat(r.replace("px","")):0}function L3(t){const e=Pf(t,"border-left-width"),n=Pf(t,"border-right-width");return t.clientWidth+e+n}function F3(t){const e=Pf(t,"border-top-width"),n=Pf(t,"border-bottom-width");return t.clientHeight+e+n}function xR(t,e={}){const n=e.width||L3(t),r=e.height||F3(t);return{width:n,height:r}}function z3(){let t,e;try{e=process}catch{}const n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}const Tn=16384;function U3(t){(t.width>Tn||t.height>Tn)&&(t.width>Tn&&t.height>Tn?t.width>t.height?(t.height*=Tn/t.width,t.width=Tn):(t.width*=Tn/t.height,t.height=Tn):t.width>Tn?(t.height*=Tn/t.width,t.width=Tn):(t.width*=Tn/t.height,t.height=Tn))}function B3(t,e={}){return t.toBlob?new Promise(n=>{t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)}):new Promise(n=>{const r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),s=r.length,i=new Uint8Array(s);for(let o=0;o<s;o+=1)i[o]=r.charCodeAt(o);n(new Blob([i],{type:e.type?e.type:"image/png"}))})}function Cf(t){return new Promise((e,n)=>{const r=new Image;r.decode=()=>e(r),r.onload=()=>e(r),r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t})}async function G3(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function W3(t,e,n){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return s.setAttribute("width",`${e}`),s.setAttribute("height",`${n}`),s.setAttribute("viewBox",`0 0 ${e} ${n}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),s.appendChild(i),i.appendChild(t),G3(s)}const In=(t,e)=>{if(t instanceof e)return!0;const n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||In(n,e)};function H3(t){const e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function q3(t){return Jr(t).map(e=>{const n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return`${e}: ${n}${r?" !important":""};`}).join(" ")}function K3(t,e,n){const r=`.${t}:${e}`,s=n.cssText?H3(n):q3(n);return document.createTextNode(`${r}{${s}}`)}function dE(t,e,n){const r=window.getComputedStyle(t,n),s=r.getPropertyValue("content");if(s===""||s==="none")return;const i=O3();try{e.className=`${e.className} ${i}`}catch{return}const o=document.createElement("style");o.appendChild(K3(i,n,r)),e.appendChild(o)}function Q3(t,e){dE(t,e,":before"),dE(t,e,":after")}const hE="application/font-woff",fE="image/jpeg",Y3={woff:hE,woff2:hE,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:fE,jpeg:fE,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function J3(t){const e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function h_(t){const e=J3(t).toLowerCase();return Y3[e]||""}function X3(t){return t.split(/,/)[1]}function Fy(t){return t.search(/^(data:)/)!==-1}function Z3(t,e){return`data:${e};base64,${t}`}async function _R(t,e,n){const r=await fetch(t,e);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);const s=await r.blob();return new Promise((i,o)=>{const a=new FileReader;a.onerror=o,a.onloadend=()=>{try{i(n({res:r,result:a.result}))}catch(l){o(l)}},a.readAsDataURL(s)})}const Gm={};function e9(t,e,n){let r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?`[${e}]${r}`:r}async function f_(t,e,n){const r=e9(t,e,n.includeQueryParams);if(Gm[r]!=null)return Gm[r];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let s;try{const i=await _R(t,n.fetchRequestInit,({res:o,result:a})=>(e||(e=o.headers.get("Content-Type")||""),X3(a)));s=Z3(i,e)}catch(i){s=n.imagePlaceholder||"";let o=`Failed to fetch resource: ${t}`;i&&(o=typeof i=="string"?i:i.message),o&&console.warn(o)}return Gm[r]=s,s}async function t9(t){const e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):Cf(e)}async function n9(t,e){if(t.currentSrc){const i=document.createElement("canvas"),o=i.getContext("2d");i.width=t.clientWidth,i.height=t.clientHeight,o==null||o.drawImage(t,0,0,i.width,i.height);const a=i.toDataURL();return Cf(a)}const n=t.poster,r=h_(n),s=await f_(n,r,e);return Cf(s)}async function r9(t){var e;try{if(!((e=t==null?void 0:t.contentDocument)===null||e===void 0)&&e.body)return await Pp(t.contentDocument.body,{},!0)}catch{}return t.cloneNode(!1)}async function s9(t,e){return In(t,HTMLCanvasElement)?t9(t):In(t,HTMLVideoElement)?n9(t,e):In(t,HTMLIFrameElement)?r9(t):t.cloneNode(!1)}const i9=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT";async function o9(t,e,n){var r,s;let i=[];return i9(t)&&t.assignedNodes?i=Jr(t.assignedNodes()):In(t,HTMLIFrameElement)&&(!((r=t.contentDocument)===null||r===void 0)&&r.body)?i=Jr(t.contentDocument.body.childNodes):i=Jr(((s=t.shadowRoot)!==null&&s!==void 0?s:t).childNodes),i.length===0||In(t,HTMLVideoElement)||await i.reduce((o,a)=>o.then(()=>Pp(a,n)).then(l=>{l&&e.appendChild(l)}),Promise.resolve()),e}function a9(t,e){const n=e.style;if(!n)return;const r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):Jr(r).forEach(s=>{let i=r.getPropertyValue(s);s==="font-size"&&i.endsWith("px")&&(i=`${Math.floor(parseFloat(i.substring(0,i.length-2)))-.1}px`),In(t,HTMLIFrameElement)&&s==="display"&&i==="inline"&&(i="block"),s==="d"&&e.getAttribute("d")&&(i=`path(${e.getAttribute("d")})`),n.setProperty(s,i,r.getPropertyPriority(s))})}function l9(t,e){In(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),In(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function c9(t,e){if(In(t,HTMLSelectElement)){const n=e,r=Array.from(n.children).find(s=>t.value===s.getAttribute("value"));r&&r.setAttribute("selected","")}}function u9(t,e){return In(e,Element)&&(a9(t,e),Q3(t,e),l9(t,e),c9(t,e)),e}async function d9(t,e){const n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;const r={};for(let i=0;i<n.length;i++){const a=n[i].getAttribute("xlink:href");if(a){const l=t.querySelector(a),d=document.querySelector(a);!l&&d&&!r[a]&&(r[a]=await Pp(d,e,!0))}}const s=Object.values(r);if(s.length){const i="http://www.w3.org/1999/xhtml",o=document.createElementNS(i,"svg");o.setAttribute("xmlns",i),o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.style.display="none";const a=document.createElementNS(i,"defs");o.appendChild(a);for(let l=0;l<s.length;l++)a.appendChild(s[l]);t.appendChild(o)}return t}async function Pp(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(r=>s9(r,e)).then(r=>o9(t,r,e)).then(r=>u9(t,r)).then(r=>d9(r,e))}const wR=/url\((['"]?)([^'"]+?)\1\)/g,h9=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,f9=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function p9(t){const e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function m9(t){const e=[];return t.replace(wR,(n,r,s)=>(e.push(s),n)),e.filter(n=>!Fy(n))}async function g9(t,e,n,r,s){try{const i=n?M3(e,n):e,o=h_(e);let a;return s||(a=await f_(i,o,r)),t.replace(p9(e),`$1${a}$3`)}catch{}return t}function y9(t,{preferredFontFormat:e}){return e?t.replace(f9,n=>{for(;;){const[r,,s]=h9.exec(n)||[];if(!s)return"";if(s===e)return`src: ${r};`}}):t}function IR(t){return t.search(wR)!==-1}async function ER(t,e,n){if(!IR(t))return t;const r=y9(t,n);return m9(r).reduce((i,o)=>i.then(a=>g9(a,o,e,n)),Promise.resolve(r))}async function bd(t,e,n){var r;const s=(r=e.style)===null||r===void 0?void 0:r.getPropertyValue(t);if(s){const i=await ER(s,null,n);return e.style.setProperty(t,i,e.style.getPropertyPriority(t)),!0}return!1}async function v9(t,e){await bd("background",t,e)||await bd("background-image",t,e),await bd("mask",t,e)||await bd("mask-image",t,e)}async function x9(t,e){const n=In(t,HTMLImageElement);if(!(n&&!Fy(t.src))&&!(In(t,SVGImageElement)&&!Fy(t.href.baseVal)))return;const r=n?t.src:t.href.baseVal,s=await f_(r,h_(r),e);await new Promise((i,o)=>{t.onload=i,t.onerror=o;const a=t;a.decode&&(a.decode=i),a.loading==="lazy"&&(a.loading="eager"),n?(t.srcset="",t.src=s):t.href.baseVal=s})}async function _9(t,e){const r=Jr(t.childNodes).map(s=>TR(s,e));await Promise.all(r).then(()=>t)}async function TR(t,e){In(t,Element)&&(await v9(t,e),await x9(t,e),await _9(t,e))}function w9(t,e){const{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);const r=e.style;return r!=null&&Object.keys(r).forEach(s=>{n[s]=r[s]}),t}const pE={};async function mE(t){let e=pE[t];if(e!=null)return e;const r=await(await fetch(t)).text();return e={url:t,cssText:r},pE[t]=e,e}async function gE(t,e){let n=t.cssText;const r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async o=>{let a=o.replace(r,"$1");return a.startsWith("https://")||(a=new URL(a,t.url).href),_R(a,e.fetchRequestInit,({result:l})=>(n=n.replace(o,`url(${l})`),[o,l]))});return Promise.all(i).then(()=>n)}function yE(t){if(t==null)return[];const e=[],n=/(\/\*[\s\S]*?\*\/)/gi;let r=t.replace(n,"");const s=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){const l=s.exec(r);if(l===null)break;e.push(l[0])}r=r.replace(s,"");const i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",a=new RegExp(o,"gi");for(;;){let l=i.exec(r);if(l===null){if(l=a.exec(r),l===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;e.push(l[0])}return e}async function I9(t,e){const n=[],r=[];return t.forEach(s=>{if("cssRules"in s)try{Jr(s.cssRules||[]).forEach((i,o)=>{if(i.type===CSSRule.IMPORT_RULE){let a=o+1;const l=i.href,d=mE(l).then(h=>gE(h,e)).then(h=>yE(h).forEach(f=>{try{s.insertRule(f,f.startsWith("@import")?a+=1:s.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(h=>{console.error("Error loading remote css",h.toString())});r.push(d)}})}catch(i){const o=t.find(a=>a.href==null)||document.styleSheets[0];s.href!=null&&r.push(mE(s.href).then(a=>gE(a,e)).then(a=>yE(a).forEach(l=>{o.insertRule(l,s.cssRules.length)})).catch(a=>{console.error("Error loading remote stylesheet",a)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(t.forEach(s=>{if("cssRules"in s)try{Jr(s.cssRules||[]).forEach(i=>{n.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${s.href}`,i)}}),n))}function E9(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>IR(e.style.getPropertyValue("src")))}async function T9(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");const n=Jr(t.ownerDocument.styleSheets),r=await I9(n,e);return E9(r)}async function S9(t,e){const n=await T9(t,e);return(await Promise.all(n.map(s=>{const i=s.parentStyleSheet?s.parentStyleSheet.href:null;return ER(s.cssText,i,e)}))).join(`
`)}async function A9(t,e){const n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await S9(t,e);if(n){const r=document.createElement("style"),s=document.createTextNode(n);r.appendChild(s),t.firstChild?t.insertBefore(r,t.firstChild):t.appendChild(r)}}async function b9(t,e={}){const{width:n,height:r}=xR(t,e),s=await Pp(t,e,!0);return await A9(s,e),await TR(s,e),w9(s,e),await W3(s,n,r)}async function P9(t,e={}){const{width:n,height:r}=xR(t,e),s=await b9(t,e),i=await Cf(s),o=document.createElement("canvas"),a=o.getContext("2d"),l=e.pixelRatio||z3(),d=e.canvasWidth||n,h=e.canvasHeight||r;return o.width=d*l,o.height=h*l,e.skipAutoScale||U3(o),o.style.width=`${d}`,o.style.height=`${h}`,e.backgroundColor&&(a.fillStyle=e.backgroundColor,a.fillRect(0,0,o.width,o.height)),a.drawImage(i,0,0,o.width,o.height),o}async function C9(t,e={}){const n=await P9(t,e);return await B3(n)}let Wl=null;const R9=t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)}),k9=()=>Wl||(Wl=(async()=>{const t=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!t)return;const r=((await(await fetch(t.href)).text()).match(/@font-face\s*{[^}]*}/g)??[]).filter(i=>/U\+0000-00FF|U\+0400-045F|U\+0301/.test(i));return(await Promise.all(r.map(async i=>{var l;const o=(l=i.match(/url\((https:[^)]+)\)/))==null?void 0:l[1];if(!o)return i;const a=await R9(await(await fetch(o)).blob());return i.replace(o,a)}))).join(`
`)})().catch(t=>{console.warn("Could not embed web fonts",t),Wl=null}),Wl),j9=async(t,e,n)=>{var l;const r=await k9(),s=await C9(t,{pixelRatio:1,backgroundColor:"#0e100f",...r?{fontEmbedCSS:r}:{skipFonts:!0}});if(!s)throw new Error("Не вдалося створити зображення");const i=new File([s],e,{type:"image/png"});if((l=navigator.canShare)!=null&&l.call(navigator,{files:[i]}))try{return await navigator.share({files:[i],title:n}),"shared"}catch(d){if((d==null?void 0:d.name)==="AbortError")return"cancelled"}const o=URL.createObjectURL(s),a=document.createElement("a");return a.href=o,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"},p_=Fn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,D9=D.div`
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
`,N9=D.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,$9=D(we)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${p_} 0.3s ease;
`,V9=D.div`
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
`,M9=D.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,vE=D.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,O9=Fn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,L9=D.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${O9} 1.2s ease-in-out infinite;
`,F9=D(ln)`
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
`,z9=D.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,U9=D.div`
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
`,B9=D.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,G9=D.div`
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
`,W9=D.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,H9=D.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,xE=D.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,q9=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,K9=D.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,_E=D.input`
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
`,wE=D.div`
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
`,Q9=D.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;

  @media (max-width: 600px) {
    > button:first-child {
      flex-basis: 100%;
    }
    > button:not(:first-child) {
      flex: 1 1 calc(50% - 4px);
    }
  }
`,Y9=D.div`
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
  animation: ${p_} 0.2s ease;
`,J9=D(we)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${p_} 0.3s ease;
`,X9=D.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,Z9=D(we)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,ez=D.table`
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
`,tz=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,nz=()=>{const{id:t}=Kf(),e=vi(),{isAdmin:n}=fs(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:l,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:w}=nn(),[v,S]=V.useState(!1),[A,I]=V.useState(!1),[_,x]=V.useState(null),[j,$]=V.useState(""),[N,E]=V.useState(""),[y,T]=V.useState("0"),[R,k]=V.useState("0"),[C,b]=V.useState([]),[ee,ge]=V.useState(null),Ie=V.useRef(null),[Le,K]=V.useState(!1),[J,ce]=V.useState(""),[de,fe]=V.useState(""),[Ne,De]=V.useState(""),Z=r(t||"");if(V.useEffect(()=>{s.length>=2&&!j&&!N&&($(s[0].id),E(s[1].id))},[s,j,N]),V.useEffect(()=>{if(j&&j===N){const F=s.find(te=>te.id!==j);F&&E(F.id)}},[j,N,s]),V.useEffect(()=>{if(J&&Z){const F=Z.playerTeamAssignments.find(te=>te.playerId===J);F&&(fe(F.teamId),Ne===F.teamId&&De(""))}},[J,Z,Ne]),!Z)return c.jsx(an,{children:c.jsxs(we,{$variant:"glow",children:[c.jsx(en,{children:c.jsx("p",{children:"Ігровий день не знайдено"})}),c.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:c.jsx(oe,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const le=d(Z.id),be=F=>{var te;return((te=s.find(pe=>pe.id===F))==null?void 0:te.name)||"?"},G=F=>{var te;return((te=s.find(pe=>pe.id===F))==null?void 0:te.color)||"#8a8a7c"},ve=F=>{var te;return((te=i.find(pe=>pe.id===F))==null?void 0:te.name)||"?"},B=F=>{const te=ee??Number.MAX_SAFE_INTEGER;return Z.playerTeamAssignments.filter(pe=>s_(Z,pe.playerId,te)===F).map(pe=>i.find(xe=>xe.id===pe.playerId)).filter(pe=>!!pe)},U=()=>s.filter(F=>F.id!==j),W=()=>s.filter(F=>F.id!==de),ue=F=>{const te=parseInt(F,10);return isNaN(te)?0:Math.max(0,te)},Ze=F=>C.filter(te=>te.teamId===F).length,et=ue(y),St=ue(R),We=Ze(j),He=Ze(N),Fe=We>et,Dt=He>St,Si=Fe||Dt,Nu=F=>{const te=B(F);if(te.length===0){alert("У цій команді немає гравців");return}b([...C,{playerId:te[0].id,teamId:F,assistPlayerId:""}])},$u=F=>{b(C.filter((te,pe)=>pe!==F))},Vu=(F,te,pe)=>{b(C.map((xe,gr)=>{if(gr!==F)return xe;const Un={...xe,[te]:pe};return Un.assistPlayerId===Un.playerId&&(Un.assistPlayerId=""),Un}))},ms=()=>{T("0"),k("0"),b([]),S(!1),x(null),ge(null),s.length>=2&&($(s[0].id),E(s[1].id))},Mu=async()=>{if(j===N){alert("Виберіть різні команди");return}if(Si){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const F=C.map(te=>({id:ks(),playerId:te.playerId,teamId:te.teamId,...te.assistPlayerId?{assistPlayerId:te.assistPlayerId}:{},...te.minute?{minute:te.minute}:{}}));_?await a(Z.id,_,{team1Id:j,team2Id:N,score1:et,score2:St,goals:F}):await o(Z.id,{team1Id:j,team2Id:N,score1:et,score2:St,goals:F,timestamp:Date.now()}),ms()},Ou=F=>{x(F.id),$(F.team1Id),E(F.team2Id),T(F.score1.toString()),k(F.score2.toString()),ge(F.timestamp),b(F.goals.map(te=>({playerId:te.playerId,teamId:te.teamId,assistPlayerId:te.assistPlayerId||"",minute:te.minute}))),S(!0)},xl=()=>{ms()},Rp=async()=>{if(!J||!de||!Ne){alert("Заповніть всі поля");return}if(de===Ne){alert("Виберіть різні команди");return}await h(Z.id,J,de,Ne),I(!1),ce(""),fe(""),De("")},kp=F=>{const te=new Map;return F.forEach(pe=>{const xe=`${pe.playerId}|${pe.assistPlayerId||""}`,gr=te.get(xe)??{playerId:pe.playerId,assistPlayerId:pe.assistPlayerId,count:0,minutes:[]};gr.count++,pe.minute&&gr.minutes.push(pe.minute),te.set(xe,gr)}),Array.from(te.values())},So=a_(Z),Lu=new Map(So.map(F=>[F.playerId,F])),pr=A5(Z),mr=Z.mvpPlayerId?Lu.get(Z.mvpPlayerId):void 0,Ao=F=>f(Z.id,{mvpPlayerId:F}),Ht=gR(Z),bo=w.filter(F=>F.gameDayId===Z.id),Po=async()=>{if(Ie.current){K(!0);try{await j9(Ie.current,`futsal-${Z.date}.png`,Z.name)}catch(F){console.error("Share failed:",F),alert("Не вдалося створити картинку")}finally{K(!1)}}};return c.jsxs(an,{children:[c.jsxs(z9,{children:[c.jsx(xh,{style:{margin:0},children:"Ігровий день"}),c.jsx(Ti,{style:{margin:0},children:Ly(Z.date)}),c.jsxs(U9,{children:[cR(Z.date),Z.name&&Z.name!==Ly(Z.date)&&c.jsx("span",{className:"tag",children:Z.name})]}),c.jsxs(Q9,{children:[n&&c.jsx(oe,{onClick:()=>e(`/game-day/${Z.id}/live`),children:Z.liveMatch?"До матчу наживо":"Записати матч"}),Z.matches.length>0&&c.jsx(oe,{$variant:"secondary",onClick:Po,disabled:Le,children:Le?"Готуємо картинку…":"Поділитися"}),n&&c.jsxs(c.Fragment,{children:[c.jsx(oe,{$variant:"secondary",onClick:()=>I(!0),children:"Трансфер"}),c.jsx(oe,{$variant:"secondary",onClick:()=>e(`/game-day/${Z.id}/edit`),children:"Склад і назва"}),c.jsx(oe,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${Z.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(Z.id),e("/"))},children:"Видалити день"})]})]})]}),Z.liveMatch&&c.jsxs(F9,{to:`/game-day/${Z.id}/live`,children:[c.jsxs("span",{children:[c.jsx(L9,{})," Наживо: ",be(Z.liveMatch.team1Id)," ",c.jsxs("strong",{children:[Z.liveMatch.score1,":",Z.liveMatch.score2]})," ",be(Z.liveMatch.team2Id)]}),c.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),Ht.matches>0&&!yR(Ht)&&c.jsxs(G9,{role:"status",children:[c.jsxs("div",{children:[c.jsx("strong",{children:"⚠️ Неповний склад."})," ",Ht.incompleteMatches>0&&c.jsxs(c.Fragment,{children:["У ",Ht.incompleteMatches," з ",Ht.matches," матчів не записано жодного гравця"," ",Ht.missingTeamIds.map(F=>`«${be(F)}»`).join(", "),"."," "]}),Ht.thinTeams.length>0&&c.jsxs(c.Fragment,{children:["Мало гравців у"," ",Ht.thinTeams.map(F=>`«${be(F.teamId)}» (${F.players})`).join(", "),"."," "]}),c.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&c.jsx(oe,{$size:"sm",onClick:()=>e(`/game-day/${Z.id}/edit`),children:"✏️ Доповнити склад"})]}),c.jsx(Z9,{children:le.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Немає даних"}),c.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):c.jsxs(ez,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{className:"rank",children:"#"}),c.jsx("th",{className:"team",children:"Команда"}),c.jsx("th",{title:"Ігри",children:"І"}),c.jsx("th",{title:"Перемоги",children:"В"}),c.jsx("th",{title:"Нічиї",children:"Н"}),c.jsx("th",{title:"Поразки",children:"П"}),c.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),c.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),c.jsx("th",{title:"Очки",children:"О"})]})}),c.jsx("tbody",{children:le.map((F,te)=>c.jsxs("tr",{className:te===0&&F.matchesPlayed>0?"leader":void 0,children:[c.jsx("td",{className:"rank",children:te===0&&F.matchesPlayed>0?"👑":te+1}),c.jsxs("td",{className:"team",children:[c.jsx(tz,{$color:F.teamColor}),F.teamName]}),c.jsx("td",{children:F.matchesPlayed}),c.jsx("td",{className:"win",children:F.wins}),c.jsx("td",{children:F.draws}),c.jsx("td",{className:"loss",children:F.losses}),c.jsxs("td",{className:"goals",children:[F.goalsFor,"–",F.goalsAgainst]}),c.jsx("td",{children:F.goalDifference>0?`+${F.goalDifference}`:F.goalDifference}),c.jsx("td",{className:"points",children:F.points})]},F.teamId))})]})}),Z.matches.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"MVP дня"}),c.jsxs(W9,{children:[c.jsx("div",{style:{flex:1,minWidth:"200px"},children:Z.mvpPlayerId?c.jsxs(c.Fragment,{children:[c.jsx(H9,{children:ve(Z.mvpPlayerId)}),mr&&c.jsxs(xE,{children:["⚽ ",mr.goals," · 🅰️ ",mr.assists," · ",mr.wins,"В ",mr.draws,"Н ",mr.losses,"П"]})]}):c.jsxs(xE,{children:["Ще не обрано",pr&&c.jsxs(c.Fragment,{children:[" · за статистикою кандидат: ",c.jsx("strong",{children:ve(pr)})]})]})}),n&&c.jsxs(yn,{children:[c.jsxs(Pn,{"aria-label":"MVP дня",value:Z.mvpPlayerId||"",onChange:F=>Ao(F.target.value),style:{minWidth:"200px"},children:[c.jsx("option",{value:"",children:"— не обрано —"}),So.map(F=>c.jsxs("option",{value:F.playerId,children:[ve(F.playerId)," (⚽",F.goals," 🅰️",F.assists," · ",F.points," оч.)"]},F.playerId))]}),!Z.mvpPlayerId&&pr&&c.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Ao(pr),children:"Обрати кандидата"})]})]})]}),bo.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Досягнення дня"}),c.jsx(q9,{children:bo.map((F,te)=>{const pe=Sf[F.achievementId];return c.jsxs(K9,{title:pe.description,children:[pe.icon," ",pe.title," — ",ve(F.playerId)]},te)})})]}),c.jsxs(we,{children:[c.jsxs(_a,{style:{marginBottom:"20px"},children:[c.jsx(Ge,{style:{margin:0,flex:1},children:"Матчі"}),n&&!v&&c.jsx(oe,{$variant:"secondary",onClick:()=>S(!0),children:"+ Додати матч вручну"})]}),n&&v&&c.jsxs($9,{children:[c.jsx(Ge,{style:{fontSize:"16px",marginBottom:"20px"},children:_?"✏️ Редагування матчу":"🆕 Новий матч"}),c.jsxs(_a,{style:{marginBottom:"20px"},children:[c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsx(wt,{children:"Команда 1"}),c.jsx(Pn,{value:j,onChange:F=>$(F.target.value),children:s.map(F=>c.jsx("option",{value:F.id,children:F.name},F.id))})]}),c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsx(wt,{children:"Команда 2"}),c.jsx(Pn,{value:N,onChange:F=>E(F.target.value),children:U().map(F=>c.jsx("option",{value:F.id,children:F.name},F.id))})]})]}),c.jsxs(_a,{style:{marginBottom:"20px"},children:[c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsxs(wt,{children:["Рахунок ",be(j)]}),c.jsx(_E,{type:"text",inputMode:"numeric",value:y,onChange:F=>{const te=F.target.value;(te===""||/^\d+$/.test(te))&&T(te)},onBlur:()=>{y===""&&T("0")}}),Fe&&c.jsxs(wE,{children:["Голів (",We,") більше ніж рахунок (",et,")"]})]}),c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsxs(wt,{children:["Рахунок ",be(N)]}),c.jsx(_E,{type:"text",inputMode:"numeric",value:R,onChange:F=>{const te=F.target.value;(te===""||/^\d+$/.test(te))&&k(te)},onBlur:()=>{R===""&&k("0")}}),Dt&&c.jsxs(wE,{children:["Голів (",He,") більше ніж рахунок (",St,")"]})]})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Голи та асисти (необов'язково)"}),c.jsxs(yn,{children:[c.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Nu(j),children:["⚽ + ",be(j)]}),c.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Nu(N),children:["⚽ + ",be(N)]})]})]}),C.map((F,te)=>{const pe=B(F.teamId);return c.jsxs(V9,{children:[c.jsx(u_,{$color:G(F.teamId),children:be(F.teamId)}),c.jsx(Pn,{"aria-label":"Автор голу",value:F.playerId,onChange:xe=>Vu(te,"playerId",xe.target.value),style:{flex:1,minWidth:"140px"},children:pe.map(xe=>c.jsxs("option",{value:xe.id,children:["⚽ ",xe.name]},xe.id))}),c.jsx(M9,{children:"пас"}),c.jsxs(Pn,{"aria-label":"Асистент",value:F.assistPlayerId,onChange:xe=>Vu(te,"assistPlayerId",xe.target.value),style:{flex:1,minWidth:"140px"},children:[c.jsx("option",{value:"",children:"— без асиста —"}),pe.filter(xe=>xe.id!==F.playerId).map(xe=>c.jsxs("option",{value:xe.id,children:["🅰️ ",xe.name]},xe.id))]}),c.jsx(X9,{children:c.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>$u(te),children:"✕"})})]},te)}),c.jsxs(yn,{style:{marginTop:"20px"},children:[c.jsx(oe,{onClick:Mu,disabled:Si,children:_?"✓ Зберегти":"+ Додати"}),c.jsx(oe,{$variant:"ghost",onClick:xl,children:"Скасувати"})]})]}),Z.matches.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Ще немає матчів"}),c.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):c.jsx(pR,{children:Z.matches.map((F,te)=>c.jsxs(fR,{match:F,team1:s.find(pe=>pe.id===F.team1Id),team2:s.find(pe=>pe.id===F.team2Id),caption:`Матч ${te+1} · ${new Date(F.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[F.goals.length>0&&c.jsx(D9,{children:kp(F.goals).map((pe,xe,gr)=>c.jsxs(N9,{children:[ve(pe.playerId),pe.count>1&&` ×${pe.count}`,pe.assistPlayerId&&c.jsxs(vE,{children:[" (пас: ",ve(pe.assistPlayerId),")"]}),pe.minutes.length>0&&c.jsxs(vE,{children:[" ",pe.minutes.map(Un=>`${Un}'`).join(", ")]}),xe<gr.length-1&&", "]},xe))}),n&&c.jsxs(B9,{children:[c.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Ou(F),disabled:_===F.id,children:"Редагувати"}),c.jsx(oe,{$variant:"danger",$size:"sm",onClick:async()=>{window.confirm("Видалити цей матч?")&&await l(Z.id,F.id)},children:"Видалити"})]})]},F.id))})]}),Z.matches.length>0&&c.jsx("div",{style:{position:"fixed",left:-2e4,top:0,pointerEvents:"none"},"aria-hidden":"true",children:c.jsx(vR,{ref:Ie,gameDay:Z,standings:le,dayStats:So,achievements:bo,players:i,teams:s})}),n&&A&&c.jsx(Y9,{onClick:()=>I(!1),children:c.jsxs(J9,{onClick:F=>F.stopPropagation(),children:[c.jsx(Ge,{children:"Трансфер гравця"}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Гравець"}),c.jsxs(Pn,{value:J,onChange:F=>ce(F.target.value),children:[c.jsx("option",{value:"",children:"Виберіть гравця"}),Z.playerTeamAssignments.map(F=>{const te=i.find(xe=>xe.id===F.playerId),pe=s.find(xe=>xe.id===F.teamId);return c.jsxs("option",{value:F.playerId,children:[te==null?void 0:te.name," (",pe==null?void 0:pe.name,")"]},F.playerId)})]})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"З команди"}),c.jsx(Pn,{value:de,disabled:!0,style:{opacity:.7},children:c.jsx("option",{value:"",children:de?be(de):"Автоматично"})})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"До команди"}),c.jsxs(Pn,{value:Ne,onChange:F=>De(F.target.value),disabled:!de,children:[c.jsx("option",{value:"",children:"Виберіть команду"}),W().map(F=>c.jsx("option",{value:F.id,children:F.name},F.id))]})]}),c.jsxs(yn,{children:[c.jsx(oe,{onClick:Rp,disabled:!Ne,children:"✓ Трансфер"}),c.jsx(oe,{$variant:"ghost",onClick:()=>I(!1),children:"Скасувати"})]})]})})]})},rz=D(ln)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,ai=({playerId:t,children:e})=>c.jsx(rz,{to:`/players/${t}`,children:e}),sz=Fn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,iz=D(we)`
  animation: ${sz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,oz=D.div`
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
`,az=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,lz=D.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,cz=D.span`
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
`,uz=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,dz=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=nn(),{isAdmin:s}=fs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState(null),[f,m]=V.useState(""),w=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),l(""),o(!1)},v=(_,x)=>{h(_),m(x)},S=async _=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(_,{name:f.trim()}),h(null),m("")},A=async _=>{window.confirm("Видалити цього гравця?")&&await r(_)},I=_=>_.split(" ").map(x=>x[0]).join("").slice(0,2);return c.jsxs(an,{children:[c.jsxs(To,{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsx(Ti,{style:{margin:0},children:"Гравці"}),c.jsx(cz,{children:t.length})]}),s&&c.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&c.jsxs(iz,{children:[c.jsx(Ge,{children:"Новий гравець"}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Імʼя гравця"}),c.jsx(Yr,{type:"text",value:a,onChange:_=>l(_.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:_=>_.key==="Enter"&&w(),autoFocus:!0})]}),c.jsxs(yn,{children:[c.jsx(oe,{onClick:w,children:"Додати"}),c.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),c.jsx(we,{children:t.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Ще немає гравців"}),c.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{style:{width:"50px"},children:"#"}),c.jsx(_e,{children:"Гравець"}),s&&c.jsx(_e,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map((_,x)=>c.jsxs(Eo,{children:[c.jsx(me,{children:c.jsx(uz,{children:x+1})}),c.jsx(me,{children:d===_.id?c.jsx(Yr,{type:"text",value:f,onChange:j=>m(j.target.value),onKeyPress:j=>j.key==="Enter"&&S(_.id),autoFocus:!0,style:{maxWidth:"300px"}}):c.jsxs(az,{children:[c.jsx(oz,{children:I(_.name)}),c.jsx(lz,{children:c.jsx(ai,{playerId:_.id,children:_.name})})]})}),s&&c.jsx(me,{style:{textAlign:"right"},children:c.jsx(yn,{style:{justifyContent:"flex-end"},children:d===_.id?c.jsxs(c.Fragment,{children:[c.jsx(oe,{$size:"sm",onClick:()=>S(_.id),children:"✓ Зберегти"}),c.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):c.jsxs(c.Fragment,{children:[c.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>v(_.id,_.name),children:"✎"}),c.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>A(_.id),children:"✕"})]})})})]},_.id))})]})})})]})},hz=Fn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,fz=D(we)`
  animation: ${hz} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,pz=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,IE=D.input`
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
`,mz=D.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,gz=D.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,yz=D.span`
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
`,vz=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,xz=D.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,_z=D.button`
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
`,wz=O5.map(t=>t.hex),Iz=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=nn(),{isAdmin:s}=fs(),[i,o]=V.useState(!1),[a,l]=V.useState(""),[d,h]=V.useState(xt.blue),[f,m]=V.useState(null),[w,v]=V.useState(""),[S,A]=V.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),l(""),h(xt.blue),o(!1)},_=($,N,E)=>{m($),v(N),A(E)},x=async $=>{if(!w.trim()){alert("Введіть назву команди");return}await n($,{name:w.trim(),color:S}),m(null),v(""),A("")},j=async $=>{window.confirm("Видалити цю команду?")&&await r($)};return c.jsxs(an,{children:[c.jsxs(To,{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsx(Ti,{style:{margin:0},children:"Команди"}),c.jsx(yz,{children:t.length})]}),s&&c.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&c.jsxs(fz,{children:[c.jsx(Ge,{children:"Нова команда"}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Назва команди"}),c.jsx(Yr,{type:"text",value:a,onChange:$=>l($.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Колір команди"}),c.jsxs(pz,{children:[c.jsx(IE,{type:"color",value:d,onChange:$=>h($.target.value)}),c.jsx(mz,{$color:d,children:a||"Нова команда"})]}),c.jsx(xz,{children:wz.map($=>c.jsx(_z,{$color:$,$isSelected:d===$,onClick:()=>h($),type:"button"},$))})]}),c.jsxs(yn,{children:[c.jsx(oe,{onClick:I,children:"Створити команду"}),c.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),c.jsx(we,{children:t.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Ще немає команд"}),c.jsx("p",{children:"Створіть команди для проведення матчів"})]}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{style:{width:"50px"},children:"#"}),c.jsx(_e,{children:"Команда"}),s&&c.jsx(_e,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map(($,N)=>c.jsxs(Eo,{children:[c.jsx(me,{children:c.jsx(vz,{children:N+1})}),c.jsx(me,{children:f===$.id?c.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[c.jsx(Yr,{type:"text",value:w,onChange:E=>v(E.target.value),style:{maxWidth:"200px"}}),c.jsx(IE,{type:"color",value:S,onChange:E=>A(E.target.value),style:{width:"48px",height:"40px"}})]}):c.jsx(gz,{$color:$.color,children:$.name})}),s&&c.jsx(me,{style:{textAlign:"right"},children:c.jsx(yn,{style:{justifyContent:"flex-end"},children:f===$.id?c.jsxs(c.Fragment,{children:[c.jsx(oe,{$size:"sm",onClick:()=>x($.id),children:"✓ Зберегти"}),c.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):c.jsxs(c.Fragment,{children:[c.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>_($.id,$.name,$.color),children:"✎"}),c.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>j($.id),children:"✕"})]})})})]},$.id))})]})})})]})},Ez=D.label`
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
`,EE=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),m_=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=nn();if(t.length===0)return null;const r=t.find(s=>s.id===e);return c.jsxs(Ez,{title:r?`${EE(r.startDate)} — ${EE(r.endDate)}`:"Уся історія",children:["📅 Сезон",c.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[c.jsx("option",{value:"",children:"Весь час"}),t.map(s=>c.jsx("option",{value:s.id,children:s.name},s.id))]})]})},Tz=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,Sz=D.div`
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
`,Az=({awards:t,title:e,playerName:n})=>t.length===0?null:c.jsxs(we,{children:[c.jsx(Ge,{children:e}),c.jsx(Tz,{children:t.map(r=>c.jsxs(Sz,{children:[c.jsxs("div",{className:"head",children:[c.jsx("span",{className:"icon",children:r.icon}),r.title]}),c.jsx("div",{className:"names",children:r.winners.map((s,i)=>c.jsxs(sn.Fragment,{children:[i>0&&", ",s.map((o,a)=>c.jsxs(sn.Fragment,{children:[a>0&&" + ",c.jsx(ai,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),c.jsx("div",{className:"value",children:r.value})]},r.id))})]}),zy=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,Uo=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},TE=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},bz=(t,e,n,r)=>{const s=e.filter(x=>x.totalMatches>0);if(s.length===0)return[];const i=[],o=x=>x.map(j=>[j.playerId]),a=Uo(s,x=>x.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${TE(a[0].totalGoals,"гол","голи","голів")}`});const l=Uo(s,x=>x.totalAssists);l.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(l),value:`${l[0].totalAssists} ${TE(l[0].totalAssists,"асист","асисти","асистів")}`});const d=Uo(s,x=>x.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(x=>x.totalMatches)),f=s.filter(x=>x.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=Uo(f,x=>x.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const w=Uo(s,x=>x.gameDaysPlayed);w.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(w),value:`${w[0].gameDaysPlayed} з ${t.filter(x=>x.matches.length>0).length} днів`});const v=Uo(s,x=>x.cleanSheets);v.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(v),value:`${v[0].cleanSheets} сухих матчів`});const[S]=eR(n,5);S&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[S.a,S.b]],value:`${Math.round(Ar(S.record)*100)}% перемог разом (${S.record.matches} матчів)`});const A=new Set(t.map(x=>x.id));let I=0,_=[];return Object.entries(r.history).forEach(([x,j])=>{const $=j.findIndex(T=>A.has(T.gameDayId));if($<0)return;let N=$;j.forEach((T,R)=>A.has(T.gameDayId)&&(N=R));const E=$>0?j[$-1].rating:Hn,y=j[N].rating-E;y>I?(I=y,_=[x]):y===I&&y>0&&_.push(x)}),_.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:_.map(x=>[x]),value:`+${I} рейтингу`}),i},g_=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=nn(),i=n.find(h=>h.id===r)??null,o=V.useMemo(()=>zy(t,i),[t,i]),a=V.useMemo(()=>KC(e,o),[e,o]),l=V.useMemo(()=>i?JC(o):s,[i,o,s]),d=V.useMemo(()=>XC(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:l,careerElo:s,chemistry:d}},Pz=Fn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,Cz=D.div`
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
`,Rz=D.span`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 700;
  font-size: 13px;
  
  ${({$rank:t,theme:e})=>t===1?`
      background: linear-gradient(135deg, #fbbf24 0%, #ffc933 100%);
      color: #78350f;
    `:t===2?`
      background: linear-gradient(135deg, #d1d5db 0%, #9ca3af 100%);
      color: #1f2937;
    `:t===3?`
      background: linear-gradient(135deg, #d97706 0%, #b45309 100%);
      color: #0e100f;
    `:`
      background: ${e.colors.backgroundSecondary};
      color: ${e.colors.text.secondary};
    `}
`,kz=D.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,jz=D.div`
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
  
  ${({$rank:t})=>t===1&&pn`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${Pz} 2s ease-in-out infinite;
  `}
`,Dz=D.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,Nz=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Bo=D.div`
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
`,SE=D.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,$z=D.div`
  display: flex;
  overflow-x: auto;
  scrollbar-width: none;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Pd=D.button`
  padding: 10px 20px;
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
`,Vz=D.div`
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
`,Mz=D.div`
  display: flex;
  gap: 8px;
  font-size: 12px;
  font-weight: 600;
`,Wm=D.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,Cd=D.span`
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
`,Oz=()=>{const{teams:t,players:e}=nn(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=g_(),l=V.useMemo(()=>bz(r,s,a,o),[r,s,a,o]),d=y=>{var T;return((T=e.find(R=>R.id===y))==null?void 0:T.name)??"?"},[h,f]=V.useState("rating"),m=y=>i.ratings[y],w=y=>{var T;return((T=t.find(R=>R.id===y))==null?void 0:T.name)||"?"},v=y=>{var T;return((T=t.find(R=>R.id===y))==null?void 0:T.color)||"#8a8a7c"},S=s.filter(y=>y.totalMatches>0||y.totalGoals>0),A=h==="rating"?[...S].sort((y,T)=>{var R,k;return(((R=m(T.playerId))==null?void 0:R.rating)??0)-(((k=m(y.playerId))==null?void 0:k.rating)??0)}):S,I=y=>y.split(" ").map(T=>T[0]).join("").slice(0,2),_=S.reduce((y,T)=>y+T.totalGoals,0),x=S.reduce((y,T)=>y+T.totalAssists,0),j=S.reduce((y,T)=>y+T.totalMatches,0),$=S.length,N=S.length>0?Math.round(S.reduce((y,T)=>y+T.winRate,0)/S.length):0,E=S.reduce((y,T)=>y+T.cleanSheets,0);return c.jsxs(an,{children:[c.jsxs(To,{children:[c.jsx(Ti,{style:{margin:0},children:"Статистика гравців"}),c.jsx(m_,{})]}),c.jsx(Az,{awards:l,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),S.length>0&&c.jsxs(Nz,{children:[c.jsxs(Bo,{$variant:"primary",children:[c.jsx("div",{className:"stat-value",children:_}),c.jsx("div",{className:"stat-label",children:"Голів"})]}),c.jsxs(Bo,{children:[c.jsx("div",{className:"stat-value",children:x}),c.jsx("div",{className:"stat-label",children:"Асистів"})]}),c.jsxs(Bo,{children:[c.jsx("div",{className:"stat-value",children:j}),c.jsx("div",{className:"stat-label",children:"Ігор"})]}),c.jsxs(Bo,{children:[c.jsx("div",{className:"stat-value",children:$}),c.jsx("div",{className:"stat-label",children:"Гравців"})]}),c.jsxs(Bo,{children:[c.jsxs("div",{className:"stat-value",children:[N,"%"]}),c.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),c.jsxs(Bo,{children:[c.jsx("div",{className:"stat-value",children:E}),c.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),c.jsxs(we,{children:[c.jsxs($z,{children:[c.jsx(Pd,{$active:h==="rating",onClick:()=>f("rating"),children:"⭐ Рейтинг"}),c.jsx(Pd,{$active:h==="goals",onClick:()=>f("goals"),children:"⚽ Голи"}),c.jsx(Pd,{$active:h==="results",onClick:()=>f("results"),children:"🏆 Результати"}),c.jsx(Pd,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:"📊 Коефіцієнти"})]}),S.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Ще немає статистики"}),c.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{style:{width:"50px"},children:"#"}),c.jsx(_e,{children:"Гравець"}),h==="rating"&&c.jsxs(c.Fragment,{children:[c.jsx(_e,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"⭐ Рейтинг"}),c.jsx(_e,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),c.jsx(_e,{style:{textAlign:"center"},children:"Пік"}),c.jsx(_e,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&c.jsxs(c.Fragment,{children:[c.jsx(_e,{style:{textAlign:"center"},children:"⚽ Голи"}),c.jsx(_e,{style:{textAlign:"center"},children:"🅰️ Асисти"}),c.jsx(_e,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),c.jsx(_e,{style:{textAlign:"center"},children:"Ігор"}),c.jsx(_e,{style:{textAlign:"center"},children:"Голів/гра"}),c.jsx(_e,{children:"По командах"})]}),h==="results"&&c.jsxs(c.Fragment,{children:[c.jsx(_e,{style:{textAlign:"center"},children:"В/Н/П"}),c.jsx(_e,{style:{textAlign:"center"},children:"Вінрейт"}),c.jsx(_e,{style:{textAlign:"center"},children:"Очки"}),c.jsx(_e,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&c.jsxs(c.Fragment,{children:[c.jsx(_e,{style:{textAlign:"center"},children:"Г/гра"}),c.jsx(_e,{style:{textAlign:"center"},children:"Г/день"}),c.jsx(_e,{style:{textAlign:"center"},children:"Оч/гра"}),c.jsx(_e,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),c.jsx("tbody",{children:A.map((y,T)=>c.jsxs(Eo,{children:[c.jsx(me,{children:c.jsx(Rz,{$rank:T+1,children:T+1})}),c.jsx(me,{children:c.jsxs(kz,{children:[c.jsx(jz,{$rank:T+1,children:I(y.playerName)}),c.jsxs("div",{children:[c.jsx(Dz,{children:c.jsx(ai,{playerId:y.playerId,children:y.playerName})}),c.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[y.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const R=m(y.playerId);return R?c.jsxs(c.Fragment,{children:[c.jsxs(me,{style:{textAlign:"center"},children:[c.jsx(Bn,{$variant:"goals",children:R.rating}),R.provisional&&c.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"калібрування"})]}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$size:"sm",$variant:R.lastChange>0?"wins":R.lastChange<0?"losses":"default",children:R.lastChange>0?`▲ ${R.lastChange}`:R.lastChange<0?`▼ ${-R.lastChange}`:"—"})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$size:"sm",children:R.peak})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"matches",$size:"sm",children:y.totalMatches})})]}):c.jsxs(c.Fragment,{children:[c.jsx(me,{style:{textAlign:"center"},children:c.jsx(SE,{children:"—"})}),c.jsx(me,{}),c.jsx(me,{}),c.jsx(me,{style:{textAlign:"center"},children:y.totalMatches})]})})(),h==="goals"&&c.jsxs(c.Fragment,{children:[c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"goals",children:y.totalGoals})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{children:y.totalAssists})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"wins",children:y.goalContributions})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"matches",children:y.totalMatches})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Cd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),c.jsx(me,{children:c.jsx(Cz,{children:Object.entries(y.goalsByTeam).length>0?Object.entries(y.goalsByTeam).map(([R,k])=>c.jsxs(u_,{$color:v(R),children:[w(R),": ",k]},R)):c.jsx(SE,{children:"—"})})})]}),h==="results"&&c.jsxs(c.Fragment,{children:[c.jsx(me,{style:{textAlign:"center"},children:c.jsxs(Mz,{children:[c.jsxs(Wm,{$type:"win",children:[y.wins,"В"]}),c.jsxs(Wm,{$type:"draw",children:[y.draws,"Н"]}),c.jsxs(Wm,{$type:"loss",children:[y.losses,"П"]})]})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsxs("div",{children:[c.jsxs(Bn,{$variant:y.winRate>=50?"wins":"default",$size:"sm",children:[y.winRate,"%"]}),c.jsx(Vz,{$value:y.winRate,$color:y.winRate>=50?"#fffce1":"#8a8a7c"})]})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{$variant:"goals",children:y.points})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Bn,{children:y.cleanSheets})})]}),h==="coefficients"&&c.jsxs(c.Fragment,{children:[c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Cd,{$value:y.goalsPerMatch,children:y.goalsPerMatch.toFixed(2)})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Cd,{$value:y.goalsPerGameDay,children:y.goalsPerGameDay.toFixed(2)})}),c.jsx(me,{style:{textAlign:"center"},children:c.jsx(Cd,{$value:y.pointsPerMatch,children:y.pointsPerMatch.toFixed(2)})}),c.jsxs(me,{style:{textAlign:"center"},children:[c.jsxs(Bn,{$variant:y.goalDifference>0?"wins":y.goalDifference<0?"losses":"default",children:[y.goalDifference>0?"+":"",y.goalDifference]}),c.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[y.teamGoalsFor,":",y.teamGoalsAgainst]})]})]})]},y.playerId))})]})})]})]})},Lz=[3,5,10],Fz=D.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,zz=D.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,Uz=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,Bz=D.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,Gz=D.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,Wz=D.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Hz=D.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,qz=D.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,Kz=D.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,Qz=D.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,Yz=D.th`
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
`,SR=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),Jz=(t,e)=>{const n=SR(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},Xz=(t,e)=>SR(t,e)>.45?"#0e100f":"#fffce1",Hm=D.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,Zz=D.div`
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
`,AE=t=>`${Math.round(t*100)}%`,eU=()=>{const{players:t}=nn(),{chemistry:e,playerStats:n}=g_(),[r,s]=V.useState(3),i=m=>{var w;return((w=t.find(v=>v.id===m))==null?void 0:w.name)??"?"},o=V.useMemo(()=>eR(e,r),[e,r]),a=o.slice(0,5),l=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(m=>m.totalMatches>0).sort((m,w)=>w.totalMatches-m.totalMatches).map(m=>m.playerId),h=QC(n),f=m=>c.jsxs(Bz,{children:[c.jsxs(Gz,{children:[c.jsx(ai,{playerId:m.a,children:i(m.a)})," + ",c.jsx(ai,{playerId:m.b,children:i(m.b)}),c.jsxs(Wz,{children:[m.record.matches," матчів разом · ",m.record.wins,"В ",m.record.draws,"Н ",m.record.losses,"П"]})]}),c.jsx(Hz,{$value:Ar(m.record)-h+.5,title:"Відсоток перемог разом",children:AE(Ar(m.record))})]},`${m.a}-${m.b}`);return c.jsxs(an,{children:[c.jsxs(To,{children:[c.jsx(Ti,{style:{margin:0},children:"Дуети"}),c.jsx(m_,{})]}),c.jsx(we,{children:c.jsxs(Fz,{children:["Мінімум матчів разом:",Lz.map(m=>c.jsxs(zz,{$active:r===m,onClick:()=>s(m),children:[m,"+"]},m))]})}),o.length===0?c.jsx(we,{children:c.jsxs(en,{children:[c.jsx("p",{children:"Замало даних"}),c.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):c.jsxs(Uz,{children:[c.jsxs(we,{children:[c.jsx(Ge,{children:"Найкращі зв'язки"}),a.map(f)]}),l.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Не складається"}),l.map(f)]})]}),d.length>1&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Карта: % перемог разом"}),c.jsx(qz,{children:c.jsxs(Kz,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{}),d.map(m=>c.jsx(Yz,{children:c.jsx("span",{children:i(m)})},m))]})}),c.jsx("tbody",{children:d.map(m=>c.jsxs("tr",{children:[c.jsx(Qz,{children:c.jsx(ai,{playerId:m,children:i(m)})}),d.map(w=>{var S;if(m===w)return c.jsx(Hm,{},w);const v=(S=ZC(e,m,w))==null?void 0:S.together;return!v||v.matches<r?c.jsx(Hm,{title:`${i(m)} + ${i(w)}: ${(v==null?void 0:v.matches)??0} матчів`,children:"·"},w):c.jsx(Hm,{$bg:Jz(Ar(v),h),$ink:Xz(Ar(v),h),title:`${i(m)} + ${i(w)}: ${v.wins}В ${v.draws}Н ${v.losses}П (${v.matches} матчів)`,children:Math.round(Ar(v)*100)},w)})]},m))})]})}),c.jsxs(Zz,{children:["гірше ",c.jsx("span",{className:"bar"})," краще · середнє по лізі ",AE(h)," · «·» — менше ",r," ","матчів разом"]})]})]})},_t={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},AR=(t=600)=>{const e=V.useRef(null),[n,r]=V.useState(t);return V.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var l;const a=(l=o[0])==null?void 0:l.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},bR=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},Rf=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),PR=D.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,CR=D.div`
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
`,Rd=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,tU=D.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,qm=200,Sn={top:16,right:44,bottom:26,left:40},nU=({points:t})=>{const{ref:e,width:n}=AR(),[r,s]=V.useState(null),i=[{gameDayId:"start",date:"",rating:Hn},...t],o=i.map(x=>x.rating),a=bR(Math.min(...o),Math.max(...o)),l=a[0],d=a[a.length-1],h=Math.max(n-Sn.left-Sn.right,10),f=qm-Sn.top-Sn.bottom,m=x=>Sn.left+(i.length===1?h/2:x/(i.length-1)*h),w=x=>Sn.top+f-(x-l)/(d-l||1)*f,v=i.map((x,j)=>`${j===0?"M":"L"}${m(j)},${w(x.rating)}`).join(" "),S=`${v} L${m(i.length-1)},${w(l)} L${m(0)},${w(l)} Z`,A=x=>{const j=x.currentTarget.getBoundingClientRect(),$=x.clientX-j.left,N=Math.round($/j.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,N)))},I=i[i.length-1],_=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return c.jsxs(PR,{ref:e,children:[c.jsxs("svg",{width:n,height:qm,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(x=>c.jsxs("g",{children:[c.jsx("line",{x1:Sn.left,x2:Sn.left+h,y1:w(x),y2:w(x),stroke:_t.grid,strokeWidth:1}),c.jsx("text",{x:Sn.left-8,y:w(x),dy:"0.32em",textAnchor:"end",fontSize:11,fill:_t.axisText,children:x})]},x)),i.map((x,j)=>j>0&&(j-1)%_===0?c.jsx("text",{x:m(j),y:qm-6,textAnchor:"middle",fontSize:11,fill:_t.axisText,children:Rf(x.date)},x.gameDayId):null),c.jsx("path",{d:S,fill:_t.line,opacity:.1}),c.jsx("path",{d:v,fill:"none",stroke:_t.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),c.jsx("circle",{cx:m(i.length-1),cy:w(I.rating),r:5,fill:_t.line,stroke:_t.surface,strokeWidth:2}),c.jsx("text",{x:m(i.length-1)+10,y:w(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:I.rating}),r!==null&&c.jsxs("g",{pointerEvents:"none",children:[c.jsx("line",{x1:m(r),x2:m(r),y1:Sn.top,y2:Sn.top+f,stroke:_t.axisText,strokeWidth:1}),c.jsx("circle",{cx:m(r),cy:w(i[r].rating),r:5,fill:_t.line,stroke:_t.surface,strokeWidth:2})]}),c.jsx("rect",{x:Sn.left,y:Sn.top,width:h,height:f,fill:"transparent",onPointerMove:A,onPointerDown:A,onPointerLeave:()=>s(null)})]}),r!==null&&c.jsxs(CR,{$x:m(r),$y:w(i[r].rating),$flip:m(r)>n*.6,children:[c.jsx("div",{className:"muted",children:r===0?"Старт":Rf(i[r].date)}),c.jsxs("div",{children:[c.jsx("strong",{children:i[r].rating}),r>0&&c.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},Km=180,er={top:16,right:8,bottom:26,left:32},rU=2,bE=4,PE=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},sU=({days:t})=>{const{ref:e,width:n}=AR(),[r,s]=V.useState(null),i=Math.max(1,...t.map(A=>A.goals+A.assists)),o=bR(0,i,3),a=o[o.length-1],l=Math.max(n-er.left-er.right,10),d=Km-er.top-er.bottom,h=l/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=A=>er.left+h*A+h/2,w=A=>A/a*d,v=er.top+d,S=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(l/60))));return c.jsxs(PR,{ref:e,children:[c.jsxs(tU,{children:[c.jsxs("span",{children:[c.jsx(Rd,{$color:_t.goals}),"Голи"]}),c.jsxs("span",{children:[c.jsx(Rd,{$color:_t.assists}),"Асисти"]})]}),c.jsxs("svg",{width:n,height:Km,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(A=>c.jsxs("g",{children:[c.jsx("line",{x1:er.left,x2:er.left+l,y1:v-w(A),y2:v-w(A),stroke:_t.grid,strokeWidth:1}),c.jsx("text",{x:er.left-8,y:v-w(A),dy:"0.32em",textAnchor:"end",fontSize:11,fill:_t.axisText,children:A})]},A)),t.map((A,I)=>{const _=m(I)-f/2,x=w(A.goals),j=w(A.assists),$=A.assists===0;return c.jsxs("g",{opacity:r===null||r===I?1:.5,children:[x>0&&($?c.jsx("path",{d:PE(_,v-x,f,x,bE),fill:_t.goals}):c.jsx("rect",{x:_,y:v-x,width:f,height:x,fill:_t.goals})),j>0&&c.jsx("path",{d:PE(_,v-x-j-(x>0?rU:0),f,j,bE),fill:_t.assists}),I%S===0&&c.jsx("text",{x:m(I),y:Km-6,textAnchor:"middle",fontSize:11,fill:_t.axisText,children:Rf(A.date)}),c.jsx("rect",{x:er.left+h*I,y:er.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},A.gameDayId)})]}),r!==null&&c.jsxs(CR,{$x:m(r),$y:v-w(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[c.jsx("div",{className:"muted",children:Rf(t[r].date)}),c.jsxs("div",{children:[c.jsx(Rd,{$color:_t.goals}),"Голи: ",c.jsx("strong",{children:t[r].goals})]}),c.jsxs("div",{children:[c.jsx(Rd,{$color:_t.assists}),"Асисти: ",c.jsx("strong",{children:t[r].assists})]})]})]})},kd=3,iU=D(we)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,oU=D.div`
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
`,aU=D.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,lU=D.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,cU=D.div`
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
`,uU=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,bs=D.div`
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
`,dU=D.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,hU=D.span`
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
`,CE=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,fU=D.div`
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
`,jd=D.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,pU=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,mU=D.div`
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
`,Dd=D.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,gU=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Nd=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),yU=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,vU=()=>{const{id:t=""}=Kf(),e=vi(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:l}=nn(),d=n.find(C=>C.id===t),h=l().find(C=>C.playerId===t),f=i.ratings[t],m=i.history[t]??[],w=C=>{var b;return((b=n.find(ee=>ee.id===C))==null?void 0:b.name)??"?"},v=C=>r.find(b=>b.id===C),S=V.useMemo(()=>{const C=Object.values(i.ratings).sort((ee,ge)=>ge.rating-ee.rating),b=C.findIndex(ee=>ee.playerId===t);return b>=0?{place:b+1,of:C.length}:null},[i,t]),A=V.useMemo(()=>vl(s).filter(C=>C.playerId===t),[s,t]),I=A.slice(-10),_=V.useMemo(()=>{const C=new Map(m.map((b,ee)=>[b.gameDayId,{rating:b.rating,prev:ee>0?m[ee-1].rating:Hn}]));return Ei(s).map(b=>{const ee=a_(b).find(Le=>Le.playerId===t);if(!ee||ee.matches===0)return null;const ge=Array.from(new Set(A.filter(Le=>Le.gameDay.id===b.id).map(Le=>Le.teamId))),Ie=C.get(b.id);return{day:b,s:ee,teamIds:ge,rating:Ie==null?void 0:Ie.rating,change:Ie?Ie.rating-Ie.prev:void 0}}).filter(b=>b!==null)},[s,t,A,m]),x=_.map(C=>({gameDayId:C.day.id,date:C.day.date,goals:C.s.goals,assists:C.s.assists})),j=H5(o,t,kd),$=q5(o,t,kd),N=Y5(a,t);if(!d)return c.jsx(an,{children:c.jsxs(we,{children:[c.jsx(en,{children:c.jsx("p",{children:"Гравця не знайдено"})}),c.jsx("div",{style:{textAlign:"center"},children:c.jsx(oe,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const E=(C,b)=>{const ee=C[b],ge=Ar(ee);return c.jsxs(fU,{children:[c.jsxs("div",{children:[c.jsx(ai,{playerId:C.otherId,children:w(C.otherId)}),c.jsxs("div",{className:"meta",children:[ee.matches," матчів · ",yU(ee)]})]}),c.jsxs("span",{className:"rate",children:[Math.round(ge*100),"%"]})]},`${b}-${C.otherId}`)},y=j.slice(0,3),T=j.slice(Math.max(y.length,j.length-3)).reverse(),R=$.slice(0,3),k=$.slice(Math.max(R.length,$.length-3)).reverse();return c.jsxs(an,{children:[c.jsxs(iU,{children:[c.jsx(oU,{children:gU(d.name)}),c.jsxs("div",{children:[c.jsx(aU,{children:d.name}),c.jsxs(lU,{children:[h&&c.jsxs("span",{children:["📅 ",h.gameDaysPlayed," ігрових днів"]}),S&&c.jsxs("span",{children:["🏆 #",S.place," з ",S.of," у рейтингу"]}),h&&h.mvpCount>0&&c.jsxs("span",{children:["🏅 MVP ×",h.mvpCount]})]})]}),c.jsxs(cU,{children:[c.jsx("div",{className:"value",children:(f==null?void 0:f.rating)??Hn}),c.jsxs("div",{className:"label",children:["⭐ Рейтинг",f!=null&&f.provisional?" · калібрування":"",f&&f.lastChange!==0&&c.jsxs(c.Fragment,{children:[" · ",f.lastChange>0?`▲${f.lastChange}`:`▼${-f.lastChange}`]})]})]})]}),h&&h.totalMatches>0?c.jsxs(c.Fragment,{children:[c.jsxs(uU,{children:[c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.totalMatches}),c.jsx("div",{className:"label",children:"Матчів"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.totalGoals}),c.jsx("div",{className:"label",children:"Голів"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.totalAssists}),c.jsx("div",{className:"label",children:"Асистів"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.goalContributions}),c.jsx("div",{className:"label",children:"Гол+пас"})]}),c.jsxs(bs,{children:[c.jsxs("div",{className:"value",children:[h.winRate,"%"]}),c.jsx("div",{className:"label",children:"Перемог"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.pointsPerMatch.toFixed(2)}),c.jsx("div",{className:"label",children:"Очок/матч"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:h.cleanSheets}),c.jsx("div",{className:"label",children:"Сухих"})]}),c.jsxs(bs,{children:[c.jsx("div",{className:"value",children:(f==null?void 0:f.peak)??Hn}),c.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),c.jsxs(we,{children:[c.jsxs(Ge,{children:["Форма (останні ",I.length,")"]}),c.jsx(dU,{children:I.map(C=>{var b,ee;return c.jsx(hU,{$r:C.result,title:`${Nd(C.gameDay.date)}: ${((b=v(C.teamId))==null?void 0:b.name)??"?"} ${C.goalsFor}:${C.goalsAgainst} ${((ee=v(C.opponentTeamId))==null?void 0:ee.name)??"?"}`,children:C.result==="W"?"В":C.result==="L"?"П":"Н"},`${C.match.id}`)})})]}),c.jsxs(CE,{children:[c.jsxs(we,{children:[c.jsx(Ge,{children:"⭐ Рейтинг"}),m.length>0?c.jsx(nU,{points:m}):c.jsx(Dd,{children:"Ще немає даних"})]}),c.jsxs(we,{children:[c.jsx(Ge,{children:"Голи та асисти по днях"}),c.jsx(sU,{days:x})]})]}),c.jsxs(CE,{children:[c.jsxs(we,{children:[c.jsx(Ge,{children:"Партнери"}),j.length===0?c.jsxs(Dd,{children:["Потрібно хоча б ",kd," матчі разом"]}):c.jsxs(c.Fragment,{children:[c.jsx(jd,{children:"Найкраще разом"}),y.map(C=>E(C,"together")),T.length>0&&c.jsxs(c.Fragment,{children:[c.jsx(jd,{children:"Не складається"}),T.map(C=>E(C,"together"))]})]})]}),c.jsxs(we,{children:[c.jsx(Ge,{children:"Суперники"}),$.length===0?c.jsxs(Dd,{children:["Потрібно хоча б ",kd," матчі один проти одного"]}):c.jsxs(c.Fragment,{children:[c.jsx(jd,{children:"Найзручніші"}),R.map(C=>E(C,"against")),k.length>0&&c.jsxs(c.Fragment,{children:[c.jsx(jd,{children:"Найнезручніші"}),k.map(C=>E(C,"against"))]})]})]})]}),N.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Досягнення"}),c.jsx(pU,{children:N.map(C=>c.jsxs(mU,{title:C.def.description,children:[c.jsx("div",{className:"icon",children:C.def.icon}),c.jsxs("div",{className:"title",children:[C.def.title,C.def.repeatable&&C.count>1&&c.jsxs(Dd,{children:[" ×",C.count]})]}),c.jsx("div",{className:"desc",children:C.def.description}),c.jsx("div",{className:"desc",children:C.count>1?`Останнє: ${Nd(C.lastDate)}`:Nd(C.firstDate)})]},C.def.id))})]}),c.jsxs(we,{children:[c.jsx(Ge,{children:"Історія"}),c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{children:"День"}),c.jsx(_e,{children:"Команда"}),c.jsx(_e,{style:{textAlign:"center"},children:"В/Н/П"}),c.jsx(_e,{style:{textAlign:"center"},children:"⚽"}),c.jsx(_e,{style:{textAlign:"center"},children:"🅰️"}),c.jsx(_e,{style:{textAlign:"center"},children:"⭐"})]})}),c.jsx("tbody",{children:[..._].reverse().map(C=>c.jsxs(Eo,{children:[c.jsxs(me,{children:[c.jsx(ln,{to:`/game-day/${C.day.id}`,style:{color:"inherit",fontWeight:600},children:C.day.name}),C.day.mvpPlayerId===t&&" 🏅",c.jsx("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:Nd(C.day.date)})]}),c.jsx(me,{children:C.teamIds.map(b=>{var ee,ge;return c.jsx(u_,{$color:(ee=v(b))==null?void 0:ee.color,style:{marginRight:4},children:((ge=v(b))==null?void 0:ge.name)??"?"},b)})}),c.jsxs(me,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[C.s.wins,"/",C.s.draws,"/",C.s.losses]}),c.jsx(me,{style:{textAlign:"center"},children:C.s.goals||"—"}),c.jsx(me,{style:{textAlign:"center"},children:C.s.assists||"—"}),c.jsxs(me,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[C.rating??"—",C.change!==void 0&&C.change!==0&&c.jsxs("span",{style:{fontSize:"12px",color:C.change>0?"#fffce1":"#ff8a7a"},children:[" ",C.change>0?`+${C.change}`:C.change]})]})]},C.day.id))})]})})]})]}):c.jsx(we,{children:c.jsx(en,{children:c.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),c.jsx("div",{children:c.jsx(oe,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},xU=D.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Qm=D.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,Gs=D.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,_U=D.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,wa=D.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Uy=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),wU=()=>{const{user:t}=fs(),{players:e}=nn(),[n,r]=V.useState(null),[s,i]=V.useState(new Set),[o,a]=V.useState(null);V.useEffect(()=>{const v=Us(la(ze,"users"),A=>r(A.docs.map(I=>({uid:I.id,...I.data()})).sort((I,_)=>I.displayName.localeCompare(_.displayName,"uk"))),A=>{console.error("Error loading users:",A),r([])}),S=Us(la(ze,"admins"),A=>i(new Set(A.docs.map(I=>I.id))));return()=>{v(),S()}},[]);const l=async(v,S)=>{a(v);try{await S()}catch(A){console.error(A),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(v,S)=>l(v.uid,()=>dC(vt(ze,"users",v.uid),{playerId:S||XO()})),h=v=>{if(window.confirm(`Зробити ${v.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return l(v.uid,()=>Ir(vt(ze,"admins",v.uid),{email:v.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=v=>{if(window.confirm(`Забрати права адміністратора в ${v.displayName}?`))return l(v.uid,()=>rc(vt(ze,"admins",v.uid)))};if(n===null)return c.jsx(Gs,{children:"Завантаження..."});const m=new Map(n.filter(v=>v.playerId).map(v=>[v.playerId,v])),w=v=>{var S;return(S=e.find(A=>A.id===v))==null?void 0:S.name};return c.jsxs(we,{children:[c.jsxs(Ge,{children:["Користувачі (",n.length,")"]}),c.jsx(Gs,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати не можна."}),n.length===0?c.jsx(en,{children:c.jsx("p",{children:"Ще ніхто не зареєструвався"})}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{children:"Користувач"}),c.jsx(_e,{children:"Гравець"}),c.jsx(_e,{children:"Роль"}),c.jsx(_e,{style:{textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:n.map(v=>{const S=s.has(v.uid),A=v.uid===(t==null?void 0:t.uid);return c.jsxs(Eo,{children:[c.jsxs(me,{children:[c.jsx("strong",{children:v.displayName}),A&&c.jsx(wa,{as:"span",children:" (ви)"}),c.jsx(wa,{children:v.email??"—"})]}),c.jsxs(me,{children:[c.jsxs(Pn,{"aria-label":`Гравець для ${v.displayName}`,value:v.playerId??"",disabled:o===v.uid,onChange:I=>d(v,I.target.value),style:{minWidth:"180px"},children:[c.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((I,_)=>I.name.localeCompare(_.name,"uk")).map(I=>{const _=m.get(I.id);return c.jsxs("option",{value:I.id,children:[I.name,_&&_.uid!==v.uid?` (вже: ${_.displayName})`:""]},I.id)})]}),v.playerId&&!w(v.playerId)&&c.jsx(wa,{children:"Гравця видалено"})]}),c.jsx(me,{children:c.jsx(_U,{$admin:S,children:S?"⚙️ Адмін":"Гравець"})}),c.jsx(me,{style:{textAlign:"right"},children:S?c.jsx(oe,{$variant:"ghost",$size:"sm",disabled:A||o===v.uid,title:A?"Свої права забрати не можна":void 0,onClick:()=>f(v),children:"Забрати адміна"}):c.jsx(oe,{$variant:"secondary",$size:"sm",disabled:o===v.uid,onClick:()=>h(v),children:"Зробити адміном"})})]},v.uid)})})]})})]})},IU=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=nn(),[i,o]=V.useState(null),[a,l]=V.useState(""),[d,h]=V.useState(""),[f,m]=V.useState(""),w=e.map(N=>N.date).sort(),v=()=>{o(null),l(""),h(""),m("")},S=N=>{o(N.id),l(N.name),h(N.startDate),m(N.endDate)},A=N=>{l(String(N)),h(`${N}-01-01`),m(`${N}-12-31`)},I=()=>{w.length!==0&&(l(`${w[0].slice(0,4)}/${w[w.length-1].slice(2,4)}`),h(w[0]),m(w[w.length-1]))},_=t.filter(N=>N.id!==i&&d&&f&&N.startDate<=f&&d<=N.endDate),x=a.trim()&&d&&f&&d<=f,j=async()=>{if(!x)return;const N={name:a.trim(),startDate:d,endDate:f};i?await r(i,N):await n(N),v()},$=new Date().getFullYear();return c.jsxs(c.Fragment,{children:[c.jsxs(we,{children:[c.jsx(Ge,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),c.jsx(Gs,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),c.jsxs(yn,{style:{marginBottom:"16px"},children:[c.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A($),children:[$," рік"]}),c.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>A($+1),children:[$+1," рік"]}),w.length>0&&c.jsx(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),c.jsxs(Ct,{children:[c.jsx(wt,{children:"Назва"}),c.jsx(Yr,{value:a,onChange:N=>l(N.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),c.jsxs(_a,{children:[c.jsxs(Ct,{style:{flex:1},children:[c.jsx(wt,{children:"Початок"}),c.jsx(Yr,{type:"date",value:d,onChange:N=>h(N.target.value)})]}),c.jsxs(Ct,{style:{flex:1},children:[c.jsx(wt,{children:"Кінець"}),c.jsx(Yr,{type:"date",value:f,onChange:N=>m(N.target.value)})]})]}),d&&f&&d>f&&c.jsx(Gs,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),_.length>0&&c.jsxs(Gs,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",_.map(N=>N.name).join(", ")]}),x&&c.jsxs(Gs,{children:["Ігрових днів у цьому діапазоні: ",zy(e,{startDate:d,endDate:f}).length]}),c.jsxs(yn,{children:[c.jsx(oe,{onClick:j,disabled:!x,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&c.jsx(oe,{$variant:"ghost",onClick:v,children:"Скасувати"})]})]}),c.jsxs(we,{children:[c.jsxs(Ge,{children:["Сезони (",t.length,")"]}),t.length===0?c.jsxs(en,{children:[c.jsx("p",{children:"Сезонів ще немає"}),c.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{children:"Назва"}),c.jsx(_e,{children:"Дати"}),c.jsx(_e,{style:{textAlign:"center"},children:"Днів"}),c.jsx(_e,{style:{textAlign:"right"},children:"Дії"})]})}),c.jsx("tbody",{children:t.map(N=>c.jsxs(Eo,{children:[c.jsx(me,{children:c.jsx("strong",{children:N.name})}),c.jsxs(me,{children:[Uy(N.startDate)," — ",Uy(N.endDate)]}),c.jsx(me,{style:{textAlign:"center"},children:zy(e,N).length}),c.jsx(me,{style:{textAlign:"right"},children:c.jsxs(yn,{style:{justifyContent:"flex-end"},children:[c.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>S(N),children:"✎"}),c.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${N.name}»? Ігрові дні залишаться.`)&&s(N.id),children:"✕"})]})})]},N.id))})]})})]})]})},EU=()=>{const{gameDays:t,teams:e}=nn(),n=vi(),r=p3(t),s=t.filter(l=>l.matches.length>0),i=s.reduce((l,d)=>l+d.matches.length,0),o=r.reduce((l,d)=>l+d.report.incompleteMatches,0),a=l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"};return c.jsxs(we,{children:[c.jsx(Ge,{children:"Неповні склади"}),c.jsxs(Gs,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?c.jsx(en,{children:c.jsx("p",{children:"🎉 Усі склади повні"})}):c.jsx(wo,{children:c.jsxs(Io,{children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx(_e,{children:"День"}),c.jsx(_e,{style:{textAlign:"center"},children:"Матчів без складу"}),c.jsx(_e,{children:"Чого бракує"}),c.jsx(_e,{style:{textAlign:"right"}})]})}),c.jsx("tbody",{children:r.map(({day:l,report:d})=>c.jsxs(Eo,{children:[c.jsxs(me,{children:[c.jsx("strong",{children:l.name}),c.jsx(wa,{children:Uy(l.date)})]}),c.jsxs(me,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),c.jsxs(me,{children:[d.missingTeamIds.length>0&&c.jsxs(wa,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&c.jsxs(wa,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),c.jsx(me,{style:{textAlign:"right"},children:c.jsx(oe,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${l.id}/edit`),children:"✏️ Доповнити"})})]},l.id))})]})}),s.length>0&&c.jsxs(Gs,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},TU=()=>{const{isAdmin:t,isLoading:e}=fs(),n=vi(),[r,s]=V.useState("users");return V.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?c.jsxs(an,{children:[c.jsx(To,{children:c.jsx(Ti,{style:{margin:0},children:"Адміністрування"})}),c.jsxs(xU,{children:[c.jsx(Qm,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),c.jsx(Qm,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),c.jsx(Qm,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?c.jsx(wU,{}):r==="seasons"?c.jsx(IU,{}):c.jsx(EU,{})]}):null},SU=3,Cp=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},$d=Cp("гол","голи","голів"),Vd=Cp("матч","матчі","матчів"),AU=Cp("день","дні","днів"),bU=Cp("асист","асисти","асистів"),PU=t=>String(t),tr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,SU),Ym=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},CU=(t,e,n)=>{const r=Ei(t),s=vl(r),i=[],o=[],a=[],l=[],d=[],h=[];r.forEach(v=>{const S={gameDayId:v.id,date:v.date},A=new Map,I=new Map;let _=0;v.matches.forEach(x=>{const j=`${e(x.team1Id)} ${x.score1}:${x.score2} ${e(x.team2Id)}`;i.push({...S,value:Math.abs(x.score1-x.score2),playerIds:[],detail:j}),o.push({...S,value:x.score1+x.score2,playerIds:[],detail:j}),_+=x.score1+x.score2;const $=new Map;x.goals.forEach(N=>{$.set(N.playerId,($.get(N.playerId)??0)+1),A.set(N.playerId,(A.get(N.playerId)??0)+1),N.assistPlayerId&&I.set(N.assistPlayerId,(I.get(N.assistPlayerId)??0)+1)}),$.forEach((N,E)=>l.push({...S,value:N,playerIds:[E],detail:j}))}),a.push({...S,value:_,playerIds:[],detail:Vd(v.matches.length)}),A.forEach((x,j)=>d.push({...S,value:x,playerIds:[j]})),I.forEach((x,j)=>h.push({...S,value:x,playerIds:[j]}))});const f=new Map,m=new Map;r.filter(v=>v.matches.length>0).forEach(v=>{const S=new Set(s.filter(A=>A.gameDay.id===v.id).map(A=>A.playerId));new Set([...f.keys(),...S]).forEach(A=>{var _;const I=S.has(A)?(f.get(A)??0)+1:0;f.set(A,I),I>(((_=m.get(A))==null?void 0:_.value)??0)&&m.set(A,{value:I,playerIds:[A],gameDayId:v.id,date:v.date})})});const w=Object.values(n.ratings).map(v=>{var A;const S=(A=n.history[v.playerId])==null?void 0:A.find(I=>I.rating===v.peak);return{value:v.peak,playerIds:[v.playerId],gameDayId:S==null?void 0:S.gameDayId,date:S==null?void 0:S.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:v=>`різниця ${v}`,entries:tr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:$d,entries:tr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:$d,entries:tr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:$d,entries:tr(l)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:$d,entries:tr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:bU,entries:tr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:Vd,entries:tr(Ym(s,v=>v.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:Vd,entries:tr(Ym(s,v=>v.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:Vd,entries:tr(Ym(s,v=>v.match.goals.some(S=>S.playerId===v.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:AU,entries:tr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:PU,entries:tr(w)}].filter(v=>v.entries.length>0)},RU=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,kU=D(we)`
  margin: 0;
`,jU=D.div`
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
`,DU=D.div`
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
`,RE=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",NU=["🥇","🥈","🥉"],$U=()=>{const{players:t,teams:e}=nn(),{season:n,gameDays:r,elo:s}=g_(),i=V.useMemo(()=>CU(r,l=>{var d;return((d=e.find(h=>h.id===l))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var l;return((l=t.find(d=>d.id===a))==null?void 0:l.name)??"?"};return c.jsxs(an,{children:[c.jsxs(To,{children:[c.jsxs(Ti,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),c.jsx(m_,{})]}),i.length===0?c.jsx(we,{children:c.jsxs(en,{children:[c.jsx("p",{children:"Ще немає рекордів"}),c.jsx("p",{children:"Зіграйте кілька матчів"})]})}):c.jsx(RU,{children:i.map(a=>c.jsxs(kU,{children:[c.jsxs(jU,{children:[c.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((l,d)=>c.jsxs(DU,{$first:d===0,children:[c.jsx("span",{className:"place",children:NU[d]}),c.jsxs("div",{className:"who",children:[l.playerIds.length>0?l.playerIds.map(h=>c.jsx(ai,{playerId:h,children:o(h)},h)):l.detail,c.jsxs("div",{className:"meta",children:[l.playerIds.length>0&&l.detail&&`${l.detail} · `,l.gameDayId?c.jsx(ln,{to:`/game-day/${l.gameDayId}`,children:RE(l.date)}):RE(l.date)]})]}),c.jsx("span",{className:"value",children:a.unit(l.value)})]},d))]},a.id))})]})};let Md=null;const y_=()=>{if(Md)return Md;const t=window.AudioContext??window.webkitAudioContext;return t?(Md=new t,Md):null},Jm=()=>{const t=y_();t&&t.state==="suspended"&&t.resume().catch(()=>{})},Ac=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),l=t.createGain();a.frequency.value=28,l.gain.value=70,a.connect(l).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},RR=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},VU=()=>{RR([200,120,200]);const t=y_();if(!t)return;const e=t.currentTime+.05;Ac(t,e,.15,880),Ac(t,e+.28,.15,880)},MU=()=>{RR([500,150,500,150,1200]);const t=y_();if(!t)return;const e=t.currentTime+.05;Ac(t,e,.35,2100,{trill:!0}),Ac(t,e+.5,.35,2100,{trill:!0}),Ac(t,e+1,1.2,2100,{trill:!0})},OU=[5,6,7,8,10,12,15],kE="futsal-league:live-duration",jE="futsal-league:live-rotation",DE="futsal-league:live-signals",LU=(t,e=250)=>{const[n,r]=V.useState(()=>Date.now());return V.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},FU=t=>{V.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},kR=Fn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,zU=D.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${kR} 1.2s ease-in-out infinite;
`,NE=D.div`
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
`,UU=D(we)`
  text-align: center;
  padding: 24px 16px;
`,BU=D.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,$E=D.div`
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
`,GU=D.div`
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
`,WU=D.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&pn`
      animation: ${kR} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,HU=D.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Od=D.button`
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
`,Xm=D.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,qU=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,KU=D.div`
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
`,QU=D.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,YU=D.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,VE=D.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Ld=D.button`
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
`,ME=D.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,JU=D.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,XU=D.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,ZU=()=>{const{id:t=""}=Kf(),{getGameDay:e,teams:n,players:r,updateLiveMatch:s,finishLiveMatch:i}=nn(),{isAdmin:o}=fs(),a=e(t),l=(a==null?void 0:a.liveMatch)??null,d=LU(!!l&&l.runningSince!==null);FU(!!l&&o);const[h,f]=V.useState(()=>{try{return localStorage.getItem(DE)!=="off"}catch{return!0}}),m=G=>{f(G),G&&Jm();try{localStorage.setItem(DE,G?"on":"off")}catch{}};V.useEffect(()=>{if(o)return document.addEventListener("pointerdown",Jm),()=>document.removeEventListener("pointerdown",Jm)},[o]);const w=l?l.durationMin*6e4-Ef(l,d):null,v=V.useRef(null);V.useEffect(()=>{if(!l||w===null){v.current=null;return}const G=v.current;v.current={startedAt:l.startedAt,ms:w},!(!G||G.startedAt!==l.startedAt||!o||!h)&&M5(G.ms,w,l.durationMin).forEach(ve=>ve==="one-minute"?VU():MU())},[l,w,o,h]);const[S,A]=V.useState(null),[I,_]=V.useState(!1),[x,j]=V.useState(()=>{try{return localStorage.getItem(jE)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),$=G=>{j(G);try{localStorage.setItem(jE,G)}catch{}},[N,E]=V.useState(()=>{try{return Number(localStorage.getItem(kE))||7}catch{return 7}}),y=G=>n.find(ve=>ve.id===G),T=G=>{var ve;return((ve=y(G))==null?void 0:ve.name)??"?"},R=G=>{var ve;return((ve=y(G))==null?void 0:ve.color)??"#8a8a7c"},k=G=>{var ve;return((ve=r.find(B=>B.id===G))==null?void 0:ve.name)??"?"},C=V.useMemo(()=>{if(!a)return[];const G=n.filter(ve=>a.playerTeamAssignments.some(B=>B.teamId===ve.id)||a.matches.some(B=>B.team1Id===ve.id||B.team2Id===ve.id)).map(ve=>ve.id);return G.length>=2?G:n.map(ve=>ve.id)},[a,n]),b=a?P5(a,C,x,T):null,[ee,ge]=V.useState(""),[Ie,Le]=V.useState(""),K=(a==null?void 0:a.matches.length)??0;if(V.useEffect(()=>{b&&(ge(b.team1Id),Le(b.team2Id))},[K,x,b==null?void 0:b.team1Id,b==null?void 0:b.team2Id]),!a)return c.jsx(an,{children:c.jsx(we,{children:c.jsx(en,{children:c.jsx("p",{children:"Ігровий день не знайдено"})})})});const J=async G=>{_(!0);try{await G()}finally{_(!1)}},ce=()=>{try{localStorage.setItem(kE,String(N))}catch{}return J(()=>s(a.id,G=>G??k5(ee,Ie,N,Date.now())))},de=(G,ve,B)=>{A(null);const U=Date.now();return J(()=>s(a.id,W=>{if(!W)return W;const ue={id:ks(),playerId:ve,teamId:G,minute:R5(W,U),...B?{assistPlayerId:B}:{}};return N5(W,ue)}))},fe=(G,ve)=>a.playerTeamAssignments.filter(B=>s_(a,B.playerId,G.startedAt)===ve).map(B=>r.find(U=>U.id===B.playerId)).filter(B=>!!B).sort((B,U)=>B.name.localeCompare(U.name,"uk")),Ne=ju(a.matches).slice(-5).reverse();if(!l)return c.jsxs(an,{children:[c.jsxs(NE,{children:[c.jsxs("h1",{children:["🔴 Live · ",a.name]}),c.jsx(ln,{to:`/game-day/${a.id}`,children:"← До дня"})]}),o?c.jsxs(we,{children:[c.jsxs(Ge,{children:["Наступний матч #",a.matches.length+1]}),c.jsx(Xm,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(kI).map(G=>c.jsx(ME,{role:"radio","aria-checked":x===G,$active:x===G,onClick:()=>$(G),children:kI[G]},G))}),b&&c.jsxs(JU,{children:["💡 ",b.reason]}),c.jsxs(_a,{style:{marginBottom:16},children:[c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsx(wt,{children:"Команда 1"}),c.jsx(Pn,{value:ee,onChange:G=>ge(G.target.value),"aria-label":"Команда 1",children:n.map(G=>c.jsx("option",{value:G.id,children:G.name},G.id))})]}),c.jsxs(Ct,{style:{flex:1,margin:0},children:[c.jsx(wt,{children:"Команда 2"}),c.jsx(Pn,{value:Ie,onChange:G=>Le(G.target.value),"aria-label":"Команда 2",children:n.filter(G=>G.id!==ee).map(G=>c.jsx("option",{value:G.id,children:G.name},G.id))})]})]}),c.jsx(wt,{children:"Тривалість, хв"}),c.jsx(Xm,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:OU.map(G=>c.jsx(ME,{$active:N===G,onClick:()=>E(G),children:G},G))}),c.jsx(Od,{style:{width:"100%"},onClick:ce,disabled:I||!ee||!Ie||ee===Ie,children:"Почати матч"})]}):c.jsx(we,{children:c.jsxs(en,{children:[c.jsx("p",{children:"Зараз матч не йде"}),c.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),Ne.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Останні матчі"}),Ne.map(G=>c.jsxs(XU,{children:[c.jsxs("span",{children:[T(G.team1Id)," — ",T(G.team2Id)]}),c.jsxs("strong",{children:[G.score1,":",G.score2]})]},G.id))]})]});const De=Ef(l,d),Z=l.durationMin*6e4-De,le=Z<0,be=l.runningSince===null;return c.jsxs(an,{children:[c.jsxs(NE,{children:[c.jsxs("h1",{children:[c.jsx(zU,{}),"Матч #",a.matches.length+1]}),c.jsx(ln,{to:`/game-day/${a.id}`,children:"← До дня"})]}),c.jsxs(UU,{children:[c.jsxs(BU,{children:[c.jsx($E,{$color:R(l.team1Id),children:T(l.team1Id)}),c.jsxs(GU,{"aria-live":"polite",children:[l.score1,c.jsx("span",{children:":"}),l.score2]}),c.jsx($E,{$color:R(l.team2Id),children:T(l.team2Id)})]}),c.jsxs(WU,{$over:le,$paused:be,"aria-label":"Час матчу",children:[Lm(De),c.jsxs("small",{children:[be?"⏸ пауза · ":"",le?`час вийшов · +${Lm(Z)}`:`залишилось ${Lm(Z)}`]})]}),o&&c.jsxs(c.Fragment,{children:[c.jsxs(HU,{children:[c.jsxs(Od,{$color:R(l.team1Id),onClick:()=>A({teamId:l.team1Id,step:"scorer"}),disabled:I,children:["⚽ Гол ",T(l.team1Id)]}),c.jsxs(Od,{$color:R(l.team2Id),onClick:()=>A({teamId:l.team2Id,step:"scorer"}),disabled:I,children:["⚽ Гол ",T(l.team2Id)]})]}),c.jsxs(Xm,{children:[be?c.jsx(oe,{$variant:"secondary",onClick:()=>J(()=>s(a.id,G=>G&&D5(G,Date.now()))),children:"▶️ Продовжити"}):c.jsx(oe,{$variant:"secondary",onClick:()=>J(()=>s(a.id,G=>G&&j5(G,Date.now()))),children:"⏸ Пауза"}),c.jsx(oe,{$variant:"ghost",disabled:l.goals.length===0||I,onClick:()=>J(()=>s(a.id,G=>G&&$5(G))),children:"↶ Скасувати гол"}),c.jsx(oe,{$variant:"ghost","aria-pressed":h,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>m(!h),children:h?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),l.goals.length>0&&c.jsxs(we,{children:[c.jsx(Ge,{children:"Голи"}),c.jsx(qU,{children:[...l.goals].reverse().map(G=>c.jsxs(KU,{$color:R(G.teamId),children:[c.jsxs("span",{className:"minute",children:[G.minute,"'"]}),c.jsxs("span",{children:["⚽ ",G.playerId?k(G.playerId):"Невідомий автор",G.assistPlayerId&&c.jsxs("span",{className:"assist",children:[" · 🅰️ ",k(G.assistPlayerId)]})]})]},G.id))})]}),o&&c.jsx(we,{children:c.jsxs(e8,{children:[c.jsx(Od,{onClick:()=>window.confirm(`Завершити матч з рахунком ${l.score1}:${l.score2}?`)&&J(()=>i(a.id)),disabled:I,children:"🏁 Завершити матч"}),c.jsx(oe,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&J(()=>s(a.id,()=>null)),disabled:I,children:"✕ Скасувати матч"})]})}),S&&c.jsx(QU,{onClick:()=>A(null),children:c.jsxs(YU,{onClick:G=>G.stopPropagation(),role:"dialog","aria-label":"Гол",children:[S.step==="scorer"?c.jsxs(c.Fragment,{children:[c.jsxs(Ge,{style:{marginBottom:0},children:["Хто забив за «",T(S.teamId),"»?"]}),c.jsxs(VE,{children:[fe(l,S.teamId).map(G=>c.jsx(Ld,{onClick:()=>A({teamId:S.teamId,step:"assist",scorerId:G.id}),children:G.name},G.id)),c.jsx(Ld,{$muted:!0,onClick:()=>de(S.teamId,""),children:"Невідомо"})]})]}):c.jsxs(c.Fragment,{children:[c.jsxs(Ge,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",k(S.scorerId),"?"]}),c.jsxs(VE,{children:[fe(l,S.teamId).filter(G=>G.id!==S.scorerId).map(G=>c.jsx(Ld,{onClick:()=>de(S.teamId,S.scorerId,G.id),children:G.name},G.id)),c.jsx(Ld,{$muted:!0,onClick:()=>de(S.teamId,S.scorerId),children:"Без асиста"})]})]}),c.jsx(oe,{$variant:"ghost",onClick:()=>A(null),style:{width:"100%"},children:"Скасувати"})]})})]})},e8=D.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,t8=Fn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,n8=D.div`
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
    animation: ${t8} 1.6s ease-in-out infinite;
  }
`,r8=D.footer`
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
`,s8=D.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${c_}px + env(safe-area-inset-bottom, 0px));
  }
`,i8=()=>{const{isLoading:t}=nn();return t?c.jsxs(n8,{children:[c.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):c.jsxs(PD,{basename:"/futsal-league",children:[c.jsx(HF,{}),c.jsx(s8,{children:c.jsxs(wD,{children:[c.jsx(dn,{path:"/",element:c.jsx(d3,{})}),c.jsx(dn,{path:"/game-day/new",element:c.jsx(cE,{})}),c.jsx(dn,{path:"/game-day/:id",element:c.jsx(nz,{})}),c.jsx(dn,{path:"/game-day/:id/edit",element:c.jsx(cE,{})}),c.jsx(dn,{path:"/game-day/:id/live",element:c.jsx(ZU,{})}),c.jsx(dn,{path:"/players",element:c.jsx(dz,{})}),c.jsx(dn,{path:"/players/:id",element:c.jsx(vU,{})}),c.jsx(dn,{path:"/teams",element:c.jsx(Iz,{})}),c.jsx(dn,{path:"/stats",element:c.jsx(Oz,{})}),c.jsx(dn,{path:"/duos",element:c.jsx(eU,{})}),c.jsx(dn,{path:"/chemistry",element:c.jsx(xD,{to:"/duos",replace:!0})}),c.jsx(dn,{path:"/admin",element:c.jsx(TU,{})}),c.jsx(dn,{path:"/records",element:c.jsx($U,{})})]})}),c.jsx(r8,{children:c.jsxs("div",{children:[c.jsx("span",{children:"Futsal League"}),c.jsx("span",{children:"{ Ліга друзів }"})]})}),c.jsx(pF,{})]})};function o8(){return c.jsxs(CN,{theme:rF,children:[c.jsx(nF,{}),c.jsx(eF,{children:c.jsx(X5,{children:c.jsx(i8,{})})})]})}Zm.createRoot(document.getElementById("root")).render(c.jsx(sn.StrictMode,{children:c.jsx(o8,{})}));
