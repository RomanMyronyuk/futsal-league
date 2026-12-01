function jR(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function NR(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var ET={exports:{}},rp={},TT={exports:{}},ke={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ru=Symbol.for("react.element"),DR=Symbol.for("react.portal"),$R=Symbol.for("react.fragment"),MR=Symbol.for("react.strict_mode"),VR=Symbol.for("react.profiler"),OR=Symbol.for("react.provider"),LR=Symbol.for("react.context"),FR=Symbol.for("react.forward_ref"),zR=Symbol.for("react.suspense"),UR=Symbol.for("react.memo"),BR=Symbol.for("react.lazy"),G_=Symbol.iterator;function WR(t){return t===null||typeof t!="object"?null:(t=G_&&t[G_]||t["@@iterator"],typeof t=="function"?t:null)}var ST={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bT=Object.assign,AT={};function wl(t,e,n){this.props=t,this.context=e,this.refs=AT,this.updater=n||ST}wl.prototype.isReactComponent={};wl.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};wl.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function PT(){}PT.prototype=wl.prototype;function Ex(t,e,n){this.props=t,this.context=e,this.refs=AT,this.updater=n||ST}var Tx=Ex.prototype=new PT;Tx.constructor=Ex;bT(Tx,wl.prototype);Tx.isPureReactComponent=!0;var H_=Array.isArray,kT=Object.prototype.hasOwnProperty,Sx={current:null},CT={key:!0,ref:!0,__self:!0,__source:!0};function RT(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)kT.call(e,r)&&!CT.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];s.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:Ru,type:t,key:i,ref:o,props:s,_owner:Sx.current}}function GR(t,e){return{$$typeof:Ru,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function bx(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ru}function HR(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var q_=/\/+/g;function xm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?HR(""+t.key):e.toString(36)}function fh(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ru:case DR:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+xm(o,0):r,H_(s)?(n="",t!=null&&(n=t.replace(q_,"$&/")+"/"),fh(s,e,n,"",function(d){return d})):s!=null&&(bx(s)&&(s=GR(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(q_,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",H_(t))for(var a=0;a<t.length;a++){i=t[a];var c=r+xm(i,a);o+=fh(i,e,n,c,s)}else if(c=WR(t),typeof c=="function")for(t=c.call(t),a=0;!(i=t.next()).done;)i=i.value,c=r+xm(i,a++),o+=fh(i,e,n,c,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Id(t,e,n){if(t==null)return t;var r=[],s=0;return fh(t,r,"","",function(i){return e.call(n,i,s++)}),r}function qR(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var _n={current:null},ph={transition:null},KR={ReactCurrentDispatcher:_n,ReactCurrentBatchConfig:ph,ReactCurrentOwner:Sx};function jT(){throw Error("act(...) is not supported in production builds of React.")}ke.Children={map:Id,forEach:function(t,e,n){Id(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Id(t,function(){e++}),e},toArray:function(t){return Id(t,function(e){return e})||[]},only:function(t){if(!bx(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};ke.Component=wl;ke.Fragment=$R;ke.Profiler=VR;ke.PureComponent=Ex;ke.StrictMode=MR;ke.Suspense=zR;ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=KR;ke.act=jT;ke.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=bT({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=Sx.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)kT.call(e,c)&&!CT.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:Ru,type:t.type,key:s,ref:i,props:r,_owner:o}};ke.createContext=function(t){return t={$$typeof:LR,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:OR,_context:t},t.Consumer=t};ke.createElement=RT;ke.createFactory=function(t){var e=RT.bind(null,t);return e.type=t,e};ke.createRef=function(){return{current:null}};ke.forwardRef=function(t){return{$$typeof:FR,render:t}};ke.isValidElement=bx;ke.lazy=function(t){return{$$typeof:BR,_payload:{_status:-1,_result:t},_init:qR}};ke.memo=function(t,e){return{$$typeof:UR,type:t,compare:e===void 0?null:e}};ke.startTransition=function(t){var e=ph.transition;ph.transition={};try{t()}finally{ph.transition=e}};ke.unstable_act=jT;ke.useCallback=function(t,e){return _n.current.useCallback(t,e)};ke.useContext=function(t){return _n.current.useContext(t)};ke.useDebugValue=function(){};ke.useDeferredValue=function(t){return _n.current.useDeferredValue(t)};ke.useEffect=function(t,e){return _n.current.useEffect(t,e)};ke.useId=function(){return _n.current.useId()};ke.useImperativeHandle=function(t,e,n){return _n.current.useImperativeHandle(t,e,n)};ke.useInsertionEffect=function(t,e){return _n.current.useInsertionEffect(t,e)};ke.useLayoutEffect=function(t,e){return _n.current.useLayoutEffect(t,e)};ke.useMemo=function(t,e){return _n.current.useMemo(t,e)};ke.useReducer=function(t,e,n){return _n.current.useReducer(t,e,n)};ke.useRef=function(t){return _n.current.useRef(t)};ke.useState=function(t){return _n.current.useState(t)};ke.useSyncExternalStore=function(t,e,n){return _n.current.useSyncExternalStore(t,e,n)};ke.useTransition=function(){return _n.current.useTransition()};ke.version="18.3.1";TT.exports=ke;var M=TT.exports;const gn=NR(M),QR=jR({__proto__:null,default:gn},[M]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var YR=M,JR=Symbol.for("react.element"),XR=Symbol.for("react.fragment"),ZR=Object.prototype.hasOwnProperty,e2=YR.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,t2={key:!0,ref:!0,__self:!0,__source:!0};function NT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)ZR.call(e,r)&&!t2.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:JR,type:t,key:i,ref:o,props:s,_owner:e2.current}}rp.Fragment=XR;rp.jsx=NT;rp.jsxs=NT;ET.exports=rp;var l=ET.exports,jg={},DT={exports:{}},qn={},$T={exports:{}},MT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(V,W){var q=V.length;V.push(W);e:for(;0<q;){var te=q-1>>>1,ce=V[te];if(0<s(ce,W))V[te]=W,V[q]=ce,q=te;else break e}}function n(V){return V.length===0?null:V[0]}function r(V){if(V.length===0)return null;var W=V[0],q=V.pop();if(q!==W){V[0]=q;e:for(var te=0,ce=V.length,be=ce>>>1;te<be;){var $e=2*(te+1)-1,Q=V[$e],z=$e+1,pe=V[z];if(0>s(Q,q))z<ce&&0>s(pe,Q)?(V[te]=pe,V[z]=q,te=z):(V[te]=Q,V[$e]=q,te=$e);else if(z<ce&&0>s(pe,q))V[te]=pe,V[z]=q,te=z;else break e}}return W}function s(V,W){var q=V.sortIndex-W.sortIndex;return q!==0?q:V.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],d=[],h=1,f=null,m=3,_=!1,I=!1,k=!1,P=typeof setTimeout=="function"?setTimeout:null,T=typeof clearTimeout=="function"?clearTimeout:null,x=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(V){for(var W=n(d);W!==null;){if(W.callback===null)r(d);else if(W.startTime<=V)r(d),W.sortIndex=W.expirationTime,e(c,W);else break;W=n(d)}}function C(V){if(k=!1,g(V),!I)if(n(c)!==null)I=!0,ue(R);else{var W=n(d);W!==null&&De(C,W.startTime-V)}}function R(V,W){I=!1,k&&(k=!1,T(w),w=-1),_=!0;var q=m;try{for(g(W),f=n(c);f!==null&&(!(f.expirationTime>W)||V&&!E());){var te=f.callback;if(typeof te=="function"){f.callback=null,m=f.priorityLevel;var ce=te(f.expirationTime<=W);W=t.unstable_now(),typeof ce=="function"?f.callback=ce:f===n(c)&&r(c),g(W)}else r(c);f=n(c)}if(f!==null)var be=!0;else{var $e=n(d);$e!==null&&De(C,$e.startTime-W),be=!1}return be}finally{f=null,m=q,_=!1}}var D=!1,S=null,w=-1,v=5,b=-1;function E(){return!(t.unstable_now()-b<v)}function N(){if(S!==null){var V=t.unstable_now();b=V;var W=!0;try{W=S(!0,V)}finally{W?A():(D=!1,S=null)}}else D=!1}var A;if(typeof x=="function")A=function(){x(N)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,fe=Z.port2;Z.port1.onmessage=N,A=function(){fe.postMessage(null)}}else A=function(){P(N,0)};function ue(V){S=V,D||(D=!0,A())}function De(V,W){w=P(function(){V(t.unstable_now())},W)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(V){V.callback=null},t.unstable_continueExecution=function(){I||_||(I=!0,ue(R))},t.unstable_forceFrameRate=function(V){0>V||125<V?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):v=0<V?Math.floor(1e3/V):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(V){switch(m){case 1:case 2:case 3:var W=3;break;default:W=m}var q=m;m=W;try{return V()}finally{m=q}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(V,W){switch(V){case 1:case 2:case 3:case 4:case 5:break;default:V=3}var q=m;m=V;try{return W()}finally{m=q}},t.unstable_scheduleCallback=function(V,W,q){var te=t.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?te+q:te):q=te,V){case 1:var ce=-1;break;case 2:ce=250;break;case 5:ce=1073741823;break;case 4:ce=1e4;break;default:ce=5e3}return ce=q+ce,V={id:h++,callback:W,priorityLevel:V,startTime:q,expirationTime:ce,sortIndex:-1},q>te?(V.sortIndex=q,e(d,V),n(c)===null&&V===n(d)&&(k?(T(w),w=-1):k=!0,De(C,q-te))):(V.sortIndex=ce,e(c,V),I||_||(I=!0,ue(R))),V},t.unstable_shouldYield=E,t.unstable_wrapCallback=function(V){var W=m;return function(){var q=m;m=W;try{return V.apply(this,arguments)}finally{m=q}}}})(MT);$T.exports=MT;var n2=$T.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var r2=M,Gn=n2;function K(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var VT=new Set,Kc={};function Fo(t,e){Ua(t,e),Ua(t+"Capture",e)}function Ua(t,e){for(Kc[t]=e,t=0;t<e.length;t++)VT.add(e[t])}var us=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ng=Object.prototype.hasOwnProperty,s2=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,K_={},Q_={};function i2(t){return Ng.call(Q_,t)?!0:Ng.call(K_,t)?!1:s2.test(t)?Q_[t]=!0:(K_[t]=!0,!1)}function o2(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function a2(t,e,n,r){if(e===null||typeof e>"u"||o2(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function wn(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var en={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){en[t]=new wn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];en[e]=new wn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){en[t]=new wn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){en[t]=new wn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){en[t]=new wn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){en[t]=new wn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){en[t]=new wn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){en[t]=new wn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){en[t]=new wn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Ax=/[\-:]([a-z])/g;function Px(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Ax,Px);en[e]=new wn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Ax,Px);en[e]=new wn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Ax,Px);en[e]=new wn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){en[t]=new wn(t,1,!1,t.toLowerCase(),null,!1,!1)});en.xlinkHref=new wn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){en[t]=new wn(t,1,!1,t.toLowerCase(),null,!0,!0)});function kx(t,e,n,r){var s=en.hasOwnProperty(e)?en[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(a2(e,n,s,r)&&(n=null),r||s===null?i2(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var vs=r2.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ed=Symbol.for("react.element"),xa=Symbol.for("react.portal"),va=Symbol.for("react.fragment"),Cx=Symbol.for("react.strict_mode"),Dg=Symbol.for("react.profiler"),OT=Symbol.for("react.provider"),LT=Symbol.for("react.context"),Rx=Symbol.for("react.forward_ref"),$g=Symbol.for("react.suspense"),Mg=Symbol.for("react.suspense_list"),jx=Symbol.for("react.memo"),Us=Symbol.for("react.lazy"),FT=Symbol.for("react.offscreen"),Y_=Symbol.iterator;function Zl(t){return t===null||typeof t!="object"?null:(t=Y_&&t[Y_]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Object.assign,vm;function pc(t){if(vm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);vm=e&&e[1]||""}return`
`+vm+t}var _m=!1;function wm(t,e){if(!t||_m)return"";_m=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{_m=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?pc(t):""}function l2(t){switch(t.tag){case 5:return pc(t.type);case 16:return pc("Lazy");case 13:return pc("Suspense");case 19:return pc("SuspenseList");case 0:case 2:case 15:return t=wm(t.type,!1),t;case 11:return t=wm(t.type.render,!1),t;case 1:return t=wm(t.type,!0),t;default:return""}}function Vg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case va:return"Fragment";case xa:return"Portal";case Dg:return"Profiler";case Cx:return"StrictMode";case $g:return"Suspense";case Mg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case LT:return(t.displayName||"Context")+".Consumer";case OT:return(t._context.displayName||"Context")+".Provider";case Rx:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case jx:return e=t.displayName||null,e!==null?e:Vg(t.type)||"Memo";case Us:e=t._payload,t=t._init;try{return Vg(t(e))}catch{}}return null}function c2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Vg(e);case 8:return e===Cx?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Ii(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function zT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function u2(t){var e=zT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Td(t){t._valueTracker||(t._valueTracker=u2(t))}function UT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=zT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Kh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Og(t,e){var n=e.checked;return yt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function J_(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Ii(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function BT(t,e){e=e.checked,e!=null&&kx(t,"checked",e,!1)}function Lg(t,e){BT(t,e);var n=Ii(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Fg(t,e.type,n):e.hasOwnProperty("defaultValue")&&Fg(t,e.type,Ii(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function X_(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Fg(t,e,n){(e!=="number"||Kh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var mc=Array.isArray;function ja(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Ii(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function zg(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(K(91));return yt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Z_(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(K(92));if(mc(n)){if(1<n.length)throw Error(K(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Ii(n)}}function WT(t,e){var n=Ii(e.value),r=Ii(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function ew(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function GT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ug(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?GT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var Sd,HT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(Sd=Sd||document.createElement("div"),Sd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=Sd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Qc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Sc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},d2=["Webkit","ms","Moz","O"];Object.keys(Sc).forEach(function(t){d2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Sc[e]=Sc[t]})});function qT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Sc.hasOwnProperty(t)&&Sc[t]?(""+e).trim():e+"px"}function KT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=qT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var h2=yt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Bg(t,e){if(e){if(h2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(K(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(K(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(K(61))}if(e.style!=null&&typeof e.style!="object")throw Error(K(62))}}function Wg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Gg=null;function Nx(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Hg=null,Na=null,Da=null;function tw(t){if(t=Du(t)){if(typeof Hg!="function")throw Error(K(280));var e=t.stateNode;e&&(e=lp(e),Hg(t.stateNode,t.type,e))}}function QT(t){Na?Da?Da.push(t):Da=[t]:Na=t}function YT(){if(Na){var t=Na,e=Da;if(Da=Na=null,tw(t),e)for(t=0;t<e.length;t++)tw(e[t])}}function JT(t,e){return t(e)}function XT(){}var Im=!1;function ZT(t,e,n){if(Im)return t(e,n);Im=!0;try{return JT(t,e,n)}finally{Im=!1,(Na!==null||Da!==null)&&(XT(),YT())}}function Yc(t,e){var n=t.stateNode;if(n===null)return null;var r=lp(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(K(231,e,typeof n));return n}var qg=!1;if(us)try{var ec={};Object.defineProperty(ec,"passive",{get:function(){qg=!0}}),window.addEventListener("test",ec,ec),window.removeEventListener("test",ec,ec)}catch{qg=!1}function f2(t,e,n,r,s,i,o,a,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var bc=!1,Qh=null,Yh=!1,Kg=null,p2={onError:function(t){bc=!0,Qh=t}};function m2(t,e,n,r,s,i,o,a,c){bc=!1,Qh=null,f2.apply(p2,arguments)}function g2(t,e,n,r,s,i,o,a,c){if(m2.apply(this,arguments),bc){if(bc){var d=Qh;bc=!1,Qh=null}else throw Error(K(198));Yh||(Yh=!0,Kg=d)}}function zo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function eS(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function nw(t){if(zo(t)!==t)throw Error(K(188))}function y2(t){var e=t.alternate;if(!e){if(e=zo(t),e===null)throw Error(K(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return nw(s),t;if(i===r)return nw(s),e;i=i.sibling}throw Error(K(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(K(189))}}if(n.alternate!==r)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?t:e}function tS(t){return t=y2(t),t!==null?nS(t):null}function nS(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=nS(t);if(e!==null)return e;t=t.sibling}return null}var rS=Gn.unstable_scheduleCallback,rw=Gn.unstable_cancelCallback,x2=Gn.unstable_shouldYield,v2=Gn.unstable_requestPaint,wt=Gn.unstable_now,_2=Gn.unstable_getCurrentPriorityLevel,Dx=Gn.unstable_ImmediatePriority,sS=Gn.unstable_UserBlockingPriority,Jh=Gn.unstable_NormalPriority,w2=Gn.unstable_LowPriority,iS=Gn.unstable_IdlePriority,sp=null,zr=null;function I2(t){if(zr&&typeof zr.onCommitFiberRoot=="function")try{zr.onCommitFiberRoot(sp,t,void 0,(t.current.flags&128)===128)}catch{}}var vr=Math.clz32?Math.clz32:S2,E2=Math.log,T2=Math.LN2;function S2(t){return t>>>=0,t===0?32:31-(E2(t)/T2|0)|0}var bd=64,Ad=4194304;function gc(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Xh(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=gc(a):(i&=o,i!==0&&(r=gc(i)))}else o=n&~s,o!==0?r=gc(o):i!==0&&(r=gc(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-vr(e),s=1<<n,r|=t[n],e&=~s;return r}function b2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function A2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-vr(i),a=1<<o,c=s[o];c===-1?(!(a&n)||a&r)&&(s[o]=b2(a,e)):c<=e&&(t.expiredLanes|=a),i&=~a}}function Qg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function oS(){var t=bd;return bd<<=1,!(bd&4194240)&&(bd=64),t}function Em(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function ju(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-vr(e),t[e]=n}function P2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-vr(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function $x(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-vr(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var qe=0;function aS(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var lS,Mx,cS,uS,dS,Yg=!1,Pd=[],oi=null,ai=null,li=null,Jc=new Map,Xc=new Map,Gs=[],k2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function sw(t,e){switch(t){case"focusin":case"focusout":oi=null;break;case"dragenter":case"dragleave":ai=null;break;case"mouseover":case"mouseout":li=null;break;case"pointerover":case"pointerout":Jc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Xc.delete(e.pointerId)}}function tc(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Du(e),e!==null&&Mx(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function C2(t,e,n,r,s){switch(e){case"focusin":return oi=tc(oi,t,e,n,r,s),!0;case"dragenter":return ai=tc(ai,t,e,n,r,s),!0;case"mouseover":return li=tc(li,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Jc.set(i,tc(Jc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,Xc.set(i,tc(Xc.get(i)||null,t,e,n,r,s)),!0}return!1}function hS(t){var e=so(t.target);if(e!==null){var n=zo(e);if(n!==null){if(e=n.tag,e===13){if(e=eS(n),e!==null){t.blockedOn=e,dS(t.priority,function(){cS(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function mh(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Jg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Gg=r,n.target.dispatchEvent(r),Gg=null}else return e=Du(n),e!==null&&Mx(e),t.blockedOn=n,!1;e.shift()}return!0}function iw(t,e,n){mh(t)&&n.delete(e)}function R2(){Yg=!1,oi!==null&&mh(oi)&&(oi=null),ai!==null&&mh(ai)&&(ai=null),li!==null&&mh(li)&&(li=null),Jc.forEach(iw),Xc.forEach(iw)}function nc(t,e){t.blockedOn===e&&(t.blockedOn=null,Yg||(Yg=!0,Gn.unstable_scheduleCallback(Gn.unstable_NormalPriority,R2)))}function Zc(t){function e(s){return nc(s,t)}if(0<Pd.length){nc(Pd[0],t);for(var n=1;n<Pd.length;n++){var r=Pd[n];r.blockedOn===t&&(r.blockedOn=null)}}for(oi!==null&&nc(oi,t),ai!==null&&nc(ai,t),li!==null&&nc(li,t),Jc.forEach(e),Xc.forEach(e),n=0;n<Gs.length;n++)r=Gs[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Gs.length&&(n=Gs[0],n.blockedOn===null);)hS(n),n.blockedOn===null&&Gs.shift()}var $a=vs.ReactCurrentBatchConfig,Zh=!0;function j2(t,e,n,r){var s=qe,i=$a.transition;$a.transition=null;try{qe=1,Vx(t,e,n,r)}finally{qe=s,$a.transition=i}}function N2(t,e,n,r){var s=qe,i=$a.transition;$a.transition=null;try{qe=4,Vx(t,e,n,r)}finally{qe=s,$a.transition=i}}function Vx(t,e,n,r){if(Zh){var s=Jg(t,e,n,r);if(s===null)Nm(t,e,r,ef,n),sw(t,r);else if(C2(s,t,e,n,r))r.stopPropagation();else if(sw(t,r),e&4&&-1<k2.indexOf(t)){for(;s!==null;){var i=Du(s);if(i!==null&&lS(i),i=Jg(t,e,n,r),i===null&&Nm(t,e,r,ef,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else Nm(t,e,r,null,n)}}var ef=null;function Jg(t,e,n,r){if(ef=null,t=Nx(r),t=so(t),t!==null)if(e=zo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=eS(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ef=t,null}function fS(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(_2()){case Dx:return 1;case sS:return 4;case Jh:case w2:return 16;case iS:return 536870912;default:return 16}default:return 16}}var Js=null,Ox=null,gh=null;function pS(){if(gh)return gh;var t,e=Ox,n=e.length,r,s="value"in Js?Js.value:Js.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return gh=s.slice(t,1<r?1-r:void 0)}function yh(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function kd(){return!0}function ow(){return!1}function Kn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?kd:ow,this.isPropagationStopped=ow,this}return yt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=kd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=kd)},persist:function(){},isPersistent:kd}),e}var Il={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lx=Kn(Il),Nu=yt({},Il,{view:0,detail:0}),D2=Kn(Nu),Tm,Sm,rc,ip=yt({},Nu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Fx,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==rc&&(rc&&t.type==="mousemove"?(Tm=t.screenX-rc.screenX,Sm=t.screenY-rc.screenY):Sm=Tm=0,rc=t),Tm)},movementY:function(t){return"movementY"in t?t.movementY:Sm}}),aw=Kn(ip),$2=yt({},ip,{dataTransfer:0}),M2=Kn($2),V2=yt({},Nu,{relatedTarget:0}),bm=Kn(V2),O2=yt({},Il,{animationName:0,elapsedTime:0,pseudoElement:0}),L2=Kn(O2),F2=yt({},Il,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),z2=Kn(F2),U2=yt({},Il,{data:0}),lw=Kn(U2),B2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},W2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},G2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function H2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=G2[t])?!!e[t]:!1}function Fx(){return H2}var q2=yt({},Nu,{key:function(t){if(t.key){var e=B2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=yh(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?W2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Fx,charCode:function(t){return t.type==="keypress"?yh(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?yh(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),K2=Kn(q2),Q2=yt({},ip,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cw=Kn(Q2),Y2=yt({},Nu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Fx}),J2=Kn(Y2),X2=yt({},Il,{propertyName:0,elapsedTime:0,pseudoElement:0}),Z2=Kn(X2),ej=yt({},ip,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),tj=Kn(ej),nj=[9,13,27,32],zx=us&&"CompositionEvent"in window,Ac=null;us&&"documentMode"in document&&(Ac=document.documentMode);var rj=us&&"TextEvent"in window&&!Ac,mS=us&&(!zx||Ac&&8<Ac&&11>=Ac),uw=" ",dw=!1;function gS(t,e){switch(t){case"keyup":return nj.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yS(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _a=!1;function sj(t,e){switch(t){case"compositionend":return yS(e);case"keypress":return e.which!==32?null:(dw=!0,uw);case"textInput":return t=e.data,t===uw&&dw?null:t;default:return null}}function ij(t,e){if(_a)return t==="compositionend"||!zx&&gS(t,e)?(t=pS(),gh=Ox=Js=null,_a=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return mS&&e.locale!=="ko"?null:e.data;default:return null}}var oj={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function hw(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!oj[t.type]:e==="textarea"}function xS(t,e,n,r){QT(r),e=tf(e,"onChange"),0<e.length&&(n=new Lx("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var Pc=null,eu=null;function aj(t){kS(t,0)}function op(t){var e=Ea(t);if(UT(e))return t}function lj(t,e){if(t==="change")return e}var vS=!1;if(us){var Am;if(us){var Pm="oninput"in document;if(!Pm){var fw=document.createElement("div");fw.setAttribute("oninput","return;"),Pm=typeof fw.oninput=="function"}Am=Pm}else Am=!1;vS=Am&&(!document.documentMode||9<document.documentMode)}function pw(){Pc&&(Pc.detachEvent("onpropertychange",_S),eu=Pc=null)}function _S(t){if(t.propertyName==="value"&&op(eu)){var e=[];xS(e,eu,t,Nx(t)),ZT(aj,e)}}function cj(t,e,n){t==="focusin"?(pw(),Pc=e,eu=n,Pc.attachEvent("onpropertychange",_S)):t==="focusout"&&pw()}function uj(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return op(eu)}function dj(t,e){if(t==="click")return op(e)}function hj(t,e){if(t==="input"||t==="change")return op(e)}function fj(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Er=typeof Object.is=="function"?Object.is:fj;function tu(t,e){if(Er(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Ng.call(e,s)||!Er(t[s],e[s]))return!1}return!0}function mw(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function gw(t,e){var n=mw(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=mw(n)}}function wS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?wS(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function IS(){for(var t=window,e=Kh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Kh(t.document)}return e}function Ux(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function pj(t){var e=IS(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&wS(n.ownerDocument.documentElement,n)){if(r!==null&&Ux(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=gw(n,i);var o=gw(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var mj=us&&"documentMode"in document&&11>=document.documentMode,wa=null,Xg=null,kc=null,Zg=!1;function yw(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Zg||wa==null||wa!==Kh(r)||(r=wa,"selectionStart"in r&&Ux(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),kc&&tu(kc,r)||(kc=r,r=tf(Xg,"onSelect"),0<r.length&&(e=new Lx("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=wa)))}function Cd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Ia={animationend:Cd("Animation","AnimationEnd"),animationiteration:Cd("Animation","AnimationIteration"),animationstart:Cd("Animation","AnimationStart"),transitionend:Cd("Transition","TransitionEnd")},km={},ES={};us&&(ES=document.createElement("div").style,"AnimationEvent"in window||(delete Ia.animationend.animation,delete Ia.animationiteration.animation,delete Ia.animationstart.animation),"TransitionEvent"in window||delete Ia.transitionend.transition);function ap(t){if(km[t])return km[t];if(!Ia[t])return t;var e=Ia[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in ES)return km[t]=e[n];return t}var TS=ap("animationend"),SS=ap("animationiteration"),bS=ap("animationstart"),AS=ap("transitionend"),PS=new Map,xw="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Pi(t,e){PS.set(t,e),Fo(e,[t])}for(var Cm=0;Cm<xw.length;Cm++){var Rm=xw[Cm],gj=Rm.toLowerCase(),yj=Rm[0].toUpperCase()+Rm.slice(1);Pi(gj,"on"+yj)}Pi(TS,"onAnimationEnd");Pi(SS,"onAnimationIteration");Pi(bS,"onAnimationStart");Pi("dblclick","onDoubleClick");Pi("focusin","onFocus");Pi("focusout","onBlur");Pi(AS,"onTransitionEnd");Ua("onMouseEnter",["mouseout","mouseover"]);Ua("onMouseLeave",["mouseout","mouseover"]);Ua("onPointerEnter",["pointerout","pointerover"]);Ua("onPointerLeave",["pointerout","pointerover"]);Fo("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Fo("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Fo("onBeforeInput",["compositionend","keypress","textInput","paste"]);Fo("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Fo("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Fo("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var yc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xj=new Set("cancel close invalid load scroll toggle".split(" ").concat(yc));function vw(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,g2(r,e,void 0,t),t.currentTarget=null}function kS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==i&&s.isPropagationStopped())break e;vw(s,a,d),i=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,d=a.currentTarget,a=a.listener,c!==i&&s.isPropagationStopped())break e;vw(s,a,d),i=c}}}if(Yh)throw t=Kg,Yh=!1,Kg=null,t}function st(t,e){var n=e[sy];n===void 0&&(n=e[sy]=new Set);var r=t+"__bubble";n.has(r)||(CS(e,t,2,!1),n.add(r))}function jm(t,e,n){var r=0;e&&(r|=4),CS(n,t,r,e)}var Rd="_reactListening"+Math.random().toString(36).slice(2);function nu(t){if(!t[Rd]){t[Rd]=!0,VT.forEach(function(n){n!=="selectionchange"&&(xj.has(n)||jm(n,!1,t),jm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Rd]||(e[Rd]=!0,jm("selectionchange",!1,e))}}function CS(t,e,n,r){switch(fS(e)){case 1:var s=j2;break;case 4:s=N2;break;default:s=Vx}n=s.bind(null,e,n,t),s=void 0,!qg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function Nm(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;a!==null;){if(o=so(a),o===null)return;if(c=o.tag,c===5||c===6){r=i=o;continue e}a=a.parentNode}}r=r.return}ZT(function(){var d=i,h=Nx(n),f=[];e:{var m=PS.get(t);if(m!==void 0){var _=Lx,I=t;switch(t){case"keypress":if(yh(n)===0)break e;case"keydown":case"keyup":_=K2;break;case"focusin":I="focus",_=bm;break;case"focusout":I="blur",_=bm;break;case"beforeblur":case"afterblur":_=bm;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":_=aw;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":_=M2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":_=J2;break;case TS:case SS:case bS:_=L2;break;case AS:_=Z2;break;case"scroll":_=D2;break;case"wheel":_=tj;break;case"copy":case"cut":case"paste":_=z2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":_=cw}var k=(e&4)!==0,P=!k&&t==="scroll",T=k?m!==null?m+"Capture":null:m;k=[];for(var x=d,g;x!==null;){g=x;var C=g.stateNode;if(g.tag===5&&C!==null&&(g=C,T!==null&&(C=Yc(x,T),C!=null&&k.push(ru(x,C,g)))),P)break;x=x.return}0<k.length&&(m=new _(m,I,null,n,h),f.push({event:m,listeners:k}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",_=t==="mouseout"||t==="pointerout",m&&n!==Gg&&(I=n.relatedTarget||n.fromElement)&&(so(I)||I[ds]))break e;if((_||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,_?(I=n.relatedTarget||n.toElement,_=d,I=I?so(I):null,I!==null&&(P=zo(I),I!==P||I.tag!==5&&I.tag!==6)&&(I=null)):(_=null,I=d),_!==I)){if(k=aw,C="onMouseLeave",T="onMouseEnter",x="mouse",(t==="pointerout"||t==="pointerover")&&(k=cw,C="onPointerLeave",T="onPointerEnter",x="pointer"),P=_==null?m:Ea(_),g=I==null?m:Ea(I),m=new k(C,x+"leave",_,n,h),m.target=P,m.relatedTarget=g,C=null,so(h)===d&&(k=new k(T,x+"enter",I,n,h),k.target=g,k.relatedTarget=P,C=k),P=C,_&&I)t:{for(k=_,T=I,x=0,g=k;g;g=Zo(g))x++;for(g=0,C=T;C;C=Zo(C))g++;for(;0<x-g;)k=Zo(k),x--;for(;0<g-x;)T=Zo(T),g--;for(;x--;){if(k===T||T!==null&&k===T.alternate)break t;k=Zo(k),T=Zo(T)}k=null}else k=null;_!==null&&_w(f,m,_,k,!1),I!==null&&P!==null&&_w(f,P,I,k,!0)}}e:{if(m=d?Ea(d):window,_=m.nodeName&&m.nodeName.toLowerCase(),_==="select"||_==="input"&&m.type==="file")var R=lj;else if(hw(m))if(vS)R=hj;else{R=uj;var D=cj}else(_=m.nodeName)&&_.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(R=dj);if(R&&(R=R(t,d))){xS(f,R,n,h);break e}D&&D(t,m,d),t==="focusout"&&(D=m._wrapperState)&&D.controlled&&m.type==="number"&&Fg(m,"number",m.value)}switch(D=d?Ea(d):window,t){case"focusin":(hw(D)||D.contentEditable==="true")&&(wa=D,Xg=d,kc=null);break;case"focusout":kc=Xg=wa=null;break;case"mousedown":Zg=!0;break;case"contextmenu":case"mouseup":case"dragend":Zg=!1,yw(f,n,h);break;case"selectionchange":if(mj)break;case"keydown":case"keyup":yw(f,n,h)}var S;if(zx)e:{switch(t){case"compositionstart":var w="onCompositionStart";break e;case"compositionend":w="onCompositionEnd";break e;case"compositionupdate":w="onCompositionUpdate";break e}w=void 0}else _a?gS(t,n)&&(w="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(w="onCompositionStart");w&&(mS&&n.locale!=="ko"&&(_a||w!=="onCompositionStart"?w==="onCompositionEnd"&&_a&&(S=pS()):(Js=h,Ox="value"in Js?Js.value:Js.textContent,_a=!0)),D=tf(d,w),0<D.length&&(w=new lw(w,t,null,n,h),f.push({event:w,listeners:D}),S?w.data=S:(S=yS(n),S!==null&&(w.data=S)))),(S=rj?sj(t,n):ij(t,n))&&(d=tf(d,"onBeforeInput"),0<d.length&&(h=new lw("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=S))}kS(f,e)})}function ru(t,e,n){return{instance:t,listener:e,currentTarget:n}}function tf(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Yc(t,n),i!=null&&r.unshift(ru(t,i,s)),i=Yc(t,e),i!=null&&r.push(ru(t,i,s))),t=t.return}return r}function Zo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function _w(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,s?(c=Yc(n,i),c!=null&&o.unshift(ru(n,c,a))):s||(c=Yc(n,i),c!=null&&o.push(ru(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var vj=/\r\n?/g,_j=/\u0000|\uFFFD/g;function ww(t){return(typeof t=="string"?t:""+t).replace(vj,`
`).replace(_j,"")}function jd(t,e,n){if(e=ww(e),ww(t)!==e&&n)throw Error(K(425))}function nf(){}var ey=null,ty=null;function ny(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var ry=typeof setTimeout=="function"?setTimeout:void 0,wj=typeof clearTimeout=="function"?clearTimeout:void 0,Iw=typeof Promise=="function"?Promise:void 0,Ij=typeof queueMicrotask=="function"?queueMicrotask:typeof Iw<"u"?function(t){return Iw.resolve(null).then(t).catch(Ej)}:ry;function Ej(t){setTimeout(function(){throw t})}function Dm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Zc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Zc(e)}function ci(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Ew(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var El=Math.random().toString(36).slice(2),Mr="__reactFiber$"+El,su="__reactProps$"+El,ds="__reactContainer$"+El,sy="__reactEvents$"+El,Tj="__reactListeners$"+El,Sj="__reactHandles$"+El;function so(t){var e=t[Mr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ds]||n[Mr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ew(t);t!==null;){if(n=t[Mr])return n;t=Ew(t)}return e}t=n,n=t.parentNode}return null}function Du(t){return t=t[Mr]||t[ds],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Ea(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(K(33))}function lp(t){return t[su]||null}var iy=[],Ta=-1;function ki(t){return{current:t}}function ot(t){0>Ta||(t.current=iy[Ta],iy[Ta]=null,Ta--)}function et(t,e){Ta++,iy[Ta]=t.current,t.current=e}var Ei={},hn=ki(Ei),An=ki(!1),_o=Ei;function Ba(t,e){var n=t.type.contextTypes;if(!n)return Ei;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function Pn(t){return t=t.childContextTypes,t!=null}function rf(){ot(An),ot(hn)}function Tw(t,e,n){if(hn.current!==Ei)throw Error(K(168));et(hn,e),et(An,n)}function RS(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(K(108,c2(t)||"Unknown",s));return yt({},n,r)}function sf(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ei,_o=hn.current,et(hn,t),et(An,An.current),!0}function Sw(t,e,n){var r=t.stateNode;if(!r)throw Error(K(169));n?(t=RS(t,e,_o),r.__reactInternalMemoizedMergedChildContext=t,ot(An),ot(hn),et(hn,t)):ot(An),et(An,n)}var Jr=null,cp=!1,$m=!1;function jS(t){Jr===null?Jr=[t]:Jr.push(t)}function bj(t){cp=!0,jS(t)}function Ci(){if(!$m&&Jr!==null){$m=!0;var t=0,e=qe;try{var n=Jr;for(qe=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Jr=null,cp=!1}catch(s){throw Jr!==null&&(Jr=Jr.slice(t+1)),rS(Dx,Ci),s}finally{qe=e,$m=!1}}return null}var Sa=[],ba=0,of=null,af=0,Xn=[],Zn=0,wo=null,es=1,ts="";function Ki(t,e){Sa[ba++]=af,Sa[ba++]=of,of=t,af=e}function NS(t,e,n){Xn[Zn++]=es,Xn[Zn++]=ts,Xn[Zn++]=wo,wo=t;var r=es;t=ts;var s=32-vr(r)-1;r&=~(1<<s),n+=1;var i=32-vr(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,es=1<<32-vr(e)+s|n<<s|r,ts=i+t}else es=1<<i|n<<s|r,ts=t}function Bx(t){t.return!==null&&(Ki(t,1),NS(t,1,0))}function Wx(t){for(;t===of;)of=Sa[--ba],Sa[ba]=null,af=Sa[--ba],Sa[ba]=null;for(;t===wo;)wo=Xn[--Zn],Xn[Zn]=null,ts=Xn[--Zn],Xn[Zn]=null,es=Xn[--Zn],Xn[Zn]=null}var Bn=null,zn=null,ut=!1,gr=null;function DS(t,e){var n=er(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function bw(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Bn=t,zn=ci(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Bn=t,zn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=wo!==null?{id:es,overflow:ts}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=er(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Bn=t,zn=null,!0):!1;default:return!1}}function oy(t){return(t.mode&1)!==0&&(t.flags&128)===0}function ay(t){if(ut){var e=zn;if(e){var n=e;if(!bw(t,e)){if(oy(t))throw Error(K(418));e=ci(n.nextSibling);var r=Bn;e&&bw(t,e)?DS(r,n):(t.flags=t.flags&-4097|2,ut=!1,Bn=t)}}else{if(oy(t))throw Error(K(418));t.flags=t.flags&-4097|2,ut=!1,Bn=t}}}function Aw(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Bn=t}function Nd(t){if(t!==Bn)return!1;if(!ut)return Aw(t),ut=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!ny(t.type,t.memoizedProps)),e&&(e=zn)){if(oy(t))throw $S(),Error(K(418));for(;e;)DS(t,e),e=ci(e.nextSibling)}if(Aw(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(K(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){zn=ci(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}zn=null}}else zn=Bn?ci(t.stateNode.nextSibling):null;return!0}function $S(){for(var t=zn;t;)t=ci(t.nextSibling)}function Wa(){zn=Bn=null,ut=!1}function Gx(t){gr===null?gr=[t]:gr.push(t)}var Aj=vs.ReactCurrentBatchConfig;function sc(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(K(309));var r=n.stateNode}if(!r)throw Error(K(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(K(284));if(!n._owner)throw Error(K(290,t))}return t}function Dd(t,e){throw t=Object.prototype.toString.call(e),Error(K(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Pw(t){var e=t._init;return e(t._payload)}function MS(t){function e(T,x){if(t){var g=T.deletions;g===null?(T.deletions=[x],T.flags|=16):g.push(x)}}function n(T,x){if(!t)return null;for(;x!==null;)e(T,x),x=x.sibling;return null}function r(T,x){for(T=new Map;x!==null;)x.key!==null?T.set(x.key,x):T.set(x.index,x),x=x.sibling;return T}function s(T,x){return T=fi(T,x),T.index=0,T.sibling=null,T}function i(T,x,g){return T.index=g,t?(g=T.alternate,g!==null?(g=g.index,g<x?(T.flags|=2,x):g):(T.flags|=2,x)):(T.flags|=1048576,x)}function o(T){return t&&T.alternate===null&&(T.flags|=2),T}function a(T,x,g,C){return x===null||x.tag!==6?(x=Um(g,T.mode,C),x.return=T,x):(x=s(x,g),x.return=T,x)}function c(T,x,g,C){var R=g.type;return R===va?h(T,x,g.props.children,C,g.key):x!==null&&(x.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Us&&Pw(R)===x.type)?(C=s(x,g.props),C.ref=sc(T,x,g),C.return=T,C):(C=Th(g.type,g.key,g.props,null,T.mode,C),C.ref=sc(T,x,g),C.return=T,C)}function d(T,x,g,C){return x===null||x.tag!==4||x.stateNode.containerInfo!==g.containerInfo||x.stateNode.implementation!==g.implementation?(x=Bm(g,T.mode,C),x.return=T,x):(x=s(x,g.children||[]),x.return=T,x)}function h(T,x,g,C,R){return x===null||x.tag!==7?(x=mo(g,T.mode,C,R),x.return=T,x):(x=s(x,g),x.return=T,x)}function f(T,x,g){if(typeof x=="string"&&x!==""||typeof x=="number")return x=Um(""+x,T.mode,g),x.return=T,x;if(typeof x=="object"&&x!==null){switch(x.$$typeof){case Ed:return g=Th(x.type,x.key,x.props,null,T.mode,g),g.ref=sc(T,null,x),g.return=T,g;case xa:return x=Bm(x,T.mode,g),x.return=T,x;case Us:var C=x._init;return f(T,C(x._payload),g)}if(mc(x)||Zl(x))return x=mo(x,T.mode,g,null),x.return=T,x;Dd(T,x)}return null}function m(T,x,g,C){var R=x!==null?x.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return R!==null?null:a(T,x,""+g,C);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case Ed:return g.key===R?c(T,x,g,C):null;case xa:return g.key===R?d(T,x,g,C):null;case Us:return R=g._init,m(T,x,R(g._payload),C)}if(mc(g)||Zl(g))return R!==null?null:h(T,x,g,C,null);Dd(T,g)}return null}function _(T,x,g,C,R){if(typeof C=="string"&&C!==""||typeof C=="number")return T=T.get(g)||null,a(x,T,""+C,R);if(typeof C=="object"&&C!==null){switch(C.$$typeof){case Ed:return T=T.get(C.key===null?g:C.key)||null,c(x,T,C,R);case xa:return T=T.get(C.key===null?g:C.key)||null,d(x,T,C,R);case Us:var D=C._init;return _(T,x,g,D(C._payload),R)}if(mc(C)||Zl(C))return T=T.get(g)||null,h(x,T,C,R,null);Dd(x,C)}return null}function I(T,x,g,C){for(var R=null,D=null,S=x,w=x=0,v=null;S!==null&&w<g.length;w++){S.index>w?(v=S,S=null):v=S.sibling;var b=m(T,S,g[w],C);if(b===null){S===null&&(S=v);break}t&&S&&b.alternate===null&&e(T,S),x=i(b,x,w),D===null?R=b:D.sibling=b,D=b,S=v}if(w===g.length)return n(T,S),ut&&Ki(T,w),R;if(S===null){for(;w<g.length;w++)S=f(T,g[w],C),S!==null&&(x=i(S,x,w),D===null?R=S:D.sibling=S,D=S);return ut&&Ki(T,w),R}for(S=r(T,S);w<g.length;w++)v=_(S,T,w,g[w],C),v!==null&&(t&&v.alternate!==null&&S.delete(v.key===null?w:v.key),x=i(v,x,w),D===null?R=v:D.sibling=v,D=v);return t&&S.forEach(function(E){return e(T,E)}),ut&&Ki(T,w),R}function k(T,x,g,C){var R=Zl(g);if(typeof R!="function")throw Error(K(150));if(g=R.call(g),g==null)throw Error(K(151));for(var D=R=null,S=x,w=x=0,v=null,b=g.next();S!==null&&!b.done;w++,b=g.next()){S.index>w?(v=S,S=null):v=S.sibling;var E=m(T,S,b.value,C);if(E===null){S===null&&(S=v);break}t&&S&&E.alternate===null&&e(T,S),x=i(E,x,w),D===null?R=E:D.sibling=E,D=E,S=v}if(b.done)return n(T,S),ut&&Ki(T,w),R;if(S===null){for(;!b.done;w++,b=g.next())b=f(T,b.value,C),b!==null&&(x=i(b,x,w),D===null?R=b:D.sibling=b,D=b);return ut&&Ki(T,w),R}for(S=r(T,S);!b.done;w++,b=g.next())b=_(S,T,w,b.value,C),b!==null&&(t&&b.alternate!==null&&S.delete(b.key===null?w:b.key),x=i(b,x,w),D===null?R=b:D.sibling=b,D=b);return t&&S.forEach(function(N){return e(T,N)}),ut&&Ki(T,w),R}function P(T,x,g,C){if(typeof g=="object"&&g!==null&&g.type===va&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case Ed:e:{for(var R=g.key,D=x;D!==null;){if(D.key===R){if(R=g.type,R===va){if(D.tag===7){n(T,D.sibling),x=s(D,g.props.children),x.return=T,T=x;break e}}else if(D.elementType===R||typeof R=="object"&&R!==null&&R.$$typeof===Us&&Pw(R)===D.type){n(T,D.sibling),x=s(D,g.props),x.ref=sc(T,D,g),x.return=T,T=x;break e}n(T,D);break}else e(T,D);D=D.sibling}g.type===va?(x=mo(g.props.children,T.mode,C,g.key),x.return=T,T=x):(C=Th(g.type,g.key,g.props,null,T.mode,C),C.ref=sc(T,x,g),C.return=T,T=C)}return o(T);case xa:e:{for(D=g.key;x!==null;){if(x.key===D)if(x.tag===4&&x.stateNode.containerInfo===g.containerInfo&&x.stateNode.implementation===g.implementation){n(T,x.sibling),x=s(x,g.children||[]),x.return=T,T=x;break e}else{n(T,x);break}else e(T,x);x=x.sibling}x=Bm(g,T.mode,C),x.return=T,T=x}return o(T);case Us:return D=g._init,P(T,x,D(g._payload),C)}if(mc(g))return I(T,x,g,C);if(Zl(g))return k(T,x,g,C);Dd(T,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,x!==null&&x.tag===6?(n(T,x.sibling),x=s(x,g),x.return=T,T=x):(n(T,x),x=Um(g,T.mode,C),x.return=T,T=x),o(T)):n(T,x)}return P}var Ga=MS(!0),VS=MS(!1),lf=ki(null),cf=null,Aa=null,Hx=null;function qx(){Hx=Aa=cf=null}function Kx(t){var e=lf.current;ot(lf),t._currentValue=e}function ly(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Ma(t,e){cf=t,Hx=Aa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Tn=!0),t.firstContext=null)}function rr(t){var e=t._currentValue;if(Hx!==t)if(t={context:t,memoizedValue:e,next:null},Aa===null){if(cf===null)throw Error(K(308));Aa=t,cf.dependencies={lanes:0,firstContext:t}}else Aa=Aa.next=t;return e}var io=null;function Qx(t){io===null?io=[t]:io.push(t)}function OS(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Qx(e)):(n.next=s.next,s.next=n),e.interleaved=n,hs(t,r)}function hs(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Bs=!1;function Yx(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function LS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function is(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ui(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Ve&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,hs(t,n)}return s=r.interleaved,s===null?(e.next=e,Qx(r)):(e.next=s.next,s.next=e),r.interleaved=e,hs(t,n)}function xh(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,$x(t,n)}}function kw(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function uf(t,e,n,r){var s=t.updateQueue;Bs=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var c=a,d=c.next;c.next=null,o===null?i=d:o.next=d,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;o=0,h=d=c=null,a=i;do{var m=a.lane,_=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:_,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var I=t,k=a;switch(m=e,_=n,k.tag){case 1:if(I=k.payload,typeof I=="function"){f=I.call(_,f,m);break e}f=I;break e;case 3:I.flags=I.flags&-65537|128;case 0:if(I=k.payload,m=typeof I=="function"?I.call(_,f,m):I,m==null)break e;f=yt({},f,m);break e;case 2:Bs=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else _={eventTime:_,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=_,c=f):h=h.next=_,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);Eo|=o,t.lanes=o,t.memoizedState=f}}function Cw(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(K(191,s));s.call(r)}}}var $u={},Ur=ki($u),iu=ki($u),ou=ki($u);function oo(t){if(t===$u)throw Error(K(174));return t}function Jx(t,e){switch(et(ou,e),et(iu,t),et(Ur,$u),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Ug(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Ug(e,t)}ot(Ur),et(Ur,e)}function Ha(){ot(Ur),ot(iu),ot(ou)}function FS(t){oo(ou.current);var e=oo(Ur.current),n=Ug(e,t.type);e!==n&&(et(iu,t),et(Ur,n))}function Xx(t){iu.current===t&&(ot(Ur),ot(iu))}var ht=ki(0);function df(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Mm=[];function Zx(){for(var t=0;t<Mm.length;t++)Mm[t]._workInProgressVersionPrimary=null;Mm.length=0}var vh=vs.ReactCurrentDispatcher,Vm=vs.ReactCurrentBatchConfig,Io=0,gt=null,jt=null,Ft=null,hf=!1,Cc=!1,au=0,Pj=0;function nn(){throw Error(K(321))}function ev(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Er(t[n],e[n]))return!1;return!0}function tv(t,e,n,r,s,i){if(Io=i,gt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,vh.current=t===null||t.memoizedState===null?jj:Nj,t=n(r,s),Cc){i=0;do{if(Cc=!1,au=0,25<=i)throw Error(K(301));i+=1,Ft=jt=null,e.updateQueue=null,vh.current=Dj,t=n(r,s)}while(Cc)}if(vh.current=ff,e=jt!==null&&jt.next!==null,Io=0,Ft=jt=gt=null,hf=!1,e)throw Error(K(300));return t}function nv(){var t=au!==0;return au=0,t}function jr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ft===null?gt.memoizedState=Ft=t:Ft=Ft.next=t,Ft}function sr(){if(jt===null){var t=gt.alternate;t=t!==null?t.memoizedState:null}else t=jt.next;var e=Ft===null?gt.memoizedState:Ft.next;if(e!==null)Ft=e,jt=t;else{if(t===null)throw Error(K(310));jt=t,t={memoizedState:jt.memoizedState,baseState:jt.baseState,baseQueue:jt.baseQueue,queue:jt.queue,next:null},Ft===null?gt.memoizedState=Ft=t:Ft=Ft.next=t}return Ft}function lu(t,e){return typeof e=="function"?e(t):e}function Om(t){var e=sr(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=jt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,c=null,d=i;do{var h=d.lane;if((Io&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=f,o=r):c=c.next=f,gt.lanes|=h,Eo|=h}d=d.next}while(d!==null&&d!==i);c===null?o=r:c.next=a,Er(r,e.memoizedState)||(Tn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,gt.lanes|=i,Eo|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Lm(t){var e=sr(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);Er(i,e.memoizedState)||(Tn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function zS(){}function US(t,e){var n=gt,r=sr(),s=e(),i=!Er(r.memoizedState,s);if(i&&(r.memoizedState=s,Tn=!0),r=r.queue,rv(GS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||Ft!==null&&Ft.memoizedState.tag&1){if(n.flags|=2048,cu(9,WS.bind(null,n,r,s,e),void 0,null),Bt===null)throw Error(K(349));Io&30||BS(n,e,s)}return s}function BS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function WS(t,e,n,r){e.value=n,e.getSnapshot=r,HS(e)&&qS(t)}function GS(t,e,n){return n(function(){HS(e)&&qS(t)})}function HS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Er(t,n)}catch{return!0}}function qS(t){var e=hs(t,1);e!==null&&_r(e,t,1,-1)}function Rw(t){var e=jr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:lu,lastRenderedState:t},e.queue=t,t=t.dispatch=Rj.bind(null,gt,t),[e.memoizedState,t]}function cu(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=gt.updateQueue,e===null?(e={lastEffect:null,stores:null},gt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function KS(){return sr().memoizedState}function _h(t,e,n,r){var s=jr();gt.flags|=t,s.memoizedState=cu(1|e,n,void 0,r===void 0?null:r)}function up(t,e,n,r){var s=sr();r=r===void 0?null:r;var i=void 0;if(jt!==null){var o=jt.memoizedState;if(i=o.destroy,r!==null&&ev(r,o.deps)){s.memoizedState=cu(e,n,i,r);return}}gt.flags|=t,s.memoizedState=cu(1|e,n,i,r)}function jw(t,e){return _h(8390656,8,t,e)}function rv(t,e){return up(2048,8,t,e)}function QS(t,e){return up(4,2,t,e)}function YS(t,e){return up(4,4,t,e)}function JS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function XS(t,e,n){return n=n!=null?n.concat([t]):null,up(4,4,JS.bind(null,e,t),n)}function sv(){}function ZS(t,e){var n=sr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&ev(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function eb(t,e){var n=sr();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&ev(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function tb(t,e,n){return Io&21?(Er(n,e)||(n=oS(),gt.lanes|=n,Eo|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Tn=!0),t.memoizedState=n)}function kj(t,e){var n=qe;qe=n!==0&&4>n?n:4,t(!0);var r=Vm.transition;Vm.transition={};try{t(!1),e()}finally{qe=n,Vm.transition=r}}function nb(){return sr().memoizedState}function Cj(t,e,n){var r=hi(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},rb(t))sb(e,n);else if(n=OS(t,e,n,r),n!==null){var s=vn();_r(n,t,r,s),ib(n,e,r)}}function Rj(t,e,n){var r=hi(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(rb(t))sb(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,Er(a,o)){var c=e.interleaved;c===null?(s.next=s,Qx(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=OS(t,e,s,r),n!==null&&(s=vn(),_r(n,t,r,s),ib(n,e,r))}}function rb(t){var e=t.alternate;return t===gt||e!==null&&e===gt}function sb(t,e){Cc=hf=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function ib(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,$x(t,n)}}var ff={readContext:rr,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useInsertionEffect:nn,useLayoutEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useMutableSource:nn,useSyncExternalStore:nn,useId:nn,unstable_isNewReconciler:!1},jj={readContext:rr,useCallback:function(t,e){return jr().memoizedState=[t,e===void 0?null:e],t},useContext:rr,useEffect:jw,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,_h(4194308,4,JS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return _h(4194308,4,t,e)},useInsertionEffect:function(t,e){return _h(4,2,t,e)},useMemo:function(t,e){var n=jr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=jr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=Cj.bind(null,gt,t),[r.memoizedState,t]},useRef:function(t){var e=jr();return t={current:t},e.memoizedState=t},useState:Rw,useDebugValue:sv,useDeferredValue:function(t){return jr().memoizedState=t},useTransition:function(){var t=Rw(!1),e=t[0];return t=kj.bind(null,t[1]),jr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=gt,s=jr();if(ut){if(n===void 0)throw Error(K(407));n=n()}else{if(n=e(),Bt===null)throw Error(K(349));Io&30||BS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,jw(GS.bind(null,r,i,t),[t]),r.flags|=2048,cu(9,WS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=jr(),e=Bt.identifierPrefix;if(ut){var n=ts,r=es;n=(r&~(1<<32-vr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=au++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Pj++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Nj={readContext:rr,useCallback:ZS,useContext:rr,useEffect:rv,useImperativeHandle:XS,useInsertionEffect:QS,useLayoutEffect:YS,useMemo:eb,useReducer:Om,useRef:KS,useState:function(){return Om(lu)},useDebugValue:sv,useDeferredValue:function(t){var e=sr();return tb(e,jt.memoizedState,t)},useTransition:function(){var t=Om(lu)[0],e=sr().memoizedState;return[t,e]},useMutableSource:zS,useSyncExternalStore:US,useId:nb,unstable_isNewReconciler:!1},Dj={readContext:rr,useCallback:ZS,useContext:rr,useEffect:rv,useImperativeHandle:XS,useInsertionEffect:QS,useLayoutEffect:YS,useMemo:eb,useReducer:Lm,useRef:KS,useState:function(){return Lm(lu)},useDebugValue:sv,useDeferredValue:function(t){var e=sr();return jt===null?e.memoizedState=t:tb(e,jt.memoizedState,t)},useTransition:function(){var t=Lm(lu)[0],e=sr().memoizedState;return[t,e]},useMutableSource:zS,useSyncExternalStore:US,useId:nb,unstable_isNewReconciler:!1};function hr(t,e){if(t&&t.defaultProps){e=yt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function cy(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:yt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var dp={isMounted:function(t){return(t=t._reactInternals)?zo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=vn(),s=hi(t),i=is(r,s);i.payload=e,n!=null&&(i.callback=n),e=ui(t,i,s),e!==null&&(_r(e,t,s,r),xh(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=vn(),s=hi(t),i=is(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=ui(t,i,s),e!==null&&(_r(e,t,s,r),xh(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=vn(),r=hi(t),s=is(n,r);s.tag=2,e!=null&&(s.callback=e),e=ui(t,s,r),e!==null&&(_r(e,t,r,n),xh(e,t,r))}};function Nw(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!tu(n,r)||!tu(s,i):!0}function ob(t,e,n){var r=!1,s=Ei,i=e.contextType;return typeof i=="object"&&i!==null?i=rr(i):(s=Pn(e)?_o:hn.current,r=e.contextTypes,i=(r=r!=null)?Ba(t,s):Ei),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=dp,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function Dw(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&dp.enqueueReplaceState(e,e.state,null)}function uy(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Yx(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=rr(i):(i=Pn(e)?_o:hn.current,s.context=Ba(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(cy(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&dp.enqueueReplaceState(s,s.state,null),uf(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function qa(t,e){try{var n="",r=e;do n+=l2(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Fm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function dy(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var $j=typeof WeakMap=="function"?WeakMap:Map;function ab(t,e,n){n=is(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){mf||(mf=!0,wy=r),dy(t,e)},n}function lb(t,e,n){n=is(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){dy(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){dy(t,e),typeof r!="function"&&(di===null?di=new Set([this]):di.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function $w(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new $j;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=Qj.bind(null,t,e,n),e.then(t,t))}function Mw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Vw(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=is(-1,1),e.tag=2,ui(n,e,1))),n.lanes|=1),t)}var Mj=vs.ReactCurrentOwner,Tn=!1;function mn(t,e,n,r){e.child=t===null?VS(e,null,n,r):Ga(e,t.child,n,r)}function Ow(t,e,n,r,s){n=n.render;var i=e.ref;return Ma(e,s),r=tv(t,e,n,r,i,s),n=nv(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,fs(t,e,s)):(ut&&n&&Bx(e),e.flags|=1,mn(t,e,r,s),e.child)}function Lw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!hv(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,cb(t,e,i,r,s)):(t=Th(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:tu,n(o,r)&&t.ref===e.ref)return fs(t,e,s)}return e.flags|=1,t=fi(i,r),t.ref=e.ref,t.return=e,e.child=t}function cb(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(tu(i,r)&&t.ref===e.ref)if(Tn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(Tn=!0);else return e.lanes=t.lanes,fs(t,e,s)}return hy(t,e,n,r,s)}function ub(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},et(ka,Vn),Vn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,et(ka,Vn),Vn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,et(ka,Vn),Vn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,et(ka,Vn),Vn|=r;return mn(t,e,s,n),e.child}function db(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function hy(t,e,n,r,s){var i=Pn(n)?_o:hn.current;return i=Ba(e,i),Ma(e,s),n=tv(t,e,n,r,i,s),r=nv(),t!==null&&!Tn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,fs(t,e,s)):(ut&&r&&Bx(e),e.flags|=1,mn(t,e,n,s),e.child)}function Fw(t,e,n,r,s){if(Pn(n)){var i=!0;sf(e)}else i=!1;if(Ma(e,s),e.stateNode===null)wh(t,e),ob(e,n,r),uy(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=rr(d):(d=Pn(n)?_o:hn.current,d=Ba(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==d)&&Dw(e,o,r,d),Bs=!1;var m=e.memoizedState;o.state=m,uf(e,r,o,s),c=e.memoizedState,a!==r||m!==c||An.current||Bs?(typeof h=="function"&&(cy(e,n,h,r),c=e.memoizedState),(a=Bs||Nw(e,n,a,r,m,c,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,LS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:hr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=rr(c):(c=Pn(n)?_o:hn.current,c=Ba(e,c));var _=n.getDerivedStateFromProps;(h=typeof _=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==c)&&Dw(e,o,r,c),Bs=!1,m=e.memoizedState,o.state=m,uf(e,r,o,s);var I=e.memoizedState;a!==f||m!==I||An.current||Bs?(typeof _=="function"&&(cy(e,n,_,r),I=e.memoizedState),(d=Bs||Nw(e,n,d,r,m,I,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,I,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,I,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=I),o.props=r,o.state=I,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return fy(t,e,n,r,i,s)}function fy(t,e,n,r,s,i){db(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&Sw(e,n,!1),fs(t,e,i);r=e.stateNode,Mj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Ga(e,t.child,null,i),e.child=Ga(e,null,a,i)):mn(t,e,a,i),e.memoizedState=r.state,s&&Sw(e,n,!0),e.child}function hb(t){var e=t.stateNode;e.pendingContext?Tw(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Tw(t,e.context,!1),Jx(t,e.containerInfo)}function zw(t,e,n,r,s){return Wa(),Gx(s),e.flags|=256,mn(t,e,n,r),e.child}var py={dehydrated:null,treeContext:null,retryLane:0};function my(t){return{baseLanes:t,cachePool:null,transitions:null}}function fb(t,e,n){var r=e.pendingProps,s=ht.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),et(ht,s&1),t===null)return ay(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=pp(o,r,0,null),t=mo(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=my(n),e.memoizedState=py,t):iv(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return Vj(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=fi(s,c),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=fi(a,i):(i=mo(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?my(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=py,r}return i=t.child,t=i.sibling,r=fi(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function iv(t,e){return e=pp({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function $d(t,e,n,r){return r!==null&&Gx(r),Ga(e,t.child,null,n),t=iv(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Vj(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Fm(Error(K(422))),$d(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=pp({mode:"visible",children:r.children},s,0,null),i=mo(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Ga(e,t.child,null,o),e.child.memoizedState=my(o),e.memoizedState=py,i);if(!(e.mode&1))return $d(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(K(419)),r=Fm(i,r,void 0),$d(t,e,o,r)}if(a=(o&t.childLanes)!==0,Tn||a){if(r=Bt,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,hs(t,s),_r(r,t,s,-1))}return dv(),r=Fm(Error(K(421))),$d(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Yj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,zn=ci(s.nextSibling),Bn=e,ut=!0,gr=null,t!==null&&(Xn[Zn++]=es,Xn[Zn++]=ts,Xn[Zn++]=wo,es=t.id,ts=t.overflow,wo=e),e=iv(e,r.children),e.flags|=4096,e)}function Uw(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),ly(t.return,e,n)}function zm(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function pb(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(mn(t,e,r.children,n),r=ht.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Uw(t,n,e);else if(t.tag===19)Uw(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(et(ht,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&df(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),zm(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&df(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}zm(e,!0,n,null,i);break;case"together":zm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function wh(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function fs(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Eo|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(K(153));if(e.child!==null){for(t=e.child,n=fi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=fi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Oj(t,e,n){switch(e.tag){case 3:hb(e),Wa();break;case 5:FS(e);break;case 1:Pn(e.type)&&sf(e);break;case 4:Jx(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;et(lf,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(et(ht,ht.current&1),e.flags|=128,null):n&e.child.childLanes?fb(t,e,n):(et(ht,ht.current&1),t=fs(t,e,n),t!==null?t.sibling:null);et(ht,ht.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return pb(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),et(ht,ht.current),r)break;return null;case 22:case 23:return e.lanes=0,ub(t,e,n)}return fs(t,e,n)}var mb,gy,gb,yb;mb=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};gy=function(){};gb=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,oo(Ur.current);var i=null;switch(n){case"input":s=Og(t,s),r=Og(t,r),i=[];break;case"select":s=yt({},s,{value:void 0}),r=yt({},r,{value:void 0}),i=[];break;case"textarea":s=zg(t,s),r=zg(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=nf)}Bg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Kc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var c=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Kc.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&st("scroll",t),i||a===c||(i=[])):(i=i||[]).push(d,c))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};yb=function(t,e,n,r){n!==r&&(e.flags|=4)};function ic(t,e){if(!ut)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function rn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function Lj(t,e,n){var r=e.pendingProps;switch(Wx(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return rn(e),null;case 1:return Pn(e.type)&&rf(),rn(e),null;case 3:return r=e.stateNode,Ha(),ot(An),ot(hn),Zx(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Nd(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,gr!==null&&(Ty(gr),gr=null))),gy(t,e),rn(e),null;case 5:Xx(e);var s=oo(ou.current);if(n=e.type,t!==null&&e.stateNode!=null)gb(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(K(166));return rn(e),null}if(t=oo(Ur.current),Nd(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Mr]=e,r[su]=i,t=(e.mode&1)!==0,n){case"dialog":st("cancel",r),st("close",r);break;case"iframe":case"object":case"embed":st("load",r);break;case"video":case"audio":for(s=0;s<yc.length;s++)st(yc[s],r);break;case"source":st("error",r);break;case"img":case"image":case"link":st("error",r),st("load",r);break;case"details":st("toggle",r);break;case"input":J_(r,i),st("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},st("invalid",r);break;case"textarea":Z_(r,i),st("invalid",r)}Bg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&jd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&jd(r.textContent,a,t),s=["children",""+a]):Kc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&st("scroll",r)}switch(n){case"input":Td(r),X_(r,i,!0);break;case"textarea":Td(r),ew(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=nf)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=GT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Mr]=e,t[su]=r,mb(t,e,!1,!1),e.stateNode=t;e:{switch(o=Wg(n,r),n){case"dialog":st("cancel",t),st("close",t),s=r;break;case"iframe":case"object":case"embed":st("load",t),s=r;break;case"video":case"audio":for(s=0;s<yc.length;s++)st(yc[s],t);s=r;break;case"source":st("error",t),s=r;break;case"img":case"image":case"link":st("error",t),st("load",t),s=r;break;case"details":st("toggle",t),s=r;break;case"input":J_(t,r),s=Og(t,r),st("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=yt({},r,{value:void 0}),st("invalid",t);break;case"textarea":Z_(t,r),s=zg(t,r),st("invalid",t);break;default:s=r}Bg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?KT(t,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&HT(t,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Qc(t,c):typeof c=="number"&&Qc(t,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Kc.hasOwnProperty(i)?c!=null&&i==="onScroll"&&st("scroll",t):c!=null&&kx(t,i,c,o))}switch(n){case"input":Td(t),X_(t,r,!1);break;case"textarea":Td(t),ew(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Ii(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?ja(t,!!r.multiple,i,!1):r.defaultValue!=null&&ja(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=nf)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return rn(e),null;case 6:if(t&&e.stateNode!=null)yb(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(K(166));if(n=oo(ou.current),oo(Ur.current),Nd(e)){if(r=e.stateNode,n=e.memoizedProps,r[Mr]=e,(i=r.nodeValue!==n)&&(t=Bn,t!==null))switch(t.tag){case 3:jd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&jd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Mr]=e,e.stateNode=r}return rn(e),null;case 13:if(ot(ht),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ut&&zn!==null&&e.mode&1&&!(e.flags&128))$S(),Wa(),e.flags|=98560,i=!1;else if(i=Nd(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(K(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(K(317));i[Mr]=e}else Wa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;rn(e),i=!1}else gr!==null&&(Ty(gr),gr=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ht.current&1?Dt===0&&(Dt=3):dv())),e.updateQueue!==null&&(e.flags|=4),rn(e),null);case 4:return Ha(),gy(t,e),t===null&&nu(e.stateNode.containerInfo),rn(e),null;case 10:return Kx(e.type._context),rn(e),null;case 17:return Pn(e.type)&&rf(),rn(e),null;case 19:if(ot(ht),i=e.memoizedState,i===null)return rn(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)ic(i,!1);else{if(Dt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=df(t),o!==null){for(e.flags|=128,ic(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return et(ht,ht.current&1|2),e.child}t=t.sibling}i.tail!==null&&wt()>Ka&&(e.flags|=128,r=!0,ic(i,!1),e.lanes=4194304)}else{if(!r)if(t=df(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ic(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!ut)return rn(e),null}else 2*wt()-i.renderingStartTime>Ka&&n!==1073741824&&(e.flags|=128,r=!0,ic(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=wt(),e.sibling=null,n=ht.current,et(ht,r?n&1|2:n&1),e):(rn(e),null);case 22:case 23:return uv(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Vn&1073741824&&(rn(e),e.subtreeFlags&6&&(e.flags|=8192)):rn(e),null;case 24:return null;case 25:return null}throw Error(K(156,e.tag))}function Fj(t,e){switch(Wx(e),e.tag){case 1:return Pn(e.type)&&rf(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ha(),ot(An),ot(hn),Zx(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Xx(e),null;case 13:if(ot(ht),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(K(340));Wa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return ot(ht),null;case 4:return Ha(),null;case 10:return Kx(e.type._context),null;case 22:case 23:return uv(),null;case 24:return null;default:return null}}var Md=!1,ln=!1,zj=typeof WeakSet=="function"?WeakSet:Set,se=null;function Pa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){vt(t,e,r)}else n.current=null}function yy(t,e,n){try{n()}catch(r){vt(t,e,r)}}var Bw=!1;function Uj(t,e){if(ey=Zh,t=IS(),Ux(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var _;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(c=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(_=f.firstChild)!==null;)m=f,f=_;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(c=o),(_=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=_}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(ty={focusedElem:t,selectionRange:n},Zh=!1,se=e;se!==null;)if(e=se,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,se=t;else for(;se!==null;){e=se;try{var I=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(I!==null){var k=I.memoizedProps,P=I.memoizedState,T=e.stateNode,x=T.getSnapshotBeforeUpdate(e.elementType===e.type?k:hr(e.type,k),P);T.__reactInternalSnapshotBeforeUpdate=x}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(K(163))}}catch(C){vt(e,e.return,C)}if(t=e.sibling,t!==null){t.return=e.return,se=t;break}se=e.return}return I=Bw,Bw=!1,I}function Rc(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&yy(e,n,i)}s=s.next}while(s!==r)}}function hp(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function xy(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function xb(t){var e=t.alternate;e!==null&&(t.alternate=null,xb(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Mr],delete e[su],delete e[sy],delete e[Tj],delete e[Sj])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function vb(t){return t.tag===5||t.tag===3||t.tag===4}function Ww(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||vb(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function vy(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=nf));else if(r!==4&&(t=t.child,t!==null))for(vy(t,e,n),t=t.sibling;t!==null;)vy(t,e,n),t=t.sibling}function _y(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(_y(t,e,n),t=t.sibling;t!==null;)_y(t,e,n),t=t.sibling}var qt=null,fr=!1;function Ms(t,e,n){for(n=n.child;n!==null;)_b(t,e,n),n=n.sibling}function _b(t,e,n){if(zr&&typeof zr.onCommitFiberUnmount=="function")try{zr.onCommitFiberUnmount(sp,n)}catch{}switch(n.tag){case 5:ln||Pa(n,e);case 6:var r=qt,s=fr;qt=null,Ms(t,e,n),qt=r,fr=s,qt!==null&&(fr?(t=qt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):qt.removeChild(n.stateNode));break;case 18:qt!==null&&(fr?(t=qt,n=n.stateNode,t.nodeType===8?Dm(t.parentNode,n):t.nodeType===1&&Dm(t,n),Zc(t)):Dm(qt,n.stateNode));break;case 4:r=qt,s=fr,qt=n.stateNode.containerInfo,fr=!0,Ms(t,e,n),qt=r,fr=s;break;case 0:case 11:case 14:case 15:if(!ln&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&yy(n,e,o),s=s.next}while(s!==r)}Ms(t,e,n);break;case 1:if(!ln&&(Pa(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){vt(n,e,a)}Ms(t,e,n);break;case 21:Ms(t,e,n);break;case 22:n.mode&1?(ln=(r=ln)||n.memoizedState!==null,Ms(t,e,n),ln=r):Ms(t,e,n);break;default:Ms(t,e,n)}}function Gw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new zj),e.forEach(function(r){var s=Jj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function lr(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:qt=a.stateNode,fr=!1;break e;case 3:qt=a.stateNode.containerInfo,fr=!0;break e;case 4:qt=a.stateNode.containerInfo,fr=!0;break e}a=a.return}if(qt===null)throw Error(K(160));_b(i,o,s),qt=null,fr=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){vt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)wb(e,t),e=e.sibling}function wb(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(lr(e,t),Cr(t),r&4){try{Rc(3,t,t.return),hp(3,t)}catch(k){vt(t,t.return,k)}try{Rc(5,t,t.return)}catch(k){vt(t,t.return,k)}}break;case 1:lr(e,t),Cr(t),r&512&&n!==null&&Pa(n,n.return);break;case 5:if(lr(e,t),Cr(t),r&512&&n!==null&&Pa(n,n.return),t.flags&32){var s=t.stateNode;try{Qc(s,"")}catch(k){vt(t,t.return,k)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&BT(s,i),Wg(a,o);var d=Wg(a,i);for(o=0;o<c.length;o+=2){var h=c[o],f=c[o+1];h==="style"?KT(s,f):h==="dangerouslySetInnerHTML"?HT(s,f):h==="children"?Qc(s,f):kx(s,h,f,d)}switch(a){case"input":Lg(s,i);break;case"textarea":WT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var _=i.value;_!=null?ja(s,!!i.multiple,_,!1):m!==!!i.multiple&&(i.defaultValue!=null?ja(s,!!i.multiple,i.defaultValue,!0):ja(s,!!i.multiple,i.multiple?[]:"",!1))}s[su]=i}catch(k){vt(t,t.return,k)}}break;case 6:if(lr(e,t),Cr(t),r&4){if(t.stateNode===null)throw Error(K(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(k){vt(t,t.return,k)}}break;case 3:if(lr(e,t),Cr(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Zc(e.containerInfo)}catch(k){vt(t,t.return,k)}break;case 4:lr(e,t),Cr(t);break;case 13:lr(e,t),Cr(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(lv=wt())),r&4&&Gw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(ln=(d=ln)||h,lr(e,t),ln=d):lr(e,t),Cr(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(se=t,h=t.child;h!==null;){for(f=se=h;se!==null;){switch(m=se,_=m.child,m.tag){case 0:case 11:case 14:case 15:Rc(4,m,m.return);break;case 1:Pa(m,m.return);var I=m.stateNode;if(typeof I.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,I.props=e.memoizedProps,I.state=e.memoizedState,I.componentWillUnmount()}catch(k){vt(r,n,k)}}break;case 5:Pa(m,m.return);break;case 22:if(m.memoizedState!==null){qw(f);continue}}_!==null?(_.return=m,se=_):qw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,c=f.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=qT("display",o))}catch(k){vt(t,t.return,k)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(k){vt(t,t.return,k)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:lr(e,t),Cr(t),r&4&&Gw(t);break;case 21:break;default:lr(e,t),Cr(t)}}function Cr(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(vb(n)){var r=n;break e}n=n.return}throw Error(K(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Qc(s,""),r.flags&=-33);var i=Ww(t);_y(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Ww(t);vy(t,a,o);break;default:throw Error(K(161))}}catch(c){vt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function Bj(t,e,n){se=t,Ib(t)}function Ib(t,e,n){for(var r=(t.mode&1)!==0;se!==null;){var s=se,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||Md;if(!o){var a=s.alternate,c=a!==null&&a.memoizedState!==null||ln;a=Md;var d=ln;if(Md=o,(ln=c)&&!d)for(se=s;se!==null;)o=se,c=o.child,o.tag===22&&o.memoizedState!==null?Kw(s):c!==null?(c.return=o,se=c):Kw(s);for(;i!==null;)se=i,Ib(i),i=i.sibling;se=s,Md=a,ln=d}Hw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,se=i):Hw(t)}}function Hw(t){for(;se!==null;){var e=se;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ln||hp(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!ln)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:hr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Cw(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Cw(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Zc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(K(163))}ln||e.flags&512&&xy(e)}catch(m){vt(e,e.return,m)}}if(e===t){se=null;break}if(n=e.sibling,n!==null){n.return=e.return,se=n;break}se=e.return}}function qw(t){for(;se!==null;){var e=se;if(e===t){se=null;break}var n=e.sibling;if(n!==null){n.return=e.return,se=n;break}se=e.return}}function Kw(t){for(;se!==null;){var e=se;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{hp(4,e)}catch(c){vt(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(c){vt(e,s,c)}}var i=e.return;try{xy(e)}catch(c){vt(e,i,c)}break;case 5:var o=e.return;try{xy(e)}catch(c){vt(e,o,c)}}}catch(c){vt(e,e.return,c)}if(e===t){se=null;break}var a=e.sibling;if(a!==null){a.return=e.return,se=a;break}se=e.return}}var Wj=Math.ceil,pf=vs.ReactCurrentDispatcher,ov=vs.ReactCurrentOwner,tr=vs.ReactCurrentBatchConfig,Ve=0,Bt=null,kt=null,Xt=0,Vn=0,ka=ki(0),Dt=0,uu=null,Eo=0,fp=0,av=0,jc=null,En=null,lv=0,Ka=1/0,Qr=null,mf=!1,wy=null,di=null,Vd=!1,Xs=null,gf=0,Nc=0,Iy=null,Ih=-1,Eh=0;function vn(){return Ve&6?wt():Ih!==-1?Ih:Ih=wt()}function hi(t){return t.mode&1?Ve&2&&Xt!==0?Xt&-Xt:Aj.transition!==null?(Eh===0&&(Eh=oS()),Eh):(t=qe,t!==0||(t=window.event,t=t===void 0?16:fS(t.type)),t):1}function _r(t,e,n,r){if(50<Nc)throw Nc=0,Iy=null,Error(K(185));ju(t,n,r),(!(Ve&2)||t!==Bt)&&(t===Bt&&(!(Ve&2)&&(fp|=n),Dt===4&&Hs(t,Xt)),kn(t,r),n===1&&Ve===0&&!(e.mode&1)&&(Ka=wt()+500,cp&&Ci()))}function kn(t,e){var n=t.callbackNode;A2(t,e);var r=Xh(t,t===Bt?Xt:0);if(r===0)n!==null&&rw(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&rw(n),e===1)t.tag===0?bj(Qw.bind(null,t)):jS(Qw.bind(null,t)),Ij(function(){!(Ve&6)&&Ci()}),n=null;else{switch(aS(r)){case 1:n=Dx;break;case 4:n=sS;break;case 16:n=Jh;break;case 536870912:n=iS;break;default:n=Jh}n=Cb(n,Eb.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Eb(t,e){if(Ih=-1,Eh=0,Ve&6)throw Error(K(327));var n=t.callbackNode;if(Va()&&t.callbackNode!==n)return null;var r=Xh(t,t===Bt?Xt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=yf(t,r);else{e=r;var s=Ve;Ve|=2;var i=Sb();(Bt!==t||Xt!==e)&&(Qr=null,Ka=wt()+500,po(t,e));do try{qj();break}catch(a){Tb(t,a)}while(!0);qx(),pf.current=i,Ve=s,kt!==null?e=0:(Bt=null,Xt=0,e=Dt)}if(e!==0){if(e===2&&(s=Qg(t),s!==0&&(r=s,e=Ey(t,s))),e===1)throw n=uu,po(t,0),Hs(t,r),kn(t,wt()),n;if(e===6)Hs(t,r);else{if(s=t.current.alternate,!(r&30)&&!Gj(s)&&(e=yf(t,r),e===2&&(i=Qg(t),i!==0&&(r=i,e=Ey(t,i))),e===1))throw n=uu,po(t,0),Hs(t,r),kn(t,wt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(K(345));case 2:Qi(t,En,Qr);break;case 3:if(Hs(t,r),(r&130023424)===r&&(e=lv+500-wt(),10<e)){if(Xh(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){vn(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=ry(Qi.bind(null,t,En,Qr),e);break}Qi(t,En,Qr);break;case 4:if(Hs(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-vr(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=wt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Wj(r/1960))-r,10<r){t.timeoutHandle=ry(Qi.bind(null,t,En,Qr),r);break}Qi(t,En,Qr);break;case 5:Qi(t,En,Qr);break;default:throw Error(K(329))}}}return kn(t,wt()),t.callbackNode===n?Eb.bind(null,t):null}function Ey(t,e){var n=jc;return t.current.memoizedState.isDehydrated&&(po(t,e).flags|=256),t=yf(t,e),t!==2&&(e=En,En=n,e!==null&&Ty(e)),t}function Ty(t){En===null?En=t:En.push.apply(En,t)}function Gj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!Er(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Hs(t,e){for(e&=~av,e&=~fp,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-vr(e),r=1<<n;t[n]=-1,e&=~r}}function Qw(t){if(Ve&6)throw Error(K(327));Va();var e=Xh(t,0);if(!(e&1))return kn(t,wt()),null;var n=yf(t,e);if(t.tag!==0&&n===2){var r=Qg(t);r!==0&&(e=r,n=Ey(t,r))}if(n===1)throw n=uu,po(t,0),Hs(t,e),kn(t,wt()),n;if(n===6)throw Error(K(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Qi(t,En,Qr),kn(t,wt()),null}function cv(t,e){var n=Ve;Ve|=1;try{return t(e)}finally{Ve=n,Ve===0&&(Ka=wt()+500,cp&&Ci())}}function To(t){Xs!==null&&Xs.tag===0&&!(Ve&6)&&Va();var e=Ve;Ve|=1;var n=tr.transition,r=qe;try{if(tr.transition=null,qe=1,t)return t()}finally{qe=r,tr.transition=n,Ve=e,!(Ve&6)&&Ci()}}function uv(){Vn=ka.current,ot(ka)}function po(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,wj(n)),kt!==null)for(n=kt.return;n!==null;){var r=n;switch(Wx(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&rf();break;case 3:Ha(),ot(An),ot(hn),Zx();break;case 5:Xx(r);break;case 4:Ha();break;case 13:ot(ht);break;case 19:ot(ht);break;case 10:Kx(r.type._context);break;case 22:case 23:uv()}n=n.return}if(Bt=t,kt=t=fi(t.current,null),Xt=Vn=e,Dt=0,uu=null,av=fp=Eo=0,En=jc=null,io!==null){for(e=0;e<io.length;e++)if(n=io[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}io=null}return t}function Tb(t,e){do{var n=kt;try{if(qx(),vh.current=ff,hf){for(var r=gt.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}hf=!1}if(Io=0,Ft=jt=gt=null,Cc=!1,au=0,ov.current=null,n===null||n.return===null){Dt=1,uu=e,kt=null;break}e:{var i=t,o=n.return,a=n,c=e;if(e=Xt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var _=Mw(o);if(_!==null){_.flags&=-257,Vw(_,o,a,i,e),_.mode&1&&$w(i,d,e),e=_,c=d;var I=e.updateQueue;if(I===null){var k=new Set;k.add(c),e.updateQueue=k}else I.add(c);break e}else{if(!(e&1)){$w(i,d,e),dv();break e}c=Error(K(426))}}else if(ut&&a.mode&1){var P=Mw(o);if(P!==null){!(P.flags&65536)&&(P.flags|=256),Vw(P,o,a,i,e),Gx(qa(c,a));break e}}i=c=qa(c,a),Dt!==4&&(Dt=2),jc===null?jc=[i]:jc.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var T=ab(i,c,e);kw(i,T);break e;case 1:a=c;var x=i.type,g=i.stateNode;if(!(i.flags&128)&&(typeof x.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(di===null||!di.has(g)))){i.flags|=65536,e&=-e,i.lanes|=e;var C=lb(i,a,e);kw(i,C);break e}}i=i.return}while(i!==null)}Ab(n)}catch(R){e=R,kt===n&&n!==null&&(kt=n=n.return);continue}break}while(!0)}function Sb(){var t=pf.current;return pf.current=ff,t===null?ff:t}function dv(){(Dt===0||Dt===3||Dt===2)&&(Dt=4),Bt===null||!(Eo&268435455)&&!(fp&268435455)||Hs(Bt,Xt)}function yf(t,e){var n=Ve;Ve|=2;var r=Sb();(Bt!==t||Xt!==e)&&(Qr=null,po(t,e));do try{Hj();break}catch(s){Tb(t,s)}while(!0);if(qx(),Ve=n,pf.current=r,kt!==null)throw Error(K(261));return Bt=null,Xt=0,Dt}function Hj(){for(;kt!==null;)bb(kt)}function qj(){for(;kt!==null&&!x2();)bb(kt)}function bb(t){var e=kb(t.alternate,t,Vn);t.memoizedProps=t.pendingProps,e===null?Ab(t):kt=e,ov.current=null}function Ab(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=Fj(n,e),n!==null){n.flags&=32767,kt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Dt=6,kt=null;return}}else if(n=Lj(n,e,Vn),n!==null){kt=n;return}if(e=e.sibling,e!==null){kt=e;return}kt=e=t}while(e!==null);Dt===0&&(Dt=5)}function Qi(t,e,n){var r=qe,s=tr.transition;try{tr.transition=null,qe=1,Kj(t,e,n,r)}finally{tr.transition=s,qe=r}return null}function Kj(t,e,n,r){do Va();while(Xs!==null);if(Ve&6)throw Error(K(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(K(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(P2(t,i),t===Bt&&(kt=Bt=null,Xt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Vd||(Vd=!0,Cb(Jh,function(){return Va(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=tr.transition,tr.transition=null;var o=qe;qe=1;var a=Ve;Ve|=4,ov.current=null,Uj(t,n),wb(n,t),pj(ty),Zh=!!ey,ty=ey=null,t.current=n,Bj(n),v2(),Ve=a,qe=o,tr.transition=i}else t.current=n;if(Vd&&(Vd=!1,Xs=t,gf=s),i=t.pendingLanes,i===0&&(di=null),I2(n.stateNode),kn(t,wt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(mf)throw mf=!1,t=wy,wy=null,t;return gf&1&&t.tag!==0&&Va(),i=t.pendingLanes,i&1?t===Iy?Nc++:(Nc=0,Iy=t):Nc=0,Ci(),null}function Va(){if(Xs!==null){var t=aS(gf),e=tr.transition,n=qe;try{if(tr.transition=null,qe=16>t?16:t,Xs===null)var r=!1;else{if(t=Xs,Xs=null,gf=0,Ve&6)throw Error(K(331));var s=Ve;for(Ve|=4,se=t.current;se!==null;){var i=se,o=i.child;if(se.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(se=d;se!==null;){var h=se;switch(h.tag){case 0:case 11:case 15:Rc(8,h,i)}var f=h.child;if(f!==null)f.return=h,se=f;else for(;se!==null;){h=se;var m=h.sibling,_=h.return;if(xb(h),h===d){se=null;break}if(m!==null){m.return=_,se=m;break}se=_}}}var I=i.alternate;if(I!==null){var k=I.child;if(k!==null){I.child=null;do{var P=k.sibling;k.sibling=null,k=P}while(k!==null)}}se=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,se=o;else e:for(;se!==null;){if(i=se,i.flags&2048)switch(i.tag){case 0:case 11:case 15:Rc(9,i,i.return)}var T=i.sibling;if(T!==null){T.return=i.return,se=T;break e}se=i.return}}var x=t.current;for(se=x;se!==null;){o=se;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,se=g;else e:for(o=x;se!==null;){if(a=se,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:hp(9,a)}}catch(R){vt(a,a.return,R)}if(a===o){se=null;break e}var C=a.sibling;if(C!==null){C.return=a.return,se=C;break e}se=a.return}}if(Ve=s,Ci(),zr&&typeof zr.onPostCommitFiberRoot=="function")try{zr.onPostCommitFiberRoot(sp,t)}catch{}r=!0}return r}finally{qe=n,tr.transition=e}}return!1}function Yw(t,e,n){e=qa(n,e),e=ab(t,e,1),t=ui(t,e,1),e=vn(),t!==null&&(ju(t,1,e),kn(t,e))}function vt(t,e,n){if(t.tag===3)Yw(t,t,n);else for(;e!==null;){if(e.tag===3){Yw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(di===null||!di.has(r))){t=qa(n,t),t=lb(e,t,1),e=ui(e,t,1),t=vn(),e!==null&&(ju(e,1,t),kn(e,t));break}}e=e.return}}function Qj(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=vn(),t.pingedLanes|=t.suspendedLanes&n,Bt===t&&(Xt&n)===n&&(Dt===4||Dt===3&&(Xt&130023424)===Xt&&500>wt()-lv?po(t,0):av|=n),kn(t,e)}function Pb(t,e){e===0&&(t.mode&1?(e=Ad,Ad<<=1,!(Ad&130023424)&&(Ad=4194304)):e=1);var n=vn();t=hs(t,e),t!==null&&(ju(t,e,n),kn(t,n))}function Yj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Pb(t,n)}function Jj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(K(314))}r!==null&&r.delete(e),Pb(t,n)}var kb;kb=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||An.current)Tn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Tn=!1,Oj(t,e,n);Tn=!!(t.flags&131072)}else Tn=!1,ut&&e.flags&1048576&&NS(e,af,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;wh(t,e),t=e.pendingProps;var s=Ba(e,hn.current);Ma(e,n),s=tv(null,e,r,t,s,n);var i=nv();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Pn(r)?(i=!0,sf(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Yx(e),s.updater=dp,e.stateNode=s,s._reactInternals=e,uy(e,r,t,n),e=fy(null,e,r,!0,i,n)):(e.tag=0,ut&&i&&Bx(e),mn(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(wh(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=Zj(r),t=hr(r,t),s){case 0:e=hy(null,e,r,t,n);break e;case 1:e=Fw(null,e,r,t,n);break e;case 11:e=Ow(null,e,r,t,n);break e;case 14:e=Lw(null,e,r,hr(r.type,t),n);break e}throw Error(K(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hr(r,s),hy(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hr(r,s),Fw(t,e,r,s,n);case 3:e:{if(hb(e),t===null)throw Error(K(387));r=e.pendingProps,i=e.memoizedState,s=i.element,LS(t,e),uf(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=qa(Error(K(423)),e),e=zw(t,e,r,n,s);break e}else if(r!==s){s=qa(Error(K(424)),e),e=zw(t,e,r,n,s);break e}else for(zn=ci(e.stateNode.containerInfo.firstChild),Bn=e,ut=!0,gr=null,n=VS(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Wa(),r===s){e=fs(t,e,n);break e}mn(t,e,r,n)}e=e.child}return e;case 5:return FS(e),t===null&&ay(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,ny(r,s)?o=null:i!==null&&ny(r,i)&&(e.flags|=32),db(t,e),mn(t,e,o,n),e.child;case 6:return t===null&&ay(e),null;case 13:return fb(t,e,n);case 4:return Jx(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ga(e,null,r,n):mn(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hr(r,s),Ow(t,e,r,s,n);case 7:return mn(t,e,e.pendingProps,n),e.child;case 8:return mn(t,e,e.pendingProps.children,n),e.child;case 12:return mn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,et(lf,r._currentValue),r._currentValue=o,i!==null)if(Er(i.value,o)){if(i.children===s.children&&!An.current){e=fs(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=is(-1,n&-n),c.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),ly(i.return,n,e),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(K(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),ly(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}mn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,Ma(e,n),s=rr(s),r=r(s),e.flags|=1,mn(t,e,r,n),e.child;case 14:return r=e.type,s=hr(r,e.pendingProps),s=hr(r.type,s),Lw(t,e,r,s,n);case 15:return cb(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:hr(r,s),wh(t,e),e.tag=1,Pn(r)?(t=!0,sf(e)):t=!1,Ma(e,n),ob(e,r,s),uy(e,r,s,n),fy(null,e,r,!0,t,n);case 19:return pb(t,e,n);case 22:return ub(t,e,n)}throw Error(K(156,e.tag))};function Cb(t,e){return rS(t,e)}function Xj(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function er(t,e,n,r){return new Xj(t,e,n,r)}function hv(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Zj(t){if(typeof t=="function")return hv(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Rx)return 11;if(t===jx)return 14}return 2}function fi(t,e){var n=t.alternate;return n===null?(n=er(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Th(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")hv(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case va:return mo(n.children,s,i,e);case Cx:o=8,s|=8;break;case Dg:return t=er(12,n,e,s|2),t.elementType=Dg,t.lanes=i,t;case $g:return t=er(13,n,e,s),t.elementType=$g,t.lanes=i,t;case Mg:return t=er(19,n,e,s),t.elementType=Mg,t.lanes=i,t;case FT:return pp(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case OT:o=10;break e;case LT:o=9;break e;case Rx:o=11;break e;case jx:o=14;break e;case Us:o=16,r=null;break e}throw Error(K(130,t==null?t:typeof t,""))}return e=er(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function mo(t,e,n,r){return t=er(7,t,r,e),t.lanes=n,t}function pp(t,e,n,r){return t=er(22,t,r,e),t.elementType=FT,t.lanes=n,t.stateNode={isHidden:!1},t}function Um(t,e,n){return t=er(6,t,null,e),t.lanes=n,t}function Bm(t,e,n){return e=er(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function eN(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Em(0),this.expirationTimes=Em(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Em(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function fv(t,e,n,r,s,i,o,a,c){return t=new eN(t,e,n,a,c),e===1?(e=1,i===!0&&(e|=8)):e=0,i=er(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Yx(i),t}function tN(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:xa,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function Rb(t){if(!t)return Ei;t=t._reactInternals;e:{if(zo(t)!==t||t.tag!==1)throw Error(K(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Pn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(K(171))}if(t.tag===1){var n=t.type;if(Pn(n))return RS(t,n,e)}return e}function jb(t,e,n,r,s,i,o,a,c){return t=fv(n,r,!0,t,s,i,o,a,c),t.context=Rb(null),n=t.current,r=vn(),s=hi(n),i=is(r,s),i.callback=e??null,ui(n,i,s),t.current.lanes=s,ju(t,s,r),kn(t,r),t}function mp(t,e,n,r){var s=e.current,i=vn(),o=hi(s);return n=Rb(n),e.context===null?e.context=n:e.pendingContext=n,e=is(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=ui(s,e,o),t!==null&&(_r(t,s,o,i),xh(t,s,o)),o}function xf(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Jw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function pv(t,e){Jw(t,e),(t=t.alternate)&&Jw(t,e)}function nN(){return null}var Nb=typeof reportError=="function"?reportError:function(t){console.error(t)};function mv(t){this._internalRoot=t}gp.prototype.render=mv.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(K(409));mp(t,e,null,null)};gp.prototype.unmount=mv.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;To(function(){mp(null,t,null,null)}),e[ds]=null}};function gp(t){this._internalRoot=t}gp.prototype.unstable_scheduleHydration=function(t){if(t){var e=uS();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Gs.length&&e!==0&&e<Gs[n].priority;n++);Gs.splice(n,0,t),n===0&&hS(t)}};function gv(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function yp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Xw(){}function rN(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=xf(o);i.call(d)}}var o=jb(e,r,t,0,null,!1,!1,"",Xw);return t._reactRootContainer=o,t[ds]=o.current,nu(t.nodeType===8?t.parentNode:t),To(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=xf(c);a.call(d)}}var c=fv(t,0,!1,null,null,!1,!1,"",Xw);return t._reactRootContainer=c,t[ds]=c.current,nu(t.nodeType===8?t.parentNode:t),To(function(){mp(e,c,n,r)}),c}function xp(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var c=xf(o);a.call(c)}}mp(e,o,t,s)}else o=rN(n,e,t,s,r);return xf(o)}lS=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=gc(e.pendingLanes);n!==0&&($x(e,n|1),kn(e,wt()),!(Ve&6)&&(Ka=wt()+500,Ci()))}break;case 13:To(function(){var r=hs(t,1);if(r!==null){var s=vn();_r(r,t,1,s)}}),pv(t,1)}};Mx=function(t){if(t.tag===13){var e=hs(t,134217728);if(e!==null){var n=vn();_r(e,t,134217728,n)}pv(t,134217728)}};cS=function(t){if(t.tag===13){var e=hi(t),n=hs(t,e);if(n!==null){var r=vn();_r(n,t,e,r)}pv(t,e)}};uS=function(){return qe};dS=function(t,e){var n=qe;try{return qe=t,e()}finally{qe=n}};Hg=function(t,e,n){switch(e){case"input":if(Lg(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=lp(r);if(!s)throw Error(K(90));UT(r),Lg(r,s)}}}break;case"textarea":WT(t,n);break;case"select":e=n.value,e!=null&&ja(t,!!n.multiple,e,!1)}};JT=cv;XT=To;var sN={usingClientEntryPoint:!1,Events:[Du,Ea,lp,QT,YT,cv]},oc={findFiberByHostInstance:so,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iN={bundleType:oc.bundleType,version:oc.version,rendererPackageName:oc.rendererPackageName,rendererConfig:oc.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=tS(t),t===null?null:t.stateNode},findFiberByHostInstance:oc.findFiberByHostInstance||nN,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Od=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Od.isDisabled&&Od.supportsFiber)try{sp=Od.inject(iN),zr=Od}catch{}}qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=sN;qn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!gv(e))throw Error(K(200));return tN(t,e,null,n)};qn.createRoot=function(t,e){if(!gv(t))throw Error(K(299));var n=!1,r="",s=Nb;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=fv(t,1,!1,null,null,n,!1,r,s),t[ds]=e.current,nu(t.nodeType===8?t.parentNode:t),new mv(e)};qn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(K(188)):(t=Object.keys(t).join(","),Error(K(268,t)));return t=tS(e),t=t===null?null:t.stateNode,t};qn.flushSync=function(t){return To(t)};qn.hydrate=function(t,e,n){if(!yp(e))throw Error(K(200));return xp(null,t,e,!0,n)};qn.hydrateRoot=function(t,e,n){if(!gv(t))throw Error(K(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=Nb;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=jb(e,null,t,1,n??null,s,!1,i,o),t[ds]=e.current,nu(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new gp(e)};qn.render=function(t,e,n){if(!yp(e))throw Error(K(200));return xp(null,t,e,!1,n)};qn.unmountComponentAtNode=function(t){if(!yp(t))throw Error(K(40));return t._reactRootContainer?(To(function(){xp(null,null,t,!1,function(){t._reactRootContainer=null,t[ds]=null})}),!0):!1};qn.unstable_batchedUpdates=cv;qn.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!yp(n))throw Error(K(200));if(t==null||t._reactInternals===void 0)throw Error(K(38));return xp(t,e,n,!1,r)};qn.version="18.3.1-next-f1338f8080-20240426";function Db(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Db)}catch(t){console.error(t)}}Db(),DT.exports=qn;var oN=DT.exports,Zw=oN;jg.createRoot=Zw.createRoot,jg.hydrateRoot=Zw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function du(){return du=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},du.apply(this,arguments)}var Zs;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Zs||(Zs={}));const e1="popstate";function aN(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return Sy("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:vf(s)}return cN(e,n,null,t)}function Et(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function yv(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function lN(){return Math.random().toString(36).substr(2,8)}function t1(t,e){return{usr:t.state,key:t.key,idx:e}}function Sy(t,e,n,r){return n===void 0&&(n=null),du({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?Tl(e):e,{state:n,key:e&&e.key||r||lN()})}function vf(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function Tl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function cN(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Zs.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(du({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Zs.Pop;let P=h(),T=P==null?null:P-d;d=P,c&&c({action:a,location:k.location,delta:T})}function m(P,T){a=Zs.Push;let x=Sy(k.location,P,T);d=h()+1;let g=t1(x,d),C=k.createHref(x);try{o.pushState(g,"",C)}catch(R){if(R instanceof DOMException&&R.name==="DataCloneError")throw R;s.location.assign(C)}i&&c&&c({action:a,location:k.location,delta:1})}function _(P,T){a=Zs.Replace;let x=Sy(k.location,P,T);d=h();let g=t1(x,d),C=k.createHref(x);o.replaceState(g,"",C),i&&c&&c({action:a,location:k.location,delta:0})}function I(P){let T=s.location.origin!=="null"?s.location.origin:s.location.href,x=typeof P=="string"?P:vf(P);return x=x.replace(/ $/,"%20"),Et(T,"No window.location.(origin|href) available to create URL for href: "+x),new URL(x,T)}let k={get action(){return a},get location(){return t(s,o)},listen(P){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(e1,f),c=P,()=>{s.removeEventListener(e1,f),c=null}},createHref(P){return e(s,P)},createURL:I,encodeLocation(P){let T=I(P);return{pathname:T.pathname,search:T.search,hash:T.hash}},push:m,replace:_,go(P){return o.go(P)}};return k}var n1;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(n1||(n1={}));function uN(t,e,n){return n===void 0&&(n="/"),dN(t,e,n)}function dN(t,e,n,r){let s=typeof e=="string"?Tl(e):e,i=xv(s.pathname||"/",n);if(i==null)return null;let o=$b(t);hN(o);let a=null;for(let c=0;a==null&&c<o.length;++c){let d=TN(i);a=wN(o[c],d)}return a}function $b(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let c={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};c.relativePath.startsWith("/")&&(Et(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=pi([r,c.relativePath]),h=n.concat(c);i.children&&i.children.length>0&&(Et(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),$b(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:vN(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let c of Mb(i.path))s(i,o,c)}),e}function Mb(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=Mb(r.join("/")),a=[];return a.push(...o.map(c=>c===""?i:[i,c].join("/"))),s&&a.push(...o),a.map(c=>t.startsWith("/")&&c===""?"/":c)}function hN(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:_N(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const fN=/^:[\w-]+$/,pN=3,mN=2,gN=1,yN=10,xN=-2,r1=t=>t==="*";function vN(t,e){let n=t.split("/"),r=n.length;return n.some(r1)&&(r+=xN),e&&(r+=mN),n.filter(s=>!r1(s)).reduce((s,i)=>s+(fN.test(i)?pN:i===""?gN:yN),r)}function _N(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function wN(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=IN({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:pi([i,f.pathname]),pathnameBase:kN(pi([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=pi([i,f.pathnameBase]))}return o}function IN(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=EN(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:_}=h;if(m==="*"){let k=a[f]||"";o=i.slice(0,i.length-k.length).replace(/(.)\/+$/,"$1")}const I=a[f];return _&&!I?d[m]=void 0:d[m]=(I||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function EN(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),yv(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function TN(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return yv(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function xv(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const SN=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,bN=t=>SN.test(t);function AN(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?Tl(t):t,i;if(n)if(bN(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),yv(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=s1(n.substring(1),"/"):i=s1(n,e)}else i=e;return{pathname:i,search:CN(r),hash:RN(s)}}function s1(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Wm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function PN(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function vv(t,e){let n=PN(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function _v(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=Tl(t):(s=du({},t),Et(!s.pathname||!s.pathname.includes("?"),Wm("?","pathname","search",s)),Et(!s.pathname||!s.pathname.includes("#"),Wm("#","pathname","hash",s)),Et(!s.search||!s.search.includes("#"),Wm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let c=AN(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const pi=t=>t.join("/").replace(/\/\/+/g,"/"),kN=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),CN=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,RN=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function jN(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const Vb=["post","put","patch","delete"];new Set(Vb);const NN=["get",...Vb];new Set(NN);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function hu(){return hu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},hu.apply(this,arguments)}const wv=M.createContext(null),DN=M.createContext(null),Ri=M.createContext(null),Mu=M.createContext(null),_s=M.createContext({outlet:null,matches:[],isDataRoute:!1}),Ob=M.createContext(null);function $N(t,e){let{relative:n}=e===void 0?{}:e;Sl()||Et(!1);let{basename:r,navigator:s}=M.useContext(Ri),{hash:i,pathname:o,search:a}=Fb(t,{relative:n}),c=o;return r!=="/"&&(c=o==="/"?r:pi([r,o])),s.createHref({pathname:c,search:a,hash:i})}function Sl(){return M.useContext(Mu)!=null}function Uo(){return Sl()||Et(!1),M.useContext(Mu).location}function MN(){return M.useContext(Mu).navigationType}function Lb(t){M.useContext(Ri).static||M.useLayoutEffect(t)}function ji(){let{isDataRoute:t}=M.useContext(_s);return t?QN():VN()}function VN(){Sl()||Et(!1);let t=M.useContext(wv),{basename:e,future:n,navigator:r}=M.useContext(Ri),{matches:s}=M.useContext(_s),{pathname:i}=Uo(),o=JSON.stringify(vv(s,n.v7_relativeSplatPath)),a=M.useRef(!1);return Lb(()=>{a.current=!0}),M.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=_v(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:pi([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function vp(){let{matches:t}=M.useContext(_s),e=t[t.length-1];return e?e.params:{}}function Fb(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=M.useContext(Ri),{matches:s}=M.useContext(_s),{pathname:i}=Uo(),o=JSON.stringify(vv(s,r.v7_relativeSplatPath));return M.useMemo(()=>_v(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function ON(t,e){return LN(t,e)}function LN(t,e,n,r){Sl()||Et(!1);let{navigator:s}=M.useContext(Ri),{matches:i}=M.useContext(_s),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Uo(),h;if(e){var f;let P=typeof e=="string"?Tl(e):e;c==="/"||(f=P.pathname)!=null&&f.startsWith(c)||Et(!1),h=P}else h=d;let m=h.pathname||"/",_=m;if(c!=="/"){let P=c.replace(/^\//,"").split("/");_="/"+m.replace(/^\//,"").split("/").slice(P.length).join("/")}let I=uN(t,{pathname:_}),k=WN(I&&I.map(P=>Object.assign({},P,{params:Object.assign({},a,P.params),pathname:pi([c,s.encodeLocation?s.encodeLocation(P.pathname).pathname:P.pathname]),pathnameBase:P.pathnameBase==="/"?c:pi([c,s.encodeLocation?s.encodeLocation(P.pathnameBase).pathname:P.pathnameBase])})),i,n,r);return e&&k?M.createElement(Mu.Provider,{value:{location:hu({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Zs.Pop}},k):k}function FN(){let t=KN(),e=jN(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},e),n?M.createElement("pre",{style:s},n):null,null)}const zN=M.createElement(FN,null);class UN extends M.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?M.createElement(_s.Provider,{value:this.props.routeContext},M.createElement(Ob.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function BN(t){let{routeContext:e,match:n,children:r}=t,s=M.useContext(wv);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),M.createElement(_s.Provider,{value:e},r)}function WN(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||Et(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:_}=n,I=f.route.loader&&m[f.route.id]===void 0&&(!_||_[f.route.id]===void 0);if(f.route.lazy||I){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let _,I=!1,k=null,P=null;n&&(_=a&&f.route.id?a[f.route.id]:void 0,k=f.route.errorElement||zN,c&&(d<0&&m===0?(YN("route-fallback"),I=!0,P=null):d===m&&(I=!0,P=f.route.hydrateFallbackElement||null)));let T=e.concat(o.slice(0,m+1)),x=()=>{let g;return _?g=k:I?g=P:f.route.Component?g=M.createElement(f.route.Component,null):f.route.element?g=f.route.element:g=h,M.createElement(BN,{match:f,routeContext:{outlet:h,matches:T,isDataRoute:n!=null},children:g})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?M.createElement(UN,{location:n.location,revalidation:n.revalidation,component:k,error:_,children:x(),routeContext:{outlet:null,matches:T,isDataRoute:!0}}):x()},null)}var zb=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(zb||{}),Ub=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(Ub||{});function GN(t){let e=M.useContext(wv);return e||Et(!1),e}function HN(t){let e=M.useContext(DN);return e||Et(!1),e}function qN(t){let e=M.useContext(_s);return e||Et(!1),e}function Bb(t){let e=qN(),n=e.matches[e.matches.length-1];return n.route.id||Et(!1),n.route.id}function KN(){var t;let e=M.useContext(Ob),n=HN(),r=Bb();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function QN(){let{router:t}=GN(zb.UseNavigateStable),e=Bb(Ub.UseNavigateStable),n=M.useRef(!1);return Lb(()=>{n.current=!0}),M.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,hu({fromRouteId:e},i)))},[t,e])}const i1={};function YN(t,e,n){i1[t]||(i1[t]=!0)}function JN(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function XN(t){let{to:e,replace:n,state:r,relative:s}=t;Sl()||Et(!1);let{future:i,static:o}=M.useContext(Ri),{matches:a}=M.useContext(_s),{pathname:c}=Uo(),d=ji(),h=_v(e,vv(a,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(h);return M.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function pn(t){Et(!1)}function ZN(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Zs.Pop,navigator:i,static:o=!1,future:a}=t;Sl()&&Et(!1);let c=e.replace(/^\/*/,"/"),d=M.useMemo(()=>({basename:c,navigator:i,static:o,future:hu({v7_relativeSplatPath:!1},a)}),[c,a,i,o]);typeof r=="string"&&(r=Tl(r));let{pathname:h="/",search:f="",hash:m="",state:_=null,key:I="default"}=r,k=M.useMemo(()=>{let P=xv(h,c);return P==null?null:{location:{pathname:P,search:f,hash:m,state:_,key:I},navigationType:s}},[c,h,f,m,_,I,s]);return k==null?null:M.createElement(Ri.Provider,{value:d},M.createElement(Mu.Provider,{children:n,value:k}))}function eD(t){let{children:e,location:n}=t;return ON(by(e),n)}new Promise(()=>{});function by(t,e){e===void 0&&(e=[]);let n=[];return M.Children.forEach(t,(r,s)=>{if(!M.isValidElement(r))return;let i=[...e,s];if(r.type===M.Fragment){n.push.apply(n,by(r.props.children,i));return}r.type!==pn&&Et(!1),!r.props.index||!r.props.children||Et(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=by(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ay(){return Ay=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Ay.apply(this,arguments)}function tD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function nD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function rD(t,e){return t.button===0&&(!e||e==="_self")&&!nD(t)}const sD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],iD="6";try{window.__reactRouterVersion=iD}catch{}const oD="startTransition",o1=QR[oD];function aD(t){let{basename:e,children:n,future:r,window:s}=t,i=M.useRef();i.current==null&&(i.current=aN({window:s,v5Compat:!0}));let o=i.current,[a,c]=M.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=M.useCallback(f=>{d&&o1?o1(()=>c(f)):c(f)},[c,d]);return M.useLayoutEffect(()=>o.listen(h),[o,h]),M.useEffect(()=>JN(r),[r]),M.createElement(ZN,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const lD=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",cD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,fn=M.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:c,to:d,preventScrollReset:h,viewTransition:f}=e,m=tD(e,sD),{basename:_}=M.useContext(Ri),I,k=!1;if(typeof d=="string"&&cD.test(d)&&(I=d,lD))try{let g=new URL(window.location.href),C=d.startsWith("//")?new URL(g.protocol+d):new URL(d),R=xv(C.pathname,_);C.origin===g.origin&&R!=null?d=R+C.search+C.hash:k=!0}catch{}let P=$N(d,{relative:s}),T=uD(d,{replace:o,state:a,target:c,preventScrollReset:h,relative:s,viewTransition:f});function x(g){r&&r(g),g.defaultPrevented||T(g)}return M.createElement("a",Ay({},m,{href:I||P,onClick:k||i?r:x,ref:n,target:c}))});var a1;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(a1||(a1={}));var l1;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(l1||(l1={}));function uD(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,c=ji(),d=Uo(),h=Fb(t,{relative:o});return M.useCallback(f=>{if(rD(f,n)){f.preventDefault();let m=r!==void 0?r:vf(d)===vf(h);c(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,c,h,r,s,n,t,i,o,a])}var Ut=function(){return Ut=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Ut.apply(this,arguments)};function Qa(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var it="-ms-",Dc="-moz-",Be="-webkit-",Wb="comm",_p="rule",Iv="decl",dD="@import",Gb="@keyframes",hD="@layer",Hb=Math.abs,Ev=String.fromCharCode,Py=Object.assign;function fD(t,e){return zt(t,0)^45?(((e<<2^zt(t,0))<<2^zt(t,1))<<2^zt(t,2))<<2^zt(t,3):0}function qb(t){return t.trim()}function Yr(t,e){return(t=e.exec(t))?t[0]:t}function Se(t,e,n){return t.replace(e,n)}function Sh(t,e,n){return t.indexOf(e,n)}function zt(t,e){return t.charCodeAt(e)|0}function Ya(t,e,n){return t.slice(e,n)}function Dr(t){return t.length}function Kb(t){return t.length}function xc(t,e){return e.push(t),t}function pD(t,e){return t.map(e).join("")}function c1(t,e){return t.filter(function(n){return!Yr(n,e)})}var wp=1,Ja=1,Qb=0,ir=0,Pt=0,bl="";function Ip(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:wp,column:Ja,length:o,return:"",siblings:a}}function zs(t,e){return Py(Ip("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function ea(t){for(;t.root;)t=zs(t.root,{children:[t]});xc(t,t.siblings)}function mD(){return Pt}function gD(){return Pt=ir>0?zt(bl,--ir):0,Ja--,Pt===10&&(Ja=1,wp--),Pt}function wr(){return Pt=ir<Qb?zt(bl,ir++):0,Ja++,Pt===10&&(Ja=1,wp++),Pt}function go(){return zt(bl,ir)}function bh(){return ir}function Ep(t,e){return Ya(bl,t,e)}function ky(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function yD(t){return wp=Ja=1,Qb=Dr(bl=t),ir=0,[]}function xD(t){return bl="",t}function Gm(t){return qb(Ep(ir-1,Cy(t===91?t+2:t===40?t+1:t)))}function vD(t){for(;(Pt=go())&&Pt<33;)wr();return ky(t)>2||ky(Pt)>3?"":" "}function _D(t,e){for(;--e&&wr()&&!(Pt<48||Pt>102||Pt>57&&Pt<65||Pt>70&&Pt<97););return Ep(t,bh()+(e<6&&go()==32&&wr()==32))}function Cy(t){for(;wr();)switch(Pt){case t:return ir;case 34:case 39:t!==34&&t!==39&&Cy(Pt);break;case 40:t===41&&Cy(t);break;case 92:wr();break}return ir}function wD(t,e){for(;wr()&&t+Pt!==57;)if(t+Pt===84&&go()===47)break;return"/*"+Ep(e,ir-1)+"*"+Ev(t===47?t:wr())}function ID(t){for(;!ky(go());)wr();return Ep(t,ir)}function ED(t){return xD(Ah("",null,null,null,[""],t=yD(t),0,[0],t))}function Ah(t,e,n,r,s,i,o,a,c){for(var d=0,h=0,f=o,m=0,_=0,I=0,k=1,P=1,T=1,x=0,g="",C=s,R=i,D=r,S=g;P;)switch(I=x,x=wr()){case 40:if(I!=108&&zt(S,f-1)==58){Sh(S+=Se(Gm(x),"&","&\f"),"&\f",Hb(d?a[d-1]:0))!=-1&&(T=-1);break}case 34:case 39:case 91:S+=Gm(x);break;case 9:case 10:case 13:case 32:S+=vD(I);break;case 92:S+=_D(bh()-1,7);continue;case 47:switch(go()){case 42:case 47:xc(TD(wD(wr(),bh()),e,n,c),c);break;default:S+="/"}break;case 123*k:a[d++]=Dr(S)*T;case 125*k:case 59:case 0:switch(x){case 0:case 125:P=0;case 59+h:T==-1&&(S=Se(S,/\f/g,"")),_>0&&Dr(S)-f&&xc(_>32?d1(S+";",r,n,f-1,c):d1(Se(S," ","")+";",r,n,f-2,c),c);break;case 59:S+=";";default:if(xc(D=u1(S,e,n,d,h,s,a,g,C=[],R=[],f,i),i),x===123)if(h===0)Ah(S,e,D,D,C,i,f,a,R);else switch(m===99&&zt(S,3)===110?100:m){case 100:case 108:case 109:case 115:Ah(t,D,D,r&&xc(u1(t,D,D,0,0,s,a,g,s,C=[],f,R),R),s,R,f,a,r?C:R);break;default:Ah(S,D,D,D,[""],R,0,a,R)}}d=h=_=0,k=T=1,g=S="",f=o;break;case 58:f=1+Dr(S),_=I;default:if(k<1){if(x==123)--k;else if(x==125&&k++==0&&gD()==125)continue}switch(S+=Ev(x),x*k){case 38:T=h>0?1:(S+="\f",-1);break;case 44:a[d++]=(Dr(S)-1)*T,T=1;break;case 64:go()===45&&(S+=Gm(wr())),m=go(),h=f=Dr(g=S+=ID(bh())),x++;break;case 45:I===45&&Dr(S)==2&&(k=0)}}return i}function u1(t,e,n,r,s,i,o,a,c,d,h,f){for(var m=s-1,_=s===0?i:[""],I=Kb(_),k=0,P=0,T=0;k<r;++k)for(var x=0,g=Ya(t,m+1,m=Hb(P=o[k])),C=t;x<I;++x)(C=qb(P>0?_[x]+" "+g:Se(g,/&\f/g,_[x])))&&(c[T++]=C);return Ip(t,e,n,s===0?_p:a,c,d,h,f)}function TD(t,e,n,r){return Ip(t,e,n,Wb,Ev(mD()),Ya(t,2,-2),0,r)}function d1(t,e,n,r,s){return Ip(t,e,n,Iv,Ya(t,0,r),Ya(t,r+1,-1),r,s)}function Yb(t,e,n){switch(fD(t,e)){case 5103:return Be+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Be+t+t;case 4789:return Dc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Be+t+Dc+t+it+t+t;case 5936:switch(zt(t,e+11)){case 114:return Be+t+it+Se(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Be+t+it+Se(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Be+t+it+Se(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Be+t+it+t+t;case 6165:return Be+t+it+"flex-"+t+t;case 5187:return Be+t+Se(t,/(\w+).+(:[^]+)/,Be+"box-$1$2"+it+"flex-$1$2")+t;case 5443:return Be+t+it+"flex-item-"+Se(t,/flex-|-self/g,"")+(Yr(t,/flex-|baseline/)?"":it+"grid-row-"+Se(t,/flex-|-self/g,""))+t;case 4675:return Be+t+it+"flex-line-pack"+Se(t,/align-content|flex-|-self/g,"")+t;case 5548:return Be+t+it+Se(t,"shrink","negative")+t;case 5292:return Be+t+it+Se(t,"basis","preferred-size")+t;case 6060:return Be+"box-"+Se(t,"-grow","")+Be+t+it+Se(t,"grow","positive")+t;case 4554:return Be+Se(t,/([^-])(transform)/g,"$1"+Be+"$2")+t;case 6187:return Se(Se(Se(t,/(zoom-|grab)/,Be+"$1"),/(image-set)/,Be+"$1"),t,"")+t;case 5495:case 3959:return Se(t,/(image-set\([^]*)/,Be+"$1$`$1");case 4968:return Se(Se(t,/(.+:)(flex-)?(.*)/,Be+"box-pack:$3"+it+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Be+t+t;case 4200:if(!Yr(t,/flex-|baseline/))return it+"grid-column-align"+Ya(t,e)+t;break;case 2592:case 3360:return it+Se(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Yr(r.props,/grid-\w+-end/)})?~Sh(t+(n=n[e].value),"span",0)?t:it+Se(t,"-start","")+t+it+"grid-row-span:"+(~Sh(n,"span",0)?Yr(n,/\d+/):+Yr(n,/\d+/)-+Yr(t,/\d+/))+";":it+Se(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Yr(r.props,/grid-\w+-start/)})?t:it+Se(Se(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Se(t,/(.+)-inline(.+)/,Be+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Dr(t)-1-e>6)switch(zt(t,e+1)){case 109:if(zt(t,e+4)!==45)break;case 102:return Se(t,/(.+:)(.+)-([^]+)/,"$1"+Be+"$2-$3$1"+Dc+(zt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~Sh(t,"stretch",0)?Yb(Se(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Se(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,c,d){return it+s+":"+i+d+(o?it+s+"-span:"+(a?c:+c-+i)+d:"")+t});case 4949:if(zt(t,e+6)===121)return Se(t,":",":"+Be)+t;break;case 6444:switch(zt(t,zt(t,14)===45?18:11)){case 120:return Se(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Be+(zt(t,14)===45?"inline-":"")+"box$3$1"+Be+"$2$3$1"+it+"$2box$3")+t;case 100:return Se(t,":",":"+it)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Se(t,"scroll-","scroll-snap-")+t}return t}function _f(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function SD(t,e,n,r){switch(t.type){case hD:if(t.children.length)break;case dD:case Iv:return t.return=t.return||t.value;case Wb:return"";case Gb:return t.return=t.value+"{"+_f(t.children,r)+"}";case _p:if(!Dr(t.value=t.props.join(",")))return""}return Dr(n=_f(t.children,r))?t.return=t.value+"{"+n+"}":""}function bD(t){var e=Kb(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function AD(t){return function(e){e.root||(e=e.return)&&t(e)}}function PD(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case Iv:t.return=Yb(t.value,t.length,n);return;case Gb:return _f([zs(t,{value:Se(t.value,"@","@"+Be)})],r);case _p:if(t.length)return pD(n=t.props,function(s){switch(Yr(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":ea(zs(t,{props:[Se(s,/:(read-\w+)/,":"+Dc+"$1")]})),ea(zs(t,{props:[s]})),Py(t,{props:c1(n,r)});break;case"::placeholder":ea(zs(t,{props:[Se(s,/:(plac\w+)/,":"+Be+"input-$1")]})),ea(zs(t,{props:[Se(s,/:(plac\w+)/,":"+Dc+"$1")]})),ea(zs(t,{props:[Se(s,/:(plac\w+)/,it+"input-$1")]})),ea(zs(t,{props:[s]})),Py(t,{props:c1(n,r)});break}return""})}}var kD={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Mn={},Xa=typeof process<"u"&&Mn!==void 0&&(Mn.REACT_APP_SC_ATTR||Mn.SC_ATTR)||"data-styled",Jb="active",Xb="data-styled-version",Tp="6.1.19",Tv=`/*!sc*/
`,wf=typeof window<"u"&&typeof document<"u",CD=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&Mn!==void 0&&Mn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&Mn.REACT_APP_SC_DISABLE_SPEEDY!==""?Mn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&Mn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&Mn!==void 0&&Mn.SC_DISABLE_SPEEDY!==void 0&&Mn.SC_DISABLE_SPEEDY!==""&&Mn.SC_DISABLE_SPEEDY!=="false"&&Mn.SC_DISABLE_SPEEDY),RD={},Sp=Object.freeze([]),Za=Object.freeze({});function Zb(t,e,n){return n===void 0&&(n=Za),t.theme!==n.theme&&t.theme||e||n.theme}var eA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),jD=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,ND=/(^-|-$)/g;function h1(t){return t.replace(jD,"-").replace(ND,"")}var DD=/(a)(d)/gi,Ld=52,f1=function(t){return String.fromCharCode(t+(t>25?39:97))};function Ry(t){var e,n="";for(e=Math.abs(t);e>Ld;e=e/Ld|0)n=f1(e%Ld)+n;return(f1(e%Ld)+n).replace(DD,"$1-$2")}var Hm,tA=5381,Ca=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},nA=function(t){return Ca(tA,t)};function Sv(t){return Ry(nA(t)>>>0)}function $D(t){return t.displayName||t.name||"Component"}function qm(t){return typeof t=="string"&&!0}var rA=typeof Symbol=="function"&&Symbol.for,sA=rA?Symbol.for("react.memo"):60115,MD=rA?Symbol.for("react.forward_ref"):60112,VD={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},OD={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},iA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},LD=((Hm={})[MD]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Hm[sA]=iA,Hm);function p1(t){return("type"in(e=t)&&e.type.$$typeof)===sA?iA:"$$typeof"in t?LD[t.$$typeof]:VD;var e}var FD=Object.defineProperty,zD=Object.getOwnPropertyNames,m1=Object.getOwnPropertySymbols,UD=Object.getOwnPropertyDescriptor,BD=Object.getPrototypeOf,g1=Object.prototype;function oA(t,e,n){if(typeof e!="string"){if(g1){var r=BD(e);r&&r!==g1&&oA(t,r,n)}var s=zD(e);m1&&(s=s.concat(m1(e)));for(var i=p1(t),o=p1(e),a=0;a<s.length;++a){var c=s[a];if(!(c in OD||n&&n[c]||o&&c in o||i&&c in i)){var d=UD(e,c);try{FD(t,c,d)}catch{}}}}return t}function So(t){return typeof t=="function"}function bv(t){return typeof t=="object"&&"styledComponentId"in t}function ao(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function If(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function fu(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function jy(t,e,n){if(n===void 0&&(n=!1),!n&&!fu(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=jy(t[r],e[r]);else if(fu(e))for(var r in e)t[r]=jy(t[r],e[r]);return t}function Av(t,e){Object.defineProperty(t,"toString",{value:e})}function bo(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var WD=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw bo(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),c=(o=0,n.length);o<c;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(Tv);return n},t}(),Ph=new Map,Ef=new Map,kh=1,Fd=function(t){if(Ph.has(t))return Ph.get(t);for(;Ef.has(kh);)kh++;var e=kh++;return Ph.set(t,e),Ef.set(e,t),e},GD=function(t,e){kh=e+1,Ph.set(t,e),Ef.set(e,t)},HD="style[".concat(Xa,"][").concat(Xb,'="').concat(Tp,'"]'),qD=new RegExp("^".concat(Xa,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),KD=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},QD=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(Tv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var c=a.match(qD);if(c){var d=0|parseInt(c[1],10),h=c[2];d!==0&&(GD(h,d),KD(t,h,c[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},y1=function(t){for(var e=document.querySelectorAll(HD),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Xa)!==Jb&&(QD(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function YD(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var aA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var c=Array.from(a.querySelectorAll("style[".concat(Xa,"]")));return c[c.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Xa,Jb),r.setAttribute(Xb,Tp);var o=YD();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},JD=function(){function t(e){this.element=aA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw bo(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),XD=function(){function t(e){this.element=aA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),ZD=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),x1=wf,e$={isServer:!wf,useCSSOMInjection:!CD},Tf=function(){function t(e,n,r){e===void 0&&(e=Za),n===void 0&&(n={});var s=this;this.options=Ut(Ut({},e$),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&wf&&x1&&(x1=!1,y1(this)),Av(this,function(){return function(i){for(var o=i.getTag(),a=o.length,c="",d=function(f){var m=function(T){return Ef.get(T)}(f);if(m===void 0)return"continue";var _=i.names.get(m),I=o.getGroup(f);if(_===void 0||!_.size||I.length===0)return"continue";var k="".concat(Xa,".g").concat(f,'[id="').concat(m,'"]'),P="";_!==void 0&&_.forEach(function(T){T.length>0&&(P+="".concat(T,","))}),c+="".concat(I).concat(k,'{content:"').concat(P,'"}').concat(Tv)},h=0;h<a;h++)d(h);return c}(s)})}return t.registerId=function(e){return Fd(e)},t.prototype.rehydrate=function(){!this.server&&wf&&y1(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Ut(Ut({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new ZD(s):r?new JD(s):new XD(s)}(this.options),new WD(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(Fd(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(Fd(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(Fd(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),t$=/&/g,n$=/^\s*\/\/.*$/gm;function lA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=lA(n.children,e)),n})}function r$(t){var e,n,r,s=Za,i=s.options,o=i===void 0?Za:i,a=s.plugins,c=a===void 0?Sp:a,d=function(m,_,I){return I.startsWith(n)&&I.endsWith(n)&&I.replaceAll(n,"").length>0?".".concat(e):m},h=c.slice();h.push(function(m){m.type===_p&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(t$,n).replace(r,d))}),o.prefix&&h.push(PD),h.push(SD);var f=function(m,_,I,k){_===void 0&&(_=""),I===void 0&&(I=""),k===void 0&&(k="&"),e=k,n=_,r=new RegExp("\\".concat(n,"\\b"),"g");var P=m.replace(n$,""),T=ED(I||_?"".concat(I," ").concat(_," { ").concat(P," }"):P);o.namespace&&(T=lA(T,o.namespace));var x=[];return _f(T,bD(h.concat(AD(function(g){return x.push(g)})))),x};return f.hash=c.length?c.reduce(function(m,_){return _.name||bo(15),Ca(m,_.name)},tA).toString():"",f}var s$=new Tf,Ny=r$(),cA=gn.createContext({shouldForwardProp:void 0,styleSheet:s$,stylis:Ny});cA.Consumer;gn.createContext(void 0);function Dy(){return M.useContext(cA)}var uA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=Ny);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,Av(this,function(){throw bo(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=Ny),this.name+e.hash},t}(),i$=function(t){return t>="A"&&t<="Z"};function v1(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;i$(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var dA=function(t){return t==null||t===!1||t===""},hA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!dA(i)&&(Array.isArray(i)&&i.isCss||So(i)?r.push("".concat(v1(s),":"),i,";"):fu(i)?r.push.apply(r,Qa(Qa(["".concat(s," {")],hA(i),!1),["}"],!1)):r.push("".concat(v1(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in kD||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function mi(t,e,n,r){if(dA(t))return[];if(bv(t))return[".".concat(t.styledComponentId)];if(So(t)){if(!So(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return mi(s,e,n,r)}var i;return t instanceof uA?n?(t.inject(n,r),[t.getName(r)]):[t]:fu(t)?hA(t):Array.isArray(t)?Array.prototype.concat.apply(Sp,t.map(function(o){return mi(o,e,n,r)})):[t.toString()]}function fA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(So(n)&&!bv(n))return!1}return!0}var o$=nA(Tp),a$=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&fA(e),this.componentId=n,this.baseHash=Ca(o$,n),this.baseStyle=r,Tf.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=ao(s,this.staticRulesId);else{var i=If(mi(this.rules,e,n,r)),o=Ry(Ca(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=ao(s,o),this.staticRulesId=o}else{for(var c=Ca(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=If(mi(f,e,n,r));c=Ca(c,m+h),d+=m}}if(d){var _=Ry(c>>>0);n.hasNameForId(this.componentId,_)||n.insertRules(this.componentId,_,r(d,".".concat(_),void 0,this.componentId)),s=ao(s,_)}}return s},t}(),pu=gn.createContext(void 0);pu.Consumer;function l$(t){var e=gn.useContext(pu),n=M.useMemo(function(){return function(r,s){if(!r)throw bo(14);if(So(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw bo(8);return s?Ut(Ut({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?gn.createElement(pu.Provider,{value:n},t.children):null}var Km={};function c$(t,e,n){var r=bv(t),s=t,i=!qm(t),o=e.attrs,a=o===void 0?Sp:o,c=e.componentId,d=c===void 0?function(C,R){var D=typeof C!="string"?"sc":h1(C);Km[D]=(Km[D]||0)+1;var S="".concat(D,"-").concat(Sv(Tp+D+Km[D]));return R?"".concat(R,"-").concat(S):S}(e.displayName,e.parentComponentId):c,h=e.displayName,f=h===void 0?function(C){return qm(C)?"styled.".concat(C):"Styled(".concat($D(C),")")}(t):h,m=e.displayName&&e.componentId?"".concat(h1(e.displayName),"-").concat(e.componentId):e.componentId||d,_=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,I=e.shouldForwardProp;if(r&&s.shouldForwardProp){var k=s.shouldForwardProp;if(e.shouldForwardProp){var P=e.shouldForwardProp;I=function(C,R){return k(C,R)&&P(C,R)}}else I=k}var T=new a$(n,m,r?s.componentStyle:void 0);function x(C,R){return function(D,S,w){var v=D.attrs,b=D.componentStyle,E=D.defaultProps,N=D.foldedComponentIds,A=D.styledComponentId,Z=D.target,fe=gn.useContext(pu),ue=Dy(),De=D.shouldForwardProp||ue.shouldForwardProp,V=Zb(S,fe,E)||Za,W=function(Q,z,pe){for(var Me,Je=Ut(Ut({},z),{className:void 0,theme:pe}),Y=0;Y<Q.length;Y+=1){var ye=So(Me=Q[Y])?Me(Je):Me;for(var de in ye)Je[de]=de==="className"?ao(Je[de],ye[de]):de==="style"?Ut(Ut({},Je[de]),ye[de]):ye[de]}return z.className&&(Je.className=ao(Je.className,z.className)),Je}(v,S,V),q=W.as||Z,te={};for(var ce in W)W[ce]===void 0||ce[0]==="$"||ce==="as"||ce==="theme"&&W.theme===V||(ce==="forwardedAs"?te.as=W.forwardedAs:De&&!De(ce,q)||(te[ce]=W[ce]));var be=function(Q,z){var pe=Dy(),Me=Q.generateAndInjectStyles(z,pe.styleSheet,pe.stylis);return Me}(b,W),$e=ao(N,A);return be&&($e+=" "+be),W.className&&($e+=" "+W.className),te[qm(q)&&!eA.has(q)?"class":"className"]=$e,w&&(te.ref=w),M.createElement(q,te)}(g,C,R)}x.displayName=f;var g=gn.forwardRef(x);return g.attrs=_,g.componentStyle=T,g.displayName=f,g.shouldForwardProp=I,g.foldedComponentIds=r?ao(s.foldedComponentIds,s.styledComponentId):"",g.styledComponentId=m,g.target=r?s.target:t,Object.defineProperty(g,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(C){this._foldedDefaultProps=r?function(R){for(var D=[],S=1;S<arguments.length;S++)D[S-1]=arguments[S];for(var w=0,v=D;w<v.length;w++)jy(R,v[w],!0);return R}({},s.defaultProps,C):C}}),Av(g,function(){return".".concat(g.styledComponentId)}),i&&oA(g,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),g}function _1(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var w1=function(t){return Object.assign(t,{isCss:!0})};function yn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(So(t)||fu(t))return w1(mi(_1(Sp,Qa([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?mi(r):w1(mi(_1(r,e)))}function $y(t,e,n){if(n===void 0&&(n=Za),!e)throw bo(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,yn.apply(void 0,Qa([s],i,!1)))};return r.attrs=function(s){return $y(t,e,Ut(Ut({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return $y(t,e,Ut(Ut({},n),s))},r}var pA=function(t){return $y(c$,t)},$=pA;eA.forEach(function(t){$[t]=pA(t)});var u$=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=fA(e),Tf.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(If(mi(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&Tf.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function d$(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=yn.apply(void 0,Qa([t],e,!1)),s="sc-global-".concat(Sv(JSON.stringify(r))),i=new u$(r,s),o=function(c){var d=Dy(),h=gn.useContext(pu),f=gn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,c,d.styleSheet,h,d.stylis),gn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,c,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,c,d.styleSheet,h,d.stylis]),null};function a(c,d,h,f,m){if(i.isStatic)i.renderStyles(c,RD,h,m);else{var _=Ut(Ut({},d),{theme:Zb(d,f,o.defaultProps)});i.renderStyles(c,_,h,m)}}return gn.memo(o)}function Cn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=If(yn.apply(void 0,Qa([t],e,!1))),s=Sv(r);return new uA(s,r)}const h$=()=>{};var I1={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mA=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},f$=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},gA={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,d=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,_=d&63;c||(_=64,o||(m=64)),r.push(n[h],n[f],n[m],n[_])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(mA(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):f$(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new p$;const m=i<<2|a>>4;if(r.push(m),d!==64){const _=a<<4&240|d>>2;if(r.push(_),f!==64){const I=d<<6&192|f;r.push(I)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class p$ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const m$=function(t){const e=mA(t);return gA.encodeByteArray(e,!0)},yA=function(t){return m$(t).replace(/\./g,"")},xA=function(t){try{return gA.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function vA(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const g$=()=>vA().__FIREBASE_DEFAULTS__,y$=()=>{if(typeof process>"u"||typeof I1>"u")return;const t=I1.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},x$=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&xA(t[1]);return e&&JSON.parse(e)},bp=()=>{try{return h$()||g$()||y$()||x$()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},v$=t=>{var e,n;return(n=(e=bp())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},_A=()=>{var t;return(t=bp())==null?void 0:t.config},wA=t=>{var e;return(e=bp())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _${constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function Al(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function IA(t){return(await fetch(t,{credentials:"include"})).ok}const $c={};function w$(){const t={prod:[],emulator:[]};for(const e of Object.keys($c))$c[e]?t.emulator.push(e):t.prod.push(e);return t}function I$(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let E1=!1;function E$(t,e){if(typeof window>"u"||typeof document>"u"||!Al(window.location.host)||$c[t]===e||$c[t]||E1)return;$c[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=w$().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,_){m.setAttribute("width","24"),m.setAttribute("id",_),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{E1=!0,o()},m}function h(m,_){m.setAttribute("id",_),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=I$(r),_=n("text"),I=document.getElementById(_)||document.createElement("span"),k=n("learnmore"),P=document.getElementById(k)||document.createElement("a"),T=n("preprendIcon"),x=document.getElementById(T)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const g=m.element;a(g),h(P,k);const C=d();c(x,T),g.append(x,I,P,C),document.body.appendChild(g)}i?(I.innerText="Preview backend disconnected.",x.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
<path d="M4.8 17.6L12 5.6L19.2 17.6H4.8ZM6.91667 16.4H17.0833L12 7.93333L6.91667 16.4ZM12 15.6C12.1667 15.6 12.3056 15.5444 12.4167 15.4333C12.5389 15.3111 12.6 15.1667 12.6 15C12.6 14.8333 12.5389 14.6944 12.4167 14.5833C12.3056 14.4611 12.1667 14.4 12 14.4C11.8333 14.4 11.6889 14.4611 11.5667 14.5833C11.4556 14.6944 11.4 14.8333 11.4 15C11.4 15.1667 11.4556 15.3111 11.5667 15.4333C11.6889 15.5444 11.8333 15.6 12 15.6ZM11.4 13.6H12.6V10.4H11.4V13.6Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6013_33858">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`):(x.innerHTML=`<g clip-path="url(#clip0_6083_34804)">
<path d="M11.4 15.2H12.6V11.2H11.4V15.2ZM12 10C12.1667 10 12.3056 9.94444 12.4167 9.83333C12.5389 9.71111 12.6 9.56667 12.6 9.4C12.6 9.23333 12.5389 9.09444 12.4167 8.98333C12.3056 8.86111 12.1667 8.8 12 8.8C11.8333 8.8 11.6889 8.86111 11.5667 8.98333C11.4556 9.09444 11.4 9.23333 11.4 9.4C11.4 9.56667 11.4556 9.71111 11.5667 9.83333C11.6889 9.94444 11.8333 10 12 10ZM12 18.4C11.1222 18.4 10.2944 18.2333 9.51667 17.9C8.73889 17.5667 8.05556 17.1111 7.46667 16.5333C6.88889 15.9444 6.43333 15.2611 6.1 14.4833C5.76667 13.7056 5.6 12.8778 5.6 12C5.6 11.1111 5.76667 10.2833 6.1 9.51667C6.43333 8.73889 6.88889 8.06111 7.46667 7.48333C8.05556 6.89444 8.73889 6.43333 9.51667 6.1C10.2944 5.76667 11.1222 5.6 12 5.6C12.8889 5.6 13.7167 5.76667 14.4833 6.1C15.2611 6.43333 15.9389 6.89444 16.5167 7.48333C17.1056 8.06111 17.5667 8.73889 17.9 9.51667C18.2333 10.2833 18.4 11.1111 18.4 12C18.4 12.8778 18.2333 13.7056 17.9 14.4833C17.5667 15.2611 17.1056 15.9444 16.5167 16.5333C15.9389 17.1111 15.2611 17.5667 14.4833 17.9C13.7167 18.2333 12.8889 18.4 12 18.4ZM12 17.2C13.4444 17.2 14.6722 16.6944 15.6833 15.6833C16.6944 14.6722 17.2 13.4444 17.2 12C17.2 10.5556 16.6944 9.32778 15.6833 8.31667C14.6722 7.30555 13.4444 6.8 12 6.8C10.5556 6.8 9.32778 7.30555 8.31667 8.31667C7.30556 9.32778 6.8 10.5556 6.8 12C6.8 13.4444 7.30556 14.6722 8.31667 15.6833C9.32778 16.6944 10.5556 17.2 12 17.2Z" fill="#212121"/>
</g>
<defs>
<clipPath id="clip0_6083_34804">
<rect width="24" height="24" fill="white"/>
</clipPath>
</defs>`,I.innerText="Preview backend running in this workspace."),I.setAttribute("id",_)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $t(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function T$(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test($t())}function EA(){var e;const t=(e=bp())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function S$(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function b$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function A$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function P$(){const t=$t();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function TA(){return!EA()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function SA(){return!EA()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function bA(){try{return typeof indexedDB=="object"}catch{return!1}}function k$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const C$="FirebaseError";class ws extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=C$,Object.setPrototypeOf(this,ws.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Vu.prototype.create)}}class Vu{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?R$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ws(s,a,r)}}function R$(t,e){return t.replace(j$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const j$=/\{\$([^}]+)}/g;function N$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function ps(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(T1(i)&&T1(o)){if(!ps(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function T1(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ou(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function vc(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function _c(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function D$(t,e){const n=new $$(t,e);return n.subscribe.bind(n)}class $${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");M$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Qm),s.error===void 0&&(s.error=Qm),s.complete===void 0&&(s.complete=Qm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function M$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Qm(){}/**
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
 */function _t(t){return t&&t._delegate?t._delegate:t}class Ao{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const Yi="[DEFAULT]";/**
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
 */class V${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new _$;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(L$(e))try{this.getOrInitializeService({instanceIdentifier:Yi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Yi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Yi){return this.instances.has(e)}getOptions(e=Yi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:O$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Yi){return this.component?this.component.multipleInstances?e:Yi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function O$(t){return t===Yi?void 0:t}function L$(t){return t.instantiationMode==="EAGER"}/**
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
 */class F${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new V$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ce;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Ce||(Ce={}));const z$={debug:Ce.DEBUG,verbose:Ce.VERBOSE,info:Ce.INFO,warn:Ce.WARN,error:Ce.ERROR,silent:Ce.SILENT},U$=Ce.INFO,B$={[Ce.DEBUG]:"log",[Ce.VERBOSE]:"log",[Ce.INFO]:"info",[Ce.WARN]:"warn",[Ce.ERROR]:"error"},W$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=B$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Pv{constructor(e){this.name=e,this._logLevel=U$,this._logHandler=W$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Ce))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?z$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Ce.DEBUG,...e),this._logHandler(this,Ce.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Ce.VERBOSE,...e),this._logHandler(this,Ce.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Ce.INFO,...e),this._logHandler(this,Ce.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Ce.WARN,...e),this._logHandler(this,Ce.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Ce.ERROR,...e),this._logHandler(this,Ce.ERROR,...e)}}const G$=(t,e)=>e.some(n=>t instanceof n);let S1,b1;function H$(){return S1||(S1=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function q$(){return b1||(b1=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const AA=new WeakMap,My=new WeakMap,PA=new WeakMap,Ym=new WeakMap,kv=new WeakMap;function K$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(gi(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&AA.set(n,t)}).catch(()=>{}),kv.set(e,t),e}function Q$(t){if(My.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});My.set(t,e)}let Vy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return My.get(t);if(e==="objectStoreNames")return t.objectStoreNames||PA.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return gi(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function Y$(t){Vy=t(Vy)}function J$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Jm(this),e,...n);return PA.set(r,e.sort?e.sort():[e]),gi(r)}:q$().includes(t)?function(...e){return t.apply(Jm(this),e),gi(AA.get(this))}:function(...e){return gi(t.apply(Jm(this),e))}}function X$(t){return typeof t=="function"?J$(t):(t instanceof IDBTransaction&&Q$(t),G$(t,H$())?new Proxy(t,Vy):t)}function gi(t){if(t instanceof IDBRequest)return K$(t);if(Ym.has(t))return Ym.get(t);const e=X$(t);return e!==t&&(Ym.set(t,e),kv.set(e,t)),e}const Jm=t=>kv.get(t);function Z$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=gi(o);return r&&o.addEventListener("upgradeneeded",c=>{r(gi(o.result),c.oldVersion,c.newVersion,gi(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const eM=["get","getKey","getAll","getAllKeys","count"],tM=["put","add","delete","clear"],Xm=new Map;function A1(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Xm.get(e))return Xm.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=tM.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||eM.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&c.done]))[0]};return Xm.set(e,i),i}Y$(t=>({...t,get:(e,n,r)=>A1(e,n)||t.get(e,n,r),has:(e,n)=>!!A1(e,n)||t.has(e,n)}));/**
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
 */class nM{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(rM(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function rM(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Oy="@firebase/app",P1="0.14.6";/**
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
 */const ms=new Pv("@firebase/app"),sM="@firebase/app-compat",iM="@firebase/analytics-compat",oM="@firebase/analytics",aM="@firebase/app-check-compat",lM="@firebase/app-check",cM="@firebase/auth",uM="@firebase/auth-compat",dM="@firebase/database",hM="@firebase/data-connect",fM="@firebase/database-compat",pM="@firebase/functions",mM="@firebase/functions-compat",gM="@firebase/installations",yM="@firebase/installations-compat",xM="@firebase/messaging",vM="@firebase/messaging-compat",_M="@firebase/performance",wM="@firebase/performance-compat",IM="@firebase/remote-config",EM="@firebase/remote-config-compat",TM="@firebase/storage",SM="@firebase/storage-compat",bM="@firebase/firestore",AM="@firebase/ai",PM="@firebase/firestore-compat",kM="firebase",CM="12.6.0";/**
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
 */const Ly="[DEFAULT]",RM={[Oy]:"fire-core",[sM]:"fire-core-compat",[oM]:"fire-analytics",[iM]:"fire-analytics-compat",[lM]:"fire-app-check",[aM]:"fire-app-check-compat",[cM]:"fire-auth",[uM]:"fire-auth-compat",[dM]:"fire-rtdb",[hM]:"fire-data-connect",[fM]:"fire-rtdb-compat",[pM]:"fire-fn",[mM]:"fire-fn-compat",[gM]:"fire-iid",[yM]:"fire-iid-compat",[xM]:"fire-fcm",[vM]:"fire-fcm-compat",[_M]:"fire-perf",[wM]:"fire-perf-compat",[IM]:"fire-rc",[EM]:"fire-rc-compat",[TM]:"fire-gcs",[SM]:"fire-gcs-compat",[bM]:"fire-fst",[PM]:"fire-fst-compat",[AM]:"fire-vertex","fire-js":"fire-js",[kM]:"fire-js-all"};/**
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
 */const Sf=new Map,jM=new Map,Fy=new Map;function k1(t,e){try{t.container.addComponent(e)}catch(n){ms.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function el(t){const e=t.name;if(Fy.has(e))return ms.debug(`There were multiple attempts to register component ${e}.`),!1;Fy.set(e,t);for(const n of Sf.values())k1(n,t);for(const n of jM.values())k1(n,t);return!0}function Cv(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Ln(t){return t==null?!1:t.settings!==void 0}/**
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
 */const NM={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},yi=new Vu("app","Firebase",NM);/**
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
 */class DM{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ao("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw yi.create("app-deleted",{appName:this._name})}}/**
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
 */const Pl=CM;function kA(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:Ly,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw yi.create("bad-app-name",{appName:String(s)});if(n||(n=_A()),!n)throw yi.create("no-options");const i=Sf.get(s);if(i){if(ps(n,i.options)&&ps(r,i.config))return i;throw yi.create("duplicate-app",{appName:s})}const o=new F$(s);for(const c of Fy.values())o.addComponent(c);const a=new DM(n,r,o);return Sf.set(s,a),a}function $M(t=Ly){const e=Sf.get(t);if(!e&&t===Ly&&_A())return kA();if(!e)throw yi.create("no-app",{appName:t});return e}function xi(t,e,n){let r=RM[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ms.warn(o.join(" "));return}el(new Ao(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const MM="firebase-heartbeat-database",VM=1,mu="firebase-heartbeat-store";let Zm=null;function CA(){return Zm||(Zm=Z$(MM,VM,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(mu)}catch(n){console.warn(n)}}}}).catch(t=>{throw yi.create("idb-open",{originalErrorMessage:t.message})})),Zm}async function OM(t){try{const n=(await CA()).transaction(mu),r=await n.objectStore(mu).get(RA(t));return await n.done,r}catch(e){if(e instanceof ws)ms.warn(e.message);else{const n=yi.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ms.warn(n.message)}}}async function C1(t,e){try{const r=(await CA()).transaction(mu,"readwrite");await r.objectStore(mu).put(e,RA(t)),await r.done}catch(n){if(n instanceof ws)ms.warn(n.message);else{const r=yi.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ms.warn(r.message)}}}function RA(t){return`${t.name}!${t.options.appId}`}/**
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
 */const LM=1024,FM=30;class zM{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new BM(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=R1();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>FM){const o=WM(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ms.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=R1(),{heartbeatsToSend:r,unsentEntries:s}=UM(this._heartbeatsCache.heartbeats),i=yA(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return ms.warn(n),""}}}function R1(){return new Date().toISOString().substring(0,10)}function UM(t,e=LM){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),j1(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),j1(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class BM{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return bA()?k$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await OM(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return C1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return C1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function j1(t){return yA(JSON.stringify({version:2,heartbeats:t})).length}function WM(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function GM(t){el(new Ao("platform-logger",e=>new nM(e),"PRIVATE")),el(new Ao("heartbeat",e=>new zM(e),"PRIVATE")),xi(Oy,P1,t),xi(Oy,P1,"esm2020"),xi("fire-js","")}GM("");var N1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var vi,jA;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(S,w){function v(){}v.prototype=w.prototype,S.F=w.prototype,S.prototype=new v,S.prototype.constructor=S,S.D=function(b,E,N){for(var A=Array(arguments.length-2),Z=2;Z<arguments.length;Z++)A[Z-2]=arguments[Z];return w.prototype[E].apply(b,A)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(S,w,v){v||(v=0);const b=Array(16);if(typeof w=="string")for(var E=0;E<16;++E)b[E]=w.charCodeAt(v++)|w.charCodeAt(v++)<<8|w.charCodeAt(v++)<<16|w.charCodeAt(v++)<<24;else for(E=0;E<16;++E)b[E]=w[v++]|w[v++]<<8|w[v++]<<16|w[v++]<<24;w=S.g[0],v=S.g[1],E=S.g[2];let N=S.g[3],A;A=w+(N^v&(E^N))+b[0]+3614090360&4294967295,w=v+(A<<7&4294967295|A>>>25),A=N+(E^w&(v^E))+b[1]+3905402710&4294967295,N=w+(A<<12&4294967295|A>>>20),A=E+(v^N&(w^v))+b[2]+606105819&4294967295,E=N+(A<<17&4294967295|A>>>15),A=v+(w^E&(N^w))+b[3]+3250441966&4294967295,v=E+(A<<22&4294967295|A>>>10),A=w+(N^v&(E^N))+b[4]+4118548399&4294967295,w=v+(A<<7&4294967295|A>>>25),A=N+(E^w&(v^E))+b[5]+1200080426&4294967295,N=w+(A<<12&4294967295|A>>>20),A=E+(v^N&(w^v))+b[6]+2821735955&4294967295,E=N+(A<<17&4294967295|A>>>15),A=v+(w^E&(N^w))+b[7]+4249261313&4294967295,v=E+(A<<22&4294967295|A>>>10),A=w+(N^v&(E^N))+b[8]+1770035416&4294967295,w=v+(A<<7&4294967295|A>>>25),A=N+(E^w&(v^E))+b[9]+2336552879&4294967295,N=w+(A<<12&4294967295|A>>>20),A=E+(v^N&(w^v))+b[10]+4294925233&4294967295,E=N+(A<<17&4294967295|A>>>15),A=v+(w^E&(N^w))+b[11]+2304563134&4294967295,v=E+(A<<22&4294967295|A>>>10),A=w+(N^v&(E^N))+b[12]+1804603682&4294967295,w=v+(A<<7&4294967295|A>>>25),A=N+(E^w&(v^E))+b[13]+4254626195&4294967295,N=w+(A<<12&4294967295|A>>>20),A=E+(v^N&(w^v))+b[14]+2792965006&4294967295,E=N+(A<<17&4294967295|A>>>15),A=v+(w^E&(N^w))+b[15]+1236535329&4294967295,v=E+(A<<22&4294967295|A>>>10),A=w+(E^N&(v^E))+b[1]+4129170786&4294967295,w=v+(A<<5&4294967295|A>>>27),A=N+(v^E&(w^v))+b[6]+3225465664&4294967295,N=w+(A<<9&4294967295|A>>>23),A=E+(w^v&(N^w))+b[11]+643717713&4294967295,E=N+(A<<14&4294967295|A>>>18),A=v+(N^w&(E^N))+b[0]+3921069994&4294967295,v=E+(A<<20&4294967295|A>>>12),A=w+(E^N&(v^E))+b[5]+3593408605&4294967295,w=v+(A<<5&4294967295|A>>>27),A=N+(v^E&(w^v))+b[10]+38016083&4294967295,N=w+(A<<9&4294967295|A>>>23),A=E+(w^v&(N^w))+b[15]+3634488961&4294967295,E=N+(A<<14&4294967295|A>>>18),A=v+(N^w&(E^N))+b[4]+3889429448&4294967295,v=E+(A<<20&4294967295|A>>>12),A=w+(E^N&(v^E))+b[9]+568446438&4294967295,w=v+(A<<5&4294967295|A>>>27),A=N+(v^E&(w^v))+b[14]+3275163606&4294967295,N=w+(A<<9&4294967295|A>>>23),A=E+(w^v&(N^w))+b[3]+4107603335&4294967295,E=N+(A<<14&4294967295|A>>>18),A=v+(N^w&(E^N))+b[8]+1163531501&4294967295,v=E+(A<<20&4294967295|A>>>12),A=w+(E^N&(v^E))+b[13]+2850285829&4294967295,w=v+(A<<5&4294967295|A>>>27),A=N+(v^E&(w^v))+b[2]+4243563512&4294967295,N=w+(A<<9&4294967295|A>>>23),A=E+(w^v&(N^w))+b[7]+1735328473&4294967295,E=N+(A<<14&4294967295|A>>>18),A=v+(N^w&(E^N))+b[12]+2368359562&4294967295,v=E+(A<<20&4294967295|A>>>12),A=w+(v^E^N)+b[5]+4294588738&4294967295,w=v+(A<<4&4294967295|A>>>28),A=N+(w^v^E)+b[8]+2272392833&4294967295,N=w+(A<<11&4294967295|A>>>21),A=E+(N^w^v)+b[11]+1839030562&4294967295,E=N+(A<<16&4294967295|A>>>16),A=v+(E^N^w)+b[14]+4259657740&4294967295,v=E+(A<<23&4294967295|A>>>9),A=w+(v^E^N)+b[1]+2763975236&4294967295,w=v+(A<<4&4294967295|A>>>28),A=N+(w^v^E)+b[4]+1272893353&4294967295,N=w+(A<<11&4294967295|A>>>21),A=E+(N^w^v)+b[7]+4139469664&4294967295,E=N+(A<<16&4294967295|A>>>16),A=v+(E^N^w)+b[10]+3200236656&4294967295,v=E+(A<<23&4294967295|A>>>9),A=w+(v^E^N)+b[13]+681279174&4294967295,w=v+(A<<4&4294967295|A>>>28),A=N+(w^v^E)+b[0]+3936430074&4294967295,N=w+(A<<11&4294967295|A>>>21),A=E+(N^w^v)+b[3]+3572445317&4294967295,E=N+(A<<16&4294967295|A>>>16),A=v+(E^N^w)+b[6]+76029189&4294967295,v=E+(A<<23&4294967295|A>>>9),A=w+(v^E^N)+b[9]+3654602809&4294967295,w=v+(A<<4&4294967295|A>>>28),A=N+(w^v^E)+b[12]+3873151461&4294967295,N=w+(A<<11&4294967295|A>>>21),A=E+(N^w^v)+b[15]+530742520&4294967295,E=N+(A<<16&4294967295|A>>>16),A=v+(E^N^w)+b[2]+3299628645&4294967295,v=E+(A<<23&4294967295|A>>>9),A=w+(E^(v|~N))+b[0]+4096336452&4294967295,w=v+(A<<6&4294967295|A>>>26),A=N+(v^(w|~E))+b[7]+1126891415&4294967295,N=w+(A<<10&4294967295|A>>>22),A=E+(w^(N|~v))+b[14]+2878612391&4294967295,E=N+(A<<15&4294967295|A>>>17),A=v+(N^(E|~w))+b[5]+4237533241&4294967295,v=E+(A<<21&4294967295|A>>>11),A=w+(E^(v|~N))+b[12]+1700485571&4294967295,w=v+(A<<6&4294967295|A>>>26),A=N+(v^(w|~E))+b[3]+2399980690&4294967295,N=w+(A<<10&4294967295|A>>>22),A=E+(w^(N|~v))+b[10]+4293915773&4294967295,E=N+(A<<15&4294967295|A>>>17),A=v+(N^(E|~w))+b[1]+2240044497&4294967295,v=E+(A<<21&4294967295|A>>>11),A=w+(E^(v|~N))+b[8]+1873313359&4294967295,w=v+(A<<6&4294967295|A>>>26),A=N+(v^(w|~E))+b[15]+4264355552&4294967295,N=w+(A<<10&4294967295|A>>>22),A=E+(w^(N|~v))+b[6]+2734768916&4294967295,E=N+(A<<15&4294967295|A>>>17),A=v+(N^(E|~w))+b[13]+1309151649&4294967295,v=E+(A<<21&4294967295|A>>>11),A=w+(E^(v|~N))+b[4]+4149444226&4294967295,w=v+(A<<6&4294967295|A>>>26),A=N+(v^(w|~E))+b[11]+3174756917&4294967295,N=w+(A<<10&4294967295|A>>>22),A=E+(w^(N|~v))+b[2]+718787259&4294967295,E=N+(A<<15&4294967295|A>>>17),A=v+(N^(E|~w))+b[9]+3951481745&4294967295,S.g[0]=S.g[0]+w&4294967295,S.g[1]=S.g[1]+(E+(A<<21&4294967295|A>>>11))&4294967295,S.g[2]=S.g[2]+E&4294967295,S.g[3]=S.g[3]+N&4294967295}r.prototype.v=function(S,w){w===void 0&&(w=S.length);const v=w-this.blockSize,b=this.C;let E=this.h,N=0;for(;N<w;){if(E==0)for(;N<=v;)s(this,S,N),N+=this.blockSize;if(typeof S=="string"){for(;N<w;)if(b[E++]=S.charCodeAt(N++),E==this.blockSize){s(this,b),E=0;break}}else for(;N<w;)if(b[E++]=S[N++],E==this.blockSize){s(this,b),E=0;break}}this.h=E,this.o+=w},r.prototype.A=function(){var S=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);S[0]=128;for(var w=1;w<S.length-8;++w)S[w]=0;w=this.o*8;for(var v=S.length-8;v<S.length;++v)S[v]=w&255,w/=256;for(this.v(S),S=Array(16),w=0,v=0;v<4;++v)for(let b=0;b<32;b+=8)S[w++]=this.g[v]>>>b&255;return S};function i(S,w){var v=a;return Object.prototype.hasOwnProperty.call(v,S)?v[S]:v[S]=w(S)}function o(S,w){this.h=w;const v=[];let b=!0;for(let E=S.length-1;E>=0;E--){const N=S[E]|0;b&&N==w||(v[E]=N,b=!1)}this.g=v}var a={};function c(S){return-128<=S&&S<128?i(S,function(w){return new o([w|0],w<0?-1:0)}):new o([S|0],S<0?-1:0)}function d(S){if(isNaN(S)||!isFinite(S))return f;if(S<0)return P(d(-S));const w=[];let v=1;for(let b=0;S>=v;b++)w[b]=S/v|0,v*=4294967296;return new o(w,0)}function h(S,w){if(S.length==0)throw Error("number format error: empty string");if(w=w||10,w<2||36<w)throw Error("radix out of range: "+w);if(S.charAt(0)=="-")return P(h(S.substring(1),w));if(S.indexOf("-")>=0)throw Error('number format error: interior "-" character');const v=d(Math.pow(w,8));let b=f;for(let N=0;N<S.length;N+=8){var E=Math.min(8,S.length-N);const A=parseInt(S.substring(N,N+E),w);E<8?(E=d(Math.pow(w,E)),b=b.j(E).add(d(A))):(b=b.j(v),b=b.add(d(A)))}return b}var f=c(0),m=c(1),_=c(16777216);t=o.prototype,t.m=function(){if(k(this))return-P(this).m();let S=0,w=1;for(let v=0;v<this.g.length;v++){const b=this.i(v);S+=(b>=0?b:4294967296+b)*w,w*=4294967296}return S},t.toString=function(S){if(S=S||10,S<2||36<S)throw Error("radix out of range: "+S);if(I(this))return"0";if(k(this))return"-"+P(this).toString(S);const w=d(Math.pow(S,6));var v=this;let b="";for(;;){const E=C(v,w).g;v=T(v,E.j(w));let N=((v.g.length>0?v.g[0]:v.h)>>>0).toString(S);if(v=E,I(v))return N+b;for(;N.length<6;)N="0"+N;b=N+b}},t.i=function(S){return S<0?0:S<this.g.length?this.g[S]:this.h};function I(S){if(S.h!=0)return!1;for(let w=0;w<S.g.length;w++)if(S.g[w]!=0)return!1;return!0}function k(S){return S.h==-1}t.l=function(S){return S=T(this,S),k(S)?-1:I(S)?0:1};function P(S){const w=S.g.length,v=[];for(let b=0;b<w;b++)v[b]=~S.g[b];return new o(v,~S.h).add(m)}t.abs=function(){return k(this)?P(this):this},t.add=function(S){const w=Math.max(this.g.length,S.g.length),v=[];let b=0;for(let E=0;E<=w;E++){let N=b+(this.i(E)&65535)+(S.i(E)&65535),A=(N>>>16)+(this.i(E)>>>16)+(S.i(E)>>>16);b=A>>>16,N&=65535,A&=65535,v[E]=A<<16|N}return new o(v,v[v.length-1]&-2147483648?-1:0)};function T(S,w){return S.add(P(w))}t.j=function(S){if(I(this)||I(S))return f;if(k(this))return k(S)?P(this).j(P(S)):P(P(this).j(S));if(k(S))return P(this.j(P(S)));if(this.l(_)<0&&S.l(_)<0)return d(this.m()*S.m());const w=this.g.length+S.g.length,v=[];for(var b=0;b<2*w;b++)v[b]=0;for(b=0;b<this.g.length;b++)for(let E=0;E<S.g.length;E++){const N=this.i(b)>>>16,A=this.i(b)&65535,Z=S.i(E)>>>16,fe=S.i(E)&65535;v[2*b+2*E]+=A*fe,x(v,2*b+2*E),v[2*b+2*E+1]+=N*fe,x(v,2*b+2*E+1),v[2*b+2*E+1]+=A*Z,x(v,2*b+2*E+1),v[2*b+2*E+2]+=N*Z,x(v,2*b+2*E+2)}for(S=0;S<w;S++)v[S]=v[2*S+1]<<16|v[2*S];for(S=w;S<2*w;S++)v[S]=0;return new o(v,0)};function x(S,w){for(;(S[w]&65535)!=S[w];)S[w+1]+=S[w]>>>16,S[w]&=65535,w++}function g(S,w){this.g=S,this.h=w}function C(S,w){if(I(w))throw Error("division by zero");if(I(S))return new g(f,f);if(k(S))return w=C(P(S),w),new g(P(w.g),P(w.h));if(k(w))return w=C(S,P(w)),new g(P(w.g),w.h);if(S.g.length>30){if(k(S)||k(w))throw Error("slowDivide_ only works with positive integers.");for(var v=m,b=w;b.l(S)<=0;)v=R(v),b=R(b);var E=D(v,1),N=D(b,1);for(b=D(b,2),v=D(v,2);!I(b);){var A=N.add(b);A.l(S)<=0&&(E=E.add(v),N=A),b=D(b,1),v=D(v,1)}return w=T(S,E.j(w)),new g(E,w)}for(E=f;S.l(w)>=0;){for(v=Math.max(1,Math.floor(S.m()/w.m())),b=Math.ceil(Math.log(v)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),N=d(v),A=N.j(w);k(A)||A.l(S)>0;)v-=b,N=d(v),A=N.j(w);I(N)&&(N=m),E=E.add(N),S=T(S,A)}return new g(E,S)}t.B=function(S){return C(this,S).h},t.and=function(S){const w=Math.max(this.g.length,S.g.length),v=[];for(let b=0;b<w;b++)v[b]=this.i(b)&S.i(b);return new o(v,this.h&S.h)},t.or=function(S){const w=Math.max(this.g.length,S.g.length),v=[];for(let b=0;b<w;b++)v[b]=this.i(b)|S.i(b);return new o(v,this.h|S.h)},t.xor=function(S){const w=Math.max(this.g.length,S.g.length),v=[];for(let b=0;b<w;b++)v[b]=this.i(b)^S.i(b);return new o(v,this.h^S.h)};function R(S){const w=S.g.length+1,v=[];for(let b=0;b<w;b++)v[b]=S.i(b)<<1|S.i(b-1)>>>31;return new o(v,S.h)}function D(S,w){const v=w>>5;w%=32;const b=S.g.length-v,E=[];for(let N=0;N<b;N++)E[N]=w>0?S.i(N+v)>>>w|S.i(N+v+1)<<32-w:S.i(N+v);return new o(E,S.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,jA=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,vi=o}).apply(typeof N1<"u"?N1:typeof self<"u"?self:typeof window<"u"?window:{});var zd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var NA,wc,DA,Ch,zy,$A,MA,VA;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof zd=="object"&&zd];for(var p=0;p<u.length;++p){var y=u[p];if(y&&y.Math==Math)return y}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var y=r;u=u.split(".");for(var j=0;j<u.length-1;j++){var L=u[j];if(!(L in y))break e;y=y[L]}u=u[u.length-1],j=y[u],p=p(j),p!=j&&p!=null&&e(y,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var y=[],j;for(j in p)Object.prototype.hasOwnProperty.call(p,j)&&y.push([j,p[j]]);return y}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function c(u,p,y){return u.call.apply(u.bind,arguments)}function d(u,p,y){return d=c,d.apply(null,arguments)}function h(u,p){var y=Array.prototype.slice.call(arguments,1);return function(){var j=y.slice();return j.push.apply(j,arguments),u.apply(this,j)}}function f(u,p){function y(){}y.prototype=p.prototype,u.Z=p.prototype,u.prototype=new y,u.prototype.constructor=u,u.Ob=function(j,L,F){for(var X=Array(arguments.length-2),Te=2;Te<arguments.length;Te++)X[Te-2]=arguments[Te];return p.prototype[L].apply(j,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function _(u){const p=u.length;if(p>0){const y=Array(p);for(let j=0;j<p;j++)y[j]=u[j];return y}return[]}function I(u,p){for(let j=1;j<arguments.length;j++){const L=arguments[j];var y=typeof L;if(y=y!="object"?y:L?Array.isArray(L)?"array":y:"null",y=="array"||y=="object"&&typeof L.length=="number"){y=u.length||0;const F=L.length||0;u.length=y+F;for(let X=0;X<F;X++)u[y+X]=L[X]}else u.push(L)}}class k{constructor(p,y){this.i=p,this.j=y,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function P(u){o.setTimeout(()=>{throw u},0)}function T(){var u=S;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class x{constructor(){this.h=this.g=null}add(p,y){const j=g.get();j.set(p,y),this.h?this.h.next=j:this.g=j,this.h=j}}var g=new k(()=>new C,u=>u.reset());class C{constructor(){this.next=this.g=this.h=null}set(p,y){this.h=p,this.g=y,this.next=null}reset(){this.next=this.g=this.h=null}}let R,D=!1,S=new x,w=()=>{const u=Promise.resolve(void 0);R=()=>{u.then(v)}};function v(){for(var u;u=T();){try{u.h.call(u.g)}catch(y){P(y)}var p=g;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}D=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function E(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}E.prototype.h=function(){this.defaultPrevented=!0};var N=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const y=()=>{};o.addEventListener("test",y,p),o.removeEventListener("test",y,p)}catch{}return u}();function A(u){return/^[\s\xa0]*$/.test(u)}function Z(u,p){E.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(Z,E),Z.prototype.init=function(u,p){const y=this.type=u.type,j=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(y=="mouseover"?p=u.fromElement:y=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,j?(this.clientX=j.clientX!==void 0?j.clientX:j.pageX,this.clientY=j.clientY!==void 0?j.clientY:j.pageY,this.screenX=j.screenX||0,this.screenY=j.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&Z.Z.h.call(this)},Z.prototype.h=function(){Z.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var fe="closure_listenable_"+(Math.random()*1e6|0),ue=0;function De(u,p,y,j,L){this.listener=u,this.proxy=null,this.src=p,this.type=y,this.capture=!!j,this.ha=L,this.key=++ue,this.da=this.fa=!1}function V(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function W(u,p,y){for(const j in u)p.call(y,u[j],j,u)}function q(u,p){for(const y in u)p.call(void 0,u[y],y,u)}function te(u){const p={};for(const y in u)p[y]=u[y];return p}const ce="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function be(u,p){let y,j;for(let L=1;L<arguments.length;L++){j=arguments[L];for(y in j)u[y]=j[y];for(let F=0;F<ce.length;F++)y=ce[F],Object.prototype.hasOwnProperty.call(j,y)&&(u[y]=j[y])}}function $e(u){this.src=u,this.g={},this.h=0}$e.prototype.add=function(u,p,y,j,L){const F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);const X=z(u,p,j,L);return X>-1?(p=u[X],y||(p.fa=!1)):(p=new De(p,this.src,F,!!j,L),p.fa=y,u.push(p)),p};function Q(u,p){const y=p.type;if(y in u.g){var j=u.g[y],L=Array.prototype.indexOf.call(j,p,void 0),F;(F=L>=0)&&Array.prototype.splice.call(j,L,1),F&&(V(p),u.g[y].length==0&&(delete u.g[y],u.h--))}}function z(u,p,y,j){for(let L=0;L<u.length;++L){const F=u[L];if(!F.da&&F.listener==p&&F.capture==!!y&&F.ha==j)return L}return-1}var pe="closure_lm_"+(Math.random()*1e6|0),Me={};function Je(u,p,y,j,L){if(Array.isArray(p)){for(let F=0;F<p.length;F++)Je(u,p[F],y,j,L);return null}return y=Ze(y),u&&u[fe]?u.J(p,y,a(j)?!!j.capture:!1,L):Y(u,p,y,!1,j,L)}function Y(u,p,y,j,L,F){if(!p)throw Error("Invalid event type");const X=a(L)?!!L.capture:!!L;let Te=Ge(u);if(Te||(u[pe]=Te=new $e(u)),y=Te.add(p,y,j,X,F),y.proxy)return y;if(j=ye(),y.proxy=j,j.src=u,j.listener=y,u.addEventListener)N||(L=X),L===void 0&&(L=!1),u.addEventListener(p.toString(),j,L);else if(u.attachEvent)u.attachEvent(H(p.toString()),j);else if(u.addListener&&u.removeListener)u.addListener(j);else throw Error("addEventListener and attachEvent are unavailable.");return y}function ye(){function u(y){return p.call(u.src,u.listener,y)}const p=me;return u}function de(u,p,y,j,L){if(Array.isArray(p))for(var F=0;F<p.length;F++)de(u,p[F],y,j,L);else j=a(j)?!!j.capture:!!j,y=Ze(y),u&&u[fe]?(u=u.i,F=String(p).toString(),F in u.g&&(p=u.g[F],y=z(p,y,j,L),y>-1&&(V(p[y]),Array.prototype.splice.call(p,y,1),p.length==0&&(delete u.g[F],u.h--)))):u&&(u=Ge(u))&&(p=u.g[p.toString()],u=-1,p&&(u=z(p,y,j,L)),(y=u>-1?p[u]:null)&&Oe(y))}function Oe(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[fe])Q(p.i,u);else{var y=u.type,j=u.proxy;p.removeEventListener?p.removeEventListener(y,j,u.capture):p.detachEvent?p.detachEvent(H(y),j):p.addListener&&p.removeListener&&p.removeListener(j),(y=Ge(p))?(Q(y,u),y.h==0&&(y.src=null,p[pe]=null)):V(u)}}}function H(u){return u in Me?Me[u]:Me[u]="on"+u}function me(u,p){if(u.da)u=!0;else{p=new Z(p,this);const y=u.listener,j=u.ha||u.src;u.fa&&Oe(u),u=y.call(j,p)}return u}function Ge(u){return u=u[pe],u instanceof $e?u:null}var Qe="__closure_events_fn_"+(Math.random()*1e9>>>0);function Ze(u){return typeof u=="function"?u:(u[Qe]||(u[Qe]=function(p){return u.handleEvent(p)}),u[Qe])}function Le(){b.call(this),this.i=new $e(this),this.M=this,this.G=null}f(Le,b),Le.prototype[fe]=!0,Le.prototype.removeEventListener=function(u,p,y,j){de(this,u,p,y,j)};function Ie(u,p){var y,j=u.G;if(j)for(y=[];j;j=j.G)y.push(j);if(u=u.M,j=p.type||p,typeof p=="string")p=new E(p,u);else if(p instanceof E)p.target=p.target||u;else{var L=p;p=new E(j,u),be(p,L)}L=!0;let F,X;if(y)for(X=y.length-1;X>=0;X--)F=p.g=y[X],L=je(F,j,!0,p)&&L;if(F=p.g=u,L=je(F,j,!0,p)&&L,L=je(F,j,!1,p)&&L,y)for(X=0;X<y.length;X++)F=p.g=y[X],L=je(F,j,!1,p)&&L}Le.prototype.N=function(){if(Le.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const y=u.g[p];for(let j=0;j<y.length;j++)V(y[j]);delete u.g[p],u.h--}}this.G=null},Le.prototype.J=function(u,p,y,j){return this.i.add(String(u),p,!1,y,j)},Le.prototype.K=function(u,p,y,j){return this.i.add(String(u),p,!0,y,j)};function je(u,p,y,j){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let L=!0;for(let F=0;F<p.length;++F){const X=p[F];if(X&&!X.da&&X.capture==y){const Te=X.listener,Rt=X.ha||X.src;X.fa&&Q(u.i,X),L=Te.call(Rt,j)!==!1&&L}}return L&&!j.defaultPrevented}function Ht(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function Ho(u){u.g=Ht(()=>{u.g=null,u.i&&(u.i=!1,Ho(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class od extends b{constructor(p,y){super(),this.m=p,this.l=y,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:Ho(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ks(u){b.call(this),this.h=u,this.g={}}f(ks,b);var ad=[];function ld(u){W(u.g,function(p,y){this.g.hasOwnProperty(y)&&Oe(p)},u),u.g={}}ks.prototype.N=function(){ks.Z.N.call(this),ld(this)},ks.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var zl=o.JSON.stringify,nm=o.JSON.parse,rm=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function qo(){}function cd(){}var br={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Ar(){E.call(this,"d")}f(Ar,E);function Ko(){E.call(this,"c")}f(Ko,E);var tn={},Qo=null;function Fi(){return Qo=Qo||new Le}tn.Ia="serverreachability";function ud(u){E.call(this,tn.Ia,u)}f(ud,E);function U(u){const p=Fi();Ie(p,new ud(p))}tn.STAT_EVENT="statevent";function re(u,p){E.call(this,tn.STAT_EVENT,u),this.stat=p}f(re,E);function ie(u){const p=Fi();Ie(p,new re(p,u))}tn.Ja="timingevent";function Ue(u,p){E.call(this,tn.Ja,u),this.size=p}f(Ue,E);function jn(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Nn(){this.g=!0}Nn.prototype.ua=function(){this.g=!1};function dd(u,p,y,j,L,F){u.info(function(){if(u.g)if(F){var X="",Te=F.split("&");for(let Xe=0;Xe<Te.length;Xe++){var Rt=Te[Xe].split("=");if(Rt.length>1){const Vt=Rt[0];Rt=Rt[1];const kr=Vt.split("_");X=kr.length>=2&&kr[1]=="type"?X+(Vt+"="+Rt+"&"):X+(Vt+"=redacted&")}}}else X=null;else X=F;return"XMLHTTP REQ ("+j+") [attempt "+L+"]: "+p+`
`+y+`
`+X})}function zi(u,p,y,j,L,F,X){u.info(function(){return"XMLHTTP RESP ("+j+") [ attempt "+L+"]: "+p+`
`+y+`
`+F+" "+X})}function Yo(u,p,y,j){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+fR(u,y)+(j?" "+j:"")})}function hR(u,p){u.info(function(){return"TIMEOUT: "+p})}Nn.prototype.info=function(){};function fR(u,p){if(!u.g)return p;if(!p)return null;try{const F=JSON.parse(p);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var y=F[u];if(!(y.length<2)){var j=y[1];if(Array.isArray(j)&&!(j.length<1)){var L=j[0];if(L!="noop"&&L!="stop"&&L!="close")for(let X=1;X<j.length;X++)j[X]=""}}}}return zl(F)}catch{return p}}var hd={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},o_={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},a_;function sm(){}f(sm,qo),sm.prototype.g=function(){return new XMLHttpRequest},a_=new sm;function Ul(u){return encodeURIComponent(String(u))}function pR(u){var p=1;u=u.split(":");const y=[];for(;p>0&&u.length;)y.push(u.shift()),p--;return u.length&&y.push(u.join(":")),y}function Cs(u,p,y,j){this.j=u,this.i=p,this.l=y,this.S=j||1,this.V=new ks(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new l_}function l_(){this.i=null,this.g="",this.h=!1}var c_={},im={};function om(u,p,y){u.M=1,u.A=pd(Pr(p)),u.u=y,u.R=!0,u_(u,null)}function u_(u,p){u.F=Date.now(),fd(u),u.B=Pr(u.A);var y=u.B,j=u.S;Array.isArray(j)||(j=[String(j)]),E_(y.i,"t",j),u.C=0,y=u.j.L,u.h=new l_,u.g=z_(u.j,y?p:null,!u.u),u.P>0&&(u.O=new od(d(u.Y,u,u.g),u.P)),p=u.V,y=u.g,j=u.ba;var L="readystatechange";Array.isArray(L)||(L&&(ad[0]=L.toString()),L=ad);for(let F=0;F<L.length;F++){const X=Je(y,L[F],j||p.handleEvent,!1,p.h||p);if(!X)break;p.g[X.key]=X}p=u.J?te(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),U(),dd(u.i,u.v,u.B,u.l,u.S,u.u)}Cs.prototype.ba=function(u){u=u.target;const p=this.O;p&&Ns(u)==3?p.j():this.Y(u)},Cs.prototype.Y=function(u){try{if(u==this.g)e:{const Te=Ns(this.g),Rt=this.g.ya(),Xe=this.g.ca();if(!(Te<3)&&(Te!=3||this.g&&(this.h.h||this.g.la()||C_(this.g)))){this.K||Te!=4||Rt==7||(Rt==8||Xe<=0?U(3):U(2)),am(this);var p=this.g.ca();this.X=p;var y=mR(this);if(this.o=p==200,zi(this.i,this.v,this.B,this.l,this.S,Te,p),this.o){if(this.U&&!this.L){t:{if(this.g){var j,L=this.g;if((j=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!A(j)){var F=j;break t}}F=null}if(u=F)Yo(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,lm(this,u);else{this.o=!1,this.m=3,ie(12),Ui(this),Bl(this);break e}}if(this.R){u=!0;let Vt;for(;!this.K&&this.C<y.length;)if(Vt=gR(this,y),Vt==im){Te==4&&(this.m=4,ie(14),u=!1),Yo(this.i,this.l,null,"[Incomplete Response]");break}else if(Vt==c_){this.m=4,ie(15),Yo(this.i,this.l,y,"[Invalid Chunk]"),u=!1;break}else Yo(this.i,this.l,Vt,null),lm(this,Vt);if(d_(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Te!=4||y.length!=0||this.h.h||(this.m=1,ie(16),u=!1),this.o=this.o&&u,!u)Yo(this.i,this.l,y,"[Invalid Chunked Response]"),Ui(this),Bl(this);else if(y.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+y.length),gm(X),X.P=!0,ie(11))}}else Yo(this.i,this.l,y,null),lm(this,y);Te==4&&Ui(this),this.o&&!this.K&&(Te==4?V_(this.j,this):(this.o=!1,fd(this)))}else CR(this.g),p==400&&y.indexOf("Unknown SID")>0?(this.m=3,ie(12)):(this.m=0,ie(13)),Ui(this),Bl(this)}}}catch{}finally{}};function mR(u){if(!d_(u))return u.g.la();const p=C_(u.g);if(p==="")return"";let y="";const j=p.length,L=Ns(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Ui(u),Bl(u),"";u.h.i=new o.TextDecoder}for(let F=0;F<j;F++)u.h.h=!0,y+=u.h.i.decode(p[F],{stream:!(L&&F==j-1)});return p.length=0,u.h.g+=y,u.C=0,u.h.g}function d_(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function gR(u,p){var y=u.C,j=p.indexOf(`
`,y);return j==-1?im:(y=Number(p.substring(y,j)),isNaN(y)?c_:(j+=1,j+y>p.length?im:(p=p.slice(j,j+y),u.C=j+y,p)))}Cs.prototype.cancel=function(){this.K=!0,Ui(this)};function fd(u){u.T=Date.now()+u.H,h_(u,u.H)}function h_(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=jn(d(u.aa,u),p)}function am(u){u.D&&(o.clearTimeout(u.D),u.D=null)}Cs.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(hR(this.i,this.B),this.M!=2&&(U(),ie(17)),Ui(this),this.m=2,Bl(this)):h_(this,this.T-u)};function Bl(u){u.j.I==0||u.K||V_(u.j,u)}function Ui(u){am(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,ld(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function lm(u,p){try{var y=u.j;if(y.I!=0&&(y.g==u||cm(y.h,u))){if(!u.L&&cm(y.h,u)&&y.I==3){try{var j=y.Ba.g.parse(p)}catch{j=null}if(Array.isArray(j)&&j.length==3){var L=j;if(L[0]==0){e:if(!y.v){if(y.g)if(y.g.F+3e3<u.F)vd(y),yd(y);else break e;mm(y),ie(18)}}else y.xa=L[1],0<y.xa-y.K&&L[2]<37500&&y.F&&y.A==0&&!y.C&&(y.C=jn(d(y.Va,y),6e3));m_(y.h)<=1&&y.ta&&(y.ta=void 0)}else Wi(y,11)}else if((u.L||y.g==u)&&vd(y),!A(p))for(L=y.Ba.g.parse(p),p=0;p<L.length;p++){let Xe=L[p];const Vt=Xe[0];if(!(Vt<=y.K))if(y.K=Vt,Xe=Xe[1],y.I==2)if(Xe[0]=="c"){y.M=Xe[1],y.ba=Xe[2];const kr=Xe[3];kr!=null&&(y.ka=kr,y.j.info("VER="+y.ka));const Gi=Xe[4];Gi!=null&&(y.za=Gi,y.j.info("SVER="+y.za));const Ds=Xe[5];Ds!=null&&typeof Ds=="number"&&Ds>0&&(j=1.5*Ds,y.O=j,y.j.info("backChannelRequestTimeoutMs_="+j)),j=y;const $s=u.g;if($s){const wd=$s.g?$s.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(wd){var F=j.h;F.g||wd.indexOf("spdy")==-1&&wd.indexOf("quic")==-1&&wd.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(um(F,F.h),F.h=null))}if(j.G){const ym=$s.g?$s.g.getResponseHeader("X-HTTP-Session-Id"):null;ym&&(j.wa=ym,nt(j.J,j.G,ym))}}y.I=3,y.l&&y.l.ra(),y.aa&&(y.T=Date.now()-u.F,y.j.info("Handshake RTT: "+y.T+"ms")),j=y;var X=u;if(j.na=F_(j,j.L?j.ba:null,j.W),X.L){g_(j.h,X);var Te=X,Rt=j.O;Rt&&(Te.H=Rt),Te.D&&(am(Te),fd(Te)),j.g=X}else $_(j);y.i.length>0&&xd(y)}else Xe[0]!="stop"&&Xe[0]!="close"||Wi(y,7);else y.I==3&&(Xe[0]=="stop"||Xe[0]=="close"?Xe[0]=="stop"?Wi(y,7):pm(y):Xe[0]!="noop"&&y.l&&y.l.qa(Xe),y.A=0)}}U(4)}catch{}}var yR=class{constructor(u,p){this.g=u,this.map=p}};function f_(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function p_(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function m_(u){return u.h?1:u.g?u.g.size:0}function cm(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function um(u,p){u.g?u.g.add(p):u.h=p}function g_(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}f_.prototype.cancel=function(){if(this.i=y_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function y_(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const y of u.g.values())p=p.concat(y.G);return p}return _(u.i)}var x_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function xR(u,p){if(u){u=u.split("&");for(let y=0;y<u.length;y++){const j=u[y].indexOf("=");let L,F=null;j>=0?(L=u[y].substring(0,j),F=u[y].substring(j+1)):L=u[y],p(L,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function Rs(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof Rs?(this.l=u.l,Wl(this,u.j),this.o=u.o,this.g=u.g,Gl(this,u.u),this.h=u.h,dm(this,T_(u.i)),this.m=u.m):u&&(p=String(u).match(x_))?(this.l=!1,Wl(this,p[1]||"",!0),this.o=Hl(p[2]||""),this.g=Hl(p[3]||"",!0),Gl(this,p[4]),this.h=Hl(p[5]||"",!0),dm(this,p[6]||"",!0),this.m=Hl(p[7]||"")):(this.l=!1,this.i=new Kl(null,this.l))}Rs.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(ql(p,v_,!0),":");var y=this.g;return(y||p=="file")&&(u.push("//"),(p=this.o)&&u.push(ql(p,v_,!0),"@"),u.push(Ul(y).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),y=this.u,y!=null&&u.push(":",String(y))),(y=this.h)&&(this.g&&y.charAt(0)!="/"&&u.push("/"),u.push(ql(y,y.charAt(0)=="/"?wR:_R,!0))),(y=this.i.toString())&&u.push("?",y),(y=this.m)&&u.push("#",ql(y,ER)),u.join("")},Rs.prototype.resolve=function(u){const p=Pr(this);let y=!!u.j;y?Wl(p,u.j):y=!!u.o,y?p.o=u.o:y=!!u.g,y?p.g=u.g:y=u.u!=null;var j=u.h;if(y)Gl(p,u.u);else if(y=!!u.h){if(j.charAt(0)!="/")if(this.g&&!this.h)j="/"+j;else{var L=p.h.lastIndexOf("/");L!=-1&&(j=p.h.slice(0,L+1)+j)}if(L=j,L==".."||L==".")j="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){j=L.lastIndexOf("/",0)==0,L=L.split("/");const F=[];for(let X=0;X<L.length;){const Te=L[X++];Te=="."?j&&X==L.length&&F.push(""):Te==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),j&&X==L.length&&F.push("")):(F.push(Te),j=!0)}j=F.join("/")}else j=L}return y?p.h=j:y=u.i.toString()!=="",y?dm(p,T_(u.i)):y=!!u.m,y&&(p.m=u.m),p};function Pr(u){return new Rs(u)}function Wl(u,p,y){u.j=y?Hl(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Gl(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function dm(u,p,y){p instanceof Kl?(u.i=p,TR(u.i,u.l)):(y||(p=ql(p,IR)),u.i=new Kl(p,u.l))}function nt(u,p,y){u.i.set(p,y)}function pd(u){return nt(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function Hl(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function ql(u,p,y){return typeof u=="string"?(u=encodeURI(u).replace(p,vR),y&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function vR(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var v_=/[#\/\?@]/g,_R=/[#\?:]/g,wR=/[#\?]/g,IR=/[#\?@]/g,ER=/#/g;function Kl(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Bi(u){u.g||(u.g=new Map,u.h=0,u.i&&xR(u.i,function(p,y){u.add(decodeURIComponent(p.replace(/\+/g," ")),y)}))}t=Kl.prototype,t.add=function(u,p){Bi(this),this.i=null,u=Jo(this,u);let y=this.g.get(u);return y||this.g.set(u,y=[]),y.push(p),this.h+=1,this};function __(u,p){Bi(u),p=Jo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function w_(u,p){return Bi(u),p=Jo(u,p),u.g.has(p)}t.forEach=function(u,p){Bi(this),this.g.forEach(function(y,j){y.forEach(function(L){u.call(p,L,j,this)},this)},this)};function I_(u,p){Bi(u);let y=[];if(typeof p=="string")w_(u,p)&&(y=y.concat(u.g.get(Jo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)y=y.concat(u[p]);return y}t.set=function(u,p){return Bi(this),this.i=null,u=Jo(this,u),w_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=I_(this,u),u.length>0?String(u[0]):p):p};function E_(u,p,y){__(u,p),y.length>0&&(u.i=null,u.g.set(Jo(u,p),_(y)),u.h+=y.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let j=0;j<p.length;j++){var y=p[j];const L=Ul(y);y=I_(this,y);for(let F=0;F<y.length;F++){let X=L;y[F]!==""&&(X+="="+Ul(y[F])),u.push(X)}}return this.i=u.join("&")};function T_(u){const p=new Kl;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Jo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function TR(u,p){p&&!u.j&&(Bi(u),u.i=null,u.g.forEach(function(y,j){const L=j.toLowerCase();j!=L&&(__(this,j),E_(this,L,y))},u)),u.j=p}function SR(u,p){const y=new Nn;if(o.Image){const j=new Image;j.onload=h(js,y,"TestLoadImage: loaded",!0,p,j),j.onerror=h(js,y,"TestLoadImage: error",!1,p,j),j.onabort=h(js,y,"TestLoadImage: abort",!1,p,j),j.ontimeout=h(js,y,"TestLoadImage: timeout",!1,p,j),o.setTimeout(function(){j.ontimeout&&j.ontimeout()},1e4),j.src=u}else p(!1)}function bR(u,p){const y=new Nn,j=new AbortController,L=setTimeout(()=>{j.abort(),js(y,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:j.signal}).then(F=>{clearTimeout(L),F.ok?js(y,"TestPingServer: ok",!0,p):js(y,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(L),js(y,"TestPingServer: error",!1,p)})}function js(u,p,y,j,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),j(y)}catch{}}function AR(){this.g=new rm}function hm(u){this.i=u.Sb||null,this.h=u.ab||!1}f(hm,qo),hm.prototype.g=function(){return new md(this.i,this.h)};function md(u,p){Le.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(md,Le),t=md.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,Yl(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ql(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Yl(this)),this.g&&(this.readyState=3,Yl(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;S_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function S_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Ql(this):Yl(this),this.readyState==3&&S_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Ql(this))},t.Na=function(u){this.g&&(this.response=u,Ql(this))},t.ga=function(){this.g&&Ql(this)};function Ql(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Yl(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var y=p.next();!y.done;)y=y.value,u.push(y[0]+": "+y[1]),y=p.next();return u.join(`\r
`)};function Yl(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(md.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function b_(u){let p="";return W(u,function(y,j){p+=j,p+=":",p+=y,p+=`\r
`}),p}function fm(u,p,y){e:{for(j in y){var j=!1;break e}j=!0}j||(y=b_(y),typeof u=="string"?y!=null&&Ul(y):nt(u,p,y))}function xt(u){Le.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(xt,Le);var PR=/^https?$/i,kR=["POST","PUT"];t=xt.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,y,j){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():a_.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(F){A_(this,F);return}if(u=y||"",y=new Map(this.headers),j)if(Object.getPrototypeOf(j)===Object.prototype)for(var L in j)y.set(L,j[L]);else if(typeof j.keys=="function"&&typeof j.get=="function")for(const F of j.keys())y.set(F,j.get(F));else throw Error("Unknown input type for opt_headers: "+String(j));j=Array.from(y.keys()).find(F=>F.toLowerCase()=="content-type"),L=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(kR,p,void 0)>=0)||j||L||y.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[F,X]of y)this.g.setRequestHeader(F,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){A_(this,F)}};function A_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,P_(u),gd(u)}function P_(u){u.A||(u.A=!0,Ie(u,"complete"),Ie(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,Ie(this,"complete"),Ie(this,"abort"),gd(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),gd(this,!0)),xt.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?k_(this):this.Xa())},t.Xa=function(){k_(this)};function k_(u){if(u.h&&typeof i<"u"){if(u.v&&Ns(u)==4)setTimeout(u.Ca.bind(u),0);else if(Ie(u,"readystatechange"),Ns(u)==4){u.h=!1;try{const F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var y;if(!(y=p)){var j;if(j=F===0){let X=String(u.D).match(x_)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),j=!PR.test(X?X.toLowerCase():"")}y=j}if(y)Ie(u,"complete"),Ie(u,"success");else{u.o=6;try{var L=Ns(u)>2?u.g.statusText:""}catch{L=""}u.l=L+" ["+u.ca()+"]",P_(u)}}finally{gd(u)}}}}function gd(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const y=u.g;u.g=null,p||Ie(u,"ready");try{y.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Ns(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Ns(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),nm(p)}};function C_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function CR(u){const p={};u=(u.g&&Ns(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let j=0;j<u.length;j++){if(A(u[j]))continue;var y=pR(u[j]);const L=y[0];if(y=y[1],typeof y!="string")continue;y=y.trim();const F=p[L]||[];p[L]=F,F.push(y)}q(p,function(j){return j.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Jl(u,p,y){return y&&y.internalChannelParams&&y.internalChannelParams[u]||p}function R_(u){this.za=0,this.i=[],this.j=new Nn,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Jl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Jl("baseRetryDelayMs",5e3,u),this.Za=Jl("retryDelaySeedMs",1e4,u),this.Ta=Jl("forwardChannelMaxRetries",2,u),this.va=Jl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new f_(u&&u.concurrentRequestLimit),this.Ba=new AR,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=R_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,y,j){ie(0),this.W=u,this.H=p||{},y&&j!==void 0&&(this.H.OSID=y,this.H.OAID=j),this.F=this.X,this.J=F_(this,null,this.W),xd(this)};function pm(u){if(j_(u),u.I==3){var p=u.V++,y=Pr(u.J);if(nt(y,"SID",u.M),nt(y,"RID",p),nt(y,"TYPE","terminate"),Xl(u,y),p=new Cs(u,u.j,p),p.M=2,p.A=pd(Pr(y)),y=!1,o.navigator&&o.navigator.sendBeacon)try{y=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!y&&o.Image&&(new Image().src=p.A,y=!0),y||(p.g=z_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),fd(p)}L_(u)}function yd(u){u.g&&(gm(u),u.g.cancel(),u.g=null)}function j_(u){yd(u),u.v&&(o.clearTimeout(u.v),u.v=null),vd(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function xd(u){if(!p_(u.h)&&!u.m){u.m=!0;var p=u.Ea;R||w(),D||(R(),D=!0),S.add(p,u),u.D=0}}function RR(u,p){return m_(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=jn(d(u.Ea,u,p),O_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const L=new Cs(this,this.j,u);let F=this.o;if(this.U&&(F?(F=te(F),be(F,this.U)):F=this.U),this.u!==null||this.R||(L.J=F,F=null),this.S)e:{for(var p=0,y=0;y<this.i.length;y++){t:{var j=this.i[y];if("__data__"in j.map&&(j=j.map.__data__,typeof j=="string")){j=j.length;break t}j=void 0}if(j===void 0)break;if(p+=j,p>4096){p=y;break e}if(p===4096||y===this.i.length-1){p=y+1;break e}}p=1e3}else p=1e3;p=D_(this,L,p),y=Pr(this.J),nt(y,"RID",u),nt(y,"CVER",22),this.G&&nt(y,"X-HTTP-Session-Id",this.G),Xl(this,y),F&&(this.R?p="headers="+Ul(b_(F))+"&"+p:this.u&&fm(y,this.u,F)),um(this.h,L),this.Ra&&nt(y,"TYPE","init"),this.S?(nt(y,"$req",p),nt(y,"SID","null"),L.U=!0,om(L,y,null)):om(L,y,p),this.I=2}}else this.I==3&&(u?N_(this,u):this.i.length==0||p_(this.h)||N_(this))};function N_(u,p){var y;p?y=p.l:y=u.V++;const j=Pr(u.J);nt(j,"SID",u.M),nt(j,"RID",y),nt(j,"AID",u.K),Xl(u,j),u.u&&u.o&&fm(j,u.u,u.o),y=new Cs(u,u.j,y,u.D+1),u.u===null&&(y.J=u.o),p&&(u.i=p.G.concat(u.i)),p=D_(u,y,1e3),y.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),um(u.h,y),om(y,j,p)}function Xl(u,p){u.H&&W(u.H,function(y,j){nt(p,j,y)}),u.l&&W({},function(y,j){nt(p,j,y)})}function D_(u,p,y){y=Math.min(u.i.length,y);const j=u.l?d(u.l.Ka,u.l,u):null;e:{var L=u.i;let Te=-1;for(;;){const Rt=["count="+y];Te==-1?y>0?(Te=L[0].g,Rt.push("ofs="+Te)):Te=0:Rt.push("ofs="+Te);let Xe=!0;for(let Vt=0;Vt<y;Vt++){var F=L[Vt].g;const kr=L[Vt].map;if(F-=Te,F<0)Te=Math.max(0,L[Vt].g-100),Xe=!1;else try{F="req"+F+"_"||"";try{var X=kr instanceof Map?kr:Object.entries(kr);for(const[Gi,Ds]of X){let $s=Ds;a(Ds)&&($s=zl(Ds)),Rt.push(F+Gi+"="+encodeURIComponent($s))}}catch(Gi){throw Rt.push(F+"type="+encodeURIComponent("_badmap")),Gi}}catch{j&&j(kr)}}if(Xe){X=Rt.join("&");break e}}X=void 0}return u=u.i.splice(0,y),p.G=u,X}function $_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;R||w(),D||(R(),D=!0),S.add(p,u),u.A=0}}function mm(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=jn(d(u.Da,u),O_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,M_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=jn(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,ie(10),yd(this),M_(this))};function gm(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function M_(u){u.g=new Cs(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=Pr(u.na);nt(p,"RID","rpc"),nt(p,"SID",u.M),nt(p,"AID",u.K),nt(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&nt(p,"TO",u.ia),nt(p,"TYPE","xmlhttp"),Xl(u,p),u.u&&u.o&&fm(p,u.u,u.o),u.O&&(u.g.H=u.O);var y=u.g;u=u.ba,y.M=1,y.A=pd(Pr(p)),y.u=null,y.R=!0,u_(y,u)}t.Va=function(){this.C!=null&&(this.C=null,yd(this),mm(this),ie(19))};function vd(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function V_(u,p){var y=null;if(u.g==p){vd(u),gm(u),u.g=null;var j=2}else if(cm(u.h,p))y=p.G,g_(u.h,p),j=1;else return;if(u.I!=0){if(p.o)if(j==1){y=p.u?p.u.length:0,p=Date.now()-p.F;var L=u.D;j=Fi(),Ie(j,new Ue(j,y)),xd(u)}else $_(u);else if(L=p.m,L==3||L==0&&p.X>0||!(j==1&&RR(u,p)||j==2&&mm(u)))switch(y&&y.length>0&&(p=u.h,p.i=p.i.concat(y)),L){case 1:Wi(u,5);break;case 4:Wi(u,10);break;case 3:Wi(u,6);break;default:Wi(u,2)}}}function O_(u,p){let y=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(y*=2),y*p}function Wi(u,p){if(u.j.info("Error code "+p),p==2){var y=d(u.bb,u),j=u.Ua;const L=!j;j=new Rs(j||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Wl(j,"https"),pd(j),L?SR(j.toString(),y):bR(j.toString(),y)}else ie(2);u.I=0,u.l&&u.l.pa(p),L_(u),j_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),ie(2)):(this.j.info("Failed to ping google.com"),ie(1))};function L_(u){if(u.I=0,u.ja=[],u.l){const p=y_(u.h);(p.length!=0||u.i.length!=0)&&(I(u.ja,p),I(u.ja,u.i),u.h.i.length=0,_(u.i),u.i.length=0),u.l.oa()}}function F_(u,p,y){var j=y instanceof Rs?Pr(y):new Rs(y);if(j.g!="")p&&(j.g=p+"."+j.g),Gl(j,j.u);else{var L=o.location;j=L.protocol,p=p?p+"."+L.hostname:L.hostname,L=+L.port;const F=new Rs(null);j&&Wl(F,j),p&&(F.g=p),L&&Gl(F,L),y&&(F.h=y),j=F}return y=u.G,p=u.wa,y&&p&&nt(j,y,p),nt(j,"VER",u.ka),Xl(u,j),j}function z_(u,p,y){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new xt(new hm({ab:y})):new xt(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function U_(){}t=U_.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function _d(){}_d.prototype.g=function(u,p){return new Dn(u,p)};function Dn(u,p){Le.call(this),this.g=new R_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!A(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!A(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Xo(this)}f(Dn,Le),Dn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Dn.prototype.close=function(){pm(this.g)},Dn.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var y={};y.__data__=u,u=y}else this.v&&(y={},y.__data__=zl(u),u=y);p.i.push(new yR(p.Ya++,u)),p.I==3&&xd(p)},Dn.prototype.N=function(){this.g.l=null,delete this.j,pm(this.g),delete this.g,Dn.Z.N.call(this)};function B_(u){Ar.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const y in p){u=y;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(B_,Ar);function W_(){Ko.call(this),this.status=1}f(W_,Ko);function Xo(u){this.g=u}f(Xo,U_),Xo.prototype.ra=function(){Ie(this.g,"a")},Xo.prototype.qa=function(u){Ie(this.g,new B_(u))},Xo.prototype.pa=function(u){Ie(this.g,new W_)},Xo.prototype.oa=function(){Ie(this.g,"b")},_d.prototype.createWebChannel=_d.prototype.g,Dn.prototype.send=Dn.prototype.o,Dn.prototype.open=Dn.prototype.m,Dn.prototype.close=Dn.prototype.close,VA=function(){return new _d},MA=function(){return Fi()},$A=tn,zy={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},hd.NO_ERROR=0,hd.TIMEOUT=8,hd.HTTP_ERROR=6,Ch=hd,o_.COMPLETE="complete",DA=o_,cd.EventType=br,br.OPEN="a",br.CLOSE="b",br.ERROR="c",br.MESSAGE="d",Le.prototype.listen=Le.prototype.J,wc=cd,xt.prototype.listenOnce=xt.prototype.K,xt.prototype.getLastError=xt.prototype.Ha,xt.prototype.getLastErrorCode=xt.prototype.ya,xt.prototype.getStatus=xt.prototype.ca,xt.prototype.getResponseJson=xt.prototype.La,xt.prototype.getResponseText=xt.prototype.la,xt.prototype.send=xt.prototype.ea,xt.prototype.setWithCredentials=xt.prototype.Fa,NA=xt}).apply(typeof zd<"u"?zd:typeof self<"u"?self:typeof window<"u"?window:{});const D1="@firebase/firestore",$1="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class on{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}on.UNAUTHENTICATED=new on(null),on.GOOGLE_CREDENTIALS=new on("google-credentials-uid"),on.FIRST_PARTY=new on("first-party-uid"),on.MOCK_USER=new on("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let kl="12.3.0";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Po=new Pv("@firebase/firestore");function fa(){return Po.logLevel}function G(t,...e){if(Po.logLevel<=Ce.DEBUG){const n=e.map(Rv);Po.debug(`Firestore (${kl}): ${t}`,...n)}}function It(t,...e){if(Po.logLevel<=Ce.ERROR){const n=e.map(Rv);Po.error(`Firestore (${kl}): ${t}`,...n)}}function gu(t,...e){if(Po.logLevel<=Ce.WARN){const n=e.map(Rv);Po.warn(`Firestore (${kl}): ${t}`,...n)}}function Rv(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function ne(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,OA(t,r,n)}function OA(t,e,n){let r=`FIRESTORE (${kl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw It(r),new Error(r)}function le(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||OA(e,s,r)}function oe(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class J extends ws{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nr{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HM{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class qM{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(on.UNAUTHENTICATED))}shutdown(){}}class KM{constructor(e){this.t=e,this.currentUser=on.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){le(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new nr;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new nr,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},a=c=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new nr)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(le(typeof r.accessToken=="string",31837,{l:r}),new HM(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return le(e===null||typeof e=="string",2055,{h:e}),new on(e)}}class QM{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=on.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class YM{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new QM(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(on.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class M1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class JM{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,Ln(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){le(this.o===void 0,3512);const r=i=>{i.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,G("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new M1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(le(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new M1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function XM(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jv{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=XM(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function we(t,e){return t<e?-1:t>e?1:0}function Uy(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return eg(s)===eg(i)?we(s,i):eg(s)?1:-1}return we(t.length,e.length)}const ZM=55296,e4=57343;function eg(t){const e=t.charCodeAt(0);return e>=ZM&&e<=e4}function tl(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function LA(t){return t+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V1="__name__";class Nr{constructor(e,n,r){n===void 0?n=0:n>e.length&&ne(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&ne(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Nr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Nr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Nr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return we(e.length,n.length)}static compareSegments(e,n){const r=Nr.isNumericId(e),s=Nr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Nr.extractNumericId(e).compare(Nr.extractNumericId(n)):Uy(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return vi.fromString(e.substring(4,e.length-2))}}class ze extends Nr{construct(e,n,r){return new ze(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new J(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new ze(n)}static emptyPath(){return new ze([])}}const t4=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class ft extends Nr{construct(e,n,r){return new ft(e,n,r)}static isValidIdentifier(e){return t4.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),ft.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===V1}static keyField(){return new ft([V1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new J(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new J(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new J(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new J(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new ft(n)}static emptyPath(){return new ft([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ee{constructor(e){this.path=e}static fromPath(e){return new ee(ze.fromString(e))}static fromName(e){return new ee(ze.fromString(e).popFirst(5))}static empty(){return new ee(ze.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&ze.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return ze.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ee(new ze(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function FA(t,e,n){if(!n)throw new J(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function n4(t,e,n,r){if(e===!0&&r===!0)throw new J(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function O1(t){if(!ee.isDocumentKey(t))throw new J(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function L1(t){if(ee.isDocumentKey(t))throw new J(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function zA(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function Nv(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":ne(12329,{type:typeof t})}function cn(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new J(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=Nv(t);throw new J(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function Ct(t,e){const n={typeString:t};return e&&(n.value=e),n}function Lu(t,e){if(!zA(t))throw new J(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new J(B.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F1=-62135596800,z1=1e6;class We{static now(){return We.fromMillis(Date.now())}static fromDate(e){return We.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*z1);return new We(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new J(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new J(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<F1)throw new J(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new J(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/z1}_compareTo(e){return this.seconds===e.seconds?we(this.nanoseconds,e.nanoseconds):we(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:We._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Lu(e,We._jsonSchema))return new We(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-F1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}We._jsonSchemaVersion="firestore/timestamp/1.0",We._jsonSchema={type:Ct("string",We._jsonSchemaVersion),seconds:Ct("number"),nanoseconds:Ct("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class he{static fromTimestamp(e){return new he(e)}static min(){return new he(new We(0,0))}static max(){return new he(new We(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const nl=-1;class bf{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function By(t){return t.fields.find(e=>e.kind===2)}function Ji(t){return t.fields.filter(e=>e.kind!==2)}bf.UNKNOWN_ID=-1;class Rh{constructor(e,n){this.fieldPath=e,this.kind=n}}class yu{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new yu(0,Hn.min())}}function UA(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=he.fromTimestamp(r===1e9?new We(n+1,0):new We(n,r));return new Hn(s,ee.empty(),e)}function BA(t){return new Hn(t.readTime,t.key,nl)}class Hn{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Hn(he.min(),ee.empty(),nl)}static max(){return new Hn(he.max(),ee.empty(),nl)}}function Dv(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=ee.comparator(t.documentKey,e.documentKey),n!==0?n:we(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class GA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ni(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==WA)throw t;G("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class O{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&ne(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new O((r,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(r,s)},this.catchCallback=i=>{this.wrapFailure(n,i).next(r,s)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof O?n:O.resolve(n)}catch(n){return O.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):O.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):O.reject(n)}static resolve(e){return new O((n,r)=>{n(e)})}static reject(e){return new O((n,r)=>{r(e)})}static waitFor(e){return new O((n,r)=>{let s=0,i=0,o=!1;e.forEach(a=>{++s,a.next(()=>{++i,o&&i===s&&n()},c=>r(c))}),o=!0,i===s&&n()})}static or(e){let n=O.resolve(!1);for(const r of e)n=n.next(s=>s?O.resolve(s):r());return n}static forEach(e,n){const r=[];return e.forEach((s,i)=>{r.push(n.call(this,s,i))}),this.waitFor(r)}static mapArray(e,n){return new O((r,s)=>{const i=e.length,o=new Array(i);let a=0;for(let c=0;c<i;c++){const d=c;n(e[d]).next(h=>{o[d]=h,++a,a===i&&r(o)},h=>s(h))}})}static doWhile(e,n){return new O((r,s)=>{const i=()=>{e()===!0?n().next(()=>{i()},s):r()};i()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const On="SimpleDb";class Ap{static open(e,n,r,s){try{return new Ap(n,e.transaction(s,r))}catch(i){throw new Mc(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new nr,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new Mc(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=$v(r.target.error);this.S.reject(new Mc(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(G(On,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new s4(n)}}class _i{static delete(e){return G(On,"Removing database:",e),eo(vA().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!bA())return!1;if(_i.F())return!0;const e=$t(),n=_i.M(e),r=0<n&&n<10,s=HA(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,_i.M($t())===12.2&&It("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(G(On,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new Mc(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new J(B.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new J(B.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Mc(e,o))},s.onupgradeneeded=i=>{G(On,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{G(On,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=Ap.open(this.db,e,i?"readonly":"readwrite",r),c=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),O.reject(d))).toPromise();return c.catch(()=>{}),await a.D,c}catch(a){const c=a,d=c.name!=="FirebaseError"&&o<3;if(G(On,"Transaction failed with error:",c.message,"Retrying:",d),this.close(),!d)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}}function HA(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class r4{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return eo(this.U.delete())}}class Mc extends J{constructor(e,n){super(B.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function Di(t){return t.name==="IndexedDbTransactionError"}class s4{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(G(On,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(G(On,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),eo(r)}add(e){return G(On,"ADD",this.store.name,e,e),eo(this.store.add(e))}get(e){return eo(this.store.get(e)).next(n=>(n===void 0&&(n=null),G(On,"GET",this.store.name,e,n),n))}delete(e){return G(On,"DELETE",this.store.name,e),eo(this.store.delete(e))}count(){return G(On,"COUNT",this.store.name),eo(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new O((o,a)=>{i.onerror=c=>{a(c.target.error)},i.onsuccess=c=>{o(c.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,c)=>{o.push(c)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new O((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){G(On,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new O((r,s)=>{n.onerror=i=>{const o=$v(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new O((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const c=new r4(a),d=n(a.primaryKey,a.value,c);if(d instanceof O){const h=d.catch(f=>(c.done(),O.reject(f)));r.push(h)}c.isDone?s():c.G===null?a.continue():a.continue(c.G)}}).next(()=>O.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function eo(t){return new O((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=$v(r.target.error);n(s)}})}let U1=!1;function $v(t){const e=_i.M($t());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new J("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return U1||(U1=!0,setTimeout(()=>{throw r},0)),r}}return t}const Vc="IndexBackfiller";class i4{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){G(Vc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();G(Vc,`Documents written: ${n}`)}catch(n){Di(n)?G(Vc,"Ignoring IndexedDB error during index backfill: ",n):await Ni(n)}await this.re(6e4)})}}class o4{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return O.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return G(Vc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(G(Vc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=BA(i);Dv(o,r)>0&&(r=o)}),new Hn(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class Sn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}Sn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yo=-1;function Fu(t){return t==null}function xu(t){return t===0&&1/t==-1/0}function qA(t){return typeof t=="number"&&Number.isInteger(t)&&!xu(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Af="";function un(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=B1(e)),e=a4(t.get(n),e);return B1(e)}function a4(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case Af:n+="";break;default:n+=i}}return n}function B1(t){return t+Af+""}function Vr(t){const e=t.length;if(le(e>=2,64408,{path:t}),e===2)return le(t.charAt(0)===Af&&t.charAt(1)==="",56145,{path:t}),ze.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(Af,i);switch((o<0||o>n)&&ne(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let c;s.length===0?c=a:(s+=a,c=s,s=""),r.push(c);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:ne(61167,{path:t})}i=o+2}return new ze(r)}/**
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
 */const Xi="remoteDocuments",zu="owner",ta="owner",vu="mutationQueues",l4="userId",pr="mutations",W1="batchId",lo="userMutationsIndex",G1=["userId","batchId"];/**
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
 */function jh(t,e){return[t,un(e)]}function KA(t,e,n){return[t,un(e),n]}const c4={},rl="documentMutations",Pf="remoteDocumentsV14",u4=["prefixPath","collectionGroup","readTime","documentId"],Nh="documentKeyIndex",d4=["prefixPath","collectionGroup","documentId"],QA="collectionGroupIndex",h4=["collectionGroup","readTime","prefixPath","documentId"],_u="remoteDocumentGlobal",Wy="remoteDocumentGlobalKey",sl="targets",YA="queryTargetsIndex",f4=["canonicalId","targetId"],il="targetDocuments",p4=["targetId","path"],Mv="documentTargetsIndex",m4=["path","targetId"],kf="targetGlobalKey",xo="targetGlobal",wu="collectionParents",g4=["collectionId","parent"],ol="clientMetadata",y4="clientId",Pp="bundles",x4="bundleId",kp="namedQueries",v4="name",Vv="indexConfiguration",_4="indexId",Gy="collectionGroupIndex",w4="collectionGroup",Oc="indexState",I4=["indexId","uid"],JA="sequenceNumberIndex",E4=["uid","sequenceNumber"],Lc="indexEntries",T4=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],XA="documentKeyIndex",S4=["indexId","uid","orderedDocumentKey"],Cp="documentOverlays",b4=["userId","collectionPath","documentId"],Hy="collectionPathOverlayIndex",A4=["userId","collectionPath","largestBatchId"],ZA="collectionGroupOverlayIndex",P4=["userId","collectionGroup","largestBatchId"],Ov="globals",k4="name",eP=[vu,pr,rl,Xi,sl,zu,xo,il,ol,_u,wu,Pp,kp],C4=[...eP,Cp],tP=[vu,pr,rl,Pf,sl,zu,xo,il,ol,_u,wu,Pp,kp,Cp],nP=tP,Lv=[...nP,Vv,Oc,Lc],R4=Lv,rP=[...Lv,Ov],j4=rP;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qy extends GA{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function Mt(t,e){const n=oe(t);return _i.O(n.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function H1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function $i(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function sP(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tt{constructor(e,n){this.comparator=e,this.root=n||Kt.EMPTY}insert(e,n){return new tt(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,Kt.BLACK,null,null))}remove(e){return new tt(this.comparator,this.root.remove(e,this.comparator).copy(null,null,Kt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ud(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ud(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ud(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ud(this.root,e,this.comparator,!0)}}class Ud{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class Kt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??Kt.RED,this.left=s??Kt.EMPTY,this.right=i??Kt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new Kt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return Kt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return Kt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,Kt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,Kt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw ne(43730,{key:this.key,value:this.value});if(this.right.isRed())throw ne(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw ne(27949);return e+(this.isRed()?0:1)}}Kt.EMPTY=null,Kt.RED=!0,Kt.BLACK=!1;Kt.EMPTY=new class{constructor(){this.size=0}get key(){throw ne(57766)}get value(){throw ne(16141)}get color(){throw ne(16727)}get left(){throw ne(29726)}get right(){throw ne(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new Kt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e){this.comparator=e,this.data=new tt(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new q1(this.data.getIterator())}getIteratorFrom(e){return new q1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Ke)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Ke(this.comparator);return n.data=e,n}}class q1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function na(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bn{constructor(e){this.fields=e,e.sort(ft.comparator)}static empty(){return new bn([])}unionWith(e){let n=new Ke(ft.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new bn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return tl(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class iP extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new iP("Invalid base64 string: "+i):i}}(e);return new Tt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new Tt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return we(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Tt.EMPTY_BYTE_STRING=new Tt("");const N4=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function gs(t){if(le(!!t,39018),typeof t=="string"){let e=0;const n=N4.exec(t);if(le(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:ct(t.seconds),nanos:ct(t.nanos)}}function ct(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function ys(t){return typeof t=="string"?Tt.fromBase64String(t):Tt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oP="server_timestamp",aP="__type__",lP="__previous_value__",cP="__local_write_time__";function Fv(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[aP])==null?void 0:r.stringValue)===oP}function Rp(t){const e=t.mapValue.fields[lP];return Fv(e)?Rp(e):e}function Iu(t){const e=gs(t.mapValue.fields[cP].timestampValue);return new We(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class D4{constructor(e,n,r,s,i,o,a,c,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=h}}const Cf="(default)";class ko{constructor(e,n){this.projectId=e,this.database=n||Cf}static empty(){return new ko("","")}get isDefaultDatabase(){return this.database===Cf}isEqual(e){return e instanceof ko&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zv="__type__",uP="__max__",ei={mapValue:{fields:{__type__:{stringValue:uP}}}},Uv="__vector__",al="value",Dh={nullValue:"NULL_VALUE"};function Ti(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?Fv(t)?4:dP(t)?9007199254740991:jp(t)?10:11:ne(28295,{value:t})}function Hr(t,e){if(t===e)return!0;const n=Ti(t);if(n!==Ti(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return Iu(t).isEqual(Iu(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=gs(s.timestampValue),a=gs(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return ys(s.bytesValue).isEqual(ys(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return ct(s.geoPointValue.latitude)===ct(i.geoPointValue.latitude)&&ct(s.geoPointValue.longitude)===ct(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return ct(s.integerValue)===ct(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=ct(s.doubleValue),a=ct(i.doubleValue);return o===a?xu(o)===xu(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return tl(t.arrayValue.values||[],e.arrayValue.values||[],Hr);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(H1(o)!==H1(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!Hr(o[c],a[c])))return!1;return!0}(t,e);default:return ne(52216,{left:t})}}function Eu(t,e){return(t.values||[]).find(n=>Hr(n,e))!==void 0}function Si(t,e){if(t===e)return 0;const n=Ti(t),r=Ti(e);if(n!==r)return we(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return we(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=ct(i.integerValue||i.doubleValue),c=ct(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return K1(t.timestampValue,e.timestampValue);case 4:return K1(Iu(t),Iu(e));case 5:return Uy(t.stringValue,e.stringValue);case 6:return function(i,o){const a=ys(i),c=ys(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),c=o.split("/");for(let d=0;d<a.length&&d<c.length;d++){const h=we(a[d],c[d]);if(h!==0)return h}return we(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=we(ct(i.latitude),ct(o.latitude));return a!==0?a:we(ct(i.longitude),ct(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Q1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,_,I,k;const a=i.fields||{},c=o.fields||{},d=(m=a[al])==null?void 0:m.arrayValue,h=(_=c[al])==null?void 0:_.arrayValue,f=we(((I=d==null?void 0:d.values)==null?void 0:I.length)||0,((k=h==null?void 0:h.values)==null?void 0:k.length)||0);return f!==0?f:Q1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===ei.mapValue&&o===ei.mapValue)return 0;if(i===ei.mapValue)return 1;if(o===ei.mapValue)return-1;const a=i.fields||{},c=Object.keys(a),d=o.fields||{},h=Object.keys(d);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const m=Uy(c[f],h[f]);if(m!==0)return m;const _=Si(a[c[f]],d[h[f]]);if(_!==0)return _}return we(c.length,h.length)}(t.mapValue,e.mapValue);default:throw ne(23264,{he:n})}}function K1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return we(t,e);const n=gs(t),r=gs(e),s=we(n.seconds,r.seconds);return s!==0?s:we(n.nanos,r.nanos)}function Q1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=Si(n[s],r[s]);if(i)return i}return we(n.length,r.length)}function ll(t){return Ky(t)}function Ky(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=gs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return ys(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return ee.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Ky(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Ky(n.fields[o])}`;return s+"}"}(t.mapValue):ne(61005,{value:t})}function $h(t){switch(Ti(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=Rp(t);return e?16+$h(e):16;case 5:return 2*t.stringValue.length;case 6:return ys(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+$h(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return $i(r.fields,(i,o)=>{s+=i.length+$h(o)}),s}(t.mapValue);default:throw ne(13486,{value:t})}}function Bv(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Qy(t){return!!t&&"integerValue"in t}function Tu(t){return!!t&&"arrayValue"in t}function Y1(t){return!!t&&"nullValue"in t}function J1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Mh(t){return!!t&&"mapValue"in t}function jp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[zv])==null?void 0:r.stringValue)===Uv}function Fc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return $i(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Fc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Fc(t.arrayValue.values[n]);return e}return{...t}}function dP(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===uP}const hP={mapValue:{fields:{[zv]:{stringValue:Uv},[al]:{arrayValue:{}}}}};function $4(t){return"nullValue"in t?Dh:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?Bv(ko.empty(),ee.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?jp(t)?hP:{mapValue:{}}:ne(35942,{value:t})}function M4(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?Bv(ko.empty(),ee.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?hP:"mapValue"in t?jp(t)?{mapValue:{}}:ei:ne(61959,{value:t})}function X1(t,e){const n=Si(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function Z1(t,e){const n=Si(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jt{constructor(e){this.value=e}static empty(){return new Jt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Mh(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Fc(n)}setAll(e){let n=ft.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=Fc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());Mh(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Hr(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];Mh(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){$i(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Jt(Fc(this.value))}}function fP(t){const e=[];return $i(t.fields,(n,r)=>{const s=new ft([n]);if(Mh(r)){const i=fP(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new bn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dt{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new dt(e,0,he.min(),he.min(),he.min(),Jt.empty(),0)}static newFoundDocument(e,n,r,s){return new dt(e,1,n,he.min(),r,s,0)}static newNoDocument(e,n){return new dt(e,2,n,he.min(),he.min(),Jt.empty(),0)}static newUnknownDocument(e,n){return new dt(e,3,n,he.min(),he.min(),Jt.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(he.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Jt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Jt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=he.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof dt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new dt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class cl{constructor(e,n){this.position=e,this.inclusive=n}}function eI(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=ee.comparator(ee.fromName(o.referenceValue),n.key):r=Si(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function tI(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Hr(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class Rf{constructor(e,n="asc"){this.field=e,this.dir=n}}function V4(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class pP{}class Re extends pP{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new O4(e,n,r):n==="array-contains"?new z4(e,r):n==="in"?new _P(e,r):n==="not-in"?new U4(e,r):n==="array-contains-any"?new B4(e,r):new Re(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new L4(e,r):new F4(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(Si(n,this.value)):n!==null&&Ti(this.value)===Ti(n)&&this.matchesComparison(Si(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return ne(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ye extends pP{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Ye(e,n)}matches(e){return ul(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function ul(t){return t.op==="and"}function Yy(t){return t.op==="or"}function Wv(t){return mP(t)&&ul(t)}function mP(t){for(const e of t.filters)if(e instanceof Ye)return!1;return!0}function Jy(t){if(t instanceof Re)return t.field.canonicalString()+t.op.toString()+ll(t.value);if(Wv(t))return t.filters.map(e=>Jy(e)).join(",");{const e=t.filters.map(n=>Jy(n)).join(",");return`${t.op}(${e})`}}function gP(t,e){return t instanceof Re?function(r,s){return s instanceof Re&&r.op===s.op&&r.field.isEqual(s.field)&&Hr(r.value,s.value)}(t,e):t instanceof Ye?function(r,s){return s instanceof Ye&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&gP(o,s.filters[a]),!0):!1}(t,e):void ne(19439)}function yP(t,e){const n=t.filters.concat(e);return Ye.create(n,t.op)}function xP(t){return t instanceof Re?function(n){return`${n.field.canonicalString()} ${n.op} ${ll(n.value)}`}(t):t instanceof Ye?function(n){return n.op.toString()+" {"+n.getFilters().map(xP).join(" ,")+"}"}(t):"Filter"}class O4 extends Re{constructor(e,n,r){super(e,n,r),this.key=ee.fromName(r.referenceValue)}matches(e){const n=ee.comparator(e.key,this.key);return this.matchesComparison(n)}}class L4 extends Re{constructor(e,n){super(e,"in",n),this.keys=vP("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class F4 extends Re{constructor(e,n){super(e,"not-in",n),this.keys=vP("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function vP(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>ee.fromName(r.referenceValue))}class z4 extends Re{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return Tu(n)&&Eu(n.arrayValue,this.value)}}class _P extends Re{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&Eu(this.value.arrayValue,n)}}class U4 extends Re{constructor(e,n){super(e,"not-in",n)}matches(e){if(Eu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!Eu(this.value.arrayValue,n)}}class B4 extends Re{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!Tu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>Eu(this.value.arrayValue,r))}}/**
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
 */class W4{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function Xy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new W4(t,e,n,r,s,i,o)}function Co(t){const e=oe(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Jy(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Fu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>ll(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>ll(r)).join(",")),e.Te=n}return e.Te}function Uu(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!V4(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!gP(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!tI(t.startAt,e.startAt)&&tI(t.endAt,e.endAt)}function jf(t){return ee.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function Nf(t,e){return t.filters.filter(n=>n instanceof Re&&n.field.isEqual(e))}function nI(t,e,n){let r=Dh,s=!0;for(const i of Nf(t,e)){let o=Dh,a=!0;switch(i.op){case"<":case"<=":o=$4(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=Dh}X1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];X1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function rI(t,e,n){let r=ei,s=!0;for(const i of Nf(t,e)){let o=ei,a=!0;switch(i.op){case">=":case">":o=M4(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=ei}Z1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];Z1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Np{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function wP(t,e,n,r,s,i,o,a){return new Np(t,e,n,r,s,i,o,a)}function Bu(t){return new Np(t)}function sI(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function G4(t){return t.collectionGroup!==null}function zc(t){const e=oe(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Ke(ft.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new Rf(i,r))}),n.has(ft.keyField().canonicalString())||e.Ie.push(new Rf(ft.keyField(),r))}return e.Ie}function Wn(t){const e=oe(t);return e.Ee||(e.Ee=H4(e,zc(t))),e.Ee}function H4(t,e){if(t.limitType==="F")return Xy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Rf(s.field,i)});const n=t.endAt?new cl(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new cl(t.startAt.position,t.startAt.inclusive):null;return Xy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Zy(t,e,n){return new Np(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Dp(t,e){return Uu(Wn(t),Wn(e))&&t.limitType===e.limitType}function IP(t){return`${Co(Wn(t))}|lt:${t.limitType}`}function pa(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>xP(s)).join(", ")}]`),Fu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>ll(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>ll(s)).join(",")),`Target(${r})`}(Wn(t))}; limitType=${t.limitType})`}function Wu(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):ee.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of zc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,c){const d=eI(o,a,c);return o.inclusive?d<=0:d<0}(r.startAt,zc(r),s)||r.endAt&&!function(o,a,c){const d=eI(o,a,c);return o.inclusive?d>=0:d>0}(r.endAt,zc(r),s))}(t,e)}function EP(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function TP(t){return(e,n)=>{let r=!1;for(const s of zc(t)){const i=q4(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function q4(t,e,n){const r=t.field.isKeyField()?ee.comparator(e.key,n.key):function(i,o,a){const c=o.data.field(i),d=a.data.field(i);return c!==null&&d!==null?Si(c,d):ne(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return ne(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Is{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){$i(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return sP(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const K4=new tt(ee.comparator);function Un(){return K4}const SP=new tt(ee.comparator);function Ic(...t){let e=SP;for(const n of t)e=e.insert(n.key,n);return e}function bP(t){let e=SP;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Or(){return Uc()}function AP(){return Uc()}function Uc(){return new Is(t=>t.toString(),(t,e)=>t.isEqual(e))}const Q4=new tt(ee.comparator),Y4=new Ke(ee.comparator);function Ae(...t){let e=Y4;for(const n of t)e=e.add(n);return e}const J4=new Ke(we);function Gv(){return J4}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Hv(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:xu(e)?"-0":e}}function PP(t){return{integerValue:""+t}}function kP(t,e){return qA(e)?PP(e):Hv(t,e)}/**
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
 */class $p{constructor(){this._=void 0}}function X4(t,e,n){return t instanceof dl?function(s,i){const o={fields:{[aP]:{stringValue:oP},[cP]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Fv(i)&&(i=Rp(i)),i&&(o.fields[lP]=i),{mapValue:o}}(n,e):t instanceof Ro?RP(t,e):t instanceof jo?jP(t,e):function(s,i){const o=CP(s,i),a=iI(o)+iI(s.Ae);return Qy(o)&&Qy(s.Ae)?PP(a):Hv(s.serializer,a)}(t,e)}function Z4(t,e,n){return t instanceof Ro?RP(t,e):t instanceof jo?jP(t,e):n}function CP(t,e){return t instanceof hl?function(r){return Qy(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class dl extends $p{}class Ro extends $p{constructor(e){super(),this.elements=e}}function RP(t,e){const n=NP(e);for(const r of t.elements)n.some(s=>Hr(s,r))||n.push(r);return{arrayValue:{values:n}}}class jo extends $p{constructor(e){super(),this.elements=e}}function jP(t,e){let n=NP(e);for(const r of t.elements)n=n.filter(s=>!Hr(s,r));return{arrayValue:{values:n}}}class hl extends $p{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function iI(t){return ct(t.integerValue||t.doubleValue)}function NP(t){return Tu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gu{constructor(e,n){this.field=e,this.transform=n}}function eV(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Ro&&s instanceof Ro||r instanceof jo&&s instanceof jo?tl(r.elements,s.elements,Hr):r instanceof hl&&s instanceof hl?Hr(r.Ae,s.Ae):r instanceof dl&&s instanceof dl}(t.transform,e.transform)}class tV{constructor(e,n){this.version=e,this.transformResults=n}}class pt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new pt}static exists(e){return new pt(void 0,e)}static updateTime(e){return new pt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Vh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class Mp{}function DP(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new Rl(t.key,pt.none()):new Cl(t.key,t.data,pt.none());{const n=t.data,r=Jt.empty();let s=new Ke(ft.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new Es(t.key,r,new bn(s.toArray()),pt.none())}}function nV(t,e,n){t instanceof Cl?function(s,i,o){const a=s.value.clone(),c=aI(s.fieldTransforms,i,o.transformResults);a.setAll(c),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof Es?function(s,i,o){if(!Vh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=aI(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll($P(s)),c.setAll(a),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Bc(t,e,n,r){return t instanceof Cl?function(i,o,a,c){if(!Vh(i.precondition,o))return a;const d=i.value.clone(),h=lI(i.fieldTransforms,c,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof Es?function(i,o,a,c){if(!Vh(i.precondition,o))return a;const d=lI(i.fieldTransforms,c,o),h=o.data;return h.setAll($P(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return Vh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function rV(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=CP(r.transform,s||null);i!=null&&(n===null&&(n=Jt.empty()),n.set(r.field,i))}return n||null}function oI(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&tl(r,s,(i,o)=>eV(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Cl extends Mp{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class Es extends Mp{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function $P(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function aI(t,e,n){const r=new Map;le(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,Z4(o,a,n[s]))}return r}function lI(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,X4(i,o,e))}return r}class Rl extends Mp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class qv extends Mp{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kv{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&nV(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Bc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Bc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=AP();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const c=DP(o,a);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(he.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ae())}isEqual(e){return this.batchId===e.batchId&&tl(this.mutations,e.mutations,(n,r)=>oI(n,r))&&tl(this.baseMutations,e.baseMutations,(n,r)=>oI(n,r))}}class Qv{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){le(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return Q4}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Qv(e,n,r,s)}}/**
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
 */let Yv=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class sV{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var St,Ne;function MP(t){switch(t){case B.OK:return ne(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return ne(15467,{code:t})}}function VP(t){if(t===void 0)return It("GRPC error has no .code"),B.UNKNOWN;switch(t){case St.OK:return B.OK;case St.CANCELLED:return B.CANCELLED;case St.UNKNOWN:return B.UNKNOWN;case St.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case St.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case St.INTERNAL:return B.INTERNAL;case St.UNAVAILABLE:return B.UNAVAILABLE;case St.UNAUTHENTICATED:return B.UNAUTHENTICATED;case St.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case St.NOT_FOUND:return B.NOT_FOUND;case St.ALREADY_EXISTS:return B.ALREADY_EXISTS;case St.PERMISSION_DENIED:return B.PERMISSION_DENIED;case St.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case St.ABORTED:return B.ABORTED;case St.OUT_OF_RANGE:return B.OUT_OF_RANGE;case St.UNIMPLEMENTED:return B.UNIMPLEMENTED;case St.DATA_LOSS:return B.DATA_LOSS;default:return ne(39323,{code:t})}}(Ne=St||(St={}))[Ne.OK=0]="OK",Ne[Ne.CANCELLED=1]="CANCELLED",Ne[Ne.UNKNOWN=2]="UNKNOWN",Ne[Ne.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ne[Ne.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ne[Ne.NOT_FOUND=5]="NOT_FOUND",Ne[Ne.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ne[Ne.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ne[Ne.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ne[Ne.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ne[Ne.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ne[Ne.ABORTED=10]="ABORTED",Ne[Ne.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ne[Ne.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ne[Ne.INTERNAL=13]="INTERNAL",Ne[Ne.UNAVAILABLE=14]="UNAVAILABLE",Ne[Ne.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function iV(){return new TextEncoder}/**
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
 */const oV=new vi([4294967295,4294967295],0);function cI(t){const e=iV().encode(t),n=new jA;return n.update(e),new Uint8Array(n.digest())}function uI(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new vi([n,r],0),new vi([s,i],0)]}class Jv{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new Ec(`Invalid padding: ${n}`);if(r<0)throw new Ec(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new Ec(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new Ec(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=vi.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(vi.fromNumber(r)));return s.compare(oV)===1&&(s=new vi([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=cI(e),[r,s]=uI(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Jv(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=cI(e),[r,s]=uI(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class Ec extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hu{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,qu.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new Hu(he.min(),s,new tt(we),Un(),Ae())}}class qu{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new qu(r,n,Ae(),Ae(),Ae())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oh{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class OP{constructor(e,n){this.targetId=e,this.Ce=n}}class LP{constructor(e,n,r=Tt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class dI{constructor(){this.ve=0,this.Fe=hI(),this.Me=Tt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ae(),n=Ae(),r=Ae();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:ne(38017,{changeType:i})}}),new qu(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=hI()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,le(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class aV{constructor(e){this.Ge=e,this.ze=new Map,this.je=Un(),this.Je=Bd(),this.He=Bd(),this.Ye=new tt(we)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:ne(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(jf(i))if(r===0){const o=new ee(i.path);this.et(n,o,dt.newNoDocument(o,he.min()))}else le(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),c=a?this.ct(a,e,o):1;if(c!==0){this.it(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=ys(r).toUint8Array()}catch(c){if(c instanceof iP)return gu("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new Jv(o,s,i)}catch(c){return gu(c instanceof Ec?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&jf(a.target)){const c=new ee(a.target.path);this.It(c).has(o)||this.Et(o,c)||this.et(o,c,dt.newNoDocument(c,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ae();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new Hu(e,n,this.Ye,this.je,r);return this.je=Un(),this.Je=Bd(),this.He=Bd(),this.Ye=new tt(we),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new dI,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Ke(we),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Ke(we),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||G("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new dI),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function Bd(){return new tt(ee.comparator)}function hI(){return new tt(ee.comparator)}const lV={asc:"ASCENDING",desc:"DESCENDING"},cV={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},uV={and:"AND",or:"OR"};class dV{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function ex(t,e){return t.useProto3Json||Fu(e)?e:{value:e}}function fl(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function FP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function hV(t,e){return fl(t,e.toTimestamp())}function Wt(t){return le(!!t,49232),he.fromTimestamp(function(n){const r=gs(n);return new We(r.seconds,r.nanos)}(t))}function Xv(t,e){return tx(t,e).canonicalString()}function tx(t,e){const n=function(s){return new ze(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function zP(t){const e=ze.fromString(t);return le(YP(e),10190,{key:e.toString()}),e}function Su(t,e){return Xv(t.databaseId,e.path)}function os(t,e){const n=zP(e);if(n.get(1)!==t.databaseId.projectId)throw new J(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new J(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new ee(WP(n))}function UP(t,e){return Xv(t.databaseId,e)}function BP(t){const e=zP(t);return e.length===4?ze.emptyPath():WP(e)}function nx(t){return new ze(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function WP(t){return le(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function fI(t,e,n){return{name:Su(t,e),fields:n.value.mapValue.fields}}function fV(t,e,n){const r=os(t,e.name),s=Wt(e.updateTime),i=e.createTime?Wt(e.createTime):he.min(),o=new Jt({mapValue:{fields:e.fields}}),a=dt.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function pV(t,e){return"found"in e?function(r,s){le(!!s.found,43571),s.found.name,s.found.updateTime;const i=os(r,s.found.name),o=Wt(s.found.updateTime),a=s.found.createTime?Wt(s.found.createTime):he.min(),c=new Jt({mapValue:{fields:s.found.fields}});return dt.newFoundDocument(i,o,a,c)}(t,e):"missing"in e?function(r,s){le(!!s.missing,3894),le(!!s.readTime,22933);const i=os(r,s.missing),o=Wt(s.readTime);return dt.newNoDocument(i,o)}(t,e):ne(7234,{result:e})}function mV(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:ne(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(le(h===void 0||typeof h=="string",58123),Tt.fromBase64String(h||"")):(le(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Tt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?B.UNKNOWN:VP(d.code);return new J(h,d.message||"")}(o);n=new LP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=os(t,r.document.name),i=Wt(r.document.updateTime),o=r.document.createTime?Wt(r.document.createTime):he.min(),a=new Jt({mapValue:{fields:r.document.fields}}),c=dt.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new Oh(d,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=os(t,r.document),i=r.readTime?Wt(r.readTime):he.min(),o=dt.newNoDocument(s,i),a=r.removedTargetIds||[];n=new Oh([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=os(t,r.document),i=r.removedTargetIds||[];n=new Oh([],i,s,null)}else{if(!("filter"in e))return ne(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new sV(s,i),a=r.targetId;n=new OP(a,o)}}return n}function bu(t,e){let n;if(e instanceof Cl)n={update:fI(t,e.key,e.value)};else if(e instanceof Rl)n={delete:Su(t,e.key)};else if(e instanceof Es)n={update:fI(t,e.key,e.data),updateMask:wV(e.fieldMask)};else{if(!(e instanceof qv))return ne(16599,{Vt:e.type});n={verify:Su(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof dl)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Ro)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof jo)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof hl)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw ne(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:hV(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:ne(27497)}(t,e.precondition)),n}function rx(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?pt.updateTime(Wt(i.updateTime)):i.exists!==void 0?pt.exists(i.exists):pt.none()}(e.currentDocument):pt.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let c=null;if("setToServerValue"in a)le(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),c=new dl;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];c=new Ro(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];c=new jo(h)}else"increment"in a?c=new hl(o,a.increment):ne(16584,{proto:a});const d=ft.fromServerFormat(a.fieldPath);return new Gu(d,c)}(t,s)):[];if(e.update){e.update.name;const s=os(t,e.update.name),i=new Jt({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(c){const d=c.fieldPaths||[];return new bn(d.map(h=>ft.fromServerFormat(h)))}(e.updateMask);return new Es(s,i,o,n,r)}return new Cl(s,i,n,r)}if(e.delete){const s=os(t,e.delete);return new Rl(s,n)}if(e.verify){const s=os(t,e.verify);return new qv(s,n)}return ne(1463,{proto:e})}function gV(t,e){return t&&t.length>0?(le(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Wt(s.updateTime):Wt(i);return o.isEqual(he.min())&&(o=Wt(i)),new tV(o,s.transformResults||[])}(n,e))):[]}function GP(t,e){return{documents:[UP(t,e.path)]}}function HP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=UP(t,s);const i=function(d){if(d.length!==0)return QP(Ye.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:ma(m.field),direction:xV(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=ex(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function qP(t){let e=BP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){le(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=KP(f);return m instanceof Ye&&Wv(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(I){return new Rf(ga(I.field),function(P){switch(P){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(I.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Fu(m)?null:m}(n.limit));let c=null;n.startAt&&(c=function(f){const m=!!f.before,_=f.values||[];return new cl(_,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,_=f.values||[];return new cl(_,m)}(n.endAt)),wP(e,s,o,i,a,"F",c,d)}function yV(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return ne(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function KP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=ga(n.unaryFilter.field);return Re.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=ga(n.unaryFilter.field);return Re.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=ga(n.unaryFilter.field);return Re.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=ga(n.unaryFilter.field);return Re.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return ne(61313);default:return ne(60726)}}(t):t.fieldFilter!==void 0?function(n){return Re.create(ga(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return ne(58110);default:return ne(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Ye.create(n.compositeFilter.filters.map(r=>KP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return ne(1026)}}(n.compositeFilter.op))}(t):ne(30097,{filter:t})}function xV(t){return lV[t]}function vV(t){return cV[t]}function _V(t){return uV[t]}function ma(t){return{fieldPath:t.canonicalString()}}function ga(t){return ft.fromServerFormat(t.fieldPath)}function QP(t){return t instanceof Re?function(n){if(n.op==="=="){if(J1(n.value))return{unaryFilter:{field:ma(n.field),op:"IS_NAN"}};if(Y1(n.value))return{unaryFilter:{field:ma(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(J1(n.value))return{unaryFilter:{field:ma(n.field),op:"IS_NOT_NAN"}};if(Y1(n.value))return{unaryFilter:{field:ma(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ma(n.field),op:vV(n.op),value:n.value}}}(t):t instanceof Ye?function(n){const r=n.getFilters().map(s=>QP(s));return r.length===1?r[0]:{compositeFilter:{op:_V(n.op),filters:r}}}(t):ne(54877,{filter:t})}function wV(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function YP(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ns{constructor(e,n,r,s,i=he.min(),o=he.min(),a=Tt.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new ns(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new ns(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new ns(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new ns(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JP{constructor(e){this.yt=e}}function IV(t,e){let n;if(e.document)n=fV(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=ee.fromSegments(e.noDocument.path),s=Do(e.noDocument.readTime);n=dt.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return ne(56709);{const r=ee.fromSegments(e.unknownDocument.path),s=Do(e.unknownDocument.version);n=dt.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new We(s[0],s[1]);return he.fromTimestamp(i)}(e.readTime)),n}function pI(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:Df(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:Su(i,o.key),fields:o.data.value.mapValue.fields,updateTime:fl(i,o.version.toTimestamp()),createTime:fl(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:No(e.version)};else{if(!e.isUnknownDocument())return ne(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:No(e.version)}}return r}function Df(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function No(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function Do(t){const e=new We(t.seconds,t.nanoseconds);return he.fromTimestamp(e)}function to(t,e){const n=(e.baseMutations||[]).map(i=>rx(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>rx(t.yt,i)),s=We.fromMillis(e.localWriteTimeMs);return new Kv(e.batchId,s,n,r)}function Tc(t){const e=Do(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?Do(t.lastLimboFreeSnapshotVersion):he.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return le(o===1,1966,{count:o}),Wn(Bu(BP(i.documents[0])))}(t.query):function(i){return Wn(qP(i))}(t.query),new ns(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,Tt.fromBase64String(t.resumeToken))}function XP(t,e){const n=No(e.snapshotVersion),r=No(e.lastLimboFreeSnapshotVersion);let s;s=jf(e.target)?GP(t.yt,e.target):HP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:Co(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function ZP(t){const e=qP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Zy(e,e.limit,"L"):e}function tg(t,e){return new Yv(e.largestBatchId,rx(t.yt,e.overlayMutation))}function mI(t,e){const n=e.path.lastSegment();return[t,un(e.path.popLast()),n]}function gI(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:No(r.readTime),documentKey:un(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EV{getBundleMetadata(e,n){return yI(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:Do(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return yI(e).put(function(s){return{bundleId:s.id,createTime:No(Wt(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return xI(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:ZP(i.bundledQuery),readTime:Do(i.readTime)}}(r)})}saveNamedQuery(e,n){return xI(e).put(function(s){return{name:s.name,readTime:No(Wt(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function yI(t){return Mt(t,Pp)}function xI(t){return Mt(t,kp)}/**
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
 */class Vp{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new Vp(e,r)}getOverlay(e,n){return ac(e).get(mI(this.userId,n)).next(r=>r?tg(this.serializer,r):null)}getOverlays(e,n){const r=Or();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new Yv(n,o);s.push(this.St(e,a))}),O.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(un(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(ac(e).Z(Hy,a))}),O.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Or(),i=un(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return ac(e).J(Hy,o).next(a=>{for(const c of a){const d=tg(this.serializer,c);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Or();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return ac(e).ee({index:ZA,range:a},(c,d,h)=>{const f=tg(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return ac(e).put(function(s,i,o){const[a,c,d]=mI(i,o.mutation.key);return{userId:i,collectionPath:c,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:bu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function ac(t){return Mt(t,Cp)}/**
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
 */class TV{bt(e){return Mt(e,Ov)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?Tt.fromUint8Array(r):Tt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class no{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(ct(e.integerValue));else if("doubleValue"in e){const r=ct(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),xu(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=gs(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(ys(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?dP(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):jp(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):ne(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=al,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(ct(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),ee.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}no.Kt=new no;/**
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
 */const ra=255;function SV(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function vI(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=SV(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class bV{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=vI(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=vI(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(ra),this.sn(255)}_n(){this.an(ra),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===ra?(this.sn(ra),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===ra?(this.an(ra),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class AV{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class PV{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class lc{constructor(){this.cn=new bV,this.ln=new AV(this.cn),this.hn=new PV(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class ro{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new ro(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:Lh(this.En),directionalValue:Lh(this.dn),orderedDocumentKey:Lh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function Vs(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=_I(t.En,e.En),n!==0?n:(n=_I(t.dn,e.dn),n!==0?n:ee.comparator(t.In,e.In)))}function _I(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function Lh(t){return SA()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function wI(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class II{constructor(e){this.mn=new Ke((n,r)=>ft.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(le(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=By(e);if(n!==void 0&&!this.wn(n))return!1;const r=Ji(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const c=r[i];if(!this.Sn(a,c)||!this.bn(this.fn[o++],c))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Ke(ft.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new Rh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new Rh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new Rh(r.field,r.dir==="asc"?0:1)));return new bf(bf.UNKNOWN_ID,this.collectionId,n,yu.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function ek(t){var n,r;if(le(t instanceof Re||t instanceof Ye,20012),t instanceof Re){if(t instanceof _P){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>Re.create(t.field,"==",i)))||[];return Ye.create(s,"or")}return t}const e=t.filters.map(s=>ek(s));return Ye.create(e,t.op)}function kV(t){if(t.getFilters().length===0)return[];const e=ox(ek(t));return le(tk(e),7391),sx(e)||ix(e)?[e]:e.getFilters()}function sx(t){return t instanceof Re}function ix(t){return t instanceof Ye&&Wv(t)}function tk(t){return sx(t)||ix(t)||function(n){if(n instanceof Ye&&Yy(n)){for(const r of n.getFilters())if(!sx(r)&&!ix(r))return!1;return!0}return!1}(t)}function ox(t){if(le(t instanceof Re||t instanceof Ye,34018),t instanceof Re)return t;if(t.filters.length===1)return ox(t.filters[0]);const e=t.filters.map(r=>ox(r));let n=Ye.create(e,t.op);return n=$f(n),tk(n)?n:(le(n instanceof Ye,64498),le(ul(n),40251),le(n.filters.length>1,57927),n.filters.reduce((r,s)=>Zv(r,s)))}function Zv(t,e){let n;return le(t instanceof Re||t instanceof Ye,38388),le(e instanceof Re||e instanceof Ye,25473),n=t instanceof Re?e instanceof Re?function(s,i){return Ye.create([s,i],"and")}(t,e):EI(t,e):e instanceof Re?EI(e,t):function(s,i){if(le(s.filters.length>0&&i.filters.length>0,48005),ul(s)&&ul(i))return yP(s,i.getFilters());const o=Yy(s)?s:i,a=Yy(s)?i:s,c=o.filters.map(d=>Zv(d,a));return Ye.create(c,"or")}(t,e),$f(n)}function EI(t,e){if(ul(e))return yP(e,t.getFilters());{const n=e.filters.map(r=>Zv(t,r));return Ye.create(n,"or")}}function $f(t){if(le(t instanceof Re||t instanceof Ye,11850),t instanceof Re)return t;const e=t.getFilters();if(e.length===1)return $f(e[0]);if(mP(t))return t;const n=e.map(s=>$f(s)),r=[];return n.forEach(s=>{s instanceof Re?r.push(s):s instanceof Ye&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Ye.create(r,t.op)}/**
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
 */class CV{constructor(){this.Cn=new e0}addToCollectionParentIndex(e,n){return this.Cn.add(n),O.resolve()}getCollectionParents(e,n){return O.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return O.resolve()}deleteFieldIndex(e,n){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,n){return O.resolve()}getDocumentsMatchingTarget(e,n){return O.resolve(null)}getIndexType(e,n){return O.resolve(0)}getFieldIndexes(e,n){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,n){return O.resolve(Hn.min())}getMinOffsetFromCollectionGroup(e,n){return O.resolve(Hn.min())}updateCollectionGroup(e,n,r){return O.resolve()}updateIndexEntries(e,n){return O.resolve()}}class e0{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Ke(ze.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Ke(ze.comparator)).toArray()}}/**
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
 */const TI="IndexedDbIndexManager",Wd=new Uint8Array(0);class RV{constructor(e,n){this.databaseId=n,this.vn=new e0,this.Fn=new Is(r=>Co(r),(r,s)=>Uu(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:un(s)};return SI(e).put(i)}return O.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[LA(n),""],!1,!0);return SI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(Vr(o.parent))}return r})}addFieldIndex(e,n){const r=cc(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=ia(e);return i.next(a=>{o.put(gI(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=cc(e),s=ia(e),i=sa(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=cc(e),r=sa(e),s=ia(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return O.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new II(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=sa(e);let s=!0;const i=new Map;return O.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Ae();const a=[];return O.forEach(i,(c,d)=>{G(TI,`Using index ${function(g){return`id=${g.indexId}|cg=${g.collectionGroup}|f=${g.fields.map(C=>`${C.fieldPath}:${C.kind}`).join(",")}`}(c)} to execute ${Co(n)}`);const h=function(g,C){const R=By(C);if(R===void 0)return null;for(const D of Nf(g,R.fieldPath))switch(D.op){case"array-contains-any":return D.value.arrayValue.values||[];case"array-contains":return[D.value]}return null}(d,c),f=function(g,C){const R=new Map;for(const D of Ji(C))for(const S of Nf(g,D.fieldPath))switch(S.op){case"==":case"in":R.set(D.fieldPath.canonicalString(),S.value);break;case"not-in":case"!=":return R.set(D.fieldPath.canonicalString(),S.value),Array.from(R.values())}return null}(d,c),m=function(g,C){const R=[];let D=!0;for(const S of Ji(C)){const w=S.kind===0?nI(g,S.fieldPath,g.startAt):rI(g,S.fieldPath,g.startAt);R.push(w.value),D&&(D=w.inclusive)}return new cl(R,D)}(d,c),_=function(g,C){const R=[];let D=!0;for(const S of Ji(C)){const w=S.kind===0?rI(g,S.fieldPath,g.endAt):nI(g,S.fieldPath,g.endAt);R.push(w.value),D&&(D=w.inclusive)}return new cl(R,D)}(d,c),I=this.On(c,d,m),k=this.On(c,d,_),P=this.Nn(c,d,f),T=this.Bn(c.indexId,h,I,m.inclusive,k,_.inclusive,P);return O.forEach(T,x=>r.Y(x,n.limit).next(g=>{g.forEach(C=>{const R=ee.fromSegments(C.documentKey);o.has(R)||(o=o.add(R),a.push(R))})}))}).next(()=>a)}return O.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=kV(Ye.create(e.filters,"and")).map(r=>Xy(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const c=(n!=null?n.length:1)*Math.max(r.length,i.length),d=c/(n!=null?n.length:1),h=[];for(let f=0;f<c;++f){const m=n?this.Ln(n[f/d]):Wd,_=this.kn(e,m,r[f%d],s),I=this.qn(e,m,i[f%d],o),k=a.map(P=>this.kn(e,m,P,!0));h.push(...this.createRange(_,I,k))}return h}kn(e,n,r,s){const i=new ro(e,ee.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new ro(e,ee.empty(),n,r);return s?i.An():i}xn(e,n){const r=new II(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return O.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(c){let d=new Ke(ft.comparator),h=!1;for(const f of c.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of c.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new lc;for(const s of Ji(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);no.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new lc;return no.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new lc;return no.Kt.Dt(Bv(this.databaseId,n),r.Pn(function(i){const o=Ji(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new lc);let i=0;for(const o of Ji(e)){const a=r[i++];for(const c of s)if(this.Un(n,o.fieldPath)&&Tu(a))s=this.Kn(s,o,a);else{const d=c.Pn(o.kind);no.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const c=new lc;c.seed(a.un()),no.Kt.Dt(o,c.Pn(n.kind)),i.push(c)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof Re&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=cc(e),s=ia(e);return(n?r.J(Gy,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return O.forEach(i,a=>s.get([a.indexId,this.uid]).next(c=>{o.push(function(h,f){const m=f?new yu(f.sequenceNumber,new Hn(Do(f.readTime),new ee(Vr(f.documentKey)),f.largestBatchId)):yu.empty(),_=h.fields.map(([I,k])=>new Rh(ft.fromServerFormat(I),k));return new bf(h.indexId,h.collectionGroup,_,m)}(a,c))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:we(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=cc(e),i=ia(e);return this.Gn(e).next(o=>s.J(Gy,IDBKeyRange.bound(n,n)).next(a=>O.forEach(a,c=>i.put(gI(c.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return O.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?O.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),O.forEach(a,c=>this.zn(e,s,c).next(d=>{const h=this.jn(i,c);return d.isEqual(h)?O.resolve():this.Jn(e,i,c,d,h)}))))})}Hn(e,n,r,s){return sa(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return sa(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=sa(e);let i=new Ke(Vs);return s.ee({index:XA,range:IDBKeyRange.only([r.indexId,this.uid,Lh(this.$n(r,n))])},(o,a)=>{i=i.add(new ro(r.indexId,n,wI(a.arrayValue),wI(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Ke(Vs);const s=this.Qn(n,e);if(s==null)return r;const i=By(n);if(i!=null){const o=e.data.field(i.fieldPath);if(Tu(o))for(const a of o.arrayValue.values||[])r=r.add(new ro(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new ro(n.indexId,e.key,Wd,s));return r}Jn(e,n,r,s,i){G(TI,"Updating index entries for document '%s'",n.key);const o=[];return function(c,d,h,f,m){const _=c.getIterator(),I=d.getIterator();let k=na(_),P=na(I);for(;k||P;){let T=!1,x=!1;if(k&&P){const g=h(k,P);g<0?x=!0:g>0&&(T=!0)}else k!=null?x=!0:T=!0;T?(f(P),P=na(I)):x?(m(k),k=na(_)):(k=na(_),P=na(I))}}(s,i,Vs,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),O.waitFor(o)}Gn(e){let n=1;return ia(e).ee({index:JA,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>Vs(o,a)).filter((o,a,c)=>!a||Vs(o,c[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=Vs(o,e),c=Vs(o,n);if(a===0)s[0]=e.An();else if(a>0&&c<0)s.push(o),s.push(o.An());else if(c>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,Wd,ee.empty()),c=s[o+1].Vn(this.uid,Wd,ee.empty());i.push(IDBKeyRange.bound(a,c))}return i}Zn(e,n){return Vs(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(bI)}getMinOffset(e,n){return O.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||ne(44426))).next(bI)}}function SI(t){return Mt(t,wu)}function sa(t){return Mt(t,Lc)}function cc(t){return Mt(t,Vv)}function ia(t){return Mt(t,Oc)}function bI(t){le(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;Dv(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new Hn(e.readTime,e.documentKey,n)}/**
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
 */const AI={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},nk=41943040;class an{static withCacheSize(e){return new an(e,an.DEFAULT_COLLECTION_PERCENTILE,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rk(t,e,n){const r=t.store(pr),s=t.store(rl),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(c.next(()=>{le(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=KA(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return O.waitFor(i).next(()=>d)}function Mf(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw ne(14731);e=t.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */an.DEFAULT_COLLECTION_PERCENTILE=10,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,an.DEFAULT=new an(nk,an.DEFAULT_COLLECTION_PERCENTILE,an.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),an.DISABLED=new an(-1,0,0);class Op{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){le(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Op(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Os(e).ee({index:lo,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=ya(e),o=Os(e);return o.add({}).next(a=>{le(typeof a=="number",49019);const c=new Kv(a,n,r,s),d=function(_,I,k){const P=k.baseMutations.map(x=>bu(_.yt,x)),T=k.mutations.map(x=>bu(_.yt,x));return{userId:I,batchId:k.batchId,localWriteTimeMs:k.localWriteTime.toMillis(),baseMutations:P,mutations:T}}(this.serializer,this.userId,c),h=[];let f=new Ke((m,_)=>we(m.canonicalString(),_.canonicalString()));for(const m of s){const _=KA(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(_,c4))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=c.keys()}),O.waitFor(h).next(()=>c)})}lookupMutationBatch(e,n){return Os(e).get(n).next(r=>r?(le(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),to(this.serializer,r)):null)}er(e,n){return this.Xn[n]?O.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Os(e).ee({index:lo,range:s},(o,a,c)=>{a.userId===this.userId&&(le(a.batchId>=r,47524,{tr:r}),i=to(this.serializer,a)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=yo;return Os(e).ee({index:lo,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,yo],[this.userId,Number.POSITIVE_INFINITY]);return Os(e).J(lo,n).next(r=>r.map(s=>to(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=jh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return ya(e).ee({range:s},(o,a,c)=>{const[d,h,f]=o,m=Vr(h);if(d===this.userId&&n.path.isEqual(m))return Os(e).get(f).next(_=>{if(!_)throw ne(61480,{nr:o,batchId:f});le(_.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:_.userId,batchId:f}),i.push(to(this.serializer,_))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Ke(we);const s=[];return n.forEach(i=>{const o=jh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),c=ya(e).ee({range:a},(d,h,f)=>{const[m,_,I]=d,k=Vr(_);m===this.userId&&i.path.isEqual(k)?r=r.add(I):f.done()});s.push(c)}),O.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=jh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Ke(we);return ya(e).ee({range:o},(c,d,h)=>{const[f,m,_]=c,I=Vr(m);f===this.userId&&r.isPrefixOf(I)?I.length===s&&(a=a.add(_)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Os(e).get(i).next(o=>{if(o===null)throw ne(35274,{batchId:i});le(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(to(this.serializer,o))}))}),O.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return rk(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),O.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return O.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return ya(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const c=Vr(i[1]);s.push(c)}else a.done()}).next(()=>{le(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return sk(e,this.userId,n)}_r(e){return ik(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:yo,lastStreamToken:""})}}function sk(t,e,n){const r=jh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ya(t).ee({range:i,X:!0},(a,c,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Os(t){return Mt(t,pr)}function ya(t){return Mt(t,rl)}function ik(t){return Mt(t,vu)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $o{constructor(e){this.ar=e}next(){return this.ar+=2,this.ar}static ur(){return new $o(0)}static cr(){return new $o(-1)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jV{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new $o(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>he.fromTimestamp(new We(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>oa(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(le(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return oa(e).ee((o,a)=>{const c=Tc(a);c.sequenceNumber<=n&&r.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>O.waitFor(i)).next(()=>s)}forEachTarget(e,n){return oa(e).ee((r,s)=>{const i=Tc(s);n(i)})}lr(e){return PI(e).get(kf).next(n=>(le(n!==null,2888),n))}hr(e,n){return PI(e).put(kf,n)}Pr(e,n){return oa(e).put(XP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=Co(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return oa(e).ee({range:s,index:YA},(o,a,c)=>{const d=Tc(a);Uu(n,d.target)&&(i=d,c.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=qs(e);return n.forEach(o=>{const a=un(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),O.waitFor(s)}removeMatchingKeys(e,n,r){const s=qs(e);return O.forEach(n,i=>{const o=un(i.path);return O.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=qs(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=qs(e);let i=Ae();return s.ee({range:r,X:!0},(o,a,c)=>{const d=Vr(o[1]),h=new ee(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=un(n.path),s=IDBKeyRange.bound([r],[LA(r)],!1,!0);let i=0;return qs(e).ee({index:Mv,X:!0,range:s},([o,a],c,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return oa(e).get(n).next(r=>r?Tc(r):null)}}function oa(t){return Mt(t,sl)}function PI(t){return Mt(t,xo)}function qs(t){return Mt(t,il)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kI="LruGarbageCollector",ok=1048576;function CI([t,e],[n,r]){const s=we(t,n);return s===0?we(e,r):s}class NV{constructor(e){this.Ir=e,this.buffer=new Ke(CI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();CI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class ak{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){G(kI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){Di(n)?G(kI,"Ignoring IndexedDB error during garbage collection: ",n):await Ni(n)}await this.Vr(3e5)})}}class DV{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return O.resolve(Sn.ce);const r=new NV(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(G("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(AI)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(G("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),AI):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,c,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(G("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),fa()<=Ce.DEBUG&&G("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(c-a)+`ms
	Removed ${f} documents in `+(d-c)+`ms
Total Duration: ${d-h}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function lk(t,e){return new DV(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $V{constructor(e,n){this.db=e,this.garbageCollector=lk(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return Gd(e,r)}removeReference(e,n,r){return Gd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return Gd(e,n)}br(e,n){return function(s,i){let o=!1;return ik(s).te(a=>sk(s,a,i).next(c=>(c&&(o=!0),O.resolve(!c)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const c=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,he.min()),qs(e).delete(function(f){return[0,un(f.path)]}(o))))});s.push(c)}}).next(()=>O.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return Gd(e,n)}Sr(e,n){const r=qs(e);let s,i=Sn.ce;return r.ee({index:Mv},([o,a],{path:c,sequenceNumber:d})=>{o===0?(i!==Sn.ce&&n(new ee(Vr(s)),i),i=d,s=c):i=Sn.ce}).next(()=>{i!==Sn.ce&&n(new ee(Vr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Gd(t,e){return qs(t).put(function(r,s){return{targetId:0,path:un(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ck{constructor(){this.changes=new Is(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,dt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?O.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MV{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return Hi(e).put(r)}removeEntry(e,n,r){return Hi(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],Df(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=dt.newInvalidDocument(n);return Hi(e).ee({index:Nh,range:IDBKeyRange.only(uc(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:dt.newInvalidDocument(n)};return Hi(e).ee({index:Nh,range:IDBKeyRange.only(uc(n))},(s,i)=>{r={document:this.Cr(n,i),size:Mf(i)}}).next(()=>r)}getEntries(e,n){let r=Un();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=Un(),s=new tt(ee.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,Mf(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return O.resolve();let s=new Ke(NI);n.forEach(c=>s=s.add(c));const i=IDBKeyRange.bound(uc(s.first()),uc(s.last())),o=s.getIterator();let a=o.getNext();return Hi(e).ee({index:Nh,range:i},(c,d,h)=>{const f=ee.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&NI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(uc(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),Df(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],c=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return Hi(e).J(IDBKeyRange.bound(a,c,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=Un();for(const f of d){const m=this.Cr(ee.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(Wu(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=Un();const o=jI(n,r),a=jI(n,Hn.max());return Hi(e).ee({index:QA,range:IDBKeyRange.bound(o,a,!0)},(c,d,h)=>{const f=this.Cr(ee.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new VV(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return RI(e).get(Wy).next(n=>(le(!!n,20021),n))}Dr(e,n){return RI(e).put(Wy,n)}Cr(e,n){if(n){const r=IV(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(he.min())))return r}return dt.newInvalidDocument(e)}}function uk(t){return new MV(t)}class VV extends ck{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new Is(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Ke((i,o)=>we(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const c=pI(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=Mf(c);r+=d-a.size,n.push(this.Nr.addEntry(e,i,c))}else if(r-=a.size,this.trackRemovals){const c=pI(this.Nr.serializer,o.convertToNoDocument(he.min()));n.push(this.Nr.addEntry(e,i,c))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),O.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function RI(t){return Mt(t,_u)}function Hi(t){return Mt(t,Pf)}function uc(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function jI(t,e){const n=e.documentKey.path.toArray();return[t,Df(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function NI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=we(n[i],r[i]),s)return s;return s=we(n.length,r.length),s||(s=we(n[n.length-2],r[r.length-2]),s||we(n[n.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class OV{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dk{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Bc(r.mutation,s,bn.empty(),We.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ae()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ae()){const s=Or();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=Ic();return i.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Or();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ae()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=Un();const o=Uc(),a=function(){return Uc()}();return n.forEach((c,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof Es)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Bc(h.mutation,d,h.mutation.getFieldMask(),We.now())):o.set(d.key,bn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new OV(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=Uc();let s=new tt((o,a)=>o-a),i=Ae();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let h=r.get(c)||bn.empty();h=a.applyToLocalView(d,h),r.set(c,h);const f=(s.get(a.batchId)||Ae()).add(c);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),d=c.key,h=c.value,f=AP();h.forEach(m=>{if(!i.has(m)){const _=DP(n.get(m),r.get(m));_!==null&&f.set(m,_),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return O.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return ee.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):G4(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):O.resolve(Or());let a=nl,c=i;return o.next(d=>O.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?O.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,c,d,Ae())).next(h=>({batchId:a,changes:bP(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new ee(n)).next(r=>{let s=Ic();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=Ic();return this.indexManager.getCollectionParents(e,i).next(a=>O.forEach(a,c=>{const d=function(f,m){return new Np(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,dt.newInvalidDocument(h)))});let a=Ic();return o.forEach((c,d)=>{const h=i.get(c);h!==void 0&&Bc(h.mutation,d,bn.empty(),We.now()),Wu(n,d)&&(a=a.insert(c,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LV{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return O.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Wt(s.createTime)}}(n)),O.resolve()}getNamedQuery(e,n){return O.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:ZP(s.bundledQuery),readTime:Wt(s.readTime)}}(n)),O.resolve()}}/**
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
 */class FV{constructor(){this.overlays=new tt(ee.comparator),this.qr=new Map}getOverlay(e,n){return O.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Or();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),O.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),O.resolve()}getOverlaysForCollection(e,n,r){const s=Or(),i=n.length+1,o=new ee(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return O.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new tt((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Or(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Or(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return O.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Yv(n,r));let i=this.qr.get(n);i===void 0&&(i=Ae(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class zV{constructor(){this.sessionToken=Tt.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,O.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class t0{constructor(){this.Qr=new Ke(Lt.$r),this.Ur=new Ke(Lt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new Lt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new Lt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new ee(new ze([])),r=new Lt(n,e),s=new Lt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new ee(new ze([])),r=new Lt(n,e),s=new Lt(n,e+1);let i=Ae();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new Lt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Lt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return ee.comparator(e.key,n.key)||we(e.Yr,n.Yr)}static Kr(e,n){return we(e.Yr,n.Yr)||ee.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UV{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Ke(Lt.$r)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Kv(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new Lt(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return O.resolve(o)}lookupMutationBatch(e,n){return O.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return O.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?yo:this.tr-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Lt(n,0),s=new Lt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),O.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Ke(we);return n.forEach(s=>{const i=new Lt(s,0),o=new Lt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),O.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;ee.isDocumentKey(i)||(i=i.child(""));const o=new Lt(new ee(i),0);let a=new Ke(we);return this.Zr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(c.Yr)),!0)},o),O.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){le(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return O.forEach(n.mutations,s=>{const i=new Lt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new Lt(n,0),s=this.Zr.firstAfterOrEqual(r);return O.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BV{constructor(e){this.ri=e,this.docs=function(){return new tt(ee.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return O.resolve(r?r.document.mutableCopy():dt.newInvalidDocument(n))}getEntries(e,n){let r=Un();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():dt.newInvalidDocument(s))}),O.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Un();const o=n.path,a=new ee(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:d,value:{document:h}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||Dv(BA(h),r)<=0||(s.has(h.key)||Wu(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return O.resolve(i)}getAllFromCollectionGroup(e,n,r,s){ne(9500)}ii(e,n){return O.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new WV(this)}getSize(e){return O.resolve(this.size)}}class WV extends ck{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),O.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GV{constructor(e){this.persistence=e,this.si=new Is(n=>Co(n),Uu),this.lastRemoteSnapshotVersion=he.min(),this.highestTargetId=0,this.oi=0,this._i=new t0,this.targetCount=0,this.ai=$o.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),O.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new $o(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,O.resolve()}updateTargetData(e,n){return this.Pr(n),O.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),O.waitFor(i).next(()=>s)}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return O.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),O.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),O.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),O.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return O.resolve(r)}containsKey(e,n){return O.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class n0{constructor(e,n){this.ui={},this.overlays={},this.ci=new Sn(0),this.li=!1,this.li=!0,this.hi=new zV,this.referenceDelegate=e(this),this.Pi=new GV(this),this.indexManager=new CV,this.remoteDocumentCache=function(s){return new BV(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new JP(n),this.Ii=new LV(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new FV,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new UV(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){G("MemoryPersistence","Starting transaction:",e);const s=new HV(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return O.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class HV extends GA{constructor(e){super(),this.currentSequenceNumber=e}}class Lp{constructor(e){this.persistence=e,this.Ri=new t0,this.Vi=null}static mi(e){return new Lp(e)}get fi(){if(this.Vi)return this.Vi;throw ne(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),O.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),O.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),O.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.fi,r=>{const s=ee.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,he.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return O.or([()=>O.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class Vf{constructor(e,n){this.persistence=e,this.pi=new Is(r=>un(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=lk(this,n)}static mi(e,n){return new Vf(e,n)}Ei(){}di(e){return O.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return O.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?O.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,he.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=$h(e.data.value)),n}br(e,n,r){return O.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return O.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qV{constructor(e){this.serializer=e}k(e,n,r,s){const i=new Ap("createOrUpgrade",n);r<1&&s>=1&&(function(c){c.createObjectStore(zu)}(e),function(c){c.createObjectStore(vu,{keyPath:l4}),c.createObjectStore(pr,{keyPath:W1,autoIncrement:!0}).createIndex(lo,G1,{unique:!0}),c.createObjectStore(rl)}(e),DI(e),function(c){c.createObjectStore(Xi)}(e));let o=O.resolve();return r<3&&s>=3&&(r!==0&&(function(c){c.deleteObjectStore(il),c.deleteObjectStore(sl),c.deleteObjectStore(xo)}(e),DI(e)),o=o.next(()=>function(c){const d=c.store(xo),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:he.min().toTimestamp(),targetCount:0};return d.put(kf,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(c,d){return d.store(pr).J().next(f=>{c.deleteObjectStore(pr),c.createObjectStore(pr,{keyPath:W1,autoIncrement:!0}).createIndex(lo,G1,{unique:!0});const m=d.store(pr),_=f.map(I=>m.put(I));return O.waitFor(_)})}(e,i))),o=o.next(()=>{(function(c){c.createObjectStore(ol,{keyPath:y4})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(c){c.createObjectStore(_u)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(c){c.createObjectStore(Pp,{keyPath:x4})})(e),function(c){c.createObjectStore(kp,{keyPath:v4})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(c){const d=c.createObjectStore(Cp,{keyPath:b4});d.createIndex(Hy,A4,{unique:!1}),d.createIndex(ZA,P4,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(c){const d=c.createObjectStore(Pf,{keyPath:u4});d.createIndex(Nh,d4),d.createIndex(QA,h4)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Xi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(c){c.createObjectStore(Vv,{keyPath:_4,autoIncrement:!0}).createIndex(Gy,w4,{unique:!1}),c.createObjectStore(Oc,{keyPath:I4}).createIndex(JA,E4,{unique:!1}),c.createObjectStore(Lc,{keyPath:T4}).createIndex(XA,S4,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(Oc).clear()}).next(()=>{n.objectStore(Lc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(c){c.createObjectStore(Ov,{keyPath:k4})})(e)})),r<18&&s>=18&&SA()&&(o=o.next(()=>{n.objectStore(Oc).clear()}).next(()=>{n.objectStore(Lc).clear()})),o}wi(e){let n=0;return e.store(Xi).ee((r,s)=>{n+=Mf(s)}).next(()=>{const r={byteSize:n};return e.store(_u).put(Wy,r)})}yi(e){const n=e.store(vu),r=e.store(pr);return n.J().next(s=>O.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,yo],[i.userId,i.lastAcknowledgedBatchId]);return r.J(lo,o).next(a=>O.forEach(a,c=>{le(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});const d=to(this.serializer,c);return rk(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(il),r=e.store(Xi);return e.store(xo).get(kf).next(s=>{const i=[];return r.ee((o,a)=>{const c=new ze(o),d=function(f){return[0,un(f)]}(c);i.push(n.get(d).next(h=>h?O.resolve():(f=>n.put({targetId:0,path:un(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>O.waitFor(i))})}bi(e,n){e.createObjectStore(wu,{keyPath:g4});const r=n.store(wu),s=new e0,i=o=>{if(s.add(o)){const a=o.lastSegment(),c=o.popLast();return r.put({collectionId:a,parent:un(c)})}};return n.store(Xi).ee({X:!0},(o,a)=>{const c=new ze(o);return i(c.popLast())}).next(()=>n.store(rl).ee({X:!0},([o,a,c],d)=>{const h=Vr(a);return i(h.popLast())}))}Di(e){const n=e.store(sl);return n.ee((r,s)=>{const i=Tc(s),o=XP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Xi),s=[];return r.ee((i,o)=>{const a=n.store(Pf),c=function(f){return f.document?new ee(ze.fromString(f.document.name).popFirst(5)):f.noDocument?ee.fromSegments(f.noDocument.path):f.unknownDocument?ee.fromSegments(f.unknownDocument.path):ne(36783)}(o).path.toArray(),d={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>O.waitFor(s))}Fi(e,n){const r=n.store(pr),s=uk(this.serializer),i=new n0(Lp.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(c=>{let d=a.get(c.userId)??Ae();to(this.serializer,c).keys().forEach(h=>d=d.add(h)),a.set(c.userId,d)}),O.forEach(a,(c,d)=>{const h=new on(d),f=Vp.wt(this.serializer,h),m=i.getIndexManager(h),_=Op.wt(h,this.serializer,m,i.referenceDelegate);return new dk(s,_,f,m).recalculateAndSaveOverlaysForDocumentKeys(new qy(n,Sn.ce),c).next()})})}}function DI(t){t.createObjectStore(il,{keyPath:p4}).createIndex(Mv,m4,{unique:!0}),t.createObjectStore(sl,{keyPath:"targetId"}).createIndex(YA,f4,{unique:!0}),t.createObjectStore(xo)}const Ls="IndexedDbPersistence",ng=18e5,rg=5e3,sg="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",KV="main";class r0{constructor(e,n,r,s,i,o,a,c,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!r0.v())throw new J(B.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new $V(this,s),this.$i=n+KV,this.serializer=new JP(c),this.Ui=new _i(this.$i,this.Ni,new qV(this.serializer)),this.hi=new TV,this.Pi=new jV(this.referenceDelegate,this.serializer),this.remoteDocumentCache=uk(this.serializer),this.Ii=new EV,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&It(Ls,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new J(B.FAILED_PRECONDITION,sg);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new Sn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Hd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(Di(e))return G(Ls,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return G(Ls,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return dc(e).get(ta).next(n=>O.resolve(this.es(n)))}ts(e){return Hd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,ng)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=Mt(n,ol);return r.J().next(s=>{const i=this.ss(s,ng),o=s.filter(a=>i.indexOf(a)===-1);return O.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?O.resolve(!0):dc(e).get(ta).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,rg)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new J(B.FAILED_PRECONDITION,sg);return!1}}return!(!this.networkEnabled||!this.inForeground)||Hd(e).J().next(r=>this.ss(r,rg).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&G(Ls,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[zu,ol],e=>{const n=new qy(e,Sn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Hd(e).J().next(n=>this.ss(n,ng).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Op.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new RV(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return Vp.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){G(Ls,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(c){return c===18?j4:c===17?rP:c===16?R4:c===15?Lv:c===14?nP:c===13?tP:c===12?C4:c===11?eP:void ne(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new qy(a,this.ci?this.ci.next():Sn.ce),n==="readwrite-primary"?this.Hi(o).next(c=>!!c||this.Yi(o)).next(c=>{if(!c)throw It(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new J(B.FAILED_PRECONDITION,WA);return r(o)}).next(c=>this.Xi(o).next(()=>c)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return dc(e).get(ta).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,rg)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new J(B.FAILED_PRECONDITION,sg)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return dc(e).put(ta,n)}static v(){return _i.v()}Zi(e){const n=dc(e);return n.get(ta).next(r=>this.es(r)?(G(Ls,"Releasing primary lease."),n.delete(ta)):O.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(It(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;TA()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return G(Ls,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return It(Ls,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){It("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function dc(t){return Mt(t,zu)}function Hd(t){return Mt(t,ol)}function hk(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class s0{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ae(),s=Ae();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new s0(e,n.fromCache,r,s)}}/**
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
 */class QV{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class fk{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return TA()?8:HA($t())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new QV;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(fa()<=Ce.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",pa(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),O.resolve()):(fa()<=Ce.DEBUG&&G("QueryEngine","Query:",pa(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(fa()<=Ce.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",pa(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Wn(n))):O.resolve())}ys(e,n){if(sI(n))return O.resolve(null);let r=Wn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Zy(n,null,"F"),r=Wn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ae(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.Ds(n,a);return this.Cs(n,d,o,c.readTime)?this.ys(e,Zy(n,null,"F")):this.vs(e,d,n,c)}))})))}ws(e,n,r,s){return sI(n)||s.isEqual(he.min())?O.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?O.resolve(null):(fa()<=Ce.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),pa(n)),this.vs(e,o,n,UA(s,nl)).next(a=>a))})}Ds(e,n){let r=new Ke(TP(e));return n.forEach((s,i)=>{Wu(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return fa()<=Ce.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",pa(n)),this.ps.getDocumentsMatchingQuery(e,n,Hn.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const i0="LocalStore",YV=3e8;class JV{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new tt(we),this.xs=new Is(i=>Co(i),Uu),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new dk(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function pk(t,e,n,r){return new JV(t,e,n,r)}async function mk(t,e){const n=oe(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let c=Ae();for(const d of s){o.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function XV(t,e){const n=oe(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,c,d,h){const f=d.batch,m=f.keys();let _=O.resolve();return m.forEach(I=>{_=_.next(()=>h.getEntry(c,I)).next(k=>{const P=d.docVersions.get(I);le(P!==null,48541),k.version.compareTo(P)<0&&(f.applyToRemoteDocument(k,d),k.isValidDocument()&&(k.setReadTime(d.commitVersion),h.addEntry(k)))})}),_.next(()=>a.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=Ae();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(c=c.add(a.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function gk(t){const e=oe(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function ZV(t,e){const n=oe(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let _=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?_=_.withResumeToken(Tt.EMPTY_BYTE_STRING,he.min()).withLastLimboFreeSnapshotVersion(he.min()):h.resumeToken.approximateByteSize()>0&&(_=_.withResumeToken(h.resumeToken,r)),s=s.insert(f,_),function(k,P,T){return k.resumeToken.approximateByteSize()===0||P.snapshotVersion.toMicroseconds()-k.snapshotVersion.toMicroseconds()>=YV?!0:T.addedDocuments.size+T.modifiedDocuments.size+T.removedDocuments.size>0}(m,_,h)&&a.push(n.Pi.updateTargetData(i,_))});let c=Un(),d=Ae();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(eO(i,o,e.documentUpdates).next(h=>{c=h.ks,d=h.qs})),!r.isEqual(he.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return O.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,d)).next(()=>c)}).then(i=>(n.Ms=s,i))}function eO(t,e,n){let r=Ae(),s=Ae();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Un();return n.forEach((a,c)=>{const d=i.get(a);c.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),c.isNoDocument()&&c.version.isEqual(he.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):G(i0,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",c.version)}),{ks:o,qs:s}})}function tO(t,e){const n=oe(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=yo),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function Of(t,e){const n=oe(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,O.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new ns(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function pl(t,e,n){const r=oe(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!Di(o))throw o;G(i0,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function ax(t,e,n){const r=oe(t);let s=he.min(),i=Ae();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,h){const f=oe(c),m=f.xs.get(h);return m!==void 0?O.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,Wn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(c=>{i=c})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:he.min(),n?i:Ae())).next(a=>(vk(r,EP(e),a),{documents:a,Qs:i})))}function yk(t,e){const n=oe(t),r=oe(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function xk(t,e){const n=oe(t),r=n.Os.get(e)||he.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,UA(r,nl),Number.MAX_SAFE_INTEGER)).then(s=>(vk(n,e,s),s))}function vk(t,e,n){let r=t.Os.get(e)||he.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const _k="firestore_clients";function $I(t,e){return`${_k}_${t}_${e}`}const wk="firestore_mutations";function MI(t,e,n){let r=`${wk}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const Ik="firestore_targets";function ig(t,e){return`${Ik}_${t}_${e}`}/**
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
 */const $r="SharedClientState";class Lf{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new J(s.error.code,s.error.message))),o?new Lf(e,n,s.state,i):(It($r,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Wc{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new J(r.error.code,r.error.message))),i?new Wc(e,r.state,s):(It($r,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Ff{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Gv();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=qA(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Ff(e,i):(It($r,`Failed to parse client data for instance '${e}': ${n}`),null)}}class o0{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new o0(n.clientId,n.onlineState):(It($r,`Failed to parse online state: ${e}`),null)}}class lx{constructor(){this.activeTargetIds=Gv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class og{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new tt(we),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=$I(this.persistenceKey,this.Js),this.no=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new lx),this.ro=new RegExp(`^${_k}_${o}_([^_]*)$`),this.io=new RegExp(`^${wk}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${Ik}_${o}_(\\d+)$`),this.oo=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this._o=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem($I(this.persistenceKey,r));if(s){const i=Ff.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(ig(this.persistenceKey,e));if(s){const i=Wc.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(ig(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return G($r,"READ",e,n),n}setItem(e,n){G($r,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){G($r,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(G($r,"EVENT",n.key,n.newValue),n.key===this.eo)return void It("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=Sn.ce;if(i!=null)try{const a=JSON.parse(i);le(typeof a=="number",30636,{So:i}),o=a}catch(a){It($r,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==Sn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new Lf(this.currentUser,e,n,r),i=MI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=MI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=ig(this.persistenceKey,e),i=new Wc(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Ff.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return Lf.Ws(new on(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return Wc.Ws(s,n)}uo(e){return o0.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);G($r,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(c=>{s.has(c)||o.push(c)}),s.forEach(c=>{i.has(c)||a.push(c)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Gv();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class Ek{constructor(){this.Mo=new lx,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new lx,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class nO{Oo(e){}shutdown(){}}/**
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
 */const VI="ConnectivityMonitor";class OI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){G(VI,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){G(VI,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let qd=null;function cx(){return qd===null?qd=function(){return 268435456+Math.round(2147483648*Math.random())}():qd++,"0x"+qd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ag="RestConnection",rO={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class sO{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===Cf?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=cx(),a=this.zo(e,n.toUriEncodedString());G(ag,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,s,i);const{host:d}=new URL(a),h=Al(d);return this.Jo(e,a,c,r,h).then(f=>(G(ag,`Received RPC '${e}' ${o}: `,f),f),f=>{throw gu(ag,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+kl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=rO[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iO{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sn="WebChannelConnection";class oO extends sO{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=cx();return new Promise((a,c)=>{const d=new NA;d.setWithCredentials(!0),d.listenOnce(DA.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case Ch.NO_ERROR:const f=d.getResponseJson();G(sn,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case Ch.TIMEOUT:G(sn,`RPC '${e}' ${o} timed out`),c(new J(B.DEADLINE_EXCEEDED,"Request time out"));break;case Ch.HTTP_ERROR:const m=d.getStatus();if(G(sn,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let _=d.getResponseJson();Array.isArray(_)&&(_=_[0]);const I=_==null?void 0:_.error;if(I&&I.status&&I.message){const k=function(T){const x=T.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(x)>=0?x:B.UNKNOWN}(I.status);c(new J(k,I.message))}else c(new J(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new J(B.UNAVAILABLE,"Connection failed."));break;default:ne(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{G(sn,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);G(sn,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=cx(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=VA(),a=MA(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");G(sn,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);this.I_(f);let m=!1,_=!1;const I=new iO({Yo:P=>{_?G(sn,`Not sending because RPC '${e}' stream ${s} is closed:`,P):(m||(G(sn,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),G(sn,`RPC '${e}' stream ${s} sending:`,P),f.send(P))},Zo:()=>f.close()}),k=(P,T,x)=>{P.listen(T,g=>{try{x(g)}catch(C){setTimeout(()=>{throw C},0)}})};return k(f,wc.EventType.OPEN,()=>{_||(G(sn,`RPC '${e}' stream ${s} transport opened.`),I.o_())}),k(f,wc.EventType.CLOSE,()=>{_||(_=!0,G(sn,`RPC '${e}' stream ${s} transport closed`),I.a_(),this.E_(f))}),k(f,wc.EventType.ERROR,P=>{_||(_=!0,gu(sn,`RPC '${e}' stream ${s} transport errored. Name:`,P.name,"Message:",P.message),I.a_(new J(B.UNAVAILABLE,"The operation could not be completed")))}),k(f,wc.EventType.MESSAGE,P=>{var T;if(!_){const x=P.data[0];le(!!x,16349);const g=x,C=(g==null?void 0:g.error)||((T=g[0])==null?void 0:T.error);if(C){G(sn,`RPC '${e}' stream ${s} received error:`,C);const R=C.status;let D=function(v){const b=St[v];if(b!==void 0)return VP(b)}(R),S=C.message;D===void 0&&(D=B.INTERNAL,S="Unknown error status: "+R+" with message "+C.message),_=!0,I.a_(new J(D,S)),f.close()}else G(sn,`RPC '${e}' stream ${s} received:`,x),I.u_(x)}}),k(a,$A.STAT_EVENT,P=>{P.stat===zy.PROXY?G(sn,`RPC '${e}' stream ${s} detected buffering proxy`):P.stat===zy.NOPROXY&&G(sn,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{I.__()},0),I}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function Tk(){return typeof window<"u"?window:null}function Fh(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fp(t){return new dV(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a0{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&G("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const LI="PersistentStream";class Sk{constructor(e,n,r,s,i,o,a,c){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new a0(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(It(n.toString()),It("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new J(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return G(LI,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(G(LI,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class aO extends Sk{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=mV(this.serializer,e),r=function(i){if(!("targetChange"in i))return he.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?he.min():o.readTime?Wt(o.readTime):he.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=nx(this.serializer),n.addTarget=function(i,o){let a;const c=o.target;if(a=jf(c)?{documents:GP(i,c)}:{query:HP(i,c).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=FP(i,o.resumeToken);const d=ex(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(he.min())>0){a.readTime=fl(i,o.snapshotVersion.toTimestamp());const d=ex(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=yV(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=nx(this.serializer),n.removeTarget=e,this.q_(n)}}class lO extends Sk{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return le(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,le(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){le(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=gV(e.writeResults,e.commitTime),r=Wt(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=nx(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>bu(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cO{}class uO extends cO{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new J(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,tx(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new J(B.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,tx(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new J(B.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class dO{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(It(n),this.aa=!1):G("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mo="RemoteStore";class hO{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{Bo(this)&&(G(Mo,"Restarting streams for network reachability change."),await async function(c){const d=oe(c);d.Ea.add(4),await Ku(d),d.Ra.set("Unknown"),d.Ea.delete(4),await zp(d)}(this))})}),this.Ra=new dO(r,s)}}async function zp(t){if(Bo(t))for(const e of t.da)await e(!0)}async function Ku(t){for(const e of t.da)await e(!1)}function Up(t,e){const n=oe(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),u0(n)?c0(n):Nl(n).O_()&&l0(n,e))}function ml(t,e){const n=oe(t),r=Nl(n);n.Ia.delete(e),r.O_()&&bk(n,e),n.Ia.size===0&&(r.O_()?r.L_():Bo(n)&&n.Ra.set("Unknown"))}function l0(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(he.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Nl(t).Y_(e)}function bk(t,e){t.Va.Ue(e),Nl(t).Z_(e)}function c0(t){t.Va=new aV({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),Nl(t).start(),t.Ra.ua()}function u0(t){return Bo(t)&&!Nl(t).x_()&&t.Ia.size>0}function Bo(t){return oe(t).Ea.size===0}function Ak(t){t.Va=void 0}async function fO(t){t.Ra.set("Online")}async function pO(t){t.Ia.forEach((e,n)=>{l0(t,e)})}async function mO(t,e){Ak(t),u0(t)?(t.Ra.ha(e),c0(t)):t.Ra.set("Unknown")}async function gO(t,e,n){if(t.Ra.set("Online"),e instanceof LP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){G(Mo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await zf(t,r)}else if(e instanceof Oh?t.Va.Ze(e):e instanceof OP?t.Va.st(e):t.Va.tt(e),!n.isEqual(he.min()))try{const r=await gk(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(c.resumeToken,o))}}),a.targetMismatches.forEach((c,d)=>{const h=i.Ia.get(c);if(!h)return;i.Ia.set(c,h.withResumeToken(Tt.EMPTY_BYTE_STRING,h.snapshotVersion)),bk(i,c);const f=new ns(h.target,c,d,h.sequenceNumber);l0(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){G(Mo,"Failed to raise snapshot:",r),await zf(t,r)}}async function zf(t,e,n){if(!Di(e))throw e;t.Ea.add(1),await Ku(t),t.Ra.set("Offline"),n||(n=()=>gk(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{G(Mo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await zp(t)})}function Pk(t,e){return e().catch(n=>zf(t,n,e))}async function jl(t){const e=oe(t),n=bi(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:yo;for(;yO(e);)try{const s=await tO(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,xO(e,s)}catch(s){await zf(e,s)}kk(e)&&Ck(e)}function yO(t){return Bo(t)&&t.Ta.length<10}function xO(t,e){t.Ta.push(e);const n=bi(t);n.O_()&&n.X_&&n.ea(e.mutations)}function kk(t){return Bo(t)&&!bi(t).x_()&&t.Ta.length>0}function Ck(t){bi(t).start()}async function vO(t){bi(t).ra()}async function _O(t){const e=bi(t);for(const n of t.Ta)e.ea(n.mutations)}async function wO(t,e,n){const r=t.Ta.shift(),s=Qv.from(r,e,n);await Pk(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await jl(t)}async function IO(t,e){e&&bi(t).X_&&await async function(r,s){if(function(o){return MP(o)&&o!==B.ABORTED}(s.code)){const i=r.Ta.shift();bi(r).B_(),await Pk(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await jl(r)}}(t,e),kk(t)&&Ck(t)}async function FI(t,e){const n=oe(t);n.asyncQueue.verifyOperationInProgress(),G(Mo,"RemoteStore received new credentials");const r=Bo(n);n.Ea.add(3),await Ku(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await zp(n)}async function ux(t,e){const n=oe(t);e?(n.Ea.delete(2),await zp(n)):e||(n.Ea.add(2),await Ku(n),n.Ra.set("Unknown"))}function Nl(t){return t.ma||(t.ma=function(n,r,s){const i=oe(n);return i.sa(),new aO(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:fO.bind(null,t),t_:pO.bind(null,t),r_:mO.bind(null,t),H_:gO.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),u0(t)?c0(t):t.Ra.set("Unknown")):(await t.ma.stop(),Ak(t))})),t.ma}function bi(t){return t.fa||(t.fa=function(n,r,s){const i=oe(n);return i.sa(),new lO(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:vO.bind(null,t),r_:IO.bind(null,t),ta:_O.bind(null,t),na:wO.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await jl(t)):(await t.fa.stop(),t.Ta.length>0&&(G(Mo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class d0{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new nr,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new d0(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new J(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Bp(t,e){if(It("AsyncQueue",`${e}: ${t}`),Di(t))return new J(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oa{static emptySet(e){return new Oa(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||ee.comparator(n.key,r.key):(n,r)=>ee.comparator(n.key,r.key),this.keyedMap=Ic(),this.sortedSet=new tt(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Oa)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new Oa;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zI{constructor(){this.ga=new tt(ee.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):ne(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class gl{constructor(e,n,r,s,i,o,a,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new gl(e,n,Oa.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Dp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EO{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class TO{constructor(){this.queries=UI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=oe(n),i=s.queries;s.queries=UI(),i.forEach((o,a)=>{for(const c of a.Sa)c.onError(r)})})(this,new J(B.ABORTED,"Firestore shutting down"))}}function UI(){return new Is(t=>IP(t),Dp)}async function h0(t,e){const n=oe(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new EO,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=Bp(o,`Initialization of query '${pa(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&p0(n)}async function f0(t,e){const n=oe(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function SO(t,e){const n=oe(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&p0(n)}function bO(t,e,n){const r=oe(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function p0(t){t.Ca.forEach(e=>{e.next()})}var dx,BI;(BI=dx||(dx={})).Ma="default",BI.Cache="cache";class m0{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new gl(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=gl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==dx.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rk{constructor(e){this.key=e}}class jk{constructor(e){this.key=e}}class AO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ae(),this.mutatedKeys=Ae(),this.eu=TP(e),this.tu=new Oa(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new zI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),_=Wu(this.query,f)?f:null,I=!!m&&this.mutatedKeys.has(m.key),k=!!_&&(_.hasLocalMutations||this.mutatedKeys.has(_.key)&&_.hasCommittedMutations);let P=!1;m&&_?m.data.isEqual(_.data)?I!==k&&(r.track({type:3,doc:_}),P=!0):this.su(m,_)||(r.track({type:2,doc:_}),P=!0,(c&&this.eu(_,c)>0||d&&this.eu(_,d)<0)&&(a=!0)):!m&&_?(r.track({type:0,doc:_}),P=!0):m&&!_&&(r.track({type:1,doc:m}),P=!0,(c||d)&&(a=!0)),P&&(_?(o=o.add(_),i=k?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(_,I){const k=P=>{switch(P){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return ne(20277,{Rt:P})}};return k(_)-k(I)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],c=this.Xa.size===0&&this.current&&!s?1:0,d=c!==this.Za;return this.Za=c,o.length!==0||d?{snapshot:new gl(this.query,e.tu,i,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new zI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ae(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new jk(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new Rk(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ae();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return gl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const Dl="SyncEngine";class PO{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class kO{constructor(e){this.key=e,this.hu=!1}}class CO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new Is(a=>IP(a),Dp),this.Iu=new Map,this.Eu=new Set,this.du=new tt(ee.comparator),this.Au=new Map,this.Ru=new t0,this.Vu={},this.mu=new Map,this.fu=$o.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function RO(t,e,n=!0){const r=Wp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await Nk(r,e,n,!0),s}async function jO(t,e){const n=Wp(t);await Nk(n,e,!0,!1)}async function Nk(t,e,n,r){const s=await Of(t.localStore,Wn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await g0(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&Up(t.remoteStore,s),a}async function g0(t,e,n,r,s){t.pu=(f,m,_)=>async function(k,P,T,x){let g=P.view.ru(T);g.Cs&&(g=await ax(k.localStore,P.query,!1).then(({documents:S})=>P.view.ru(S,g)));const C=x&&x.targetChanges.get(P.targetId),R=x&&x.targetMismatches.get(P.targetId)!=null,D=P.view.applyChanges(g,k.isPrimaryClient,C,R);return hx(k,P.targetId,D.au),D.snapshot}(t,f,m,_);const i=await ax(t.localStore,e,!0),o=new AO(e,i.Qs),a=o.ru(i.documents),c=qu.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,c);hx(t,n,d.au);const h=new PO(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function NO(t,e,n){const r=oe(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!Dp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await pl(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&ml(r.remoteStore,s.targetId),yl(r,s.targetId)}).catch(Ni)):(yl(r,s.targetId),await pl(r.localStore,s.targetId,!0))}async function DO(t,e){const n=oe(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),ml(n.remoteStore,r.targetId))}async function $O(t,e,n){const r=_0(t);try{const s=await function(o,a){const c=oe(o),d=We.now(),h=a.reduce((_,I)=>_.add(I.key),Ae());let f,m;return c.persistence.runTransaction("Locally write mutations","readwrite",_=>{let I=Un(),k=Ae();return c.Ns.getEntries(_,h).next(P=>{I=P,I.forEach((T,x)=>{x.isValidDocument()||(k=k.add(T))})}).next(()=>c.localDocuments.getOverlayedDocuments(_,I)).next(P=>{f=P;const T=[];for(const x of a){const g=rV(x,f.get(x.key).overlayedDocument);g!=null&&T.push(new Es(x.key,g,fP(g.value.mapValue),pt.exists(!0)))}return c.mutationQueue.addMutationBatch(_,d,T,a)}).next(P=>{m=P;const T=P.applyToLocalDocumentSet(f,k);return c.documentOverlayCache.saveOverlays(_,P.batchId,T)})}).then(()=>({batchId:m.batchId,changes:bP(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,c){let d=o.Vu[o.currentUser.toKey()];d||(d=new tt(we)),d=d.insert(a,c),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Mi(r,s.changes),await jl(r.remoteStore)}catch(s){const i=Bp(s,"Failed to persist write");n.reject(i)}}async function Dk(t,e){const n=oe(t);try{const r=await ZV(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(le(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?le(o.hu,14607):s.removedDocuments.size>0&&(le(o.hu,42227),o.hu=!1))}),await Mi(n,r,e)}catch(r){await Ni(r)}}function WI(t,e,n){const r=oe(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const c=oe(o);c.onlineState=a;let d=!1;c.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&p0(c)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function MO(t,e,n){const r=oe(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new tt(ee.comparator);o=o.insert(i,dt.newNoDocument(i,he.min()));const a=Ae().add(i),c=new Hu(he.min(),new Map,new tt(we),o,a);await Dk(r,c),r.du=r.du.remove(i),r.Au.delete(e),v0(r)}else await pl(r.localStore,e,!1).then(()=>yl(r,e,n)).catch(Ni)}async function VO(t,e){const n=oe(t),r=e.batch.batchId;try{const s=await XV(n.localStore,e);x0(n,r,null),y0(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Mi(n,s)}catch(s){await Ni(s)}}async function OO(t,e,n){const r=oe(t);try{const s=await function(o,a){const c=oe(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return c.mutationQueue.lookupMutationBatch(d,a).next(f=>(le(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(d,f))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>c.localDocuments.getDocuments(d,h))})}(r.localStore,e);x0(r,e,n),y0(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Mi(r,s)}catch(s){await Ni(s)}}function y0(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function x0(t,e,n){const r=oe(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function yl(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||$k(t,r)})}function $k(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(ml(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),v0(t))}function hx(t,e,n){for(const r of n)r instanceof Rk?(t.Ru.addReference(r.key,e),LO(t,r)):r instanceof jk?(G(Dl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||$k(t,r.key)):ne(19791,{wu:r})}function LO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(G(Dl,"New document in limbo: "+n),t.Eu.add(r),v0(t))}function v0(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new ee(ze.fromString(e)),r=t.fu.next();t.Au.set(r,new kO(n)),t.du=t.du.insert(n,r),Up(t.remoteStore,new ns(Wn(Bu(n.path)),r,"TargetPurposeLimboResolution",Sn.ce))}}async function Mi(t,e,n){const r=oe(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,c)=>{o.push(r.pu(c,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(d){s.push(d);const f=s0.As(c.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(c,d){const h=oe(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>O.forEach(d,m=>O.forEach(m.Es,_=>h.persistence.referenceDelegate.addReference(f,m.targetId,_)).next(()=>O.forEach(m.ds,_=>h.persistence.referenceDelegate.removeReference(f,m.targetId,_)))))}catch(f){if(!Di(f))throw f;G(i0,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const _=h.Ms.get(m),I=_.snapshotVersion,k=_.withLastLimboFreeSnapshotVersion(I);h.Ms=h.Ms.insert(m,k)}}}(r.localStore,i))}async function FO(t,e){const n=oe(t);if(!n.currentUser.isEqual(e)){G(Dl,"User change. New user:",e.toKey());const r=await mk(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(c=>{c.reject(new J(B.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Mi(n,r.Ls)}}function zO(t,e){const n=oe(t),r=n.Au.get(e);if(r&&r.hu)return Ae().add(r.key);{let s=Ae();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function UO(t,e){const n=oe(t),r=await ax(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&hx(n,e.targetId,s.au),s}async function BO(t,e){const n=oe(t);return xk(n.localStore,e).then(r=>Mi(n,r))}async function WO(t,e,n,r){const s=oe(t),i=await function(a,c){const d=oe(a),h=oe(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,c).next(m=>m?d.localDocuments.getDocuments(f,m):O.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await jl(s.remoteStore):n==="acknowledged"||n==="rejected"?(x0(s,e,r||null),y0(s,e),function(a,c){oe(oe(a).mutationQueue).ir(c)}(s.localStore,e)):ne(6720,"Unknown batchState",{Su:n}),await Mi(s,i)):G(Dl,"Cannot apply mutation batch with id: "+e)}async function GO(t,e){const n=oe(t);if(Wp(n),_0(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await GI(n,r.toArray());n.gu=!0,await ux(n.remoteStore,!0);for(const i of s)Up(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(yl(n,o),pl(n.localStore,o,!0))),ml(n.remoteStore,o)}),await s,await GI(n,r),function(o){const a=oe(o);a.Au.forEach((c,d)=>{ml(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new tt(ee.comparator)}(n),n.gu=!1,await ux(n.remoteStore,!1)}}async function GI(t,e,n){const r=oe(t),s=[],i=[];for(const o of e){let a;const c=r.Iu.get(o);if(c&&c.length!==0){a=await Of(r.localStore,Wn(c[0]));for(const d of c){const h=r.Tu.get(d),f=await UO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await yk(r.localStore,o);a=await Of(r.localStore,d),await g0(r,Mk(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function Mk(t){return wP(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function HO(t){return function(n){return oe(oe(n).persistence).Ts()}(oe(t).localStore)}async function qO(t,e,n,r){const s=oe(t);if(s.gu)return void G(Dl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await xk(s.localStore,EP(i[0])),a=Hu.createSynthesizedRemoteEventForCurrentChange(e,n==="current",Tt.EMPTY_BYTE_STRING);await Mi(s,o,a);break}case"rejected":await pl(s.localStore,e,!0),yl(s,e,r);break;default:ne(64155,n)}}async function KO(t,e,n){const r=Wp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){G(Dl,"Adding an already active target "+s);continue}const i=await yk(r.localStore,s),o=await Of(r.localStore,i);await g0(r,Mk(i),o.targetId,!1,o.resumeToken),Up(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await pl(r.localStore,s,!1).then(()=>{ml(r.remoteStore,s),yl(r,s)}).catch(Ni)}}function Wp(t){const e=oe(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=Dk.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=zO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=MO.bind(null,e),e.Pu.H_=SO.bind(null,e.eventManager),e.Pu.yu=bO.bind(null,e.eventManager),e}function _0(t){const e=oe(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=VO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=OO.bind(null,e),e}class Au{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Fp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return pk(this.persistence,new fk,e.initialUser,this.serializer)}Cu(e){return new n0(Lp.mi,this.serializer)}Du(e){return new Ek}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Au.provider={build:()=>new Au};class QO extends Au{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){le(this.persistence.referenceDelegate instanceof Vf,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new ak(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new n0(r=>Vf.mi(r,n),this.serializer)}}class Vk extends Au{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await _0(this.xu.syncEngine),await jl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return pk(this.persistence,new fk,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new ak(r,e.asyncQueue,n)}Mu(e,n){const r=new o4(n,this.persistence);return new i4(e.asyncQueue,r)}Cu(e){const n=hk(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?an.withCacheSize(this.cacheSizeBytes):an.DEFAULT;return new r0(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,Tk(),Fh(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new Ek}}class YO extends Vk{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof og&&(this.sharedClientState.syncEngine={Co:WO.bind(null,n),vo:qO.bind(null,n),Fo:KO.bind(null,n),Ts:HO.bind(null,n),Do:BO.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await GO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=Tk();if(!og.v(n))throw new J(B.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=hk(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new og(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class Pu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>WI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=FO.bind(null,this.syncEngine),await ux(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new TO}()}createDatastore(e){const n=Fp(e.databaseInfo.databaseId),r=function(i){return new oO(i)}(e.databaseInfo);return function(i,o,a,c){return new uO(i,o,a,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new hO(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>WI(this.syncEngine,n,0),function(){return OI.v()?new OI:new nO}())}createSyncEngine(e,n){return function(s,i,o,a,c,d,h){const f=new CO(s,i,o,a,c,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=oe(s);G(Mo,"RemoteStore shutting down."),i.Ea.add(5),await Ku(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}Pu.provider={build:()=>new Pu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class w0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):It("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new J(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=oe(s),a={documents:i.map(f=>Su(o.serializer,f))},c=await o.Ho("BatchGetDocuments",o.serializer.databaseId,ze.emptyPath(),a,i.length),d=new Map;c.forEach(f=>{const m=pV(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());le(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new Rl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=ee.fromPath(r);this.mutations.push(new qv(s,this.precondition(s)))}),await async function(r,s){const i=oe(r),o={writes:s.map(a=>bu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,ze.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw ne(50498,{Gu:e.constructor.name});n=he.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new J(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(he.min())?pt.exists(!1):pt.updateTime(n):pt.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(he.min()))throw new J(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return pt.updateTime(n)}return pt.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class XO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new a0(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new JO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Fu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!MP(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ai="FirestoreClient";class ZO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=on.UNAUTHENTICATED,this.clientId=jv.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{G(Ai,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(G(Ai,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new nr;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Bp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function lg(t,e){t.asyncQueue.verifyOperationInProgress(),G(Ai,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await mk(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function HI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await Ok(t);G(Ai,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>FI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>FI(e.remoteStore,s)),t._onlineComponents=e}async function Ok(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){G(Ai,"Using user provided OfflineComponentProvider");try{await lg(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===B.FAILED_PRECONDITION||s.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;gu("Error using user provided cache. Falling back to memory cache: "+n),await lg(t,new Au)}}else G(Ai,"Using default OfflineComponentProvider"),await lg(t,new QO(void 0));return t._offlineComponents}async function I0(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(G(Ai,"Using user provided OnlineComponentProvider"),await HI(t,t._uninitializedComponentsProvider._online)):(G(Ai,"Using default OnlineComponentProvider"),await HI(t,new Pu))),t._onlineComponents}function eL(t){return Ok(t).then(e=>e.localStore)}function tL(t){return I0(t).then(e=>e.syncEngine)}function nL(t){return I0(t).then(e=>e.datastore)}async function Uf(t){const e=await I0(t),n=e.eventManager;return n.onListen=RO.bind(null,e.syncEngine),n.onUnlisten=NO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=jO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=DO.bind(null,e.syncEngine),n}function rL(t,e){const n=new nr;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=oe(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new J(B.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const c=Bp(a,`Failed to get document '${i} from cache`);o.reject(c)}}(await eL(t),e,n)),n.promise}function sL(t,e,n={}){const r=new nr;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new w0({next:m=>{h.Nu(),o.enqueueAndForget(()=>f0(i,f));const _=m.docs.has(a);!_&&m.fromCache?d.reject(new J(B.UNAVAILABLE,"Failed to get document because the client is offline.")):_&&m.fromCache&&c&&c.source==="server"?d.reject(new J(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new m0(Bu(a.path),h,{includeMetadataChanges:!0,qa:!0});return h0(i,f)}(await Uf(t),t.asyncQueue,e,n,r)),r.promise}function iL(t,e,n={}){const r=new nr;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new w0({next:m=>{h.Nu(),o.enqueueAndForget(()=>f0(i,f)),m.fromCache&&c.source==="server"?d.reject(new J(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new m0(a,h,{includeMetadataChanges:!0,qa:!0});return h0(i,f)}(await Uf(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function Lk(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qI=new Map;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oL="firestore.googleapis.com",KI=!0;class QI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new J(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=oL,this.ssl=KI}else this.host=e.host,this.ssl=e.ssl??KI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=nk;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ok)throw new J(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}n4("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Lk(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new J(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new J(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new J(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class E0{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new QI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new J(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new J(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new QI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new qM;switch(r.type){case"firstParty":return new YM(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new J(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=qI.get(n);r&&(G("ComponentProvider","Removing Datastore"),qI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qu{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Qu(this.firestore,e,this._query)}}class mt{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new wi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new mt(this.firestore,e,this._key)}toJSON(){return{type:mt._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Lu(n,mt._jsonSchema))return new mt(e,r||null,new ee(ze.fromString(n.referencePath)))}}mt._jsonSchemaVersion="firestore/documentReference/1.0",mt._jsonSchema={type:Ct("string",mt._jsonSchemaVersion),referencePath:Ct("string")};class wi extends Qu{constructor(e,n,r){super(e,n,Bu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new mt(this.firestore,null,new ee(e))}withConverter(e){return new wi(this.firestore,e,this._path)}}function ti(t,e,...n){if(t=_t(t),FA("collection","path",e),t instanceof E0){const r=ze.fromString(e,...n);return L1(r),new wi(t,null,r)}{if(!(t instanceof mt||t instanceof wi))throw new J(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(ze.fromString(e,...n));return L1(r),new wi(t.firestore,null,r)}}function He(t,e,...n){if(t=_t(t),arguments.length===1&&(e=jv.newId()),FA("doc","path",e),t instanceof E0){const r=ze.fromString(e,...n);return O1(r),new mt(t,null,new ee(r))}{if(!(t instanceof mt||t instanceof wi))throw new J(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(ze.fromString(e,...n));return O1(r),new mt(t.firestore,t instanceof wi?t.converter:null,new ee(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YI="AsyncQueue";class JI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new a0(this,"async_queue_retry"),this._c=()=>{const r=Fh();r&&G(YI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=Fh();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=Fh();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new nr;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!Di(e))throw e;G(YI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,It("INTERNAL UNHANDLED ERROR: ",XI(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=d0.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&ne(47125,{Pc:XI(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function XI(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function ZI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class Tr extends E0{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new JI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new JI(e),this._firestoreClient=void 0,await e}}}function aL(t,e,n){n||(n=Cf);const r=Cv(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(ps(i,e))return s;throw new J(B.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new J(B.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<ok)throw new J(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&Al(e.host)&&IA(e.host),r.initialize({options:e,instanceIdentifier:n})}function Wo(t){if(t._terminated)throw new J(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||lL(t),t._firestoreClient}function lL(t){var r,s,i;const e=t._freezeSettings(),n=function(a,c,d,h){return new D4(a,c,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,Lk(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new ZO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const c=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(c),_online:c}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Fn(Tt.fromBase64String(e))}catch(n){throw new J(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Fn(Tt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:Fn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Lu(e,Fn._jsonSchema))return Fn.fromBase64String(e.bytes)}}Fn._jsonSchemaVersion="firestore/bytes/1.0",Fn._jsonSchema={type:Ct("string",Fn._jsonSchemaVersion),bytes:Ct("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $l{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new J(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new ft(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Go{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new J(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new J(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return we(this._lat,e._lat)||we(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:Br._jsonSchemaVersion}}static fromJSON(e){if(Lu(e,Br._jsonSchema))return new Br(e.latitude,e.longitude)}}Br._jsonSchemaVersion="firestore/geoPoint/1.0",Br._jsonSchema={type:Ct("string",Br._jsonSchemaVersion),latitude:Ct("number"),longitude:Ct("number")};/**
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
 */class Wr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Wr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Lu(e,Wr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Wr(e.vectorValues);throw new J(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Wr._jsonSchemaVersion="firestore/vectorValue/1.0",Wr._jsonSchema={type:Ct("string",Wr._jsonSchemaVersion),vectorValues:Ct("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const cL=/^__.*__$/;class uL{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Es(e,this.data,this.fieldMask,n,this.fieldTransforms):new Cl(e,this.data,n,this.fieldTransforms)}}class Fk{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new Es(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function zk(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw ne(40011,{Ac:t})}}class Gp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Gp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Bf(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(zk(this.Ac)&&cL.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class dL{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Fp(e)}Cc(e,n,r,s=!1){return new Gp({Ac:e,methodName:n,Dc:r,path:ft.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Hp(t){const e=t._freezeSettings(),n=Fp(t._databaseId);return new dL(t._databaseId,!!e.ignoreUndefinedProperties,n)}function T0(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);R0("Data must be an object, but it was:",o,r);const a=Bk(r,o);let c,d;if(i.merge)c=new bn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=fx(e,f,n);if(!o.contains(m))throw new J(B.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);Gk(h,m)||h.push(m)}c=new bn(h),d=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,d=o.fieldTransforms;return new uL(new Jt(a),c,d)}class Yu extends Go{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Yu}}function Uk(t,e,n){return new Gp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class S0 extends Go{_toFieldTransform(e){return new Gu(e.path,new dl)}isEqual(e){return e instanceof S0}}class b0 extends Go{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=Uk(this,e,!0),r=this.vc.map(i=>Ml(i,n)),s=new Ro(r);return new Gu(e.path,s)}isEqual(e){return e instanceof b0&&ps(this.vc,e.vc)}}class A0 extends Go{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=Uk(this,e,!0),r=this.vc.map(i=>Ml(i,n)),s=new jo(r);return new Gu(e.path,s)}isEqual(e){return e instanceof A0&&ps(this.vc,e.vc)}}class P0 extends Go{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new hl(e.serializer,kP(e.serializer,this.Fc));return new Gu(e.path,n)}isEqual(e){return e instanceof P0&&this.Fc===e.Fc}}function k0(t,e,n,r){const s=t.Cc(1,e,n);R0("Data must be an object, but it was:",s,r);const i=[],o=Jt.empty();$i(r,(c,d)=>{const h=j0(e,c,n);d=_t(d);const f=s.yc(h);if(d instanceof Yu)i.push(h);else{const m=Ml(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new bn(i);return new Fk(o,a,s.fieldTransforms)}function C0(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[fx(e,r,n)],c=[s];if(i.length%2!=0)throw new J(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(fx(e,i[m])),c.push(i[m+1]);const d=[],h=Jt.empty();for(let m=a.length-1;m>=0;--m)if(!Gk(d,a[m])){const _=a[m];let I=c[m];I=_t(I);const k=o.yc(_);if(I instanceof Yu)d.push(_);else{const P=Ml(I,k);P!=null&&(d.push(_),h.set(_,P))}}const f=new bn(d);return new Fk(h,f,o.fieldTransforms)}function Ml(t,e){if(Wk(t=_t(t)))return R0("Unsupported field value:",e,t),Bk(t,e);if(t instanceof Go)return function(r,s){if(!zk(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let c=Ml(a,s.wc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=_t(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return kP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=We.fromDate(r);return{timestampValue:fl(s.serializer,i)}}if(r instanceof We){const i=new We(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:fl(s.serializer,i)}}if(r instanceof Br)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Fn)return{bytesValue:FP(s.serializer,r._byteString)};if(r instanceof mt){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:Xv(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Wr)return function(o,a){return{mapValue:{fields:{[zv]:{stringValue:Uv},[al]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Hv(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${Nv(r)}`)}(t,e)}function Bk(t,e){const n={};return sP(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):$i(t,(r,s)=>{const i=Ml(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function Wk(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof We||t instanceof Br||t instanceof Fn||t instanceof mt||t instanceof Go||t instanceof Wr)}function R0(t,e,n){if(!Wk(n)||!zA(n)){const r=Nv(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function fx(t,e,n){if((e=_t(e))instanceof $l)return e._internalPath;if(typeof e=="string")return j0(t,e);throw Bf("Field path arguments must be of type string or ",t,!1,void 0,n)}const hL=new RegExp("[~\\*/\\[\\]]");function j0(t,e,n){if(e.search(hL)>=0)throw Bf(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new $l(...e.split("."))._internalPath}catch{throw Bf(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Bf(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new J(B.INVALID_ARGUMENT,a+t+c)}function Gk(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new mt(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new fL(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(Hk("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class fL extends Wf{data(){return super.data()}}function Hk(t,e){return typeof e=="string"?j0(t,e):e instanceof $l?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qk(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new J(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Kk{convertValue(e,n="none"){switch(Ti(e)){case 0:return null;case 1:return e.booleanValue;case 2:return ct(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(ys(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw ne(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return $i(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[al].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>ct(o.doubleValue));return new Wr(n)}convertGeoPoint(e){return new Br(ct(e.latitude),ct(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=Rp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(Iu(e));default:return null}}convertTimestamp(e){const n=gs(e);return new We(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=ze.fromString(e);le(YP(r),9688,{name:e});const s=new ko(r.get(1),r.get(3)),i=new ee(r.popFirst(5));return s.isEqual(n)||It(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N0(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class pL extends Kk{constructor(e){super(),this.firestore=e}convertBytes(e){return new Fn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new mt(this.firestore,null,n)}}class co{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class as extends Wf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new zh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(Hk("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new J(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=as._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}as._jsonSchemaVersion="firestore/documentSnapshot/1.0",as._jsonSchema={type:Ct("string",as._jsonSchemaVersion),bundleSource:Ct("string","DocumentSnapshot"),bundleName:Ct("string"),bundle:Ct("string")};class zh extends as{data(e={}){return super.data(e)}}class vo{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new co(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new zh(this._firestore,this._userDataWriter,r.key,r,new co(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new J(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const c=new zh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new co(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const c=new zh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new co(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:mL(a.type),doc:c,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new J(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=vo._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=jv.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function mL(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return ne(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gL(t){t=cn(t,mt);const e=cn(t.firestore,Tr);return sL(Wo(e),t._key).then(n=>Qk(e,t,n))}vo._jsonSchemaVersion="firestore/querySnapshot/1.0",vo._jsonSchema={type:Ct("string",vo._jsonSchemaVersion),bundleSource:Ct("string","QuerySnapshot"),bundleName:Ct("string"),bundle:Ct("string")};class Ju extends Kk{constructor(e){super(),this.firestore=e}convertBytes(e){return new Fn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new mt(this.firestore,null,n)}}function yL(t){t=cn(t,mt);const e=cn(t.firestore,Tr),n=Wo(e),r=new Ju(e);return rL(n,t._key).then(s=>new as(e,r,t._key,s,new co(s!==null&&s.hasLocalMutations,!0),t.converter))}function xL(t){t=cn(t,Qu);const e=cn(t.firestore,Tr),n=Wo(e),r=new Ju(e);return qk(t._query),iL(n,t._query).then(s=>new vo(e,r,t,s))}function mr(t,e,n){t=cn(t,mt);const r=cn(t.firestore,Tr),s=N0(t.converter,e,n);return qp(r,[T0(Hp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,pt.none())])}function Yn(t,e,n,...r){t=cn(t,mt);const s=cn(t.firestore,Tr),i=Hp(s);let o;return o=typeof(e=_t(e))=="string"||e instanceof $l?C0(i,"updateDoc",t._key,e,n,r):k0(i,"updateDoc",t._key,e),qp(s,[o.toMutation(t._key,pt.exists(!0))])}function Ra(t){return qp(cn(t.firestore,Tr),[new Rl(t._key,pt.none())])}function Lr(t,...e){var c,d,h;t=_t(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||ZI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(ZI(e[r])){const f=e[r];e[r]=(c=f.next)==null?void 0:c.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof mt)o=cn(t.firestore,Tr),a=Bu(t._key.path),i={next:f=>{e[r]&&e[r](Qk(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=cn(t,Qu);o=cn(f.firestore,Tr),a=f._query;const m=new Ju(o);i={next:_=>{e[r]&&e[r](new vo(o,m,f,_))},error:e[r+1],complete:e[r+2]},qk(t._query)}return function(m,_,I,k){const P=new w0(k),T=new m0(_,P,I);return m.asyncQueue.enqueueAndForget(async()=>h0(await Uf(m),T)),()=>{P.Nu(),m.asyncQueue.enqueueAndForget(async()=>f0(await Uf(m),T))}}(Wo(o),a,s,i)}function qp(t,e){return function(r,s){const i=new nr;return r.asyncQueue.enqueueAndForget(async()=>$O(await tL(r),s,i)),i.promise}(Wo(t),e)}function Qk(t,e,n){const r=n.docs.get(e._key),s=new Ju(t);return new as(t,s,e._key,r,new co(n.hasPendingWrites,n.fromCache),e.converter)}class vL{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=EL(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function _L(t){return new vL(t)}class wL{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Pu.provider,this._offlineComponentProvider={build:n=>new Vk(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class IL{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=Pu.provider,this._offlineComponentProvider={build:n=>new YO(n,e==null?void 0:e.cacheSizeBytes)}}}function EL(t){return new wL(t==null?void 0:t.forceOwnership)}function TL(){return new IL}/**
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
 */const SL={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bL{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Hp(e)}set(e,n,r){this._verifyNotCommitted();const s=ni(e,this._firestore),i=N0(s.converter,n,r),o=T0(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,pt.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=ni(e,this._firestore);let o;return o=typeof(n=_t(n))=="string"||n instanceof $l?C0(this._dataReader,"WriteBatch.update",i._key,n,r,s):k0(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,pt.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=ni(e,this._firestore);return this._mutations=this._mutations.concat(new Rl(n._key,pt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new J(B.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function ni(t,e){if((t=_t(t)).firestore!==e)throw new J(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=Hp(e)}get(e){const n=ni(e,this._firestore),r=new pL(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return ne(24041);const i=s[0];if(i.isFoundDocument())return new Wf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new Wf(this._firestore,r,n._key,null,n.converter);throw ne(18433,{doc:i})})}set(e,n,r){const s=ni(e,this._firestore),i=N0(s.converter,n,r),o=T0(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=ni(e,this._firestore);let o;return o=typeof(n=_t(n))=="string"||n instanceof $l?C0(this._dataReader,"Transaction.update",i._key,n,r,s):k0(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=ni(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class PL extends AL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=ni(e,this._firestore),r=new Ju(this._firestore);return super.get(e).then(s=>new as(this._firestore,r,n._key,s._document,new co(!1,!1),n.converter))}}function kL(t,e,n){t=cn(t,Tr);const r={...SL,...n};return function(i){if(i.maxAttempts<1)throw new J(B.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const c=new nr;return i.asyncQueue.enqueueAndForget(async()=>{const d=await nL(i);new XO(i.asyncQueue,d,a,o,c).ju()}),c.promise}(Wo(t),s=>e(new PL(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CL(){return new Yu("deleteField")}function RL(){return new S0("serverTimestamp")}function Kd(...t){return new b0("arrayUnion",t)}function cg(...t){return new A0("arrayRemove",t)}function eE(t){return new P0("increment",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gf(t){return Wo(t=cn(t,Tr)),new bL(t,e=>qp(t,e))}(function(e,n=!0){(function(s){kl=s})(Pl),el(new Ao("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new Tr(new KM(r.getProvider("auth-internal")),new JM(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new J(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ko(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),xi(D1,$1,e),xi(D1,$1,"esm2020")})();var jL="firebase",NL="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */xi(jL,NL,"app");function Yk(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const DL=Yk,Jk=new Vu("auth","Firebase",Yk());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hf=new Pv("@firebase/auth");function $L(t,...e){Hf.logLevel<=Ce.WARN&&Hf.warn(`Auth (${Pl}): ${t}`,...e)}function Uh(t,...e){Hf.logLevel<=Ce.ERROR&&Hf.error(`Auth (${Pl}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function or(t,...e){throw $0(t,...e)}function Ir(t,...e){return $0(t,...e)}function D0(t,e,n){const r={...DL(),[e]:n};return new Vu("auth","Firebase",r).create(e,{appName:t.name})}function ls(t){return D0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function ML(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&or(t,"argument-error"),D0(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function $0(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return Jk.create(t,...e)}function ve(t,e,...n){if(!t)throw $0(e,...n)}function rs(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Uh(e),new Error(e)}function xs(t,e){t||rs(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function px(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function VL(){return tE()==="http:"||tE()==="https:"}function tE(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function OL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(VL()||b$()||"connection"in navigator)?navigator.onLine:!0}function LL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xu{constructor(e,n){this.shortDelay=e,this.longDelay=n,xs(n>e,"Short delay should be less than long delay!"),this.isMobile=T$()||A$()}get(){return OL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function M0(t,e){xs(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xk{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;rs("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;rs("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;rs("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FL={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zL=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],UL=new Xu(3e4,6e4);function Ts(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function qr(t,e,n,r,s={}){return Zk(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Ou({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...i};return S$()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&Al(t.emulatorConfig.host)&&(d.credentials="include"),Xk.fetch()(await eC(t,t.config.apiHost,n,a),d)})}async function Zk(t,e,n){t._canInitEmulator=!1;const r={...FL,...e};try{const s=new WL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Qd(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,d]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw Qd(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw Qd(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw Qd(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw D0(t,h,d);or(t,h)}}catch(s){if(s instanceof ws)throw s;or(t,"network-request-failed",{message:String(s)})}}async function Zu(t,e,n,r,s={}){const i=await qr(t,e,n,r,s);return"mfaPendingCredential"in i&&or(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function eC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?M0(t.config,s):`${t.config.apiScheme}://${s}`;return zL.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function BL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class WL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Ir(this.auth,"network-request-failed")),UL.get())})}}function Qd(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Ir(t,e,r);return s.customData._tokenResponse=n,s}function nE(t){return t!==void 0&&t.enterprise!==void 0}class GL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return BL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function HL(t,e){return qr(t,"GET","/v2/recaptchaConfig",Ts(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qL(t,e){return qr(t,"POST","/v1/accounts:delete",e)}async function qf(t,e){return qr(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gc(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function KL(t,e=!1){const n=_t(t),r=await n.getIdToken(e),s=V0(r);ve(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:Gc(ug(s.auth_time)),issuedAtTime:Gc(ug(s.iat)),expirationTime:Gc(ug(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function ug(t){return Number(t)*1e3}function V0(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Uh("JWT malformed, contained fewer than 3 sections"),null;try{const s=xA(n);return s?JSON.parse(s):(Uh("Failed to decode base64 JWT payload"),null)}catch(s){return Uh("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function rE(t){const e=V0(t);return ve(e,"internal-error"),ve(typeof e.exp<"u","internal-error"),ve(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function xl(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ws&&QL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function QL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YL{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){if(e){const n=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),n}else{this.errorBackoff=3e4;const r=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,r)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mx{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Gc(this.lastLoginAt),this.creationTime=Gc(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Kf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await xl(t,qf(e,{idToken:n}));ve(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?tC(s.providerUserInfo):[],o=XL(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new mx(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function JL(t){const e=_t(t);await Kf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function XL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function tC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ZL(t,e){const n=await Zk(t,{},async()=>{const r=Ou({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await eC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&Al(t.emulatorConfig.host)&&(c.credentials="include"),Xk.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function e6(t,e){return qr(t,"POST","/v2/accounts:revokeToken",Ts(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class La{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){ve(e.idToken,"internal-error"),ve(typeof e.idToken<"u","internal-error"),ve(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):rE(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){ve(e.length!==0,"internal-error");const n=rE(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(ve(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await ZL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new La;return r&&(ve(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(ve(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ve(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new La,this.toJSON())}_performRefresh(){return rs("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fs(t,e){ve(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class xr{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new YL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new mx(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await xl(this,this.stsTokenManager.getToken(this.auth,e));return ve(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return KL(this,e)}reload(){return JL(this)}_assign(e){this!==e&&(ve(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new xr({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){ve(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Kf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Ln(this.auth.app))return Promise.reject(ls(this.auth));const e=await this.getIdToken();return await xl(this,qL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:_,providerData:I,stsTokenManager:k}=n;ve(f&&k,e,"internal-error");const P=La.fromJSON(this.name,k);ve(typeof f=="string",e,"internal-error"),Fs(r,e.name),Fs(s,e.name),ve(typeof m=="boolean",e,"internal-error"),ve(typeof _=="boolean",e,"internal-error"),Fs(i,e.name),Fs(o,e.name),Fs(a,e.name),Fs(c,e.name),Fs(d,e.name),Fs(h,e.name);const T=new xr({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:_,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:P,createdAt:d,lastLoginAt:h});return I&&Array.isArray(I)&&(T.providerData=I.map(x=>({...x}))),c&&(T._redirectEventId=c),T}static async _fromIdTokenResponse(e,n,r=!1){const s=new La;s.updateFromServerResponse(n);const i=new xr({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Kf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];ve(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?tC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new La;a.updateFromIdToken(r);const c=new xr({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new mx(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,d),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const sE=new Map;function ss(t){xs(t instanceof Function,"Expected a class definition");let e=sE.get(t);return e?(xs(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,sE.set(t,e),e)}/**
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
 */class nC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}nC.type="NONE";const iE=nC;/**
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
 */function Bh(t,e,n){return`firebase:${t}:${e}:${n}`}class Fa{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Bh(this.userKey,s.apiKey,i),this.fullPersistenceKey=Bh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await qf(this.auth,{idToken:e}).catch(()=>{});return n?xr._fromGetAccountInfoResponse(this.auth,n,e):null}return xr._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Fa(ss(iE),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||ss(iE);const o=Bh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await qf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await xr._fromGetAccountInfoResponse(e,m,h)}else f=xr._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const c=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Fa(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Fa(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function oE(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(oC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(rC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(lC(e))return"Blackberry";if(cC(e))return"Webos";if(sC(e))return"Safari";if((e.includes("chrome/")||iC(e))&&!e.includes("edge/"))return"Chrome";if(aC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function rC(t=$t()){return/firefox\//i.test(t)}function sC(t=$t()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function iC(t=$t()){return/crios\//i.test(t)}function oC(t=$t()){return/iemobile/i.test(t)}function aC(t=$t()){return/android/i.test(t)}function lC(t=$t()){return/blackberry/i.test(t)}function cC(t=$t()){return/webos/i.test(t)}function O0(t=$t()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function t6(t=$t()){var e;return O0(t)&&!!((e=window.navigator)!=null&&e.standalone)}function n6(){return P$()&&document.documentMode===10}function uC(t=$t()){return O0(t)||aC(t)||cC(t)||lC(t)||/windows phone/i.test(t)||oC(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dC(t,e=[]){let n;switch(t){case"Browser":n=oE($t());break;case"Worker":n=`${oE($t())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Pl}/${r}`}/**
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
 */class r6{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const c=e(i);o(c)}catch(c){a(c)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function s6(t,e={}){return qr(t,"GET","/v2/passwordPolicy",Ts(t,e))}/**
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
 */const i6=6;class o6{constructor(e){var r;const n=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=n.minPasswordLength??i6,n.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=n.maxPasswordLength),n.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=n.containsLowercaseCharacter),n.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=n.containsUppercaseCharacter),n.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=n.containsNumericCharacter),n.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=n.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=((r=e.allowedNonAlphanumericCharacters)==null?void 0:r.join(""))??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const n={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,n),this.validatePasswordCharacterOptions(e,n),n.isValid&&(n.isValid=n.meetsMinPasswordLength??!0),n.isValid&&(n.isValid=n.meetsMaxPasswordLength??!0),n.isValid&&(n.isValid=n.containsLowercaseLetter??!0),n.isValid&&(n.isValid=n.containsUppercaseLetter??!0),n.isValid&&(n.isValid=n.containsNumericCharacter??!0),n.isValid&&(n.isValid=n.containsNonAlphanumericCharacter??!0),n}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class a6{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new aE(this),this.idTokenSubscription=new aE(this),this.beforeStateQueue=new r6(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Jk,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=ss(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Fa.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await qf(this,{idToken:e}),r=await xr._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(Ln(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return ve(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Kf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=LL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Ln(this.app))return Promise.reject(ls(this));const n=e?_t(e):null;return n&&ve(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&ve(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Ln(this.app)?Promise.reject(ls(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Ln(this.app)?Promise.reject(ls(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(ss(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await s6(this),n=new o6(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Vu("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await e6(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&ss(e)||this._popupRedirectResolver;ve(n,this,"argument-error"),this.redirectPersistenceManager=await Fa.create(this,[ss(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(ve(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ve(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=dC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(Ln(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&$L(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function Ss(t){return _t(t)}class aE{constructor(e){this.auth=e,this.observer=null,this.addObserver=D$(n=>this.observer=n)}get next(){return ve(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Kp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function l6(t){Kp=t}function hC(t){return Kp.loadJS(t)}function c6(){return Kp.recaptchaEnterpriseScript}function u6(){return Kp.gapiScript}function d6(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class h6{constructor(){this.enterprise=new f6}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class f6{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const p6="recaptcha-enterprise",fC="NO_RECAPTCHA";class m6{constructor(e){this.type=p6,this.auth=Ss(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{HL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new GL(c);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;nE(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(fC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new h6().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&nE(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=c6();c.length!==0&&(c+=a),hC(c).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function lE(t,e,n,r=!1,s=!1){const i=new m6(t);let o;if(s)o=fC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function Qf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await lE(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await lE(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function g6(t,e){const n=Cv(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(ps(i,e??{}))return s;or(s,"already-initialized")}return n.initialize({options:e})}function y6(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(ss);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function x6(t,e,n){const r=Ss(t);ve(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=pC(e),{host:o,port:a}=v6(e),c=a===null?"":`:${a}`,d={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){ve(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),ve(ps(d,r.config.emulator)&&ps(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,Al(o)?(IA(`${i}//${o}${c}`),E$("Auth",!0)):_6()}function pC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function v6(t){const e=pC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:cE(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:cE(o)}}}function cE(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function _6(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L0{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return rs("not implemented")}_getIdTokenResponse(e){return rs("not implemented")}_linkToIdToken(e,n){return rs("not implemented")}_getReauthenticationResolver(e){return rs("not implemented")}}async function w6(t,e){return qr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function I6(t,e){return Zu(t,"POST","/v1/accounts:signInWithPassword",Ts(t,e))}async function E6(t,e){return qr(t,"POST","/v1/accounts:sendOobCode",Ts(t,e))}async function T6(t,e){return E6(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S6(t,e){return Zu(t,"POST","/v1/accounts:signInWithEmailLink",Ts(t,e))}async function b6(t,e){return Zu(t,"POST","/v1/accounts:signInWithEmailLink",Ts(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ku extends L0{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new ku(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new ku(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qf(e,n,"signInWithPassword",I6);case"emailLink":return S6(e,{email:this._email,oobCode:this._password});default:or(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Qf(e,r,"signUpPassword",w6);case"emailLink":return b6(e,{idToken:n,email:this._email,oobCode:this._password});default:or(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function za(t,e){return Zu(t,"POST","/v1/accounts:signInWithIdp",Ts(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const A6="http://localhost";class Vo extends L0{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Vo(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):or("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Vo(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return za(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,za(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,za(e,n)}buildRequest(){const e={requestUri:A6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Ou(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function P6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function k6(t){const e=vc(_c(t)).link,n=e?vc(_c(e)).deep_link_id:null,r=vc(_c(t)).deep_link_id;return(r?vc(_c(r)).link:null)||r||n||e||t}class F0{constructor(e){const n=vc(_c(e)),r=n.apiKey??null,s=n.oobCode??null,i=P6(n.mode??null);ve(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=k6(e);try{return new F0(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vl{constructor(){this.providerId=Vl.PROVIDER_ID}static credential(e,n){return ku._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=F0.parseLink(n);return ve(r,"argument-error"),ku._fromEmailAndCode(e,r.code,r.tenantId)}}Vl.PROVIDER_ID="password";Vl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Vl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z0{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class ed extends z0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ks extends ed{constructor(){super("facebook.com")}static credential(e){return Vo._fromParams({providerId:Ks.PROVIDER_ID,signInMethod:Ks.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Ks.credentialFromTaggedObject(e)}static credentialFromError(e){return Ks.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Ks.credential(e.oauthAccessToken)}catch{return null}}}Ks.FACEBOOK_SIGN_IN_METHOD="facebook.com";Ks.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xr extends ed{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Vo._fromParams({providerId:Xr.PROVIDER_ID,signInMethod:Xr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Xr.credentialFromTaggedObject(e)}static credentialFromError(e){return Xr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Xr.credential(n,r)}catch{return null}}}Xr.GOOGLE_SIGN_IN_METHOD="google.com";Xr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qs extends ed{constructor(){super("github.com")}static credential(e){return Vo._fromParams({providerId:Qs.PROVIDER_ID,signInMethod:Qs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Qs.credentialFromTaggedObject(e)}static credentialFromError(e){return Qs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Qs.credential(e.oauthAccessToken)}catch{return null}}}Qs.GITHUB_SIGN_IN_METHOD="github.com";Qs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ys extends ed{constructor(){super("twitter.com")}static credential(e,n){return Vo._fromParams({providerId:Ys.PROVIDER_ID,signInMethod:Ys.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Ys.credentialFromTaggedObject(e)}static credentialFromError(e){return Ys.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Ys.credential(n,r)}catch{return null}}}Ys.TWITTER_SIGN_IN_METHOD="twitter.com";Ys.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function C6(t,e){return Zu(t,"POST","/v1/accounts:signUp",Ts(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oo{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await xr._fromIdTokenResponse(e,r,s),o=uE(r);return new Oo({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=uE(r);return new Oo({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function uE(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yf extends ws{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Yf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Yf(e,n,r,s)}}function mC(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Yf._fromErrorAndOperation(t,i,e,r):i})}async function R6(t,e,n=!1){const r=await xl(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Oo._forOperation(t,"link",r)}/**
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
 */async function j6(t,e,n=!1){const{auth:r}=t;if(Ln(r.app))return Promise.reject(ls(r));const s="reauthenticate";try{const i=await xl(t,mC(r,s,e,t),n);ve(i.idToken,r,"internal-error");const o=V0(i.idToken);ve(o,r,"internal-error");const{sub:a}=o;return ve(t.uid===a,r,"user-mismatch"),Oo._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&or(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function gC(t,e,n=!1){if(Ln(t.app))return Promise.reject(ls(t));const r="signIn",s=await mC(t,r,e),i=await Oo._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function N6(t,e){return gC(Ss(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function yC(t){const e=Ss(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function D6(t,e,n){const r=Ss(t);await Qf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",T6)}async function $6(t,e,n){if(Ln(t.app))return Promise.reject(ls(t));const r=Ss(t),o=await Qf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",C6).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&yC(t),c}),a=await Oo._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function M6(t,e,n){return Ln(t.app)?Promise.reject(ls(t)):N6(_t(t),Vl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&yC(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function V6(t,e){return qr(t,"POST","/v1/accounts:update",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function O6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=_t(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await xl(r,V6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:c})=>c==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function L6(t,e,n,r){return _t(t).onIdTokenChanged(e,n,r)}function F6(t,e,n){return _t(t).beforeAuthStateChanged(e,n)}function z6(t,e,n,r){return _t(t).onAuthStateChanged(e,n,r)}function U6(t){return _t(t).signOut()}const Jf="__sak";/**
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
 */class xC{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Jf,"1"),this.storage.removeItem(Jf),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B6=1e3,W6=10;class vC extends xC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=uC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);n6()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,W6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},B6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}vC.type="LOCAL";const G6=vC;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _C extends xC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}_C.type="SESSION";const wC=_C;/**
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
 */function H6(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Qp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Qp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),c=await H6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Qp.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U0(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class q6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const d=U0("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Gr(){return window}function K6(t){Gr().location.href=t}/**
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
 */function IC(){return typeof Gr().WorkerGlobalScope<"u"&&typeof Gr().importScripts=="function"}async function Q6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Y6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function J6(){return IC()?self:null}/**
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
 */const EC="firebaseLocalStorageDb",X6=1,Xf="firebaseLocalStorage",TC="fbase_key";class td{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Yp(t,e){return t.transaction([Xf],e?"readwrite":"readonly").objectStore(Xf)}function Z6(){const t=indexedDB.deleteDatabase(EC);return new td(t).toPromise()}function gx(){const t=indexedDB.open(EC,X6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Xf,{keyPath:TC})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Xf)?e(r):(r.close(),await Z6(),e(await gx()))})})}async function dE(t,e,n){const r=Yp(t,!0).put({[TC]:e,value:n});return new td(r).toPromise()}async function e5(t,e){const n=Yp(t,!1).get(e),r=await new td(n).toPromise();return r===void 0?null:r.value}function hE(t,e){const n=Yp(t,!0).delete(e);return new td(n).toPromise()}const t5=800,n5=3;class SC{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await gx(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>n5)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return IC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Qp._getInstance(J6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await Q6(),!this.activeServiceWorker)return;this.sender=new q6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Y6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await gx();return await dE(e,Jf,"1"),await hE(e,Jf),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>dE(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>e5(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>hE(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Yp(s,!1).getAll();return new td(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),t5)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}SC.type="LOCAL";const r5=SC;new Xu(3e4,6e4);/**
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
 */function bC(t,e){return e?ss(e):(ve(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class B0 extends L0{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return za(e,this._buildIdpRequest())}_linkToIdToken(e,n){return za(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return za(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function s5(t){return gC(t.auth,new B0(t),t.bypassAuthState)}function i5(t){const{auth:e,user:n}=t;return ve(n,e,"internal-error"),j6(n,new B0(t),t.bypassAuthState)}async function o5(t){const{auth:e,user:n}=t;return ve(n,e,"internal-error"),R6(n,new B0(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AC{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return s5;case"linkViaPopup":case"linkViaRedirect":return o5;case"reauthViaPopup":case"reauthViaRedirect":return i5;default:or(this.auth,"internal-error")}}resolve(e){xs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){xs(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const a5=new Xu(2e3,1e4);async function l5(t,e,n){if(Ln(t.app))return Promise.reject(Ir(t,"operation-not-supported-in-this-environment"));const r=Ss(t);ML(t,e,z0);const s=bC(r,n);return new uo(r,"signInViaPopup",e,s).executeNotNull()}class uo extends AC{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,uo.currentPopupAction&&uo.currentPopupAction.cancel(),uo.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ve(e,this.auth,"internal-error"),e}async onExecution(){xs(this.filter.length===1,"Popup operations only handle one event");const e=U0();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Ir(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(Ir(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,uo.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Ir(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,a5.get())};e()}}uo.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const c5="pendingRedirect",Wh=new Map;class u5 extends AC{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Wh.get(this.auth._key());if(!e){try{const r=await d5(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Wh.set(this.auth._key(),e)}return this.bypassAuthState||Wh.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function d5(t,e){const n=p5(e),r=f5(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function h5(t,e){Wh.set(t._key(),e)}function f5(t){return ss(t._redirectPersistence)}function p5(t){return Bh(c5,t.config.apiKey,t.name)}async function m5(t,e,n=!1){if(Ln(t.app))return Promise.reject(ls(t));const r=Ss(t),s=bC(r,e),o=await new u5(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const g5=10*60*1e3;class y5{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!x5(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!PC(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(Ir(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=g5&&this.cachedEventUids.clear(),this.cachedEventUids.has(fE(e))}saveEventToCache(e){this.cachedEventUids.add(fE(e)),this.lastProcessedEventTime=Date.now()}}function fE(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function PC({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function x5(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return PC(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function v5(t,e={}){return qr(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _5=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,w5=/^https?/;async function I5(t){if(t.config.emulator)return;const{authorizedDomains:e}=await v5(t);for(const n of e)try{if(E5(n))return}catch{}or(t,"unauthorized-domain")}function E5(t){const e=px(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!w5.test(n))return!1;if(_5.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const T5=new Xu(3e4,6e4);function pE(){const t=Gr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function S5(t){return new Promise((e,n)=>{var s,i,o;function r(){pE(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{pE(),n(Ir(t,"network-request-failed"))},timeout:T5.get()})}if((i=(s=Gr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Gr().gapi)!=null&&o.load)r();else{const a=d6("iframefcb");return Gr()[a]=()=>{gapi.load?r():n(Ir(t,"network-request-failed"))},hC(`${u6()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Gh=null,e})}let Gh=null;function b5(t){return Gh=Gh||S5(t),Gh}/**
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
 */const A5=new Xu(5e3,15e3),P5="__/auth/iframe",k5="emulator/auth/iframe",C5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},R5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function j5(t){const e=t.config;ve(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?M0(e,k5):`https://${t.config.authDomain}/${P5}`,r={apiKey:e.apiKey,appName:t.name,v:Pl},s=R5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Ou(r).slice(1)}`}async function N5(t){const e=await b5(t),n=Gr().gapi;return ve(n,t,"internal-error"),e.open({where:document.body,url:j5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:C5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Ir(t,"network-request-failed"),a=Gr().setTimeout(()=>{i(o)},A5.get());function c(){Gr().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const D5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},$5=500,M5=600,V5="_blank",O5="http://localhost";class mE{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function L5(t,e,n,r=$5,s=M5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...D5,width:r.toString(),height:s.toString(),top:i,left:o},d=$t().toLowerCase();n&&(a=iC(d)?V5:n),rC(d)&&(e=e||O5,c.scrollbars="yes");const h=Object.entries(c).reduce((m,[_,I])=>`${m}${_}=${I},`,"");if(t6(d)&&a!=="_self")return F5(e||"",a),new mE(null);const f=window.open(e||"",a,h);ve(f,t,"popup-blocked");try{f.focus()}catch{}return new mE(f)}function F5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const z5="__/auth/handler",U5="emulator/auth/handler",B5=encodeURIComponent("fac");async function gE(t,e,n,r,s,i){ve(t.config.authDomain,t,"auth-domain-config-required"),ve(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Pl,eventId:s};if(e instanceof z0){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",N$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof ed){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const c=await t._getAppCheckToken(),d=c?`#${B5}=${encodeURIComponent(c)}`:"";return`${W5(t)}?${Ou(a).slice(1)}${d}`}function W5({config:t}){return t.emulator?M0(t,U5):`https://${t.authDomain}/${z5}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dg="webStorageSupport";class G5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=wC,this._completeRedirectFn=m5,this._overrideRedirectResult=h5}async _openPopup(e,n,r,s){var o;xs((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await gE(e,n,r,px(),s);return L5(e,i,U0())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await gE(e,n,r,px(),s);return K6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(xs(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await N5(e),r=new y5(e);return n.register("authEvent",s=>(ve(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(dg,{type:dg},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[dg];i!==void 0&&n(!!i),or(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=I5(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return uC()||sC()||O0()}}const H5=G5;var yE="@firebase/auth",xE="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class q5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){ve(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function K5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function Q5(t){el(new Ao("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;ve(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:dC(t)},d=new a6(r,s,i,c);return y6(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),el(new Ao("auth-internal",e=>{const n=Ss(e.getProvider("auth").getImmediate());return(r=>new q5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),xi(yE,xE,K5(t)),xi(yE,xE,"esm2020")}/**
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
 */const Y5=5*60,J5=wA("authIdTokenMaxAge")||Y5;let vE=null;const X5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>J5)return;const s=n==null?void 0:n.token;vE!==s&&(vE=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Z5(t=$M()){const e=Cv(t,"auth");if(e.isInitialized())return e.getImmediate();const n=g6(t,{popupRedirectResolver:H5,persistence:[r5,G6,wC]}),r=wA("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=X5(i.toString());F6(n,o,()=>o(n.currentUser)),L6(n,a=>o(a))}}const s=v$("auth");return s&&x6(n,`http://${s}`),n}function e3(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}l6({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=Ir("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",e3().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});Q5("Browser");const yx={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},kC=kA(yx),Ee=aL(kC,{ignoreUndefinedProperties:!0,localCache:_L({tabManager:TL()})}),aa=Z5(kC),bs=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),Ol=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),W0=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},G0=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=W0(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},CC=(t,e)=>t>e?"W":t<e?"L":"D",Jp=t=>t==="W"?3:t==="D"?1:0,Ll=t=>{const e=[];return bs(t).forEach(n=>{Ol(n.matches).forEach(r=>{const{team1:s,team2:i}=G0(n,r),o=(a,c)=>{const d=c?r.score1:r.score2,h=c?r.score2:r.score1,f=c?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:c?r.team1Id:r.team2Id,opponentTeamId:c?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:CC(d,h),teammates:f.filter(m=>m!==a),opponents:c?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},H0=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const c=i,d=CC(o,a);c.matchesPlayed++,c.goalsFor+=o,c.goalsAgainst+=a,c.goalDifference=c.goalsFor-c.goalsAgainst,c.points+=Jp(d),d==="W"?c.wins++:d==="L"?c.losses++:c.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Yd=t=>Math.round(t*100)/100,t3=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),RC=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,t3(s)));const r=new Map;return Ll(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=Jp(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const c=n.get(o.assistPlayerId);c&&c.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Yd(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Yd(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Yd(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Yd(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},Xp=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return Ll([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=Jp(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},n3=t=>{const[e]=Xp(t);return e&&e.mvpScore>0?e.playerId:void 0},jC=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},_E={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},wE=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,NC=(t,e)=>Ol(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),r3=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=NC(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=wE(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[c,d]=n.filter(([h,f])=>!o.has(wE(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:c,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},s3=(t,e,n,r=s=>s)=>n==="round-robin"?r3(t,e):i3(t,e,r),IE=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},i3=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=NC(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=IE(r,s.team1Id),h=IE(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},c=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:c,reason:o}},Hh=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),o3=(t,e)=>Math.floor(Hh(t,e)/6e4)+1,hg=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},a3=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),l3=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),c3=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Ws=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,bt={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},u3=[{name:"Зелені",hex:bt.green},{name:"Сині",hex:bt.blue},{name:"Червоні",hex:bt.red},{name:"Жовті",hex:bt.yellow}],d3={"#4caf50":bt.green,"#22c55e":bt.green,"#10b981":bt.green,"#2196f3":bt.blue,"#3b82f6":bt.blue,"#06b6d4":bt.blue,"#f44336":bt.red,"#ef4444":bt.red,"#f59e0b":bt.yellow,"#ffeb3b":bt.yellow},h3=[[/зелен/i,bt.green],[/син|блак/i,bt.blue],[/червон/i,bt.red],[/жовт/i,bt.yellow]],f3=(t,e)=>{const n=h3.find(([r])=>r.test(t));return n?n[1]:d3[e==null?void 0:e.toLowerCase()]??e},Yt=1e3,EE=10,p3=40,m3=24,DC=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),g3=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},TE=t=>t.reduce((e,n)=>e+n,0)/t.length,$C=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:Yt,matches:0,provisional:!0,lastChange:0,peak:Yt}),e[a]),s=()=>{const a=Object.values(e);return a.length?TE(a.map(c=>c.rating)):Yt};let i=0;const o={};return bs(t).forEach(a=>{const c=new Map,d=i;Ol(a.matches).forEach(h=>{const{team1:f,team2:m}=G0(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(R=>{c.has(R)||c.set(R,r(R).rating)});const _=s(),I=R=>R.length?TE(R.map(D=>r(D).rating)):_,k=I(f),P=I(m),T=h.score1>h.score2?1:h.score1<h.score2?0:.5,g=g3(h.score1-h.score2)*(T-DC(k,P)),C=(R,D)=>{const S=r(R),w=S.matches<EE?p3:m3;S.rating+=w*D,S.matches++,S.provisional=S.matches<EE};f.forEach(R=>C(R,g)),m.forEach(R=>C(R,-g))}),c.size!==0&&(i=Yt-s(),c.forEach((h,f)=>{const m=r(f),_=m.rating+i;m.lastChange=_-(h+d),o[f]=Math.max(o[f]??Yt,_),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:_})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??Yt,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(c=>c.rating=Math.round(c.rating))),{ratings:e,history:n}},SE=()=>({matches:0,wins:0,draws:0,losses:0}),bE=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,yr=t=>t.matches===0?0:t.wins/t.matches,MC=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:SE(),against:SE()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return Ll(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},VC=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},q0=(t,e)=>yr(e)-yr(t)||bE(e)-bE(t)||e.matches-t.matches,OC=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>q0(s.together,i.together))},y3=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>q0(s.against,i.against))},LC=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>q0(r.record,s.record))},K0={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів у лізі",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів у лізі",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів у лізі",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів у лізі",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів у лізі",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів у лізі",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів у лізі",description:"Зіграно 100 матчів",repeatable:!1}},x3=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],v3=t=>{const e=[],n=bs(t),r=new Map,s=c=>(r.has(c)||r.set(c,{goals:0,assists:0,matches:0}),r.get(c)),i=new Map,o=new Map,a=new Map;return Ll(n).forEach(c=>{a.has(c.gameDay.id)||a.set(c.gameDay.id,[]),a.get(c.gameDay.id).push(c)}),n.forEach(c=>{const d={gameDayId:c.id,date:c.date},h=new Map,f=I=>{h.has(I)||h.set(I,{...s(I)})},m=new Map;Ol(c.matches).forEach(I=>{const k=new Map;I.goals.forEach(P=>{f(P.playerId),s(P.playerId).goals++,k.set(P.playerId,(k.get(P.playerId)||0)+1),P.assistPlayerId&&(f(P.assistPlayerId),s(P.assistPlayerId).assists++,m.set(P.assistPlayerId,(m.get(P.assistPlayerId)||0)+1))}),k.forEach((P,T)=>{P>=4?e.push({...d,achievementId:"poker",playerId:T,matchId:I.id}):P===3&&e.push({...d,achievementId:"hat-trick",playerId:T,matchId:I.id})})});const _=a.get(c.id)||[];if(_.forEach(I=>{f(I.playerId),s(I.playerId).matches++;const k=I.result==="W"?(i.get(I.playerId)||0)+1:0;i.set(I.playerId,k),k>0&&k%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:I.playerId,matchId:I.match.id})}),m.forEach((I,k)=>{I>=3&&e.push({...d,achievementId:"playmaker",playerId:k})}),c.matches.length>0){const I=new Set(_.map(P=>P.playerId));new Set([...o.keys(),...I]).forEach(P=>{const T=I.has(P)?(o.get(P)||0)+1:0;o.set(P,T),T>0&&T%5===0&&e.push({...d,achievementId:"iron-man",playerId:P})})}c.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:c.mvpPlayerId}),h.forEach((I,k)=>{const P=s(k);x3.forEach(T=>{I[T.kind]<T.at&&P[T.kind]>=T.at&&e.push({...d,achievementId:T.id,playerId:k})})})}),e},_3=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:K0[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},w3=async t=>{const e=`https://firestore.googleapis.com/v1/projects/${yx.projectId}`,n=new Map;let r="";do{const s=`${e}/databases/(default)/documents/${t}?pageSize=300&mask.fieldPaths=__name__&key=${yx.apiKey}`+(r?`&pageToken=${encodeURIComponent(r)}`:""),i=await fetch(s);if(!i.ok)throw new Error(`createTime fetch failed: ${i.status}`);const o=await i.json();for(const a of o.documents??[])n.set(a.name.split("/").pop(),Date.parse(a.createTime));r=o.nextPageToken??""}while(r);return n},I3=async(t,e,n)=>{if(n.length===0)return 0;const r=await w3(e),s=Gf(t);let i=0;for(const o of n){const a=r.get(o);a&&(s.set(He(t,e,o),{createdAt:a},{merge:!0}),i++)}return i&&await s.commit(),i},FC=M.createContext(void 0),E3=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},AE=async(t,e)=>{var i;const n=He(Ee,"users",t.uid);if((await gL(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await mr(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},T3=({children:t})=>{const[e,n]=M.useState(null),[r,s]=M.useState(null),[i,o]=M.useState(!1),[a,c]=M.useState(null),[d,h]=M.useState(null),[f,m]=M.useState(!0);M.useEffect(()=>{let R,D;const S=z6(aa,async w=>{if(R==null||R(),D==null||D(),m(!0),!w){n(null),s(null),o(!1),m(!1);return}n({uid:w.uid,email:w.email});try{await AE(w)}catch(N){console.error("Error creating user profile:",N)}let v=!1,b=!1;const E=()=>v&&b&&m(!1);R=Lr(He(Ee,"admins",w.uid),N=>{o(N.exists()),v=!0,E()},N=>{console.error("Error checking admin status:",N),o(!1),v=!0,E()}),D=Lr(He(Ee,"users",w.uid),N=>{s(N.exists()?{uid:N.id,...N.data()}:null),b=!0,E()},N=>{console.error("Error loading profile:",N),b=!0,E()})});return()=>{S(),R==null||R(),D==null||D()}},[]);const _=async R=>{c(null),h(null);try{return await R(),!0}catch(D){const S=E3(D);return S&&c(S),!1}},C={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(R,D)=>_(()=>M6(aa,R,D)),signUp:(R,D,S)=>_(async()=>{const w=await $6(aa,R,D);await O6(w.user,{displayName:S}),await AE(w.user,S)}),signInWithGoogle:()=>_(()=>l5(aa,new Xr)),resetPassword:async R=>{const D=await _(()=>D6(aa,R));return D&&h("Лист для відновлення пароля надіслано на пошту"),D},updateDisplayName:async R=>{e&&await mr(He(Ee,"users",e.uid),{displayName:R.trim().slice(0,60)},{merge:!0})},signOut:async()=>{c(null);try{await U6(aa)}catch(R){console.error("Sign out error:",R)}},error:a,info:d,clearError:()=>{c(null),h(null)}};return l.jsx(FC.Provider,{value:C,children:t})},ar=()=>{const t=M.useContext(FC);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},zC=M.createContext(void 0),PE="futsal-league:season",S3=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Hc=()=>typeof navigator<"u"&&navigator.onLine===!1,kE=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},rt=async(t,e)=>{if(Hc()){e().catch(n=>kE(t,n));return}try{await e()}catch(n){throw kE(t,n),n}},b3=async(t,e)=>{const n=He(Ee,"gameDays",t);if(Hc()){const r=await yL(n),s={id:r.id,...r.data()};return Yn(n,e(s))}return kL(Ee,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},A3=({children:t})=>{const[e,n]=M.useState([]),[r,s]=M.useState([]),[i,o]=M.useState([]),[a,c]=M.useState([]),[d,h]=M.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=M.useState(()=>{try{return localStorage.getItem(PE)??""}catch{return""}}),_=H=>{m(H);try{localStorage.setItem(PE,H)}catch{}},[I,k]=M.useState(!1),[P,T]=M.useState(()=>!Hc());M.useEffect(()=>{const H=()=>T(!Hc());return window.addEventListener("online",H),window.addEventListener("offline",H),()=>{window.removeEventListener("online",H),window.removeEventListener("offline",H)}},[]),M.useEffect(()=>{const H=Ie=>h(je=>je[Ie]?je:{...je,[Ie]:!0}),me=Ie=>je=>{console.error(`Firebase ${Ie} error:`,je),k(!1),H(Ie)},Ge=Lr(ti(Ee,"teams"),{includeMetadataChanges:!0},Ie=>{const je=Ie.empty?S3:Ie.docs.map(Ht=>({id:Ht.id,...Ht.data()}));n(je.map(Ht=>({...Ht,color:f3(Ht.name,Ht.color)}))),k(!Ie.metadata.fromCache),H("teams")},me("teams")),Qe=Lr(ti(Ee,"players"),Ie=>{s(Ie.docs.map(je=>({id:je.id,...je.data()}))),H("players")},me("players")),Ze=Lr(ti(Ee,"gameDays"),Ie=>{o(Ie.docs.map(je=>({id:je.id,...je.data()}))),H("gameDays")},me("gameDays")),Le=Lr(ti(Ee,"seasons"),Ie=>{c(Ie.docs.map(je=>({id:je.id,...je.data()})).sort((je,Ht)=>je.startDate<Ht.startDate?1:-1)),H("seasons")},me("seasons"));return()=>{Ge(),Qe(),Ze(),Le()}},[]);const x=!(d.teams&&d.players&&d.gameDays&&d.seasons),{isAdmin:g}=ar(),C=d.players?r.filter(H=>!H.createdAt).map(H=>H.id).join(","):"";M.useEffect(()=>{!g||!C||Hc()||I3(Ee,"players",C.split(",")).catch(H=>console.error("createdAt backfill failed:",H))},[g,C]),M.useEffect(()=>{d.seasons&&f&&!a.some(H=>H.id===f)&&m("")},[d.seasons,a,f]);const R=H=>rt("додавання команди",()=>mr(He(Ee,"teams",Ws()),{name:H.name,color:H.color})),D=async(H,me)=>{const{id:Ge,...Qe}={...e.find(Ze=>Ze.id===H),...me};await rt("оновлення команди",()=>mr(He(Ee,"teams",H),Qe,{merge:!0}))},S=H=>rt("видалення команди",()=>Ra(He(Ee,"teams",H))),w=H=>rt("додавання гравця",()=>mr(He(Ee,"players",Ws()),{name:H.name,createdAt:Date.now()})),v=(H,me)=>rt("оновлення гравця",()=>{const{id:Ge,...Qe}=me;return mr(He(Ee,"players",H),Qe,{merge:!0})}),b=H=>rt("видалення гравця",()=>Ra(He(Ee,"players",H))),E=async H=>{const me=Ws();return await rt("створення ігрового дня",()=>mr(He(Ee,"gameDays",me),H)),{...H,id:me}},N=(H,me)=>{const{id:Ge,...Qe}=me;return!Qe.playerTeamAssignments&&!Qe.matches?rt("оновлення ігрового дня",()=>Yn(He(Ee,"gameDays",H),Qe)):rt("оновлення ігрового дня",()=>b3(H,Ze=>{const{id:Le,...Ie}=me;return Ie.playerTeamAssignments&&(Ie.playerTeamAssignments=Ie.playerTeamAssignments.map(je=>{const Ht=Ze.playerTeamAssignments.find(Ho=>Ho.playerId===je.playerId);return Ht&&Ht.teamId===je.teamId?Ht:je})),Ie}))},A=H=>rt("видалення ігрового дня",()=>Ra(He(Ee,"gameDays",H))),Z=H=>i.find(me=>me.id===H),fe=H=>rt("зміна активного дня",()=>{const me=Gf(Ee);return i.forEach(Ge=>me.update(He(Ee,"gameDays",Ge.id),{isActive:Ge.id===H})),me.commit()}),ue=()=>i.find(H=>H.isActive),De=(H,me)=>rt("додавання матчу",()=>Yn(He(Ee,"gameDays",H),{matches:Kd({...me,id:Ws(),gameDayId:H})})),V=(H,me,Ge,Qe)=>{const Ze=He(Ee,"gameDays",H),Le=Gf(Ee);return Le.update(Ze,{[me]:cg(Ge)}),Le.update(Ze,{[me]:Kd(Qe)}),Le.commit()},W=(H,me,Ge)=>{var Ze;const Qe=(Ze=i.find(Le=>Le.id===H))==null?void 0:Ze.matches.find(Le=>Le.id===me);return Qe?rt("оновлення матчу",()=>V(H,"matches",Qe,{...Qe,...Ge})):Promise.resolve()},q=(H,me)=>{var Qe;const Ge=(Qe=i.find(Ze=>Ze.id===H))==null?void 0:Qe.matches.find(Ze=>Ze.id===me);return Ge?rt("видалення матчу",()=>Yn(He(Ee,"gameDays",H),{matches:cg(Ge)})):Promise.resolve()},te=H=>He(Ee,"gameDays",H),ce={start:(H,me)=>rt("початок матчу",()=>Yn(te(H),{liveMatch:me})),addGoal:(H,me,Ge)=>rt("гол",()=>Yn(te(H),{"liveMatch.goals":Kd(me),[`liveMatch.score${Ge}`]:eE(1)})),removeGoal:(H,me,Ge)=>rt("скасування голу",()=>Yn(te(H),{"liveMatch.goals":cg(me),[`liveMatch.score${Ge}`]:eE(-1)})),pause:(H,me)=>rt("пауза",()=>Yn(te(H),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":me})),resume:(H,me)=>rt("продовження",()=>Yn(te(H),{"liveMatch.runningSince":me})),finish:(H,me)=>rt("завершення матчу",()=>Yn(te(H),{matches:Kd(l3(me,Ws(),H)),liveMatch:null})),cancel:H=>rt("скасування матчу",()=>Yn(te(H),{liveMatch:null}))},be=(H,me,Ge,Qe)=>{var Ie;const Ze=(Ie=i.find(je=>je.id===H))==null?void 0:Ie.playerTeamAssignments.find(je=>je.playerId===me);if(!Ze)return Promise.resolve();const Le={...Ze,teamId:Qe,transfers:[...Ze.transfers||[],{fromTeamId:Ge,toTeamId:Qe,timestamp:Date.now()}]};return rt("трансфер",()=>V(H,"playerTeamAssignments",Ze,Le))},$e=H=>rt("створення сезону",()=>mr(He(Ee,"seasons",Ws()),H)),Q=(H,me)=>rt("оновлення сезону",()=>mr(He(Ee,"seasons",H),me)),z=H=>rt("видалення сезону",()=>Ra(He(Ee,"seasons",H))),pe=M.useMemo(()=>RC(r,i),[r,i]),Me=M.useMemo(()=>MC(i),[i]),Je=M.useMemo(()=>$C(i),[i]),Y=M.useMemo(()=>v3(i),[i]),Oe={isLoading:x,isFirebaseConnected:I&&P,teams:e,addTeam:R,updateTeam:D,deleteTeam:S,players:r,addPlayer:w,updatePlayer:v,deletePlayer:b,gameDays:i,addGameDay:E,updateGameDay:N,deleteGameDay:A,getGameDay:Z,setActiveGameDay:fe,getActiveGameDay:ue,addMatch:De,updateMatch:W,deleteMatch:q,transferPlayer:be,live:ce,seasons:a,addSeason:$e,updateSeason:Q,deleteSeason:z,selectedSeasonId:f,setSelectedSeasonId:_,getTeamDayStats:H=>{const me=Z(H);return me?H0(me,e):[]},getPlayerStats:()=>pe,achievementEvents:Y,elo:Je,chemistry:Me};return l.jsx(zC.Provider,{value:Oe,children:t})},Gt=()=>{const t=M.useContext(zC);if(!t)throw new Error("useApp must be used within AppProvider");return t},P3=Cn`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;Cn`
  from { opacity: 0; }
  to { opacity: 1; }
`;Cn`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;Cn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const Q0=64,k3=d$`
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
`,la="#fffce1",C3={colors:{primary:la,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:la,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:la,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:la},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${la}, ${la})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},R3="modulepreload",j3=function(t){return"/futsal-league/"+t},CE={},N3=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=j3(c),c in CE)return;CE[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":R3,d||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function D3(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,c,d;const h=async(m=!0)=>{await c,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await N3(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const _=()=>{m=!0,a==null||a.addEventListener("controlling",I=>{I.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",I=>{typeof I.isUpdate>"u"?typeof I.isExternal<"u"&&I.isExternal?_():!m&&(r==null||r()):I.isUpdate||r==null||r()}),a.addEventListener("waiting",_)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return c=f(),h}function $3(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,c]=M.useState(!1),[d,h]=M.useState(!1),[f]=M.useState(()=>D3({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){c(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,c],offlineReady:[d,h],updateServiceWorker:f}}const M3=30*60*1e3,V3=Cn`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,O3=$.div`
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
  animation: ${V3} 0.25s ease;

  @media (max-width: 767px) {
    /* above the bottom tab bar */
    bottom: calc(${Q0+12}px + env(safe-area-inset-bottom, 0px));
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
`,L3=$.button`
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
`,F3=$.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,z3=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=$3({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),M3),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?l.jsxs(O3,{role:"status","aria-live":"polite",children:[l.jsxs("div",{className:"text",children:["Доступна нова версія",l.jsx("small",{children:"Оновлення займе секунду"})]}),l.jsx(F3,{onClick:()=>e(!1),children:"Пізніше"}),l.jsx(L3,{onClick:()=>n(!0),children:"Оновити"})]}):null},U3=()=>{const[t,e]=M.useState(null);return M.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},Rn=({size:t=22,strokeWidth:e=1.5,children:n})=>l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),B3=t=>l.jsxs(Rn,{...t,children:[l.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),l.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),W3=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),l.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),G3=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),H3=t=>l.jsxs(Rn,{...t,children:[l.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),l.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),q3=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"5",cy:"12",r:"1"}),l.jsx("circle",{cx:"12",cy:"12",r:"1"}),l.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),K3=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),Q3=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"9",cy:"12",r:"5"}),l.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),Y3=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),RE=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"12",cy:"8",r:"4"}),l.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),J3=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),X3=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),jE=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),fg=t=>l.jsx(Rn,{...t,children:l.jsx("path",{d:"M9 5l7 7-7 7"})}),Z3=t=>l.jsxs(Rn,{...t,children:[l.jsx("circle",{cx:"12",cy:"10",r:"6"}),l.jsx("path",{d:"M7 20h10M9 16.5l-1 3.5M15 16.5l1 3.5M10 8a2.5 2.5 0 0 1 2-2"})]}),As="(max-width: 767px)",UC="(min-width: 768px)",eF=$.header`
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
`,tF=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${As} {
    padding: 12px 20px;
    gap: 12px;
  }
`,nF=$(fn)`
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

  @media ${As} {
    font-size: 17px;
  }
`,rF=$.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${As} {
    display: none;
  }
`,sF=$(fn)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,iF=$.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${As} {
    margin-left: auto;
  }
`,oF=$.span`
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
`,aF=$.button`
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

  @media ${As} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,lF=$.span`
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
`,cF=$(fn)`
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

  @media ${As} {
    span:last-child {
      display: none;
    }
  }
`,uF=$.button`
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

  @media ${As} {
    display: none;
  }
`,dF=$.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${As} {
    display: none;
  }
`,hF=$.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${Q0}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${UC} {
    display: none;
  }
`,BC=yn`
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
`,Jd=$(fn)`
  ${BC}
`,fF=$.button`
  ${BC}
`,NE=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${UC} {
    align-items: center;
    padding: 20px;
  }
`,DE=$.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${As} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,$E=$.div`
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
`,ME=$.button`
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
`,hc=$(fn)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,pg=$.button`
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
`,pF=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,VE=$.button`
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
`,mF=$.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,mg=$.label`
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
`,OE=$.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,gF=$.button`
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
`,LE=$.button`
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
`,yF=$.button`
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
`,xF=$.div`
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
`,vF=()=>l.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[l.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),l.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),l.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),l.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),_F=()=>{const[t,e]=M.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return M.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},wF=()=>{var Q;const t=Uo(),e=_F(),n=U3(),[r,s]=M.useState(!1),[i,o]=M.useState(!1),[a,c]=M.useState("login"),[d,h]=M.useState(""),[f,m]=M.useState(""),[_,I]=M.useState(""),[k,P]=M.useState(!1),{user:T,profile:x,isAuthenticated:g,isAdmin:C,signIn:R,signUp:D,signInWithGoogle:S,resetPassword:w,signOut:v,error:b,info:E,clearError:N}=ar();M.useEffect(()=>s(!1),[t.pathname]);const A=z=>z==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(z),Z=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},{path:"/predictions",label:"Прогнози"},...C?[{path:"/admin",label:"Адмін"}]:[]],fe=["/teams","/duos","/predictions","/admin"].some(z=>t.pathname.startsWith(z)),ue=z=>{c(z),m(""),N()},De=()=>{s(!1),o(!0),c("login"),h(""),m(""),I(""),N()},V=()=>{o(!1),m(""),N()},W=async z=>{z.preventDefault(),P(!0);let pe=!1;a==="login"?pe=await R(d,f):a==="register"?pe=await D(d,f,_.trim()):await w(d),P(!1),pe&&V()},q=async()=>{P(!0);const z=await S();P(!1),z&&V()},te=async()=>{s(!1),await v()},ce=(x==null?void 0:x.displayName)||((Q=T==null?void 0:T.email)==null?void 0:Q.split("@")[0])||"Гравець",be=x!=null&&x.playerId?`/players/${x.playerId}`:void 0,$e=!!d&&!k&&(a==="reset"||f.length>=6)&&(a!=="register"||_.trim().length>0);return l.jsxs(l.Fragment,{children:[l.jsx(eF,{children:l.jsxs(tF,{children:[l.jsxs(nF,{to:"/","aria-label":"Futsal League — на головну",children:[l.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),l.jsx(rF,{"aria-label":"Основна навігація",children:Z.map(z=>l.jsx(sF,{to:z.path,$active:A(z.path),"aria-current":A(z.path)?"page":void 0,children:z.label},z.path))}),l.jsxs(iF,{children:[!e&&l.jsx(oF,{role:"status",children:"Офлайн"}),g&&T?l.jsxs(l.Fragment,{children:[!C&&!(x!=null&&x.playerId)&&l.jsx(dF,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),l.jsxs(cF,{to:be??"#",onClick:z=>!be&&z.preventDefault(),title:T.email??"",children:[l.jsx(lF,{children:ce[0]}),l.jsx("span",{children:ce})]}),l.jsx(uF,{onClick:te,children:"Вийти"})]}):l.jsx(aF,{onClick:De,children:"Увійти"})]})]})}),l.jsxs(hF,{"aria-label":"Основна навігація",children:[l.jsxs(Jd,{to:"/",$active:A("/"),"aria-current":A("/")?"page":void 0,children:[l.jsx(B3,{}),"Ігрові дні"]}),l.jsxs(Jd,{to:"/players",$active:A("/players"),"aria-current":A("/players")?"page":void 0,children:[l.jsx(W3,{}),"Гравці"]}),l.jsxs(Jd,{to:"/stats",$active:A("/stats"),"aria-current":A("/stats")?"page":void 0,children:[l.jsx(G3,{}),"Статистика"]}),l.jsxs(Jd,{to:"/records",$active:A("/records"),"aria-current":A("/records")?"page":void 0,children:[l.jsx(H3,{}),"Рекорди"]}),l.jsxs(fF,{$active:fe||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[l.jsx(q3,{}),"Ще"]})]}),r&&l.jsx(NE,{onClick:()=>s(!1),children:l.jsxs(DE,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Ще",children:[l.jsxs($E,{children:[l.jsx("h2",{children:"Ще"}),l.jsx(ME,{onClick:()=>s(!1),"aria-label":"Закрити",children:l.jsx(jE,{})})]}),l.jsxs(hc,{to:"/teams",children:[l.jsx(K3,{})," Команди"]}),l.jsxs(hc,{to:"/duos",children:[l.jsx(Q3,{})," Дуети"]}),l.jsxs(hc,{to:"/predictions",children:[l.jsx(Z3,{})," Прогнози"]}),C&&l.jsxs(hc,{to:"/admin",children:[l.jsx(Y3,{})," Адміністрування"]}),be&&l.jsxs(hc,{to:be,children:[l.jsx(RE,{})," Мій профіль"]}),n&&l.jsxs(pg,{onClick:()=>{s(!1),n()},children:[l.jsx(J3,{})," Встановити застосунок"]}),g?l.jsxs(pg,{onClick:te,children:[l.jsx(X3,{})," Вийти (",ce,")"]}):l.jsxs(pg,{onClick:De,children:[l.jsx(RE,{})," Увійти або зареєструватися"]})]})}),i&&l.jsx(NE,{$center:!0,onClick:V,children:l.jsxs(DE,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[l.jsxs($E,{children:[l.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),l.jsx(ME,{type:"button",onClick:V,"aria-label":"Закрити",children:l.jsx(jE,{})})]}),a!=="reset"&&l.jsxs(pF,{children:[l.jsx(VE,{type:"button",$active:a==="login",onClick:()=>ue("login"),children:"Вхід"}),l.jsx(VE,{type:"button",$active:a==="register",onClick:()=>ue("register"),children:"Реєстрація"})]}),l.jsxs(mF,{onSubmit:W,children:[b&&l.jsx(OE,{$kind:"error",children:b}),E&&l.jsx(OE,{$kind:"info",children:E}),a==="register"&&l.jsxs(mg,{children:["Імʼя",l.jsx("input",{type:"text",value:_,onChange:z=>I(z.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),l.jsxs(mg,{children:["Email",l.jsx("input",{type:"email",value:d,onChange:z=>h(z.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&l.jsxs(mg,{children:["Пароль",l.jsx("input",{type:"password",value:f,onChange:z=>m(z.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&l.jsx(yF,{type:"button",onClick:()=>ue("reset"),children:"Забули пароль?"}),l.jsx(gF,{type:"submit",disabled:!$e,children:k?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?l.jsx(LE,{type:"button",onClick:()=>ue("login"),children:"Назад до входу"}):l.jsxs(l.Fragment,{children:[l.jsx(xF,{children:"або"}),l.jsxs(LE,{type:"button",onClick:q,disabled:k,children:[l.jsx(vF,{}),"Продовжити з Google"]})]})]})]})})]})},dn=$.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${P3} 0.35s ease;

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
`,IF={primary:yn`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:yn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:yn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:yn`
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

  ${({$variant:t="primary"})=>IF[t]}

  &:disabled {
    background: ${({theme:t})=>t.colors.surface};
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: not-allowed;
    text-decoration: none;
  }
`,WC=yn`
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
`,cs=$.input`
  ${WC}
`,Qt=$.select`
  ${WC}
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
`,At=$.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Nt=$.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Ps=$.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Fe=$.h2`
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
`,GC=$.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,Vi=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -16px;
    padding: 0 16px;
  }
`,Fl=$.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,xe=$.th`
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
`,ge=$.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,Oi=$.tr`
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
`;const Cu=$.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,HC=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?yn`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?yn`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:yn`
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
`;const Zt=$.div`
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
`,xn=$.div`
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
`,Li=$.div`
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
`;const Y0=3,J0=2,Zr=3,X0=t=>t.matches.length<Zr&&!t.finishedAt,Z0=(t,e=new Date().toISOString().slice(0,10))=>t.date>=e&&X0(t)&&t.playerTeamAssignments.length>0,qC=(t,e=new Date().toISOString().slice(0,10))=>t.matches.length>0&&(!!t.finishedAt||t.date<e),EF=(t,e)=>{const n=H0(t,e).filter(s=>s.matchesPlayed>0);if(n.length===0)return[];const[r]=n;return n.filter(s=>s.points===r.points&&s.goalDifference===r.goalDifference&&s.goalsFor===r.goalsFor).map(s=>s.teamId)},TF=t=>{const e=new Map;t.matches.forEach(r=>r.goals.forEach(s=>s.playerId&&e.set(s.playerId,(e.get(s.playerId)??0)+1)));const n=Math.max(0,...e.values());return n>0?[...e.entries()].filter(([,r])=>r===n).map(([r])=>r):[]},KC=(t,e,n)=>{const r=EF(e,n).includes(t.winnerTeamId),s=TF(e),i=t.topScorerId&&s.length>0?s.includes(t.topScorerId):null;return{winnerHit:r,scorerHit:i,points:(r?Y0:0)+(i?J0:0)}},QC=(t,e,n)=>{const r=new Map;return[...t].filter(s=>{var i;return qC(s)&&((i=e[s.id])==null?void 0:i.length)}).sort((s,i)=>s.date<i.date?-1:1).forEach(s=>{e[s.id].forEach(i=>{const o=r.get(i.playerId)??{playerId:i.playerId,predictions:0,winnerHits:0,scorerHits:0,points:0,streak:0,bestStreak:0},a=KC(i,s,n);o.predictions++,o.points+=a.points,a.scorerHit&&o.scorerHits++,a.winnerHit?(o.winnerHits++,o.streak++,o.bestStreak=Math.max(o.bestStreak,o.streak)):o.streak=0,r.set(i.playerId,o)})}),[...r.values()].sort((s,i)=>i.points-s.points||i.winnerHits-s.winnerHits||s.predictions-i.predictions)},Lo="#fffce1",Sr="#8a8a7c",nd="#42433d",FE=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},SF=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),ri=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),Zf=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},e_=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},xx=t=>e_(t,"матч","матчі","матчів"),bF=t=>e_(t,"гравець","гравці","гравців"),AF=t=>e_(t,"ігровий день","ігрові дні","ігрових днів"),YC=$.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,zE=({team:t,muted:e,reverse:n,size:r=17})=>l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?Sr:(t==null?void 0:t.color)??Lo,minWidth:0},children:[n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),l.jsx(YC,{$color:(t==null?void 0:t.color)??Sr,$size:r<20?10:12}),!n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),JC=({a:t,b:e,size:n})=>l.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[l.jsx("span",{style:{color:t<e?Sr:Lo},children:t}),l.jsx("span",{style:{color:nd,padding:"0 6px"},children:":"}),l.jsx("span",{style:{color:e<t?Sr:Lo},children:e})]}),PF=$(fn)`
  text-decoration: none;
  color: ${Lo};
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: 24px;
  padding: 40px 32px;
  border-radius: ${({theme:t})=>t.borderRadius.xl};
  border: 1px solid #2a2b27;
  background: linear-gradient(
    110deg,
    ${({$c1:t})=>FE(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>FE(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,UE=$.span`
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
`,BE=$.span`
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
`,kF=$.span`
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
    color: ${Sr};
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
`,CF=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var c,d;const o=(e==null?void 0:e.color)??Sr,a=(n==null?void 0:n.color)??Sr;return l.jsxs(PF,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[l.jsxs(UE,{children:[l.jsx(BE,{$color:o,"aria-hidden":"true",children:((c=e==null?void 0:e.name)==null?void 0:c[0])??"?"}),l.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),l.jsxs(kF,{children:[l.jsx("span",{className:"tag",children:s}),l.jsx("span",{className:"score",children:l.jsx(JC,{a:t.score1,b:t.score2,size:0})}),l.jsx("span",{className:"when",children:i??SF(t.timestamp)})]}),l.jsxs(UE,{children:[l.jsx(BE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),l.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},RF=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 0;
  border-bottom: 1px solid ${nd};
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
    color: ${Sr};
    text-align: center;
  }

  @media (min-width: 768px) {
    .line {
      grid-template-columns: minmax(0, 1fr) 180px minmax(0, 1fr);
    }
  }
`,jF=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>l.jsxs(RF,{$clickable:!!s,onClick:s,children:[l.jsxs("div",{className:"line",children:[l.jsx(zE,{team:e,muted:t.score1<t.score2,reverse:!0}),l.jsx("span",{className:"score",children:l.jsx(DF,{a:t.score1,b:t.score2})}),l.jsx(zE,{team:n,muted:t.score2<t.score1})]}),r&&l.jsx("span",{className:"when",children:r}),i]}),NF=$.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,DF=({a:t,b:e})=>l.jsx(NF,{children:l.jsx(JC,{a:t,b:e,size:0})}),$F=$.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${nd};
`,MF=$(fn)`
  text-decoration: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding: 24px;
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  background: #191919;
  color: ${Lo};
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
    color: ${Sr};
    margin-top: 6px;
  }
  .dots {
    display: flex;
    gap: 4px;
    padding-top: 8px;
  }
  .tag {
    font-size: 14px;
    color: ${Sr};
    padding: 6px 12px;
    border: 1px dashed ${nd};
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
`,VF=$.span`
  display: inline-flex;
  align-items: baseline;
  gap: 8px;
  padding: 10px 16px;
  border: 1px solid ${nd};
  border-radius: 9999px;

  b {
    font-size: 19px;
    font-weight: 600;
  }
  span {
    font-size: 14px;
    color: ${Sr};
  }

  @media (max-width: 600px) {
    padding: 8px 14px;

    b {
      font-size: 17px;
    }
  }
`,ep=({value:t,label:e})=>l.jsxs(VF,{children:[l.jsx("b",{children:t}),l.jsx("span",{children:e})]}),OF=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(H0(t,e).map((a,c)=>[a.teamId,a.matchesPlayed>0?c:100+c])),s=e.filter(a=>n.includes(a.id)).sort((a,c)=>(r.get(a.id)??999)-(r.get(c.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return l.jsxs(MF,{to:`/game-day/${t.id}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("div",{className:"title",children:ri(t.date)}),l.jsx("div",{className:"sub",children:Zf(t.date)})]}),o?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Lo},children:"🔴 Наживо"}):Z0(t)?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Lo},title:"Прогноз можна зробити до кінця 3-го матчу",children:"Прогноз відкрито"}):i?l.jsx("span",{className:"tag",children:"Тест"}):l.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,c)=>l.jsx(YC,{$color:a.color,title:`${c+1}. ${a.name}`},a.id))})]}),l.jsxs("div",{className:"counters",children:[l.jsx(ep,{value:t.matches.length,label:xx(t.matches.length)}),l.jsx(ep,{value:t.playerTeamAssignments.length,label:bF(t.playerTeamAssignments.length)})]})]})},LF=$.table`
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
`,FF=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,XC=({stats:t})=>l.jsxs(LF,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"rank",children:"#"}),l.jsx("th",{className:"team",children:"Команда"}),l.jsx("th",{title:"Ігри",children:"І"}),l.jsx("th",{title:"Перемоги",children:"В"}),l.jsx("th",{title:"Нічиї",children:"Н"}),l.jsx("th",{title:"Поразки",children:"П"}),l.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),l.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),l.jsx("th",{title:"Очки",children:"О"})]})}),l.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return l.jsxs("tr",{className:r?"leader":void 0,children:[l.jsx("td",{className:"rank",children:r?"👑":n+1}),l.jsxs("td",{className:"team",children:[l.jsx(FF,{$color:e.teamColor}),e.teamName]}),l.jsx("td",{children:e.matchesPlayed}),l.jsx("td",{className:"win",children:e.wins}),l.jsx("td",{children:e.draws}),l.jsx("td",{className:"loss",children:e.losses}),l.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),l.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),l.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),WE=12,zF=$.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,UF=$.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,BF=$.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,WF=$(fn)`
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
`,GF=$(fn)`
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
`,HF=$.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,qF=$.div`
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
`,KF=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,QF=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=Gt(),{isAdmin:r}=ar(),s=ji(),[i,o]=M.useState(WE),a=I=>e.find(k=>k.id===I),c=M.useMemo(()=>bs(t).reverse(),[t]),d=t.reduce((I,k)=>I+k.matches.length,0),h=c.find(I=>I.liveMatch),f=[...c].reverse().find(I=>Z0(I)),m=c.find(I=>I.matches.length>0),_=m?n(m.id).filter(I=>I.matchesPlayed>0):[];return l.jsxs(dn,{children:[l.jsxs(zF,{children:[l.jsx(UF,{as:"h1",children:"Ігрові дні"}),f&&l.jsxs(WF,{to:`/game-day/${f.id}`,children:[l.jsxs("span",{children:[l.jsxs("strong",{children:["Прогноз на ",ri(f.date)]}),l.jsxs("small",{children:["Хто виграє день і хто заб'є найбільше · відкрито до кінця 3-го матчу (зіграно ",f.matches.length," з 3)"]})]}),l.jsx(fg,{})]}),m&&_.length>0&&l.jsxs(GF,{to:`/game-day/${m.id}`,"aria-label":`Відкрити ігровий день ${ri(m.date)}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("span",{className:"kicker",children:"Останній ігровий день"}),l.jsx("span",{className:"title",children:ri(m.date)}),l.jsxs("span",{className:"sub",children:[Zf(m.date)," · ",m.matches.length," ",xx(m.matches.length)]})]}),l.jsx("span",{className:"chevron","aria-hidden":"true",children:l.jsx(fg,{})})]}),l.jsx(XC,{stats:_}),l.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",l.jsx(fg,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&l.jsx(CF,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),l.jsxs(HF,{children:[l.jsxs(qF,{children:[l.jsx(GC,{children:"Усі ігрові дні"}),r&&c.length>0&&l.jsx(ae,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),c.length>0&&l.jsxs(BF,{children:[l.jsx(ep,{value:c.length,label:AF(c.length)}),l.jsx(ep,{value:d,label:xx(d)})]}),c.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Перший ігровий день"}),l.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&l.jsx(ae,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):l.jsxs(l.Fragment,{children:[l.jsx(KF,{children:c.slice(0,i).map(I=>l.jsx(OF,{day:I,teams:e},I.id))}),i<c.length&&l.jsxs(ae,{$variant:"secondary",onClick:()=>o(i+WE),style:{alignSelf:"center"},children:["Показати ще (",c.length-i,")"]})]})]})]})},YF=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},JF=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:c=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(v=>[v,n(v)])),m=(v,b)=>{var N;if(!r||o===0)return 0;const E=(N=VC(r,v,b))==null?void 0:N.together;return E&&E.matches>=a?yr(E)-c:0},_=v=>{const b=v.map(A=>A.length?A.reduce((Z,fe)=>Z+f.get(fe),0)/A.length:0),E=Math.max(...b)-Math.min(...b);if(!r||o===0)return E;const N=v.map(A=>{let Z=0;for(let fe=0;fe<A.length;fe++)for(let ue=fe+1;ue<A.length;ue++)Z+=m(A[fe],A[ue]);return Z});return E+o*(Math.max(...N)-Math.min(...N))},I=YF(i),k=v=>{const b=e.map(()=>[]);return v.forEach((E,N)=>{const A=Math.floor(N/h),Z=N%h;b[A%2===0?Z:h-1-Z].push(E)}),b},P=v=>{let b=_(v),E=!0;for(;E;){E=!1;for(let N=0;N<h;N++)for(let A=N+1;A<h;A++)for(let Z=0;Z<v[N].length;Z++)for(let fe=0;fe<v[A].length;fe++){[v[N][Z],v[A][fe]]=[v[A][fe],v[N][Z]];const ue=_(v);ue<b-1e-9?(b=ue,E=!0):[v[N][Z],v[A][fe]]=[v[A][fe],v[N][Z]]}}return b},T=[...t].sort((v,b)=>f.get(b)-f.get(v)),x=[];for(let v=0;v<d;v++){const b=v===0?T:[...t].sort((N,A)=>f.get(A)+(I()-.5)*120-(f.get(N)+(I()-.5)*120)),E=k(b);x.push({teams:E,cost:P(E)})}const g=Math.min(...x.map(v=>v.cost)),C=x.filter(v=>v.cost<=g+8),R=C[Math.floor(I()*C.length)],D={},S={};R.teams.forEach((v,b)=>{S[e[b]]=v.length?Math.round(v.reduce((E,N)=>E+f.get(N),0)/v.length):0,v.forEach(E=>D[E]=e[b])});const w=Object.values(S);return{assignment:D,strength:S,spread:Math.max(...w)-Math.min(...w)}},ZC=3,eR=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=G0(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<ZC).map(([s,i])=>({teamId:s,players:i}))}},tR=t=>t.incompleteMatches===0&&t.thinTeams.length===0,XF=t=>bs(t).map(e=>({day:e,report:eR(e)})).filter(({report:e})=>e.matches>0&&!tR(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),ZF=(t,e)=>bs(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),ez=Cn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,tz=$.div`
  display: flex;
  gap: 10px;
  align-items: center;
  padding: 12px;
  background: ${({theme:t})=>t.colors.surface};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 10px;
  animation: ${ez} 0.2s ease;
  transition: all ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.borderLight};
    background: ${({theme:t})=>t.colors.surfaceHover};
  }

  @media (max-width: 480px) {
    flex-wrap: wrap;
    gap: 8px;
  }
`,nz=$.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,rz=$.div`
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
`,sz=$.span`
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
`,GE=$.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,gg=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,iz=$.div`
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
`,oz=$.div`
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
`,az=$.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,lz=$.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,HE=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,qE=$.button`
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
`,cz=$.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,uz=$(_e)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,KE=()=>{const{id:t}=vp(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:c,getPlayerStats:d}=Gt(),{isAdmin:h,isLoading:f}=ar(),m=ji(),_=!!t,I=t?o(t):void 0;M.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[k,P]=M.useState(""),[T,x]=M.useState(new Date().toISOString().split("T")[0]),[g,C]=M.useState([]);M.useEffect(()=>{_&&I&&(P(I.name),x(I.date),C(I.playerTeamAssignments.map(Y=>({playerId:Y.playerId,teamId:Y.teamId}))))},[_,I]);const R=Y=>{var ye;return((ye=a.ratings[Y])==null?void 0:ye.rating)??Yt},D=!I||I.matches.length===0,[S,w]=M.useState(new Set),[v,b]=M.useState([]),[E,N]=M.useState(1);M.useEffect(()=>{I&&w(new Set(I.playerTeamAssignments.map(Y=>Y.playerId)))},[I]),M.useEffect(()=>{v.length===0&&n.length>0&&b(n.map(Y=>Y.id))},[n,v.length]);const A=(Y,ye)=>{const de=new Set(Y);return de.has(ye)?de.delete(ye):de.add(ye),de},Z=Y=>{if(S.size<v.length){alert("Гравців менше, ніж команд");return}const{assignment:ye}=JF(Array.from(S),v,R,c,{seed:Y,baselineWinRate:jC(d())});N(Y),C(Object.entries(ye).map(([de,Oe])=>({playerId:de,teamId:Oe})))},fe=[...e].sort((Y,ye)=>R(ye.id)-R(Y.id)),ue=new Set(g.map(Y=>Y.playerId)),De=()=>{if(n.length===0)return;const Y=e.find(ye=>!ue.has(ye.id));if(!Y){alert("Всі гравці вже додані");return}C([...g,{playerId:Y.id,teamId:n[0].id}])},V=Y=>{C(g.filter((ye,de)=>de!==Y))},W=(Y,ye)=>{if(g.some((H,me)=>me!==Y&&H.playerId===ye)){alert("Цей гравець вже доданий до іншої команди");return}const Oe=[...g];Oe[Y].playerId=ye,C(Oe)},q=(Y,ye)=>{const de=[...g];de[Y].teamId=ye,C(de)},te=async Y=>{if(Y.preventDefault(),!k.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(_&&t)await i(t,{name:k.trim(),date:T,playerTeamAssignments:g.map(ye=>({playerId:ye.playerId,teamId:ye.teamId}))}),m(`/game-day/${t}`);else{const ye=await s({name:k.trim(),date:T,playerTeamAssignments:g.map(de=>({playerId:de.playerId,teamId:de.teamId})),matches:[],isActive:!1});m(`/game-day/${ye.id}`)}},ce=ZF(r,t),be=()=>{if(!ce||g.length>0&&!window.confirm(`Замінити поточний склад складом з «${ce.name}»?`))return;const Y=new Set(e.map(de=>de.id)),ye=ce.playerTeamAssignments.filter(de=>Y.has(de.playerId)).map(de=>{var Oe;return{playerId:de.playerId,teamId:(Oe=de.transfers)!=null&&Oe.length?de.transfers[0].fromTeamId:de.teamId}});C(ye),w(new Set(ye.map(de=>de.playerId)))},$e=n.map(Y=>({team:Y,size:g.filter(ye=>ye.teamId===Y.id).length})),Q=$e.filter(Y=>Y.size>0),z=g.length===0?[]:[...$e.filter(Y=>Y.size===0&&Q.length>=2).map(Y=>`«${Y.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...$e.filter(Y=>Y.size>0&&Y.size<ZC).map(Y=>`У «${Y.team.name}» лише ${Y.size} ${Y.size===1?"гравець":"гравці"}`)],pe=n.map(Y=>({team:Y,players:g.map((ye,de)=>({...ye,index:de})).filter(ye=>ye.teamId===Y.id)})),Me=e.length-ue.size,Je=e.length>0?g.length/e.length*100:0;return l.jsxs(dn,{children:[l.jsx(Li,{children:l.jsx(Ps,{style:{margin:0},children:_?"Склад і назва":"Новий ігровий день"})}),l.jsx(uz,{children:l.jsxs("form",{onSubmit:te,children:[l.jsxs(Nt,{children:[l.jsx(At,{children:"Назва"}),l.jsx(cs,{type:"text",value:k,onChange:Y=>P(Y.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Дата"}),l.jsx(cs,{type:"date",value:T,onChange:Y=>x(Y.target.value)})]}),l.jsx(Nt,{children:l.jsxs(Cu,{children:[l.jsxs("div",{style:{flex:1},children:[l.jsx(At,{style:{margin:0},children:"👥 Гравці та команди"}),l.jsxs(gg,{children:["Додано: ",g.length," з ",e.length," гравців"]}),l.jsx(iz,{$percentage:Je})]}),l.jsxs(xn,{children:[ce&&l.jsx(ae,{type:"button",$variant:"secondary",onClick:be,title:`Скопіювати склад з «${ce.name}»`,children:"↺ Як минулого разу"}),l.jsx(ae,{type:"button",$variant:"secondary",onClick:De,disabled:Me===0,children:"+ Додати гравця"})]})]})}),D&&e.length>0&&n.length>=2&&l.jsxs(az,{children:[l.jsx(lz,{children:"⚖️ Автоподіл за рейтингом"}),l.jsx(gg,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),l.jsx(HE,{children:fe.map(Y=>l.jsxs(qE,{type:"button",$active:S.has(Y.id),onClick:()=>w(A(S,Y.id)),children:[S.has(Y.id)?"✓ ":"",Y.name,l.jsx("small",{children:R(Y.id)})]},Y.id))}),l.jsx(gg,{style:{margin:0},children:"Команди:"}),l.jsx(HE,{children:n.map(Y=>l.jsx(qE,{type:"button",$color:Y.color,$active:v.includes(Y.id),onClick:()=>{const ye=v.includes(Y.id)?v.filter(de=>de!==Y.id):n.filter(de=>de.id===Y.id||v.includes(de.id)).map(de=>de.id);ye.length>=2&&b(ye)},children:Y.name},Y.id))}),l.jsxs(xn,{children:[l.jsxs(ae,{type:"button",onClick:()=>Z(E),disabled:S.size<2,children:["⚖️ Розподілити (",S.size,")"]}),l.jsx(ae,{type:"button",$variant:"secondary",onClick:()=>Z(E+1),disabled:S.size<2||g.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&l.jsx(GE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),pe.map(({team:Y,players:ye})=>l.jsxs(nz,{children:[l.jsxs(rz,{$color:Y.color,children:[Y.name,l.jsx(sz,{children:ye.length}),ye.length>0&&l.jsxs(cz,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(ye.reduce((de,Oe)=>de+R(Oe.playerId),0)/ye.length)]})]}),ye.length===0?l.jsx(GE,{children:"Немає гравців у цій команді"}):ye.map(de=>l.jsxs(tz,{children:[l.jsx(Qt,{value:de.playerId,onChange:Oe=>W(de.index,Oe.target.value),style:{flex:2},children:e.map(Oe=>{const H=ue.has(Oe.id)&&Oe.id!==de.playerId;return l.jsxs("option",{value:Oe.id,disabled:H,children:[Oe.name,H?" (вже додано)":""]},Oe.id)})}),l.jsx(Qt,{value:de.teamId,onChange:Oe=>q(de.index,Oe.target.value),style:{flex:1},children:n.map(Oe=>l.jsx("option",{value:Oe.id,children:Oe.name},Oe.id))}),l.jsx(ae,{type:"button",$variant:"danger",$size:"sm",onClick:()=>V(de.index),children:"✕"})]},de.index))]},Y.id)),z.length>0&&l.jsxs(oz,{role:"status",children:[l.jsx("strong",{children:"⚠️ Неповний склад"}),l.jsx("ul",{children:z.map(Y=>l.jsx("li",{children:Y},Y))}),l.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),l.jsxs(xn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[l.jsx(ae,{type:"submit",children:_?"Зберегти зміни":"Створити ігровий день"}),l.jsx(ae,{type:"button",$variant:"ghost",onClick:()=>m(_?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},dz=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  margin-right: 5px;
  border-radius: 50%;
  vertical-align: 0;
  background: ${({$color:t})=>t};
  box-shadow: 0 0 0 2px ${({theme:t})=>t.colors.surface};
  flex-shrink: 0;
`,hz=$(fn)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,Fr=({playerId:t,children:e})=>l.jsx(hz,{to:`/players/${t}`,children:e}),vl=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?l.jsx(l.Fragment,{children:n}):l.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[l.jsx("span",{children:n.slice(0,r)}),l.jsx("span",{children:n.slice(r+1)})]})},fz=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},pz=t=>{let e=0,n=0;return t.forEach(r=>r.matches.forEach(s=>{n++,s.score1===s.score2&&e++})),n>=20?e/n:.25},mz=t=>{const e=t.filter(n=>n.matches.length>0);return e.length===0?12:Math.round(e.reduce((n,r)=>n+r.matches.length,0)/e.length)},gz=(t,e)=>{const n=new Map;return t.playerTeamAssignments.forEach(r=>{var i;const s=n.get(r.teamId)??[];s.push(((i=e.ratings[r.playerId])==null?void 0:i.rating)??Yt),n.set(r.teamId,s)}),new Map([...n].map(([r,s])=>[r,s.reduce((i,o)=>i+o,0)/s.length]))},yz=(t,e,n={})=>{const{matches:r=12,drawRate:s=.25,simulations:i=4e3,seed:o=7}=n;if(t.length<2)return t.map(f=>({teamId:f,rating:e.get(f)??Yt,chance:1,odds:1}));const a=[];t.forEach((f,m)=>t.slice(m+1).forEach((_,I)=>a.push([m,m+1+I])));const c=t.map(f=>e.get(f)??Yt),d=new Array(t.length).fill(0),h=fz(o);for(let f=0;f<i;f++){const m=new Array(t.length).fill(0);for(let k=0;k<r;k++){const[P,T]=a[k%a.length],x=h();x<s?(m[P]+=1,m[T]+=1):(x-s)/(1-s)<DC(c[P],c[T])?m[P]+=3:m[T]+=3}const _=Math.max(...m),I=m.map((k,P)=>k===_?P:-1).filter(k=>k>=0);I.forEach(k=>d[k]+=1/I.length)}return t.map((f,m)=>{const _=d[m]/i;return{teamId:f,rating:Math.round(c[m]),chance:_,odds:_>0?1/_:1/0}})},xz=t=>Number.isFinite(t)?t.toFixed(t>=10?0:1).replace(".",","):"—",nR="2026-11-25",t_=(t,e)=>({uid:t,playerId:e.playerId,winnerTeamId:e.winnerTeamId,topScorerId:e.topScorerId||void 0,updatedAt:e.updatedAt instanceof We?e.updatedAt.toMillis():void 0}),yg=(t,e)=>He(Ee,"gameDays",t,"predictions",e),vz=t=>{const{user:e,profile:n}=ar(),[r,s]=M.useState(null),[i,o]=M.useState(!1);return M.useEffect(()=>{if(s(null),o(!1),!t||!e){o(!0);return}return Lr(yg(t,e.uid),d=>{s(d.exists()?t_(d.id,d.data()):null),o(!0)},()=>o(!0))},[t,e]),{prediction:r,loaded:i,save:(d,h)=>!t||!e||!(n!=null&&n.playerId)?Promise.resolve():mr(yg(t,e.uid),{playerId:n.playerId,winnerTeamId:d,...h?{topScorerId:h}:{},updatedAt:RL()}),remove:()=>t&&e?Ra(yg(t,e.uid)):Promise.resolve(),canPredict:!!(n!=null&&n.playerId)}},_z=t=>{const[e,n]=M.useState([]),r=!!t&&!X0(t)&&t.date>=nR;return M.useEffect(()=>{if(n([]),!(!t||!r))return Lr(ti(Ee,"gameDays",t.id,"predictions"),s=>n(s.docs.map(i=>t_(i.id,i.data()))),()=>n([]))},[t==null?void 0:t.id,r]),e},rR=t=>{const[e,n]=M.useState({}),[r,s]=M.useState(!0),i=t.filter(o=>o.date>=nR&&!X0(o)).map(o=>o.id).sort().join(",");return M.useEffect(()=>{let o=!1;const a=i?i.split(","):[];return s(!0),Promise.all(a.map(async c=>{try{const d=await xL(ti(Ee,"gameDays",c,"predictions"));return[c,d.docs.map(h=>t_(h.id,h.data()))]}catch{return[c,[]]}})).then(c=>{o||(n(Object.fromEntries(c)),s(!1))}),()=>{o=!0}},[i]),{byDay:e,loading:r}},wz=$.div`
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
`,sR=({played:t})=>{const e=Math.max(0,Zr-t),n=e>0;return l.jsxs(wz,{$open:n,role:"status",children:[l.jsxs("span",{className:"head",children:[l.jsx("span",{className:"dot","aria-hidden":"true"}),n?`Прогнози відкриті · ще ${e} ${e===1?"матч":"матчі"} до закриття`:`Прогнози закрито після ${Zr}-го матчу`]}),l.jsx("span",{className:"steps","aria-hidden":"true",children:Array.from({length:Zr},(r,s)=>l.jsx("span",{className:s<t?"step done":"step"},s))}),l.jsx("span",{className:"note",children:n?`Прогноз можна зробити або змінити, доки не записано ${Zr}-й матч дня (зараз ${t} з ${Zr}).`:"Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня)."})]})},tp=$.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({theme:t})=>t.colors.text.secondary};
`,QE=$.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`,Iz=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`,Ez=$.button`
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
`,xg=$.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,Tz=$.div`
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
`,Sz=$.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`,bz=(t,e,n)=>n.map(r=>({team:r,players:t.playerTeamAssignments.filter(s=>s.teamId===r.id).map(s=>e.find(i=>i.id===s.playerId)).filter(s=>!!s).sort((s,i)=>s.name.localeCompare(i.name,"uk"))})).filter(r=>r.players.length>0),Az=({day:t,teams:e,players:n})=>{var x,g;const{isAuthenticated:r}=ar(),{prediction:s,loaded:i,save:o,canPredict:a}=vz(t.id),[c,d]=M.useState(null),h=bz(t,n,e),f=h.map(C=>C.team),m=t.matches.length,{elo:_,gameDays:I}=Gt(),k=f.map(C=>C.id).join(","),P=M.useMemo(()=>new Map(yz(k.split(","),gz(t,_),{matches:mz(I),drawRate:pz(I)}).map(C=>[C.teamId,C])),[k,t,_,I]),T=(C,R)=>{d(null),o(C,R).catch(()=>d("Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі)."))};return l.jsxs(_e,{children:[l.jsx(Fe,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(tp,{style:{marginBottom:12},children:[Y0," очки за переможця дня, ",J0," за бомбардира."]}),l.jsx(sR,{played:m}),r?a?i?l.jsxs(l.Fragment,{children:[l.jsx(QE,{children:"Хто виграє день?"}),l.jsx(tp,{style:{marginTop:-4,marginBottom:10},children:"Шанси й коефіцієнти — за рейтингом гравців у сьогоднішніх складах."}),l.jsx(Iz,{role:"radiogroup","aria-label":"Переможець дня",children:f.map(C=>{var S;const R=((S=h.find(w=>w.team.id===C.id))==null?void 0:S.players.length)??0,D=P.get(C.id);return l.jsxs(Ez,{role:"radio","aria-checked":(s==null?void 0:s.winnerTeamId)===C.id,$color:C.color,$active:(s==null?void 0:s.winnerTeamId)===C.id,onClick:()=>T(C.id,s==null?void 0:s.topScorerId),children:[C.name,D&&l.jsxs("span",{className:"odds",title:`Середній рейтинг гравців: ${D.rating}`,children:[Math.round(D.chance*100),"% · кф ",xz(D.odds)]}),l.jsxs("small",{children:[R," гравців"]})]},C.id)})}),l.jsx(QE,{children:"Бомбардир дня"}),l.jsxs(Qt,{"aria-label":"Бомбардир дня",value:(s==null?void 0:s.topScorerId)??"",disabled:!s,onChange:C=>s&&T(s.winnerTeamId,C.target.value||void 0),children:[l.jsx("option",{value:"",children:s?"— не вибрано —":"Спершу обери переможця"}),h.map(C=>l.jsx("optgroup",{label:C.team.name,children:C.players.map(R=>l.jsx("option",{value:R.id,children:R.name},R.id))},C.team.id))]}),l.jsx(xg,{role:"status",children:c??(s?l.jsxs(l.Fragment,{children:["Твій прогноз: ",l.jsx("strong",{children:(x=e.find(C=>C.id===s.winnerTeamId))==null?void 0:x.name}),s.topScorerId&&l.jsxs(l.Fragment,{children:[" ","· бомбардир ",l.jsx("strong",{children:(g=n.find(C=>C.id===s.topScorerId))==null?void 0:g.name})]}),". Чужі прогнози відкриються після ",Zr,"-го матчу."]}):"Ти ще не зробив прогноз.")})]}):null:l.jsx(xg,{children:"Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця."}):l.jsx(xg,{children:"Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз."})]})},Pz=({day:t,teams:e,players:n})=>{const r=_z(t);if(r.length===0)return null;const s=qC(t),i=d=>{var h;return((h=n.find(f=>f.id===d))==null?void 0:h.name)??"?"},o=d=>e.find(h=>h.id===d),a=r.map(d=>({p:d,s:KC(d,t,e)})).sort((d,h)=>h.s.points-d.s.points||i(d.p.playerId).localeCompare(i(h.p.playerId),"uk")),c=e.map(d=>({t:d,n:r.filter(h=>h.winnerTeamId===d.id).length})).filter(d=>d.n>0).sort((d,h)=>h.n-d.n);return l.jsxs(_e,{children:[l.jsxs(Fe,{style:{marginBottom:6},children:["Прогнози (",r.length,")"]}),!s&&l.jsx(sR,{played:t.matches.length}),l.jsx(Sz,{"aria-hidden":"true",children:c.map(d=>l.jsx("span",{style:{flex:d.n,background:d.t.color}},d.t.id))}),l.jsx(tp,{children:c.map(d=>`${d.t.name} ${d.n}`).join(" · ")}),l.jsx("div",{style:{marginTop:8},children:a.map(({p:d,s:h})=>{var f,m;return l.jsxs(Tz,{children:[l.jsx(fn,{to:`/players/${d.playerId}`,style:{color:"inherit",textDecoration:"none",fontWeight:600},children:l.jsx(vl,{name:i(d.playerId)})}),l.jsxs("span",{className:"picks",children:[l.jsxs("span",{className:s&&!h.winnerHit?"miss":void 0,style:{color:(f=o(d.winnerTeamId))==null?void 0:f.color},children:["● ",((m=o(d.winnerTeamId))==null?void 0:m.name)??"?"]}),d.topScorerId&&l.jsxs("span",{className:s&&h.scorerHit===!1?"miss":void 0,children:["⚽ ",i(d.topScorerId)]})]}),l.jsx("span",{className:"points",children:s?`+${h.points}`:"—"})]},d.uid)})})]})},kz=()=>l.jsxs(_e,{children:[l.jsx(Fe,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(tp,{children:["Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця"," ",Zr,"-го матчу."]})]}),Cz=async(t,e,n)=>{var o;const r=new File([t],e,{type:"image/png"});if((o=navigator.canShare)!=null&&o.call(navigator,{files:[r]}))try{return await navigator.share({files:[r],title:n}),"shared"}catch(a){if((a==null?void 0:a.name)==="AbortError")return"cancelled"}const s=URL.createObjectURL(t),i=document.createElement("a");return i.href=s,i.download=e,document.body.appendChild(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3),"downloaded"},Rr=1080,Jn=64,Zi=Rr-Jn*2,si=32,at={wall:"#0e100f",panel:"#191919",line:"#42433d",cream:"#fffce1",dust:"#8a8a7c",chip:"#0e100f",green:"rgba(10, 228, 72, 0.22)"},Rz="'Inter Tight', 'Segoe UI', system-ui, -apple-system, sans-serif",lt=(t,e=400,n=!1)=>`${n?"italic ":""}${e} ${t}px ${Rz}`,jz=async()=>{if("fonts"in document)try{await Promise.all([document.fonts.load(lt(64,600,!0),"Аа0"),document.fonts.load(lt(28,600),"Аа0"),document.fonts.load(lt(28,400),"Аа0")])}catch{}},vx=(t,e,n,r,s,i)=>{t.beginPath(),t.moveTo(e+i,n),t.arcTo(e+r,n,e+r,n+s,i),t.arcTo(e+r,n+s,e,n+s,i),t.arcTo(e,n+s,e,n,i),t.arcTo(e,n,e+r,n,i),t.closePath()},fc=(t,e,n,r,s=400,i=!1,o=r)=>{for(let c=r;c>=o;c-=2)if(t.font=lt(c,s,i),t.measureText(e).width<=n)return{text:e,size:c};t.font=lt(o,s,i);let a=e;for(;a.length>1&&t.measureText(`${a}…`).width>n;)a=a.slice(0,-1);return{text:`${a.trimEnd()}…`,size:o}},Xd=(t,e,n=Zi,r=Jn)=>({height:t+si*2,draw:(s,i)=>{s.fillStyle=at.panel,vx(s,r,i,n,t+si*2,28),s.fill(),s.strokeStyle=at.line,s.lineWidth=1,s.stroke(),e(s,r+si,i+si)}}),Zd=(t,e,n,r)=>{t.font=lt(22,600),t.fillStyle=at.dust,t.textBaseline="top",t.textAlign="left";const s=e.toUpperCase().split("").join(" ");t.fillText(s,n,r)},Nz=async t=>{await jz();const e=document.createElement("canvas").getContext("2d"),n=w=>{var v;return((v=t.players.find(b=>b.id===w))==null?void 0:v.name)??"?"},r=[],s=32,i=String(t.gameDay.matches.length);e.font=lt(56,600);const o=Math.max(e.measureText(i).width,(e.font=lt(24,400),e.measureText("матчів").width))+24,a=fc(e,t.title,Zi-o,72,600,!0,44);r.push({height:52+a.size+16+30,draw:(w,v)=>{w.textBaseline="top",w.textAlign="left",w.fillStyle=at.cream,w.font=lt(30,600,!0),w.fillText("FUTSAL LEAGUE",Jn,v),w.font=lt(a.size,600,!0),w.fillText(a.text,Jn,v+52),w.font=lt(26,400),w.fillStyle=at.dust,w.fillText(t.subtitle,Jn,v+52+a.size+16),w.textAlign="right",w.fillStyle=at.cream,w.font=lt(56,600,!0),w.fillText(i,Rr-Jn,v+40),w.font=lt(24,400),w.fillStyle=at.dust,w.fillText("матчів",Rr-Jn,v+104)}});const c=t.standings.filter(w=>w.matchesPlayed>0);if(c.length){const v=Zi-si*2;r.push(Xd(76+c.length*76,(b,E,N)=>{Zd(b,"Таблиця дня",E,N);const A=E+v,Z=A-150,fe=Z-120;b.font=lt(20,600),b.fillStyle=at.dust,b.textAlign="center",b.fillText("І",fe,N+48),b.fillText("В-Н-П",Z,N+48),b.textAlign="right",b.fillText("О",A,N+48),c.forEach((ue,De)=>{const V=N+76+De*76;b.strokeStyle=at.line,b.beginPath(),b.moveTo(E,V),b.lineTo(E+v,V),b.stroke();const W=V+76/2;b.textBaseline="middle",b.textAlign="left",b.font=lt(30,600),b.fillStyle=De===0?at.cream:at.dust,b.fillText(String(De+1),E,W),b.fillStyle=ue.teamColor,vx(b,E+44,W-11,22,22,6),b.fill();const q=fc(b,ue.teamName,fe-60-(E+82),32,De===0?700:600);b.fillStyle=at.cream,b.fillText(q.text,E+82,W),b.font=lt(28,400),b.fillStyle=at.dust,b.textAlign="center",b.fillText(String(ue.matchesPlayed),fe,W),b.fillText(`${ue.wins}-${ue.draws}-${ue.losses}`,Z,W),b.textAlign="right",b.fillStyle=at.cream,b.font=lt(38,700,!0),b.fillText(String(ue.points),A,W)}),b.textBaseline="top"}))}const d=t.gameDay.mvpPlayerId;if(d){const w=t.dayStats.find(E=>E.playerId===d),v=Zi-si*2,b=fc(e,n(d),v,52,700,!0,34);r.push(Xd(42+b.size+(w?44:0),(E,N,A)=>{Zd(E,"MVP дня",N,A),E.font=lt(b.size,700,!0),E.fillStyle=at.cream,E.fillText(b.text,N,A+42),w&&(E.font=lt(26,400),E.fillStyle=at.dust,E.fillText(`${w.goals} гол. · ${w.assists} пас · ${w.wins}В ${w.draws}Н ${w.losses}П`,N,A+42+b.size+14))}))}const h=t.dayStats.filter(w=>w.goals>0).sort((w,v)=>v.goals-w.goals||v.assists-w.assists).slice(0,5),f=t.dayStats.filter(w=>w.assists>0).sort((w,v)=>v.assists-w.assists).slice(0,5),m=w=>{var v;return((v=t.teams.find(b=>b.id===w))==null?void 0:v.color)??at.dust},_=new Map;t.gameDay.matches.forEach(w=>w.goals.forEach(v=>{const b=_.get(v.playerId)??[];b.includes(v.teamId)||b.push(v.teamId),_.set(v.playerId,b)}));const I=50,k=18,P=(w,v,b,E)=>Xd(40+v.length*I,(N,A,Z)=>{Zd(N,w,A,Z);const fe=b-si*2;v.forEach((ue,De)=>{const V=Z+48+De*I;N.textBaseline="top",N.font=lt(28,700),N.textAlign="right",N.fillStyle=at.cream,N.fillText(String(ue.n),A+fe,V);const W=N.measureText(String(ue.n)).width+24,q=ue.colors??[];q.forEach((be,$e)=>{N.beginPath(),N.arc(A+k/2+$e*(k+6),V+16,k/2,0,Math.PI*2),N.fillStyle=be,N.fill()});const te=q.length?q.length*(k+6)+6:0,ce=fc(N,n(ue.id),fe-W-te,28,400,!1,22);N.font=lt(ce.size,400),N.textAlign="left",N.fillStyle=at.cream,N.fillText(ce.text,A+te,V+(28-ce.size)/2)})},b,E);if(h.length||f.length){const w=h.length>0&&f.length>0,v=w?(Zi-24)/2:Zi,b=h.length?P("Бомбардири",h.map(A=>({id:A.playerId,n:A.goals,colors:(_.get(A.playerId)??[]).map(m)})),v,Jn):null,E=f.length?P("Асистенти",f.map(A=>({id:A.playerId,n:A.assists})),v,w?Jn+v+24:Jn):null,N=Math.max((b==null?void 0:b.height)??0,(E==null?void 0:E.height)??0);r.push({height:N,draw:(A,Z)=>{b==null||b.draw(A,Z),E==null||E.draw(A,Z)}})}if(t.achievements.length){const w=Zi-si*2,v=56,b=t.achievements.slice(0,8).map(A=>{const Z=K0[A.achievementId],fe=fc(e,`${Z.icon} ${Z.title} — ${n(A.playerId)}`,w-40,24,600,!1,20);return e.font=lt(fe.size,600),{...fe,w:e.measureText(fe.text).width+40}}),E=[[]];let N=0;b.forEach(A=>{N>0&&N+12+A.w>w&&(E.push([]),N=0),E[E.length-1].push(A),N+=(N?12:0)+A.w}),r.push(Xd(40+E.length*(v+12)-12,(A,Z,fe)=>{Zd(A,"Досягнення дня",Z,fe),E.forEach((ue,De)=>{let V=Z;const W=fe+40+De*(v+12);ue.forEach(q=>{A.fillStyle=at.chip,vx(A,V,W,q.w,v,v/2),A.fill(),A.strokeStyle=at.line,A.stroke(),A.font=lt(q.size,600),A.fillStyle=at.cream,A.textBaseline="middle",A.textAlign="left",A.fillText(q.text,V+20,W+v/2),V+=q.w+12})}),A.textBaseline="top"}))}const T=70,x=r.reduce((w,v)=>w+v.height,0)+s*(r.length-1),g=Math.max(1350,Jn+x+s+T),C=document.createElement("canvas");C.width=Rr,C.height=g;const R=C.getContext("2d");R.fillStyle=at.wall,R.fillRect(0,0,Rr,g);const D=R.createRadialGradient(Rr/2,-80,0,Rr/2,-80,Rr*.75);D.addColorStop(0,at.green),D.addColorStop(1,"rgba(10, 228, 72, 0)"),R.fillStyle=D,R.fillRect(0,0,Rr,g*.5);let S=Jn;return r.forEach(w=>{R.textBaseline="top",w.draw(R,S),S+=w.height+s}),R.font=lt(20,400),R.fillStyle="#5d5d53",R.textAlign="center",R.textBaseline="bottom",R.fillText(t.footer,Rr/2,g-28),new Promise((w,v)=>C.toBlob(b=>b?w(b):v(new Error("Не вдалося створити зображення")),"image/png"))},n_=Cn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,Dz=$.div`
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
`,$z=$.span`
  display: inline;
`,Mz=$(_e)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${n_} 0.3s ease;
`,Vz=$.div`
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
`,Oz=$.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,YE=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,Lz=Cn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,Fz=$.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${Lz} 1.2s ease-in-out infinite;
`,zz=$(fn)`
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
`,Uz=$.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,Bz=$.div`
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
`,Wz=$.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,Gz=$.div`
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
`,Hz=$.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,qz=$.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,JE=$.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Kz=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,Qz=$.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,XE=$.input`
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
`,ZE=$.div`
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
`,Yz=$.div`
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
`,Jz=$.div`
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
`,Xz=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,Zz=$.div`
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
  animation: ${n_} 0.2s ease;
`,e9=$(_e)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${n_} 0.3s ease;
`,t9=$.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,n9=$(_e)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,r9=()=>{const{id:t}=vp(),e=ji(),{isAdmin:n}=ar(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:c,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:_}=Gt(),[I,k]=M.useState(!1),[P,T]=M.useState(!1),[x,g]=M.useState(null),[C,R]=M.useState(""),[D,S]=M.useState(""),[w,v]=M.useState("0"),[b,E]=M.useState("0"),[N,A]=M.useState([]),[Z,fe]=M.useState(null),ue=M.useRef(null),[De,V]=M.useState(!1),[W,q]=M.useState(""),[te,ce]=M.useState(""),[be,$e]=M.useState(""),Q=r(t||"");if(M.useEffect(()=>{s.length>=2&&!C&&!D&&(R(s[0].id),S(s[1].id))},[s,C,D]),M.useEffect(()=>{var U;I&&((U=ue.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[I,x]),M.useEffect(()=>{if(C&&C===D){const U=s.find(re=>re.id!==C);U&&S(U.id)}},[C,D,s]),M.useEffect(()=>{if(W&&Q){const U=Q.playerTeamAssignments.find(re=>re.playerId===W);U&&(ce(U.teamId),be===U.teamId&&$e(""))}},[W,Q,be]),!Q)return l.jsx(dn,{children:l.jsxs(_e,{$variant:"glow",children:[l.jsx(Zt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx(ae,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const z=d(Q.id),pe=U=>{var re;return((re=s.find(ie=>ie.id===U))==null?void 0:re.name)||"?"},Me=U=>{var re;return((re=s.find(ie=>ie.id===U))==null?void 0:re.color)||"#8a8a7c"},Je=U=>{var re;return((re=i.find(ie=>ie.id===U))==null?void 0:re.name)||"?"},Y=U=>{const re=Z??Number.MAX_SAFE_INTEGER;return Q.playerTeamAssignments.filter(ie=>W0(Q,ie.playerId,re)===U).map(ie=>i.find(Ue=>Ue.id===ie.playerId)).filter(ie=>!!ie)},ye=()=>s.filter(U=>U.id!==C),de=()=>s.filter(U=>U.id!==te),Oe=U=>{const re=parseInt(U,10);return isNaN(re)?0:Math.max(0,re)},H=U=>N.filter(re=>re.teamId===U).length,me=Oe(w),Ge=Oe(b),Qe=H(C),Ze=H(D),Le=Qe>me,Ie=Ze>Ge,je=Le||Ie,Ht=U=>{const re=Y(U);if(re.length===0){alert("У цій команді немає гравців");return}A([...N,{playerId:re[0].id,teamId:U,assistPlayerId:""}])},Ho=U=>{A(N.filter((re,ie)=>ie!==U))},od=(U,re,ie)=>{A(N.map((Ue,jn)=>{if(jn!==U)return Ue;const Nn={...Ue,[re]:ie};return Nn.assistPlayerId===Nn.playerId&&(Nn.assistPlayerId=""),Nn}))},ks=()=>{v("0"),E("0"),A([]),k(!1),g(null),fe(null),s.length>=2&&(R(s[0].id),S(s[1].id))},ad=async()=>{if(C===D){alert("Виберіть різні команди");return}if(je){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=N.map(re=>({id:Ws(),playerId:re.playerId,teamId:re.teamId,...re.assistPlayerId?{assistPlayerId:re.assistPlayerId}:{},...re.minute?{minute:re.minute}:{}}));x?a(Q.id,x,{team1Id:C,team2Id:D,score1:me,score2:Ge,goals:U}).catch(()=>{}):o(Q.id,{team1Id:C,team2Id:D,score1:me,score2:Ge,goals:U,timestamp:Date.now()}).catch(()=>{}),ks()},ld=U=>{g(U.id),R(U.team1Id),S(U.team2Id),v(U.score1.toString()),E(U.score2.toString()),fe(U.timestamp),A(U.goals.map(re=>({playerId:re.playerId,teamId:re.teamId,assistPlayerId:re.assistPlayerId||"",minute:re.minute}))),k(!0)},zl=()=>{ks()},nm=async()=>{if(!W||!te||!be){alert("Заповніть всі поля");return}if(te===be){alert("Виберіть різні команди");return}h(Q.id,W,te,be).catch(()=>{}),T(!1),q(""),ce(""),$e("")},rm=U=>{const re=new Map;return U.forEach(ie=>{const Ue=`${ie.playerId}|${ie.teamId}|${ie.assistPlayerId||""}`,jn=re.get(Ue)??{playerId:ie.playerId,teamId:ie.teamId,assistPlayerId:ie.assistPlayerId,count:0,minutes:[]};jn.count++,ie.minute&&jn.minutes.push(ie.minute),re.set(Ue,jn)}),Array.from(re.values())},qo=Xp(Q),cd=new Map(qo.map(U=>[U.playerId,U])),br=n3(Q),Ar=Q.mvpPlayerId?cd.get(Q.mvpPlayerId):void 0,Ko=U=>f(Q.id,{mvpPlayerId:U}),tn=eR(Q),Qo=_.filter(U=>U.gameDayId===Q.id),Fi=U=>f(Q.id,{finishedAt:U?Date.now():null}).catch(()=>{}),ud=async()=>{V(!0);try{const U=await Nz({gameDay:Q,title:ri(Q.date),subtitle:Zf(Q.date),standings:z,dayStats:qo,achievements:Qo,players:i,teams:s,footer:`${window.location.host}/futsal-league/`.replace(/\/$/,"")});await Cz(U,`futsal-${Q.date}.png`,ri(Q.date))}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{V(!1)}};return l.jsxs(dn,{children:[l.jsxs(Uz,{children:[l.jsx(GC,{style:{margin:0},children:"Ігровий день"}),l.jsx(Ps,{style:{margin:0},children:ri(Q.date)}),l.jsxs(Bz,{children:[Zf(Q.date),Q.name&&Q.name!==ri(Q.date)&&l.jsx("span",{className:"tag",children:Q.name})]})]}),Q.finishedAt&&l.jsxs(Yz,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"✓ Ігровий день завершено"}),l.jsxs("span",{children:[new Date(Q.finishedAt).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})," · результати прогнозів опубліковано",n&&!Q.mvpPlayerId&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("a",{href:"#mvp",onClick:U=>{var re;U.preventDefault(),(re=document.getElementById("mvp"))==null||re.scrollIntoView({behavior:"smooth"})},children:"обери MVP дня"})]})]})]}),n&&l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Fi(!1),children:"Відновити день"})]}),Q.liveMatch&&l.jsxs(zz,{to:`/game-day/${Q.id}/live`,children:[l.jsxs("span",{children:[l.jsx(Fz,{})," Наживо: ",pe(Q.liveMatch.team1Id)," ",l.jsxs("strong",{children:[Q.liveMatch.score1,":",Q.liveMatch.score2]})," ",pe(Q.liveMatch.team2Id)]}),l.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),Z0(Q)&&l.jsx(Az,{day:Q,teams:s,players:i}),Q.playerTeamAssignments.length===0&&Q.matches.length===0&&Q.date>=new Date().toISOString().slice(0,10)&&l.jsx(kz,{}),l.jsx(n9,{children:z.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Немає даних"}),l.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):l.jsx(XC,{stats:z})}),l.jsxs(_e,{children:[l.jsx(Fe,{children:"Матчі"}),Q.matches.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає матчів"}),l.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):l.jsx($F,{children:Ol(Q.matches).map((U,re)=>l.jsxs(jF,{match:U,team1:s.find(ie=>ie.id===U.team1Id),team2:s.find(ie=>ie.id===U.team2Id),caption:`Матч ${re+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&l.jsx(Dz,{children:rm(U.goals).map((ie,Ue,jn)=>{var Nn,dd;return l.jsxs($z,{children:[l.jsxs("span",{style:{whiteSpace:"nowrap"},children:[l.jsx(dz,{$color:((Nn=s.find(zi=>zi.id===ie.teamId))==null?void 0:Nn.color)??"#8a8a7c",title:(dd=s.find(zi=>zi.id===ie.teamId))==null?void 0:dd.name}),Je(ie.playerId)]}),ie.count>1&&` ×${ie.count}`,ie.assistPlayerId&&l.jsxs(YE,{children:[" (пас: ",Je(ie.assistPlayerId),")"]}),ie.minutes.length>0&&l.jsxs(YE,{children:[" ",ie.minutes.map(zi=>`${zi}'`).join(", ")]}),Ue<jn.length-1&&", "]},Ue)})}),n&&l.jsxs(Wz,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>ld(U),disabled:x===U.id,children:"Редагувати"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>{window.confirm("Видалити цей матч?")&&c(Q.id,U.id).catch(()=>{})},children:"Видалити"})]})]},U.id))}),n&&I&&l.jsxs(Mz,{ref:ue,children:[l.jsx(Fe,{style:{fontSize:"16px",marginBottom:"20px"},children:x?"✏️ Редагування матчу":"🆕 Новий матч"}),l.jsxs(Cu,{style:{marginBottom:"20px"},children:[l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsx(At,{children:"Команда 1"}),l.jsx(Qt,{value:C,onChange:U=>R(U.target.value),children:s.map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]}),l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsx(At,{children:"Команда 2"}),l.jsx(Qt,{value:D,onChange:U=>S(U.target.value),children:ye().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),l.jsxs(Cu,{style:{marginBottom:"20px"},children:[l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsxs(At,{children:["Рахунок ",pe(C)]}),l.jsx(XE,{type:"text",inputMode:"numeric",value:w,onChange:U=>{const re=U.target.value;(re===""||/^\d+$/.test(re))&&v(re)},onBlur:()=>{w===""&&v("0")}}),Le&&l.jsxs(ZE,{children:["Голів (",Qe,") більше ніж рахунок (",me,")"]})]}),l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsxs(At,{children:["Рахунок ",pe(D)]}),l.jsx(XE,{type:"text",inputMode:"numeric",value:b,onChange:U=>{const re=U.target.value;(re===""||/^\d+$/.test(re))&&E(re)},onBlur:()=>{b===""&&E("0")}}),Ie&&l.jsxs(ZE,{children:["Голів (",Ze,") більше ніж рахунок (",Ge,")"]})]})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Голи та асисти (необов'язково)"}),l.jsxs(xn,{children:[l.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Ht(C),children:["⚽ + ",pe(C)]}),l.jsxs(ae,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>Ht(D),children:["⚽ + ",pe(D)]})]})]}),N.map((U,re)=>{const ie=Y(U.teamId);return l.jsxs(Vz,{children:[l.jsx(HC,{$color:Me(U.teamId),children:pe(U.teamId)}),l.jsx(Qt,{"aria-label":"Автор голу",value:U.playerId,onChange:Ue=>od(re,"playerId",Ue.target.value),style:{flex:1,minWidth:"140px"},children:ie.map(Ue=>l.jsxs("option",{value:Ue.id,children:["⚽ ",Ue.name]},Ue.id))}),l.jsx(Oz,{children:"пас"}),l.jsxs(Qt,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:Ue=>od(re,"assistPlayerId",Ue.target.value),style:{flex:1,minWidth:"140px"},children:[l.jsx("option",{value:"",children:"— без асиста —"}),ie.filter(Ue=>Ue.id!==U.playerId).map(Ue=>l.jsxs("option",{value:Ue.id,children:["🅰️ ",Ue.name]},Ue.id))]}),l.jsx(t9,{children:l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>Ho(re),children:"✕"})})]},re)}),l.jsxs(xn,{style:{marginTop:"20px"},children:[l.jsx(ae,{onClick:ad,disabled:je,children:x?"✓ Зберегти":"+ Додати"}),l.jsx(ae,{$variant:"ghost",onClick:zl,children:"Скасувати"})]})]}),n&&!I&&l.jsxs(Xz,{children:[l.jsx(ae,{onClick:()=>e(`/game-day/${Q.id}/live`),children:Q.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),l.jsx(ae,{$variant:"secondary",onClick:()=>k(!0),children:"Внести зіграний матч"})]})]}),Q.matches.length>0&&l.jsxs(_e,{id:"mvp",children:[l.jsx(Fe,{children:"MVP дня"}),l.jsxs(Hz,{children:[l.jsx("div",{style:{flex:1,minWidth:"200px"},children:Q.mvpPlayerId?l.jsxs(l.Fragment,{children:[l.jsx(qz,{children:Je(Q.mvpPlayerId)}),Ar&&l.jsxs(JE,{children:["⚽ ",Ar.goals," · 🅰️ ",Ar.assists," · ",Ar.wins,"В ",Ar.draws,"Н ",Ar.losses,"П"]})]}):l.jsxs(JE,{children:["Ще не обрано",br&&l.jsxs(l.Fragment,{children:[" · за статистикою кандидат: ",l.jsx("strong",{children:Je(br)})]})]})}),n&&l.jsxs(xn,{children:[l.jsxs(Qt,{"aria-label":"MVP дня",value:Q.mvpPlayerId||"",onChange:U=>Ko(U.target.value),style:{minWidth:"200px"},children:[l.jsx("option",{value:"",children:"— не обрано —"}),qo.map(U=>l.jsxs("option",{value:U.playerId,children:[Je(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!Q.mvpPlayerId&&br&&l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>Ko(br),children:"Обрати кандидата"})]})]})]}),Qo.length>0&&l.jsxs(_e,{children:[l.jsx(Fe,{children:"Досягнення дня"}),l.jsx(Kz,{children:Qo.map((U,re)=>{const ie=K0[U.achievementId];return l.jsxs(Qz,{title:ie.description,children:[ie.icon," ",ie.title," — ",Je(U.playerId)]},re)})})]}),l.jsx(Pz,{day:Q,teams:s,players:i}),tn.matches>0&&!tR(tn)&&l.jsxs(Gz,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"⚠️ Неповний склад."})," ",tn.incompleteMatches>0&&l.jsxs(l.Fragment,{children:["У ",tn.incompleteMatches," з ",tn.matches," матчів не записано жодного гравця"," ",tn.missingTeamIds.map(U=>`«${pe(U)}»`).join(", "),"."," "]}),tn.thinTeams.length>0&&l.jsxs(l.Fragment,{children:["Мало гравців у"," ",tn.thinTeams.map(U=>`«${pe(U.teamId)}» (${U.players})`).join(", "),"."," "]}),l.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&l.jsx(ae,{$size:"sm",onClick:()=>e(`/game-day/${Q.id}/edit`),children:"✏️ Доповнити склад"})]}),l.jsxs(Jz,{children:[n&&!Q.finishedAt&&Q.matches.length>0&&l.jsx(ae,{$variant:"secondary",onClick:()=>Fi(!0),disabled:!!Q.liveMatch,title:Q.liveMatch?"Спершу заверши матч, що йде наживо":"Опублікувати результати дня і прогнозів",children:Q.liveMatch?"Спершу заверши матч наживо":"Завершити ігровий день"}),Q.matches.length>0&&l.jsx(ae,{$variant:"secondary",onClick:ud,disabled:De,children:De?"Готуємо картинку…":"Поділитися"}),n&&l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",onClick:()=>T(!0),children:"Трансфер"}),l.jsx(ae,{$variant:"secondary",onClick:()=>e(`/game-day/${Q.id}/edit`),children:"Склад і назва"}),l.jsx(ae,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${Q.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(Q.id),e("/"))},children:"Видалити день"})]})]}),n&&P&&l.jsx(Zz,{onClick:()=>T(!1),children:l.jsxs(e9,{onClick:U=>U.stopPropagation(),children:[l.jsx(Fe,{children:"Трансфер гравця"}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Гравець"}),l.jsxs(Qt,{value:W,onChange:U=>q(U.target.value),children:[l.jsx("option",{value:"",children:"Виберіть гравця"}),Q.playerTeamAssignments.map(U=>{const re=i.find(Ue=>Ue.id===U.playerId),ie=s.find(Ue=>Ue.id===U.teamId);return l.jsxs("option",{value:U.playerId,children:[re==null?void 0:re.name," (",ie==null?void 0:ie.name,")"]},U.playerId)})]})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"З команди"}),l.jsx(Qt,{value:te,disabled:!0,style:{opacity:.7},children:l.jsx("option",{value:"",children:te?pe(te):"Автоматично"})})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"До команди"}),l.jsxs(Qt,{value:be,onChange:U=>$e(U.target.value),disabled:!te,children:[l.jsx("option",{value:"",children:"Виберіть команду"}),de().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))]})]}),l.jsxs(xn,{children:[l.jsx(ae,{onClick:nm,disabled:!be,children:"✓ Трансфер"}),l.jsx(ae,{$variant:"ghost",onClick:()=>T(!1),children:"Скасувати"})]})]})})]})},np={name:"За імʼям",newest:"Спершу нові",oldest:"Спершу старі"},iR=(t,e,n)=>{const r=(s,i)=>n(s).localeCompare(n(i),"uk");return t.slice().sort((s,i)=>{if(e==="name")return r(s,i);const o=(s.createdAt??0)-(i.createdAt??0);return(e==="newest"?-o:o)||r(s,i)})},s9=Cn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,i9=$(_e)`
  animation: ${s9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,o9=$.div`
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
`,a9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,l9=$.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,c9=$.span`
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
`,u9=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,d9=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=Gt(),{isAdmin:s}=ar(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(null),[f,m]=M.useState(""),[_,I]=M.useState("name"),k=M.useMemo(()=>iR(t,_,R=>R.name),[t,_]),P=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),c(""),o(!1)},T=(R,D)=>{h(R),m(D)},x=async R=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(R,{name:f.trim()}),h(null),m("")},g=async R=>{window.confirm("Видалити цього гравця?")&&await r(R)},C=R=>R.split(" ").map(D=>D[0]).join("").slice(0,2);return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Ps,{style:{margin:0},children:"Гравці"}),l.jsx(c9,{children:t.length})]}),l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px",flexWrap:"wrap"},children:[l.jsx(Qt,{"aria-label":"Сортування гравців",value:_,onChange:R=>I(R.target.value),style:{width:"auto"},children:Object.keys(np).map(R=>l.jsx("option",{value:R,children:np[R]},R))}),s&&l.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]})]}),i&&l.jsxs(i9,{children:[l.jsx(Fe,{children:"Новий гравець"}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Імʼя гравця"}),l.jsx(cs,{type:"text",value:a,onChange:R=>c(R.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:R=>R.key==="Enter"&&P(),autoFocus:!0})]}),l.jsxs(xn,{children:[l.jsx(ae,{onClick:P,children:"Додати"}),l.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(_e,{children:t.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає гравців"}),l.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):l.jsx(Vi,{children:l.jsxs(Fl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{style:{width:"50px"},children:"#"}),l.jsx(xe,{children:"Гравець"}),s&&l.jsx(xe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:k.map((R,D)=>l.jsxs(Oi,{children:[l.jsx(ge,{children:l.jsx(u9,{children:D+1})}),l.jsx(ge,{children:d===R.id?l.jsx(cs,{type:"text",value:f,onChange:S=>m(S.target.value),onKeyPress:S=>S.key==="Enter"&&x(R.id),autoFocus:!0,style:{maxWidth:"300px"}}):l.jsxs(a9,{children:[l.jsx(o9,{children:C(R.name)}),l.jsx(l9,{children:l.jsx(Fr,{playerId:R.id,children:l.jsx(vl,{name:R.name})})})]})}),s&&l.jsx(ge,{style:{textAlign:"right"},children:l.jsx(xn,{style:{justifyContent:"flex-end"},children:d===R.id?l.jsxs(l.Fragment,{children:[l.jsx(ae,{$size:"sm",onClick:()=>x(R.id),children:"✓ Зберегти"}),l.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>T(R.id,R.name),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>g(R.id),children:"✕"})]})})})]},R.id))})]})})})]})},h9=Cn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,f9=$(_e)`
  animation: ${h9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,p9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,eT=$.input`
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
`,m9=$.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,g9=$.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,y9=$.span`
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
`,x9=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,v9=$.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,_9=$.button`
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
`,w9=u3.map(t=>t.hex),I9=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=Gt(),{isAdmin:s}=ar(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(bt.blue),[f,m]=M.useState(null),[_,I]=M.useState(""),[k,P]=M.useState(""),T=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),c(""),h(bt.blue),o(!1)},x=(R,D,S)=>{m(R),I(D),P(S)},g=async R=>{if(!_.trim()){alert("Введіть назву команди");return}await n(R,{name:_.trim(),color:k}),m(null),I(""),P("")},C=async R=>{window.confirm("Видалити цю команду?")&&await r(R)};return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(Ps,{style:{margin:0},children:"Команди"}),l.jsx(y9,{children:t.length})]}),s&&l.jsx(ae,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&l.jsxs(f9,{children:[l.jsx(Fe,{children:"Нова команда"}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Назва команди"}),l.jsx(cs,{type:"text",value:a,onChange:R=>c(R.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Колір команди"}),l.jsxs(p9,{children:[l.jsx(eT,{type:"color",value:d,onChange:R=>h(R.target.value)}),l.jsx(m9,{$color:d,children:a||"Нова команда"})]}),l.jsx(v9,{children:w9.map(R=>l.jsx(_9,{$color:R,$isSelected:d===R,onClick:()=>h(R),type:"button"},R))})]}),l.jsxs(xn,{children:[l.jsx(ae,{onClick:T,children:"Створити команду"}),l.jsx(ae,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(_e,{children:t.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає команд"}),l.jsx("p",{children:"Створіть команди для проведення матчів"})]}):l.jsx(Vi,{children:l.jsxs(Fl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{style:{width:"50px"},children:"#"}),l.jsx(xe,{children:"Команда"}),s&&l.jsx(xe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((R,D)=>l.jsxs(Oi,{children:[l.jsx(ge,{children:l.jsx(x9,{children:D+1})}),l.jsx(ge,{children:f===R.id?l.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[l.jsx(cs,{type:"text",value:_,onChange:S=>I(S.target.value),style:{maxWidth:"200px"}}),l.jsx(eT,{type:"color",value:k,onChange:S=>P(S.target.value),style:{width:"48px",height:"40px"}})]}):l.jsx(g9,{$color:R.color,children:R.name})}),s&&l.jsx(ge,{style:{textAlign:"right"},children:l.jsx(xn,{style:{justifyContent:"flex-end"},children:f===R.id?l.jsxs(l.Fragment,{children:[l.jsx(ae,{$size:"sm",onClick:()=>g(R.id),children:"✓ Зберегти"}),l.jsx(ae,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>x(R.id,R.name,R.color),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>C(R.id),children:"✕"})]})})})]},R.id))})]})})})]})},E9=$.label`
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
`,tT=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Zp=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=Gt();if(t.length===0)return null;const r=t.find(s=>s.id===e);return l.jsxs(E9,{title:r?`${tT(r.startDate)} — ${tT(r.endDate)}`:"Уся історія",children:["📅 Сезон",l.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[l.jsx("option",{value:"",children:"Весь час"}),t.map(s=>l.jsx("option",{value:s.id,children:s.name},s.id))]})]})},T9=$.div`
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: ${({theme:t})=>t.spacing.md};

  ${Fe} {
    margin: 0;
  }
  .hint {
    font-size: 13px;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
`,S9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,b9=$.div`
  display: flex;
  flex-direction: column;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 16px;
  transition: border-color ${({theme:t})=>t.transitions.fast};

  &:hover {
    border-color: ${({theme:t})=>t.colors.text.secondary};
  }

  .top {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .medal {
    width: 44px;
    height: 44px;
    flex-shrink: 0;
    border-radius: 50%;
    display: grid;
    place-items: center;
    font-size: 22px;
    background: ${({theme:t})=>t.colors.surfaceElevated};
    box-shadow: 0 0 0 1px ${({theme:t})=>t.colors.border}, 0 0 0 4px ${({theme:t})=>t.colors.backgroundSecondary},
      0 0 0 5px rgba(255, 252, 225, 0.18);
  }
  .title {
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: ${({theme:t})=>t.colors.text.secondary};
  }
  .names {
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 18px;
    font-weight: 700;
    line-height: 1.25;
    margin-top: 2px;
  }
  .value {
    margin-top: 14px;
    font-family: ${({theme:t})=>t.typography.heading};
    font-size: 22px;
    font-weight: 700;
    font-style: italic;
    color: ${({theme:t})=>t.colors.text.primary};
  }
  .runner {
    margin-top: auto;
    padding-top: 10px;
    border-top: 1px solid ${({theme:t})=>t.colors.borderLight};
    font-size: 13px;
    color: ${({theme:t})=>t.colors.text.secondary};
    display: flex;
    justify-content: space-between;
    gap: 8px;

    a {
      color: ${({theme:t})=>t.colors.text.muted};
    }
  }
  .value + .runner {
    margin-top: 12px;
  }
`,nT=({groups:t,playerName:e})=>l.jsx(l.Fragment,{children:t.map((n,r)=>l.jsxs(gn.Fragment,{children:[r>0&&", ",n.map((s,i)=>l.jsxs(gn.Fragment,{children:[i>0&&" + ",l.jsx(Fr,{playerId:s,children:e(s)})]},s))]},n.join("+")))}),A9=({awards:t,title:e,playerName:n})=>t.length===0?null:l.jsxs(_e,{children:[l.jsxs(T9,{children:[l.jsxs(Fe,{children:["🏆 ",e]}),l.jsx("span",{className:"hint",children:"Нічиї ділять нагороду"})]}),l.jsx(S9,{children:t.map(r=>l.jsxs(b9,{children:[l.jsxs("div",{className:"top",children:[l.jsx("span",{className:"medal","aria-hidden":"true",children:r.icon}),l.jsxs("div",{style:{minWidth:0},children:[l.jsx("div",{className:"title",children:r.title}),l.jsx("div",{className:"names",children:l.jsx(nT,{groups:r.winners,playerName:n})})]})]}),l.jsx("div",{className:"value",children:r.value}),r.runnerUp&&l.jsxs("div",{className:"runner",children:[l.jsxs("span",{children:["2-ге: ",l.jsx(nT,{groups:r.runnerUp.ids.map(s=>[s]),playerName:n})]}),l.jsx("span",{children:r.runnerUp.value})]})]},r.id))})]}),_x=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,ca=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},ua=(t,e,n)=>{const r=Math.max(0,...t.map(e)),s=t.filter(a=>e(a)<r&&e(a)>0);if(!s.length)return;const i=Math.max(...s.map(e)),o=s.filter(a=>e(a)===i);return{ids:o.map(a=>a.playerId),value:n(o[0])}},rT=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},P9=(t,e,n,r)=>{const s=e.filter(g=>g.totalMatches>0);if(s.length===0)return[];const i=[],o=g=>g.map(C=>[C.playerId]),a=ca(s,g=>g.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${rT(a[0].totalGoals,"гол","голи","голів")}`,runnerUp:ua(s,g=>g.totalGoals,g=>`${g.totalGoals}`)});const c=ca(s,g=>g.totalAssists);c.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(c),value:`${c[0].totalAssists} ${rT(c[0].totalAssists,"асист","асисти","асистів")}`,runnerUp:ua(s,g=>g.totalAssists,g=>`${g.totalAssists}`)});const d=ca(s,g=>g.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`,runnerUp:ua(s,g=>g.mvpCount,g=>`${g.mvpCount}×`)});const h=Math.max(...s.map(g=>g.totalMatches)),f=s.filter(g=>g.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=ca(f,g=>g.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`,runnerUp:ua(f,g=>g.winRate,g=>`${g.winRate}%`)});const _=ca(s,g=>g.gameDaysPlayed);_.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(_),value:`${_[0].gameDaysPlayed} з ${t.filter(g=>g.matches.length>0).length} днів`,runnerUp:ua(s,g=>g.gameDaysPlayed,g=>`${g.gameDaysPlayed}`)});const I=ca(s,g=>g.cleanSheets);I.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(I),value:`${I[0].cleanSheets} сухих матчів`,runnerUp:ua(s,g=>g.cleanSheets,g=>`${g.cleanSheets}`)});const[k]=LC(n,5);k&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[k.a,k.b]],value:`${Math.round(yr(k.record)*100)}% перемог разом (${k.record.matches} матчів)`});const P=new Set(t.map(g=>g.id));let T=0,x=[];return Object.entries(r.history).forEach(([g,C])=>{var v;if((v=r.ratings[g])!=null&&v.provisional)return;const R=C.findIndex(b=>P.has(b.gameDayId));if(R<0)return;let D=R;C.forEach((b,E)=>P.has(b.gameDayId)&&(D=E));const S=R>0?C[R-1].rating:Yt,w=C[D].rating-S;w>T?(T=w,x=[g]):w===T&&w>0&&x.push(g)}),x.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:x.map(g=>[g]),value:`+${T} рейтингу`}),i},em=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=Gt(),i=n.find(h=>h.id===r)??null,o=M.useMemo(()=>_x(t,i),[t,i]),a=M.useMemo(()=>RC(e,o),[e,o]),c=M.useMemo(()=>i?$C(o):s,[i,o,s]),d=M.useMemo(()=>MC(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:c,careerElo:s,chemistry:d}},Pe={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},rd=(t=600)=>{const e=M.useRef(null),[n,r]=M.useState(t);return M.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var c;const a=(c=o[0])==null?void 0:c.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},r_=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},_l=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),sd=$.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,id=$.div`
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
`,ho=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,oR=$.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,vg=230,In={top:14,right:96,bottom:26,left:40},k9=t=>{const[e,n]=t.split(" ");return n?`${e} ${n[0]}.`:e},C9=$.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;

  button {
    font: inherit;
    font-size: 12px;
    padding: 4px 10px;
    border-radius: 999px;
    border: 1px solid ${({theme:t})=>t.colors.border};
    background: transparent;
    color: ${({theme:t})=>t.colors.text.secondary};
    cursor: pointer;
  }
  button[aria-pressed='true'] {
    color: ${({theme:t})=>t.colors.text.primary};
    border-color: ${({theme:t})=>t.colors.text.primary};
  }
`,R9=({elo:t,playerIds:e,playerName:n})=>{const{ref:r,width:s}=rd(),[i,o]=M.useState(null),[a,c]=M.useState(null),{dates:d,series:h}=M.useMemo(()=>{const v=new Set;e.forEach(N=>(t.history[N]??[]).forEach(A=>v.add(A.date)));const b=[...v].sort(),E=e.map(N=>{const A=new Map((t.history[N]??[]).map(ue=>[ue.date,ue.rating]));let Z=null;const fe=b.map(ue=>(A.has(ue)&&(Z=A.get(ue)),Z));return fe.length&&t.ratings[N]&&(fe[fe.length-1]=t.ratings[N].rating),{id:N,values:fe}});return{dates:b,series:E}},[t,e]);if(d.length<2)return null;const f=h.flatMap(v=>v.values.filter(b=>b!==null)),m=r_(Math.min(Yt,...f),Math.max(...f)),_=m[0],I=m[m.length-1],k=Math.max(s-In.left-In.right,10),P=vg-In.top-In.bottom,T=v=>In.left+v/(d.length-1)*k,x=v=>In.top+P-(v-_)/(I-_||1)*P,g=Math.max(1,Math.ceil(d.length/Math.max(2,Math.floor(k/70)))),C=v=>v.map((b,E)=>b===null?null:`${v.slice(0,E).some(N=>N!==null)?"L":"M"}${T(E)},${x(b)}`).filter(Boolean).join(" "),R=h.map(v=>({id:v.id,v:v.values[v.values.length-1]??Yt})).sort((v,b)=>b.v-v.v).map(v=>({...v,ly:x(v.v)}));for(let v=1;v<R.length;v++)R[v].ly=Math.max(R[v].ly,R[v-1].ly+14);const D=v=>{const b=v.currentTarget.getBoundingClientRect(),E=Math.round((v.clientX-b.left)/b.width*(d.length-1));c(Math.max(0,Math.min(d.length-1,E)))},S=v=>i!==null&&i!==v,w=a===null?[]:h.map(v=>({id:v.id,v:v.values[a]})).filter(v=>v.v!==null).sort((v,b)=>b.v-v.v);return l.jsxs(l.Fragment,{children:[l.jsx(C9,{role:"group","aria-label":"Виділити гравця",children:e.map(v=>l.jsx("button",{type:"button","aria-pressed":i===v,onClick:()=>o(i===v?null:v),children:n(v)},v))}),l.jsxs(sd,{ref:r,children:[l.jsxs("svg",{width:s,height:vg,role:"img","aria-label":"Рейтинг лідерів по ігрових днях",children:[m.map(v=>l.jsxs("g",{children:[l.jsx("line",{x1:In.left,x2:In.left+k,y1:x(v),y2:x(v),stroke:Pe.grid,strokeWidth:1}),l.jsx("text",{x:In.left-8,y:x(v),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Pe.axisText,children:v})]},v)),d.map((v,b)=>b%g===0?l.jsx("text",{x:T(b),y:vg-6,textAnchor:"middle",fontSize:11,fill:Pe.axisText,children:_l(v)},v):null),h.map(v=>l.jsx("path",{d:C(v.values),fill:"none",stroke:Pe.line,strokeWidth:i===v.id?2.5:2,strokeOpacity:S(v.id)?.15:i===v.id?1:.55,strokeLinejoin:"round",strokeLinecap:"round"},v.id)),R.map(v=>l.jsxs("g",{opacity:S(v.id)?.3:1,children:[l.jsx("circle",{cx:T(d.length-1),cy:x(v.v),r:4,fill:Pe.line,stroke:Pe.surface,strokeWidth:2}),l.jsxs("text",{x:T(d.length-1)+10,y:v.ly,dy:"0.32em",fontSize:11,fill:"#c9c7b4",children:[k9(n(v.id))," ",l.jsx("tspan",{fontWeight:700,fill:"#fffce1",children:v.v})]})]},v.id)),a!==null&&l.jsx("line",{x1:T(a),x2:T(a),y1:In.top,y2:In.top+P,stroke:Pe.axisText,strokeWidth:1,pointerEvents:"none"}),l.jsx("rect",{x:In.left,y:In.top,width:k,height:P,fill:"transparent",onPointerMove:D,onPointerDown:D,onPointerLeave:()=>c(null)})]}),a!==null&&w.length>0&&l.jsxs(id,{$x:T(a),$y:In.top+P/2,$flip:T(a)>s*.55,children:[l.jsx("div",{className:"muted",children:_l(d[a])}),w.map(v=>l.jsxs("div",{children:[n(v.id)," ",l.jsx("strong",{children:v.v})]},v.id))]})]})]})},_g=180,cr={top:16,right:8,bottom:26,left:32},j9=2,sT=4,iT=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},aR=({days:t})=>{const{ref:e,width:n}=rd(),[r,s]=M.useState(null),i=Math.max(1,...t.map(P=>P.goals+P.assists)),o=r_(0,i,3),a=o[o.length-1],c=Math.max(n-cr.left-cr.right,10),d=_g-cr.top-cr.bottom,h=c/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=P=>cr.left+h*P+h/2,_=P=>P/a*d,I=cr.top+d,k=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(c/60))));return l.jsxs(sd,{ref:e,children:[l.jsxs(oR,{children:[l.jsxs("span",{children:[l.jsx(ho,{$color:Pe.goals}),"Голи"]}),l.jsxs("span",{children:[l.jsx(ho,{$color:Pe.assists}),"Асисти"]})]}),l.jsxs("svg",{width:n,height:_g,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(P=>l.jsxs("g",{children:[l.jsx("line",{x1:cr.left,x2:cr.left+c,y1:I-_(P),y2:I-_(P),stroke:Pe.grid,strokeWidth:1}),l.jsx("text",{x:cr.left-8,y:I-_(P),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Pe.axisText,children:P})]},P)),t.map((P,T)=>{const x=m(T)-f/2,g=_(P.goals),C=_(P.assists),R=P.assists===0;return l.jsxs("g",{opacity:r===null||r===T?1:.5,children:[g>0&&(R?l.jsx("path",{d:iT(x,I-g,f,g,sT),fill:Pe.goals}):l.jsx("rect",{x,y:I-g,width:f,height:g,fill:Pe.goals})),C>0&&l.jsx("path",{d:iT(x,I-g-C-(g>0?j9:0),f,C,sT),fill:Pe.assists}),T%k===0&&l.jsx("text",{x:m(T),y:_g-6,textAnchor:"middle",fontSize:11,fill:Pe.axisText,children:_l(P.date)}),l.jsx("rect",{x:cr.left+h*T,y:cr.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(T),onPointerDown:()=>s(T),onPointerLeave:()=>s(null)})]},P.gameDayId)})]}),r!==null&&l.jsxs(id,{$x:m(r),$y:I-_(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:_l(t[r].date)}),l.jsxs("div",{children:[l.jsx(ho,{$color:Pe.goals}),"Голи: ",l.jsx("strong",{children:t[r].goals})]}),l.jsxs("div",{children:[l.jsx(ho,{$color:Pe.assists}),"Асисти: ",l.jsx("strong",{children:t[r].assists})]})]})]})},da={win:"#fffce1",draw:"#6b6b5f",loss:"#ff8a7a"},ur=26,oT=14,N9=2,qi=110,D9=44,$9=({stats:t})=>{const{ref:e,width:n}=rd(),[r,s]=M.useState(null),i=[...t].sort((c,d)=>d.winRate-c.winRate||d.totalMatches-c.totalMatches);if(i.length===0)return null;const o=Math.max(n-qi-D9,40),a=i.length*ur;return l.jsxs(l.Fragment,{children:[l.jsxs(oR,{children:[l.jsxs("span",{children:[l.jsx(ho,{$color:da.win}),"Перемоги"]}),l.jsxs("span",{children:[l.jsx(ho,{$color:da.draw}),"Нічиї"]}),l.jsxs("span",{children:[l.jsx(ho,{$color:da.loss}),"Поразки"]})]}),l.jsxs(sd,{ref:e,children:[l.jsxs("svg",{width:n,height:a,role:"img","aria-label":"Перемоги, нічиї та поразки гравців",children:[i.map((c,d)=>{const h=Math.max(c.totalMatches,1),f=[{v:c.wins,c:da.win},{v:c.draws,c:da.draw},{v:c.losses,c:da.loss}].filter(I=>I.v>0);let m=qi;const _=d*ur+(ur-oT)/2;return l.jsxs("g",{opacity:r===null||r===d?1:.45,onPointerEnter:()=>s(d),onPointerDown:()=>s(d),onPointerLeave:()=>s(null),children:[l.jsx("rect",{x:0,y:d*ur,width:n,height:ur,fill:"transparent"}),l.jsx("text",{x:qi-10,y:d*ur+ur/2,dy:"0.32em",textAnchor:"end",fontSize:12,fill:"#c9c7b4",children:c.playerName.length>15?`${c.playerName.slice(0,14)}…`:c.playerName}),f.map((I,k)=>{const P=I.v/h*o,T=Math.max(P-(k<f.length-1?N9:0),1),x=l.jsx("rect",{x:m,y:_,width:T,height:oT,rx:k===0||k===f.length-1?3:0,fill:I.c},k);return m+=P,x}),l.jsxs("text",{x:qi+o+8,y:d*ur+ur/2,dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:[c.winRate,"%"]})]},c.playerId)}),l.jsx("line",{x1:qi+o/2,x2:qi+o/2,y1:0,y2:a,stroke:Pe.axisText,strokeDasharray:"3 4",strokeWidth:1,pointerEvents:"none"})]}),r!==null&&l.jsxs(id,{$x:qi+o/2,$y:r*ur+ur/2,$flip:!1,children:[l.jsx("div",{children:l.jsx("strong",{children:i[r].playerName})}),l.jsxs("div",{className:"muted",children:[i[r].wins,"В · ",i[r].draws,"Н · ",i[r].losses,"П з ",i[r].totalMatches," матчів"]})]})]})]})},wg=260,Ot={top:24,right:16,bottom:36,left:44},aT=(t,e)=>{const n=[];for(let r=0;r<=t+1e-9;r+=e)n.push(Math.round(r*100)/100);return n},M9=({stats:t})=>{const{ref:e,width:n}=rd(),[r,s]=M.useState(null);if(t.length<2)return null;const i=Math.max(.5,...t.map(g=>g.goalsPerMatch)),o=i>1.5?.5:.25,a=Math.ceil(i/o)*o,c=Math.min(3,Math.max(1.5,Math.ceil((Math.max(...t.map(g=>g.pointsPerMatch))+.2)*2)/2)),d=Math.max(n-Ot.left-Ot.right,10),h=wg-Ot.top-Ot.bottom,f=g=>Ot.left+g/a*d,m=g=>Ot.top+h-g/c*h,_=t.reduce((g,C)=>g+C.goalsPerMatch,0)/t.length,I=t.reduce((g,C)=>g+C.pointsPerMatch,0)/t.length,k=new Set([...[...t].sort((g,C)=>C.pointsPerMatch-g.pointsPerMatch).slice(0,2),...[...t].sort((g,C)=>C.goalsPerMatch-g.goalsPerMatch).slice(0,2)].map(g=>g.playerId)),P=[];[...t].filter(g=>k.has(g.playerId)).sort((g,C)=>C.pointsPerMatch-g.pointsPerMatch).forEach(g=>{const C=f(g.goalsPerMatch),R=m(g.pointsPerMatch);P.some(D=>Math.abs(D.y-R)<14&&Math.abs(D.x-C)<70)?k.delete(g.playerId):P.push({x:C,y:R})});const T=t.find(g=>g.playerId===r),x=g=>{const[C,R]=g.split(" ");return R?`${C} ${R[0]}.`:C};return l.jsxs(sd,{ref:e,children:[l.jsxs("svg",{width:n,height:wg,role:"img","aria-label":"Голи за матч проти очок за матч",children:[aT(c,.5).map(g=>l.jsxs("g",{children:[l.jsx("line",{x1:Ot.left,x2:Ot.left+d,y1:m(g),y2:m(g),stroke:Pe.grid,strokeWidth:1}),l.jsx("text",{x:Ot.left-8,y:m(g),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Pe.axisText,children:g})]},`y${g}`)),aT(a,o).map(g=>l.jsx("text",{x:f(g),y:Ot.top+h+16,textAnchor:"middle",fontSize:11,fill:Pe.axisText,children:g},`x${g}`)),l.jsx("text",{x:Ot.left+d,y:wg-2,textAnchor:"end",fontSize:11,fill:Pe.axisText,children:"голів за матч →"}),l.jsx("text",{x:Ot.left,y:Ot.top-12,fontSize:11,fill:Pe.axisText,children:"↑ очок за матч"}),l.jsx("line",{x1:f(_),x2:f(_),y1:Ot.top,y2:Ot.top+h,stroke:Pe.axisText,strokeDasharray:"3 4",strokeWidth:1}),l.jsx("line",{x1:Ot.left,x2:Ot.left+d,y1:m(I),y2:m(I),stroke:Pe.axisText,strokeDasharray:"3 4",strokeWidth:1}),n>500&&l.jsx("text",{x:Ot.left+4,y:m(I)-6,fontSize:10,fill:Pe.axisText,children:"середнє ліги"}),t.map(g=>{const C=f(g.goalsPerMatch),R=m(g.pointsPerMatch),D=r===g.playerId;return l.jsxs("g",{children:[l.jsx("circle",{cx:C,cy:R,r:D?7:5,fill:Pe.line,fillOpacity:r&&!D?.35:.9,stroke:Pe.surface,strokeWidth:2}),k.has(g.playerId)&&!D&&l.jsx("text",{x:C>n*.7?C-9:C+9,y:R,dy:"0.32em",textAnchor:C>n*.7?"end":"start",fontSize:11,fill:"#c9c7b4",pointerEvents:"none",children:x(g.playerName)}),l.jsx("circle",{cx:C,cy:R,r:14,fill:"transparent",onPointerEnter:()=>s(g.playerId),onPointerDown:()=>s(g.playerId),onPointerLeave:()=>s(null)})]},g.playerId)})]}),T&&l.jsxs(id,{$x:f(T.goalsPerMatch),$y:m(T.pointsPerMatch),$flip:f(T.goalsPerMatch)>n*.6,children:[l.jsx("div",{children:l.jsx("strong",{children:T.playerName})}),l.jsxs("div",{className:"muted",children:[T.goalsPerMatch.toFixed(2)," гол/матч · ",T.pointsPerMatch.toFixed(2)," оч/матч"]}),l.jsxs("div",{className:"muted",children:[T.totalMatches," матчів"]})]})]})},V9=Cn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,O9=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Qn=$.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,L9=$.span`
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
`,F9=$.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,z9=$.div`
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
  
  ${({$rank:t})=>t===1&&yn`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${V9} 2s ease-in-out infinite;
  `}
`,U9=$(Fl)`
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
`,B9=$.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,W9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,ha=$.div`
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
`,lT=$.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,G9=$.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,eh=$.button`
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
`,H9=$.div`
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
`,q9=$.div`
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
`,Ig=$.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,th=$.span`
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
`,Eg=3,K9=$.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  padding-bottom: ${({theme:t})=>t.spacing.lg};
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:empty {
    display: none;
  }
`,nh=$.div`
  font-size: 13px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 10px;
`,Q9=()=>{const{teams:t,players:e}=Gt(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=em(),c=M.useMemo(()=>P9(r,s,a,o),[r,s,a,o]),d=E=>{var N;return((N=e.find(A=>A.id===E))==null?void 0:N.name)??"?"},[h,f]=M.useState("rating"),m=E=>i.ratings[E],_=E=>{var N;return((N=t.find(A=>A.id===E))==null?void 0:N.name)||"?"},I=E=>{var N;return((N=t.find(A=>A.id===E))==null?void 0:N.color)||"#8a8a7c"},k=s.filter(E=>E.totalMatches>0||E.totalGoals>0),P=h==="rating"?[...k].sort((E,N)=>{var A,Z;return(((A=m(N.playerId))==null?void 0:A.rating)??0)-(((Z=m(E.playerId))==null?void 0:Z.rating)??0)}):k,T=E=>E.split(" ").map(N=>N[0]).join("").slice(0,2),x=Object.values(i.ratings).filter(E=>{var N;return!E.provisional&&(((N=i.history[E.playerId])==null?void 0:N.length)??0)>1}).filter(E=>k.some(N=>N.playerId===E.playerId)).sort((E,N)=>N.rating-E.rating).slice(0,5).map(E=>E.playerId),g=k.filter(E=>E.totalMatches>=Eg),C=bs(r).filter(E=>E.matches.length>0).map(E=>{const N=Xp(E);return{gameDayId:E.id,date:E.date,goals:E.matches.reduce((A,Z)=>A+Z.score1+Z.score2,0),assists:N.reduce((A,Z)=>A+Z.assists,0)}}),R=k.reduce((E,N)=>E+N.totalGoals,0),D=k.reduce((E,N)=>E+N.totalAssists,0),S=k.reduce((E,N)=>E+N.totalMatches,0),w=k.length,v=k.length>0?Math.round(k.reduce((E,N)=>E+N.winRate,0)/k.length):0,b=k.reduce((E,N)=>E+N.cleanSheets,0);return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsx(Ps,{style:{margin:0},children:"Статистика гравців"}),l.jsx(Zp,{})]}),k.length>0&&l.jsxs(W9,{children:[l.jsxs(ha,{$variant:"primary",children:[l.jsx("div",{className:"stat-value",children:R}),l.jsx("div",{className:"stat-label",children:"Голів"})]}),l.jsxs(ha,{children:[l.jsx("div",{className:"stat-value",children:D}),l.jsx("div",{className:"stat-label",children:"Асистів"})]}),l.jsxs(ha,{children:[l.jsx("div",{className:"stat-value",children:S}),l.jsx("div",{className:"stat-label",children:"Ігор"})]}),l.jsxs(ha,{children:[l.jsx("div",{className:"stat-value",children:w}),l.jsx("div",{className:"stat-label",children:"Гравців"})]}),l.jsxs(ha,{children:[l.jsxs("div",{className:"stat-value",children:[v,"%"]}),l.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),l.jsxs(ha,{children:[l.jsx("div",{className:"stat-value",children:b}),l.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),l.jsxs(_e,{children:[l.jsxs(G9,{children:[l.jsx(eh,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),l.jsx(eh,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),l.jsxs(eh,{$active:h==="results",onClick:()=>f("results"),children:[l.jsx("span",{className:"full",children:"Результати"}),l.jsx("span",{className:"short",children:"В-Н-П"})]}),l.jsxs(eh,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[l.jsx("span",{className:"full",children:"Коефіцієнти"}),l.jsx("span",{className:"short",children:"Середні"})]})]}),k.length>0&&l.jsxs(K9,{children:[h==="rating"&&x.length>1&&l.jsxs(l.Fragment,{children:[l.jsxs(nh,{children:["Рейтинг топ-",x.length," по днях (без новачків на калібруванні)"]}),l.jsx(R9,{elo:i,playerIds:x,playerName:d})]}),h==="goals"&&C.length>1&&l.jsxs(l.Fragment,{children:[l.jsx(nh,{children:"Голи та асисти ліги по ігрових днях"}),l.jsx(aR,{days:C})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsxs(nh,{children:["Перемоги, нічиї, поразки (від ",Eg," матчів)"]}),l.jsx($9,{stats:g})]}),h==="coefficients"&&g.length>1&&l.jsxs(l.Fragment,{children:[l.jsxs(nh,{children:["Хто забиває і хто приносить очки (від ",Eg," матчів)"]}),l.jsx(M9,{stats:g})]})]}),k.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає статистики"}),l.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):l.jsx(Vi,{children:l.jsxs(U9,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{className:"rank",style:{width:"50px"},children:"#"}),l.jsx(xe,{children:"Гравець"}),h==="rating"&&l.jsxs(l.Fragment,{children:[l.jsx(xe,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),l.jsx(xe,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),l.jsx(xe,{style:{textAlign:"center"},children:"Пік"}),l.jsx(xe,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(xe,{style:{textAlign:"center"},children:"Голи"}),l.jsx(xe,{style:{textAlign:"center"},children:"Пас"}),l.jsx(xe,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),l.jsx(xe,{style:{textAlign:"center"},children:"Ігор"}),l.jsx(xe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(xe,{className:"wide",children:"По командах"})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(xe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(xe,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),l.jsx(xe,{style:{textAlign:"center"},children:"Очки"}),l.jsx(xe,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(xe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(xe,{style:{textAlign:"center"},children:"Г/день"}),l.jsx(xe,{style:{textAlign:"center"},children:"Оч/гра"}),l.jsx(xe,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),l.jsx("tbody",{children:P.map((E,N)=>l.jsxs(Oi,{children:[l.jsx(ge,{className:"rank",children:l.jsx(L9,{$rank:N+1,children:N+1})}),l.jsx(ge,{children:l.jsxs(F9,{children:[l.jsx(z9,{className:"avatar",$rank:N+1,children:T(E.playerName)}),l.jsxs("div",{children:[l.jsx(B9,{className:"name",children:l.jsx(Fr,{playerId:E.playerId,children:l.jsx(vl,{name:E.playerName})})}),l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[E.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const A=m(E.playerId);return A?l.jsxs(l.Fragment,{children:[l.jsxs(ge,{style:{textAlign:"center"},children:[l.jsx(Qn,{$variant:"goals",children:A.rating}),A.provisional&&l.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$size:"sm",$variant:A.lastChange>0?"wins":A.lastChange<0?"losses":"default",children:A.lastChange>0?`▲ ${A.lastChange}`:A.lastChange<0?`▼ ${-A.lastChange}`:"—"})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$size:"sm",children:A.peak})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$variant:"matches",$size:"sm",children:E.totalMatches})})]}):l.jsxs(l.Fragment,{children:[l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(lT,{children:"—"})}),l.jsx(ge,{}),l.jsx(ge,{}),l.jsx(ge,{style:{textAlign:"center"},children:E.totalMatches})]})})(),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$variant:"goals",children:E.totalGoals})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{children:E.totalAssists})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$variant:"wins",children:E.goalContributions})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$variant:"matches",children:E.totalMatches})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(th,{$value:E.goalsPerMatch,children:E.goalsPerMatch.toFixed(2)})}),l.jsx(ge,{className:"wide",children:l.jsx(O9,{children:Object.entries(E.goalsByTeam).length>0?Object.entries(E.goalsByTeam).map(([A,Z])=>l.jsxs(HC,{$color:I(A),children:[_(A),": ",Z]},A)):l.jsx(lT,{children:"—"})})})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(ge,{style:{textAlign:"center"},children:l.jsxs(q9,{title:`${E.wins} перемог, ${E.draws} нічиїх, ${E.losses} поразок`,children:[l.jsx(Ig,{$type:"win",children:E.wins}),l.jsx(Ig,{$type:"draw",children:E.draws}),l.jsx(Ig,{$type:"loss",children:E.losses})]})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsxs("div",{children:[l.jsxs(Qn,{$variant:E.winRate>=50?"wins":"default",$size:"sm",children:[E.winRate,"%"]}),l.jsx(H9,{$value:E.winRate,$color:E.winRate>=50?"#fffce1":"#8a8a7c"})]})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{$variant:"goals",children:E.points})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(Qn,{children:E.cleanSheets})})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(th,{$value:E.goalsPerMatch,children:E.goalsPerMatch.toFixed(2)})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(th,{$value:E.goalsPerGameDay,children:E.goalsPerGameDay.toFixed(2)})}),l.jsx(ge,{style:{textAlign:"center"},children:l.jsx(th,{$value:E.pointsPerMatch,children:E.pointsPerMatch.toFixed(2)})}),l.jsxs(ge,{style:{textAlign:"center"},children:[l.jsxs(Qn,{$variant:E.goalDifference>0?"wins":E.goalDifference<0?"losses":"default",children:[E.goalDifference>0?"+":"",E.goalDifference]}),l.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[E.teamGoalsFor,":",E.teamGoalsAgainst]})]})]})]},E.playerId))})]})})]}),l.jsx(A9,{awards:c,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d})]})},Y9=[3,5,10],J9=$.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,X9=$.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,Z9=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,e8=$.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,t8=$.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,n8=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,r8=$.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,s8=$.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,i8=$.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,o8=$.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,a8=$.th`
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
`,lR=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),cT=(t,e)=>{const n=lR(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},l8=(t,e)=>lR(t,e)>.45?"#0e100f":"#fffce1",Tg=$.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,c8=$.div`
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
`,u8=$.div`
  @media (min-width: 768px) {
    display: none;
  }
`,d8=$.div`
  @media (max-width: 767px) {
    display: none;
  }
`,uT=$.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,h8=$.div`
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
`,rh=t=>`${Math.round(t*100)}%`,f8=()=>{const{players:t}=Gt(),{chemistry:e,playerStats:n}=em(),[r,s]=M.useState(3),i=P=>{var T;return((T=t.find(x=>x.id===P))==null?void 0:T.name)??"?"},o=M.useMemo(()=>LC(e,r),[e,r]),a=o.slice(0,5),c=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(P=>P.totalMatches>0).sort((P,T)=>T.totalMatches-P.totalMatches).map(P=>P.playerId),[h,f]=M.useState(""),m=h||d[0]||"",_=m?OC(e,m,r):[],I=jC(n),k=P=>l.jsxs(e8,{children:[l.jsxs(t8,{children:[l.jsx(Fr,{playerId:P.a,children:i(P.a)})," + ",l.jsx(Fr,{playerId:P.b,children:i(P.b)}),l.jsxs(n8,{children:[P.record.matches," матчів разом · ",P.record.wins,"В ",P.record.draws,"Н ",P.record.losses,"П"]})]}),l.jsx(r8,{$value:yr(P.record)-I+.5,title:"Відсоток перемог разом",children:rh(yr(P.record))})]},`${P.a}-${P.b}`);return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsx(Ps,{style:{margin:0},children:"Дуети"}),l.jsx(Zp,{})]}),l.jsx(_e,{children:l.jsxs(J9,{children:["Мінімум матчів разом:",Y9.map(P=>l.jsxs(X9,{$active:r===P,onClick:()=>s(P),children:[P,"+"]},P))]})}),o.length===0?l.jsx(_e,{children:l.jsxs(Zt,{children:[l.jsx("p",{children:"Замало даних"}),l.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):l.jsxs(Z9,{children:[l.jsxs(_e,{children:[l.jsx(Fe,{children:"Найкращі зв'язки"}),a.map(k)]}),c.length>0&&l.jsxs(_e,{children:[l.jsx(Fe,{children:"Не складається"}),c.map(k)]})]}),d.length>1&&l.jsx(u8,{children:l.jsxs(_e,{children:[l.jsx(Fe,{children:"З ким виграє"}),l.jsx(Qt,{"aria-label":"Гравець",value:m,onChange:P=>f(P.target.value),style:{marginBottom:12},children:d.map(P=>l.jsx("option",{value:P,children:i(P)},P))}),_.length===0?l.jsxs(uT,{children:["Немає партнерів з ",r,"+ матчами разом"]}):_.map(P=>{const T=yr(P.together);return l.jsxs(h8,{children:[l.jsxs("div",{className:"who",children:[l.jsx(Fr,{playerId:P.otherId,children:l.jsx(vl,{name:i(P.otherId)})}),l.jsxs("span",{className:"meta",children:[P.together.matches," матчів · ",P.together.wins,"В ",P.together.draws,"Н ",P.together.losses,"П"]})]}),l.jsx("span",{className:"bar","aria-hidden":"true",children:l.jsx("span",{style:{width:`${Math.round(T*100)}%`,background:cT(T,I)}})}),l.jsx("span",{className:"rate",children:rh(T)})]},P.otherId)}),l.jsxs(uT,{children:["Середнє по лізі ",rh(I),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&l.jsx(d8,{children:l.jsxs(_e,{children:[l.jsx(Fe,{children:"Карта: % перемог разом"}),l.jsx(s8,{children:l.jsxs(i8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),d.map(P=>l.jsx(a8,{children:l.jsx("span",{children:i(P)})},P))]})}),l.jsx("tbody",{children:d.map(P=>l.jsxs("tr",{children:[l.jsx(o8,{children:l.jsx(Fr,{playerId:P,children:l.jsx(vl,{name:i(P),align:"end"})})}),d.map(T=>{var g;if(P===T)return l.jsx(Tg,{},T);const x=(g=VC(e,P,T))==null?void 0:g.together;return!x||x.matches<r?l.jsx(Tg,{title:`${i(P)} + ${i(T)}: ${(x==null?void 0:x.matches)??0} матчів`,children:"·"},T):l.jsx(Tg,{$bg:cT(yr(x),I),$ink:l8(yr(x),I),title:`${i(P)} + ${i(T)}: ${x.wins}В ${x.draws}Н ${x.losses}П (${x.matches} матчів)`,children:Math.round(yr(x)*100)},T)})]},P))})]})}),l.jsxs(c8,{children:["гірше ",l.jsx("span",{className:"bar"})," краще · середнє по лізі ",rh(I)," · «·» — менше ",r," ","матчів разом"]})]})})]})},Sg=200,$n={top:16,right:44,bottom:26,left:40},p8=({points:t})=>{const{ref:e,width:n}=rd(),[r,s]=M.useState(null),i=[{gameDayId:"start",date:"",rating:Yt},...t],o=i.map(g=>g.rating),a=r_(Math.min(...o),Math.max(...o)),c=a[0],d=a[a.length-1],h=Math.max(n-$n.left-$n.right,10),f=Sg-$n.top-$n.bottom,m=g=>$n.left+(i.length===1?h/2:g/(i.length-1)*h),_=g=>$n.top+f-(g-c)/(d-c||1)*f,I=i.map((g,C)=>`${C===0?"M":"L"}${m(C)},${_(g.rating)}`).join(" "),k=`${I} L${m(i.length-1)},${_(c)} L${m(0)},${_(c)} Z`,P=g=>{const C=g.currentTarget.getBoundingClientRect(),R=g.clientX-C.left,D=Math.round(R/C.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,D)))},T=i[i.length-1],x=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return l.jsxs(sd,{ref:e,children:[l.jsxs("svg",{width:n,height:Sg,role:"img","aria-label":`Графік рейтингу, зараз ${T.rating}`,children:[a.map(g=>l.jsxs("g",{children:[l.jsx("line",{x1:$n.left,x2:$n.left+h,y1:_(g),y2:_(g),stroke:Pe.grid,strokeWidth:1}),l.jsx("text",{x:$n.left-8,y:_(g),dy:"0.32em",textAnchor:"end",fontSize:11,fill:Pe.axisText,children:g})]},g)),i.map((g,C)=>C>0&&(C-1)%x===0?l.jsx("text",{x:m(C),y:Sg-6,textAnchor:"middle",fontSize:11,fill:Pe.axisText,children:_l(g.date)},g.gameDayId):null),l.jsx("path",{d:k,fill:Pe.line,opacity:.1}),l.jsx("path",{d:I,fill:"none",stroke:Pe.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),l.jsx("circle",{cx:m(i.length-1),cy:_(T.rating),r:5,fill:Pe.line,stroke:Pe.surface,strokeWidth:2}),l.jsx("text",{x:m(i.length-1)+10,y:_(T.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:T.rating}),r!==null&&l.jsxs("g",{pointerEvents:"none",children:[l.jsx("line",{x1:m(r),x2:m(r),y1:$n.top,y2:$n.top+f,stroke:Pe.axisText,strokeWidth:1}),l.jsx("circle",{cx:m(r),cy:_(i[r].rating),r:5,fill:Pe.line,stroke:Pe.surface,strokeWidth:2})]}),l.jsx("rect",{x:$n.left,y:$n.top,width:h,height:f,fill:"transparent",onPointerMove:P,onPointerDown:P,onPointerLeave:()=>s(null)})]}),r!==null&&l.jsxs(id,{$x:m(r),$y:_(i[r].rating),$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:r===0?"Старт":_l(i[r].date)}),l.jsxs("div",{children:[l.jsx("strong",{children:i[r].rating}),r>0&&l.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},bg=10,wx=65,m8={goals:.22,attack:.12,defence:.15,wins:.24,form:.17,experience:.1},cR=10,Ag={goals:{short:"ГОЛ",label:"Голи",detail:t=>`${t.toFixed(2)} гола за матч`},attack:{short:"АТК",label:"Атака",detail:t=>`команда забиває ${t.toFixed(2)} за матч з ним на полі`},defence:{short:"ЗАХ",label:"Захист",detail:t=>`${(-t).toFixed(2)} пропущених за матч`},wins:{short:"ПЕР",label:"Перемоги",detail:t=>`${Math.round(t)}% перемог`},form:{short:"ФОР",label:"Форма",detail:t=>`${t.toFixed(2)} очка за матч в останніх ${cR}`},experience:{short:"ДОС",label:"Досвід",detail:t=>`${t} матчів`}},g8=["goals","attack","defence","wins","form","experience"],dT=(t,e)=>{const n=e.filter(s=>s.playerId===t.playerId).slice(-cR),r=Math.max(t.totalMatches,1);return{goals:t.totalGoals/r,attack:t.teamGoalsFor/r,defence:-t.teamGoalsAgainst/r,wins:t.winRate,form:n.length?n.reduce((s,i)=>s+Jp(i.result),0)/n.length:0,experience:t.totalMatches}},y8=(t,e)=>{if(e.length<2)return null;const n=e.filter(i=>i<t).length,r=e.filter(i=>i===t).length,s=e.length-r;return s<=0?null:Math.min(1,n/s)},x8=(t,e)=>{const n=y8(t,e);return n===null?wx:Math.round(40+59*n)},hT={goals:{short:"ПІВ",label:"Півот — головний бомбардир"},attack:{short:"ФЛГ",label:"Фланг — з ним команда забиває"},defence:{short:"ЗАК",label:"Закріплюючий — надійний у захисті"}},v8={short:"УНІ",label:"Універсал"},_8=t=>t>=80?"gold":t>=68?"silver":"bronze",w8=(t,e,n)=>{const r=e.find(_=>_.playerId===t);if(!r||r.totalMatches===0)return null;const i=e.filter(_=>_.totalMatches>=bg).map(_=>dT(_,n)),o=dT(r,n),a=Math.min(1,r.totalMatches/bg),c=g8.map(_=>({key:_,short:Ag[_].short,label:Ag[_].label,value:Math.round(wx+(x8(o[_],i.map(I=>I[_]))-wx)*a),detail:Ag[_].detail(o[_])})),d=c.reduce((_,I)=>_+I.value*m8[I.key],0),h=Math.round(50+(d-40)*49/59),f=c.filter(_=>hT[_.key]).sort((_,I)=>I.value-_.value),m=f[0].value>=60?hT[f[0].key]:v8;return{overall:h,tier:_8(h),position:m,attributes:c,provisional:r.totalMatches<bg}},qh={gold:{bg:"linear-gradient(155deg, #fbeeb8 0%, #e8c86e 28%, #f7e3a0 46%, #caa24a 70%, #f0d88f 100%)",ink:"#3a2a0c",soft:"rgba(58, 42, 12, 0.14)",label:"Золота картка"},silver:{bg:"linear-gradient(155deg, #f4f6f8 0%, #c9cfd6 30%, #eef1f4 48%, #a3abb4 72%, #dde2e7 100%)",ink:"#23272c",soft:"rgba(35, 39, 44, 0.12)",label:"Срібна картка"},bronze:{bg:"linear-gradient(155deg, #f1cfa8 0%, #c98a55 30%, #e8b98a 48%, #9c5f33 72%, #d9a273 100%)",ink:"#36200f",soft:"rgba(54, 32, 15, 0.14)",label:"Бронзова картка"}},I8="polygon(0 9%, 7% 9%, 12% 3.5%, 33% 3.5%, 38% 0, 62% 0, 67% 3.5%, 88% 3.5%, 93% 9%, 100% 9%, 100% 87%, 50% 100%, 0 87%)",E8=Cn`
  from { transform: translateX(-120%) rotate(25deg); }
  to { transform: translateX(420%) rotate(25deg); }
`,T8=$.div`
  width: 240px;
  flex-shrink: 0;
  filter: drop-shadow(0 14px 28px rgba(0, 0, 0, 0.45));
`,S8=$.div`
  position: relative;
  aspect-ratio: 0.72;
  clip-path: ${I8};
  background: ${({$tier:t})=>qh[t].bg};
  color: ${({$tier:t})=>qh[t].ink};
  font-family: ${({theme:t})=>t.typography.heading};
  overflow: hidden;

  /* faint diagonal pitch stripes */
  &::before {
    content: '';
    position: absolute;
    inset: 0;
    background: repeating-linear-gradient(
      125deg,
      transparent 0 22px,
      ${({$tier:t})=>qh[t].soft} 22px 24px
    );
    opacity: 0.6;
  }

  /* one slow light sweep */
  &::after {
    content: '';
    position: absolute;
    top: -20%;
    left: 0;
    width: 35%;
    height: 140%;
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.45), transparent);
    animation: ${E8} 1.6s ease-out 0.3s 1 both;
    pointer-events: none;
  }

  @media (prefers-reduced-motion: reduce) {
    &::after {
      display: none;
    }
  }
`,b8=$.div`
  position: absolute;
  inset: 0;
  padding: 15% 11% 0;
  display: flex;
  flex-direction: column;
`,A8=$.div`
  display: flex;
  position: relative;
  height: 47%;
`,P8=$.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 30%;
  z-index: 1;

  .ovr {
    font-size: 46px;
    font-weight: 700;
    font-style: italic;
    line-height: 0.9;
    letter-spacing: -0.03em;
  }
  .pos {
    font-size: 17px;
    font-weight: 600;
    letter-spacing: 0.04em;
    margin-top: 2px;
  }
  .rule {
    width: 60%;
    height: 1px;
    background: currentColor;
    opacity: 0.35;
    margin: 7px 0;
  }
`,k8=$.span`
  width: 30px;
  height: 20px;
  border-radius: 4px;
  background: ${({$color:t})=>t};
  box-shadow: inset 0 0 0 1.5px rgba(0, 0, 0, 0.25);
`,fT=$.span`
  width: 28px;
  height: 28px;
  border-radius: 50%;
  border: 2px solid currentColor;
  display: grid;
  place-items: center;
  font-size: 11px;
  font-weight: 800;
  font-style: italic;
  letter-spacing: -0.04em;
`,C8=$.div`
  position: absolute;
  right: -6%;
  bottom: 0;
  width: 78%;
  height: 100%;
  display: flex;
  align-items: flex-end;
  justify-content: center;

  svg {
    width: 100%;
    height: 100%;
    opacity: 0.28;
  }
  .initials {
    position: absolute;
    bottom: 30%;
    font-size: 30px;
    font-weight: 700;
    font-style: italic;
    opacity: 0.55;
    text-transform: uppercase;
  }
`,R8=$.div`
  text-align: center;
  font-size: 21px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.01em;
  padding: 7px 0 5px;
  border-bottom: 1px solid currentColor;
  border-color: rgba(0, 0, 0, 0.2);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`,j8=$.div`
  display: grid;
  grid-template-columns: 1fr 1px 1fr;
  column-gap: 12px;
  padding-top: 8px;

  .col {
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .sep {
    background: currentColor;
    opacity: 0.25;
  }
  .attr {
    display: flex;
    gap: 7px;
    align-items: baseline;
    font-size: 17px;
    line-height: 1.25;
    cursor: default;
  }
  .attr b {
    font-weight: 700;
    min-width: 22px;
    text-align: right;
    font-variant-numeric: tabular-nums;
  }
  .attr span {
    font-weight: 500;
  }
`,N8=$.div`
  margin-top: auto;
  margin-bottom: 15%;
  display: flex;
  justify-content: center;
  opacity: 0.55;
`,D8=$.div`
  text-align: center;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 10px;
  ${({$muted:t})=>t&&yn`
      font-style: italic;
    `}
`,$8=()=>l.jsxs("svg",{viewBox:"0 0 100 100",preserveAspectRatio:"xMidYMax meet","aria-hidden":"true",children:[l.jsx("circle",{cx:"50",cy:"34",r:"17",fill:"currentColor"}),l.jsx("path",{d:"M14 100 C14 70 30 58 50 58 C70 58 86 70 86 100 Z",fill:"currentColor"})]}),M8=()=>l.jsxs("svg",{width:"16",height:"16",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6","aria-hidden":"true",children:[l.jsx("circle",{cx:"12",cy:"12",r:"9"}),l.jsx("path",{d:"M12 7.5l3.5 2.5-1.3 4h-4.4l-1.3-4z",fill:"currentColor"})]}),V8=t=>t.split(" ").filter(Boolean).map(e=>e[0]).join("").slice(0,2),O8=({name:t,card:e,teamColor:n})=>{const r=e.attributes.slice(0,3),s=e.attributes.slice(3),i=a=>l.jsxs("div",{className:"attr",title:`${a.label}: ${a.detail}`,children:[l.jsx("b",{children:a.value}),l.jsx("span",{children:a.short})]},a.key),o=t.length>16?t.split(" ").slice(-1)[0]:t;return l.jsxs(T8,{children:[l.jsx(S8,{$tier:e.tier,role:"img","aria-label":`${qh[e.tier].label} ${t}: загальний ${e.overall}, ${e.position.label}. ${e.attributes.map(a=>`${a.label} ${a.value}`).join(", ")}`,children:l.jsxs(b8,{children:[l.jsxs(A8,{children:[l.jsxs(P8,{children:[l.jsx("div",{className:"ovr",children:e.overall}),l.jsx("div",{className:"pos",title:e.position.label,children:e.position.short}),l.jsx("div",{className:"rule"}),n?l.jsx(k8,{$color:n,title:"Найчастіша команда"}):l.jsx(fT,{children:"FL"}),l.jsx("div",{className:"rule"}),l.jsx(fT,{title:"Futsal League",children:"FL"})]}),l.jsxs(C8,{children:[l.jsx($8,{}),l.jsx("span",{className:"initials",children:V8(t)})]})]}),l.jsx(R8,{title:t,children:o}),l.jsxs(j8,{children:[l.jsx("div",{className:"col",children:r.map(i)}),l.jsx("div",{className:"sep"}),l.jsx("div",{className:"col",children:s.map(i)})]}),l.jsx(N8,{children:l.jsx(M8,{})})]})}),l.jsx(D8,{$muted:e.provisional,children:e.provisional?"Мало матчів — показники ще калібруються":`${e.position.label} · відносно гравців ліги`})]})},sh=3,L8=$(_e)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,F8=$.div`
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
`,z8=$.div`
  @media (max-width: 600px) {
    width: 100%;
    display: flex;
    justify-content: center;
  }
`,U8=$.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,B8=$.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,W8=$.div`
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
`,G8=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Kr=$.div`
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
`,H8=$.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,q8=$.span`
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
`,pT=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,K8=$.div`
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
`,ih=$.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,Q8=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,Y8=$.div`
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
`,oh=$.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,J8=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),ah=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),X8=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,Z8=()=>{const{id:t=""}=vp(),e=ji(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:c}=Gt(),{byDay:d}=rR(s),h=M.useMemo(()=>QC(s,d,r).find(V=>V.playerId===t),[s,d,r,t]),f=n.find(V=>V.id===t),m=c().find(V=>V.playerId===t),_=i.ratings[t],I=i.history[t]??[],k=V=>{var W;return((W=n.find(q=>q.id===V))==null?void 0:W.name)??"?"},P=V=>r.find(W=>W.id===V),T=M.useMemo(()=>{const V=Object.values(i.ratings).sort((q,te)=>te.rating-q.rating),W=V.findIndex(q=>q.playerId===t);return W>=0?{place:W+1,of:V.length}:null},[i,t]),x=M.useMemo(()=>Ll(s),[s]),g=M.useMemo(()=>x.filter(V=>V.playerId===t),[x,t]),C=c(),R=M.useMemo(()=>w8(t,C,x),[t,C,x]),D=M.useMemo(()=>{var q;const V=new Map;g.forEach(te=>V.set(te.teamId,(V.get(te.teamId)??0)+1));const[W]=[...V.entries()].sort((te,ce)=>ce[1]-te[1]);return W?(q=r.find(te=>te.id===W[0]))==null?void 0:q.color:void 0},[g,r]),S=g.slice(-10),w=M.useMemo(()=>{const V=new Map(I.map((W,q)=>[W.gameDayId,{rating:W.rating,prev:q>0?I[q-1].rating:Yt}]));return bs(s).map(W=>{const q=Xp(W).find(be=>be.playerId===t);if(!q||q.matches===0)return null;const te=Array.from(new Set(g.filter(be=>be.gameDay.id===W.id).map(be=>be.teamId))),ce=V.get(W.id);return{day:W,s:q,teamIds:te,rating:ce==null?void 0:ce.rating,change:ce?ce.rating-ce.prev:void 0}}).filter(W=>W!==null)},[s,t,g,I]),v=w.map(V=>({gameDayId:V.day.id,date:V.day.date,goals:V.s.goals,assists:V.s.assists})),b=OC(o,t,sh),E=y3(o,t,sh),N=_3(a,t);if(!f)return l.jsx(dn,{children:l.jsxs(_e,{children:[l.jsx(Zt,{children:l.jsx("p",{children:"Гравця не знайдено"})}),l.jsx("div",{style:{textAlign:"center"},children:l.jsx(ae,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const A=(V,W)=>{const q=V[W],te=yr(q);return l.jsxs(K8,{children:[l.jsxs("div",{children:[l.jsx(Fr,{playerId:V.otherId,children:k(V.otherId)}),l.jsxs("div",{className:"meta",children:[q.matches," матчів · ",X8(q)]})]}),l.jsxs("span",{className:"rate",children:[Math.round(te*100),"%"]})]},`${W}-${V.otherId}`)},Z=b.slice(0,3),fe=b.slice(Math.max(Z.length,b.length-3)).reverse(),ue=E.slice(0,3),De=E.slice(Math.max(ue.length,E.length-3)).reverse();return l.jsxs(dn,{children:[l.jsxs(L8,{children:[R?l.jsx(z8,{children:l.jsx(O8,{name:f.name,card:R,teamColor:D})}):l.jsx(F8,{children:J8(f.name)}),l.jsxs("div",{children:[l.jsx(U8,{children:f.name}),l.jsxs(B8,{children:[m&&l.jsxs("span",{children:["📅 ",m.gameDaysPlayed," ігрових днів"]}),T&&l.jsxs("span",{children:["🏆 #",T.place," з ",T.of," у рейтингу"]}),m&&m.mvpCount>0&&l.jsxs("span",{children:["🏅 MVP ×",m.mvpCount]})]})]}),l.jsxs(W8,{children:[l.jsx("div",{className:"value",children:(_==null?void 0:_.rating)??Yt}),l.jsxs("div",{className:"label",children:["⭐ Рейтинг",_!=null&&_.provisional?" · калібрування":"",_&&_.lastChange!==0&&l.jsxs(l.Fragment,{children:[" · ",_.lastChange>0?`▲${_.lastChange}`:`▼${-_.lastChange}`]})]})]})]}),m&&m.totalMatches>0?l.jsxs(l.Fragment,{children:[l.jsxs(G8,{children:[l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.totalMatches}),l.jsx("div",{className:"label",children:"Матчів"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.totalGoals}),l.jsx("div",{className:"label",children:"Голів"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.totalAssists}),l.jsx("div",{className:"label",children:"Асистів"})]}),h&&l.jsxs(Kr,{title:`${h.winnerHits} з ${h.predictions} переможців вгадано`,children:[l.jsx("div",{className:"value",children:h.points}),l.jsx("div",{className:"label",children:"Очок за прогнози"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.goalContributions}),l.jsx("div",{className:"label",children:"Гол+пас"})]}),l.jsxs(Kr,{children:[l.jsxs("div",{className:"value",children:[m.winRate,"%"]}),l.jsx("div",{className:"label",children:"Перемог"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.pointsPerMatch.toFixed(2)}),l.jsx("div",{className:"label",children:"Очок/матч"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:m.cleanSheets}),l.jsx("div",{className:"label",children:"Сухих"})]}),l.jsxs(Kr,{children:[l.jsx("div",{className:"value",children:(_==null?void 0:_.peak)??Yt}),l.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),l.jsxs(_e,{children:[l.jsxs(Fe,{children:["Форма (останні ",S.length,")"]}),l.jsx(H8,{children:S.map(V=>{var W,q;return l.jsx(q8,{$r:V.result,title:`${ah(V.gameDay.date)}: ${((W=P(V.teamId))==null?void 0:W.name)??"?"} ${V.goalsFor}:${V.goalsAgainst} ${((q=P(V.opponentTeamId))==null?void 0:q.name)??"?"}`,children:V.result==="W"?"В":V.result==="L"?"П":"Н"},`${V.match.id}`)})})]}),l.jsxs(pT,{children:[l.jsxs(_e,{children:[l.jsx(Fe,{children:"⭐ Рейтинг"}),I.length>0?l.jsx(p8,{points:I}):l.jsx(oh,{children:"Ще немає даних"})]}),l.jsxs(_e,{children:[l.jsx(Fe,{children:"Голи та асисти по днях"}),l.jsx(aR,{days:v})]})]}),l.jsxs(pT,{children:[l.jsxs(_e,{children:[l.jsx(Fe,{children:"Партнери"}),b.length===0?l.jsxs(oh,{children:["Потрібно хоча б ",sh," матчі разом"]}):l.jsxs(l.Fragment,{children:[l.jsx(ih,{children:"Найкраще разом"}),Z.map(V=>A(V,"together")),fe.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(ih,{children:"Не складається"}),fe.map(V=>A(V,"together"))]})]})]}),l.jsxs(_e,{children:[l.jsx(Fe,{children:"Суперники"}),E.length===0?l.jsxs(oh,{children:["Потрібно хоча б ",sh," матчі один проти одного"]}):l.jsxs(l.Fragment,{children:[l.jsx(ih,{children:"Найзручніші"}),ue.map(V=>A(V,"against")),De.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(ih,{children:"Найнезручніші"}),De.map(V=>A(V,"against"))]})]})]})]}),N.length>0&&l.jsxs(_e,{children:[l.jsx(Fe,{children:"Досягнення"}),l.jsx(Q8,{children:N.map(V=>l.jsxs(Y8,{title:V.def.description,children:[l.jsx("div",{className:"icon",children:V.def.icon}),l.jsxs("div",{className:"title",children:[V.def.title,V.def.repeatable&&V.count>1&&l.jsxs(oh,{children:[" ×",V.count]})]}),l.jsx("div",{className:"desc",children:V.def.description}),l.jsx("div",{className:"desc",children:V.count>1?`Останнє: ${ah(V.lastDate)}`:ah(V.firstDate)})]},V.def.id))})]}),l.jsxs(_e,{children:[l.jsx(Fe,{children:"Історія"}),l.jsx(Vi,{children:l.jsxs(Fl,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{children:"День"}),l.jsx(xe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(xe,{style:{textAlign:"center"},title:"Голи",children:"Г"}),l.jsx(xe,{style:{textAlign:"center"},title:"Асисти",children:"А"}),l.jsx(xe,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),l.jsx("tbody",{children:[...w].reverse().map(V=>l.jsxs(Oi,{children:[l.jsxs(ge,{children:[l.jsx(fn,{to:`/game-day/${V.day.id}`,style:{color:"inherit",fontWeight:600},children:V.day.name}),V.day.mvpPlayerId===t&&" 🏅",l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[l.jsx("span",{children:ah(V.day.date)}),V.teamIds.map(W=>{var q,te;return l.jsxs("span",{style:{color:(q=P(W))==null?void 0:q.color,whiteSpace:"nowrap"},children:["● ",((te=P(W))==null?void 0:te.name)??"?"]},W)})]})]}),l.jsxs(ge,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[V.s.wins,"/",V.s.draws,"/",V.s.losses]}),l.jsx(ge,{style:{textAlign:"center"},children:V.s.goals||"—"}),l.jsx(ge,{style:{textAlign:"center"},children:V.s.assists||"—"}),l.jsxs(ge,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[V.rating??"—",V.change!==void 0&&V.change!==0&&l.jsx("div",{style:{fontSize:"12px",color:V.change>0?"#fffce1":"#ff8a7a"},children:V.change>0?`+${V.change}`:V.change})]})]},V.day.id))})]})})]})]}):l.jsx(_e,{children:l.jsx(Zt,{children:l.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),l.jsx("div",{children:l.jsx(ae,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},eU=$.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Pg=$.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,ii=$.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,tU=$.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,fo=$.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,s_=$(Fl)`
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
`,Ix=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),nU=()=>{const{user:t}=ar(),{players:e}=Gt(),[n,r]=M.useState(null),[s,i]=M.useState(new Set),[o,a]=M.useState(null),[c,d]=M.useState("name");M.useEffect(()=>{const x=Lr(ti(Ee,"users"),C=>r(C.docs.map(R=>({uid:R.id,...R.data()}))),C=>{console.error("Error loading users:",C),r([])}),g=Lr(ti(Ee,"admins"),C=>i(new Set(C.docs.map(R=>R.id))));return()=>{x(),g()}},[]);const h=async(x,g)=>{a(x);try{await g()}catch(C){console.error(C),alert("Не вдалося зберегти зміни")}finally{a(null)}},f=(x,g)=>h(x.uid,()=>Yn(He(Ee,"users",x.uid),{playerId:g||CL()})),m=x=>{if(window.confirm(`Зробити ${x.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return h(x.uid,()=>mr(He(Ee,"admins",x.uid),{email:x.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},_=x=>{if(window.confirm(`Забрати права адміністратора в ${x.displayName}?`))return h(x.uid,()=>Ra(He(Ee,"admins",x.uid)))},I=(x,g)=>{const C=`Видалити користувача ${x.displayName}${x.email?` (${x.email})`:""}?`+(g?`
Він також втратить права адміністратора.`:"")+(x.playerId?`
Прив'язку до гравця буде знято; сам гравець і його статистика залишаться.`:"")+`

Якщо він знову увійде, акаунт з'явиться в списку заново (без прив'язки та прав).`;if(window.confirm(C))return h(x.uid,()=>{const R=Gf(Ee);return g&&R.delete(He(Ee,"admins",x.uid)),R.delete(He(Ee,"users",x.uid)),R.commit()})};if(n===null)return l.jsx(ii,{children:"Завантаження..."});const k=iR(n,c,x=>x.displayName),P=new Map(n.filter(x=>x.playerId).map(x=>[x.playerId,x])),T=x=>{var g;return(g=e.find(C=>C.id===x))==null?void 0:g.name};return l.jsxs(_e,{children:[l.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",gap:"12px",flexWrap:"wrap"},children:[l.jsxs(Fe,{style:{margin:0},children:["Користувачі (",n.length,")"]}),l.jsx(Qt,{"aria-label":"Сортування користувачів",value:c,onChange:x=>d(x.target.value),style:{width:"auto"},children:Object.keys(np).map(x=>l.jsx("option",{value:x,children:np[x]},x))})]}),l.jsx(ii,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати (і себе видалити) не можна."}),n.length===0?l.jsx(Zt,{children:l.jsx("p",{children:"Ще ніхто не зареєструвався"})}):l.jsx(Vi,{children:l.jsxs(s_,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{children:"Користувач"}),l.jsx(xe,{children:"Гравець"}),l.jsx(xe,{children:"Роль"}),l.jsx(xe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:k.map(x=>{const g=s.has(x.uid),C=x.uid===(t==null?void 0:t.uid);return l.jsxs(Oi,{children:[l.jsxs(ge,{children:[l.jsx("strong",{children:x.displayName}),C&&l.jsx(fo,{as:"span",children:" (ви)"}),l.jsx(fo,{children:x.email??"—"}),x.createdAt&&l.jsxs(fo,{children:["з ",new Date(x.createdAt).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"})]})]}),l.jsxs(ge,{children:[l.jsxs(Qt,{"aria-label":`Гравець для ${x.displayName}`,value:x.playerId??"",disabled:o===x.uid,onChange:R=>f(x,R.target.value),style:{minWidth:"180px"},children:[l.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((R,D)=>R.name.localeCompare(D.name,"uk")).map(R=>{const D=P.get(R.id);return l.jsxs("option",{value:R.id,children:[R.name,D&&D.uid!==x.uid?` (вже: ${D.displayName})`:""]},R.id)})]}),x.playerId&&!T(x.playerId)&&l.jsx(fo,{children:"Гравця видалено"})]}),l.jsx(ge,{children:l.jsx(tU,{$admin:g,children:g?"⚙️ Адмін":"Гравець"})}),l.jsx(ge,{style:{textAlign:"right"},children:l.jsxs(xn,{style:{justifyContent:"flex-end",flexWrap:"nowrap"},children:[g?l.jsx(ae,{$variant:"ghost",$size:"sm",disabled:C||o===x.uid,title:C?"Свої права забрати не можна":void 0,onClick:()=>_(x),children:"Забрати адміна"}):l.jsx(ae,{$variant:"secondary",$size:"sm",disabled:o===x.uid,onClick:()=>m(x),children:"Зробити адміном"}),l.jsx(ae,{$variant:"danger",$size:"sm","aria-label":`Видалити ${x.displayName}`,disabled:C||o===x.uid,title:C?"Себе видалити не можна":"Видалити користувача",onClick:()=>I(x,g),children:"✕"})]})})]},x.uid)})})]})})]})},rU=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=Gt(),[i,o]=M.useState(null),[a,c]=M.useState(""),[d,h]=M.useState(""),[f,m]=M.useState(""),_=e.map(D=>D.date).sort(),I=()=>{o(null),c(""),h(""),m("")},k=D=>{o(D.id),c(D.name),h(D.startDate),m(D.endDate)},P=D=>{c(String(D)),h(`${D}-01-01`),m(`${D}-12-31`)},T=()=>{_.length!==0&&(c(`${_[0].slice(0,4)}/${_[_.length-1].slice(2,4)}`),h(_[0]),m(_[_.length-1]))},x=t.filter(D=>D.id!==i&&d&&f&&D.startDate<=f&&d<=D.endDate),g=a.trim()&&d&&f&&d<=f,C=async()=>{if(!g)return;const D={name:a.trim(),startDate:d,endDate:f};i?await r(i,D):await n(D),I()},R=new Date().getFullYear();return l.jsxs(l.Fragment,{children:[l.jsxs(_e,{children:[l.jsx(Fe,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),l.jsx(ii,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),l.jsxs(xn,{style:{marginBottom:"16px"},children:[l.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>P(R),children:[R," рік"]}),l.jsxs(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>P(R+1),children:[R+1," рік"]}),_.length>0&&l.jsx(ae,{type:"button",$variant:"ghost",$size:"sm",onClick:T,children:"Від першого до останнього дня"})]}),l.jsxs(Nt,{children:[l.jsx(At,{children:"Назва"}),l.jsx(cs,{value:a,onChange:D=>c(D.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),l.jsxs(Cu,{children:[l.jsxs(Nt,{style:{flex:1},children:[l.jsx(At,{children:"Початок"}),l.jsx(cs,{type:"date",value:d,onChange:D=>h(D.target.value)})]}),l.jsxs(Nt,{style:{flex:1},children:[l.jsx(At,{children:"Кінець"}),l.jsx(cs,{type:"date",value:f,onChange:D=>m(D.target.value)})]})]}),d&&f&&d>f&&l.jsx(ii,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),x.length>0&&l.jsxs(ii,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",x.map(D=>D.name).join(", ")]}),g&&l.jsxs(ii,{children:["Ігрових днів у цьому діапазоні: ",_x(e,{startDate:d,endDate:f}).length]}),l.jsxs(xn,{children:[l.jsx(ae,{onClick:C,disabled:!g,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&l.jsx(ae,{$variant:"ghost",onClick:I,children:"Скасувати"})]})]}),l.jsxs(_e,{children:[l.jsxs(Fe,{children:["Сезони (",t.length,")"]}),t.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Сезонів ще немає"}),l.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):l.jsx(Vi,{children:l.jsxs(s_,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{children:"Назва"}),l.jsx(xe,{children:"Дати"}),l.jsx(xe,{style:{textAlign:"center"},children:"Днів"}),l.jsx(xe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map(D=>l.jsxs(Oi,{children:[l.jsx(ge,{children:l.jsx("strong",{children:D.name})}),l.jsxs(ge,{children:[Ix(D.startDate)," — ",Ix(D.endDate)]}),l.jsx(ge,{style:{textAlign:"center"},children:_x(e,D).length}),l.jsx(ge,{style:{textAlign:"right"},children:l.jsxs(xn,{style:{justifyContent:"flex-end"},children:[l.jsx(ae,{$variant:"secondary",$size:"sm",onClick:()=>k(D),children:"✎"}),l.jsx(ae,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${D.name}»? Ігрові дні залишаться.`)&&s(D.id),children:"✕"})]})})]},D.id))})]})})]})]})},sU=()=>{const{gameDays:t,teams:e}=Gt(),n=ji(),r=XF(t),s=t.filter(c=>c.matches.length>0),i=s.reduce((c,d)=>c+d.matches.length,0),o=r.reduce((c,d)=>c+d.report.incompleteMatches,0),a=c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(_e,{children:[l.jsx(Fe,{children:"Неповні склади"}),l.jsxs(ii,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?l.jsx(Zt,{children:l.jsx("p",{children:"🎉 Усі склади повні"})}):l.jsx(Vi,{children:l.jsxs(s_,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{children:"День"}),l.jsx(xe,{style:{textAlign:"center"},children:"Матчів без складу"}),l.jsx(xe,{children:"Чого бракує"}),l.jsx(xe,{style:{textAlign:"right"}})]})}),l.jsx("tbody",{children:r.map(({day:c,report:d})=>l.jsxs(Oi,{children:[l.jsxs(ge,{children:[l.jsx("strong",{children:c.name}),l.jsx(fo,{children:Ix(c.date)})]}),l.jsxs(ge,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),l.jsxs(ge,{children:[d.missingTeamIds.length>0&&l.jsxs(fo,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&l.jsxs(fo,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),l.jsx(ge,{style:{textAlign:"right"},children:l.jsx(ae,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${c.id}/edit`),children:"✏️ Доповнити"})})]},c.id))})]})}),s.length>0&&l.jsxs(ii,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},iU=()=>{const{isAdmin:t,isLoading:e}=ar(),n=ji(),[r,s]=M.useState("users");return M.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?l.jsxs(dn,{children:[l.jsx(Li,{children:l.jsx(Ps,{style:{margin:0},children:"Адміністрування"})}),l.jsxs(eU,{children:[l.jsx(Pg,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),l.jsx(Pg,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),l.jsx(Pg,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?l.jsx(nU,{}):r==="seasons"?l.jsx(rU,{}):l.jsx(sU,{})]}):null},oU=3,tm=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},lh=tm("гол","голи","голів"),ch=tm("матч","матчі","матчів"),aU=tm("день","дні","днів"),lU=tm("асист","асисти","асистів"),cU=t=>String(t),dr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,oU),kg=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},uU=(t,e,n)=>{const r=bs(t),s=Ll(r),i=[],o=[],a=[],c=[],d=[],h=[];r.forEach(I=>{const k={gameDayId:I.id,date:I.date},P=new Map,T=new Map;let x=0;I.matches.forEach(g=>{const C=`${e(g.team1Id)} ${g.score1}:${g.score2} ${e(g.team2Id)}`;i.push({...k,value:Math.abs(g.score1-g.score2),playerIds:[],detail:C}),o.push({...k,value:g.score1+g.score2,playerIds:[],detail:C}),x+=g.score1+g.score2;const R=new Map;g.goals.forEach(D=>{R.set(D.playerId,(R.get(D.playerId)??0)+1),P.set(D.playerId,(P.get(D.playerId)??0)+1),D.assistPlayerId&&T.set(D.assistPlayerId,(T.get(D.assistPlayerId)??0)+1)}),R.forEach((D,S)=>c.push({...k,value:D,playerIds:[S],detail:C}))}),a.push({...k,value:x,playerIds:[],detail:ch(I.matches.length)}),P.forEach((g,C)=>d.push({...k,value:g,playerIds:[C]})),T.forEach((g,C)=>h.push({...k,value:g,playerIds:[C]}))});const f=new Map,m=new Map;r.filter(I=>I.matches.length>0).forEach(I=>{const k=new Set(s.filter(P=>P.gameDay.id===I.id).map(P=>P.playerId));new Set([...f.keys(),...k]).forEach(P=>{var x;const T=k.has(P)?(f.get(P)??0)+1:0;f.set(P,T),T>(((x=m.get(P))==null?void 0:x.value)??0)&&m.set(P,{value:T,playerIds:[P],gameDayId:I.id,date:I.date})})});const _=Object.values(n.ratings).map(I=>{var P;const k=(P=n.history[I.playerId])==null?void 0:P.find(T=>T.rating===I.peak);return{value:I.peak,playerIds:[I.playerId],gameDayId:k==null?void 0:k.gameDayId,date:k==null?void 0:k.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:I=>`різниця ${I}`,entries:dr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:lh,entries:dr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:lh,entries:dr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:lh,entries:dr(c)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:lh,entries:dr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:lU,entries:dr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:ch,entries:dr(kg(s,I=>I.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:ch,entries:dr(kg(s,I=>I.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:ch,entries:dr(kg(s,I=>I.match.goals.some(k=>k.playerId===I.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:aU,entries:dr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:cU,entries:dr(_)}].filter(I=>I.entries.length>0)},dU=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,hU=$(_e)`
  margin: 0;
`,fU=$.div`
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
`,pU=$.div`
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
`,mT=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",mU=["🥇","🥈","🥉"],gU=()=>{const{players:t,teams:e}=Gt(),{season:n,gameDays:r,elo:s}=em(),i=M.useMemo(()=>uU(r,c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var c;return((c=t.find(d=>d.id===a))==null?void 0:c.name)??"?"};return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsxs(Ps,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),l.jsx(Zp,{})]}),i.length===0?l.jsx(_e,{children:l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає рекордів"}),l.jsx("p",{children:"Зіграйте кілька матчів"})]})}):l.jsx(dU,{children:i.map(a=>l.jsxs(hU,{children:[l.jsxs(fU,{children:[l.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((c,d)=>l.jsxs(pU,{$first:d===0,children:[l.jsx("span",{className:"place",children:mU[d]}),l.jsxs("div",{className:"who",children:[c.playerIds.length>0?c.playerIds.map(h=>l.jsx(Fr,{playerId:h,children:o(h)},h)):c.detail,l.jsxs("div",{className:"meta",children:[c.playerIds.length>0&&c.detail&&`${c.detail} · `,c.gameDayId?l.jsx(fn,{to:`/game-day/${c.gameDayId}`,children:mT(c.date)}):mT(c.date)]})]}),l.jsx("span",{className:"value",children:a.unit(c.value)})]},d))]},a.id))})]})};let uh=null;const i_=()=>{if(uh)return uh;const t=window.AudioContext??window.webkitAudioContext;return t?(uh=new t,uh):null},Cg=()=>{const t=i_();t&&t.state==="suspended"&&t.resume().catch(()=>{})},qc=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),c=t.createGain();a.frequency.value=28,c.gain.value=70,a.connect(c).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},uR=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},yU=()=>{uR([200,120,200]);const t=i_();if(!t)return;const e=t.currentTime+.05;qc(t,e,.15,880),qc(t,e+.28,.15,880)},xU=()=>{uR([500,150,500,150,1200]);const t=i_();if(!t)return;const e=t.currentTime+.05;qc(t,e,.35,2100,{trill:!0}),qc(t,e+.5,.35,2100,{trill:!0}),qc(t,e+1,1.2,2100,{trill:!0})},vU=[5,6,7,8,10,12,15],gT="futsal-league:live-duration",yT="futsal-league:live-rotation",xT="futsal-league:live-signals",_U=(t,e=250)=>{const[n,r]=M.useState(()=>Date.now());return M.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},wU=t=>{M.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},dR=Cn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,IU=$.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${dR} 1.2s ease-in-out infinite;
`,vT=$.div`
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
`,EU=$(_e)`
  text-align: center;
  padding: 24px 16px;
`,TU=$.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,_T=$.div`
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
`,SU=$.div`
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
`,bU=$.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&yn`
      animation: ${dR} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,AU=$.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,dh=$.button`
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
`,Rg=$.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,PU=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,kU=$.div`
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
`,CU=$.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,RU=$.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,wT=$.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,hh=$.button`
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
`,IT=$.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,jU=$.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,NU=$.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,DU=()=>{const{id:t=""}=vp(),{getGameDay:e,teams:n,players:r,live:s}=Gt(),{isAdmin:i}=ar(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,c=_U(!!a&&a.runningSince!==null);wU(!!a&&i);const[d,h]=M.useState(()=>{try{return localStorage.getItem(xT)!=="off"}catch{return!0}}),f=z=>{h(z),z&&Cg();try{localStorage.setItem(xT,z?"on":"off")}catch{}};M.useEffect(()=>{if(i)return document.addEventListener("pointerdown",Cg),()=>document.removeEventListener("pointerdown",Cg)},[i]);const m=a?a.durationMin*6e4-Hh(a,c):null,_=M.useRef(null);M.useEffect(()=>{if(!a||m===null){_.current=null;return}const z=_.current;_.current={startedAt:a.startedAt,ms:m},!(!z||z.startedAt!==a.startedAt||!i||!d)&&c3(z.ms,m,a.durationMin).forEach(pe=>pe==="one-minute"?yU():xU())},[a,m,i,d]);const[I,k]=M.useState(null),[P,T]=M.useState(()=>{try{return localStorage.getItem(yT)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),x=z=>{T(z);try{localStorage.setItem(yT,z)}catch{}},[g,C]=M.useState(()=>{try{return Number(localStorage.getItem(gT))||7}catch{return 7}}),R=z=>n.find(pe=>pe.id===z),D=z=>{var pe;return((pe=R(z))==null?void 0:pe.name)??"?"},S=z=>{var pe;return((pe=R(z))==null?void 0:pe.color)??"#8a8a7c"},w=z=>{var pe;return((pe=r.find(Me=>Me.id===z))==null?void 0:pe.name)??"?"},v=M.useMemo(()=>{if(!o)return[];const z=n.filter(pe=>o.playerTeamAssignments.some(Me=>Me.teamId===pe.id)||o.matches.some(Me=>Me.team1Id===pe.id||Me.team2Id===pe.id)).map(pe=>pe.id);return z.length>=2?z:n.map(pe=>pe.id)},[o,n]),b=o?s3(o,v,P,D):null,[E,N]=M.useState(""),[A,Z]=M.useState(""),fe=(o==null?void 0:o.matches.length)??0;if(M.useEffect(()=>{b&&(N(b.team1Id),Z(b.team2Id))},[fe,P,b==null?void 0:b.team1Id,b==null?void 0:b.team2Id]),!o)return l.jsx(dn,{children:l.jsx(_e,{children:l.jsx(Zt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})})})});const ue=z=>{z.catch(()=>{})},De=()=>{if(!a){try{localStorage.setItem(gT,String(g))}catch{}ue(s.start(o.id,a3(E,A,g,Date.now())))}},V=(z,pe,Me)=>{if(k(null),!a)return;const Je={id:Ws(),playerId:pe,teamId:z,minute:o3(a,Date.now()),...Me?{assistPlayerId:Me}:{}};ue(s.addGoal(o.id,Je,z===a.team1Id?1:2))},W=()=>{const z=a==null?void 0:a.goals[a.goals.length-1];!a||!z||ue(s.removeGoal(o.id,z,z.teamId===a.team1Id?1:2))},q=(z,pe)=>o.playerTeamAssignments.filter(Me=>W0(o,Me.playerId,z.startedAt)===pe).map(Me=>r.find(Je=>Je.id===Me.playerId)).filter(Me=>!!Me).sort((Me,Je)=>Me.name.localeCompare(Je.name,"uk")),te=Ol(o.matches).slice(-5).reverse();if(!a)return l.jsxs(dn,{children:[l.jsxs(vT,{children:[l.jsxs("h1",{children:["🔴 Live · ",o.name]}),l.jsx(fn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?l.jsxs(_e,{children:[l.jsxs(Fe,{children:["Наступний матч #",o.matches.length+1]}),l.jsx(Rg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(_E).map(z=>l.jsx(IT,{role:"radio","aria-checked":P===z,$active:P===z,onClick:()=>x(z),children:_E[z]},z))}),b&&l.jsxs(jU,{children:["💡 ",b.reason]}),l.jsxs(Cu,{style:{marginBottom:16},children:[l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsx(At,{children:"Команда 1"}),l.jsx(Qt,{value:E,onChange:z=>N(z.target.value),"aria-label":"Команда 1",children:n.map(z=>l.jsx("option",{value:z.id,children:z.name},z.id))})]}),l.jsxs(Nt,{style:{flex:1,margin:0},children:[l.jsx(At,{children:"Команда 2"}),l.jsx(Qt,{value:A,onChange:z=>Z(z.target.value),"aria-label":"Команда 2",children:n.filter(z=>z.id!==E).map(z=>l.jsx("option",{value:z.id,children:z.name},z.id))})]})]}),l.jsx(At,{children:"Тривалість, хв"}),l.jsx(Rg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:vU.map(z=>l.jsx(IT,{$active:g===z,onClick:()=>C(z),children:z},z))}),l.jsx(dh,{style:{width:"100%"},onClick:De,disabled:!E||!A||E===A,children:"Почати матч"})]}):l.jsx(_e,{children:l.jsxs(Zt,{children:[l.jsx("p",{children:"Зараз матч не йде"}),l.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),te.length>0&&l.jsxs(_e,{children:[l.jsx(Fe,{children:"Останні матчі"}),te.map(z=>l.jsxs(NU,{children:[l.jsxs("span",{children:[D(z.team1Id)," — ",D(z.team2Id)]}),l.jsxs("strong",{children:[z.score1,":",z.score2]})]},z.id))]})]});const ce=Hh(a,c),be=a.durationMin*6e4-ce,$e=be<0,Q=a.runningSince===null;return l.jsxs(dn,{children:[l.jsxs(vT,{children:[l.jsxs("h1",{children:[l.jsx(IU,{}),"Матч #",o.matches.length+1]}),l.jsx(fn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),l.jsxs(EU,{children:[l.jsxs(TU,{children:[l.jsx(_T,{$color:S(a.team1Id),children:D(a.team1Id)}),l.jsxs(SU,{"aria-live":"polite",children:[a.score1,l.jsx("span",{children:":"}),a.score2]}),l.jsx(_T,{$color:S(a.team2Id),children:D(a.team2Id)})]}),l.jsxs(bU,{$over:$e,$paused:Q,"aria-label":"Час матчу",children:[hg(ce),l.jsxs("small",{children:[Q?"⏸ пауза · ":"",$e?`час вийшов · +${hg(be)}`:`залишилось ${hg(be)}`]})]}),i&&l.jsxs(l.Fragment,{children:[l.jsxs(AU,{children:[l.jsxs(dh,{$color:S(a.team1Id),onClick:()=>k({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",D(a.team1Id)]}),l.jsxs(dh,{$color:S(a.team2Id),onClick:()=>k({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",D(a.team2Id)]})]}),l.jsxs(Rg,{children:[Q?l.jsx(ae,{$variant:"secondary",onClick:()=>ue(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):l.jsx(ae,{$variant:"secondary",onClick:()=>ue(s.pause(o.id,Hh(a,Date.now()))),children:"⏸ Пауза"}),l.jsx(ae,{$variant:"ghost",disabled:a.goals.length===0,onClick:W,children:"↶ Скасувати гол"}),l.jsx(ae,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&l.jsxs(_e,{children:[l.jsx(Fe,{children:"Голи"}),l.jsx(PU,{children:[...a.goals].reverse().map(z=>l.jsxs(kU,{$color:S(z.teamId),children:[l.jsxs("span",{className:"minute",children:[z.minute,"'"]}),l.jsxs("span",{children:["⚽ ",z.playerId?w(z.playerId):"Невідомий автор",z.assistPlayerId&&l.jsxs("span",{className:"assist",children:[" · 🅰️ ",w(z.assistPlayerId)]})]})]},z.id))})]}),i&&l.jsx(_e,{children:l.jsxs($U,{children:[l.jsx(dh,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&ue(s.finish(o.id,a)),children:"🏁 Завершити матч"}),l.jsx(ae,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&ue(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),I&&l.jsx(CU,{onClick:()=>k(null),children:l.jsxs(RU,{onClick:z=>z.stopPropagation(),role:"dialog","aria-label":"Гол",children:[I.step==="scorer"?l.jsxs(l.Fragment,{children:[l.jsxs(Fe,{style:{marginBottom:0},children:["Хто забив за «",D(I.teamId),"»?"]}),l.jsxs(wT,{children:[q(a,I.teamId).map(z=>l.jsx(hh,{onClick:()=>k({teamId:I.teamId,step:"assist",scorerId:z.id}),children:z.name},z.id)),l.jsx(hh,{$muted:!0,onClick:()=>V(I.teamId,""),children:"Невідомо"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(Fe,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",w(I.scorerId),"?"]}),l.jsxs(wT,{children:[q(a,I.teamId).filter(z=>z.id!==I.scorerId).map(z=>l.jsx(hh,{onClick:()=>V(I.teamId,I.scorerId,z.id),children:z.name},z.id)),l.jsx(hh,{$muted:!0,onClick:()=>V(I.teamId,I.scorerId),children:"Без асиста"})]})]}),l.jsx(ae,{$variant:"ghost",onClick:()=>k(null),style:{width:"100%"},children:"Скасувати"})]})})]})},$U=$.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,MU=$.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({theme:t})=>t.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`,VU=$(Fl)`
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
`,OU=()=>{const{players:t,teams:e}=Gt(),{gameDays:n,season:r}=em(),{byDay:s,loading:i}=rR(n),o=M.useMemo(()=>QC(n,s,e),[n,s,e]),a=c=>{var d;return((d=t.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(dn,{children:[l.jsxs(Li,{children:[l.jsxs(Ps,{children:["Прогнози",r?` · ${r.name}`:""]}),l.jsx(Zp,{})]}),l.jsxs(MU,{children:["Перед ігровим днем гравці ліги вгадують, яка команда виграє день (",Y0," очки) і хто стане бомбардиром дня (",J0," очки). Прогноз можна змінювати до кінця ",Zr,"-го матчу. Очки нараховуються, коли день завершився."]}),l.jsx(_e,{children:i?l.jsx("p",{style:{color:"#8a8a7c"},children:"Завантаження…"}):o.length===0?l.jsxs(Zt,{children:[l.jsx("p",{children:"Ще немає результатів"}),l.jsx("span",{children:"Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення."})]}):l.jsx(Vi,{children:l.jsxs(VU,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(xe,{children:"#"}),l.jsx(xe,{children:"Гравець"}),l.jsx(xe,{title:"Очки",children:"О"}),l.jsx(xe,{title:"Скільки разів вгадав переможця дня",children:"Перем."}),l.jsx(xe,{title:"Скільки разів вгадав бомбардира",children:"Бомб."}),l.jsx(xe,{title:"Прогнозів зроблено",children:"Прогн."}),l.jsx(xe,{title:"Найдовша серія вгаданих переможців",children:"Серія"})]})}),l.jsx("tbody",{children:o.map((c,d)=>l.jsxs(Oi,{children:[l.jsx(ge,{children:d+1}),l.jsx(ge,{children:l.jsx(Fr,{playerId:c.playerId,children:l.jsx(vl,{name:a(c.playerId)})})}),l.jsx(ge,{className:"points",children:c.points}),l.jsx(ge,{children:c.winnerHits}),l.jsx(ge,{children:c.scorerHits}),l.jsx(ge,{children:c.predictions}),l.jsx(ge,{children:c.bestStreak})]},c.playerId))})]})})})]})},LU=Cn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,FU=$.div`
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
    animation: ${LU} 1.6s ease-in-out infinite;
  }
`,zU=$.footer`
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
`,UU=$.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${Q0}px + env(safe-area-inset-bottom, 0px));
  }
`,BU=()=>{const{pathname:t}=Uo(),e=MN();return M.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},WU=()=>{const{isLoading:t}=Gt();return t?l.jsxs(FU,{children:[l.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):l.jsxs(aD,{basename:"/futsal-league",children:[l.jsx(BU,{}),l.jsx(wF,{}),l.jsx(UU,{children:l.jsxs(eD,{children:[l.jsx(pn,{path:"/",element:l.jsx(QF,{})}),l.jsx(pn,{path:"/game-day/new",element:l.jsx(KE,{})}),l.jsx(pn,{path:"/game-day/:id",element:l.jsx(r9,{})}),l.jsx(pn,{path:"/game-day/:id/edit",element:l.jsx(KE,{})}),l.jsx(pn,{path:"/game-day/:id/live",element:l.jsx(DU,{})}),l.jsx(pn,{path:"/players",element:l.jsx(d9,{})}),l.jsx(pn,{path:"/players/:id",element:l.jsx(Z8,{})}),l.jsx(pn,{path:"/teams",element:l.jsx(I9,{})}),l.jsx(pn,{path:"/stats",element:l.jsx(Q9,{})}),l.jsx(pn,{path:"/duos",element:l.jsx(f8,{})}),l.jsx(pn,{path:"/chemistry",element:l.jsx(XN,{to:"/duos",replace:!0})}),l.jsx(pn,{path:"/admin",element:l.jsx(iU,{})}),l.jsx(pn,{path:"/records",element:l.jsx(gU,{})}),l.jsx(pn,{path:"/predictions",element:l.jsx(OU,{})})]})}),l.jsx(zU,{children:l.jsx("div",{children:l.jsx("span",{children:"Futsal League"})})}),l.jsx(z3,{})]})};function GU(){return l.jsxs(l$,{theme:C3,children:[l.jsx(k3,{}),l.jsx(T3,{children:l.jsx(A3,{children:l.jsx(WU,{})})})]})}jg.createRoot(document.getElementById("root")).render(l.jsx(gn.StrictMode,{children:l.jsx(GU,{})}));
