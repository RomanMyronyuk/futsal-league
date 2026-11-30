function Tk(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function Sk(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var lT={exports:{}},zf={},cT={exports:{}},Te={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _u=Symbol.for("react.element"),Ak=Symbol.for("react.portal"),bk=Symbol.for("react.fragment"),Pk=Symbol.for("react.strict_mode"),Ck=Symbol.for("react.profiler"),Rk=Symbol.for("react.provider"),kk=Symbol.for("react.context"),jk=Symbol.for("react.forward_ref"),Dk=Symbol.for("react.suspense"),Nk=Symbol.for("react.memo"),$k=Symbol.for("react.lazy"),P_=Symbol.iterator;function Mk(t){return t===null||typeof t!="object"?null:(t=P_&&t[P_]||t["@@iterator"],typeof t=="function"?t:null)}var uT={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},dT=Object.assign,hT={};function ll(t,e,n){this.props=t,this.context=e,this.refs=hT,this.updater=n||uT}ll.prototype.isReactComponent={};ll.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ll.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function fT(){}fT.prototype=ll.prototype;function nx(t,e,n){this.props=t,this.context=e,this.refs=hT,this.updater=n||uT}var rx=nx.prototype=new fT;rx.constructor=nx;dT(rx,ll.prototype);rx.isPureReactComponent=!0;var C_=Array.isArray,pT=Object.prototype.hasOwnProperty,sx={current:null},mT={key:!0,ref:!0,__self:!0,__source:!0};function gT(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)pT.call(e,r)&&!mT.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var c=Array(a),d=0;d<a;d++)c[d]=arguments[d+2];s.children=c}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:_u,type:t,key:i,ref:o,props:s,_owner:sx.current}}function Vk(t,e){return{$$typeof:_u,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ix(t){return typeof t=="object"&&t!==null&&t.$$typeof===_u}function Ok(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var R_=/\/+/g;function nm(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Ok(""+t.key):e.toString(36)}function Jd(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case _u:case Ak:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+nm(o,0):r,C_(s)?(n="",t!=null&&(n=t.replace(R_,"$&/")+"/"),Jd(s,e,n,"",function(d){return d})):s!=null&&(ix(s)&&(s=Vk(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(R_,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",C_(t))for(var a=0;a<t.length;a++){i=t[a];var c=r+nm(i,a);o+=Jd(i,e,n,c,s)}else if(c=Mk(t),typeof c=="function")for(t=c.call(t),a=0;!(i=t.next()).done;)i=i.value,c=r+nm(i,a++),o+=Jd(i,e,n,c,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function od(t,e,n){if(t==null)return t;var r=[],s=0;return Jd(t,r,"","",function(i){return e.call(n,i,s++)}),r}function Lk(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var dn={current:null},Xd={transition:null},Fk={ReactCurrentDispatcher:dn,ReactCurrentBatchConfig:Xd,ReactCurrentOwner:sx};function yT(){throw Error("act(...) is not supported in production builds of React.")}Te.Children={map:od,forEach:function(t,e,n){od(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return od(t,function(){e++}),e},toArray:function(t){return od(t,function(e){return e})||[]},only:function(t){if(!ix(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Te.Component=ll;Te.Fragment=bk;Te.Profiler=Ck;Te.PureComponent=nx;Te.StrictMode=Pk;Te.Suspense=Dk;Te.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Fk;Te.act=yT;Te.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=dT({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=sx.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(c in e)pT.call(e,c)&&!mT.hasOwnProperty(c)&&(r[c]=e[c]===void 0&&a!==void 0?a[c]:e[c])}var c=arguments.length-2;if(c===1)r.children=n;else if(1<c){a=Array(c);for(var d=0;d<c;d++)a[d]=arguments[d+2];r.children=a}return{$$typeof:_u,type:t.type,key:s,ref:i,props:r,_owner:o}};Te.createContext=function(t){return t={$$typeof:kk,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Rk,_context:t},t.Consumer=t};Te.createElement=gT;Te.createFactory=function(t){var e=gT.bind(null,t);return e.type=t,e};Te.createRef=function(){return{current:null}};Te.forwardRef=function(t){return{$$typeof:jk,render:t}};Te.isValidElement=ix;Te.lazy=function(t){return{$$typeof:$k,_payload:{_status:-1,_result:t},_init:Lk}};Te.memo=function(t,e){return{$$typeof:Nk,type:t,compare:e===void 0?null:e}};Te.startTransition=function(t){var e=Xd.transition;Xd.transition={};try{t()}finally{Xd.transition=e}};Te.unstable_act=yT;Te.useCallback=function(t,e){return dn.current.useCallback(t,e)};Te.useContext=function(t){return dn.current.useContext(t)};Te.useDebugValue=function(){};Te.useDeferredValue=function(t){return dn.current.useDeferredValue(t)};Te.useEffect=function(t,e){return dn.current.useEffect(t,e)};Te.useId=function(){return dn.current.useId()};Te.useImperativeHandle=function(t,e,n){return dn.current.useImperativeHandle(t,e,n)};Te.useInsertionEffect=function(t,e){return dn.current.useInsertionEffect(t,e)};Te.useLayoutEffect=function(t,e){return dn.current.useLayoutEffect(t,e)};Te.useMemo=function(t,e){return dn.current.useMemo(t,e)};Te.useReducer=function(t,e,n){return dn.current.useReducer(t,e,n)};Te.useRef=function(t){return dn.current.useRef(t)};Te.useState=function(t){return dn.current.useState(t)};Te.useSyncExternalStore=function(t,e,n){return dn.current.useSyncExternalStore(t,e,n)};Te.useTransition=function(){return dn.current.useTransition()};Te.version="18.3.1";cT.exports=Te;var M=cT.exports;const cn=Sk(M),zk=Tk({__proto__:null,default:cn},[M]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Uk=M,Bk=Symbol.for("react.element"),Gk=Symbol.for("react.fragment"),Wk=Object.prototype.hasOwnProperty,Hk=Uk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,qk={key:!0,ref:!0,__self:!0,__source:!0};function xT(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)Wk.call(e,r)&&!qk.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:Bk,type:t,key:i,ref:o,props:s,_owner:Hk.current}}zf.Fragment=Gk;zf.jsx=xT;zf.jsxs=xT;lT.exports=zf;var l=lT.exports,fg={},vT={exports:{}},Ln={},_T={exports:{}},wT={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(q,ee){var ae=q.length;q.push(ee);e:for(;0<ae;){var ve=ae-1>>>1,ue=q[ve];if(0<s(ue,ee))q[ve]=ee,q[ae]=ue,ae=ve;else break e}}function n(q){return q.length===0?null:q[0]}function r(q){if(q.length===0)return null;var ee=q[0],ae=q.pop();if(ae!==ee){q[0]=ae;e:for(var ve=0,ue=q.length,He=ue>>>1;ve<He;){var Ae=2*(ve+1)-1,Be=q[Ae],V=Ae+1,he=q[V];if(0>s(Be,ae))V<ue&&0>s(he,Be)?(q[ve]=he,q[V]=ae,ve=V):(q[ve]=Be,q[Ae]=ae,ve=Ae);else if(V<ue&&0>s(he,ae))q[ve]=he,q[V]=ae,ve=V;else break e}}return ee}function s(q,ee){var ae=q.sortIndex-ee.sortIndex;return ae!==0?ae:q.id-ee.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var c=[],d=[],h=1,f=null,m=3,w=!1,y=!1,A=!1,E=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function _(q){for(var ee=n(d);ee!==null;){if(ee.callback===null)r(d);else if(ee.startTime<=q)r(d),ee.sortIndex=ee.expirationTime,e(c,ee);else break;ee=n(d)}}function j(q){if(A=!1,_(q),!y)if(n(c)!==null)y=!0,le(N);else{var ee=n(d);ee!==null&&$e(j,ee.startTime-q)}}function N(q,ee){y=!1,A&&(A=!1,I(x),x=-1),w=!0;var ae=m;try{for(_(ee),f=n(c);f!==null&&(!(f.expirationTime>ee)||q&&!R());){var ve=f.callback;if(typeof ve=="function"){f.callback=null,m=f.priorityLevel;var ue=ve(f.expirationTime<=ee);ee=t.unstable_now(),typeof ue=="function"?f.callback=ue:f===n(c)&&r(c),_(ee)}else r(c);f=n(c)}if(f!==null)var He=!0;else{var Ae=n(d);Ae!==null&&$e(j,Ae.startTime-ee),He=!1}return He}finally{f=null,m=ae,w=!1}}var D=!1,T=null,x=-1,S=5,P=-1;function R(){return!(t.unstable_now()-P<S)}function $(){if(T!==null){var q=t.unstable_now();P=q;var ee=!0;try{ee=T(!0,q)}finally{ee?C():(D=!1,T=null)}}else D=!1}var C;if(typeof v=="function")C=function(){v($)};else if(typeof MessageChannel<"u"){var G=new MessageChannel,se=G.port2;G.port1.onmessage=$,C=function(){se.postMessage(null)}}else C=function(){E($,0)};function le(q){T=q,D||(D=!0,C())}function $e(q,ee){x=E(function(){q(t.unstable_now())},ee)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(q){q.callback=null},t.unstable_continueExecution=function(){y||w||(y=!0,le(N))},t.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):S=0<q?Math.floor(1e3/q):5},t.unstable_getCurrentPriorityLevel=function(){return m},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(q){switch(m){case 1:case 2:case 3:var ee=3;break;default:ee=m}var ae=m;m=ee;try{return q()}finally{m=ae}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(q,ee){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var ae=m;m=q;try{return ee()}finally{m=ae}},t.unstable_scheduleCallback=function(q,ee,ae){var ve=t.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?ve+ae:ve):ae=ve,q){case 1:var ue=-1;break;case 2:ue=250;break;case 5:ue=1073741823;break;case 4:ue=1e4;break;default:ue=5e3}return ue=ae+ue,q={id:h++,callback:ee,priorityLevel:q,startTime:ae,expirationTime:ue,sortIndex:-1},ae>ve?(q.sortIndex=ae,e(d,q),n(c)===null&&q===n(d)&&(A?(I(x),x=-1):A=!0,$e(j,ae-ve))):(q.sortIndex=ue,e(c,q),y||w||(y=!0,le(N))),q},t.unstable_shouldYield=R,t.unstable_wrapCallback=function(q){var ee=m;return function(){var ae=m;m=ee;try{return q.apply(this,arguments)}finally{m=ae}}}})(wT);_T.exports=wT;var Kk=_T.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qk=M,Vn=Kk;function K(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var IT=new Set,Vc={};function ko(t,e){Ra(t,e),Ra(t+"Capture",e)}function Ra(t,e){for(Vc[t]=e,t=0;t<e.length;t++)IT.add(e[t])}var rs=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),pg=Object.prototype.hasOwnProperty,Yk=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,k_={},j_={};function Jk(t){return pg.call(j_,t)?!0:pg.call(k_,t)?!1:Yk.test(t)?j_[t]=!0:(k_[t]=!0,!1)}function Xk(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Zk(t,e,n,r){if(e===null||typeof e>"u"||Xk(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function hn(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Wt={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Wt[t]=new hn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Wt[e]=new hn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Wt[t]=new hn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Wt[t]=new hn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Wt[t]=new hn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Wt[t]=new hn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Wt[t]=new hn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Wt[t]=new hn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Wt[t]=new hn(t,5,!1,t.toLowerCase(),null,!1,!1)});var ox=/[\-:]([a-z])/g;function ax(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ox,ax);Wt[e]=new hn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ox,ax);Wt[e]=new hn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ox,ax);Wt[e]=new hn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Wt[t]=new hn(t,1,!1,t.toLowerCase(),null,!1,!1)});Wt.xlinkHref=new hn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Wt[t]=new hn(t,1,!1,t.toLowerCase(),null,!0,!0)});function lx(t,e,n,r){var s=Wt.hasOwnProperty(e)?Wt[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Zk(e,n,s,r)&&(n=null),r||s===null?Jk(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var hs=Qk.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ad=Symbol.for("react.element"),sa=Symbol.for("react.portal"),ia=Symbol.for("react.fragment"),cx=Symbol.for("react.strict_mode"),mg=Symbol.for("react.profiler"),ET=Symbol.for("react.provider"),TT=Symbol.for("react.context"),ux=Symbol.for("react.forward_ref"),gg=Symbol.for("react.suspense"),yg=Symbol.for("react.suspense_list"),dx=Symbol.for("react.memo"),Vs=Symbol.for("react.lazy"),ST=Symbol.for("react.offscreen"),D_=Symbol.iterator;function Ul(t){return t===null||typeof t!="object"?null:(t=D_&&t[D_]||t["@@iterator"],typeof t=="function"?t:null)}var ct=Object.assign,rm;function rc(t){if(rm===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);rm=e&&e[1]||""}return`
`+rm+t}var sm=!1;function im(t,e){if(!t||sm)return"";sm=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var s=d.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var c=`
`+s[o].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=o&&0<=a);break}}}finally{sm=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?rc(t):""}function e2(t){switch(t.tag){case 5:return rc(t.type);case 16:return rc("Lazy");case 13:return rc("Suspense");case 19:return rc("SuspenseList");case 0:case 2:case 15:return t=im(t.type,!1),t;case 11:return t=im(t.type.render,!1),t;case 1:return t=im(t.type,!0),t;default:return""}}function xg(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ia:return"Fragment";case sa:return"Portal";case mg:return"Profiler";case cx:return"StrictMode";case gg:return"Suspense";case yg:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case TT:return(t.displayName||"Context")+".Consumer";case ET:return(t._context.displayName||"Context")+".Provider";case ux:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case dx:return e=t.displayName||null,e!==null?e:xg(t.type)||"Memo";case Vs:e=t._payload,t=t._init;try{return xg(t(e))}catch{}}return null}function t2(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xg(e);case 8:return e===cx?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function mi(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function AT(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function n2(t){var e=AT(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ld(t){t._valueTracker||(t._valueTracker=n2(t))}function bT(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=AT(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function kh(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function vg(t,e){var n=e.checked;return ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function N_(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=mi(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function PT(t,e){e=e.checked,e!=null&&lx(t,"checked",e,!1)}function _g(t,e){PT(t,e);var n=mi(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?wg(t,e.type,n):e.hasOwnProperty("defaultValue")&&wg(t,e.type,mi(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function $_(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function wg(t,e,n){(e!=="number"||kh(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var sc=Array.isArray;function xa(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+mi(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Ig(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(K(91));return ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function M_(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(K(92));if(sc(n)){if(1<n.length)throw Error(K(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:mi(n)}}function CT(t,e){var n=mi(e.value),r=mi(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function V_(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function RT(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Eg(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?RT(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var cd,kT=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(cd=cd||document.createElement("div"),cd.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=cd.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Oc(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var mc={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},r2=["Webkit","ms","Moz","O"];Object.keys(mc).forEach(function(t){r2.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),mc[e]=mc[t]})});function jT(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||mc.hasOwnProperty(t)&&mc[t]?(""+e).trim():e+"px"}function DT(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=jT(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var s2=ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Tg(t,e){if(e){if(s2[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(K(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(K(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(K(61))}if(e.style!=null&&typeof e.style!="object")throw Error(K(62))}}function Sg(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ag=null;function hx(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var bg=null,va=null,_a=null;function O_(t){if(t=Eu(t)){if(typeof bg!="function")throw Error(K(280));var e=t.stateNode;e&&(e=Hf(e),bg(t.stateNode,t.type,e))}}function NT(t){va?_a?_a.push(t):_a=[t]:va=t}function $T(){if(va){var t=va,e=_a;if(_a=va=null,O_(t),e)for(t=0;t<e.length;t++)O_(e[t])}}function MT(t,e){return t(e)}function VT(){}var om=!1;function OT(t,e,n){if(om)return t(e,n);om=!0;try{return MT(t,e,n)}finally{om=!1,(va!==null||_a!==null)&&(VT(),$T())}}function Lc(t,e){var n=t.stateNode;if(n===null)return null;var r=Hf(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(K(231,e,typeof n));return n}var Pg=!1;if(rs)try{var Bl={};Object.defineProperty(Bl,"passive",{get:function(){Pg=!0}}),window.addEventListener("test",Bl,Bl),window.removeEventListener("test",Bl,Bl)}catch{Pg=!1}function i2(t,e,n,r,s,i,o,a,c){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(h){this.onError(h)}}var gc=!1,jh=null,Dh=!1,Cg=null,o2={onError:function(t){gc=!0,jh=t}};function a2(t,e,n,r,s,i,o,a,c){gc=!1,jh=null,i2.apply(o2,arguments)}function l2(t,e,n,r,s,i,o,a,c){if(a2.apply(this,arguments),gc){if(gc){var d=jh;gc=!1,jh=null}else throw Error(K(198));Dh||(Dh=!0,Cg=d)}}function jo(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function LT(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function L_(t){if(jo(t)!==t)throw Error(K(188))}function c2(t){var e=t.alternate;if(!e){if(e=jo(t),e===null)throw Error(K(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return L_(s),t;if(i===r)return L_(s),e;i=i.sibling}throw Error(K(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(K(189))}}if(n.alternate!==r)throw Error(K(190))}if(n.tag!==3)throw Error(K(188));return n.stateNode.current===n?t:e}function FT(t){return t=c2(t),t!==null?zT(t):null}function zT(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=zT(t);if(e!==null)return e;t=t.sibling}return null}var UT=Vn.unstable_scheduleCallback,F_=Vn.unstable_cancelCallback,u2=Vn.unstable_shouldYield,d2=Vn.unstable_requestPaint,pt=Vn.unstable_now,h2=Vn.unstable_getCurrentPriorityLevel,fx=Vn.unstable_ImmediatePriority,BT=Vn.unstable_UserBlockingPriority,Nh=Vn.unstable_NormalPriority,f2=Vn.unstable_LowPriority,GT=Vn.unstable_IdlePriority,Uf=null,Dr=null;function p2(t){if(Dr&&typeof Dr.onCommitFiberRoot=="function")try{Dr.onCommitFiberRoot(Uf,t,void 0,(t.current.flags&128)===128)}catch{}}var dr=Math.clz32?Math.clz32:y2,m2=Math.log,g2=Math.LN2;function y2(t){return t>>>=0,t===0?32:31-(m2(t)/g2|0)|0}var ud=64,dd=4194304;function ic(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function $h(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=ic(a):(i&=o,i!==0&&(r=ic(i)))}else o=n&~s,o!==0?r=ic(o):i!==0&&(r=ic(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-dr(e),s=1<<n,r|=t[n],e&=~s;return r}function x2(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function v2(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-dr(i),a=1<<o,c=s[o];c===-1?(!(a&n)||a&r)&&(s[o]=x2(a,e)):c<=e&&(t.expiredLanes|=a),i&=~a}}function Rg(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function WT(){var t=ud;return ud<<=1,!(ud&4194240)&&(ud=64),t}function am(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function wu(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-dr(e),t[e]=n}function _2(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-dr(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function px(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-dr(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var Le=0;function HT(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var qT,mx,KT,QT,YT,kg=!1,hd=[],Zs=null,ei=null,ti=null,Fc=new Map,zc=new Map,Fs=[],w2="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function z_(t,e){switch(t){case"focusin":case"focusout":Zs=null;break;case"dragenter":case"dragleave":ei=null;break;case"mouseover":case"mouseout":ti=null;break;case"pointerover":case"pointerout":Fc.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":zc.delete(e.pointerId)}}function Gl(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Eu(e),e!==null&&mx(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function I2(t,e,n,r,s){switch(e){case"focusin":return Zs=Gl(Zs,t,e,n,r,s),!0;case"dragenter":return ei=Gl(ei,t,e,n,r,s),!0;case"mouseover":return ti=Gl(ti,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return Fc.set(i,Gl(Fc.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,zc.set(i,Gl(zc.get(i)||null,t,e,n,r,s)),!0}return!1}function JT(t){var e=Ji(t.target);if(e!==null){var n=jo(e);if(n!==null){if(e=n.tag,e===13){if(e=LT(n),e!==null){t.blockedOn=e,YT(t.priority,function(){KT(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Zd(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=jg(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Ag=r,n.target.dispatchEvent(r),Ag=null}else return e=Eu(n),e!==null&&mx(e),t.blockedOn=n,!1;e.shift()}return!0}function U_(t,e,n){Zd(t)&&n.delete(e)}function E2(){kg=!1,Zs!==null&&Zd(Zs)&&(Zs=null),ei!==null&&Zd(ei)&&(ei=null),ti!==null&&Zd(ti)&&(ti=null),Fc.forEach(U_),zc.forEach(U_)}function Wl(t,e){t.blockedOn===e&&(t.blockedOn=null,kg||(kg=!0,Vn.unstable_scheduleCallback(Vn.unstable_NormalPriority,E2)))}function Uc(t){function e(s){return Wl(s,t)}if(0<hd.length){Wl(hd[0],t);for(var n=1;n<hd.length;n++){var r=hd[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Zs!==null&&Wl(Zs,t),ei!==null&&Wl(ei,t),ti!==null&&Wl(ti,t),Fc.forEach(e),zc.forEach(e),n=0;n<Fs.length;n++)r=Fs[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Fs.length&&(n=Fs[0],n.blockedOn===null);)JT(n),n.blockedOn===null&&Fs.shift()}var wa=hs.ReactCurrentBatchConfig,Mh=!0;function T2(t,e,n,r){var s=Le,i=wa.transition;wa.transition=null;try{Le=1,gx(t,e,n,r)}finally{Le=s,wa.transition=i}}function S2(t,e,n,r){var s=Le,i=wa.transition;wa.transition=null;try{Le=4,gx(t,e,n,r)}finally{Le=s,wa.transition=i}}function gx(t,e,n,r){if(Mh){var s=jg(t,e,n,r);if(s===null)ym(t,e,r,Vh,n),z_(t,r);else if(I2(s,t,e,n,r))r.stopPropagation();else if(z_(t,r),e&4&&-1<w2.indexOf(t)){for(;s!==null;){var i=Eu(s);if(i!==null&&qT(i),i=jg(t,e,n,r),i===null&&ym(t,e,r,Vh,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else ym(t,e,r,null,n)}}var Vh=null;function jg(t,e,n,r){if(Vh=null,t=hx(r),t=Ji(t),t!==null)if(e=jo(t),e===null)t=null;else if(n=e.tag,n===13){if(t=LT(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Vh=t,null}function XT(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(h2()){case fx:return 1;case BT:return 4;case Nh:case f2:return 16;case GT:return 536870912;default:return 16}default:return 16}}var Hs=null,yx=null,eh=null;function ZT(){if(eh)return eh;var t,e=yx,n=e.length,r,s="value"in Hs?Hs.value:Hs.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return eh=s.slice(t,1<r?1-r:void 0)}function th(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function fd(){return!0}function B_(){return!1}function Fn(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?fd:B_,this.isPropagationStopped=B_,this}return ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=fd)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=fd)},persist:function(){},isPersistent:fd}),e}var cl={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},xx=Fn(cl),Iu=ct({},cl,{view:0,detail:0}),A2=Fn(Iu),lm,cm,Hl,Bf=ct({},Iu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:vx,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Hl&&(Hl&&t.type==="mousemove"?(lm=t.screenX-Hl.screenX,cm=t.screenY-Hl.screenY):cm=lm=0,Hl=t),lm)},movementY:function(t){return"movementY"in t?t.movementY:cm}}),G_=Fn(Bf),b2=ct({},Bf,{dataTransfer:0}),P2=Fn(b2),C2=ct({},Iu,{relatedTarget:0}),um=Fn(C2),R2=ct({},cl,{animationName:0,elapsedTime:0,pseudoElement:0}),k2=Fn(R2),j2=ct({},cl,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),D2=Fn(j2),N2=ct({},cl,{data:0}),W_=Fn(N2),$2={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},M2={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},V2={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function O2(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=V2[t])?!!e[t]:!1}function vx(){return O2}var L2=ct({},Iu,{key:function(t){if(t.key){var e=$2[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=th(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?M2[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:vx,charCode:function(t){return t.type==="keypress"?th(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?th(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),F2=Fn(L2),z2=ct({},Bf,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),H_=Fn(z2),U2=ct({},Iu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:vx}),B2=Fn(U2),G2=ct({},cl,{propertyName:0,elapsedTime:0,pseudoElement:0}),W2=Fn(G2),H2=ct({},Bf,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),q2=Fn(H2),K2=[9,13,27,32],_x=rs&&"CompositionEvent"in window,yc=null;rs&&"documentMode"in document&&(yc=document.documentMode);var Q2=rs&&"TextEvent"in window&&!yc,eS=rs&&(!_x||yc&&8<yc&&11>=yc),q_=" ",K_=!1;function tS(t,e){switch(t){case"keyup":return K2.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function nS(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var oa=!1;function Y2(t,e){switch(t){case"compositionend":return nS(e);case"keypress":return e.which!==32?null:(K_=!0,q_);case"textInput":return t=e.data,t===q_&&K_?null:t;default:return null}}function J2(t,e){if(oa)return t==="compositionend"||!_x&&tS(t,e)?(t=ZT(),eh=yx=Hs=null,oa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return eS&&e.locale!=="ko"?null:e.data;default:return null}}var X2={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Q_(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!X2[t.type]:e==="textarea"}function rS(t,e,n,r){NT(r),e=Oh(e,"onChange"),0<e.length&&(n=new xx("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var xc=null,Bc=null;function Z2(t){pS(t,0)}function Gf(t){var e=ca(t);if(bT(e))return t}function ej(t,e){if(t==="change")return e}var sS=!1;if(rs){var dm;if(rs){var hm="oninput"in document;if(!hm){var Y_=document.createElement("div");Y_.setAttribute("oninput","return;"),hm=typeof Y_.oninput=="function"}dm=hm}else dm=!1;sS=dm&&(!document.documentMode||9<document.documentMode)}function J_(){xc&&(xc.detachEvent("onpropertychange",iS),Bc=xc=null)}function iS(t){if(t.propertyName==="value"&&Gf(Bc)){var e=[];rS(e,Bc,t,hx(t)),OT(Z2,e)}}function tj(t,e,n){t==="focusin"?(J_(),xc=e,Bc=n,xc.attachEvent("onpropertychange",iS)):t==="focusout"&&J_()}function nj(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Gf(Bc)}function rj(t,e){if(t==="click")return Gf(e)}function sj(t,e){if(t==="input"||t==="change")return Gf(e)}function ij(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var mr=typeof Object.is=="function"?Object.is:ij;function Gc(t,e){if(mr(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!pg.call(e,s)||!mr(t[s],e[s]))return!1}return!0}function X_(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Z_(t,e){var n=X_(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=X_(n)}}function oS(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?oS(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function aS(){for(var t=window,e=kh();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=kh(t.document)}return e}function wx(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function oj(t){var e=aS(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&oS(n.ownerDocument.documentElement,n)){if(r!==null&&wx(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Z_(n,i);var o=Z_(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var aj=rs&&"documentMode"in document&&11>=document.documentMode,aa=null,Dg=null,vc=null,Ng=!1;function ew(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ng||aa==null||aa!==kh(r)||(r=aa,"selectionStart"in r&&wx(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),vc&&Gc(vc,r)||(vc=r,r=Oh(Dg,"onSelect"),0<r.length&&(e=new xx("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=aa)))}function pd(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var la={animationend:pd("Animation","AnimationEnd"),animationiteration:pd("Animation","AnimationIteration"),animationstart:pd("Animation","AnimationStart"),transitionend:pd("Transition","TransitionEnd")},fm={},lS={};rs&&(lS=document.createElement("div").style,"AnimationEvent"in window||(delete la.animationend.animation,delete la.animationiteration.animation,delete la.animationstart.animation),"TransitionEvent"in window||delete la.transitionend.transition);function Wf(t){if(fm[t])return fm[t];if(!la[t])return t;var e=la[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in lS)return fm[t]=e[n];return t}var cS=Wf("animationend"),uS=Wf("animationiteration"),dS=Wf("animationstart"),hS=Wf("transitionend"),fS=new Map,tw="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wi(t,e){fS.set(t,e),ko(e,[t])}for(var pm=0;pm<tw.length;pm++){var mm=tw[pm],lj=mm.toLowerCase(),cj=mm[0].toUpperCase()+mm.slice(1);wi(lj,"on"+cj)}wi(cS,"onAnimationEnd");wi(uS,"onAnimationIteration");wi(dS,"onAnimationStart");wi("dblclick","onDoubleClick");wi("focusin","onFocus");wi("focusout","onBlur");wi(hS,"onTransitionEnd");Ra("onMouseEnter",["mouseout","mouseover"]);Ra("onMouseLeave",["mouseout","mouseover"]);Ra("onPointerEnter",["pointerout","pointerover"]);Ra("onPointerLeave",["pointerout","pointerover"]);ko("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));ko("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));ko("onBeforeInput",["compositionend","keypress","textInput","paste"]);ko("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));ko("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var oc="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),uj=new Set("cancel close invalid load scroll toggle".split(" ").concat(oc));function nw(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,l2(r,e,void 0,t),t.currentTarget=null}function pS(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],c=a.instance,d=a.currentTarget;if(a=a.listener,c!==i&&s.isPropagationStopped())break e;nw(s,a,d),i=c}else for(o=0;o<r.length;o++){if(a=r[o],c=a.instance,d=a.currentTarget,a=a.listener,c!==i&&s.isPropagationStopped())break e;nw(s,a,d),i=c}}}if(Dh)throw t=Cg,Dh=!1,Cg=null,t}function Je(t,e){var n=e[Lg];n===void 0&&(n=e[Lg]=new Set);var r=t+"__bubble";n.has(r)||(mS(e,t,2,!1),n.add(r))}function gm(t,e,n){var r=0;e&&(r|=4),mS(n,t,r,e)}var md="_reactListening"+Math.random().toString(36).slice(2);function Wc(t){if(!t[md]){t[md]=!0,IT.forEach(function(n){n!=="selectionchange"&&(uj.has(n)||gm(n,!1,t),gm(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[md]||(e[md]=!0,gm("selectionchange",!1,e))}}function mS(t,e,n,r){switch(XT(e)){case 1:var s=T2;break;case 4:s=S2;break;default:s=gx}n=s.bind(null,e,n,t),s=void 0,!Pg||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function ym(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var c=o.tag;if((c===3||c===4)&&(c=o.stateNode.containerInfo,c===s||c.nodeType===8&&c.parentNode===s))return;o=o.return}for(;a!==null;){if(o=Ji(a),o===null)return;if(c=o.tag,c===5||c===6){r=i=o;continue e}a=a.parentNode}}r=r.return}OT(function(){var d=i,h=hx(n),f=[];e:{var m=fS.get(t);if(m!==void 0){var w=xx,y=t;switch(t){case"keypress":if(th(n)===0)break e;case"keydown":case"keyup":w=F2;break;case"focusin":y="focus",w=um;break;case"focusout":y="blur",w=um;break;case"beforeblur":case"afterblur":w=um;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":w=G_;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":w=P2;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":w=B2;break;case cS:case uS:case dS:w=k2;break;case hS:w=W2;break;case"scroll":w=A2;break;case"wheel":w=q2;break;case"copy":case"cut":case"paste":w=D2;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":w=H_}var A=(e&4)!==0,E=!A&&t==="scroll",I=A?m!==null?m+"Capture":null:m;A=[];for(var v=d,_;v!==null;){_=v;var j=_.stateNode;if(_.tag===5&&j!==null&&(_=j,I!==null&&(j=Lc(v,I),j!=null&&A.push(Hc(v,j,_)))),E)break;v=v.return}0<A.length&&(m=new w(m,y,null,n,h),f.push({event:m,listeners:A}))}}if(!(e&7)){e:{if(m=t==="mouseover"||t==="pointerover",w=t==="mouseout"||t==="pointerout",m&&n!==Ag&&(y=n.relatedTarget||n.fromElement)&&(Ji(y)||y[ss]))break e;if((w||m)&&(m=h.window===h?h:(m=h.ownerDocument)?m.defaultView||m.parentWindow:window,w?(y=n.relatedTarget||n.toElement,w=d,y=y?Ji(y):null,y!==null&&(E=jo(y),y!==E||y.tag!==5&&y.tag!==6)&&(y=null)):(w=null,y=d),w!==y)){if(A=G_,j="onMouseLeave",I="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(A=H_,j="onPointerLeave",I="onPointerEnter",v="pointer"),E=w==null?m:ca(w),_=y==null?m:ca(y),m=new A(j,v+"leave",w,n,h),m.target=E,m.relatedTarget=_,j=null,Ji(h)===d&&(A=new A(I,v+"enter",y,n,h),A.target=_,A.relatedTarget=E,j=A),E=j,w&&y)t:{for(A=w,I=y,v=0,_=A;_;_=zo(_))v++;for(_=0,j=I;j;j=zo(j))_++;for(;0<v-_;)A=zo(A),v--;for(;0<_-v;)I=zo(I),_--;for(;v--;){if(A===I||I!==null&&A===I.alternate)break t;A=zo(A),I=zo(I)}A=null}else A=null;w!==null&&rw(f,m,w,A,!1),y!==null&&E!==null&&rw(f,E,y,A,!0)}}e:{if(m=d?ca(d):window,w=m.nodeName&&m.nodeName.toLowerCase(),w==="select"||w==="input"&&m.type==="file")var N=ej;else if(Q_(m))if(sS)N=sj;else{N=nj;var D=tj}else(w=m.nodeName)&&w.toLowerCase()==="input"&&(m.type==="checkbox"||m.type==="radio")&&(N=rj);if(N&&(N=N(t,d))){rS(f,N,n,h);break e}D&&D(t,m,d),t==="focusout"&&(D=m._wrapperState)&&D.controlled&&m.type==="number"&&wg(m,"number",m.value)}switch(D=d?ca(d):window,t){case"focusin":(Q_(D)||D.contentEditable==="true")&&(aa=D,Dg=d,vc=null);break;case"focusout":vc=Dg=aa=null;break;case"mousedown":Ng=!0;break;case"contextmenu":case"mouseup":case"dragend":Ng=!1,ew(f,n,h);break;case"selectionchange":if(aj)break;case"keydown":case"keyup":ew(f,n,h)}var T;if(_x)e:{switch(t){case"compositionstart":var x="onCompositionStart";break e;case"compositionend":x="onCompositionEnd";break e;case"compositionupdate":x="onCompositionUpdate";break e}x=void 0}else oa?tS(t,n)&&(x="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(x="onCompositionStart");x&&(eS&&n.locale!=="ko"&&(oa||x!=="onCompositionStart"?x==="onCompositionEnd"&&oa&&(T=ZT()):(Hs=h,yx="value"in Hs?Hs.value:Hs.textContent,oa=!0)),D=Oh(d,x),0<D.length&&(x=new W_(x,t,null,n,h),f.push({event:x,listeners:D}),T?x.data=T:(T=nS(n),T!==null&&(x.data=T)))),(T=Q2?Y2(t,n):J2(t,n))&&(d=Oh(d,"onBeforeInput"),0<d.length&&(h=new W_("onBeforeInput","beforeinput",null,n,h),f.push({event:h,listeners:d}),h.data=T))}pS(f,e)})}function Hc(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Oh(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=Lc(t,n),i!=null&&r.unshift(Hc(t,i,s)),i=Lc(t,e),i!=null&&r.push(Hc(t,i,s))),t=t.return}return r}function zo(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rw(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,c=a.alternate,d=a.stateNode;if(c!==null&&c===r)break;a.tag===5&&d!==null&&(a=d,s?(c=Lc(n,i),c!=null&&o.unshift(Hc(n,c,a))):s||(c=Lc(n,i),c!=null&&o.push(Hc(n,c,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var dj=/\r\n?/g,hj=/\u0000|\uFFFD/g;function sw(t){return(typeof t=="string"?t:""+t).replace(dj,`
`).replace(hj,"")}function gd(t,e,n){if(e=sw(e),sw(t)!==e&&n)throw Error(K(425))}function Lh(){}var $g=null,Mg=null;function Vg(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Og=typeof setTimeout=="function"?setTimeout:void 0,fj=typeof clearTimeout=="function"?clearTimeout:void 0,iw=typeof Promise=="function"?Promise:void 0,pj=typeof queueMicrotask=="function"?queueMicrotask:typeof iw<"u"?function(t){return iw.resolve(null).then(t).catch(mj)}:Og;function mj(t){setTimeout(function(){throw t})}function xm(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),Uc(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);Uc(e)}function ni(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function ow(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ul=Math.random().toString(36).slice(2),Pr="__reactFiber$"+ul,qc="__reactProps$"+ul,ss="__reactContainer$"+ul,Lg="__reactEvents$"+ul,gj="__reactListeners$"+ul,yj="__reactHandles$"+ul;function Ji(t){var e=t[Pr];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ss]||n[Pr]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=ow(t);t!==null;){if(n=t[Pr])return n;t=ow(t)}return e}t=n,n=t.parentNode}return null}function Eu(t){return t=t[Pr]||t[ss],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ca(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(K(33))}function Hf(t){return t[qc]||null}var Fg=[],ua=-1;function Ii(t){return{current:t}}function Ze(t){0>ua||(t.current=Fg[ua],Fg[ua]=null,ua--)}function qe(t,e){ua++,Fg[ua]=t.current,t.current=e}var gi={},rn=Ii(gi),vn=Ii(!1),uo=gi;function ka(t,e){var n=t.type.contextTypes;if(!n)return gi;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function _n(t){return t=t.childContextTypes,t!=null}function Fh(){Ze(vn),Ze(rn)}function aw(t,e,n){if(rn.current!==gi)throw Error(K(168));qe(rn,e),qe(vn,n)}function gS(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(K(108,t2(t)||"Unknown",s));return ct({},n,r)}function zh(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||gi,uo=rn.current,qe(rn,t),qe(vn,vn.current),!0}function lw(t,e,n){var r=t.stateNode;if(!r)throw Error(K(169));n?(t=gS(t,e,uo),r.__reactInternalMemoizedMergedChildContext=t,Ze(vn),Ze(rn),qe(rn,t)):Ze(vn),qe(vn,n)}var Br=null,qf=!1,vm=!1;function yS(t){Br===null?Br=[t]:Br.push(t)}function xj(t){qf=!0,yS(t)}function Ei(){if(!vm&&Br!==null){vm=!0;var t=0,e=Le;try{var n=Br;for(Le=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Br=null,qf=!1}catch(s){throw Br!==null&&(Br=Br.slice(t+1)),UT(fx,Ei),s}finally{Le=e,vm=!1}}return null}var da=[],ha=0,Uh=null,Bh=0,Bn=[],Gn=0,ho=null,Hr=1,qr="";function Ui(t,e){da[ha++]=Bh,da[ha++]=Uh,Uh=t,Bh=e}function xS(t,e,n){Bn[Gn++]=Hr,Bn[Gn++]=qr,Bn[Gn++]=ho,ho=t;var r=Hr;t=qr;var s=32-dr(r)-1;r&=~(1<<s),n+=1;var i=32-dr(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Hr=1<<32-dr(e)+s|n<<s|r,qr=i+t}else Hr=1<<i|n<<s|r,qr=t}function Ix(t){t.return!==null&&(Ui(t,1),xS(t,1,0))}function Ex(t){for(;t===Uh;)Uh=da[--ha],da[ha]=null,Bh=da[--ha],da[ha]=null;for(;t===ho;)ho=Bn[--Gn],Bn[Gn]=null,qr=Bn[--Gn],Bn[Gn]=null,Hr=Bn[--Gn],Bn[Gn]=null}var $n=null,Dn=null,nt=!1,lr=null;function vS(t,e){var n=Hn(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function cw(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,$n=t,Dn=ni(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,$n=t,Dn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ho!==null?{id:Hr,overflow:qr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Hn(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,$n=t,Dn=null,!0):!1;default:return!1}}function zg(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ug(t){if(nt){var e=Dn;if(e){var n=e;if(!cw(t,e)){if(zg(t))throw Error(K(418));e=ni(n.nextSibling);var r=$n;e&&cw(t,e)?vS(r,n):(t.flags=t.flags&-4097|2,nt=!1,$n=t)}}else{if(zg(t))throw Error(K(418));t.flags=t.flags&-4097|2,nt=!1,$n=t}}}function uw(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;$n=t}function yd(t){if(t!==$n)return!1;if(!nt)return uw(t),nt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Vg(t.type,t.memoizedProps)),e&&(e=Dn)){if(zg(t))throw _S(),Error(K(418));for(;e;)vS(t,e),e=ni(e.nextSibling)}if(uw(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(K(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Dn=ni(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Dn=null}}else Dn=$n?ni(t.stateNode.nextSibling):null;return!0}function _S(){for(var t=Dn;t;)t=ni(t.nextSibling)}function ja(){Dn=$n=null,nt=!1}function Tx(t){lr===null?lr=[t]:lr.push(t)}var vj=hs.ReactCurrentBatchConfig;function ql(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(K(309));var r=n.stateNode}if(!r)throw Error(K(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(K(284));if(!n._owner)throw Error(K(290,t))}return t}function xd(t,e){throw t=Object.prototype.toString.call(e),Error(K(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function dw(t){var e=t._init;return e(t._payload)}function wS(t){function e(I,v){if(t){var _=I.deletions;_===null?(I.deletions=[v],I.flags|=16):_.push(v)}}function n(I,v){if(!t)return null;for(;v!==null;)e(I,v),v=v.sibling;return null}function r(I,v){for(I=new Map;v!==null;)v.key!==null?I.set(v.key,v):I.set(v.index,v),v=v.sibling;return I}function s(I,v){return I=oi(I,v),I.index=0,I.sibling=null,I}function i(I,v,_){return I.index=_,t?(_=I.alternate,_!==null?(_=_.index,_<v?(I.flags|=2,v):_):(I.flags|=2,v)):(I.flags|=1048576,v)}function o(I){return t&&I.alternate===null&&(I.flags|=2),I}function a(I,v,_,j){return v===null||v.tag!==6?(v=Am(_,I.mode,j),v.return=I,v):(v=s(v,_),v.return=I,v)}function c(I,v,_,j){var N=_.type;return N===ia?h(I,v,_.props.children,j,_.key):v!==null&&(v.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Vs&&dw(N)===v.type)?(j=s(v,_.props),j.ref=ql(I,v,_),j.return=I,j):(j=lh(_.type,_.key,_.props,null,I.mode,j),j.ref=ql(I,v,_),j.return=I,j)}function d(I,v,_,j){return v===null||v.tag!==4||v.stateNode.containerInfo!==_.containerInfo||v.stateNode.implementation!==_.implementation?(v=bm(_,I.mode,j),v.return=I,v):(v=s(v,_.children||[]),v.return=I,v)}function h(I,v,_,j,N){return v===null||v.tag!==7?(v=io(_,I.mode,j,N),v.return=I,v):(v=s(v,_),v.return=I,v)}function f(I,v,_){if(typeof v=="string"&&v!==""||typeof v=="number")return v=Am(""+v,I.mode,_),v.return=I,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ad:return _=lh(v.type,v.key,v.props,null,I.mode,_),_.ref=ql(I,null,v),_.return=I,_;case sa:return v=bm(v,I.mode,_),v.return=I,v;case Vs:var j=v._init;return f(I,j(v._payload),_)}if(sc(v)||Ul(v))return v=io(v,I.mode,_,null),v.return=I,v;xd(I,v)}return null}function m(I,v,_,j){var N=v!==null?v.key:null;if(typeof _=="string"&&_!==""||typeof _=="number")return N!==null?null:a(I,v,""+_,j);if(typeof _=="object"&&_!==null){switch(_.$$typeof){case ad:return _.key===N?c(I,v,_,j):null;case sa:return _.key===N?d(I,v,_,j):null;case Vs:return N=_._init,m(I,v,N(_._payload),j)}if(sc(_)||Ul(_))return N!==null?null:h(I,v,_,j,null);xd(I,_)}return null}function w(I,v,_,j,N){if(typeof j=="string"&&j!==""||typeof j=="number")return I=I.get(_)||null,a(v,I,""+j,N);if(typeof j=="object"&&j!==null){switch(j.$$typeof){case ad:return I=I.get(j.key===null?_:j.key)||null,c(v,I,j,N);case sa:return I=I.get(j.key===null?_:j.key)||null,d(v,I,j,N);case Vs:var D=j._init;return w(I,v,_,D(j._payload),N)}if(sc(j)||Ul(j))return I=I.get(_)||null,h(v,I,j,N,null);xd(v,j)}return null}function y(I,v,_,j){for(var N=null,D=null,T=v,x=v=0,S=null;T!==null&&x<_.length;x++){T.index>x?(S=T,T=null):S=T.sibling;var P=m(I,T,_[x],j);if(P===null){T===null&&(T=S);break}t&&T&&P.alternate===null&&e(I,T),v=i(P,v,x),D===null?N=P:D.sibling=P,D=P,T=S}if(x===_.length)return n(I,T),nt&&Ui(I,x),N;if(T===null){for(;x<_.length;x++)T=f(I,_[x],j),T!==null&&(v=i(T,v,x),D===null?N=T:D.sibling=T,D=T);return nt&&Ui(I,x),N}for(T=r(I,T);x<_.length;x++)S=w(T,I,x,_[x],j),S!==null&&(t&&S.alternate!==null&&T.delete(S.key===null?x:S.key),v=i(S,v,x),D===null?N=S:D.sibling=S,D=S);return t&&T.forEach(function(R){return e(I,R)}),nt&&Ui(I,x),N}function A(I,v,_,j){var N=Ul(_);if(typeof N!="function")throw Error(K(150));if(_=N.call(_),_==null)throw Error(K(151));for(var D=N=null,T=v,x=v=0,S=null,P=_.next();T!==null&&!P.done;x++,P=_.next()){T.index>x?(S=T,T=null):S=T.sibling;var R=m(I,T,P.value,j);if(R===null){T===null&&(T=S);break}t&&T&&R.alternate===null&&e(I,T),v=i(R,v,x),D===null?N=R:D.sibling=R,D=R,T=S}if(P.done)return n(I,T),nt&&Ui(I,x),N;if(T===null){for(;!P.done;x++,P=_.next())P=f(I,P.value,j),P!==null&&(v=i(P,v,x),D===null?N=P:D.sibling=P,D=P);return nt&&Ui(I,x),N}for(T=r(I,T);!P.done;x++,P=_.next())P=w(T,I,x,P.value,j),P!==null&&(t&&P.alternate!==null&&T.delete(P.key===null?x:P.key),v=i(P,v,x),D===null?N=P:D.sibling=P,D=P);return t&&T.forEach(function($){return e(I,$)}),nt&&Ui(I,x),N}function E(I,v,_,j){if(typeof _=="object"&&_!==null&&_.type===ia&&_.key===null&&(_=_.props.children),typeof _=="object"&&_!==null){switch(_.$$typeof){case ad:e:{for(var N=_.key,D=v;D!==null;){if(D.key===N){if(N=_.type,N===ia){if(D.tag===7){n(I,D.sibling),v=s(D,_.props.children),v.return=I,I=v;break e}}else if(D.elementType===N||typeof N=="object"&&N!==null&&N.$$typeof===Vs&&dw(N)===D.type){n(I,D.sibling),v=s(D,_.props),v.ref=ql(I,D,_),v.return=I,I=v;break e}n(I,D);break}else e(I,D);D=D.sibling}_.type===ia?(v=io(_.props.children,I.mode,j,_.key),v.return=I,I=v):(j=lh(_.type,_.key,_.props,null,I.mode,j),j.ref=ql(I,v,_),j.return=I,I=j)}return o(I);case sa:e:{for(D=_.key;v!==null;){if(v.key===D)if(v.tag===4&&v.stateNode.containerInfo===_.containerInfo&&v.stateNode.implementation===_.implementation){n(I,v.sibling),v=s(v,_.children||[]),v.return=I,I=v;break e}else{n(I,v);break}else e(I,v);v=v.sibling}v=bm(_,I.mode,j),v.return=I,I=v}return o(I);case Vs:return D=_._init,E(I,v,D(_._payload),j)}if(sc(_))return y(I,v,_,j);if(Ul(_))return A(I,v,_,j);xd(I,_)}return typeof _=="string"&&_!==""||typeof _=="number"?(_=""+_,v!==null&&v.tag===6?(n(I,v.sibling),v=s(v,_),v.return=I,I=v):(n(I,v),v=Am(_,I.mode,j),v.return=I,I=v),o(I)):n(I,v)}return E}var Da=wS(!0),IS=wS(!1),Gh=Ii(null),Wh=null,fa=null,Sx=null;function Ax(){Sx=fa=Wh=null}function bx(t){var e=Gh.current;Ze(Gh),t._currentValue=e}function Bg(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Ia(t,e){Wh=t,Sx=fa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(pn=!0),t.firstContext=null)}function Qn(t){var e=t._currentValue;if(Sx!==t)if(t={context:t,memoizedValue:e,next:null},fa===null){if(Wh===null)throw Error(K(308));fa=t,Wh.dependencies={lanes:0,firstContext:t}}else fa=fa.next=t;return e}var Xi=null;function Px(t){Xi===null?Xi=[t]:Xi.push(t)}function ES(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Px(e)):(n.next=s.next,s.next=n),e.interleaved=n,is(t,r)}function is(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Os=!1;function Cx(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function TS(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Jr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function ri(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,ke&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,is(t,n)}return s=r.interleaved,s===null?(e.next=e,Px(r)):(e.next=s.next,s.next=e),r.interleaved=e,is(t,n)}function nh(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,px(t,n)}}function hw(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Hh(t,e,n,r){var s=t.updateQueue;Os=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var c=a,d=c.next;c.next=null,o===null?i=d:o.next=d,o=c;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=d:a.next=d,h.lastBaseUpdate=c))}if(i!==null){var f=s.baseState;o=0,h=d=c=null,a=i;do{var m=a.lane,w=a.eventTime;if((r&m)===m){h!==null&&(h=h.next={eventTime:w,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var y=t,A=a;switch(m=e,w=n,A.tag){case 1:if(y=A.payload,typeof y=="function"){f=y.call(w,f,m);break e}f=y;break e;case 3:y.flags=y.flags&-65537|128;case 0:if(y=A.payload,m=typeof y=="function"?y.call(w,f,m):y,m==null)break e;f=ct({},f,m);break e;case 2:Os=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,m=s.effects,m===null?s.effects=[a]:m.push(a))}else w={eventTime:w,lane:m,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(d=h=w,c=f):h=h.next=w,o|=m;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;m=a,a=m.next,m.next=null,s.lastBaseUpdate=m,s.shared.pending=null}}while(!0);if(h===null&&(c=f),s.baseState=c,s.firstBaseUpdate=d,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);po|=o,t.lanes=o,t.memoizedState=f}}function fw(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(K(191,s));s.call(r)}}}var Tu={},Nr=Ii(Tu),Kc=Ii(Tu),Qc=Ii(Tu);function Zi(t){if(t===Tu)throw Error(K(174));return t}function Rx(t,e){switch(qe(Qc,e),qe(Kc,t),qe(Nr,Tu),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Eg(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Eg(e,t)}Ze(Nr),qe(Nr,e)}function Na(){Ze(Nr),Ze(Kc),Ze(Qc)}function SS(t){Zi(Qc.current);var e=Zi(Nr.current),n=Eg(e,t.type);e!==n&&(qe(Kc,t),qe(Nr,n))}function kx(t){Kc.current===t&&(Ze(Nr),Ze(Kc))}var st=Ii(0);function qh(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var _m=[];function jx(){for(var t=0;t<_m.length;t++)_m[t]._workInProgressVersionPrimary=null;_m.length=0}var rh=hs.ReactCurrentDispatcher,wm=hs.ReactCurrentBatchConfig,fo=0,lt=null,bt=null,$t=null,Kh=!1,_c=!1,Yc=0,_j=0;function Kt(){throw Error(K(321))}function Dx(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!mr(t[n],e[n]))return!1;return!0}function Nx(t,e,n,r,s,i){if(fo=i,lt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,rh.current=t===null||t.memoizedState===null?Tj:Sj,t=n(r,s),_c){i=0;do{if(_c=!1,Yc=0,25<=i)throw Error(K(301));i+=1,$t=bt=null,e.updateQueue=null,rh.current=Aj,t=n(r,s)}while(_c)}if(rh.current=Qh,e=bt!==null&&bt.next!==null,fo=0,$t=bt=lt=null,Kh=!1,e)throw Error(K(300));return t}function $x(){var t=Yc!==0;return Yc=0,t}function Tr(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?lt.memoizedState=$t=t:$t=$t.next=t,$t}function Yn(){if(bt===null){var t=lt.alternate;t=t!==null?t.memoizedState:null}else t=bt.next;var e=$t===null?lt.memoizedState:$t.next;if(e!==null)$t=e,bt=t;else{if(t===null)throw Error(K(310));bt=t,t={memoizedState:bt.memoizedState,baseState:bt.baseState,baseQueue:bt.baseQueue,queue:bt.queue,next:null},$t===null?lt.memoizedState=$t=t:$t=$t.next=t}return $t}function Jc(t,e){return typeof e=="function"?e(t):e}function Im(t){var e=Yn(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=bt,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,c=null,d=i;do{var h=d.lane;if((fo&h)===h)c!==null&&(c=c.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var f={lane:h,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};c===null?(a=c=f,o=r):c=c.next=f,lt.lanes|=h,po|=h}d=d.next}while(d!==null&&d!==i);c===null?o=r:c.next=a,mr(r,e.memoizedState)||(pn=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=c,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,lt.lanes|=i,po|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Em(t){var e=Yn(),n=e.queue;if(n===null)throw Error(K(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);mr(i,e.memoizedState)||(pn=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function AS(){}function bS(t,e){var n=lt,r=Yn(),s=e(),i=!mr(r.memoizedState,s);if(i&&(r.memoizedState=s,pn=!0),r=r.queue,Mx(RS.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||$t!==null&&$t.memoizedState.tag&1){if(n.flags|=2048,Xc(9,CS.bind(null,n,r,s,e),void 0,null),Ot===null)throw Error(K(349));fo&30||PS(n,e,s)}return s}function PS(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function CS(t,e,n,r){e.value=n,e.getSnapshot=r,kS(e)&&jS(t)}function RS(t,e,n){return n(function(){kS(e)&&jS(t)})}function kS(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!mr(t,n)}catch{return!0}}function jS(t){var e=is(t,1);e!==null&&hr(e,t,1,-1)}function pw(t){var e=Tr();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Jc,lastRenderedState:t},e.queue=t,t=t.dispatch=Ej.bind(null,lt,t),[e.memoizedState,t]}function Xc(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=lt.updateQueue,e===null?(e={lastEffect:null,stores:null},lt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function DS(){return Yn().memoizedState}function sh(t,e,n,r){var s=Tr();lt.flags|=t,s.memoizedState=Xc(1|e,n,void 0,r===void 0?null:r)}function Kf(t,e,n,r){var s=Yn();r=r===void 0?null:r;var i=void 0;if(bt!==null){var o=bt.memoizedState;if(i=o.destroy,r!==null&&Dx(r,o.deps)){s.memoizedState=Xc(e,n,i,r);return}}lt.flags|=t,s.memoizedState=Xc(1|e,n,i,r)}function mw(t,e){return sh(8390656,8,t,e)}function Mx(t,e){return Kf(2048,8,t,e)}function NS(t,e){return Kf(4,2,t,e)}function $S(t,e){return Kf(4,4,t,e)}function MS(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function VS(t,e,n){return n=n!=null?n.concat([t]):null,Kf(4,4,MS.bind(null,e,t),n)}function Vx(){}function OS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Dx(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function LS(t,e){var n=Yn();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Dx(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function FS(t,e,n){return fo&21?(mr(n,e)||(n=WT(),lt.lanes|=n,po|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,pn=!0),t.memoizedState=n)}function wj(t,e){var n=Le;Le=n!==0&&4>n?n:4,t(!0);var r=wm.transition;wm.transition={};try{t(!1),e()}finally{Le=n,wm.transition=r}}function zS(){return Yn().memoizedState}function Ij(t,e,n){var r=ii(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},US(t))BS(e,n);else if(n=ES(t,e,n,r),n!==null){var s=un();hr(n,t,r,s),GS(n,e,r)}}function Ej(t,e,n){var r=ii(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(US(t))BS(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,mr(a,o)){var c=e.interleaved;c===null?(s.next=s,Px(e)):(s.next=c.next,c.next=s),e.interleaved=s;return}}catch{}finally{}n=ES(t,e,s,r),n!==null&&(s=un(),hr(n,t,r,s),GS(n,e,r))}}function US(t){var e=t.alternate;return t===lt||e!==null&&e===lt}function BS(t,e){_c=Kh=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function GS(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,px(t,n)}}var Qh={readContext:Qn,useCallback:Kt,useContext:Kt,useEffect:Kt,useImperativeHandle:Kt,useInsertionEffect:Kt,useLayoutEffect:Kt,useMemo:Kt,useReducer:Kt,useRef:Kt,useState:Kt,useDebugValue:Kt,useDeferredValue:Kt,useTransition:Kt,useMutableSource:Kt,useSyncExternalStore:Kt,useId:Kt,unstable_isNewReconciler:!1},Tj={readContext:Qn,useCallback:function(t,e){return Tr().memoizedState=[t,e===void 0?null:e],t},useContext:Qn,useEffect:mw,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,sh(4194308,4,MS.bind(null,e,t),n)},useLayoutEffect:function(t,e){return sh(4194308,4,t,e)},useInsertionEffect:function(t,e){return sh(4,2,t,e)},useMemo:function(t,e){var n=Tr();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Tr();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=Ij.bind(null,lt,t),[r.memoizedState,t]},useRef:function(t){var e=Tr();return t={current:t},e.memoizedState=t},useState:pw,useDebugValue:Vx,useDeferredValue:function(t){return Tr().memoizedState=t},useTransition:function(){var t=pw(!1),e=t[0];return t=wj.bind(null,t[1]),Tr().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=lt,s=Tr();if(nt){if(n===void 0)throw Error(K(407));n=n()}else{if(n=e(),Ot===null)throw Error(K(349));fo&30||PS(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,mw(RS.bind(null,r,i,t),[t]),r.flags|=2048,Xc(9,CS.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Tr(),e=Ot.identifierPrefix;if(nt){var n=qr,r=Hr;n=(r&~(1<<32-dr(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Yc++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=_j++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},Sj={readContext:Qn,useCallback:OS,useContext:Qn,useEffect:Mx,useImperativeHandle:VS,useInsertionEffect:NS,useLayoutEffect:$S,useMemo:LS,useReducer:Im,useRef:DS,useState:function(){return Im(Jc)},useDebugValue:Vx,useDeferredValue:function(t){var e=Yn();return FS(e,bt.memoizedState,t)},useTransition:function(){var t=Im(Jc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:AS,useSyncExternalStore:bS,useId:zS,unstable_isNewReconciler:!1},Aj={readContext:Qn,useCallback:OS,useContext:Qn,useEffect:Mx,useImperativeHandle:VS,useInsertionEffect:NS,useLayoutEffect:$S,useMemo:LS,useReducer:Em,useRef:DS,useState:function(){return Em(Jc)},useDebugValue:Vx,useDeferredValue:function(t){var e=Yn();return bt===null?e.memoizedState=t:FS(e,bt.memoizedState,t)},useTransition:function(){var t=Em(Jc)[0],e=Yn().memoizedState;return[t,e]},useMutableSource:AS,useSyncExternalStore:bS,useId:zS,unstable_isNewReconciler:!1};function sr(t,e){if(t&&t.defaultProps){e=ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Gg(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Qf={isMounted:function(t){return(t=t._reactInternals)?jo(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=un(),s=ii(t),i=Jr(r,s);i.payload=e,n!=null&&(i.callback=n),e=ri(t,i,s),e!==null&&(hr(e,t,s,r),nh(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=un(),s=ii(t),i=Jr(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=ri(t,i,s),e!==null&&(hr(e,t,s,r),nh(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=un(),r=ii(t),s=Jr(n,r);s.tag=2,e!=null&&(s.callback=e),e=ri(t,s,r),e!==null&&(hr(e,t,r,n),nh(e,t,r))}};function gw(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!Gc(n,r)||!Gc(s,i):!0}function WS(t,e,n){var r=!1,s=gi,i=e.contextType;return typeof i=="object"&&i!==null?i=Qn(i):(s=_n(e)?uo:rn.current,r=e.contextTypes,i=(r=r!=null)?ka(t,s):gi),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Qf,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function yw(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Qf.enqueueReplaceState(e,e.state,null)}function Wg(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Cx(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=Qn(i):(i=_n(e)?uo:rn.current,s.context=ka(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(Gg(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Qf.enqueueReplaceState(s,s.state,null),Hh(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function $a(t,e){try{var n="",r=e;do n+=e2(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function Tm(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Hg(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var bj=typeof WeakMap=="function"?WeakMap:Map;function HS(t,e,n){n=Jr(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Jh||(Jh=!0,ny=r),Hg(t,e)},n}function qS(t,e,n){n=Jr(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){Hg(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Hg(t,e),typeof r!="function"&&(si===null?si=new Set([this]):si.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function xw(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new bj;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=zj.bind(null,t,e,n),e.then(t,t))}function vw(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function _w(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Jr(-1,1),e.tag=2,ri(n,e,1))),n.lanes|=1),t)}var Pj=hs.ReactCurrentOwner,pn=!1;function an(t,e,n,r){e.child=t===null?IS(e,null,n,r):Da(e,t.child,n,r)}function ww(t,e,n,r,s){n=n.render;var i=e.ref;return Ia(e,s),r=Nx(t,e,n,r,i,s),n=$x(),t!==null&&!pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,os(t,e,s)):(nt&&n&&Ix(e),e.flags|=1,an(t,e,r,s),e.child)}function Iw(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Wx(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,KS(t,e,i,r,s)):(t=lh(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:Gc,n(o,r)&&t.ref===e.ref)return os(t,e,s)}return e.flags|=1,t=oi(i,r),t.ref=e.ref,t.return=e,e.child=t}function KS(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(Gc(i,r)&&t.ref===e.ref)if(pn=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(pn=!0);else return e.lanes=t.lanes,os(t,e,s)}return qg(t,e,n,r,s)}function QS(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},qe(ma,Cn),Cn|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,qe(ma,Cn),Cn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,qe(ma,Cn),Cn|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,qe(ma,Cn),Cn|=r;return an(t,e,s,n),e.child}function YS(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function qg(t,e,n,r,s){var i=_n(n)?uo:rn.current;return i=ka(e,i),Ia(e,s),n=Nx(t,e,n,r,i,s),r=$x(),t!==null&&!pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,os(t,e,s)):(nt&&r&&Ix(e),e.flags|=1,an(t,e,n,s),e.child)}function Ew(t,e,n,r,s){if(_n(n)){var i=!0;zh(e)}else i=!1;if(Ia(e,s),e.stateNode===null)ih(t,e),WS(e,n,r),Wg(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var c=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Qn(d):(d=_n(n)?uo:rn.current,d=ka(e,d));var h=n.getDerivedStateFromProps,f=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";f||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||c!==d)&&yw(e,o,r,d),Os=!1;var m=e.memoizedState;o.state=m,Hh(e,r,o,s),c=e.memoizedState,a!==r||m!==c||vn.current||Os?(typeof h=="function"&&(Gg(e,n,h,r),c=e.memoizedState),(a=Os||gw(e,n,a,r,m,c,d))?(f||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=c),o.props=r,o.state=c,o.context=d,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,TS(t,e),a=e.memoizedProps,d=e.type===e.elementType?a:sr(e.type,a),o.props=d,f=e.pendingProps,m=o.context,c=n.contextType,typeof c=="object"&&c!==null?c=Qn(c):(c=_n(n)?uo:rn.current,c=ka(e,c));var w=n.getDerivedStateFromProps;(h=typeof w=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==f||m!==c)&&yw(e,o,r,c),Os=!1,m=e.memoizedState,o.state=m,Hh(e,r,o,s);var y=e.memoizedState;a!==f||m!==y||vn.current||Os?(typeof w=="function"&&(Gg(e,n,w,r),y=e.memoizedState),(d=Os||gw(e,n,d,r,m,y,c)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,y,c),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,y,c)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=y),o.props=r,o.state=y,o.context=c,r=d):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&m===t.memoizedState||(e.flags|=1024),r=!1)}return Kg(t,e,n,r,i,s)}function Kg(t,e,n,r,s,i){YS(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&lw(e,n,!1),os(t,e,i);r=e.stateNode,Pj.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=Da(e,t.child,null,i),e.child=Da(e,null,a,i)):an(t,e,a,i),e.memoizedState=r.state,s&&lw(e,n,!0),e.child}function JS(t){var e=t.stateNode;e.pendingContext?aw(t,e.pendingContext,e.pendingContext!==e.context):e.context&&aw(t,e.context,!1),Rx(t,e.containerInfo)}function Tw(t,e,n,r,s){return ja(),Tx(s),e.flags|=256,an(t,e,n,r),e.child}var Qg={dehydrated:null,treeContext:null,retryLane:0};function Yg(t){return{baseLanes:t,cachePool:null,transitions:null}}function XS(t,e,n){var r=e.pendingProps,s=st.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),qe(st,s&1),t===null)return Ug(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=Xf(o,r,0,null),t=io(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=Yg(n),e.memoizedState=Qg,t):Ox(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return Cj(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var c={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=c,e.deletions=null):(r=oi(s,c),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=oi(a,i):(i=io(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?Yg(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=Qg,r}return i=t.child,t=i.sibling,r=oi(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Ox(t,e){return e=Xf({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function vd(t,e,n,r){return r!==null&&Tx(r),Da(e,t.child,null,n),t=Ox(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Cj(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=Tm(Error(K(422))),vd(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=Xf({mode:"visible",children:r.children},s,0,null),i=io(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&Da(e,t.child,null,o),e.child.memoizedState=Yg(o),e.memoizedState=Qg,i);if(!(e.mode&1))return vd(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(K(419)),r=Tm(i,r,void 0),vd(t,e,o,r)}if(a=(o&t.childLanes)!==0,pn||a){if(r=Ot,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,is(t,s),hr(r,t,s,-1))}return Gx(),r=Tm(Error(K(421))),vd(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=Uj.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Dn=ni(s.nextSibling),$n=e,nt=!0,lr=null,t!==null&&(Bn[Gn++]=Hr,Bn[Gn++]=qr,Bn[Gn++]=ho,Hr=t.id,qr=t.overflow,ho=e),e=Ox(e,r.children),e.flags|=4096,e)}function Sw(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Bg(t.return,e,n)}function Sm(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function ZS(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(an(t,e,r.children,n),r=st.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Sw(t,n,e);else if(t.tag===19)Sw(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(qe(st,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&qh(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),Sm(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&qh(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}Sm(e,!0,n,null,i);break;case"together":Sm(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function ih(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function os(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),po|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(K(153));if(e.child!==null){for(t=e.child,n=oi(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=oi(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Rj(t,e,n){switch(e.tag){case 3:JS(e),ja();break;case 5:SS(e);break;case 1:_n(e.type)&&zh(e);break;case 4:Rx(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;qe(Gh,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(qe(st,st.current&1),e.flags|=128,null):n&e.child.childLanes?XS(t,e,n):(qe(st,st.current&1),t=os(t,e,n),t!==null?t.sibling:null);qe(st,st.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return ZS(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),qe(st,st.current),r)break;return null;case 22:case 23:return e.lanes=0,QS(t,e,n)}return os(t,e,n)}var eA,Jg,tA,nA;eA=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jg=function(){};tA=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,Zi(Nr.current);var i=null;switch(n){case"input":s=vg(t,s),r=vg(t,r),i=[];break;case"select":s=ct({},s,{value:void 0}),r=ct({},r,{value:void 0}),i=[];break;case"textarea":s=Ig(t,s),r=Ig(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Lh)}Tg(n,r);var o;n=null;for(d in s)if(!r.hasOwnProperty(d)&&s.hasOwnProperty(d)&&s[d]!=null)if(d==="style"){var a=s[d];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(Vc.hasOwnProperty(d)?i||(i=[]):(i=i||[]).push(d,null));for(d in r){var c=r[d];if(a=s!=null?s[d]:void 0,r.hasOwnProperty(d)&&c!==a&&(c!=null||a!=null))if(d==="style")if(a){for(o in a)!a.hasOwnProperty(o)||c&&c.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in c)c.hasOwnProperty(o)&&a[o]!==c[o]&&(n||(n={}),n[o]=c[o])}else n||(i||(i=[]),i.push(d,n)),n=c;else d==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,a=a?a.__html:void 0,c!=null&&a!==c&&(i=i||[]).push(d,c)):d==="children"?typeof c!="string"&&typeof c!="number"||(i=i||[]).push(d,""+c):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(Vc.hasOwnProperty(d)?(c!=null&&d==="onScroll"&&Je("scroll",t),i||a===c||(i=[])):(i=i||[]).push(d,c))}n&&(i=i||[]).push("style",n);var d=i;(e.updateQueue=d)&&(e.flags|=4)}};nA=function(t,e,n,r){n!==r&&(e.flags|=4)};function Kl(t,e){if(!nt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Qt(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function kj(t,e,n){var r=e.pendingProps;switch(Ex(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Qt(e),null;case 1:return _n(e.type)&&Fh(),Qt(e),null;case 3:return r=e.stateNode,Na(),Ze(vn),Ze(rn),jx(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(yd(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,lr!==null&&(iy(lr),lr=null))),Jg(t,e),Qt(e),null;case 5:kx(e);var s=Zi(Qc.current);if(n=e.type,t!==null&&e.stateNode!=null)tA(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(K(166));return Qt(e),null}if(t=Zi(Nr.current),yd(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[Pr]=e,r[qc]=i,t=(e.mode&1)!==0,n){case"dialog":Je("cancel",r),Je("close",r);break;case"iframe":case"object":case"embed":Je("load",r);break;case"video":case"audio":for(s=0;s<oc.length;s++)Je(oc[s],r);break;case"source":Je("error",r);break;case"img":case"image":case"link":Je("error",r),Je("load",r);break;case"details":Je("toggle",r);break;case"input":N_(r,i),Je("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Je("invalid",r);break;case"textarea":M_(r,i),Je("invalid",r)}Tg(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&gd(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&gd(r.textContent,a,t),s=["children",""+a]):Vc.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Je("scroll",r)}switch(n){case"input":ld(r),$_(r,i,!0);break;case"textarea":ld(r),V_(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=Lh)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=RT(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Pr]=e,t[qc]=r,eA(t,e,!1,!1),e.stateNode=t;e:{switch(o=Sg(n,r),n){case"dialog":Je("cancel",t),Je("close",t),s=r;break;case"iframe":case"object":case"embed":Je("load",t),s=r;break;case"video":case"audio":for(s=0;s<oc.length;s++)Je(oc[s],t);s=r;break;case"source":Je("error",t),s=r;break;case"img":case"image":case"link":Je("error",t),Je("load",t),s=r;break;case"details":Je("toggle",t),s=r;break;case"input":N_(t,r),s=vg(t,r),Je("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=ct({},r,{value:void 0}),Je("invalid",t);break;case"textarea":M_(t,r),s=Ig(t,r),Je("invalid",t);break;default:s=r}Tg(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var c=a[i];i==="style"?DT(t,c):i==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&kT(t,c)):i==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&Oc(t,c):typeof c=="number"&&Oc(t,""+c):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(Vc.hasOwnProperty(i)?c!=null&&i==="onScroll"&&Je("scroll",t):c!=null&&lx(t,i,c,o))}switch(n){case"input":ld(t),$_(t,r,!1);break;case"textarea":ld(t),V_(t);break;case"option":r.value!=null&&t.setAttribute("value",""+mi(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?xa(t,!!r.multiple,i,!1):r.defaultValue!=null&&xa(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Lh)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Qt(e),null;case 6:if(t&&e.stateNode!=null)nA(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(K(166));if(n=Zi(Qc.current),Zi(Nr.current),yd(e)){if(r=e.stateNode,n=e.memoizedProps,r[Pr]=e,(i=r.nodeValue!==n)&&(t=$n,t!==null))switch(t.tag){case 3:gd(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&gd(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Pr]=e,e.stateNode=r}return Qt(e),null;case 13:if(Ze(st),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(nt&&Dn!==null&&e.mode&1&&!(e.flags&128))_S(),ja(),e.flags|=98560,i=!1;else if(i=yd(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(K(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(K(317));i[Pr]=e}else ja(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Qt(e),i=!1}else lr!==null&&(iy(lr),lr=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||st.current&1?Ct===0&&(Ct=3):Gx())),e.updateQueue!==null&&(e.flags|=4),Qt(e),null);case 4:return Na(),Jg(t,e),t===null&&Wc(e.stateNode.containerInfo),Qt(e),null;case 10:return bx(e.type._context),Qt(e),null;case 17:return _n(e.type)&&Fh(),Qt(e),null;case 19:if(Ze(st),i=e.memoizedState,i===null)return Qt(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)Kl(i,!1);else{if(Ct!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=qh(t),o!==null){for(e.flags|=128,Kl(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return qe(st,st.current&1|2),e.child}t=t.sibling}i.tail!==null&&pt()>Ma&&(e.flags|=128,r=!0,Kl(i,!1),e.lanes=4194304)}else{if(!r)if(t=qh(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Kl(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!nt)return Qt(e),null}else 2*pt()-i.renderingStartTime>Ma&&n!==1073741824&&(e.flags|=128,r=!0,Kl(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=pt(),e.sibling=null,n=st.current,qe(st,r?n&1|2:n&1),e):(Qt(e),null);case 22:case 23:return Bx(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Cn&1073741824&&(Qt(e),e.subtreeFlags&6&&(e.flags|=8192)):Qt(e),null;case 24:return null;case 25:return null}throw Error(K(156,e.tag))}function jj(t,e){switch(Ex(e),e.tag){case 1:return _n(e.type)&&Fh(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Na(),Ze(vn),Ze(rn),jx(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return kx(e),null;case 13:if(Ze(st),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(K(340));ja()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ze(st),null;case 4:return Na(),null;case 10:return bx(e.type._context),null;case 22:case 23:return Bx(),null;case 24:return null;default:return null}}var _d=!1,Zt=!1,Dj=typeof WeakSet=="function"?WeakSet:Set,ne=null;function pa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){dt(t,e,r)}else n.current=null}function Xg(t,e,n){try{n()}catch(r){dt(t,e,r)}}var Aw=!1;function Nj(t,e){if($g=Mh,t=aS(),wx(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,c=-1,d=0,h=0,f=t,m=null;t:for(;;){for(var w;f!==n||s!==0&&f.nodeType!==3||(a=o+s),f!==i||r!==0&&f.nodeType!==3||(c=o+r),f.nodeType===3&&(o+=f.nodeValue.length),(w=f.firstChild)!==null;)m=f,f=w;for(;;){if(f===t)break t;if(m===n&&++d===s&&(a=o),m===i&&++h===r&&(c=o),(w=f.nextSibling)!==null)break;f=m,m=f.parentNode}f=w}n=a===-1||c===-1?null:{start:a,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(Mg={focusedElem:t,selectionRange:n},Mh=!1,ne=e;ne!==null;)if(e=ne,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ne=t;else for(;ne!==null;){e=ne;try{var y=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(y!==null){var A=y.memoizedProps,E=y.memoizedState,I=e.stateNode,v=I.getSnapshotBeforeUpdate(e.elementType===e.type?A:sr(e.type,A),E);I.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var _=e.stateNode.containerInfo;_.nodeType===1?_.textContent="":_.nodeType===9&&_.documentElement&&_.removeChild(_.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(K(163))}}catch(j){dt(e,e.return,j)}if(t=e.sibling,t!==null){t.return=e.return,ne=t;break}ne=e.return}return y=Aw,Aw=!1,y}function wc(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Xg(e,n,i)}s=s.next}while(s!==r)}}function Yf(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Zg(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function rA(t){var e=t.alternate;e!==null&&(t.alternate=null,rA(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Pr],delete e[qc],delete e[Lg],delete e[gj],delete e[yj])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function sA(t){return t.tag===5||t.tag===3||t.tag===4}function bw(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||sA(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function ey(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Lh));else if(r!==4&&(t=t.child,t!==null))for(ey(t,e,n),t=t.sibling;t!==null;)ey(t,e,n),t=t.sibling}function ty(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(ty(t,e,n),t=t.sibling;t!==null;)ty(t,e,n),t=t.sibling}var Ft=null,ir=!1;function ks(t,e,n){for(n=n.child;n!==null;)iA(t,e,n),n=n.sibling}function iA(t,e,n){if(Dr&&typeof Dr.onCommitFiberUnmount=="function")try{Dr.onCommitFiberUnmount(Uf,n)}catch{}switch(n.tag){case 5:Zt||pa(n,e);case 6:var r=Ft,s=ir;Ft=null,ks(t,e,n),Ft=r,ir=s,Ft!==null&&(ir?(t=Ft,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Ft.removeChild(n.stateNode));break;case 18:Ft!==null&&(ir?(t=Ft,n=n.stateNode,t.nodeType===8?xm(t.parentNode,n):t.nodeType===1&&xm(t,n),Uc(t)):xm(Ft,n.stateNode));break;case 4:r=Ft,s=ir,Ft=n.stateNode.containerInfo,ir=!0,ks(t,e,n),Ft=r,ir=s;break;case 0:case 11:case 14:case 15:if(!Zt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Xg(n,e,o),s=s.next}while(s!==r)}ks(t,e,n);break;case 1:if(!Zt&&(pa(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){dt(n,e,a)}ks(t,e,n);break;case 21:ks(t,e,n);break;case 22:n.mode&1?(Zt=(r=Zt)||n.memoizedState!==null,ks(t,e,n),Zt=r):ks(t,e,n);break;default:ks(t,e,n)}}function Pw(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new Dj),e.forEach(function(r){var s=Bj.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function er(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Ft=a.stateNode,ir=!1;break e;case 3:Ft=a.stateNode.containerInfo,ir=!0;break e;case 4:Ft=a.stateNode.containerInfo,ir=!0;break e}a=a.return}if(Ft===null)throw Error(K(160));iA(i,o,s),Ft=null,ir=!1;var c=s.alternate;c!==null&&(c.return=null),s.return=null}catch(d){dt(s,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)oA(e,t),e=e.sibling}function oA(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(er(e,t),Er(t),r&4){try{wc(3,t,t.return),Yf(3,t)}catch(A){dt(t,t.return,A)}try{wc(5,t,t.return)}catch(A){dt(t,t.return,A)}}break;case 1:er(e,t),Er(t),r&512&&n!==null&&pa(n,n.return);break;case 5:if(er(e,t),Er(t),r&512&&n!==null&&pa(n,n.return),t.flags&32){var s=t.stateNode;try{Oc(s,"")}catch(A){dt(t,t.return,A)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&PT(s,i),Sg(a,o);var d=Sg(a,i);for(o=0;o<c.length;o+=2){var h=c[o],f=c[o+1];h==="style"?DT(s,f):h==="dangerouslySetInnerHTML"?kT(s,f):h==="children"?Oc(s,f):lx(s,h,f,d)}switch(a){case"input":_g(s,i);break;case"textarea":CT(s,i);break;case"select":var m=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var w=i.value;w!=null?xa(s,!!i.multiple,w,!1):m!==!!i.multiple&&(i.defaultValue!=null?xa(s,!!i.multiple,i.defaultValue,!0):xa(s,!!i.multiple,i.multiple?[]:"",!1))}s[qc]=i}catch(A){dt(t,t.return,A)}}break;case 6:if(er(e,t),Er(t),r&4){if(t.stateNode===null)throw Error(K(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(A){dt(t,t.return,A)}}break;case 3:if(er(e,t),Er(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Uc(e.containerInfo)}catch(A){dt(t,t.return,A)}break;case 4:er(e,t),Er(t);break;case 13:er(e,t),Er(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(zx=pt())),r&4&&Pw(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Zt=(d=Zt)||h,er(e,t),Zt=d):er(e,t),Er(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!h&&t.mode&1)for(ne=t,h=t.child;h!==null;){for(f=ne=h;ne!==null;){switch(m=ne,w=m.child,m.tag){case 0:case 11:case 14:case 15:wc(4,m,m.return);break;case 1:pa(m,m.return);var y=m.stateNode;if(typeof y.componentWillUnmount=="function"){r=m,n=m.return;try{e=r,y.props=e.memoizedProps,y.state=e.memoizedState,y.componentWillUnmount()}catch(A){dt(r,n,A)}}break;case 5:pa(m,m.return);break;case 22:if(m.memoizedState!==null){Rw(f);continue}}w!==null?(w.return=m,ne=w):Rw(f)}h=h.sibling}e:for(h=null,f=t;;){if(f.tag===5){if(h===null){h=f;try{s=f.stateNode,d?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=f.stateNode,c=f.memoizedProps.style,o=c!=null&&c.hasOwnProperty("display")?c.display:null,a.style.display=jT("display",o))}catch(A){dt(t,t.return,A)}}}else if(f.tag===6){if(h===null)try{f.stateNode.nodeValue=d?"":f.memoizedProps}catch(A){dt(t,t.return,A)}}else if((f.tag!==22&&f.tag!==23||f.memoizedState===null||f===t)&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===t)break e;for(;f.sibling===null;){if(f.return===null||f.return===t)break e;h===f&&(h=null),f=f.return}h===f&&(h=null),f.sibling.return=f.return,f=f.sibling}}break;case 19:er(e,t),Er(t),r&4&&Pw(t);break;case 21:break;default:er(e,t),Er(t)}}function Er(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(sA(n)){var r=n;break e}n=n.return}throw Error(K(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(Oc(s,""),r.flags&=-33);var i=bw(t);ty(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=bw(t);ey(t,a,o);break;default:throw Error(K(161))}}catch(c){dt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function $j(t,e,n){ne=t,aA(t)}function aA(t,e,n){for(var r=(t.mode&1)!==0;ne!==null;){var s=ne,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||_d;if(!o){var a=s.alternate,c=a!==null&&a.memoizedState!==null||Zt;a=_d;var d=Zt;if(_d=o,(Zt=c)&&!d)for(ne=s;ne!==null;)o=ne,c=o.child,o.tag===22&&o.memoizedState!==null?kw(s):c!==null?(c.return=o,ne=c):kw(s);for(;i!==null;)ne=i,aA(i),i=i.sibling;ne=s,_d=a,Zt=d}Cw(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,ne=i):Cw(t)}}function Cw(t){for(;ne!==null;){var e=ne;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Zt||Yf(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Zt)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:sr(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&fw(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}fw(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var h=d.memoizedState;if(h!==null){var f=h.dehydrated;f!==null&&Uc(f)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(K(163))}Zt||e.flags&512&&Zg(e)}catch(m){dt(e,e.return,m)}}if(e===t){ne=null;break}if(n=e.sibling,n!==null){n.return=e.return,ne=n;break}ne=e.return}}function Rw(t){for(;ne!==null;){var e=ne;if(e===t){ne=null;break}var n=e.sibling;if(n!==null){n.return=e.return,ne=n;break}ne=e.return}}function kw(t){for(;ne!==null;){var e=ne;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Yf(4,e)}catch(c){dt(e,n,c)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(c){dt(e,s,c)}}var i=e.return;try{Zg(e)}catch(c){dt(e,i,c)}break;case 5:var o=e.return;try{Zg(e)}catch(c){dt(e,o,c)}}}catch(c){dt(e,e.return,c)}if(e===t){ne=null;break}var a=e.sibling;if(a!==null){a.return=e.return,ne=a;break}ne=e.return}}var Mj=Math.ceil,Yh=hs.ReactCurrentDispatcher,Lx=hs.ReactCurrentOwner,qn=hs.ReactCurrentBatchConfig,ke=0,Ot=null,Tt=null,Bt=0,Cn=0,ma=Ii(0),Ct=0,Zc=null,po=0,Jf=0,Fx=0,Ic=null,fn=null,zx=0,Ma=1/0,zr=null,Jh=!1,ny=null,si=null,wd=!1,qs=null,Xh=0,Ec=0,ry=null,oh=-1,ah=0;function un(){return ke&6?pt():oh!==-1?oh:oh=pt()}function ii(t){return t.mode&1?ke&2&&Bt!==0?Bt&-Bt:vj.transition!==null?(ah===0&&(ah=WT()),ah):(t=Le,t!==0||(t=window.event,t=t===void 0?16:XT(t.type)),t):1}function hr(t,e,n,r){if(50<Ec)throw Ec=0,ry=null,Error(K(185));wu(t,n,r),(!(ke&2)||t!==Ot)&&(t===Ot&&(!(ke&2)&&(Jf|=n),Ct===4&&zs(t,Bt)),wn(t,r),n===1&&ke===0&&!(e.mode&1)&&(Ma=pt()+500,qf&&Ei()))}function wn(t,e){var n=t.callbackNode;v2(t,e);var r=$h(t,t===Ot?Bt:0);if(r===0)n!==null&&F_(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&F_(n),e===1)t.tag===0?xj(jw.bind(null,t)):yS(jw.bind(null,t)),pj(function(){!(ke&6)&&Ei()}),n=null;else{switch(HT(r)){case 1:n=fx;break;case 4:n=BT;break;case 16:n=Nh;break;case 536870912:n=GT;break;default:n=Nh}n=mA(n,lA.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function lA(t,e){if(oh=-1,ah=0,ke&6)throw Error(K(327));var n=t.callbackNode;if(Ea()&&t.callbackNode!==n)return null;var r=$h(t,t===Ot?Bt:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Zh(t,r);else{e=r;var s=ke;ke|=2;var i=uA();(Ot!==t||Bt!==e)&&(zr=null,Ma=pt()+500,so(t,e));do try{Lj();break}catch(a){cA(t,a)}while(!0);Ax(),Yh.current=i,ke=s,Tt!==null?e=0:(Ot=null,Bt=0,e=Ct)}if(e!==0){if(e===2&&(s=Rg(t),s!==0&&(r=s,e=sy(t,s))),e===1)throw n=Zc,so(t,0),zs(t,r),wn(t,pt()),n;if(e===6)zs(t,r);else{if(s=t.current.alternate,!(r&30)&&!Vj(s)&&(e=Zh(t,r),e===2&&(i=Rg(t),i!==0&&(r=i,e=sy(t,i))),e===1))throw n=Zc,so(t,0),zs(t,r),wn(t,pt()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(K(345));case 2:Bi(t,fn,zr);break;case 3:if(zs(t,r),(r&130023424)===r&&(e=zx+500-pt(),10<e)){if($h(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){un(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Og(Bi.bind(null,t,fn,zr),e);break}Bi(t,fn,zr);break;case 4:if(zs(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-dr(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=pt()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*Mj(r/1960))-r,10<r){t.timeoutHandle=Og(Bi.bind(null,t,fn,zr),r);break}Bi(t,fn,zr);break;case 5:Bi(t,fn,zr);break;default:throw Error(K(329))}}}return wn(t,pt()),t.callbackNode===n?lA.bind(null,t):null}function sy(t,e){var n=Ic;return t.current.memoizedState.isDehydrated&&(so(t,e).flags|=256),t=Zh(t,e),t!==2&&(e=fn,fn=n,e!==null&&iy(e)),t}function iy(t){fn===null?fn=t:fn.push.apply(fn,t)}function Vj(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!mr(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function zs(t,e){for(e&=~Fx,e&=~Jf,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-dr(e),r=1<<n;t[n]=-1,e&=~r}}function jw(t){if(ke&6)throw Error(K(327));Ea();var e=$h(t,0);if(!(e&1))return wn(t,pt()),null;var n=Zh(t,e);if(t.tag!==0&&n===2){var r=Rg(t);r!==0&&(e=r,n=sy(t,r))}if(n===1)throw n=Zc,so(t,0),zs(t,e),wn(t,pt()),n;if(n===6)throw Error(K(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Bi(t,fn,zr),wn(t,pt()),null}function Ux(t,e){var n=ke;ke|=1;try{return t(e)}finally{ke=n,ke===0&&(Ma=pt()+500,qf&&Ei())}}function mo(t){qs!==null&&qs.tag===0&&!(ke&6)&&Ea();var e=ke;ke|=1;var n=qn.transition,r=Le;try{if(qn.transition=null,Le=1,t)return t()}finally{Le=r,qn.transition=n,ke=e,!(ke&6)&&Ei()}}function Bx(){Cn=ma.current,Ze(ma)}function so(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,fj(n)),Tt!==null)for(n=Tt.return;n!==null;){var r=n;switch(Ex(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Fh();break;case 3:Na(),Ze(vn),Ze(rn),jx();break;case 5:kx(r);break;case 4:Na();break;case 13:Ze(st);break;case 19:Ze(st);break;case 10:bx(r.type._context);break;case 22:case 23:Bx()}n=n.return}if(Ot=t,Tt=t=oi(t.current,null),Bt=Cn=e,Ct=0,Zc=null,Fx=Jf=po=0,fn=Ic=null,Xi!==null){for(e=0;e<Xi.length;e++)if(n=Xi[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}Xi=null}return t}function cA(t,e){do{var n=Tt;try{if(Ax(),rh.current=Qh,Kh){for(var r=lt.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}Kh=!1}if(fo=0,$t=bt=lt=null,_c=!1,Yc=0,Lx.current=null,n===null||n.return===null){Ct=1,Zc=e,Tt=null;break}e:{var i=t,o=n.return,a=n,c=e;if(e=Bt,a.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var d=c,h=a,f=h.tag;if(!(h.mode&1)&&(f===0||f===11||f===15)){var m=h.alternate;m?(h.updateQueue=m.updateQueue,h.memoizedState=m.memoizedState,h.lanes=m.lanes):(h.updateQueue=null,h.memoizedState=null)}var w=vw(o);if(w!==null){w.flags&=-257,_w(w,o,a,i,e),w.mode&1&&xw(i,d,e),e=w,c=d;var y=e.updateQueue;if(y===null){var A=new Set;A.add(c),e.updateQueue=A}else y.add(c);break e}else{if(!(e&1)){xw(i,d,e),Gx();break e}c=Error(K(426))}}else if(nt&&a.mode&1){var E=vw(o);if(E!==null){!(E.flags&65536)&&(E.flags|=256),_w(E,o,a,i,e),Tx($a(c,a));break e}}i=c=$a(c,a),Ct!==4&&(Ct=2),Ic===null?Ic=[i]:Ic.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var I=HS(i,c,e);hw(i,I);break e;case 1:a=c;var v=i.type,_=i.stateNode;if(!(i.flags&128)&&(typeof v.getDerivedStateFromError=="function"||_!==null&&typeof _.componentDidCatch=="function"&&(si===null||!si.has(_)))){i.flags|=65536,e&=-e,i.lanes|=e;var j=qS(i,a,e);hw(i,j);break e}}i=i.return}while(i!==null)}hA(n)}catch(N){e=N,Tt===n&&n!==null&&(Tt=n=n.return);continue}break}while(!0)}function uA(){var t=Yh.current;return Yh.current=Qh,t===null?Qh:t}function Gx(){(Ct===0||Ct===3||Ct===2)&&(Ct=4),Ot===null||!(po&268435455)&&!(Jf&268435455)||zs(Ot,Bt)}function Zh(t,e){var n=ke;ke|=2;var r=uA();(Ot!==t||Bt!==e)&&(zr=null,so(t,e));do try{Oj();break}catch(s){cA(t,s)}while(!0);if(Ax(),ke=n,Yh.current=r,Tt!==null)throw Error(K(261));return Ot=null,Bt=0,Ct}function Oj(){for(;Tt!==null;)dA(Tt)}function Lj(){for(;Tt!==null&&!u2();)dA(Tt)}function dA(t){var e=pA(t.alternate,t,Cn);t.memoizedProps=t.pendingProps,e===null?hA(t):Tt=e,Lx.current=null}function hA(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=jj(n,e),n!==null){n.flags&=32767,Tt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Ct=6,Tt=null;return}}else if(n=kj(n,e,Cn),n!==null){Tt=n;return}if(e=e.sibling,e!==null){Tt=e;return}Tt=e=t}while(e!==null);Ct===0&&(Ct=5)}function Bi(t,e,n){var r=Le,s=qn.transition;try{qn.transition=null,Le=1,Fj(t,e,n,r)}finally{qn.transition=s,Le=r}return null}function Fj(t,e,n,r){do Ea();while(qs!==null);if(ke&6)throw Error(K(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(K(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(_2(t,i),t===Ot&&(Tt=Ot=null,Bt=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||wd||(wd=!0,mA(Nh,function(){return Ea(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=qn.transition,qn.transition=null;var o=Le;Le=1;var a=ke;ke|=4,Lx.current=null,Nj(t,n),oA(n,t),oj(Mg),Mh=!!$g,Mg=$g=null,t.current=n,$j(n),d2(),ke=a,Le=o,qn.transition=i}else t.current=n;if(wd&&(wd=!1,qs=t,Xh=s),i=t.pendingLanes,i===0&&(si=null),p2(n.stateNode),wn(t,pt()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(Jh)throw Jh=!1,t=ny,ny=null,t;return Xh&1&&t.tag!==0&&Ea(),i=t.pendingLanes,i&1?t===ry?Ec++:(Ec=0,ry=t):Ec=0,Ei(),null}function Ea(){if(qs!==null){var t=HT(Xh),e=qn.transition,n=Le;try{if(qn.transition=null,Le=16>t?16:t,qs===null)var r=!1;else{if(t=qs,qs=null,Xh=0,ke&6)throw Error(K(331));var s=ke;for(ke|=4,ne=t.current;ne!==null;){var i=ne,o=i.child;if(ne.flags&16){var a=i.deletions;if(a!==null){for(var c=0;c<a.length;c++){var d=a[c];for(ne=d;ne!==null;){var h=ne;switch(h.tag){case 0:case 11:case 15:wc(8,h,i)}var f=h.child;if(f!==null)f.return=h,ne=f;else for(;ne!==null;){h=ne;var m=h.sibling,w=h.return;if(rA(h),h===d){ne=null;break}if(m!==null){m.return=w,ne=m;break}ne=w}}}var y=i.alternate;if(y!==null){var A=y.child;if(A!==null){y.child=null;do{var E=A.sibling;A.sibling=null,A=E}while(A!==null)}}ne=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,ne=o;else e:for(;ne!==null;){if(i=ne,i.flags&2048)switch(i.tag){case 0:case 11:case 15:wc(9,i,i.return)}var I=i.sibling;if(I!==null){I.return=i.return,ne=I;break e}ne=i.return}}var v=t.current;for(ne=v;ne!==null;){o=ne;var _=o.child;if(o.subtreeFlags&2064&&_!==null)_.return=o,ne=_;else e:for(o=v;ne!==null;){if(a=ne,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:Yf(9,a)}}catch(N){dt(a,a.return,N)}if(a===o){ne=null;break e}var j=a.sibling;if(j!==null){j.return=a.return,ne=j;break e}ne=a.return}}if(ke=s,Ei(),Dr&&typeof Dr.onPostCommitFiberRoot=="function")try{Dr.onPostCommitFiberRoot(Uf,t)}catch{}r=!0}return r}finally{Le=n,qn.transition=e}}return!1}function Dw(t,e,n){e=$a(n,e),e=HS(t,e,1),t=ri(t,e,1),e=un(),t!==null&&(wu(t,1,e),wn(t,e))}function dt(t,e,n){if(t.tag===3)Dw(t,t,n);else for(;e!==null;){if(e.tag===3){Dw(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(si===null||!si.has(r))){t=$a(n,t),t=qS(e,t,1),e=ri(e,t,1),t=un(),e!==null&&(wu(e,1,t),wn(e,t));break}}e=e.return}}function zj(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=un(),t.pingedLanes|=t.suspendedLanes&n,Ot===t&&(Bt&n)===n&&(Ct===4||Ct===3&&(Bt&130023424)===Bt&&500>pt()-zx?so(t,0):Fx|=n),wn(t,e)}function fA(t,e){e===0&&(t.mode&1?(e=dd,dd<<=1,!(dd&130023424)&&(dd=4194304)):e=1);var n=un();t=is(t,e),t!==null&&(wu(t,e,n),wn(t,n))}function Uj(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),fA(t,n)}function Bj(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(K(314))}r!==null&&r.delete(e),fA(t,n)}var pA;pA=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||vn.current)pn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return pn=!1,Rj(t,e,n);pn=!!(t.flags&131072)}else pn=!1,nt&&e.flags&1048576&&xS(e,Bh,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;ih(t,e),t=e.pendingProps;var s=ka(e,rn.current);Ia(e,n),s=Nx(null,e,r,t,s,n);var i=$x();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,_n(r)?(i=!0,zh(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Cx(e),s.updater=Qf,e.stateNode=s,s._reactInternals=e,Wg(e,r,t,n),e=Kg(null,e,r,!0,i,n)):(e.tag=0,nt&&i&&Ix(e),an(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(ih(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=Wj(r),t=sr(r,t),s){case 0:e=qg(null,e,r,t,n);break e;case 1:e=Ew(null,e,r,t,n);break e;case 11:e=ww(null,e,r,t,n);break e;case 14:e=Iw(null,e,r,sr(r.type,t),n);break e}throw Error(K(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),qg(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),Ew(t,e,r,s,n);case 3:e:{if(JS(e),t===null)throw Error(K(387));r=e.pendingProps,i=e.memoizedState,s=i.element,TS(t,e),Hh(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=$a(Error(K(423)),e),e=Tw(t,e,r,n,s);break e}else if(r!==s){s=$a(Error(K(424)),e),e=Tw(t,e,r,n,s);break e}else for(Dn=ni(e.stateNode.containerInfo.firstChild),$n=e,nt=!0,lr=null,n=IS(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ja(),r===s){e=os(t,e,n);break e}an(t,e,r,n)}e=e.child}return e;case 5:return SS(e),t===null&&Ug(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,Vg(r,s)?o=null:i!==null&&Vg(r,i)&&(e.flags|=32),YS(t,e),an(t,e,o,n),e.child;case 6:return t===null&&Ug(e),null;case 13:return XS(t,e,n);case 4:return Rx(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Da(e,null,r,n):an(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),ww(t,e,r,s,n);case 7:return an(t,e,e.pendingProps,n),e.child;case 8:return an(t,e,e.pendingProps.children,n),e.child;case 12:return an(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,qe(Gh,r._currentValue),r._currentValue=o,i!==null)if(mr(i.value,o)){if(i.children===s.children&&!vn.current){e=os(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var c=a.firstContext;c!==null;){if(c.context===r){if(i.tag===1){c=Jr(-1,n&-n),c.tag=2;var d=i.updateQueue;if(d!==null){d=d.shared;var h=d.pending;h===null?c.next=c:(c.next=h.next,h.next=c),d.pending=c}}i.lanes|=n,c=i.alternate,c!==null&&(c.lanes|=n),Bg(i.return,n,e),a.lanes|=n;break}c=c.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(K(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),Bg(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}an(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,Ia(e,n),s=Qn(s),r=r(s),e.flags|=1,an(t,e,r,n),e.child;case 14:return r=e.type,s=sr(r,e.pendingProps),s=sr(r.type,s),Iw(t,e,r,s,n);case 15:return KS(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:sr(r,s),ih(t,e),e.tag=1,_n(r)?(t=!0,zh(e)):t=!1,Ia(e,n),WS(e,r,s),Wg(e,r,s,n),Kg(null,e,r,!0,t,n);case 19:return ZS(t,e,n);case 22:return QS(t,e,n)}throw Error(K(156,e.tag))};function mA(t,e){return UT(t,e)}function Gj(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Hn(t,e,n,r){return new Gj(t,e,n,r)}function Wx(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Wj(t){if(typeof t=="function")return Wx(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ux)return 11;if(t===dx)return 14}return 2}function oi(t,e){var n=t.alternate;return n===null?(n=Hn(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function lh(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Wx(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case ia:return io(n.children,s,i,e);case cx:o=8,s|=8;break;case mg:return t=Hn(12,n,e,s|2),t.elementType=mg,t.lanes=i,t;case gg:return t=Hn(13,n,e,s),t.elementType=gg,t.lanes=i,t;case yg:return t=Hn(19,n,e,s),t.elementType=yg,t.lanes=i,t;case ST:return Xf(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ET:o=10;break e;case TT:o=9;break e;case ux:o=11;break e;case dx:o=14;break e;case Vs:o=16,r=null;break e}throw Error(K(130,t==null?t:typeof t,""))}return e=Hn(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function io(t,e,n,r){return t=Hn(7,t,r,e),t.lanes=n,t}function Xf(t,e,n,r){return t=Hn(22,t,r,e),t.elementType=ST,t.lanes=n,t.stateNode={isHidden:!1},t}function Am(t,e,n){return t=Hn(6,t,null,e),t.lanes=n,t}function bm(t,e,n){return e=Hn(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function Hj(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=am(0),this.expirationTimes=am(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=am(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Hx(t,e,n,r,s,i,o,a,c){return t=new Hj(t,e,n,a,c),e===1?(e=1,i===!0&&(e|=8)):e=0,i=Hn(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cx(i),t}function qj(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:sa,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function gA(t){if(!t)return gi;t=t._reactInternals;e:{if(jo(t)!==t||t.tag!==1)throw Error(K(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(_n(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(K(171))}if(t.tag===1){var n=t.type;if(_n(n))return gS(t,n,e)}return e}function yA(t,e,n,r,s,i,o,a,c){return t=Hx(n,r,!0,t,s,i,o,a,c),t.context=gA(null),n=t.current,r=un(),s=ii(n),i=Jr(r,s),i.callback=e??null,ri(n,i,s),t.current.lanes=s,wu(t,s,r),wn(t,r),t}function Zf(t,e,n,r){var s=e.current,i=un(),o=ii(s);return n=gA(n),e.context===null?e.context=n:e.pendingContext=n,e=Jr(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=ri(s,e,o),t!==null&&(hr(t,s,o,i),nh(t,s,o)),o}function ef(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Nw(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function qx(t,e){Nw(t,e),(t=t.alternate)&&Nw(t,e)}function Kj(){return null}var xA=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kx(t){this._internalRoot=t}ep.prototype.render=Kx.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(K(409));Zf(t,e,null,null)};ep.prototype.unmount=Kx.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;mo(function(){Zf(null,t,null,null)}),e[ss]=null}};function ep(t){this._internalRoot=t}ep.prototype.unstable_scheduleHydration=function(t){if(t){var e=QT();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Fs.length&&e!==0&&e<Fs[n].priority;n++);Fs.splice(n,0,t),n===0&&JT(t)}};function Qx(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function tp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function $w(){}function Qj(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var d=ef(o);i.call(d)}}var o=yA(e,r,t,0,null,!1,!1,"",$w);return t._reactRootContainer=o,t[ss]=o.current,Wc(t.nodeType===8?t.parentNode:t),mo(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var d=ef(c);a.call(d)}}var c=Hx(t,0,!1,null,null,!1,!1,"",$w);return t._reactRootContainer=c,t[ss]=c.current,Wc(t.nodeType===8?t.parentNode:t),mo(function(){Zf(e,c,n,r)}),c}function np(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var c=ef(o);a.call(c)}}Zf(e,o,t,s)}else o=Qj(n,e,t,s,r);return ef(o)}qT=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ic(e.pendingLanes);n!==0&&(px(e,n|1),wn(e,pt()),!(ke&6)&&(Ma=pt()+500,Ei()))}break;case 13:mo(function(){var r=is(t,1);if(r!==null){var s=un();hr(r,t,1,s)}}),qx(t,1)}};mx=function(t){if(t.tag===13){var e=is(t,134217728);if(e!==null){var n=un();hr(e,t,134217728,n)}qx(t,134217728)}};KT=function(t){if(t.tag===13){var e=ii(t),n=is(t,e);if(n!==null){var r=un();hr(n,t,e,r)}qx(t,e)}};QT=function(){return Le};YT=function(t,e){var n=Le;try{return Le=t,e()}finally{Le=n}};bg=function(t,e,n){switch(e){case"input":if(_g(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=Hf(r);if(!s)throw Error(K(90));bT(r),_g(r,s)}}}break;case"textarea":CT(t,n);break;case"select":e=n.value,e!=null&&xa(t,!!n.multiple,e,!1)}};MT=Ux;VT=mo;var Yj={usingClientEntryPoint:!1,Events:[Eu,ca,Hf,NT,$T,Ux]},Ql={findFiberByHostInstance:Ji,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Jj={bundleType:Ql.bundleType,version:Ql.version,rendererPackageName:Ql.rendererPackageName,rendererConfig:Ql.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:hs.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=FT(t),t===null?null:t.stateNode},findFiberByHostInstance:Ql.findFiberByHostInstance||Kj,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Id=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Id.isDisabled&&Id.supportsFiber)try{Uf=Id.inject(Jj),Dr=Id}catch{}}Ln.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Yj;Ln.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Qx(e))throw Error(K(200));return qj(t,e,null,n)};Ln.createRoot=function(t,e){if(!Qx(t))throw Error(K(299));var n=!1,r="",s=xA;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Hx(t,1,!1,null,null,n,!1,r,s),t[ss]=e.current,Wc(t.nodeType===8?t.parentNode:t),new Kx(e)};Ln.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(K(188)):(t=Object.keys(t).join(","),Error(K(268,t)));return t=FT(e),t=t===null?null:t.stateNode,t};Ln.flushSync=function(t){return mo(t)};Ln.hydrate=function(t,e,n){if(!tp(e))throw Error(K(200));return np(null,t,e,!0,n)};Ln.hydrateRoot=function(t,e,n){if(!Qx(t))throw Error(K(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=xA;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=yA(e,null,t,1,n??null,s,!1,i,o),t[ss]=e.current,Wc(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new ep(e)};Ln.render=function(t,e,n){if(!tp(e))throw Error(K(200));return np(null,t,e,!1,n)};Ln.unmountComponentAtNode=function(t){if(!tp(t))throw Error(K(40));return t._reactRootContainer?(mo(function(){np(null,null,t,!1,function(){t._reactRootContainer=null,t[ss]=null})}),!0):!1};Ln.unstable_batchedUpdates=Ux;Ln.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!tp(n))throw Error(K(200));if(t==null||t._reactInternals===void 0)throw Error(K(38));return np(t,e,n,!1,r)};Ln.version="18.3.1-next-f1338f8080-20240426";function vA(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(vA)}catch(t){console.error(t)}}vA(),vT.exports=Ln;var Xj=vT.exports,Mw=Xj;fg.createRoot=Mw.createRoot,fg.hydrateRoot=Mw.hydrateRoot;/**
 * @remix-run/router v1.23.1
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function eu(){return eu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},eu.apply(this,arguments)}var Ks;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(Ks||(Ks={}));const Vw="popstate";function Zj(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return oy("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:tf(s)}return tD(e,n,null,t)}function gt(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function Yx(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function eD(){return Math.random().toString(36).substr(2,8)}function Ow(t,e){return{usr:t.state,key:t.key,idx:e}}function oy(t,e,n,r){return n===void 0&&(n=null),eu({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?dl(e):e,{state:n,key:e&&e.key||r||eD()})}function tf(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function dl(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function tD(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=Ks.Pop,c=null,d=h();d==null&&(d=0,o.replaceState(eu({},o.state,{idx:d}),""));function h(){return(o.state||{idx:null}).idx}function f(){a=Ks.Pop;let E=h(),I=E==null?null:E-d;d=E,c&&c({action:a,location:A.location,delta:I})}function m(E,I){a=Ks.Push;let v=oy(A.location,E,I);d=h()+1;let _=Ow(v,d),j=A.createHref(v);try{o.pushState(_,"",j)}catch(N){if(N instanceof DOMException&&N.name==="DataCloneError")throw N;s.location.assign(j)}i&&c&&c({action:a,location:A.location,delta:1})}function w(E,I){a=Ks.Replace;let v=oy(A.location,E,I);d=h();let _=Ow(v,d),j=A.createHref(v);o.replaceState(_,"",j),i&&c&&c({action:a,location:A.location,delta:0})}function y(E){let I=s.location.origin!=="null"?s.location.origin:s.location.href,v=typeof E=="string"?E:tf(E);return v=v.replace(/ $/,"%20"),gt(I,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,I)}let A={get action(){return a},get location(){return t(s,o)},listen(E){if(c)throw new Error("A history only accepts one active listener");return s.addEventListener(Vw,f),c=E,()=>{s.removeEventListener(Vw,f),c=null}},createHref(E){return e(s,E)},createURL:y,encodeLocation(E){let I=y(E);return{pathname:I.pathname,search:I.search,hash:I.hash}},push:m,replace:w,go(E){return o.go(E)}};return A}var Lw;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(Lw||(Lw={}));function nD(t,e,n){return n===void 0&&(n="/"),rD(t,e,n)}function rD(t,e,n,r){let s=typeof e=="string"?dl(e):e,i=Jx(s.pathname||"/",n);if(i==null)return null;let o=_A(t);sD(o);let a=null;for(let c=0;a==null&&c<o.length;++c){let d=gD(i);a=fD(o[c],d)}return a}function _A(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let c={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};c.relativePath.startsWith("/")&&(gt(c.relativePath.startsWith(r),'Absolute route path "'+c.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),c.relativePath=c.relativePath.slice(r.length));let d=ai([r,c.relativePath]),h=n.concat(c);i.children&&i.children.length>0&&(gt(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+d+'".')),_A(i.children,e,h,d)),!(i.path==null&&!i.index)&&e.push({path:d,score:dD(d,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let c of wA(i.path))s(i,o,c)}),e}function wA(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=wA(r.join("/")),a=[];return a.push(...o.map(c=>c===""?i:[i,c].join("/"))),s&&a.push(...o),a.map(c=>t.startsWith("/")&&c===""?"/":c)}function sD(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:hD(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const iD=/^:[\w-]+$/,oD=3,aD=2,lD=1,cD=10,uD=-2,Fw=t=>t==="*";function dD(t,e){let n=t.split("/"),r=n.length;return n.some(Fw)&&(r+=uD),e&&(r+=aD),n.filter(s=>!Fw(s)).reduce((s,i)=>s+(iD.test(i)?oD:i===""?lD:cD),r)}function hD(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function fD(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let c=r[a],d=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",f=pD({path:c.relativePath,caseSensitive:c.caseSensitive,end:d},h),m=c.route;if(!f)return null;Object.assign(s,f.params),o.push({params:s,pathname:ai([i,f.pathname]),pathnameBase:wD(ai([i,f.pathnameBase])),route:m}),f.pathnameBase!=="/"&&(i=ai([i,f.pathnameBase]))}return o}function pD(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=mD(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((d,h,f)=>{let{paramName:m,isOptional:w}=h;if(m==="*"){let A=a[f]||"";o=i.slice(0,i.length-A.length).replace(/(.)\/+$/,"$1")}const y=a[f];return w&&!y?d[m]=void 0:d[m]=(y||"").replace(/%2F/g,"/"),d},{}),pathname:i,pathnameBase:o,pattern:t}}function mD(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),Yx(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,c)=>(r.push({paramName:a,isOptional:c!=null}),c?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function gD(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return Yx(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function Jx(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const yD=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,xD=t=>yD.test(t);function vD(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?dl(t):t,i;if(n)if(xD(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),Yx(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=zw(n.substring(1),"/"):i=zw(n,e)}else i=e;return{pathname:i,search:ID(r),hash:ED(s)}}function zw(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function Pm(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function _D(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function Xx(t,e){let n=_D(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function Zx(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=dl(t):(s=eu({},t),gt(!s.pathname||!s.pathname.includes("?"),Pm("?","pathname","search",s)),gt(!s.pathname||!s.pathname.includes("#"),Pm("#","pathname","hash",s)),gt(!s.search||!s.search.includes("#"),Pm("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let f=e.length-1;if(!r&&o.startsWith("..")){let m=o.split("/");for(;m[0]==="..";)m.shift(),f-=1;s.pathname=m.join("/")}a=f>=0?e[f]:"/"}let c=vD(s,a),d=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!c.pathname.endsWith("/")&&(d||h)&&(c.pathname+="/"),c}const ai=t=>t.join("/").replace(/\/\/+/g,"/"),wD=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),ID=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,ED=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function TD(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const IA=["post","put","patch","delete"];new Set(IA);const SD=["get",...IA];new Set(SD);/**
 * React Router v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function tu(){return tu=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},tu.apply(this,arguments)}const ev=M.createContext(null),AD=M.createContext(null),Ti=M.createContext(null),Su=M.createContext(null),fs=M.createContext({outlet:null,matches:[],isDataRoute:!1}),EA=M.createContext(null);function bD(t,e){let{relative:n}=e===void 0?{}:e;hl()||gt(!1);let{basename:r,navigator:s}=M.useContext(Ti),{hash:i,pathname:o,search:a}=SA(t,{relative:n}),c=o;return r!=="/"&&(c=o==="/"?r:ai([r,o])),s.createHref({pathname:c,search:a,hash:i})}function hl(){return M.useContext(Su)!=null}function Do(){return hl()||gt(!1),M.useContext(Su).location}function PD(){return M.useContext(Su).navigationType}function TA(t){M.useContext(Ti).static||M.useLayoutEffect(t)}function Si(){let{isDataRoute:t}=M.useContext(fs);return t?zD():CD()}function CD(){hl()||gt(!1);let t=M.useContext(ev),{basename:e,future:n,navigator:r}=M.useContext(Ti),{matches:s}=M.useContext(fs),{pathname:i}=Do(),o=JSON.stringify(Xx(s,n.v7_relativeSplatPath)),a=M.useRef(!1);return TA(()=>{a.current=!0}),M.useCallback(function(d,h){if(h===void 0&&(h={}),!a.current)return;if(typeof d=="number"){r.go(d);return}let f=Zx(d,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(f.pathname=f.pathname==="/"?e:ai([e,f.pathname])),(h.replace?r.replace:r.push)(f,h.state,h)},[e,r,o,i,t])}function rp(){let{matches:t}=M.useContext(fs),e=t[t.length-1];return e?e.params:{}}function SA(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=M.useContext(Ti),{matches:s}=M.useContext(fs),{pathname:i}=Do(),o=JSON.stringify(Xx(s,r.v7_relativeSplatPath));return M.useMemo(()=>Zx(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function RD(t,e){return kD(t,e)}function kD(t,e,n,r){hl()||gt(!1);let{navigator:s}=M.useContext(Ti),{matches:i}=M.useContext(fs),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let c=o?o.pathnameBase:"/";o&&o.route;let d=Do(),h;if(e){var f;let E=typeof e=="string"?dl(e):e;c==="/"||(f=E.pathname)!=null&&f.startsWith(c)||gt(!1),h=E}else h=d;let m=h.pathname||"/",w=m;if(c!=="/"){let E=c.replace(/^\//,"").split("/");w="/"+m.replace(/^\//,"").split("/").slice(E.length).join("/")}let y=nD(t,{pathname:w}),A=MD(y&&y.map(E=>Object.assign({},E,{params:Object.assign({},a,E.params),pathname:ai([c,s.encodeLocation?s.encodeLocation(E.pathname).pathname:E.pathname]),pathnameBase:E.pathnameBase==="/"?c:ai([c,s.encodeLocation?s.encodeLocation(E.pathnameBase).pathname:E.pathnameBase])})),i,n,r);return e&&A?M.createElement(Su.Provider,{value:{location:tu({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:Ks.Pop}},A):A}function jD(){let t=FD(),e=TD(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return M.createElement(M.Fragment,null,M.createElement("h2",null,"Unexpected Application Error!"),M.createElement("h3",{style:{fontStyle:"italic"}},e),n?M.createElement("pre",{style:s},n):null,null)}const DD=M.createElement(jD,null);class ND extends M.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?M.createElement(fs.Provider,{value:this.props.routeContext},M.createElement(EA.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function $D(t){let{routeContext:e,match:n,children:r}=t,s=M.useContext(ev);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),M.createElement(fs.Provider,{value:e},r)}function MD(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(f=>f.route.id&&(a==null?void 0:a[f.route.id])!==void 0);h>=0||gt(!1),o=o.slice(0,Math.min(o.length,h+1))}let c=!1,d=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let f=o[h];if((f.route.HydrateFallback||f.route.hydrateFallbackElement)&&(d=h),f.route.id){let{loaderData:m,errors:w}=n,y=f.route.loader&&m[f.route.id]===void 0&&(!w||w[f.route.id]===void 0);if(f.route.lazy||y){c=!0,d>=0?o=o.slice(0,d+1):o=[o[0]];break}}}return o.reduceRight((h,f,m)=>{let w,y=!1,A=null,E=null;n&&(w=a&&f.route.id?a[f.route.id]:void 0,A=f.route.errorElement||DD,c&&(d<0&&m===0?(UD("route-fallback"),y=!0,E=null):d===m&&(y=!0,E=f.route.hydrateFallbackElement||null)));let I=e.concat(o.slice(0,m+1)),v=()=>{let _;return w?_=A:y?_=E:f.route.Component?_=M.createElement(f.route.Component,null):f.route.element?_=f.route.element:_=h,M.createElement($D,{match:f,routeContext:{outlet:h,matches:I,isDataRoute:n!=null},children:_})};return n&&(f.route.ErrorBoundary||f.route.errorElement||m===0)?M.createElement(ND,{location:n.location,revalidation:n.revalidation,component:A,error:w,children:v(),routeContext:{outlet:null,matches:I,isDataRoute:!0}}):v()},null)}var AA=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(AA||{}),bA=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(bA||{});function VD(t){let e=M.useContext(ev);return e||gt(!1),e}function OD(t){let e=M.useContext(AD);return e||gt(!1),e}function LD(t){let e=M.useContext(fs);return e||gt(!1),e}function PA(t){let e=LD(),n=e.matches[e.matches.length-1];return n.route.id||gt(!1),n.route.id}function FD(){var t;let e=M.useContext(EA),n=OD(),r=PA();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function zD(){let{router:t}=VD(AA.UseNavigateStable),e=PA(bA.UseNavigateStable),n=M.useRef(!1);return TA(()=>{n.current=!0}),M.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,tu({fromRouteId:e},i)))},[t,e])}const Uw={};function UD(t,e,n){Uw[t]||(Uw[t]=!0)}function BD(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function GD(t){let{to:e,replace:n,state:r,relative:s}=t;hl()||gt(!1);let{future:i,static:o}=M.useContext(Ti),{matches:a}=M.useContext(fs),{pathname:c}=Do(),d=Si(),h=Zx(e,Xx(a,i.v7_relativeSplatPath),c,s==="path"),f=JSON.stringify(h);return M.useEffect(()=>d(JSON.parse(f),{replace:n,state:r,relative:s}),[d,f,s,n,r]),null}function on(t){gt(!1)}function WD(t){let{basename:e="/",children:n=null,location:r,navigationType:s=Ks.Pop,navigator:i,static:o=!1,future:a}=t;hl()&&gt(!1);let c=e.replace(/^\/*/,"/"),d=M.useMemo(()=>({basename:c,navigator:i,static:o,future:tu({v7_relativeSplatPath:!1},a)}),[c,a,i,o]);typeof r=="string"&&(r=dl(r));let{pathname:h="/",search:f="",hash:m="",state:w=null,key:y="default"}=r,A=M.useMemo(()=>{let E=Jx(h,c);return E==null?null:{location:{pathname:E,search:f,hash:m,state:w,key:y},navigationType:s}},[c,h,f,m,w,y,s]);return A==null?null:M.createElement(Ti.Provider,{value:d},M.createElement(Su.Provider,{children:n,value:A}))}function HD(t){let{children:e,location:n}=t;return RD(ay(e),n)}new Promise(()=>{});function ay(t,e){e===void 0&&(e=[]);let n=[];return M.Children.forEach(t,(r,s)=>{if(!M.isValidElement(r))return;let i=[...e,s];if(r.type===M.Fragment){n.push.apply(n,ay(r.props.children,i));return}r.type!==on&&gt(!1),!r.props.index||!r.props.children||gt(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=ay(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function ly(){return ly=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},ly.apply(this,arguments)}function qD(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function KD(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function QD(t,e){return t.button===0&&(!e||e==="_self")&&!KD(t)}const YD=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],JD="6";try{window.__reactRouterVersion=JD}catch{}const XD="startTransition",Bw=zk[XD];function ZD(t){let{basename:e,children:n,future:r,window:s}=t,i=M.useRef();i.current==null&&(i.current=Zj({window:s,v5Compat:!0}));let o=i.current,[a,c]=M.useState({action:o.action,location:o.location}),{v7_startTransition:d}=r||{},h=M.useCallback(f=>{d&&Bw?Bw(()=>c(f)):c(f)},[c,d]);return M.useLayoutEffect(()=>o.listen(h),[o,h]),M.useEffect(()=>BD(r),[r]),M.createElement(WD,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const eN=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",tN=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,sn=M.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:c,to:d,preventScrollReset:h,viewTransition:f}=e,m=qD(e,YD),{basename:w}=M.useContext(Ti),y,A=!1;if(typeof d=="string"&&tN.test(d)&&(y=d,eN))try{let _=new URL(window.location.href),j=d.startsWith("//")?new URL(_.protocol+d):new URL(d),N=Jx(j.pathname,w);j.origin===_.origin&&N!=null?d=N+j.search+j.hash:A=!0}catch{}let E=bD(d,{relative:s}),I=nN(d,{replace:o,state:a,target:c,preventScrollReset:h,relative:s,viewTransition:f});function v(_){r&&r(_),_.defaultPrevented||I(_)}return M.createElement("a",ly({},m,{href:y||E,onClick:A||i?r:v,ref:n,target:c}))});var Gw;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(Gw||(Gw={}));var Ww;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Ww||(Ww={}));function nN(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,c=Si(),d=Do(),h=SA(t,{relative:o});return M.useCallback(f=>{if(QD(f,n)){f.preventDefault();let m=r!==void 0?r:tf(d)===tf(h);c(t,{replace:m,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[d,c,h,r,s,n,t,i,o,a])}var Vt=function(){return Vt=Object.assign||function(e){for(var n,r=1,s=arguments.length;r<s;r++){n=arguments[r];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(e[i]=n[i])}return e},Vt.apply(this,arguments)};function Va(t,e,n){if(n||arguments.length===2)for(var r=0,s=e.length,i;r<s;r++)(i||!(r in e))&&(i||(i=Array.prototype.slice.call(e,0,r)),i[r]=e[r]);return t.concat(i||Array.prototype.slice.call(e))}var Xe="-ms-",Tc="-moz-",Ve="-webkit-",CA="comm",sp="rule",tv="decl",rN="@import",RA="@keyframes",sN="@layer",kA=Math.abs,nv=String.fromCharCode,cy=Object.assign;function iN(t,e){return Mt(t,0)^45?(((e<<2^Mt(t,0))<<2^Mt(t,1))<<2^Mt(t,2))<<2^Mt(t,3):0}function jA(t){return t.trim()}function Ur(t,e){return(t=e.exec(t))?t[0]:t}function Ie(t,e,n){return t.replace(e,n)}function ch(t,e,n){return t.indexOf(e,n)}function Mt(t,e){return t.charCodeAt(e)|0}function Oa(t,e,n){return t.slice(e,n)}function Ar(t){return t.length}function DA(t){return t.length}function ac(t,e){return e.push(t),t}function oN(t,e){return t.map(e).join("")}function Hw(t,e){return t.filter(function(n){return!Ur(n,e)})}var ip=1,La=1,NA=0,Jn=0,Et=0,fl="";function op(t,e,n,r,s,i,o,a){return{value:t,root:e,parent:n,type:r,props:s,children:i,line:ip,column:La,length:o,return:"",siblings:a}}function Ms(t,e){return cy(op("",null,null,"",null,null,0,t.siblings),t,{length:-t.length},e)}function Uo(t){for(;t.root;)t=Ms(t.root,{children:[t]});ac(t,t.siblings)}function aN(){return Et}function lN(){return Et=Jn>0?Mt(fl,--Jn):0,La--,Et===10&&(La=1,ip--),Et}function fr(){return Et=Jn<NA?Mt(fl,Jn++):0,La++,Et===10&&(La=1,ip++),Et}function oo(){return Mt(fl,Jn)}function uh(){return Jn}function ap(t,e){return Oa(fl,t,e)}function uy(t){switch(t){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function cN(t){return ip=La=1,NA=Ar(fl=t),Jn=0,[]}function uN(t){return fl="",t}function Cm(t){return jA(ap(Jn-1,dy(t===91?t+2:t===40?t+1:t)))}function dN(t){for(;(Et=oo())&&Et<33;)fr();return uy(t)>2||uy(Et)>3?"":" "}function hN(t,e){for(;--e&&fr()&&!(Et<48||Et>102||Et>57&&Et<65||Et>70&&Et<97););return ap(t,uh()+(e<6&&oo()==32&&fr()==32))}function dy(t){for(;fr();)switch(Et){case t:return Jn;case 34:case 39:t!==34&&t!==39&&dy(Et);break;case 40:t===41&&dy(t);break;case 92:fr();break}return Jn}function fN(t,e){for(;fr()&&t+Et!==57;)if(t+Et===84&&oo()===47)break;return"/*"+ap(e,Jn-1)+"*"+nv(t===47?t:fr())}function pN(t){for(;!uy(oo());)fr();return ap(t,Jn)}function mN(t){return uN(dh("",null,null,null,[""],t=cN(t),0,[0],t))}function dh(t,e,n,r,s,i,o,a,c){for(var d=0,h=0,f=o,m=0,w=0,y=0,A=1,E=1,I=1,v=0,_="",j=s,N=i,D=r,T=_;E;)switch(y=v,v=fr()){case 40:if(y!=108&&Mt(T,f-1)==58){ch(T+=Ie(Cm(v),"&","&\f"),"&\f",kA(d?a[d-1]:0))!=-1&&(I=-1);break}case 34:case 39:case 91:T+=Cm(v);break;case 9:case 10:case 13:case 32:T+=dN(y);break;case 92:T+=hN(uh()-1,7);continue;case 47:switch(oo()){case 42:case 47:ac(gN(fN(fr(),uh()),e,n,c),c);break;default:T+="/"}break;case 123*A:a[d++]=Ar(T)*I;case 125*A:case 59:case 0:switch(v){case 0:case 125:E=0;case 59+h:I==-1&&(T=Ie(T,/\f/g,"")),w>0&&Ar(T)-f&&ac(w>32?Kw(T+";",r,n,f-1,c):Kw(Ie(T," ","")+";",r,n,f-2,c),c);break;case 59:T+=";";default:if(ac(D=qw(T,e,n,d,h,s,a,_,j=[],N=[],f,i),i),v===123)if(h===0)dh(T,e,D,D,j,i,f,a,N);else switch(m===99&&Mt(T,3)===110?100:m){case 100:case 108:case 109:case 115:dh(t,D,D,r&&ac(qw(t,D,D,0,0,s,a,_,s,j=[],f,N),N),s,N,f,a,r?j:N);break;default:dh(T,D,D,D,[""],N,0,a,N)}}d=h=w=0,A=I=1,_=T="",f=o;break;case 58:f=1+Ar(T),w=y;default:if(A<1){if(v==123)--A;else if(v==125&&A++==0&&lN()==125)continue}switch(T+=nv(v),v*A){case 38:I=h>0?1:(T+="\f",-1);break;case 44:a[d++]=(Ar(T)-1)*I,I=1;break;case 64:oo()===45&&(T+=Cm(fr())),m=oo(),h=f=Ar(_=T+=pN(uh())),v++;break;case 45:y===45&&Ar(T)==2&&(A=0)}}return i}function qw(t,e,n,r,s,i,o,a,c,d,h,f){for(var m=s-1,w=s===0?i:[""],y=DA(w),A=0,E=0,I=0;A<r;++A)for(var v=0,_=Oa(t,m+1,m=kA(E=o[A])),j=t;v<y;++v)(j=jA(E>0?w[v]+" "+_:Ie(_,/&\f/g,w[v])))&&(c[I++]=j);return op(t,e,n,s===0?sp:a,c,d,h,f)}function gN(t,e,n,r){return op(t,e,n,CA,nv(aN()),Oa(t,2,-2),0,r)}function Kw(t,e,n,r,s){return op(t,e,n,tv,Oa(t,0,r),Oa(t,r+1,-1),r,s)}function $A(t,e,n){switch(iN(t,e)){case 5103:return Ve+"print-"+t+t;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 6391:case 5879:case 5623:case 6135:case 4599:case 4855:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:return Ve+t+t;case 4789:return Tc+t+t;case 5349:case 4246:case 4810:case 6968:case 2756:return Ve+t+Tc+t+Xe+t+t;case 5936:switch(Mt(t,e+11)){case 114:return Ve+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"tb")+t;case 108:return Ve+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"tb-rl")+t;case 45:return Ve+t+Xe+Ie(t,/[svh]\w+-[tblr]{2}/,"lr")+t}case 6828:case 4268:case 2903:return Ve+t+Xe+t+t;case 6165:return Ve+t+Xe+"flex-"+t+t;case 5187:return Ve+t+Ie(t,/(\w+).+(:[^]+)/,Ve+"box-$1$2"+Xe+"flex-$1$2")+t;case 5443:return Ve+t+Xe+"flex-item-"+Ie(t,/flex-|-self/g,"")+(Ur(t,/flex-|baseline/)?"":Xe+"grid-row-"+Ie(t,/flex-|-self/g,""))+t;case 4675:return Ve+t+Xe+"flex-line-pack"+Ie(t,/align-content|flex-|-self/g,"")+t;case 5548:return Ve+t+Xe+Ie(t,"shrink","negative")+t;case 5292:return Ve+t+Xe+Ie(t,"basis","preferred-size")+t;case 6060:return Ve+"box-"+Ie(t,"-grow","")+Ve+t+Xe+Ie(t,"grow","positive")+t;case 4554:return Ve+Ie(t,/([^-])(transform)/g,"$1"+Ve+"$2")+t;case 6187:return Ie(Ie(Ie(t,/(zoom-|grab)/,Ve+"$1"),/(image-set)/,Ve+"$1"),t,"")+t;case 5495:case 3959:return Ie(t,/(image-set\([^]*)/,Ve+"$1$`$1");case 4968:return Ie(Ie(t,/(.+:)(flex-)?(.*)/,Ve+"box-pack:$3"+Xe+"flex-pack:$3"),/s.+-b[^;]+/,"justify")+Ve+t+t;case 4200:if(!Ur(t,/flex-|baseline/))return Xe+"grid-column-align"+Oa(t,e)+t;break;case 2592:case 3360:return Xe+Ie(t,"template-","")+t;case 4384:case 3616:return n&&n.some(function(r,s){return e=s,Ur(r.props,/grid-\w+-end/)})?~ch(t+(n=n[e].value),"span",0)?t:Xe+Ie(t,"-start","")+t+Xe+"grid-row-span:"+(~ch(n,"span",0)?Ur(n,/\d+/):+Ur(n,/\d+/)-+Ur(t,/\d+/))+";":Xe+Ie(t,"-start","")+t;case 4896:case 4128:return n&&n.some(function(r){return Ur(r.props,/grid-\w+-start/)})?t:Xe+Ie(Ie(t,"-end","-span"),"span ","")+t;case 4095:case 3583:case 4068:case 2532:return Ie(t,/(.+)-inline(.+)/,Ve+"$1$2")+t;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(Ar(t)-1-e>6)switch(Mt(t,e+1)){case 109:if(Mt(t,e+4)!==45)break;case 102:return Ie(t,/(.+:)(.+)-([^]+)/,"$1"+Ve+"$2-$3$1"+Tc+(Mt(t,e+3)==108?"$3":"$2-$3"))+t;case 115:return~ch(t,"stretch",0)?$A(Ie(t,"stretch","fill-available"),e,n)+t:t}break;case 5152:case 5920:return Ie(t,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(r,s,i,o,a,c,d){return Xe+s+":"+i+d+(o?Xe+s+"-span:"+(a?c:+c-+i)+d:"")+t});case 4949:if(Mt(t,e+6)===121)return Ie(t,":",":"+Ve)+t;break;case 6444:switch(Mt(t,Mt(t,14)===45?18:11)){case 120:return Ie(t,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,"$1"+Ve+(Mt(t,14)===45?"inline-":"")+"box$3$1"+Ve+"$2$3$1"+Xe+"$2box$3")+t;case 100:return Ie(t,":",":"+Xe)+t}break;case 5719:case 2647:case 2135:case 3927:case 2391:return Ie(t,"scroll-","scroll-snap-")+t}return t}function nf(t,e){for(var n="",r=0;r<t.length;r++)n+=e(t[r],r,t,e)||"";return n}function yN(t,e,n,r){switch(t.type){case sN:if(t.children.length)break;case rN:case tv:return t.return=t.return||t.value;case CA:return"";case RA:return t.return=t.value+"{"+nf(t.children,r)+"}";case sp:if(!Ar(t.value=t.props.join(",")))return""}return Ar(n=nf(t.children,r))?t.return=t.value+"{"+n+"}":""}function xN(t){var e=DA(t);return function(n,r,s,i){for(var o="",a=0;a<e;a++)o+=t[a](n,r,s,i)||"";return o}}function vN(t){return function(e){e.root||(e=e.return)&&t(e)}}function _N(t,e,n,r){if(t.length>-1&&!t.return)switch(t.type){case tv:t.return=$A(t.value,t.length,n);return;case RA:return nf([Ms(t,{value:Ie(t.value,"@","@"+Ve)})],r);case sp:if(t.length)return oN(n=t.props,function(s){switch(Ur(s,r=/(::plac\w+|:read-\w+)/)){case":read-only":case":read-write":Uo(Ms(t,{props:[Ie(s,/:(read-\w+)/,":"+Tc+"$1")]})),Uo(Ms(t,{props:[s]})),cy(t,{props:Hw(n,r)});break;case"::placeholder":Uo(Ms(t,{props:[Ie(s,/:(plac\w+)/,":"+Ve+"input-$1")]})),Uo(Ms(t,{props:[Ie(s,/:(plac\w+)/,":"+Tc+"$1")]})),Uo(Ms(t,{props:[Ie(s,/:(plac\w+)/,Xe+"input-$1")]})),Uo(Ms(t,{props:[s]})),cy(t,{props:Hw(n,r)});break}return""})}}var wN={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,boxFlex:1,boxFlexGroup:1,boxOrdinalGroup:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexPositive:1,flexShrink:1,flexNegative:1,flexOrder:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,msGridRow:1,msGridRowSpan:1,msGridColumn:1,msGridColumnSpan:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1},Pn={},Fa=typeof process<"u"&&Pn!==void 0&&(Pn.REACT_APP_SC_ATTR||Pn.SC_ATTR)||"data-styled",MA="active",VA="data-styled-version",lp="6.1.19",rv=`/*!sc*/
`,rf=typeof window<"u"&&typeof document<"u",IN=!!(typeof SC_DISABLE_SPEEDY=="boolean"?SC_DISABLE_SPEEDY:typeof process<"u"&&Pn!==void 0&&Pn.REACT_APP_SC_DISABLE_SPEEDY!==void 0&&Pn.REACT_APP_SC_DISABLE_SPEEDY!==""?Pn.REACT_APP_SC_DISABLE_SPEEDY!=="false"&&Pn.REACT_APP_SC_DISABLE_SPEEDY:typeof process<"u"&&Pn!==void 0&&Pn.SC_DISABLE_SPEEDY!==void 0&&Pn.SC_DISABLE_SPEEDY!==""&&Pn.SC_DISABLE_SPEEDY!=="false"&&Pn.SC_DISABLE_SPEEDY),EN={},cp=Object.freeze([]),za=Object.freeze({});function OA(t,e,n){return n===void 0&&(n=za),t.theme!==n.theme&&t.theme||e||n.theme}var LA=new Set(["a","abbr","address","area","article","aside","audio","b","base","bdi","bdo","big","blockquote","body","br","button","canvas","caption","cite","code","col","colgroup","data","datalist","dd","del","details","dfn","dialog","div","dl","dt","em","embed","fieldset","figcaption","figure","footer","form","h1","h2","h3","h4","h5","h6","header","hgroup","hr","html","i","iframe","img","input","ins","kbd","keygen","label","legend","li","link","main","map","mark","menu","menuitem","meta","meter","nav","noscript","object","ol","optgroup","option","output","p","param","picture","pre","progress","q","rp","rt","ruby","s","samp","script","section","select","small","source","span","strong","style","sub","summary","sup","table","tbody","td","textarea","tfoot","th","thead","time","tr","track","u","ul","use","var","video","wbr","circle","clipPath","defs","ellipse","foreignObject","g","image","line","linearGradient","marker","mask","path","pattern","polygon","polyline","radialGradient","rect","stop","svg","text","tspan"]),TN=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,SN=/(^-|-$)/g;function Qw(t){return t.replace(TN,"-").replace(SN,"")}var AN=/(a)(d)/gi,Ed=52,Yw=function(t){return String.fromCharCode(t+(t>25?39:97))};function hy(t){var e,n="";for(e=Math.abs(t);e>Ed;e=e/Ed|0)n=Yw(e%Ed)+n;return(Yw(e%Ed)+n).replace(AN,"$1-$2")}var Rm,FA=5381,ga=function(t,e){for(var n=e.length;n;)t=33*t^e.charCodeAt(--n);return t},zA=function(t){return ga(FA,t)};function sv(t){return hy(zA(t)>>>0)}function bN(t){return t.displayName||t.name||"Component"}function km(t){return typeof t=="string"&&!0}var UA=typeof Symbol=="function"&&Symbol.for,BA=UA?Symbol.for("react.memo"):60115,PN=UA?Symbol.for("react.forward_ref"):60112,CN={childContextTypes:!0,contextType:!0,contextTypes:!0,defaultProps:!0,displayName:!0,getDefaultProps:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,mixins:!0,propTypes:!0,type:!0},RN={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},GA={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},kN=((Rm={})[PN]={$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},Rm[BA]=GA,Rm);function Jw(t){return("type"in(e=t)&&e.type.$$typeof)===BA?GA:"$$typeof"in t?kN[t.$$typeof]:CN;var e}var jN=Object.defineProperty,DN=Object.getOwnPropertyNames,Xw=Object.getOwnPropertySymbols,NN=Object.getOwnPropertyDescriptor,$N=Object.getPrototypeOf,Zw=Object.prototype;function WA(t,e,n){if(typeof e!="string"){if(Zw){var r=$N(e);r&&r!==Zw&&WA(t,r,n)}var s=DN(e);Xw&&(s=s.concat(Xw(e)));for(var i=Jw(t),o=Jw(e),a=0;a<s.length;++a){var c=s[a];if(!(c in RN||n&&n[c]||o&&c in o||i&&c in i)){var d=NN(e,c);try{jN(t,c,d)}catch{}}}}return t}function go(t){return typeof t=="function"}function iv(t){return typeof t=="object"&&"styledComponentId"in t}function eo(t,e){return t&&e?"".concat(t," ").concat(e):t||e||""}function sf(t,e){if(t.length===0)return"";for(var n=t[0],r=1;r<t.length;r++)n+=t[r];return n}function nu(t){return t!==null&&typeof t=="object"&&t.constructor.name===Object.name&&!("props"in t&&t.$$typeof)}function fy(t,e,n){if(n===void 0&&(n=!1),!n&&!nu(t)&&!Array.isArray(t))return e;if(Array.isArray(e))for(var r=0;r<e.length;r++)t[r]=fy(t[r],e[r]);else if(nu(e))for(var r in e)t[r]=fy(t[r],e[r]);return t}function ov(t,e){Object.defineProperty(t,"toString",{value:e})}function yo(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];return new Error("An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#".concat(t," for more information.").concat(e.length>0?" Args: ".concat(e.join(", ")):""))}var MN=function(){function t(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e}return t.prototype.indexOfGroup=function(e){for(var n=0,r=0;r<e;r++)n+=this.groupSizes[r];return n},t.prototype.insertRules=function(e,n){if(e>=this.groupSizes.length){for(var r=this.groupSizes,s=r.length,i=s;e>=i;)if((i<<=1)<0)throw yo(16,"".concat(e));this.groupSizes=new Uint32Array(i),this.groupSizes.set(r),this.length=i;for(var o=s;o<i;o++)this.groupSizes[o]=0}for(var a=this.indexOfGroup(e+1),c=(o=0,n.length);o<c;o++)this.tag.insertRule(a,n[o])&&(this.groupSizes[e]++,a++)},t.prototype.clearGroup=function(e){if(e<this.length){var n=this.groupSizes[e],r=this.indexOfGroup(e),s=r+n;this.groupSizes[e]=0;for(var i=r;i<s;i++)this.tag.deleteRule(r)}},t.prototype.getGroup=function(e){var n="";if(e>=this.length||this.groupSizes[e]===0)return n;for(var r=this.groupSizes[e],s=this.indexOfGroup(e),i=s+r,o=s;o<i;o++)n+="".concat(this.tag.getRule(o)).concat(rv);return n},t}(),hh=new Map,of=new Map,fh=1,Td=function(t){if(hh.has(t))return hh.get(t);for(;of.has(fh);)fh++;var e=fh++;return hh.set(t,e),of.set(e,t),e},VN=function(t,e){fh=e+1,hh.set(t,e),of.set(e,t)},ON="style[".concat(Fa,"][").concat(VA,'="').concat(lp,'"]'),LN=new RegExp("^".concat(Fa,'\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)')),FN=function(t,e,n){for(var r,s=n.split(","),i=0,o=s.length;i<o;i++)(r=s[i])&&t.registerName(e,r)},zN=function(t,e){for(var n,r=((n=e.textContent)!==null&&n!==void 0?n:"").split(rv),s=[],i=0,o=r.length;i<o;i++){var a=r[i].trim();if(a){var c=a.match(LN);if(c){var d=0|parseInt(c[1],10),h=c[2];d!==0&&(VN(h,d),FN(t,h,c[3]),t.getTag().insertRules(d,s)),s.length=0}else s.push(a)}}},e1=function(t){for(var e=document.querySelectorAll(ON),n=0,r=e.length;n<r;n++){var s=e[n];s&&s.getAttribute(Fa)!==MA&&(zN(t,s),s.parentNode&&s.parentNode.removeChild(s))}};function UN(){return typeof __webpack_nonce__<"u"?__webpack_nonce__:null}var HA=function(t){var e=document.head,n=t||e,r=document.createElement("style"),s=function(a){var c=Array.from(a.querySelectorAll("style[".concat(Fa,"]")));return c[c.length-1]}(n),i=s!==void 0?s.nextSibling:null;r.setAttribute(Fa,MA),r.setAttribute(VA,lp);var o=UN();return o&&r.setAttribute("nonce",o),n.insertBefore(r,i),r},BN=function(){function t(e){this.element=HA(e),this.element.appendChild(document.createTextNode("")),this.sheet=function(n){if(n.sheet)return n.sheet;for(var r=document.styleSheets,s=0,i=r.length;s<i;s++){var o=r[s];if(o.ownerNode===n)return o}throw yo(17)}(this.element),this.length=0}return t.prototype.insertRule=function(e,n){try{return this.sheet.insertRule(n,e),this.length++,!0}catch{return!1}},t.prototype.deleteRule=function(e){this.sheet.deleteRule(e),this.length--},t.prototype.getRule=function(e){var n=this.sheet.cssRules[e];return n&&n.cssText?n.cssText:""},t}(),GN=function(){function t(e){this.element=HA(e),this.nodes=this.element.childNodes,this.length=0}return t.prototype.insertRule=function(e,n){if(e<=this.length&&e>=0){var r=document.createTextNode(n);return this.element.insertBefore(r,this.nodes[e]||null),this.length++,!0}return!1},t.prototype.deleteRule=function(e){this.element.removeChild(this.nodes[e]),this.length--},t.prototype.getRule=function(e){return e<this.length?this.nodes[e].textContent:""},t}(),WN=function(){function t(e){this.rules=[],this.length=0}return t.prototype.insertRule=function(e,n){return e<=this.length&&(this.rules.splice(e,0,n),this.length++,!0)},t.prototype.deleteRule=function(e){this.rules.splice(e,1),this.length--},t.prototype.getRule=function(e){return e<this.length?this.rules[e]:""},t}(),t1=rf,HN={isServer:!rf,useCSSOMInjection:!IN},af=function(){function t(e,n,r){e===void 0&&(e=za),n===void 0&&(n={});var s=this;this.options=Vt(Vt({},HN),e),this.gs=n,this.names=new Map(r),this.server=!!e.isServer,!this.server&&rf&&t1&&(t1=!1,e1(this)),ov(this,function(){return function(i){for(var o=i.getTag(),a=o.length,c="",d=function(f){var m=function(I){return of.get(I)}(f);if(m===void 0)return"continue";var w=i.names.get(m),y=o.getGroup(f);if(w===void 0||!w.size||y.length===0)return"continue";var A="".concat(Fa,".g").concat(f,'[id="').concat(m,'"]'),E="";w!==void 0&&w.forEach(function(I){I.length>0&&(E+="".concat(I,","))}),c+="".concat(y).concat(A,'{content:"').concat(E,'"}').concat(rv)},h=0;h<a;h++)d(h);return c}(s)})}return t.registerId=function(e){return Td(e)},t.prototype.rehydrate=function(){!this.server&&rf&&e1(this)},t.prototype.reconstructWithOptions=function(e,n){return n===void 0&&(n=!0),new t(Vt(Vt({},this.options),e),this.gs,n&&this.names||void 0)},t.prototype.allocateGSInstance=function(e){return this.gs[e]=(this.gs[e]||0)+1},t.prototype.getTag=function(){return this.tag||(this.tag=(e=function(n){var r=n.useCSSOMInjection,s=n.target;return n.isServer?new WN(s):r?new BN(s):new GN(s)}(this.options),new MN(e)));var e},t.prototype.hasNameForId=function(e,n){return this.names.has(e)&&this.names.get(e).has(n)},t.prototype.registerName=function(e,n){if(Td(e),this.names.has(e))this.names.get(e).add(n);else{var r=new Set;r.add(n),this.names.set(e,r)}},t.prototype.insertRules=function(e,n,r){this.registerName(e,n),this.getTag().insertRules(Td(e),r)},t.prototype.clearNames=function(e){this.names.has(e)&&this.names.get(e).clear()},t.prototype.clearRules=function(e){this.getTag().clearGroup(Td(e)),this.clearNames(e)},t.prototype.clearTag=function(){this.tag=void 0},t}(),qN=/&/g,KN=/^\s*\/\/.*$/gm;function qA(t,e){return t.map(function(n){return n.type==="rule"&&(n.value="".concat(e," ").concat(n.value),n.value=n.value.replaceAll(",",",".concat(e," ")),n.props=n.props.map(function(r){return"".concat(e," ").concat(r)})),Array.isArray(n.children)&&n.type!=="@keyframes"&&(n.children=qA(n.children,e)),n})}function QN(t){var e,n,r,s=za,i=s.options,o=i===void 0?za:i,a=s.plugins,c=a===void 0?cp:a,d=function(m,w,y){return y.startsWith(n)&&y.endsWith(n)&&y.replaceAll(n,"").length>0?".".concat(e):m},h=c.slice();h.push(function(m){m.type===sp&&m.value.includes("&")&&(m.props[0]=m.props[0].replace(qN,n).replace(r,d))}),o.prefix&&h.push(_N),h.push(yN);var f=function(m,w,y,A){w===void 0&&(w=""),y===void 0&&(y=""),A===void 0&&(A="&"),e=A,n=w,r=new RegExp("\\".concat(n,"\\b"),"g");var E=m.replace(KN,""),I=mN(y||w?"".concat(y," ").concat(w," { ").concat(E," }"):E);o.namespace&&(I=qA(I,o.namespace));var v=[];return nf(I,xN(h.concat(vN(function(_){return v.push(_)})))),v};return f.hash=c.length?c.reduce(function(m,w){return w.name||yo(15),ga(m,w.name)},FA).toString():"",f}var YN=new af,py=QN(),KA=cn.createContext({shouldForwardProp:void 0,styleSheet:YN,stylis:py});KA.Consumer;cn.createContext(void 0);function my(){return M.useContext(KA)}var QA=function(){function t(e,n){var r=this;this.inject=function(s,i){i===void 0&&(i=py);var o=r.name+i.hash;s.hasNameForId(r.id,o)||s.insertRules(r.id,o,i(r.rules,o,"@keyframes"))},this.name=e,this.id="sc-keyframes-".concat(e),this.rules=n,ov(this,function(){throw yo(12,String(r.name))})}return t.prototype.getName=function(e){return e===void 0&&(e=py),this.name+e.hash},t}(),JN=function(t){return t>="A"&&t<="Z"};function n1(t){for(var e="",n=0;n<t.length;n++){var r=t[n];if(n===1&&r==="-"&&t[0]==="-")return t;JN(r)?e+="-"+r.toLowerCase():e+=r}return e.startsWith("ms-")?"-"+e:e}var YA=function(t){return t==null||t===!1||t===""},JA=function(t){var e,n,r=[];for(var s in t){var i=t[s];t.hasOwnProperty(s)&&!YA(i)&&(Array.isArray(i)&&i.isCss||go(i)?r.push("".concat(n1(s),":"),i,";"):nu(i)?r.push.apply(r,Va(Va(["".concat(s," {")],JA(i),!1),["}"],!1)):r.push("".concat(n1(s),": ").concat((e=s,(n=i)==null||typeof n=="boolean"||n===""?"":typeof n!="number"||n===0||e in wN||e.startsWith("--")?String(n).trim():"".concat(n,"px")),";")))}return r};function li(t,e,n,r){if(YA(t))return[];if(iv(t))return[".".concat(t.styledComponentId)];if(go(t)){if(!go(i=t)||i.prototype&&i.prototype.isReactComponent||!e)return[t];var s=t(e);return li(s,e,n,r)}var i;return t instanceof QA?n?(t.inject(n,r),[t.getName(r)]):[t]:nu(t)?JA(t):Array.isArray(t)?Array.prototype.concat.apply(cp,t.map(function(o){return li(o,e,n,r)})):[t.toString()]}function XA(t){for(var e=0;e<t.length;e+=1){var n=t[e];if(go(n)&&!iv(n))return!1}return!0}var XN=zA(lp),ZN=function(){function t(e,n,r){this.rules=e,this.staticRulesId="",this.isStatic=(r===void 0||r.isStatic)&&XA(e),this.componentId=n,this.baseHash=ga(XN,n),this.baseStyle=r,af.registerId(n)}return t.prototype.generateAndInjectStyles=function(e,n,r){var s=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,n,r):"";if(this.isStatic&&!r.hash)if(this.staticRulesId&&n.hasNameForId(this.componentId,this.staticRulesId))s=eo(s,this.staticRulesId);else{var i=sf(li(this.rules,e,n,r)),o=hy(ga(this.baseHash,i)>>>0);if(!n.hasNameForId(this.componentId,o)){var a=r(i,".".concat(o),void 0,this.componentId);n.insertRules(this.componentId,o,a)}s=eo(s,o),this.staticRulesId=o}else{for(var c=ga(this.baseHash,r.hash),d="",h=0;h<this.rules.length;h++){var f=this.rules[h];if(typeof f=="string")d+=f;else if(f){var m=sf(li(f,e,n,r));c=ga(c,m+h),d+=m}}if(d){var w=hy(c>>>0);n.hasNameForId(this.componentId,w)||n.insertRules(this.componentId,w,r(d,".".concat(w),void 0,this.componentId)),s=eo(s,w)}}return s},t}(),ru=cn.createContext(void 0);ru.Consumer;function e$(t){var e=cn.useContext(ru),n=M.useMemo(function(){return function(r,s){if(!r)throw yo(14);if(go(r)){var i=r(s);return i}if(Array.isArray(r)||typeof r!="object")throw yo(8);return s?Vt(Vt({},s),r):r}(t.theme,e)},[t.theme,e]);return t.children?cn.createElement(ru.Provider,{value:n},t.children):null}var jm={};function t$(t,e,n){var r=iv(t),s=t,i=!km(t),o=e.attrs,a=o===void 0?cp:o,c=e.componentId,d=c===void 0?function(j,N){var D=typeof j!="string"?"sc":Qw(j);jm[D]=(jm[D]||0)+1;var T="".concat(D,"-").concat(sv(lp+D+jm[D]));return N?"".concat(N,"-").concat(T):T}(e.displayName,e.parentComponentId):c,h=e.displayName,f=h===void 0?function(j){return km(j)?"styled.".concat(j):"Styled(".concat(bN(j),")")}(t):h,m=e.displayName&&e.componentId?"".concat(Qw(e.displayName),"-").concat(e.componentId):e.componentId||d,w=r&&s.attrs?s.attrs.concat(a).filter(Boolean):a,y=e.shouldForwardProp;if(r&&s.shouldForwardProp){var A=s.shouldForwardProp;if(e.shouldForwardProp){var E=e.shouldForwardProp;y=function(j,N){return A(j,N)&&E(j,N)}}else y=A}var I=new ZN(n,m,r?s.componentStyle:void 0);function v(j,N){return function(D,T,x){var S=D.attrs,P=D.componentStyle,R=D.defaultProps,$=D.foldedComponentIds,C=D.styledComponentId,G=D.target,se=cn.useContext(ru),le=my(),$e=D.shouldForwardProp||le.shouldForwardProp,q=OA(T,se,R)||za,ee=function(Be,V,he){for(var _e,ft=Vt(Vt({},V),{className:void 0,theme:he}),Q=0;Q<Be.length;Q+=1){var z=go(_e=Be[Q])?_e(ft):_e;for(var W in z)ft[W]=W==="className"?eo(ft[W],z[W]):W==="style"?Vt(Vt({},ft[W]),z[W]):z[W]}return V.className&&(ft.className=eo(ft.className,V.className)),ft}(S,T,q),ae=ee.as||G,ve={};for(var ue in ee)ee[ue]===void 0||ue[0]==="$"||ue==="as"||ue==="theme"&&ee.theme===q||(ue==="forwardedAs"?ve.as=ee.forwardedAs:$e&&!$e(ue,ae)||(ve[ue]=ee[ue]));var He=function(Be,V){var he=my(),_e=Be.generateAndInjectStyles(V,he.styleSheet,he.stylis);return _e}(P,ee),Ae=eo($,C);return He&&(Ae+=" "+He),ee.className&&(Ae+=" "+ee.className),ve[km(ae)&&!LA.has(ae)?"class":"className"]=Ae,x&&(ve.ref=x),M.createElement(ae,ve)}(_,j,N)}v.displayName=f;var _=cn.forwardRef(v);return _.attrs=w,_.componentStyle=I,_.displayName=f,_.shouldForwardProp=y,_.foldedComponentIds=r?eo(s.foldedComponentIds,s.styledComponentId):"",_.styledComponentId=m,_.target=r?s.target:t,Object.defineProperty(_,"defaultProps",{get:function(){return this._foldedDefaultProps},set:function(j){this._foldedDefaultProps=r?function(N){for(var D=[],T=1;T<arguments.length;T++)D[T-1]=arguments[T];for(var x=0,S=D;x<S.length;x++)fy(N,S[x],!0);return N}({},s.defaultProps,j):j}}),ov(_,function(){return".".concat(_.styledComponentId)}),i&&WA(_,t,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),_}function r1(t,e){for(var n=[t[0]],r=0,s=e.length;r<s;r+=1)n.push(e[r],t[r+1]);return n}var s1=function(t){return Object.assign(t,{isCss:!0})};function mn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];if(go(t)||nu(t))return s1(li(r1(cp,Va([t],e,!0))));var r=t;return e.length===0&&r.length===1&&typeof r[0]=="string"?li(r):s1(li(r1(r,e)))}function gy(t,e,n){if(n===void 0&&(n=za),!e)throw yo(1,e);var r=function(s){for(var i=[],o=1;o<arguments.length;o++)i[o-1]=arguments[o];return t(e,n,mn.apply(void 0,Va([s],i,!1)))};return r.attrs=function(s){return gy(t,e,Vt(Vt({},n),{attrs:Array.prototype.concat(n.attrs,s).filter(Boolean)}))},r.withConfig=function(s){return gy(t,e,Vt(Vt({},n),s))},r}var ZA=function(t){return gy(t$,t)},k=ZA;LA.forEach(function(t){k[t]=ZA(t)});var n$=function(){function t(e,n){this.rules=e,this.componentId=n,this.isStatic=XA(e),af.registerId(this.componentId+1)}return t.prototype.createStyles=function(e,n,r,s){var i=s(sf(li(this.rules,n,r,s)),""),o=this.componentId+e;r.insertRules(o,o,i)},t.prototype.removeStyles=function(e,n){n.clearRules(this.componentId+e)},t.prototype.renderStyles=function(e,n,r,s){e>2&&af.registerId(this.componentId+e),this.removeStyles(e,r),this.createStyles(e,n,r,s)},t}();function r$(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=mn.apply(void 0,Va([t],e,!1)),s="sc-global-".concat(sv(JSON.stringify(r))),i=new n$(r,s),o=function(c){var d=my(),h=cn.useContext(ru),f=cn.useRef(d.styleSheet.allocateGSInstance(s)).current;return d.styleSheet.server&&a(f,c,d.styleSheet,h,d.stylis),cn.useLayoutEffect(function(){if(!d.styleSheet.server)return a(f,c,d.styleSheet,h,d.stylis),function(){return i.removeStyles(f,d.styleSheet)}},[f,c,d.styleSheet,h,d.stylis]),null};function a(c,d,h,f,m){if(i.isStatic)i.renderStyles(c,EN,h,m);else{var w=Vt(Vt({},d),{theme:OA(d,f,o.defaultProps)});i.renderStyles(c,w,h,m)}}return cn.memo(o)}function zn(t){for(var e=[],n=1;n<arguments.length;n++)e[n-1]=arguments[n];var r=sf(mn.apply(void 0,Va([t],e,!1))),s=sv(r);return new QA(s,r)}const s$=()=>{};var i1={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const eb=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},i$=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(c>>10)),e[r++]=String.fromCharCode(56320+(c&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},tb={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,c=s+2<t.length,d=c?t[s+2]:0,h=i>>2,f=(i&3)<<4|a>>4;let m=(a&15)<<2|d>>6,w=d&63;c||(w=64,o||(m=64)),r.push(n[h],n[f],n[m],n[w])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(eb(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):i$(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const d=s<t.length?n[t.charAt(s)]:64;++s;const f=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||d==null||f==null)throw new o$;const m=i<<2|a>>4;if(r.push(m),d!==64){const w=a<<4&240|d>>2;if(r.push(w),f!==64){const y=d<<6&192|f;r.push(y)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class o$ extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const a$=function(t){const e=eb(t);return tb.encodeByteArray(e,!0)},nb=function(t){return a$(t).replace(/\./g,"")},rb=function(t){try{return tb.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function sb(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const l$=()=>sb().__FIREBASE_DEFAULTS__,c$=()=>{if(typeof process>"u"||typeof i1>"u")return;const t=i1.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},u$=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&rb(t[1]);return e&&JSON.parse(e)},up=()=>{try{return s$()||l$()||c$()||u$()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},d$=t=>{var e,n;return(n=(e=up())==null?void 0:e.emulatorHosts)==null?void 0:n[t]},ib=()=>{var t;return(t=up())==null?void 0:t.config},ob=t=>{var e;return(e=up())==null?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class h${constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function pl(t){try{return(t.startsWith("http://")||t.startsWith("https://")?new URL(t).hostname:t).endsWith(".cloudworkstations.dev")}catch{return!1}}async function ab(t){return(await fetch(t,{credentials:"include"})).ok}const Sc={};function f$(){const t={prod:[],emulator:[]};for(const e of Object.keys(Sc))Sc[e]?t.emulator.push(e):t.prod.push(e);return t}function p$(t){let e=document.getElementById(t),n=!1;return e||(e=document.createElement("div"),e.setAttribute("id",t),n=!0),{created:n,element:e}}let o1=!1;function m$(t,e){if(typeof window>"u"||typeof document>"u"||!pl(window.location.host)||Sc[t]===e||Sc[t]||o1)return;Sc[t]=e;function n(m){return`__firebase__banner__${m}`}const r="__firebase__banner",i=f$().prod.length>0;function o(){const m=document.getElementById(r);m&&m.remove()}function a(m){m.style.display="flex",m.style.background="#7faaf0",m.style.position="fixed",m.style.bottom="5px",m.style.left="5px",m.style.padding=".5em",m.style.borderRadius="5px",m.style.alignItems="center"}function c(m,w){m.setAttribute("width","24"),m.setAttribute("id",w),m.setAttribute("height","24"),m.setAttribute("viewBox","0 0 24 24"),m.setAttribute("fill","none"),m.style.marginLeft="-6px"}function d(){const m=document.createElement("span");return m.style.cursor="pointer",m.style.marginLeft="16px",m.style.fontSize="24px",m.innerHTML=" &times;",m.onclick=()=>{o1=!0,o()},m}function h(m,w){m.setAttribute("id",w),m.innerText="Learn more",m.href="https://firebase.google.com/docs/studio/preview-apps#preview-backend",m.setAttribute("target","__blank"),m.style.paddingLeft="5px",m.style.textDecoration="underline"}function f(){const m=p$(r),w=n("text"),y=document.getElementById(w)||document.createElement("span"),A=n("learnmore"),E=document.getElementById(A)||document.createElement("a"),I=n("preprendIcon"),v=document.getElementById(I)||document.createElementNS("http://www.w3.org/2000/svg","svg");if(m.created){const _=m.element;a(_),h(E,A);const j=d();c(v,I),_.append(v,y,E,j),document.body.appendChild(_)}i?(y.innerText="Preview backend disconnected.",v.innerHTML=`<g clip-path="url(#clip0_6013_33858)">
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
</defs>`,y.innerText="Preview backend running in this workspace."),y.setAttribute("id",w)}document.readyState==="loading"?window.addEventListener("DOMContentLoaded",f):f()}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function g$(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Rt())}function lb(){var e;const t=(e=up())==null?void 0:e.forceEnvironment;if(t==="node")return!0;if(t==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function y$(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function x$(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function v$(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function _$(){const t=Rt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function cb(){return!lb()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function ub(){return!lb()&&!!navigator.userAgent&&(navigator.userAgent.includes("Safari")||navigator.userAgent.includes("WebKit"))&&!navigator.userAgent.includes("Chrome")}function db(){try{return typeof indexedDB=="object"}catch{return!1}}function w$(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)==null?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I$="FirebaseError";class ps extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=I$,Object.setPrototypeOf(this,ps.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Au.prototype.create)}}class Au{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?E$(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ps(s,a,r)}}function E$(t,e){return t.replace(T$,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const T$=/\{\$([^}]+)}/g;function S$(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function as(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(a1(i)&&a1(o)){if(!as(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function a1(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bu(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function lc(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function cc(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function A$(t,e){const n=new b$(t,e);return n.subscribe.bind(n)}class b${constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");P$(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=Dm),s.error===void 0&&(s.error=Dm),s.complete===void 0&&(s.complete=Dm);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function P$(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function Dm(){}/**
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
 */function ht(t){return t&&t._delegate?t._delegate:t}class xo{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */class C${constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new h$;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){const n=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),r=(e==null?void 0:e.optional)??!1;if(this.isInitialized(n)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:n})}catch(s){if(r)return null;throw s}else{if(r)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(k$(e))try{this.getOrInitializeService({instanceIdentifier:Gi})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=Gi){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Gi){return this.instances.has(e)}getOptions(e=Gi){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){const r=this.normalizeInstanceIdentifier(n),s=this.onInitCallbacks.get(r)??new Set;s.add(e),this.onInitCallbacks.set(r,s);const i=this.instances.get(r);return i&&e(i,r),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:R$(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=Gi){return this.component?this.component.multipleInstances?e:Gi:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function R$(t){return t===Gi?void 0:t}function k$(t){return t.instantiationMode==="EAGER"}/**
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
 */class j${constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new C$(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Se;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(Se||(Se={}));const D$={debug:Se.DEBUG,verbose:Se.VERBOSE,info:Se.INFO,warn:Se.WARN,error:Se.ERROR,silent:Se.SILENT},N$=Se.INFO,$$={[Se.DEBUG]:"log",[Se.VERBOSE]:"log",[Se.INFO]:"info",[Se.WARN]:"warn",[Se.ERROR]:"error"},M$=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=$$[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class av{constructor(e){this.name=e,this._logLevel=N$,this._logHandler=M$,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in Se))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?D$[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,Se.DEBUG,...e),this._logHandler(this,Se.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,Se.VERBOSE,...e),this._logHandler(this,Se.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,Se.INFO,...e),this._logHandler(this,Se.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,Se.WARN,...e),this._logHandler(this,Se.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,Se.ERROR,...e),this._logHandler(this,Se.ERROR,...e)}}const V$=(t,e)=>e.some(n=>t instanceof n);let l1,c1;function O$(){return l1||(l1=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function L$(){return c1||(c1=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const hb=new WeakMap,yy=new WeakMap,fb=new WeakMap,Nm=new WeakMap,lv=new WeakMap;function F$(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(ci(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&hb.set(n,t)}).catch(()=>{}),lv.set(e,t),e}function z$(t){if(yy.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});yy.set(t,e)}let xy={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return yy.get(t);if(e==="objectStoreNames")return t.objectStoreNames||fb.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return ci(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function U$(t){xy=t(xy)}function B$(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call($m(this),e,...n);return fb.set(r,e.sort?e.sort():[e]),ci(r)}:L$().includes(t)?function(...e){return t.apply($m(this),e),ci(hb.get(this))}:function(...e){return ci(t.apply($m(this),e))}}function G$(t){return typeof t=="function"?B$(t):(t instanceof IDBTransaction&&z$(t),V$(t,O$())?new Proxy(t,xy):t)}function ci(t){if(t instanceof IDBRequest)return F$(t);if(Nm.has(t))return Nm.get(t);const e=G$(t);return e!==t&&(Nm.set(t,e),lv.set(e,t)),e}const $m=t=>lv.get(t);function W$(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=ci(o);return r&&o.addEventListener("upgradeneeded",c=>{r(ci(o.result),c.oldVersion,c.newVersion,ci(o.transaction),c)}),n&&o.addEventListener("blocked",c=>n(c.oldVersion,c.newVersion,c)),a.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",d=>s(d.oldVersion,d.newVersion,d))}).catch(()=>{}),a}const H$=["get","getKey","getAll","getAllKeys","count"],q$=["put","add","delete","clear"],Mm=new Map;function u1(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Mm.get(e))return Mm.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=q$.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||H$.includes(n)))return;const i=async function(o,...a){const c=this.transaction(o,s?"readwrite":"readonly");let d=c.store;return r&&(d=d.index(a.shift())),(await Promise.all([d[n](...a),s&&c.done]))[0]};return Mm.set(e,i),i}U$(t=>({...t,get:(e,n,r)=>u1(e,n)||t.get(e,n,r),has:(e,n)=>!!u1(e,n)||t.has(e,n)}));/**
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
 */class K${constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(Q$(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function Q$(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const vy="@firebase/app",d1="0.14.6";/**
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
 */const ls=new av("@firebase/app"),Y$="@firebase/app-compat",J$="@firebase/analytics-compat",X$="@firebase/analytics",Z$="@firebase/app-check-compat",eM="@firebase/app-check",tM="@firebase/auth",nM="@firebase/auth-compat",rM="@firebase/database",sM="@firebase/data-connect",iM="@firebase/database-compat",oM="@firebase/functions",aM="@firebase/functions-compat",lM="@firebase/installations",cM="@firebase/installations-compat",uM="@firebase/messaging",dM="@firebase/messaging-compat",hM="@firebase/performance",fM="@firebase/performance-compat",pM="@firebase/remote-config",mM="@firebase/remote-config-compat",gM="@firebase/storage",yM="@firebase/storage-compat",xM="@firebase/firestore",vM="@firebase/ai",_M="@firebase/firestore-compat",wM="firebase",IM="12.6.0";/**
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
 */const _y="[DEFAULT]",EM={[vy]:"fire-core",[Y$]:"fire-core-compat",[X$]:"fire-analytics",[J$]:"fire-analytics-compat",[eM]:"fire-app-check",[Z$]:"fire-app-check-compat",[tM]:"fire-auth",[nM]:"fire-auth-compat",[rM]:"fire-rtdb",[sM]:"fire-data-connect",[iM]:"fire-rtdb-compat",[oM]:"fire-fn",[aM]:"fire-fn-compat",[lM]:"fire-iid",[cM]:"fire-iid-compat",[uM]:"fire-fcm",[dM]:"fire-fcm-compat",[hM]:"fire-perf",[fM]:"fire-perf-compat",[pM]:"fire-rc",[mM]:"fire-rc-compat",[gM]:"fire-gcs",[yM]:"fire-gcs-compat",[xM]:"fire-fst",[_M]:"fire-fst-compat",[vM]:"fire-vertex","fire-js":"fire-js",[wM]:"fire-js-all"};/**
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
 */const lf=new Map,TM=new Map,wy=new Map;function h1(t,e){try{t.container.addComponent(e)}catch(n){ls.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function Ua(t){const e=t.name;if(wy.has(e))return ls.debug(`There were multiple attempts to register component ${e}.`),!1;wy.set(e,t);for(const n of lf.values())h1(n,t);for(const n of TM.values())h1(n,t);return!0}function cv(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function kn(t){return t==null?!1:t.settings!==void 0}/**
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
 */const SM={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},ui=new Au("app","Firebase",SM);/**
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
 */class AM{constructor(e,n,r){this._isDeleted=!1,this._options={...e},this._config={...n},this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new xo("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw ui.create("app-deleted",{appName:this._name})}}/**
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
 */const ml=IM;function pb(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r={name:_y,automaticDataCollectionEnabled:!0,...e},s=r.name;if(typeof s!="string"||!s)throw ui.create("bad-app-name",{appName:String(s)});if(n||(n=ib()),!n)throw ui.create("no-options");const i=lf.get(s);if(i){if(as(n,i.options)&&as(r,i.config))return i;throw ui.create("duplicate-app",{appName:s})}const o=new j$(s);for(const c of wy.values())o.addComponent(c);const a=new AM(n,r,o);return lf.set(s,a),a}function bM(t=_y){const e=lf.get(t);if(!e&&t===_y&&ib())return pb();if(!e)throw ui.create("no-app",{appName:t});return e}function di(t,e,n){let r=EM[t]??t;n&&(r+=`-${n}`);const s=r.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${r}" with version "${e}":`];s&&o.push(`library name "${r}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),ls.warn(o.join(" "));return}Ua(new xo(`${r}-version`,()=>({library:r,version:e}),"VERSION"))}/**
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
 */const PM="firebase-heartbeat-database",CM=1,su="firebase-heartbeat-store";let Vm=null;function mb(){return Vm||(Vm=W$(PM,CM,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(su)}catch(n){console.warn(n)}}}}).catch(t=>{throw ui.create("idb-open",{originalErrorMessage:t.message})})),Vm}async function RM(t){try{const n=(await mb()).transaction(su),r=await n.objectStore(su).get(gb(t));return await n.done,r}catch(e){if(e instanceof ps)ls.warn(e.message);else{const n=ui.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});ls.warn(n.message)}}}async function f1(t,e){try{const r=(await mb()).transaction(su,"readwrite");await r.objectStore(su).put(e,gb(t)),await r.done}catch(n){if(n instanceof ps)ls.warn(n.message);else{const r=ui.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});ls.warn(r.message)}}}function gb(t){return`${t.name}!${t.options.appId}`}/**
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
 */const kM=1024,jM=30;class DM{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new $M(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=p1();if(((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)==null?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i))return;if(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats.length>jM){const o=MM(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(o,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(r){ls.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)==null?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=p1(),{heartbeatsToSend:r,unsentEntries:s}=NM(this._heartbeatsCache.heartbeats),i=nb(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return ls.warn(n),""}}}function p1(){return new Date().toISOString().substring(0,10)}function NM(t,e=kM){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),m1(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),m1(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class $M{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return db()?w$().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await RM(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return f1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const r=await this.read();return f1(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??r.lastSentHeartbeatDate,heartbeats:[...r.heartbeats,...e.heartbeats]})}else return}}function m1(t){return nb(JSON.stringify({version:2,heartbeats:t})).length}function MM(t){if(t.length===0)return-1;let e=0,n=t[0].date;for(let r=1;r<t.length;r++)t[r].date<n&&(n=t[r].date,e=r);return e}/**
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
 */function VM(t){Ua(new xo("platform-logger",e=>new K$(e),"PRIVATE")),Ua(new xo("heartbeat",e=>new DM(e),"PRIVATE")),di(vy,d1,t),di(vy,d1,"esm2020"),di("fire-js","")}VM("");var g1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var hi,yb;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(T,x){function S(){}S.prototype=x.prototype,T.F=x.prototype,T.prototype=new S,T.prototype.constructor=T,T.D=function(P,R,$){for(var C=Array(arguments.length-2),G=2;G<arguments.length;G++)C[G-2]=arguments[G];return x.prototype[R].apply(P,C)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(r,n),r.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(T,x,S){S||(S=0);const P=Array(16);if(typeof x=="string")for(var R=0;R<16;++R)P[R]=x.charCodeAt(S++)|x.charCodeAt(S++)<<8|x.charCodeAt(S++)<<16|x.charCodeAt(S++)<<24;else for(R=0;R<16;++R)P[R]=x[S++]|x[S++]<<8|x[S++]<<16|x[S++]<<24;x=T.g[0],S=T.g[1],R=T.g[2];let $=T.g[3],C;C=x+($^S&(R^$))+P[0]+3614090360&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(R^x&(S^R))+P[1]+3905402710&4294967295,$=x+(C<<12&4294967295|C>>>20),C=R+(S^$&(x^S))+P[2]+606105819&4294967295,R=$+(C<<17&4294967295|C>>>15),C=S+(x^R&($^x))+P[3]+3250441966&4294967295,S=R+(C<<22&4294967295|C>>>10),C=x+($^S&(R^$))+P[4]+4118548399&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(R^x&(S^R))+P[5]+1200080426&4294967295,$=x+(C<<12&4294967295|C>>>20),C=R+(S^$&(x^S))+P[6]+2821735955&4294967295,R=$+(C<<17&4294967295|C>>>15),C=S+(x^R&($^x))+P[7]+4249261313&4294967295,S=R+(C<<22&4294967295|C>>>10),C=x+($^S&(R^$))+P[8]+1770035416&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(R^x&(S^R))+P[9]+2336552879&4294967295,$=x+(C<<12&4294967295|C>>>20),C=R+(S^$&(x^S))+P[10]+4294925233&4294967295,R=$+(C<<17&4294967295|C>>>15),C=S+(x^R&($^x))+P[11]+2304563134&4294967295,S=R+(C<<22&4294967295|C>>>10),C=x+($^S&(R^$))+P[12]+1804603682&4294967295,x=S+(C<<7&4294967295|C>>>25),C=$+(R^x&(S^R))+P[13]+4254626195&4294967295,$=x+(C<<12&4294967295|C>>>20),C=R+(S^$&(x^S))+P[14]+2792965006&4294967295,R=$+(C<<17&4294967295|C>>>15),C=S+(x^R&($^x))+P[15]+1236535329&4294967295,S=R+(C<<22&4294967295|C>>>10),C=x+(R^$&(S^R))+P[1]+4129170786&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^R&(x^S))+P[6]+3225465664&4294967295,$=x+(C<<9&4294967295|C>>>23),C=R+(x^S&($^x))+P[11]+643717713&4294967295,R=$+(C<<14&4294967295|C>>>18),C=S+($^x&(R^$))+P[0]+3921069994&4294967295,S=R+(C<<20&4294967295|C>>>12),C=x+(R^$&(S^R))+P[5]+3593408605&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^R&(x^S))+P[10]+38016083&4294967295,$=x+(C<<9&4294967295|C>>>23),C=R+(x^S&($^x))+P[15]+3634488961&4294967295,R=$+(C<<14&4294967295|C>>>18),C=S+($^x&(R^$))+P[4]+3889429448&4294967295,S=R+(C<<20&4294967295|C>>>12),C=x+(R^$&(S^R))+P[9]+568446438&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^R&(x^S))+P[14]+3275163606&4294967295,$=x+(C<<9&4294967295|C>>>23),C=R+(x^S&($^x))+P[3]+4107603335&4294967295,R=$+(C<<14&4294967295|C>>>18),C=S+($^x&(R^$))+P[8]+1163531501&4294967295,S=R+(C<<20&4294967295|C>>>12),C=x+(R^$&(S^R))+P[13]+2850285829&4294967295,x=S+(C<<5&4294967295|C>>>27),C=$+(S^R&(x^S))+P[2]+4243563512&4294967295,$=x+(C<<9&4294967295|C>>>23),C=R+(x^S&($^x))+P[7]+1735328473&4294967295,R=$+(C<<14&4294967295|C>>>18),C=S+($^x&(R^$))+P[12]+2368359562&4294967295,S=R+(C<<20&4294967295|C>>>12),C=x+(S^R^$)+P[5]+4294588738&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^R)+P[8]+2272392833&4294967295,$=x+(C<<11&4294967295|C>>>21),C=R+($^x^S)+P[11]+1839030562&4294967295,R=$+(C<<16&4294967295|C>>>16),C=S+(R^$^x)+P[14]+4259657740&4294967295,S=R+(C<<23&4294967295|C>>>9),C=x+(S^R^$)+P[1]+2763975236&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^R)+P[4]+1272893353&4294967295,$=x+(C<<11&4294967295|C>>>21),C=R+($^x^S)+P[7]+4139469664&4294967295,R=$+(C<<16&4294967295|C>>>16),C=S+(R^$^x)+P[10]+3200236656&4294967295,S=R+(C<<23&4294967295|C>>>9),C=x+(S^R^$)+P[13]+681279174&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^R)+P[0]+3936430074&4294967295,$=x+(C<<11&4294967295|C>>>21),C=R+($^x^S)+P[3]+3572445317&4294967295,R=$+(C<<16&4294967295|C>>>16),C=S+(R^$^x)+P[6]+76029189&4294967295,S=R+(C<<23&4294967295|C>>>9),C=x+(S^R^$)+P[9]+3654602809&4294967295,x=S+(C<<4&4294967295|C>>>28),C=$+(x^S^R)+P[12]+3873151461&4294967295,$=x+(C<<11&4294967295|C>>>21),C=R+($^x^S)+P[15]+530742520&4294967295,R=$+(C<<16&4294967295|C>>>16),C=S+(R^$^x)+P[2]+3299628645&4294967295,S=R+(C<<23&4294967295|C>>>9),C=x+(R^(S|~$))+P[0]+4096336452&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~R))+P[7]+1126891415&4294967295,$=x+(C<<10&4294967295|C>>>22),C=R+(x^($|~S))+P[14]+2878612391&4294967295,R=$+(C<<15&4294967295|C>>>17),C=S+($^(R|~x))+P[5]+4237533241&4294967295,S=R+(C<<21&4294967295|C>>>11),C=x+(R^(S|~$))+P[12]+1700485571&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~R))+P[3]+2399980690&4294967295,$=x+(C<<10&4294967295|C>>>22),C=R+(x^($|~S))+P[10]+4293915773&4294967295,R=$+(C<<15&4294967295|C>>>17),C=S+($^(R|~x))+P[1]+2240044497&4294967295,S=R+(C<<21&4294967295|C>>>11),C=x+(R^(S|~$))+P[8]+1873313359&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~R))+P[15]+4264355552&4294967295,$=x+(C<<10&4294967295|C>>>22),C=R+(x^($|~S))+P[6]+2734768916&4294967295,R=$+(C<<15&4294967295|C>>>17),C=S+($^(R|~x))+P[13]+1309151649&4294967295,S=R+(C<<21&4294967295|C>>>11),C=x+(R^(S|~$))+P[4]+4149444226&4294967295,x=S+(C<<6&4294967295|C>>>26),C=$+(S^(x|~R))+P[11]+3174756917&4294967295,$=x+(C<<10&4294967295|C>>>22),C=R+(x^($|~S))+P[2]+718787259&4294967295,R=$+(C<<15&4294967295|C>>>17),C=S+($^(R|~x))+P[9]+3951481745&4294967295,T.g[0]=T.g[0]+x&4294967295,T.g[1]=T.g[1]+(R+(C<<21&4294967295|C>>>11))&4294967295,T.g[2]=T.g[2]+R&4294967295,T.g[3]=T.g[3]+$&4294967295}r.prototype.v=function(T,x){x===void 0&&(x=T.length);const S=x-this.blockSize,P=this.C;let R=this.h,$=0;for(;$<x;){if(R==0)for(;$<=S;)s(this,T,$),$+=this.blockSize;if(typeof T=="string"){for(;$<x;)if(P[R++]=T.charCodeAt($++),R==this.blockSize){s(this,P),R=0;break}}else for(;$<x;)if(P[R++]=T[$++],R==this.blockSize){s(this,P),R=0;break}}this.h=R,this.o+=x},r.prototype.A=function(){var T=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);T[0]=128;for(var x=1;x<T.length-8;++x)T[x]=0;x=this.o*8;for(var S=T.length-8;S<T.length;++S)T[S]=x&255,x/=256;for(this.v(T),T=Array(16),x=0,S=0;S<4;++S)for(let P=0;P<32;P+=8)T[x++]=this.g[S]>>>P&255;return T};function i(T,x){var S=a;return Object.prototype.hasOwnProperty.call(S,T)?S[T]:S[T]=x(T)}function o(T,x){this.h=x;const S=[];let P=!0;for(let R=T.length-1;R>=0;R--){const $=T[R]|0;P&&$==x||(S[R]=$,P=!1)}this.g=S}var a={};function c(T){return-128<=T&&T<128?i(T,function(x){return new o([x|0],x<0?-1:0)}):new o([T|0],T<0?-1:0)}function d(T){if(isNaN(T)||!isFinite(T))return f;if(T<0)return E(d(-T));const x=[];let S=1;for(let P=0;T>=S;P++)x[P]=T/S|0,S*=4294967296;return new o(x,0)}function h(T,x){if(T.length==0)throw Error("number format error: empty string");if(x=x||10,x<2||36<x)throw Error("radix out of range: "+x);if(T.charAt(0)=="-")return E(h(T.substring(1),x));if(T.indexOf("-")>=0)throw Error('number format error: interior "-" character');const S=d(Math.pow(x,8));let P=f;for(let $=0;$<T.length;$+=8){var R=Math.min(8,T.length-$);const C=parseInt(T.substring($,$+R),x);R<8?(R=d(Math.pow(x,R)),P=P.j(R).add(d(C))):(P=P.j(S),P=P.add(d(C)))}return P}var f=c(0),m=c(1),w=c(16777216);t=o.prototype,t.m=function(){if(A(this))return-E(this).m();let T=0,x=1;for(let S=0;S<this.g.length;S++){const P=this.i(S);T+=(P>=0?P:4294967296+P)*x,x*=4294967296}return T},t.toString=function(T){if(T=T||10,T<2||36<T)throw Error("radix out of range: "+T);if(y(this))return"0";if(A(this))return"-"+E(this).toString(T);const x=d(Math.pow(T,6));var S=this;let P="";for(;;){const R=j(S,x).g;S=I(S,R.j(x));let $=((S.g.length>0?S.g[0]:S.h)>>>0).toString(T);if(S=R,y(S))return $+P;for(;$.length<6;)$="0"+$;P=$+P}},t.i=function(T){return T<0?0:T<this.g.length?this.g[T]:this.h};function y(T){if(T.h!=0)return!1;for(let x=0;x<T.g.length;x++)if(T.g[x]!=0)return!1;return!0}function A(T){return T.h==-1}t.l=function(T){return T=I(this,T),A(T)?-1:y(T)?0:1};function E(T){const x=T.g.length,S=[];for(let P=0;P<x;P++)S[P]=~T.g[P];return new o(S,~T.h).add(m)}t.abs=function(){return A(this)?E(this):this},t.add=function(T){const x=Math.max(this.g.length,T.g.length),S=[];let P=0;for(let R=0;R<=x;R++){let $=P+(this.i(R)&65535)+(T.i(R)&65535),C=($>>>16)+(this.i(R)>>>16)+(T.i(R)>>>16);P=C>>>16,$&=65535,C&=65535,S[R]=C<<16|$}return new o(S,S[S.length-1]&-2147483648?-1:0)};function I(T,x){return T.add(E(x))}t.j=function(T){if(y(this)||y(T))return f;if(A(this))return A(T)?E(this).j(E(T)):E(E(this).j(T));if(A(T))return E(this.j(E(T)));if(this.l(w)<0&&T.l(w)<0)return d(this.m()*T.m());const x=this.g.length+T.g.length,S=[];for(var P=0;P<2*x;P++)S[P]=0;for(P=0;P<this.g.length;P++)for(let R=0;R<T.g.length;R++){const $=this.i(P)>>>16,C=this.i(P)&65535,G=T.i(R)>>>16,se=T.i(R)&65535;S[2*P+2*R]+=C*se,v(S,2*P+2*R),S[2*P+2*R+1]+=$*se,v(S,2*P+2*R+1),S[2*P+2*R+1]+=C*G,v(S,2*P+2*R+1),S[2*P+2*R+2]+=$*G,v(S,2*P+2*R+2)}for(T=0;T<x;T++)S[T]=S[2*T+1]<<16|S[2*T];for(T=x;T<2*x;T++)S[T]=0;return new o(S,0)};function v(T,x){for(;(T[x]&65535)!=T[x];)T[x+1]+=T[x]>>>16,T[x]&=65535,x++}function _(T,x){this.g=T,this.h=x}function j(T,x){if(y(x))throw Error("division by zero");if(y(T))return new _(f,f);if(A(T))return x=j(E(T),x),new _(E(x.g),E(x.h));if(A(x))return x=j(T,E(x)),new _(E(x.g),x.h);if(T.g.length>30){if(A(T)||A(x))throw Error("slowDivide_ only works with positive integers.");for(var S=m,P=x;P.l(T)<=0;)S=N(S),P=N(P);var R=D(S,1),$=D(P,1);for(P=D(P,2),S=D(S,2);!y(P);){var C=$.add(P);C.l(T)<=0&&(R=R.add(S),$=C),P=D(P,1),S=D(S,1)}return x=I(T,R.j(x)),new _(R,x)}for(R=f;T.l(x)>=0;){for(S=Math.max(1,Math.floor(T.m()/x.m())),P=Math.ceil(Math.log(S)/Math.LN2),P=P<=48?1:Math.pow(2,P-48),$=d(S),C=$.j(x);A(C)||C.l(T)>0;)S-=P,$=d(S),C=$.j(x);y($)&&($=m),R=R.add($),T=I(T,C)}return new _(R,T)}t.B=function(T){return j(this,T).h},t.and=function(T){const x=Math.max(this.g.length,T.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)&T.i(P);return new o(S,this.h&T.h)},t.or=function(T){const x=Math.max(this.g.length,T.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)|T.i(P);return new o(S,this.h|T.h)},t.xor=function(T){const x=Math.max(this.g.length,T.g.length),S=[];for(let P=0;P<x;P++)S[P]=this.i(P)^T.i(P);return new o(S,this.h^T.h)};function N(T){const x=T.g.length+1,S=[];for(let P=0;P<x;P++)S[P]=T.i(P)<<1|T.i(P-1)>>>31;return new o(S,T.h)}function D(T,x){const S=x>>5;x%=32;const P=T.g.length-S,R=[];for(let $=0;$<P;$++)R[$]=x>0?T.i($+S)>>>x|T.i($+S+1)<<32-x:T.i($+S);return new o(R,T.h)}r.prototype.digest=r.prototype.A,r.prototype.reset=r.prototype.u,r.prototype.update=r.prototype.v,yb=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=h,hi=o}).apply(typeof g1<"u"?g1:typeof self<"u"?self:typeof window<"u"?window:{});var Sd=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var xb,uc,vb,ph,Iy,_b,wb,Ib;(function(){var t,e=Object.defineProperty;function n(u){u=[typeof globalThis=="object"&&globalThis,u,typeof window=="object"&&window,typeof self=="object"&&self,typeof Sd=="object"&&Sd];for(var p=0;p<u.length;++p){var g=u[p];if(g&&g.Math==Math)return g}throw Error("Cannot find global object")}var r=n(this);function s(u,p){if(p)e:{var g=r;u=u.split(".");for(var b=0;b<u.length-1;b++){var L=u[b];if(!(L in g))break e;g=g[L]}u=u[u.length-1],b=g[u],p=p(b),p!=b&&p!=null&&e(g,u,{configurable:!0,writable:!0,value:p})}}s("Symbol.dispose",function(u){return u||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(u){return u||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(u){return u||function(p){var g=[],b;for(b in p)Object.prototype.hasOwnProperty.call(p,b)&&g.push([b,p[b]]);return g}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function a(u){var p=typeof u;return p=="object"&&u!=null||p=="function"}function c(u,p,g){return u.call.apply(u.bind,arguments)}function d(u,p,g){return d=c,d.apply(null,arguments)}function h(u,p){var g=Array.prototype.slice.call(arguments,1);return function(){var b=g.slice();return b.push.apply(b,arguments),u.apply(this,b)}}function f(u,p){function g(){}g.prototype=p.prototype,u.Z=p.prototype,u.prototype=new g,u.prototype.constructor=u,u.Ob=function(b,L,F){for(var X=Array(arguments.length-2),we=2;we<arguments.length;we++)X[we-2]=arguments[we];return p.prototype[L].apply(b,X)}}var m=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?u=>u&&AsyncContext.Snapshot.wrap(u):u=>u;function w(u){const p=u.length;if(p>0){const g=Array(p);for(let b=0;b<p;b++)g[b]=u[b];return g}return[]}function y(u,p){for(let b=1;b<arguments.length;b++){const L=arguments[b];var g=typeof L;if(g=g!="object"?g:L?Array.isArray(L)?"array":g:"null",g=="array"||g=="object"&&typeof L.length=="number"){g=u.length||0;const F=L.length||0;u.length=g+F;for(let X=0;X<F;X++)u[g+X]=L[X]}else u.push(L)}}class A{constructor(p,g){this.i=p,this.j=g,this.h=0,this.g=null}get(){let p;return this.h>0?(this.h--,p=this.g,this.g=p.next,p.next=null):p=this.i(),p}}function E(u){o.setTimeout(()=>{throw u},0)}function I(){var u=T;let p=null;return u.g&&(p=u.g,u.g=u.g.next,u.g||(u.h=null),p.next=null),p}class v{constructor(){this.h=this.g=null}add(p,g){const b=_.get();b.set(p,g),this.h?this.h.next=b:this.g=b,this.h=b}}var _=new A(()=>new j,u=>u.reset());class j{constructor(){this.next=this.g=this.h=null}set(p,g){this.h=p,this.g=g,this.next=null}reset(){this.next=this.g=this.h=null}}let N,D=!1,T=new v,x=()=>{const u=Promise.resolve(void 0);N=()=>{u.then(S)}};function S(){for(var u;u=I();){try{u.h.call(u.g)}catch(g){E(g)}var p=_;p.j(u),p.h<100&&(p.h++,u.next=p.g,p.g=u)}D=!1}function P(){this.u=this.u,this.C=this.C}P.prototype.u=!1,P.prototype.dispose=function(){this.u||(this.u=!0,this.N())},P.prototype[Symbol.dispose]=function(){this.dispose()},P.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function R(u,p){this.type=u,this.g=this.target=p,this.defaultPrevented=!1}R.prototype.h=function(){this.defaultPrevented=!0};var $=function(){if(!o.addEventListener||!Object.defineProperty)return!1;var u=!1,p=Object.defineProperty({},"passive",{get:function(){u=!0}});try{const g=()=>{};o.addEventListener("test",g,p),o.removeEventListener("test",g,p)}catch{}return u}();function C(u){return/^[\s\xa0]*$/.test(u)}function G(u,p){R.call(this,u?u.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,u&&this.init(u,p)}f(G,R),G.prototype.init=function(u,p){const g=this.type=u.type,b=u.changedTouches&&u.changedTouches.length?u.changedTouches[0]:null;this.target=u.target||u.srcElement,this.g=p,p=u.relatedTarget,p||(g=="mouseover"?p=u.fromElement:g=="mouseout"&&(p=u.toElement)),this.relatedTarget=p,b?(this.clientX=b.clientX!==void 0?b.clientX:b.pageX,this.clientY=b.clientY!==void 0?b.clientY:b.pageY,this.screenX=b.screenX||0,this.screenY=b.screenY||0):(this.clientX=u.clientX!==void 0?u.clientX:u.pageX,this.clientY=u.clientY!==void 0?u.clientY:u.pageY,this.screenX=u.screenX||0,this.screenY=u.screenY||0),this.button=u.button,this.key=u.key||"",this.ctrlKey=u.ctrlKey,this.altKey=u.altKey,this.shiftKey=u.shiftKey,this.metaKey=u.metaKey,this.pointerId=u.pointerId||0,this.pointerType=u.pointerType,this.state=u.state,this.i=u,u.defaultPrevented&&G.Z.h.call(this)},G.prototype.h=function(){G.Z.h.call(this);const u=this.i;u.preventDefault?u.preventDefault():u.returnValue=!1};var se="closure_listenable_"+(Math.random()*1e6|0),le=0;function $e(u,p,g,b,L){this.listener=u,this.proxy=null,this.src=p,this.type=g,this.capture=!!b,this.ha=L,this.key=++le,this.da=this.fa=!1}function q(u){u.da=!0,u.listener=null,u.proxy=null,u.src=null,u.ha=null}function ee(u,p,g){for(const b in u)p.call(g,u[b],b,u)}function ae(u,p){for(const g in u)p.call(void 0,u[g],g,u)}function ve(u){const p={};for(const g in u)p[g]=u[g];return p}const ue="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function He(u,p){let g,b;for(let L=1;L<arguments.length;L++){b=arguments[L];for(g in b)u[g]=b[g];for(let F=0;F<ue.length;F++)g=ue[F],Object.prototype.hasOwnProperty.call(b,g)&&(u[g]=b[g])}}function Ae(u){this.src=u,this.g={},this.h=0}Ae.prototype.add=function(u,p,g,b,L){const F=u.toString();u=this.g[F],u||(u=this.g[F]=[],this.h++);const X=V(u,p,b,L);return X>-1?(p=u[X],g||(p.fa=!1)):(p=new $e(p,this.src,F,!!b,L),p.fa=g,u.push(p)),p};function Be(u,p){const g=p.type;if(g in u.g){var b=u.g[g],L=Array.prototype.indexOf.call(b,p,void 0),F;(F=L>=0)&&Array.prototype.splice.call(b,L,1),F&&(q(p),u.g[g].length==0&&(delete u.g[g],u.h--))}}function V(u,p,g,b){for(let L=0;L<u.length;++L){const F=u[L];if(!F.da&&F.listener==p&&F.capture==!!g&&F.ha==b)return L}return-1}var he="closure_lm_"+(Math.random()*1e6|0),_e={};function ft(u,p,g,b,L){if(Array.isArray(p)){for(let F=0;F<p.length;F++)ft(u,p[F],g,b,L);return null}return g=ze(g),u&&u[se]?u.J(p,g,a(b)?!!b.capture:!1,L):Q(u,p,g,!1,b,L)}function Q(u,p,g,b,L,F){if(!p)throw Error("Invalid event type");const X=a(L)?!!L.capture:!!L;let we=qt(u);if(we||(u[he]=we=new Ae(u)),g=we.add(p,g,b,X,F),g.proxy)return g;if(b=z(),g.proxy=b,b.src=u,b.listener=g,u.addEventListener)$||(L=X),L===void 0&&(L=!1),u.addEventListener(p.toString(),b,L);else if(u.attachEvent)u.attachEvent(Ge(p.toString()),b);else if(u.addListener&&u.removeListener)u.addListener(b);else throw Error("addEventListener and attachEvent are unavailable.");return g}function z(){function u(g){return p.call(u.src,u.listener,g)}const p=jt;return u}function W(u,p,g,b,L){if(Array.isArray(p))for(var F=0;F<p.length;F++)W(u,p[F],g,b,L);else b=a(b)?!!b.capture:!!b,g=ze(g),u&&u[se]?(u=u.i,F=String(p).toString(),F in u.g&&(p=u.g[F],g=V(p,g,b,L),g>-1&&(q(p[g]),Array.prototype.splice.call(p,g,1),p.length==0&&(delete u.g[F],u.h--)))):u&&(u=qt(u))&&(p=u.g[p.toString()],u=-1,p&&(u=V(p,g,b,L)),(g=u>-1?p[u]:null)&&ge(g))}function ge(u){if(typeof u!="number"&&u&&!u.da){var p=u.src;if(p&&p[se])Be(p.i,u);else{var g=u.type,b=u.proxy;p.removeEventListener?p.removeEventListener(g,b,u.capture):p.detachEvent?p.detachEvent(Ge(g),b):p.addListener&&p.removeListener&&p.removeListener(b),(g=qt(p))?(Be(g,u),g.h==0&&(g.src=null,p[he]=null)):q(u)}}}function Ge(u){return u in _e?_e[u]:_e[u]="on"+u}function jt(u,p){if(u.da)u=!0;else{p=new G(p,this);const g=u.listener,b=u.ha||u.src;u.fa&&ge(u),u=g.call(b,p)}return u}function qt(u){return u=u[he],u instanceof Ae?u:null}var Me="__closure_events_fn_"+(Math.random()*1e9>>>0);function ze(u){return typeof u=="function"?u:(u[Me]||(u[Me]=function(p){return u.handleEvent(p)}),u[Me])}function je(){P.call(this),this.i=new Ae(this),this.M=this,this.G=null}f(je,P),je.prototype[se]=!0,je.prototype.removeEventListener=function(u,p,g,b){W(this,u,p,g,b)};function xt(u,p){var g,b=u.G;if(b)for(g=[];b;b=b.G)g.push(b);if(u=u.M,b=p.type||p,typeof p=="string")p=new R(p,u);else if(p instanceof R)p.target=p.target||u;else{var L=p;p=new R(b,u),He(p,L)}L=!0;let F,X;if(g)for(X=g.length-1;X>=0;X--)F=p.g=g[X],L=Ni(F,b,!0,p)&&L;if(F=p.g=u,L=Ni(F,b,!0,p)&&L,L=Ni(F,b,!1,p)&&L,g)for(X=0;X<g.length;X++)F=p.g=g[X],L=Ni(F,b,!1,p)&&L}je.prototype.N=function(){if(je.Z.N.call(this),this.i){var u=this.i;for(const p in u.g){const g=u.g[p];for(let b=0;b<g.length;b++)q(g[b]);delete u.g[p],u.h--}}this.G=null},je.prototype.J=function(u,p,g,b){return this.i.add(String(u),p,!1,g,b)},je.prototype.K=function(u,p,g,b){return this.i.add(String(u),p,!0,g,b)};function Ni(u,p,g,b){if(p=u.i.g[String(p)],!p)return!0;p=p.concat();let L=!0;for(let F=0;F<p.length;++F){const X=p[F];if(X&&!X.da&&X.capture==g){const we=X.listener,At=X.ha||X.src;X.fa&&Be(u.i,X),L=we.call(At,b)!==!1&&L}}return L&&!b.defaultPrevented}function qu(u,p){if(typeof u!="function")if(u&&typeof u.handleEvent=="function")u=d(u.handleEvent,u);else throw Error("Invalid listener argument");return Number(p)>2147483647?-1:o.setTimeout(u,p||0)}function bl(u){u.g=qu(()=>{u.g=null,u.i&&(u.i=!1,bl(u))},u.l);const p=u.h;u.h=null,u.m.apply(null,p)}class Lp extends P{constructor(p,g){super(),this.m=p,this.l=g,this.h=null,this.i=!1,this.g=null}j(p){this.h=arguments,this.g?this.i=!0:bl(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function ws(u){P.call(this),this.h=u,this.g={}}f(ws,P);var Pl=[];function Ku(u){ee(u.g,function(p,g){this.g.hasOwnProperty(g)&&ge(p)},u),u.g={}}ws.prototype.N=function(){ws.Z.N.call(this),Ku(this)},ws.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Cl=o.JSON.stringify,Fp=o.JSON.parse,zp=class{stringify(u){return o.JSON.stringify(u,void 0)}parse(u){return o.JSON.parse(u,void 0)}};function Qu(){}function Vo(){}var $i={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function Is(){R.call(this,"d")}f(Is,R);function vr(){R.call(this,"c")}f(vr,R);var _r={},Zn=null;function Es(){return Zn=Zn||new je}_r.Ia="serverreachability";function Rl(u){R.call(this,_r.Ia,u)}f(Rl,R);function Mi(u){const p=Es();xt(p,new Rl(p))}_r.STAT_EVENT="statevent";function U(u,p){R.call(this,_r.STAT_EVENT,u),this.stat=p}f(U,R);function J(u){const p=Es();xt(p,new U(p,u))}_r.Ja="timingevent";function me(u,p){R.call(this,_r.Ja,u),this.size=p}f(me,R);function Pe(u,p){if(typeof u!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){u()},p)}function Tn(){this.g=!0}Tn.prototype.ua=function(){this.g=!1};function Ts(u,p,g,b,L,F){u.info(function(){if(u.g)if(F){var X="",we=F.split("&");for(let We=0;We<we.length;We++){var At=we[We].split("=");if(At.length>1){const Dt=At[0];At=At[1];const Ir=Dt.split("_");X=Ir.length>=2&&Ir[1]=="type"?X+(Dt+"="+At+"&"):X+(Dt+"=redacted&")}}}else X=null;else X=F;return"XMLHTTP REQ ("+b+") [attempt "+L+"]: "+p+`
`+g+`
`+X})}function rk(u,p,g,b,L,F,X){u.info(function(){return"XMLHTTP RESP ("+b+") [ attempt "+L+"]: "+p+`
`+g+`
`+F+" "+X})}function Oo(u,p,g,b){u.info(function(){return"XMLHTTP TEXT ("+p+"): "+ik(u,g)+(b?" "+b:"")})}function sk(u,p){u.info(function(){return"TIMEOUT: "+p})}Tn.prototype.info=function(){};function ik(u,p){if(!u.g)return p;if(!p)return null;try{const F=JSON.parse(p);if(F){for(u=0;u<F.length;u++)if(Array.isArray(F[u])){var g=F[u];if(!(g.length<2)){var b=g[1];if(Array.isArray(b)&&!(b.length<1)){var L=b[0];if(L!="noop"&&L!="stop"&&L!="close")for(let X=1;X<b.length;X++)b[X]=""}}}}return Cl(F)}catch{return p}}var Yu={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},B0={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},G0;function Up(){}f(Up,Qu),Up.prototype.g=function(){return new XMLHttpRequest},G0=new Up;function kl(u){return encodeURIComponent(String(u))}function ok(u){var p=1;u=u.split(":");const g=[];for(;p>0&&u.length;)g.push(u.shift()),p--;return u.length&&g.push(u.join(":")),g}function Ss(u,p,g,b){this.j=u,this.i=p,this.l=g,this.S=b||1,this.V=new ws(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new W0}function W0(){this.i=null,this.g="",this.h=!1}var H0={},Bp={};function Gp(u,p,g){u.M=1,u.A=Xu(wr(p)),u.u=g,u.R=!0,q0(u,null)}function q0(u,p){u.F=Date.now(),Ju(u),u.B=wr(u.A);var g=u.B,b=u.S;Array.isArray(b)||(b=[String(b)]),o_(g.i,"t",b),u.C=0,g=u.j.L,u.h=new W0,u.g=T_(u.j,g?p:null,!u.u),u.P>0&&(u.O=new Lp(d(u.Y,u,u.g),u.P)),p=u.V,g=u.g,b=u.ba;var L="readystatechange";Array.isArray(L)||(L&&(Pl[0]=L.toString()),L=Pl);for(let F=0;F<L.length;F++){const X=ft(g,L[F],b||p.handleEvent,!1,p.h||p);if(!X)break;p.g[X.key]=X}p=u.J?ve(u.J):{},u.u?(u.v||(u.v="POST"),p["Content-Type"]="application/x-www-form-urlencoded",u.g.ea(u.B,u.v,u.u,p)):(u.v="GET",u.g.ea(u.B,u.v,null,p)),Mi(),Ts(u.i,u.v,u.B,u.l,u.S,u.u)}Ss.prototype.ba=function(u){u=u.target;const p=this.O;p&&Ps(u)==3?p.j():this.Y(u)},Ss.prototype.Y=function(u){try{if(u==this.g)e:{const we=Ps(this.g),At=this.g.ya(),We=this.g.ca();if(!(we<3)&&(we!=3||this.g&&(this.h.h||this.g.la()||f_(this.g)))){this.K||we!=4||At==7||(At==8||We<=0?Mi(3):Mi(2)),Wp(this);var p=this.g.ca();this.X=p;var g=ak(this);if(this.o=p==200,rk(this.i,this.v,this.B,this.l,this.S,we,p),this.o){if(this.U&&!this.L){t:{if(this.g){var b,L=this.g;if((b=L.g?L.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!C(b)){var F=b;break t}}F=null}if(u=F)Oo(this.i,this.l,u,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Hp(this,u);else{this.o=!1,this.m=3,J(12),Vi(this),jl(this);break e}}if(this.R){u=!0;let Dt;for(;!this.K&&this.C<g.length;)if(Dt=lk(this,g),Dt==Bp){we==4&&(this.m=4,J(14),u=!1),Oo(this.i,this.l,null,"[Incomplete Response]");break}else if(Dt==H0){this.m=4,J(15),Oo(this.i,this.l,g,"[Invalid Chunk]"),u=!1;break}else Oo(this.i,this.l,Dt,null),Hp(this,Dt);if(K0(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),we!=4||g.length!=0||this.h.h||(this.m=1,J(16),u=!1),this.o=this.o&&u,!u)Oo(this.i,this.l,g,"[Invalid Chunked Response]"),Vi(this),jl(this);else if(g.length>0&&!this.W){this.W=!0;var X=this.j;X.g==this&&X.aa&&!X.P&&(X.j.info("Great, no buffering proxy detected. Bytes received: "+g.length),em(X),X.P=!0,J(11))}}else Oo(this.i,this.l,g,null),Hp(this,g);we==4&&Vi(this),this.o&&!this.K&&(we==4?__(this.j,this):(this.o=!1,Ju(this)))}else Ik(this.g),p==400&&g.indexOf("Unknown SID")>0?(this.m=3,J(12)):(this.m=0,J(13)),Vi(this),jl(this)}}}catch{}finally{}};function ak(u){if(!K0(u))return u.g.la();const p=f_(u.g);if(p==="")return"";let g="";const b=p.length,L=Ps(u.g)==4;if(!u.h.i){if(typeof TextDecoder>"u")return Vi(u),jl(u),"";u.h.i=new o.TextDecoder}for(let F=0;F<b;F++)u.h.h=!0,g+=u.h.i.decode(p[F],{stream:!(L&&F==b-1)});return p.length=0,u.h.g+=g,u.C=0,u.h.g}function K0(u){return u.g?u.v=="GET"&&u.M!=2&&u.j.Aa:!1}function lk(u,p){var g=u.C,b=p.indexOf(`
`,g);return b==-1?Bp:(g=Number(p.substring(g,b)),isNaN(g)?H0:(b+=1,b+g>p.length?Bp:(p=p.slice(b,b+g),u.C=b+g,p)))}Ss.prototype.cancel=function(){this.K=!0,Vi(this)};function Ju(u){u.T=Date.now()+u.H,Q0(u,u.H)}function Q0(u,p){if(u.D!=null)throw Error("WatchDog timer not null");u.D=Pe(d(u.aa,u),p)}function Wp(u){u.D&&(o.clearTimeout(u.D),u.D=null)}Ss.prototype.aa=function(){this.D=null;const u=Date.now();u-this.T>=0?(sk(this.i,this.B),this.M!=2&&(Mi(),J(17)),Vi(this),this.m=2,jl(this)):Q0(this,this.T-u)};function jl(u){u.j.I==0||u.K||__(u.j,u)}function Vi(u){Wp(u);var p=u.O;p&&typeof p.dispose=="function"&&p.dispose(),u.O=null,Ku(u.V),u.g&&(p=u.g,u.g=null,p.abort(),p.dispose())}function Hp(u,p){try{var g=u.j;if(g.I!=0&&(g.g==u||qp(g.h,u))){if(!u.L&&qp(g.h,u)&&g.I==3){try{var b=g.Ba.g.parse(p)}catch{b=null}if(Array.isArray(b)&&b.length==3){var L=b;if(L[0]==0){e:if(!g.v){if(g.g)if(g.g.F+3e3<u.F)rd(g),td(g);else break e;Zp(g),J(18)}}else g.xa=L[1],0<g.xa-g.K&&L[2]<37500&&g.F&&g.A==0&&!g.C&&(g.C=Pe(d(g.Va,g),6e3));X0(g.h)<=1&&g.ta&&(g.ta=void 0)}else Li(g,11)}else if((u.L||g.g==u)&&rd(g),!C(p))for(L=g.Ba.g.parse(p),p=0;p<L.length;p++){let We=L[p];const Dt=We[0];if(!(Dt<=g.K))if(g.K=Dt,We=We[1],g.I==2)if(We[0]=="c"){g.M=We[1],g.ba=We[2];const Ir=We[3];Ir!=null&&(g.ka=Ir,g.j.info("VER="+g.ka));const Fi=We[4];Fi!=null&&(g.za=Fi,g.j.info("SVER="+g.za));const Cs=We[5];Cs!=null&&typeof Cs=="number"&&Cs>0&&(b=1.5*Cs,g.O=b,g.j.info("backChannelRequestTimeoutMs_="+b)),b=g;const Rs=u.g;if(Rs){const id=Rs.g?Rs.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(id){var F=b.h;F.g||id.indexOf("spdy")==-1&&id.indexOf("quic")==-1&&id.indexOf("h2")==-1||(F.j=F.l,F.g=new Set,F.h&&(Kp(F,F.h),F.h=null))}if(b.G){const tm=Rs.g?Rs.g.getResponseHeader("X-HTTP-Session-Id"):null;tm&&(b.wa=tm,Qe(b.J,b.G,tm))}}g.I=3,g.l&&g.l.ra(),g.aa&&(g.T=Date.now()-u.F,g.j.info("Handshake RTT: "+g.T+"ms")),b=g;var X=u;if(b.na=E_(b,b.L?b.ba:null,b.W),X.L){Z0(b.h,X);var we=X,At=b.O;At&&(we.H=At),we.D&&(Wp(we),Ju(we)),b.g=X}else x_(b);g.i.length>0&&nd(g)}else We[0]!="stop"&&We[0]!="close"||Li(g,7);else g.I==3&&(We[0]=="stop"||We[0]=="close"?We[0]=="stop"?Li(g,7):Xp(g):We[0]!="noop"&&g.l&&g.l.qa(We),g.A=0)}}Mi(4)}catch{}}var ck=class{constructor(u,p){this.g=u,this.map=p}};function Y0(u){this.l=u||10,o.PerformanceNavigationTiming?(u=o.performance.getEntriesByType("navigation"),u=u.length>0&&(u[0].nextHopProtocol=="hq"||u[0].nextHopProtocol=="h2")):u=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=u?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function J0(u){return u.h?!0:u.g?u.g.size>=u.j:!1}function X0(u){return u.h?1:u.g?u.g.size:0}function qp(u,p){return u.h?u.h==p:u.g?u.g.has(p):!1}function Kp(u,p){u.g?u.g.add(p):u.h=p}function Z0(u,p){u.h&&u.h==p?u.h=null:u.g&&u.g.has(p)&&u.g.delete(p)}Y0.prototype.cancel=function(){if(this.i=e_(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const u of this.g.values())u.cancel();this.g.clear()}};function e_(u){if(u.h!=null)return u.i.concat(u.h.G);if(u.g!=null&&u.g.size!==0){let p=u.i;for(const g of u.g.values())p=p.concat(g.G);return p}return w(u.i)}var t_=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function uk(u,p){if(u){u=u.split("&");for(let g=0;g<u.length;g++){const b=u[g].indexOf("=");let L,F=null;b>=0?(L=u[g].substring(0,b),F=u[g].substring(b+1)):L=u[g],p(L,F?decodeURIComponent(F.replace(/\+/g," ")):"")}}}function As(u){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let p;u instanceof As?(this.l=u.l,Dl(this,u.j),this.o=u.o,this.g=u.g,Nl(this,u.u),this.h=u.h,Qp(this,a_(u.i)),this.m=u.m):u&&(p=String(u).match(t_))?(this.l=!1,Dl(this,p[1]||"",!0),this.o=$l(p[2]||""),this.g=$l(p[3]||"",!0),Nl(this,p[4]),this.h=$l(p[5]||"",!0),Qp(this,p[6]||"",!0),this.m=$l(p[7]||"")):(this.l=!1,this.i=new Vl(null,this.l))}As.prototype.toString=function(){const u=[];var p=this.j;p&&u.push(Ml(p,n_,!0),":");var g=this.g;return(g||p=="file")&&(u.push("//"),(p=this.o)&&u.push(Ml(p,n_,!0),"@"),u.push(kl(g).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),g=this.u,g!=null&&u.push(":",String(g))),(g=this.h)&&(this.g&&g.charAt(0)!="/"&&u.push("/"),u.push(Ml(g,g.charAt(0)=="/"?fk:hk,!0))),(g=this.i.toString())&&u.push("?",g),(g=this.m)&&u.push("#",Ml(g,mk)),u.join("")},As.prototype.resolve=function(u){const p=wr(this);let g=!!u.j;g?Dl(p,u.j):g=!!u.o,g?p.o=u.o:g=!!u.g,g?p.g=u.g:g=u.u!=null;var b=u.h;if(g)Nl(p,u.u);else if(g=!!u.h){if(b.charAt(0)!="/")if(this.g&&!this.h)b="/"+b;else{var L=p.h.lastIndexOf("/");L!=-1&&(b=p.h.slice(0,L+1)+b)}if(L=b,L==".."||L==".")b="";else if(L.indexOf("./")!=-1||L.indexOf("/.")!=-1){b=L.lastIndexOf("/",0)==0,L=L.split("/");const F=[];for(let X=0;X<L.length;){const we=L[X++];we=="."?b&&X==L.length&&F.push(""):we==".."?((F.length>1||F.length==1&&F[0]!="")&&F.pop(),b&&X==L.length&&F.push("")):(F.push(we),b=!0)}b=F.join("/")}else b=L}return g?p.h=b:g=u.i.toString()!=="",g?Qp(p,a_(u.i)):g=!!u.m,g&&(p.m=u.m),p};function wr(u){return new As(u)}function Dl(u,p,g){u.j=g?$l(p,!0):p,u.j&&(u.j=u.j.replace(/:$/,""))}function Nl(u,p){if(p){if(p=Number(p),isNaN(p)||p<0)throw Error("Bad port number "+p);u.u=p}else u.u=null}function Qp(u,p,g){p instanceof Vl?(u.i=p,gk(u.i,u.l)):(g||(p=Ml(p,pk)),u.i=new Vl(p,u.l))}function Qe(u,p,g){u.i.set(p,g)}function Xu(u){return Qe(u,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),u}function $l(u,p){return u?p?decodeURI(u.replace(/%25/g,"%2525")):decodeURIComponent(u):""}function Ml(u,p,g){return typeof u=="string"?(u=encodeURI(u).replace(p,dk),g&&(u=u.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),u):null}function dk(u){return u=u.charCodeAt(0),"%"+(u>>4&15).toString(16)+(u&15).toString(16)}var n_=/[#\/\?@]/g,hk=/[#\?:]/g,fk=/[#\?]/g,pk=/[#\?@]/g,mk=/#/g;function Vl(u,p){this.h=this.g=null,this.i=u||null,this.j=!!p}function Oi(u){u.g||(u.g=new Map,u.h=0,u.i&&uk(u.i,function(p,g){u.add(decodeURIComponent(p.replace(/\+/g," ")),g)}))}t=Vl.prototype,t.add=function(u,p){Oi(this),this.i=null,u=Lo(this,u);let g=this.g.get(u);return g||this.g.set(u,g=[]),g.push(p),this.h+=1,this};function r_(u,p){Oi(u),p=Lo(u,p),u.g.has(p)&&(u.i=null,u.h-=u.g.get(p).length,u.g.delete(p))}function s_(u,p){return Oi(u),p=Lo(u,p),u.g.has(p)}t.forEach=function(u,p){Oi(this),this.g.forEach(function(g,b){g.forEach(function(L){u.call(p,L,b,this)},this)},this)};function i_(u,p){Oi(u);let g=[];if(typeof p=="string")s_(u,p)&&(g=g.concat(u.g.get(Lo(u,p))));else for(u=Array.from(u.g.values()),p=0;p<u.length;p++)g=g.concat(u[p]);return g}t.set=function(u,p){return Oi(this),this.i=null,u=Lo(this,u),s_(this,u)&&(this.h-=this.g.get(u).length),this.g.set(u,[p]),this.h+=1,this},t.get=function(u,p){return u?(u=i_(this,u),u.length>0?String(u[0]):p):p};function o_(u,p,g){r_(u,p),g.length>0&&(u.i=null,u.g.set(Lo(u,p),w(g)),u.h+=g.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const u=[],p=Array.from(this.g.keys());for(let b=0;b<p.length;b++){var g=p[b];const L=kl(g);g=i_(this,g);for(let F=0;F<g.length;F++){let X=L;g[F]!==""&&(X+="="+kl(g[F])),u.push(X)}}return this.i=u.join("&")};function a_(u){const p=new Vl;return p.i=u.i,u.g&&(p.g=new Map(u.g),p.h=u.h),p}function Lo(u,p){return p=String(p),u.j&&(p=p.toLowerCase()),p}function gk(u,p){p&&!u.j&&(Oi(u),u.i=null,u.g.forEach(function(g,b){const L=b.toLowerCase();b!=L&&(r_(this,b),o_(this,L,g))},u)),u.j=p}function yk(u,p){const g=new Tn;if(o.Image){const b=new Image;b.onload=h(bs,g,"TestLoadImage: loaded",!0,p,b),b.onerror=h(bs,g,"TestLoadImage: error",!1,p,b),b.onabort=h(bs,g,"TestLoadImage: abort",!1,p,b),b.ontimeout=h(bs,g,"TestLoadImage: timeout",!1,p,b),o.setTimeout(function(){b.ontimeout&&b.ontimeout()},1e4),b.src=u}else p(!1)}function xk(u,p){const g=new Tn,b=new AbortController,L=setTimeout(()=>{b.abort(),bs(g,"TestPingServer: timeout",!1,p)},1e4);fetch(u,{signal:b.signal}).then(F=>{clearTimeout(L),F.ok?bs(g,"TestPingServer: ok",!0,p):bs(g,"TestPingServer: server error",!1,p)}).catch(()=>{clearTimeout(L),bs(g,"TestPingServer: error",!1,p)})}function bs(u,p,g,b,L){try{L&&(L.onload=null,L.onerror=null,L.onabort=null,L.ontimeout=null),b(g)}catch{}}function vk(){this.g=new zp}function Yp(u){this.i=u.Sb||null,this.h=u.ab||!1}f(Yp,Qu),Yp.prototype.g=function(){return new Zu(this.i,this.h)};function Zu(u,p){je.call(this),this.H=u,this.o=p,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}f(Zu,je),t=Zu.prototype,t.open=function(u,p){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=u,this.D=p,this.readyState=1,Ll(this)},t.send=function(u){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const p={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};u&&(p.body=u),(this.H||o).fetch(new Request(this.D,p)).then(this.Pa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ol(this)),this.readyState=0},t.Pa=function(u){if(this.g&&(this.l=u,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=u.headers,this.readyState=2,Ll(this)),this.g&&(this.readyState=3,Ll(this),this.g)))if(this.responseType==="arraybuffer")u.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in u){if(this.j=u.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;l_(this)}else u.text().then(this.Oa.bind(this),this.ga.bind(this))};function l_(u){u.j.read().then(u.Ma.bind(u)).catch(u.ga.bind(u))}t.Ma=function(u){if(this.g){if(this.o&&u.value)this.response.push(u.value);else if(!this.o){var p=u.value?u.value:new Uint8Array(0);(p=this.B.decode(p,{stream:!u.done}))&&(this.response=this.responseText+=p)}u.done?Ol(this):Ll(this),this.readyState==3&&l_(this)}},t.Oa=function(u){this.g&&(this.response=this.responseText=u,Ol(this))},t.Na=function(u){this.g&&(this.response=u,Ol(this))},t.ga=function(){this.g&&Ol(this)};function Ol(u){u.readyState=4,u.l=null,u.j=null,u.B=null,Ll(u)}t.setRequestHeader=function(u,p){this.A.append(u,p)},t.getResponseHeader=function(u){return this.h&&this.h.get(u.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const u=[],p=this.h.entries();for(var g=p.next();!g.done;)g=g.value,u.push(g[0]+": "+g[1]),g=p.next();return u.join(`\r
`)};function Ll(u){u.onreadystatechange&&u.onreadystatechange.call(u)}Object.defineProperty(Zu.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(u){this.m=u?"include":"same-origin"}});function c_(u){let p="";return ee(u,function(g,b){p+=b,p+=":",p+=g,p+=`\r
`}),p}function Jp(u,p,g){e:{for(b in g){var b=!1;break e}b=!0}b||(g=c_(g),typeof u=="string"?g!=null&&kl(g):Qe(u,p,g))}function ut(u){je.call(this),this.headers=new Map,this.L=u||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}f(ut,je);var _k=/^https?$/i,wk=["POST","PUT"];t=ut.prototype,t.Fa=function(u){this.H=u},t.ea=function(u,p,g,b){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+u);p=p?p.toUpperCase():"GET",this.D=u,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():G0.g(),this.g.onreadystatechange=m(d(this.Ca,this));try{this.B=!0,this.g.open(p,String(u),!0),this.B=!1}catch(F){u_(this,F);return}if(u=g||"",g=new Map(this.headers),b)if(Object.getPrototypeOf(b)===Object.prototype)for(var L in b)g.set(L,b[L]);else if(typeof b.keys=="function"&&typeof b.get=="function")for(const F of b.keys())g.set(F,b.get(F));else throw Error("Unknown input type for opt_headers: "+String(b));b=Array.from(g.keys()).find(F=>F.toLowerCase()=="content-type"),L=o.FormData&&u instanceof o.FormData,!(Array.prototype.indexOf.call(wk,p,void 0)>=0)||b||L||g.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[F,X]of g)this.g.setRequestHeader(F,X);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(u),this.v=!1}catch(F){u_(this,F)}};function u_(u,p){u.h=!1,u.g&&(u.j=!0,u.g.abort(),u.j=!1),u.l=p,u.o=5,d_(u),ed(u)}function d_(u){u.A||(u.A=!0,xt(u,"complete"),xt(u,"error"))}t.abort=function(u){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=u||7,xt(this,"complete"),xt(this,"abort"),ed(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),ed(this,!0)),ut.Z.N.call(this)},t.Ca=function(){this.u||(this.B||this.v||this.j?h_(this):this.Xa())},t.Xa=function(){h_(this)};function h_(u){if(u.h&&typeof i<"u"){if(u.v&&Ps(u)==4)setTimeout(u.Ca.bind(u),0);else if(xt(u,"readystatechange"),Ps(u)==4){u.h=!1;try{const F=u.ca();e:switch(F){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var p=!0;break e;default:p=!1}var g;if(!(g=p)){var b;if(b=F===0){let X=String(u.D).match(t_)[1]||null;!X&&o.self&&o.self.location&&(X=o.self.location.protocol.slice(0,-1)),b=!_k.test(X?X.toLowerCase():"")}g=b}if(g)xt(u,"complete"),xt(u,"success");else{u.o=6;try{var L=Ps(u)>2?u.g.statusText:""}catch{L=""}u.l=L+" ["+u.ca()+"]",d_(u)}}finally{ed(u)}}}}function ed(u,p){if(u.g){u.m&&(clearTimeout(u.m),u.m=null);const g=u.g;u.g=null,p||xt(u,"ready");try{g.onreadystatechange=null}catch{}}}t.isActive=function(){return!!this.g};function Ps(u){return u.g?u.g.readyState:0}t.ca=function(){try{return Ps(this)>2?this.g.status:-1}catch{return-1}},t.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.La=function(u){if(this.g){var p=this.g.responseText;return u&&p.indexOf(u)==0&&(p=p.substring(u.length)),Fp(p)}};function f_(u){try{if(!u.g)return null;if("response"in u.g)return u.g.response;switch(u.F){case"":case"text":return u.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in u.g)return u.g.mozResponseArrayBuffer}return null}catch{return null}}function Ik(u){const p={};u=(u.g&&Ps(u)>=2&&u.g.getAllResponseHeaders()||"").split(`\r
`);for(let b=0;b<u.length;b++){if(C(u[b]))continue;var g=ok(u[b]);const L=g[0];if(g=g[1],typeof g!="string")continue;g=g.trim();const F=p[L]||[];p[L]=F,F.push(g)}ae(p,function(b){return b.join(", ")})}t.ya=function(){return this.o},t.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function Fl(u,p,g){return g&&g.internalChannelParams&&g.internalChannelParams[u]||p}function p_(u){this.za=0,this.i=[],this.j=new Tn,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=Fl("failFast",!1,u),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=Fl("baseRetryDelayMs",5e3,u),this.Za=Fl("retryDelaySeedMs",1e4,u),this.Ta=Fl("forwardChannelMaxRetries",2,u),this.va=Fl("forwardChannelRequestTimeoutMs",2e4,u),this.ma=u&&u.xmlHttpFactory||void 0,this.Ua=u&&u.Rb||void 0,this.Aa=u&&u.useFetchStreams||!1,this.O=void 0,this.L=u&&u.supportsCrossDomainXhr||!1,this.M="",this.h=new Y0(u&&u.concurrentRequestLimit),this.Ba=new vk,this.S=u&&u.fastHandshake||!1,this.R=u&&u.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=u&&u.Pb||!1,u&&u.ua&&this.j.ua(),u&&u.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&u&&u.detectBufferingProxy||!1,this.ia=void 0,u&&u.longPollingTimeout&&u.longPollingTimeout>0&&(this.ia=u.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}t=p_.prototype,t.ka=8,t.I=1,t.connect=function(u,p,g,b){J(0),this.W=u,this.H=p||{},g&&b!==void 0&&(this.H.OSID=g,this.H.OAID=b),this.F=this.X,this.J=E_(this,null,this.W),nd(this)};function Xp(u){if(m_(u),u.I==3){var p=u.V++,g=wr(u.J);if(Qe(g,"SID",u.M),Qe(g,"RID",p),Qe(g,"TYPE","terminate"),zl(u,g),p=new Ss(u,u.j,p),p.M=2,p.A=Xu(wr(g)),g=!1,o.navigator&&o.navigator.sendBeacon)try{g=o.navigator.sendBeacon(p.A.toString(),"")}catch{}!g&&o.Image&&(new Image().src=p.A,g=!0),g||(p.g=T_(p.j,null),p.g.ea(p.A)),p.F=Date.now(),Ju(p)}I_(u)}function td(u){u.g&&(em(u),u.g.cancel(),u.g=null)}function m_(u){td(u),u.v&&(o.clearTimeout(u.v),u.v=null),rd(u),u.h.cancel(),u.m&&(typeof u.m=="number"&&o.clearTimeout(u.m),u.m=null)}function nd(u){if(!J0(u.h)&&!u.m){u.m=!0;var p=u.Ea;N||x(),D||(N(),D=!0),T.add(p,u),u.D=0}}function Ek(u,p){return X0(u.h)>=u.h.j-(u.m?1:0)?!1:u.m?(u.i=p.G.concat(u.i),!0):u.I==1||u.I==2||u.D>=(u.Sa?0:u.Ta)?!1:(u.m=Pe(d(u.Ea,u,p),w_(u,u.D)),u.D++,!0)}t.Ea=function(u){if(this.m)if(this.m=null,this.I==1){if(!u){this.V=Math.floor(Math.random()*1e5),u=this.V++;const L=new Ss(this,this.j,u);let F=this.o;if(this.U&&(F?(F=ve(F),He(F,this.U)):F=this.U),this.u!==null||this.R||(L.J=F,F=null),this.S)e:{for(var p=0,g=0;g<this.i.length;g++){t:{var b=this.i[g];if("__data__"in b.map&&(b=b.map.__data__,typeof b=="string")){b=b.length;break t}b=void 0}if(b===void 0)break;if(p+=b,p>4096){p=g;break e}if(p===4096||g===this.i.length-1){p=g+1;break e}}p=1e3}else p=1e3;p=y_(this,L,p),g=wr(this.J),Qe(g,"RID",u),Qe(g,"CVER",22),this.G&&Qe(g,"X-HTTP-Session-Id",this.G),zl(this,g),F&&(this.R?p="headers="+kl(c_(F))+"&"+p:this.u&&Jp(g,this.u,F)),Kp(this.h,L),this.Ra&&Qe(g,"TYPE","init"),this.S?(Qe(g,"$req",p),Qe(g,"SID","null"),L.U=!0,Gp(L,g,null)):Gp(L,g,p),this.I=2}}else this.I==3&&(u?g_(this,u):this.i.length==0||J0(this.h)||g_(this))};function g_(u,p){var g;p?g=p.l:g=u.V++;const b=wr(u.J);Qe(b,"SID",u.M),Qe(b,"RID",g),Qe(b,"AID",u.K),zl(u,b),u.u&&u.o&&Jp(b,u.u,u.o),g=new Ss(u,u.j,g,u.D+1),u.u===null&&(g.J=u.o),p&&(u.i=p.G.concat(u.i)),p=y_(u,g,1e3),g.H=Math.round(u.va*.5)+Math.round(u.va*.5*Math.random()),Kp(u.h,g),Gp(g,b,p)}function zl(u,p){u.H&&ee(u.H,function(g,b){Qe(p,b,g)}),u.l&&ee({},function(g,b){Qe(p,b,g)})}function y_(u,p,g){g=Math.min(u.i.length,g);const b=u.l?d(u.l.Ka,u.l,u):null;e:{var L=u.i;let we=-1;for(;;){const At=["count="+g];we==-1?g>0?(we=L[0].g,At.push("ofs="+we)):we=0:At.push("ofs="+we);let We=!0;for(let Dt=0;Dt<g;Dt++){var F=L[Dt].g;const Ir=L[Dt].map;if(F-=we,F<0)we=Math.max(0,L[Dt].g-100),We=!1;else try{F="req"+F+"_"||"";try{var X=Ir instanceof Map?Ir:Object.entries(Ir);for(const[Fi,Cs]of X){let Rs=Cs;a(Cs)&&(Rs=Cl(Cs)),At.push(F+Fi+"="+encodeURIComponent(Rs))}}catch(Fi){throw At.push(F+"type="+encodeURIComponent("_badmap")),Fi}}catch{b&&b(Ir)}}if(We){X=At.join("&");break e}}X=void 0}return u=u.i.splice(0,g),p.G=u,X}function x_(u){if(!u.g&&!u.v){u.Y=1;var p=u.Da;N||x(),D||(N(),D=!0),T.add(p,u),u.A=0}}function Zp(u){return u.g||u.v||u.A>=3?!1:(u.Y++,u.v=Pe(d(u.Da,u),w_(u,u.A)),u.A++,!0)}t.Da=function(){if(this.v=null,v_(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var u=4*this.T;this.j.info("BP detection timer enabled: "+u),this.B=Pe(d(this.Wa,this),u)}},t.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,J(10),td(this),v_(this))};function em(u){u.B!=null&&(o.clearTimeout(u.B),u.B=null)}function v_(u){u.g=new Ss(u,u.j,"rpc",u.Y),u.u===null&&(u.g.J=u.o),u.g.P=0;var p=wr(u.na);Qe(p,"RID","rpc"),Qe(p,"SID",u.M),Qe(p,"AID",u.K),Qe(p,"CI",u.F?"0":"1"),!u.F&&u.ia&&Qe(p,"TO",u.ia),Qe(p,"TYPE","xmlhttp"),zl(u,p),u.u&&u.o&&Jp(p,u.u,u.o),u.O&&(u.g.H=u.O);var g=u.g;u=u.ba,g.M=1,g.A=Xu(wr(p)),g.u=null,g.R=!0,q0(g,u)}t.Va=function(){this.C!=null&&(this.C=null,td(this),Zp(this),J(19))};function rd(u){u.C!=null&&(o.clearTimeout(u.C),u.C=null)}function __(u,p){var g=null;if(u.g==p){rd(u),em(u),u.g=null;var b=2}else if(qp(u.h,p))g=p.G,Z0(u.h,p),b=1;else return;if(u.I!=0){if(p.o)if(b==1){g=p.u?p.u.length:0,p=Date.now()-p.F;var L=u.D;b=Es(),xt(b,new me(b,g)),nd(u)}else x_(u);else if(L=p.m,L==3||L==0&&p.X>0||!(b==1&&Ek(u,p)||b==2&&Zp(u)))switch(g&&g.length>0&&(p=u.h,p.i=p.i.concat(g)),L){case 1:Li(u,5);break;case 4:Li(u,10);break;case 3:Li(u,6);break;default:Li(u,2)}}}function w_(u,p){let g=u.Qa+Math.floor(Math.random()*u.Za);return u.isActive()||(g*=2),g*p}function Li(u,p){if(u.j.info("Error code "+p),p==2){var g=d(u.bb,u),b=u.Ua;const L=!b;b=new As(b||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||Dl(b,"https"),Xu(b),L?yk(b.toString(),g):xk(b.toString(),g)}else J(2);u.I=0,u.l&&u.l.pa(p),I_(u),m_(u)}t.bb=function(u){u?(this.j.info("Successfully pinged google.com"),J(2)):(this.j.info("Failed to ping google.com"),J(1))};function I_(u){if(u.I=0,u.ja=[],u.l){const p=e_(u.h);(p.length!=0||u.i.length!=0)&&(y(u.ja,p),y(u.ja,u.i),u.h.i.length=0,w(u.i),u.i.length=0),u.l.oa()}}function E_(u,p,g){var b=g instanceof As?wr(g):new As(g);if(b.g!="")p&&(b.g=p+"."+b.g),Nl(b,b.u);else{var L=o.location;b=L.protocol,p=p?p+"."+L.hostname:L.hostname,L=+L.port;const F=new As(null);b&&Dl(F,b),p&&(F.g=p),L&&Nl(F,L),g&&(F.h=g),b=F}return g=u.G,p=u.wa,g&&p&&Qe(b,g,p),Qe(b,"VER",u.ka),zl(u,b),b}function T_(u,p,g){if(p&&!u.L)throw Error("Can't create secondary domain capable XhrIo object.");return p=u.Aa&&!u.ma?new ut(new Yp({ab:g})):new ut(u.ma),p.Fa(u.L),p}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function S_(){}t=S_.prototype,t.ra=function(){},t.qa=function(){},t.pa=function(){},t.oa=function(){},t.isActive=function(){return!0},t.Ka=function(){};function sd(){}sd.prototype.g=function(u,p){return new Sn(u,p)};function Sn(u,p){je.call(this),this.g=new p_(p),this.l=u,this.h=p&&p.messageUrlParams||null,u=p&&p.messageHeaders||null,p&&p.clientProtocolHeaderRequired&&(u?u["X-Client-Protocol"]="webchannel":u={"X-Client-Protocol":"webchannel"}),this.g.o=u,u=p&&p.initMessageHeaders||null,p&&p.messageContentType&&(u?u["X-WebChannel-Content-Type"]=p.messageContentType:u={"X-WebChannel-Content-Type":p.messageContentType}),p&&p.sa&&(u?u["X-WebChannel-Client-Profile"]=p.sa:u={"X-WebChannel-Client-Profile":p.sa}),this.g.U=u,(u=p&&p.Qb)&&!C(u)&&(this.g.u=u),this.A=p&&p.supportsCrossDomainXhr||!1,this.v=p&&p.sendRawJson||!1,(p=p&&p.httpSessionIdParam)&&!C(p)&&(this.g.G=p,u=this.h,u!==null&&p in u&&(u=this.h,p in u&&delete u[p])),this.j=new Fo(this)}f(Sn,je),Sn.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},Sn.prototype.close=function(){Xp(this.g)},Sn.prototype.o=function(u){var p=this.g;if(typeof u=="string"){var g={};g.__data__=u,u=g}else this.v&&(g={},g.__data__=Cl(u),u=g);p.i.push(new ck(p.Ya++,u)),p.I==3&&nd(p)},Sn.prototype.N=function(){this.g.l=null,delete this.j,Xp(this.g),delete this.g,Sn.Z.N.call(this)};function A_(u){Is.call(this),u.__headers__&&(this.headers=u.__headers__,this.statusCode=u.__status__,delete u.__headers__,delete u.__status__);var p=u.__sm__;if(p){e:{for(const g in p){u=g;break e}u=void 0}(this.i=u)&&(u=this.i,p=p!==null&&u in p?p[u]:void 0),this.data=p}else this.data=u}f(A_,Is);function b_(){vr.call(this),this.status=1}f(b_,vr);function Fo(u){this.g=u}f(Fo,S_),Fo.prototype.ra=function(){xt(this.g,"a")},Fo.prototype.qa=function(u){xt(this.g,new A_(u))},Fo.prototype.pa=function(u){xt(this.g,new b_)},Fo.prototype.oa=function(){xt(this.g,"b")},sd.prototype.createWebChannel=sd.prototype.g,Sn.prototype.send=Sn.prototype.o,Sn.prototype.open=Sn.prototype.m,Sn.prototype.close=Sn.prototype.close,Ib=function(){return new sd},wb=function(){return Es()},_b=_r,Iy={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Yu.NO_ERROR=0,Yu.TIMEOUT=8,Yu.HTTP_ERROR=6,ph=Yu,B0.COMPLETE="complete",vb=B0,Vo.EventType=$i,$i.OPEN="a",$i.CLOSE="b",$i.ERROR="c",$i.MESSAGE="d",je.prototype.listen=je.prototype.J,uc=Vo,ut.prototype.listenOnce=ut.prototype.K,ut.prototype.getLastError=ut.prototype.Ha,ut.prototype.getLastErrorCode=ut.prototype.ya,ut.prototype.getStatus=ut.prototype.ca,ut.prototype.getResponseJson=ut.prototype.La,ut.prototype.getResponseText=ut.prototype.la,ut.prototype.send=ut.prototype.ea,ut.prototype.setWithCredentials=ut.prototype.Fa,xb=ut}).apply(typeof Sd<"u"?Sd:typeof self<"u"?self:typeof window<"u"?window:{});const y1="@firebase/firestore",x1="4.9.2";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */const vo=new av("@firebase/firestore");function Zo(){return vo.logLevel}function H(t,...e){if(vo.logLevel<=Se.DEBUG){const n=e.map(uv);vo.debug(`Firestore (${gl}): ${t}`,...n)}}function mt(t,...e){if(vo.logLevel<=Se.ERROR){const n=e.map(uv);vo.error(`Firestore (${gl}): ${t}`,...n)}}function iu(t,...e){if(vo.logLevel<=Se.WARN){const n=e.map(uv);vo.warn(`Firestore (${gl}): ${t}`,...n)}}function uv(t){if(typeof t=="string")return t;try{/**
* @license
* Copyright 2020 Google LLC
*
* Licensed under the Apache License, Version 2.0 (the "License");
* you may not use this file except in compliance with the License.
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
 */function te(t,e,n){let r="Unexpected state";typeof e=="string"?r=e:n=e,Eb(t,r,n)}function Eb(t,e,n){let r=`FIRESTORE (${gl}) INTERNAL ASSERTION FAILED: ${e} (ID: ${t.toString(16)})`;if(n!==void 0)try{r+=" CONTEXT: "+JSON.stringify(n)}catch{r+=" CONTEXT: "+n}throw mt(r),new Error(r)}function ie(t,e,n,r){let s="Unexpected state";typeof n=="string"?s=n:r=n,t||Eb(e,s,r)}function re(t,e){return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Y extends ps{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kn{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OM{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class LM{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(Jt.UNAUTHENTICATED))}shutdown(){}}class FM{constructor(e){this.t=e,this.currentUser=Jt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ie(this.o===void 0,42304);let r=this.i;const s=c=>this.i!==r?(r=this.i,n(c)):Promise.resolve();let i=new Kn;this.o=()=>{this.i++,this.currentUser=this.u(),i.resolve(),i=new Kn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},a=c=>{H("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(c=>a(c)),setTimeout(()=>{if(!this.auth){const c=this.t.getImmediate({optional:!0});c?a(c):(H("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Kn)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(H("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ie(typeof r.accessToken=="string",31837,{l:r}),new OM(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ie(e===null||typeof e=="string",2055,{h:e}),new Jt(e)}}class zM{constructor(e,n,r){this.P=e,this.T=n,this.I=r,this.type="FirstParty",this.user=Jt.FIRST_PARTY,this.A=new Map}R(){return this.I?this.I():null}get headers(){this.A.set("X-Goog-AuthUser",this.P);const e=this.R();return e&&this.A.set("Authorization",e),this.T&&this.A.set("X-Goog-Iam-Authorization-Token",this.T),this.A}}class UM{constructor(e,n,r){this.P=e,this.T=n,this.I=r}getToken(){return Promise.resolve(new zM(this.P,this.T,this.I))}start(e,n){e.enqueueRetryable(()=>n(Jt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class v1{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class BM{constructor(e,n){this.V=n,this.forceRefresh=!1,this.appCheck=null,this.m=null,this.p=null,kn(e)&&e.settings.appCheckToken&&(this.p=e.settings.appCheckToken)}start(e,n){ie(this.o===void 0,3512);const r=i=>{i.error!=null&&H("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${i.error.message}`);const o=i.token!==this.m;return this.m=i.token,H("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(i.token):Promise.resolve()};this.o=i=>{e.enqueueRetryable(()=>r(i))};const s=i=>{H("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.o&&this.appCheck.addTokenListener(this.o)};this.V.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.V.getImmediate({optional:!0});i?s(i):H("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.p)return Promise.resolve(new v1(this.p));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ie(typeof n.token=="string",44558,{tokenResult:n}),this.m=n.token,new v1(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function GM(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dv{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=62*Math.floor(4.129032258064516);let r="";for(;r.length<20;){const s=GM(40);for(let i=0;i<s.length;++i)r.length<20&&s[i]<n&&(r+=e.charAt(s[i]%62))}return r}}function xe(t,e){return t<e?-1:t>e?1:0}function Ey(t,e){const n=Math.min(t.length,e.length);for(let r=0;r<n;r++){const s=t.charAt(r),i=e.charAt(r);if(s!==i)return Om(s)===Om(i)?xe(s,i):Om(s)?1:-1}return xe(t.length,e.length)}const WM=55296,HM=57343;function Om(t){const e=t.charCodeAt(0);return e>=WM&&e<=HM}function Ba(t,e,n){return t.length===e.length&&t.every((r,s)=>n(r,e[s]))}function Tb(t){return t+"\0"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _1="__name__";class Sr{constructor(e,n,r){n===void 0?n=0:n>e.length&&te(637,{offset:n,range:e.length}),r===void 0?r=e.length-n:r>e.length-n&&te(1746,{length:r,range:e.length-n}),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return Sr.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof Sr?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let s=0;s<r;s++){const i=Sr.compareSegments(e.get(s),n.get(s));if(i!==0)return i}return xe(e.length,n.length)}static compareSegments(e,n){const r=Sr.isNumericId(e),s=Sr.isNumericId(n);return r&&!s?-1:!r&&s?1:r&&s?Sr.extractNumericId(e).compare(Sr.extractNumericId(n)):Ey(e,n)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return hi.fromString(e.substring(4,e.length-2))}}class De extends Sr{construct(e,n,r){return new De(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new Y(B.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(s=>s.length>0))}return new De(n)}static emptyPath(){return new De([])}}const qM=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class it extends Sr{construct(e,n,r){return new it(e,n,r)}static isValidIdentifier(e){return qM.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),it.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===_1}static keyField(){return new it([_1])}static fromServerFormat(e){const n=[];let r="",s=0;const i=()=>{if(r.length===0)throw new Y(B.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;s<e.length;){const a=e[s];if(a==="\\"){if(s+1===e.length)throw new Y(B.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new Y(B.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=c,s+=2}else a==="`"?(o=!o,s++):a!=="."||o?(r+=a,s++):(i(),s++)}if(i(),o)throw new Y(B.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new it(n)}static emptyPath(){return new it([])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Z{constructor(e){this.path=e}static fromPath(e){return new Z(De.fromString(e))}static fromName(e){return new Z(De.fromString(e).popFirst(5))}static empty(){return new Z(De.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&De.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return De.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Z(new De(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sb(t,e,n){if(!n)throw new Y(B.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function KM(t,e,n,r){if(e===!0&&r===!0)throw new Y(B.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function w1(t){if(!Z.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function I1(t){if(Z.isDocumentKey(t))throw new Y(B.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function Ab(t){return typeof t=="object"&&t!==null&&(Object.getPrototypeOf(t)===Object.prototype||Object.getPrototypeOf(t)===null)}function hv(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":te(12329,{type:typeof t})}function en(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new Y(B.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=hv(t);throw new Y(B.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */function St(t,e){const n={typeString:t};return e&&(n.value=e),n}function Pu(t,e){if(!Ab(t))throw new Y(B.INVALID_ARGUMENT,"JSON must be an object");let n;for(const r in e)if(e[r]){const s=e[r].typeString,i="value"in e[r]?{value:e[r].value}:void 0;if(!(r in t)){n=`JSON missing required field: '${r}'`;break}const o=t[r];if(s&&typeof o!==s){n=`JSON field '${r}' must be a ${s}.`;break}if(i!==void 0&&o!==i.value){n=`Expected '${r}' field to equal '${i.value}'`;break}}if(n)throw new Y(B.INVALID_ARGUMENT,n);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const E1=-62135596800,T1=1e6;class Oe{static now(){return Oe.fromMillis(Date.now())}static fromDate(e){return Oe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor((e-1e3*n)*T1);return new Oe(n,r)}constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new Y(B.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<E1)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new Y(B.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/T1}_compareTo(e){return this.seconds===e.seconds?xe(this.nanoseconds,e.nanoseconds):xe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:Oe._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Pu(e,Oe._jsonSchema))return new Oe(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-E1;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}Oe._jsonSchemaVersion="firestore/timestamp/1.0",Oe._jsonSchema={type:St("string",Oe._jsonSchemaVersion),seconds:St("number"),nanoseconds:St("number")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ce{static fromTimestamp(e){return new ce(e)}static min(){return new ce(new Oe(0,0))}static max(){return new ce(new Oe(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */const Ga=-1;class cf{constructor(e,n,r,s){this.indexId=e,this.collectionGroup=n,this.fields=r,this.indexState=s}}function Ty(t){return t.fields.find(e=>e.kind===2)}function Wi(t){return t.fields.filter(e=>e.kind!==2)}cf.UNKNOWN_ID=-1;class mh{constructor(e,n){this.fieldPath=e,this.kind=n}}class ou{constructor(e,n){this.sequenceNumber=e,this.offset=n}static empty(){return new ou(0,On.min())}}function bb(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,s=ce.fromTimestamp(r===1e9?new Oe(n+1,0):new Oe(n,r));return new On(s,Z.empty(),e)}function Pb(t){return new On(t.readTime,t.key,Ga)}class On{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new On(ce.min(),Z.empty(),Ga)}static max(){return new On(ce.max(),Z.empty(),Ga)}}function fv(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=Z.comparator(t.documentKey,e.documentKey),n!==0?n:xe(t.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cb="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class Rb{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ai(t){if(t.code!==B.FAILED_PRECONDITION||t.message!==Cb)throw t;H("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */const Rn="SimpleDb";class dp{static open(e,n,r,s){try{return new dp(n,e.transaction(s,r))}catch(i){throw new Ac(n,i)}}constructor(e,n){this.action=e,this.transaction=n,this.aborted=!1,this.S=new Kn,this.transaction.oncomplete=()=>{this.S.resolve()},this.transaction.onabort=()=>{n.error?this.S.reject(new Ac(e,n.error)):this.S.resolve()},this.transaction.onerror=r=>{const s=pv(r.target.error);this.S.reject(new Ac(e,s))}}get D(){return this.S.promise}abort(e){e&&this.S.reject(e),this.aborted||(H(Rn,"Aborting transaction:",e?e.message:"Client-initiated abort"),this.aborted=!0,this.transaction.abort())}C(){const e=this.transaction;this.aborted||typeof e.commit!="function"||e.commit()}store(e){const n=this.transaction.objectStore(e);return new YM(n)}}class fi{static delete(e){return H(Rn,"Removing database:",e),qi(sb().indexedDB.deleteDatabase(e)).toPromise()}static v(){if(!db())return!1;if(fi.F())return!0;const e=Rt(),n=fi.M(e),r=0<n&&n<10,s=kb(e),i=0<s&&s<4.5;return!(e.indexOf("MSIE ")>0||e.indexOf("Trident/")>0||e.indexOf("Edge/")>0||r||i)}static F(){var e;return typeof process<"u"&&((e=process.__PRIVATE_env)==null?void 0:e.__PRIVATE_USE_MOCK_PERSISTENCE)==="YES"}static O(e,n){return e.store(n)}static M(e){const n=e.match(/i(?:phone|pad|pod) os ([\d_]+)/i),r=n?n[1].split("_").slice(0,2).join("."):"-1";return Number(r)}constructor(e,n,r){this.name=e,this.version=n,this.N=r,this.B=null,fi.M(Rt())===12.2&&mt("Firestore persistence suffers from a bug in iOS 12.2 Safari that may cause your app to stop working. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.")}async L(e){return this.db||(H(Rn,"Opening database:",this.name),this.db=await new Promise((n,r)=>{const s=indexedDB.open(this.name,this.version);s.onsuccess=i=>{const o=i.target.result;n(o)},s.onblocked=()=>{r(new Ac(e,"Cannot upgrade IndexedDB schema while another tab is open. Close all tabs that access Firestore and reload this page to proceed."))},s.onerror=i=>{const o=i.target.error;o.name==="VersionError"?r(new Y(B.FAILED_PRECONDITION,"A newer version of the Firestore SDK was previously used and so the persisted data is not compatible with the version of the SDK you are now using. The SDK will operate with persistence disabled. If you need persistence, please re-upgrade to a newer version of the SDK or else clear the persisted IndexedDB data for your app to start fresh.")):o.name==="InvalidStateError"?r(new Y(B.FAILED_PRECONDITION,"Unable to open an IndexedDB connection. This could be due to running in a private browsing session on a browser whose private browsing sessions do not support IndexedDB: "+o)):r(new Ac(e,o))},s.onupgradeneeded=i=>{H(Rn,'Database "'+this.name+'" requires upgrade from version:',i.oldVersion);const o=i.target.result;this.N.k(o,s.transaction,i.oldVersion,this.version).next(()=>{H(Rn,"Database upgrade to version "+this.version+" complete")})}})),this.q&&(this.db.onversionchange=n=>this.q(n)),this.db}$(e){this.q=e,this.db&&(this.db.onversionchange=n=>e(n))}async runTransaction(e,n,r,s){const i=n==="readonly";let o=0;for(;;){++o;try{this.db=await this.L(e);const a=dp.open(this.db,e,i?"readonly":"readwrite",r),c=s(a).next(d=>(a.C(),d)).catch(d=>(a.abort(d),O.reject(d))).toPromise();return c.catch(()=>{}),await a.D,c}catch(a){const c=a,d=c.name!=="FirebaseError"&&o<3;if(H(Rn,"Transaction failed with error:",c.message,"Retrying:",d),this.close(),!d)return Promise.reject(c)}}}close(){this.db&&this.db.close(),this.db=void 0}}function kb(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}class QM{constructor(e){this.U=e,this.K=!1,this.W=null}get isDone(){return this.K}get G(){return this.W}set cursor(e){this.U=e}done(){this.K=!0}j(e){this.W=e}delete(){return qi(this.U.delete())}}class Ac extends Y{constructor(e,n){super(B.UNAVAILABLE,`IndexedDB transaction '${e}' failed: ${n}`),this.name="IndexedDbTransactionError"}}function bi(t){return t.name==="IndexedDbTransactionError"}class YM{constructor(e){this.store=e}put(e,n){let r;return n!==void 0?(H(Rn,"PUT",this.store.name,e,n),r=this.store.put(n,e)):(H(Rn,"PUT",this.store.name,"<auto-key>",e),r=this.store.put(e)),qi(r)}add(e){return H(Rn,"ADD",this.store.name,e,e),qi(this.store.add(e))}get(e){return qi(this.store.get(e)).next(n=>(n===void 0&&(n=null),H(Rn,"GET",this.store.name,e,n),n))}delete(e){return H(Rn,"DELETE",this.store.name,e),qi(this.store.delete(e))}count(){return H(Rn,"COUNT",this.store.name),qi(this.store.count())}J(e,n){const r=this.options(e,n),s=r.index?this.store.index(r.index):this.store;if(typeof s.getAll=="function"){const i=s.getAll(r.range);return new O((o,a)=>{i.onerror=c=>{a(c.target.error)},i.onsuccess=c=>{o(c.target.result)}})}{const i=this.cursor(r),o=[];return this.H(i,(a,c)=>{o.push(c)}).next(()=>o)}}Y(e,n){const r=this.store.getAll(e,n===null?void 0:n);return new O((s,i)=>{r.onerror=o=>{i(o.target.error)},r.onsuccess=o=>{s(o.target.result)}})}Z(e,n){H(Rn,"DELETE ALL",this.store.name);const r=this.options(e,n);r.X=!1;const s=this.cursor(r);return this.H(s,(i,o,a)=>a.delete())}ee(e,n){let r;n?r=e:(r={},n=e);const s=this.cursor(r);return this.H(s,n)}te(e){const n=this.cursor({});return new O((r,s)=>{n.onerror=i=>{const o=pv(i.target.error);s(o)},n.onsuccess=i=>{const o=i.target.result;o?e(o.primaryKey,o.value).next(a=>{a?o.continue():r()}):r()}})}H(e,n){const r=[];return new O((s,i)=>{e.onerror=o=>{i(o.target.error)},e.onsuccess=o=>{const a=o.target.result;if(!a)return void s();const c=new QM(a),d=n(a.primaryKey,a.value,c);if(d instanceof O){const h=d.catch(f=>(c.done(),O.reject(f)));r.push(h)}c.isDone?s():c.G===null?a.continue():a.continue(c.G)}}).next(()=>O.waitFor(r))}options(e,n){let r;return e!==void 0&&(typeof e=="string"?r=e:n=e),{index:r,range:n}}cursor(e){let n="next";if(e.reverse&&(n="prev"),e.index){const r=this.store.index(e.index);return e.X?r.openKeyCursor(e.range,n):r.openCursor(e.range,n)}return this.store.openCursor(e.range,n)}}function qi(t){return new O((e,n)=>{t.onsuccess=r=>{const s=r.target.result;e(s)},t.onerror=r=>{const s=pv(r.target.error);n(s)}})}let S1=!1;function pv(t){const e=fi.M(Rt());if(e>=12.2&&e<13){const n="An internal error was encountered in the Indexed Database server";if(t.message.indexOf(n)>=0){const r=new Y("internal",`IOS_INDEXEDDB_BUG1: IndexedDb has thrown '${n}'. This is likely due to an unavoidable bug in iOS. See https://stackoverflow.com/q/56496296/110915 for details and a potential workaround.`);return S1||(S1=!0,setTimeout(()=>{throw r},0)),r}}return t}const bc="IndexBackfiller";class JM{constructor(e,n){this.asyncQueue=e,this.ne=n,this.task=null}start(){this.re(15e3)}stop(){this.task&&(this.task.cancel(),this.task=null)}get started(){return this.task!==null}re(e){H(bc,`Scheduled in ${e}ms`),this.task=this.asyncQueue.enqueueAfterDelay("index_backfill",e,async()=>{this.task=null;try{const n=await this.ne.ie();H(bc,`Documents written: ${n}`)}catch(n){bi(n)?H(bc,"Ignoring IndexedDB error during index backfill: ",n):await Ai(n)}await this.re(6e4)})}}class XM{constructor(e,n){this.localStore=e,this.persistence=n}async ie(e=50){return this.persistence.runTransaction("Backfill Indexes","readwrite-primary",n=>this.se(n,e))}se(e,n){const r=new Set;let s=n,i=!0;return O.doWhile(()=>i===!0&&s>0,()=>this.localStore.indexManager.getNextCollectionGroupToUpdate(e).next(o=>{if(o!==null&&!r.has(o))return H(bc,`Processing collection: ${o}`),this.oe(e,o,s).next(a=>{s-=a,r.add(o)});i=!1})).next(()=>n-s)}oe(e,n,r){return this.localStore.indexManager.getMinOffsetFromCollectionGroup(e,n).next(s=>this.localStore.localDocuments.getNextDocuments(e,n,s,r).next(i=>{const o=i.changes;return this.localStore.indexManager.updateIndexEntries(e,o).next(()=>this._e(s,i)).next(a=>(H(bc,`Updating offset: ${a}`),this.localStore.indexManager.updateCollectionGroup(e,n,a))).next(()=>o.size)}))}_e(e,n){let r=e;return n.changes.forEach((s,i)=>{const o=Pb(i);fv(o,r)>0&&(r=o)}),new On(r.readTime,r.documentKey,Math.max(n.batchId,e.largestBatchId))}}/**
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
 */class gn{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ae(r),this.ue=r=>n.writeSequenceNumber(r))}ae(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.ue&&this.ue(e),e}}gn.ce=-1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ao=-1;function Cu(t){return t==null}function au(t){return t===0&&1/t==-1/0}function jb(t){return typeof t=="number"&&Number.isInteger(t)&&!au(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uf="";function tn(t){let e="";for(let n=0;n<t.length;n++)e.length>0&&(e=A1(e)),e=ZM(t.get(n),e);return A1(e)}function ZM(t,e){let n=e;const r=t.length;for(let s=0;s<r;s++){const i=t.charAt(s);switch(i){case"\0":n+="";break;case uf:n+="";break;default:n+=i}}return n}function A1(t){return t+uf+""}function Cr(t){const e=t.length;if(ie(e>=2,64408,{path:t}),e===2)return ie(t.charAt(0)===uf&&t.charAt(1)==="",56145,{path:t}),De.emptyPath();const n=e-2,r=[];let s="";for(let i=0;i<e;){const o=t.indexOf(uf,i);switch((o<0||o>n)&&te(50515,{path:t}),t.charAt(o+1)){case"":const a=t.substring(i,o);let c;s.length===0?c=a:(s+=a,c=s,s=""),r.push(c);break;case"":s+=t.substring(i,o),s+="\0";break;case"":s+=t.substring(i,o+1);break;default:te(61167,{path:t})}i=o+2}return new De(r)}/**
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
 */const Hi="remoteDocuments",Ru="owner",Bo="owner",lu="mutationQueues",eV="userId",or="mutations",b1="batchId",to="userMutationsIndex",P1=["userId","batchId"];/**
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
 */function gh(t,e){return[t,tn(e)]}function Db(t,e,n){return[t,tn(e),n]}const tV={},Wa="documentMutations",df="remoteDocumentsV14",nV=["prefixPath","collectionGroup","readTime","documentId"],yh="documentKeyIndex",rV=["prefixPath","collectionGroup","documentId"],Nb="collectionGroupIndex",sV=["collectionGroup","readTime","prefixPath","documentId"],cu="remoteDocumentGlobal",Sy="remoteDocumentGlobalKey",Ha="targets",$b="queryTargetsIndex",iV=["canonicalId","targetId"],qa="targetDocuments",oV=["targetId","path"],mv="documentTargetsIndex",aV=["path","targetId"],hf="targetGlobalKey",lo="targetGlobal",uu="collectionParents",lV=["collectionId","parent"],Ka="clientMetadata",cV="clientId",hp="bundles",uV="bundleId",fp="namedQueries",dV="name",gv="indexConfiguration",hV="indexId",Ay="collectionGroupIndex",fV="collectionGroup",Pc="indexState",pV=["indexId","uid"],Mb="sequenceNumberIndex",mV=["uid","sequenceNumber"],Cc="indexEntries",gV=["indexId","uid","arrayValue","directionalValue","orderedDocumentKey","documentKey"],Vb="documentKeyIndex",yV=["indexId","uid","orderedDocumentKey"],pp="documentOverlays",xV=["userId","collectionPath","documentId"],by="collectionPathOverlayIndex",vV=["userId","collectionPath","largestBatchId"],Ob="collectionGroupOverlayIndex",_V=["userId","collectionGroup","largestBatchId"],yv="globals",wV="name",Lb=[lu,or,Wa,Hi,Ha,Ru,lo,qa,Ka,cu,uu,hp,fp],IV=[...Lb,pp],Fb=[lu,or,Wa,df,Ha,Ru,lo,qa,Ka,cu,uu,hp,fp,pp],zb=Fb,xv=[...zb,gv,Pc,Cc],EV=xv,Ub=[...xv,yv],TV=Ub;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Py extends Rb{constructor(e,n){super(),this.le=e,this.currentSequenceNumber=n}}function kt(t,e){const n=re(t);return fi.O(n.le,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function C1(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Pi(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Bb(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ke{constructor(e,n){this.comparator=e,this.root=n||zt.EMPTY}insert(e,n){return new Ke(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,zt.BLACK,null,null))}remove(e){return new Ke(this.comparator,this.root.remove(e,this.comparator).copy(null,null,zt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const s=this.comparator(e,r.key);if(s===0)return n+r.left.size;s<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new Ad(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new Ad(this.root,e,this.comparator,!1)}getReverseIterator(){return new Ad(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new Ad(this.root,e,this.comparator,!0)}}class Ad{constructor(e,n,r,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=n?r(e.key,n):1,n&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class zt{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??zt.RED,this.left=s??zt.EMPTY,this.right=i??zt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,s,i){return new zt(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s.copy(null,n,null,null,null):s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp()}removeMin(){if(this.left.isEmpty())return zt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,s=this;if(n(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,n),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),n(e,s.key)===0){if(s.right.isEmpty())return zt.EMPTY;r=s.right.min(),s=s.copy(r.key,r.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,n))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,zt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,zt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw te(43730,{key:this.key,value:this.value});if(this.right.isRed())throw te(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw te(27949);return e+(this.isRed()?0:1)}}zt.EMPTY=null,zt.RED=!0,zt.BLACK=!1;zt.EMPTY=new class{constructor(){this.size=0}get key(){throw te(57766)}get value(){throw te(16141)}get color(){throw te(16727)}get left(){throw te(29726)}get right(){throw te(36894)}copy(e,n,r,s,i){return this}insert(e,n,r){return new zt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fe{constructor(e){this.comparator=e,this.data=new Ke(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const s=r.getNext();if(this.comparator(s.key,e[1])>=0)return;n(s.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new R1(this.data.getIterator())}getIteratorFrom(e){return new R1(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof Fe)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new Fe(this.comparator);return n.data=e,n}}class R1{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}function Go(t){return t.hasNext()?t.getNext():void 0}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn{constructor(e){this.fields=e,e.sort(it.comparator)}static empty(){return new yn([])}unionWith(e){let n=new Fe(it.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new yn(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return Ba(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class Gb extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new Gb("Invalid base64 string: "+i):i}}(e);return new yt(n)}static fromUint8Array(e){const n=function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i}(e);return new yt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return xe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}yt.EMPTY_BYTE_STRING=new yt("");const SV=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function cs(t){if(ie(!!t,39018),typeof t=="string"){let e=0;const n=SV.exec(t);if(ie(!!n,46558,{timestamp:t}),n[1]){let s=n[1];s=(s+"000000000").substr(0,9),e=Number(s)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:tt(t.seconds),nanos:tt(t.nanos)}}function tt(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function us(t){return typeof t=="string"?yt.fromBase64String(t):yt.fromUint8Array(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wb="server_timestamp",Hb="__type__",qb="__previous_value__",Kb="__local_write_time__";function vv(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[Hb])==null?void 0:r.stringValue)===Wb}function mp(t){const e=t.mapValue.fields[qb];return vv(e)?mp(e):e}function du(t){const e=cs(t.mapValue.fields[Kb].timestampValue);return new Oe(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AV{constructor(e,n,r,s,i,o,a,c,d,h){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=a,this.longPollingOptions=c,this.useFetchStreams=d,this.isUsingEmulator=h}}const ff="(default)";class _o{constructor(e,n){this.projectId=e,this.database=n||ff}static empty(){return new _o("","")}get isDefaultDatabase(){return this.database===ff}isEqual(e){return e instanceof _o&&e.projectId===this.projectId&&e.database===this.database}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _v="__type__",Qb="__max__",Qs={mapValue:{fields:{__type__:{stringValue:Qb}}}},wv="__vector__",Qa="value",xh={nullValue:"NULL_VALUE"};function yi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?vv(t)?4:Yb(t)?9007199254740991:gp(t)?10:11:te(28295,{value:t})}function Or(t,e){if(t===e)return!0;const n=yi(t);if(n!==yi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return du(t).isEqual(du(e));case 3:return function(s,i){if(typeof s.timestampValue=="string"&&typeof i.timestampValue=="string"&&s.timestampValue.length===i.timestampValue.length)return s.timestampValue===i.timestampValue;const o=cs(s.timestampValue),a=cs(i.timestampValue);return o.seconds===a.seconds&&o.nanos===a.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(s,i){return us(s.bytesValue).isEqual(us(i.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(s,i){return tt(s.geoPointValue.latitude)===tt(i.geoPointValue.latitude)&&tt(s.geoPointValue.longitude)===tt(i.geoPointValue.longitude)}(t,e);case 2:return function(s,i){if("integerValue"in s&&"integerValue"in i)return tt(s.integerValue)===tt(i.integerValue);if("doubleValue"in s&&"doubleValue"in i){const o=tt(s.doubleValue),a=tt(i.doubleValue);return o===a?au(o)===au(a):isNaN(o)&&isNaN(a)}return!1}(t,e);case 9:return Ba(t.arrayValue.values||[],e.arrayValue.values||[],Or);case 10:case 11:return function(s,i){const o=s.mapValue.fields||{},a=i.mapValue.fields||{};if(C1(o)!==C1(a))return!1;for(const c in o)if(o.hasOwnProperty(c)&&(a[c]===void 0||!Or(o[c],a[c])))return!1;return!0}(t,e);default:return te(52216,{left:t})}}function hu(t,e){return(t.values||[]).find(n=>Or(n,e))!==void 0}function xi(t,e){if(t===e)return 0;const n=yi(t),r=yi(e);if(n!==r)return xe(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return xe(t.booleanValue,e.booleanValue);case 2:return function(i,o){const a=tt(i.integerValue||i.doubleValue),c=tt(o.integerValue||o.doubleValue);return a<c?-1:a>c?1:a===c?0:isNaN(a)?isNaN(c)?0:-1:1}(t,e);case 3:return k1(t.timestampValue,e.timestampValue);case 4:return k1(du(t),du(e));case 5:return Ey(t.stringValue,e.stringValue);case 6:return function(i,o){const a=us(i),c=us(o);return a.compareTo(c)}(t.bytesValue,e.bytesValue);case 7:return function(i,o){const a=i.split("/"),c=o.split("/");for(let d=0;d<a.length&&d<c.length;d++){const h=xe(a[d],c[d]);if(h!==0)return h}return xe(a.length,c.length)}(t.referenceValue,e.referenceValue);case 8:return function(i,o){const a=xe(tt(i.latitude),tt(o.latitude));return a!==0?a:xe(tt(i.longitude),tt(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return j1(t.arrayValue,e.arrayValue);case 10:return function(i,o){var m,w,y,A;const a=i.fields||{},c=o.fields||{},d=(m=a[Qa])==null?void 0:m.arrayValue,h=(w=c[Qa])==null?void 0:w.arrayValue,f=xe(((y=d==null?void 0:d.values)==null?void 0:y.length)||0,((A=h==null?void 0:h.values)==null?void 0:A.length)||0);return f!==0?f:j1(d,h)}(t.mapValue,e.mapValue);case 11:return function(i,o){if(i===Qs.mapValue&&o===Qs.mapValue)return 0;if(i===Qs.mapValue)return 1;if(o===Qs.mapValue)return-1;const a=i.fields||{},c=Object.keys(a),d=o.fields||{},h=Object.keys(d);c.sort(),h.sort();for(let f=0;f<c.length&&f<h.length;++f){const m=Ey(c[f],h[f]);if(m!==0)return m;const w=xi(a[c[f]],d[h[f]]);if(w!==0)return w}return xe(c.length,h.length)}(t.mapValue,e.mapValue);default:throw te(23264,{he:n})}}function k1(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return xe(t,e);const n=cs(t),r=cs(e),s=xe(n.seconds,r.seconds);return s!==0?s:xe(n.nanos,r.nanos)}function j1(t,e){const n=t.values||[],r=e.values||[];for(let s=0;s<n.length&&s<r.length;++s){const i=xi(n[s],r[s]);if(i)return i}return xe(n.length,r.length)}function Ya(t){return Cy(t)}function Cy(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=cs(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return us(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return Z.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",s=!0;for(const i of n.values||[])s?s=!1:r+=",",r+=Cy(i);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let s="{",i=!0;for(const o of r)i?i=!1:s+=",",s+=`${o}:${Cy(n.fields[o])}`;return s+"}"}(t.mapValue):te(61005,{value:t})}function vh(t){switch(yi(t)){case 0:case 1:return 4;case 2:return 8;case 3:case 8:return 16;case 4:const e=mp(t);return e?16+vh(e):16;case 5:return 2*t.stringValue.length;case 6:return us(t.bytesValue).approximateByteSize();case 7:return t.referenceValue.length;case 9:return function(r){return(r.values||[]).reduce((s,i)=>s+vh(i),0)}(t.arrayValue);case 10:case 11:return function(r){let s=0;return Pi(r.fields,(i,o)=>{s+=i.length+vh(o)}),s}(t.mapValue);default:throw te(13486,{value:t})}}function Iv(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Ry(t){return!!t&&"integerValue"in t}function fu(t){return!!t&&"arrayValue"in t}function D1(t){return!!t&&"nullValue"in t}function N1(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function _h(t){return!!t&&"mapValue"in t}function gp(t){var n,r;return((r=(((n=t==null?void 0:t.mapValue)==null?void 0:n.fields)||{})[_v])==null?void 0:r.stringValue)===wv}function Rc(t){if(t.geoPointValue)return{geoPointValue:{...t.geoPointValue}};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:{...t.timestampValue}};if(t.mapValue){const e={mapValue:{fields:{}}};return Pi(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=Rc(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=Rc(t.arrayValue.values[n]);return e}return{...t}}function Yb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue===Qb}const Jb={mapValue:{fields:{[_v]:{stringValue:wv},[Qa]:{arrayValue:{}}}}};function bV(t){return"nullValue"in t?xh:"booleanValue"in t?{booleanValue:!1}:"integerValue"in t||"doubleValue"in t?{doubleValue:NaN}:"timestampValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"stringValue"in t?{stringValue:""}:"bytesValue"in t?{bytesValue:""}:"referenceValue"in t?Iv(_o.empty(),Z.empty()):"geoPointValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"arrayValue"in t?{arrayValue:{}}:"mapValue"in t?gp(t)?Jb:{mapValue:{}}:te(35942,{value:t})}function PV(t){return"nullValue"in t?{booleanValue:!1}:"booleanValue"in t?{doubleValue:NaN}:"integerValue"in t||"doubleValue"in t?{timestampValue:{seconds:Number.MIN_SAFE_INTEGER}}:"timestampValue"in t?{stringValue:""}:"stringValue"in t?{bytesValue:""}:"bytesValue"in t?Iv(_o.empty(),Z.empty()):"referenceValue"in t?{geoPointValue:{latitude:-90,longitude:-180}}:"geoPointValue"in t?{arrayValue:{}}:"arrayValue"in t?Jb:"mapValue"in t?gp(t)?{mapValue:{}}:Qs:te(61959,{value:t})}function $1(t,e){const n=xi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?-1:!t.inclusive&&e.inclusive?1:0}function M1(t,e){const n=xi(t.value,e.value);return n!==0?n:t.inclusive&&!e.inclusive?1:!t.inclusive&&e.inclusive?-1:0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ut{constructor(e){this.value=e}static empty(){return new Ut({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!_h(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=Rc(n)}setAll(e){let n=it.emptyPath(),r={},s=[];e.forEach((o,a)=>{if(!n.isImmediateParentOf(a)){const c=this.getFieldsMap(n);this.applyChanges(c,r,s),r={},s=[],n=a.popLast()}o?r[a.lastSegment()]=Rc(o):s.push(a.lastSegment())});const i=this.getFieldsMap(n);this.applyChanges(i,r,s)}delete(e){const n=this.field(e.popLast());_h(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return Or(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let s=n.mapValue.fields[e.get(r)];_h(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=s),n=s}return n.mapValue.fields}applyChanges(e,n,r){Pi(n,(s,i)=>e[s]=i);for(const s of r)delete e[s]}clone(){return new Ut(Rc(this.value))}}function Xb(t){const e=[];return Pi(t.fields,(n,r)=>{const s=new it([n]);if(_h(r)){const i=Xb(r.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new yn(e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rt{constructor(e,n,r,s,i,o,a){this.key=e,this.documentType=n,this.version=r,this.readTime=s,this.createTime=i,this.data=o,this.documentState=a}static newInvalidDocument(e){return new rt(e,0,ce.min(),ce.min(),ce.min(),Ut.empty(),0)}static newFoundDocument(e,n,r,s){return new rt(e,1,n,ce.min(),r,s,0)}static newNoDocument(e,n){return new rt(e,2,n,ce.min(),ce.min(),Ut.empty(),0)}static newUnknownDocument(e,n){return new rt(e,3,n,ce.min(),ce.min(),Ut.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(ce.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=Ut.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=Ut.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=ce.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof rt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new rt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class Ja{constructor(e,n){this.position=e,this.inclusive=n}}function V1(t,e,n){let r=0;for(let s=0;s<t.position.length;s++){const i=e[s],o=t.position[s];if(i.field.isKeyField()?r=Z.comparator(Z.fromName(o.referenceValue),n.key):r=xi(o,n.data.field(i.field)),i.dir==="desc"&&(r*=-1),r!==0)break}return r}function O1(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!Or(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class pf{constructor(e,n="asc"){this.field=e,this.dir=n}}function CV(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Zb{}class be extends Zb{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new RV(e,n,r):n==="array-contains"?new DV(e,r):n==="in"?new iP(e,r):n==="not-in"?new NV(e,r):n==="array-contains-any"?new $V(e,r):new be(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new kV(e,r):new jV(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&n.nullValue===void 0&&this.matchesComparison(xi(n,this.value)):n!==null&&yi(this.value)===yi(n)&&this.matchesComparison(xi(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return te(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class Ue extends Zb{constructor(e,n){super(),this.filters=e,this.op=n,this.Pe=null}static create(e,n){return new Ue(e,n)}matches(e){return Xa(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.Pe!==null||(this.Pe=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.Pe}getFilters(){return Object.assign([],this.filters)}}function Xa(t){return t.op==="and"}function ky(t){return t.op==="or"}function Ev(t){return eP(t)&&Xa(t)}function eP(t){for(const e of t.filters)if(e instanceof Ue)return!1;return!0}function jy(t){if(t instanceof be)return t.field.canonicalString()+t.op.toString()+Ya(t.value);if(Ev(t))return t.filters.map(e=>jy(e)).join(",");{const e=t.filters.map(n=>jy(n)).join(",");return`${t.op}(${e})`}}function tP(t,e){return t instanceof be?function(r,s){return s instanceof be&&r.op===s.op&&r.field.isEqual(s.field)&&Or(r.value,s.value)}(t,e):t instanceof Ue?function(r,s){return s instanceof Ue&&r.op===s.op&&r.filters.length===s.filters.length?r.filters.reduce((i,o,a)=>i&&tP(o,s.filters[a]),!0):!1}(t,e):void te(19439)}function nP(t,e){const n=t.filters.concat(e);return Ue.create(n,t.op)}function rP(t){return t instanceof be?function(n){return`${n.field.canonicalString()} ${n.op} ${Ya(n.value)}`}(t):t instanceof Ue?function(n){return n.op.toString()+" {"+n.getFilters().map(rP).join(" ,")+"}"}(t):"Filter"}class RV extends be{constructor(e,n,r){super(e,n,r),this.key=Z.fromName(r.referenceValue)}matches(e){const n=Z.comparator(e.key,this.key);return this.matchesComparison(n)}}class kV extends be{constructor(e,n){super(e,"in",n),this.keys=sP("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class jV extends be{constructor(e,n){super(e,"not-in",n),this.keys=sP("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function sP(t,e){var n;return(((n=e.arrayValue)==null?void 0:n.values)||[]).map(r=>Z.fromName(r.referenceValue))}class DV extends be{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return fu(n)&&hu(n.arrayValue,this.value)}}class iP extends be{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&hu(this.value.arrayValue,n)}}class NV extends be{constructor(e,n){super(e,"not-in",n)}matches(e){if(hu(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&n.nullValue===void 0&&!hu(this.value.arrayValue,n)}}class $V extends be{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!fu(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>hu(this.value.arrayValue,r))}}/**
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
 */class MV{constructor(e,n=null,r=[],s=[],i=null,o=null,a=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=s,this.limit=i,this.startAt=o,this.endAt=a,this.Te=null}}function Dy(t,e=null,n=[],r=[],s=null,i=null,o=null){return new MV(t,e,n,r,s,i,o)}function wo(t){const e=re(t);if(e.Te===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>jy(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(i){return i.field.canonicalString()+i.dir}(r)).join(","),Cu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>Ya(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>Ya(r)).join(",")),e.Te=n}return e.Te}function ku(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!CV(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!tP(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!O1(t.startAt,e.startAt)&&O1(t.endAt,e.endAt)}function mf(t){return Z.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}function gf(t,e){return t.filters.filter(n=>n instanceof be&&n.field.isEqual(e))}function L1(t,e,n){let r=xh,s=!0;for(const i of gf(t,e)){let o=xh,a=!0;switch(i.op){case"<":case"<=":o=bV(i.value);break;case"==":case"in":case">=":o=i.value;break;case">":o=i.value,a=!1;break;case"!=":case"not-in":o=xh}$1({value:r,inclusive:s},{value:o,inclusive:a})<0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];$1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})<0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}function F1(t,e,n){let r=Qs,s=!0;for(const i of gf(t,e)){let o=Qs,a=!0;switch(i.op){case">=":case">":o=PV(i.value),a=!1;break;case"==":case"in":case"<=":o=i.value;break;case"<":o=i.value,a=!1;break;case"!=":case"not-in":o=Qs}M1({value:r,inclusive:s},{value:o,inclusive:a})>0&&(r=o,s=a)}if(n!==null){for(let i=0;i<t.orderBy.length;++i)if(t.orderBy[i].field.isEqual(e)){const o=n.position[i];M1({value:r,inclusive:s},{value:o,inclusive:n.inclusive})>0&&(r=o,s=n.inclusive);break}}return{value:r,inclusive:s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yp{constructor(e,n=null,r=[],s=[],i=null,o="F",a=null,c=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=s,this.limit=i,this.limitType=o,this.startAt=a,this.endAt=c,this.Ie=null,this.Ee=null,this.de=null,this.startAt,this.endAt}}function oP(t,e,n,r,s,i,o,a){return new yp(t,e,n,r,s,i,o,a)}function ju(t){return new yp(t)}function z1(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function VV(t){return t.collectionGroup!==null}function kc(t){const e=re(t);if(e.Ie===null){e.Ie=[];const n=new Set;for(const i of e.explicitOrderBy)e.Ie.push(i),n.add(i.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let a=new Fe(it.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(d=>{d.isInequality()&&(a=a.add(d.field))})}),a})(e).forEach(i=>{n.has(i.canonicalString())||i.isKeyField()||e.Ie.push(new pf(i,r))}),n.has(it.keyField().canonicalString())||e.Ie.push(new pf(it.keyField(),r))}return e.Ie}function Mn(t){const e=re(t);return e.Ee||(e.Ee=OV(e,kc(t))),e.Ee}function OV(t,e){if(t.limitType==="F")return Dy(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new pf(s.field,i)});const n=t.endAt?new Ja(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new Ja(t.startAt.position,t.startAt.inclusive):null;return Dy(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Ny(t,e,n){return new yp(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function xp(t,e){return ku(Mn(t),Mn(e))&&t.limitType===e.limitType}function aP(t){return`${wo(Mn(t))}|lt:${t.limitType}`}function ea(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(s=>rP(s)).join(", ")}]`),Cu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(s=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(s)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(s=>Ya(s)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(s=>Ya(s)).join(",")),`Target(${r})`}(Mn(t))}; limitType=${t.limitType})`}function Du(t,e){return e.isFoundDocument()&&function(r,s){const i=s.key.path;return r.collectionGroup!==null?s.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(i):Z.isDocumentKey(r.path)?r.path.isEqual(i):r.path.isImmediateParentOf(i)}(t,e)&&function(r,s){for(const i of kc(r))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0}(t,e)&&function(r,s){for(const i of r.filters)if(!i.matches(s))return!1;return!0}(t,e)&&function(r,s){return!(r.startAt&&!function(o,a,c){const d=V1(o,a,c);return o.inclusive?d<=0:d<0}(r.startAt,kc(r),s)||r.endAt&&!function(o,a,c){const d=V1(o,a,c);return o.inclusive?d>=0:d>0}(r.endAt,kc(r),s))}(t,e)}function lP(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function cP(t){return(e,n)=>{let r=!1;for(const s of kc(t)){const i=LV(s,e,n);if(i!==0)return i;r=r||s.field.isKeyField()}return 0}}function LV(t,e,n){const r=t.field.isKeyField()?Z.comparator(e.key,n.key):function(i,o,a){const c=o.data.field(i),d=a.data.field(i);return c!==null&&d!==null?xi(c,d):te(42886)}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return te(19790,{direction:t.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[s,i]of r)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),s=this.inner[r];if(s===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,n]);s.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let s=0;s<r.length;s++)if(this.equalsFn(r[s][0],e))return r.length===1?delete this.inner[n]:r.splice(s,1),this.innerSize--,!0;return!1}forEach(e){Pi(this.inner,(n,r)=>{for(const[s,i]of r)e(s,i)})}isEmpty(){return Bb(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const FV=new Ke(Z.comparator);function Nn(){return FV}const uP=new Ke(Z.comparator);function dc(...t){let e=uP;for(const n of t)e=e.insert(n.key,n);return e}function dP(t){let e=uP;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function Rr(){return jc()}function hP(){return jc()}function jc(){return new ms(t=>t.toString(),(t,e)=>t.isEqual(e))}const zV=new Ke(Z.comparator),UV=new Fe(Z.comparator);function Ee(...t){let e=UV;for(const n of t)e=e.add(n);return e}const BV=new Fe(xe);function Tv(){return BV}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sv(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:au(e)?"-0":e}}function fP(t){return{integerValue:""+t}}function pP(t,e){return jb(e)?fP(e):Sv(t,e)}/**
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
 */class vp{constructor(){this._=void 0}}function GV(t,e,n){return t instanceof Za?function(s,i){const o={fields:{[Hb]:{stringValue:Wb},[Kb]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&vv(i)&&(i=mp(i)),i&&(o.fields[qb]=i),{mapValue:o}}(n,e):t instanceof Io?gP(t,e):t instanceof Eo?yP(t,e):function(s,i){const o=mP(s,i),a=U1(o)+U1(s.Ae);return Ry(o)&&Ry(s.Ae)?fP(a):Sv(s.serializer,a)}(t,e)}function WV(t,e,n){return t instanceof Io?gP(t,e):t instanceof Eo?yP(t,e):n}function mP(t,e){return t instanceof el?function(r){return Ry(r)||function(i){return!!i&&"doubleValue"in i}(r)}(e)?e:{integerValue:0}:null}class Za extends vp{}class Io extends vp{constructor(e){super(),this.elements=e}}function gP(t,e){const n=xP(e);for(const r of t.elements)n.some(s=>Or(s,r))||n.push(r);return{arrayValue:{values:n}}}class Eo extends vp{constructor(e){super(),this.elements=e}}function yP(t,e){let n=xP(e);for(const r of t.elements)n=n.filter(s=>!Or(s,r));return{arrayValue:{values:n}}}class el extends vp{constructor(e,n){super(),this.serializer=e,this.Ae=n}}function U1(t){return tt(t.integerValue||t.doubleValue)}function xP(t){return fu(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nu{constructor(e,n){this.field=e,this.transform=n}}function HV(t,e){return t.field.isEqual(e.field)&&function(r,s){return r instanceof Io&&s instanceof Io||r instanceof Eo&&s instanceof Eo?Ba(r.elements,s.elements,Or):r instanceof el&&s instanceof el?Or(r.Ae,s.Ae):r instanceof Za&&s instanceof Za}(t.transform,e.transform)}class qV{constructor(e,n){this.version=e,this.transformResults=n}}class ot{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new ot}static exists(e){return new ot(void 0,e)}static updateTime(e){return new ot(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function wh(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class _p{}function vP(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new xl(t.key,ot.none()):new yl(t.key,t.data,ot.none());{const n=t.data,r=Ut.empty();let s=new Fe(it.comparator);for(let i of e.fields)if(!s.has(i)){let o=n.field(i);o===null&&i.length>1&&(i=i.popLast(),o=n.field(i)),o===null?r.delete(i):r.set(i,o),s=s.add(i)}return new gs(t.key,r,new yn(s.toArray()),ot.none())}}function KV(t,e,n){t instanceof yl?function(s,i,o){const a=s.value.clone(),c=G1(s.fieldTransforms,i,o.transformResults);a.setAll(c),i.convertToFoundDocument(o.version,a).setHasCommittedMutations()}(t,e,n):t instanceof gs?function(s,i,o){if(!wh(s.precondition,i))return void i.convertToUnknownDocument(o.version);const a=G1(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(_P(s)),c.setAll(a),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()}(t,e,n):function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Dc(t,e,n,r){return t instanceof yl?function(i,o,a,c){if(!wh(i.precondition,o))return a;const d=i.value.clone(),h=W1(i.fieldTransforms,c,o);return d.setAll(h),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof gs?function(i,o,a,c){if(!wh(i.precondition,o))return a;const d=W1(i.fieldTransforms,c,o),h=o.data;return h.setAll(_P(i)),h.setAll(d),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),a===null?null:a.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(f=>f.field))}(t,e,n,r):function(i,o,a){return wh(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):a}(t,e,n)}function QV(t,e){let n=null;for(const r of t.fieldTransforms){const s=e.data.field(r.field),i=mP(r.transform,s||null);i!=null&&(n===null&&(n=Ut.empty()),n.set(r.field,i))}return n||null}function B1(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,s){return r===void 0&&s===void 0||!(!r||!s)&&Ba(r,s,(i,o)=>HV(i,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class yl extends _p{constructor(e,n,r,s=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class gs extends _p{constructor(e,n,r,s,i=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function _P(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function G1(t,e,n){const r=new Map;ie(t.length===n.length,32656,{Re:n.length,Ve:t.length});for(let s=0;s<n.length;s++){const i=t[s],o=i.transform,a=e.data.field(i.field);r.set(i.field,WV(o,a,n[s]))}return r}function W1(t,e,n){const r=new Map;for(const s of t){const i=s.transform,o=n.data.field(s.field);r.set(s.field,GV(i,o,e))}return r}class xl extends _p{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Av extends _p{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bv{constructor(e,n,r,s){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=s}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&KV(i,e,r[s])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Dc(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Dc(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=hP();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let a=this.applyToLocalView(o,i.mutatedFields);a=n.has(s.key)?null:a;const c=vP(o,a);c!==null&&r.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(ce.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),Ee())}isEqual(e){return this.batchId===e.batchId&&Ba(this.mutations,e.mutations,(n,r)=>B1(n,r))&&Ba(this.baseMutations,e.baseMutations,(n,r)=>B1(n,r))}}class Pv{constructor(e,n,r,s){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=s}static from(e,n,r){ie(e.mutations.length===r.length,58842,{me:e.mutations.length,fe:r.length});let s=function(){return zV}();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,r[o].version);return new Pv(e,n,r,s)}}/**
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
 */let Cv=class{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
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
 */class YV{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var vt,Ce;function wP(t){switch(t){case B.OK:return te(64938);case B.CANCELLED:case B.UNKNOWN:case B.DEADLINE_EXCEEDED:case B.RESOURCE_EXHAUSTED:case B.INTERNAL:case B.UNAVAILABLE:case B.UNAUTHENTICATED:return!1;case B.INVALID_ARGUMENT:case B.NOT_FOUND:case B.ALREADY_EXISTS:case B.PERMISSION_DENIED:case B.FAILED_PRECONDITION:case B.ABORTED:case B.OUT_OF_RANGE:case B.UNIMPLEMENTED:case B.DATA_LOSS:return!0;default:return te(15467,{code:t})}}function IP(t){if(t===void 0)return mt("GRPC error has no .code"),B.UNKNOWN;switch(t){case vt.OK:return B.OK;case vt.CANCELLED:return B.CANCELLED;case vt.UNKNOWN:return B.UNKNOWN;case vt.DEADLINE_EXCEEDED:return B.DEADLINE_EXCEEDED;case vt.RESOURCE_EXHAUSTED:return B.RESOURCE_EXHAUSTED;case vt.INTERNAL:return B.INTERNAL;case vt.UNAVAILABLE:return B.UNAVAILABLE;case vt.UNAUTHENTICATED:return B.UNAUTHENTICATED;case vt.INVALID_ARGUMENT:return B.INVALID_ARGUMENT;case vt.NOT_FOUND:return B.NOT_FOUND;case vt.ALREADY_EXISTS:return B.ALREADY_EXISTS;case vt.PERMISSION_DENIED:return B.PERMISSION_DENIED;case vt.FAILED_PRECONDITION:return B.FAILED_PRECONDITION;case vt.ABORTED:return B.ABORTED;case vt.OUT_OF_RANGE:return B.OUT_OF_RANGE;case vt.UNIMPLEMENTED:return B.UNIMPLEMENTED;case vt.DATA_LOSS:return B.DATA_LOSS;default:return te(39323,{code:t})}}(Ce=vt||(vt={}))[Ce.OK=0]="OK",Ce[Ce.CANCELLED=1]="CANCELLED",Ce[Ce.UNKNOWN=2]="UNKNOWN",Ce[Ce.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",Ce[Ce.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",Ce[Ce.NOT_FOUND=5]="NOT_FOUND",Ce[Ce.ALREADY_EXISTS=6]="ALREADY_EXISTS",Ce[Ce.PERMISSION_DENIED=7]="PERMISSION_DENIED",Ce[Ce.UNAUTHENTICATED=16]="UNAUTHENTICATED",Ce[Ce.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",Ce[Ce.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",Ce[Ce.ABORTED=10]="ABORTED",Ce[Ce.OUT_OF_RANGE=11]="OUT_OF_RANGE",Ce[Ce.UNIMPLEMENTED=12]="UNIMPLEMENTED",Ce[Ce.INTERNAL=13]="INTERNAL",Ce[Ce.UNAVAILABLE=14]="UNAVAILABLE",Ce[Ce.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function JV(){return new TextEncoder}/**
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
 */const XV=new hi([4294967295,4294967295],0);function H1(t){const e=JV().encode(t),n=new yb;return n.update(e),new Uint8Array(n.digest())}function q1(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new hi([n,r],0),new hi([s,i],0)]}class Rv{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new hc(`Invalid padding: ${n}`);if(r<0)throw new hc(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new hc(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new hc(`Invalid padding when bitmap length is 0: ${n}`);this.ge=8*e.length-n,this.pe=hi.fromNumber(this.ge)}ye(e,n,r){let s=e.add(n.multiply(hi.fromNumber(r)));return s.compare(XV)===1&&(s=new hi([s.getBits(0),s.getBits(1)],0)),s.modulo(this.pe).toNumber()}we(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.ge===0)return!1;const n=H1(e),[r,s]=q1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);if(!this.we(o))return!1}return!0}static create(e,n,r){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new Rv(i,s,n);return r.forEach(a=>o.insert(a)),o}insert(e){if(this.ge===0)return;const n=H1(e),[r,s]=q1(n);for(let i=0;i<this.hashCount;i++){const o=this.ye(r,s,i);this.Se(o)}}Se(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class hc extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $u{constructor(e,n,r,s,i){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=s,this.resolvedLimboDocuments=i}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const s=new Map;return s.set(e,Mu.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new $u(ce.min(),s,new Ke(xe),Nn(),Ee())}}class Mu{constructor(e,n,r,s,i){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Mu(r,n,Ee(),Ee(),Ee())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ih{constructor(e,n,r,s){this.be=e,this.removedTargetIds=n,this.key=r,this.De=s}}class EP{constructor(e,n){this.targetId=e,this.Ce=n}}class TP{constructor(e,n,r=yt.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=s}}class K1{constructor(){this.ve=0,this.Fe=Q1(),this.Me=yt.EMPTY_BYTE_STRING,this.xe=!1,this.Oe=!0}get current(){return this.xe}get resumeToken(){return this.Me}get Ne(){return this.ve!==0}get Be(){return this.Oe}Le(e){e.approximateByteSize()>0&&(this.Oe=!0,this.Me=e)}ke(){let e=Ee(),n=Ee(),r=Ee();return this.Fe.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:n=n.add(s);break;case 1:r=r.add(s);break;default:te(38017,{changeType:i})}}),new Mu(this.Me,this.xe,e,n,r)}qe(){this.Oe=!1,this.Fe=Q1()}Qe(e,n){this.Oe=!0,this.Fe=this.Fe.insert(e,n)}$e(e){this.Oe=!0,this.Fe=this.Fe.remove(e)}Ue(){this.ve+=1}Ke(){this.ve-=1,ie(this.ve>=0,3241,{ve:this.ve})}We(){this.Oe=!0,this.xe=!0}}class ZV{constructor(e){this.Ge=e,this.ze=new Map,this.je=Nn(),this.Je=bd(),this.He=bd(),this.Ye=new Ke(xe)}Ze(e){for(const n of e.be)e.De&&e.De.isFoundDocument()?this.Xe(n,e.De):this.et(n,e.key,e.De);for(const n of e.removedTargetIds)this.et(n,e.key,e.De)}tt(e){this.forEachTarget(e,n=>{const r=this.nt(n);switch(e.state){case 0:this.rt(n)&&r.Le(e.resumeToken);break;case 1:r.Ke(),r.Ne||r.qe(),r.Le(e.resumeToken);break;case 2:r.Ke(),r.Ne||this.removeTarget(n);break;case 3:this.rt(n)&&(r.We(),r.Le(e.resumeToken));break;case 4:this.rt(n)&&(this.it(n),r.Le(e.resumeToken));break;default:te(56790,{state:e.state})}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.ze.forEach((r,s)=>{this.rt(s)&&n(s)})}st(e){const n=e.targetId,r=e.Ce.count,s=this.ot(n);if(s){const i=s.target;if(mf(i))if(r===0){const o=new Z(i.path);this.et(n,o,rt.newNoDocument(o,ce.min()))}else ie(r===1,20013,{expectedCount:r});else{const o=this._t(n);if(o!==r){const a=this.ut(e),c=a?this.ct(a,e,o):1;if(c!==0){this.it(n);const d=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Ye=this.Ye.insert(n,d)}}}}}ut(e){const n=e.Ce.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:s=0},hashCount:i=0}=n;let o,a;try{o=us(r).toUint8Array()}catch(c){if(c instanceof Gb)return iu("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{a=new Rv(o,s,i)}catch(c){return iu(c instanceof hc?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return a.ge===0?null:a}ct(e,n,r){return n.Ce.count===r-this.Pt(e,n.targetId)?0:2}Pt(e,n){const r=this.Ge.getRemoteKeysForTarget(n);let s=0;return r.forEach(i=>{const o=this.Ge.ht(),a=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(a)||(this.et(n,i,null),s++)}),s}Tt(e){const n=new Map;this.ze.forEach((i,o)=>{const a=this.ot(o);if(a){if(i.current&&mf(a.target)){const c=new Z(a.target.path);this.It(c).has(o)||this.Et(o,c)||this.et(o,c,rt.newNoDocument(c,e))}i.Be&&(n.set(o,i.ke()),i.qe())}});let r=Ee();this.He.forEach((i,o)=>{let a=!0;o.forEachWhile(c=>{const d=this.ot(c);return!d||d.purpose==="TargetPurposeLimboResolution"||(a=!1,!1)}),a&&(r=r.add(i))}),this.je.forEach((i,o)=>o.setReadTime(e));const s=new $u(e,n,this.Ye,this.je,r);return this.je=Nn(),this.Je=bd(),this.He=bd(),this.Ye=new Ke(xe),s}Xe(e,n){if(!this.rt(e))return;const r=this.Et(e,n.key)?2:0;this.nt(e).Qe(n.key,r),this.je=this.je.insert(n.key,n),this.Je=this.Je.insert(n.key,this.It(n.key).add(e)),this.He=this.He.insert(n.key,this.dt(n.key).add(e))}et(e,n,r){if(!this.rt(e))return;const s=this.nt(e);this.Et(e,n)?s.Qe(n,1):s.$e(n),this.He=this.He.insert(n,this.dt(n).delete(e)),this.He=this.He.insert(n,this.dt(n).add(e)),r&&(this.je=this.je.insert(n,r))}removeTarget(e){this.ze.delete(e)}_t(e){const n=this.nt(e).ke();return this.Ge.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}Ue(e){this.nt(e).Ue()}nt(e){let n=this.ze.get(e);return n||(n=new K1,this.ze.set(e,n)),n}dt(e){let n=this.He.get(e);return n||(n=new Fe(xe),this.He=this.He.insert(e,n)),n}It(e){let n=this.Je.get(e);return n||(n=new Fe(xe),this.Je=this.Je.insert(e,n)),n}rt(e){const n=this.ot(e)!==null;return n||H("WatchChangeAggregator","Detected inactive target",e),n}ot(e){const n=this.ze.get(e);return n&&n.Ne?null:this.Ge.At(e)}it(e){this.ze.set(e,new K1),this.Ge.getRemoteKeysForTarget(e).forEach(n=>{this.et(e,n,null)})}Et(e,n){return this.Ge.getRemoteKeysForTarget(e).has(n)}}function bd(){return new Ke(Z.comparator)}function Q1(){return new Ke(Z.comparator)}const e4={asc:"ASCENDING",desc:"DESCENDING"},t4={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},n4={and:"AND",or:"OR"};class r4{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function $y(t,e){return t.useProto3Json||Cu(e)?e:{value:e}}function tl(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function SP(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function s4(t,e){return tl(t,e.toTimestamp())}function Lt(t){return ie(!!t,49232),ce.fromTimestamp(function(n){const r=cs(n);return new Oe(r.seconds,r.nanos)}(t))}function kv(t,e){return My(t,e).canonicalString()}function My(t,e){const n=function(s){return new De(["projects",s.projectId,"databases",s.database])}(t).child("documents");return e===void 0?n:n.child(e)}function AP(t){const e=De.fromString(t);return ie($P(e),10190,{key:e.toString()}),e}function pu(t,e){return kv(t.databaseId,e.path)}function Xr(t,e){const n=AP(e);if(n.get(1)!==t.databaseId.projectId)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new Y(B.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new Z(CP(n))}function bP(t,e){return kv(t.databaseId,e)}function PP(t){const e=AP(t);return e.length===4?De.emptyPath():CP(e)}function Vy(t){return new De(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function CP(t){return ie(t.length>4&&t.get(4)==="documents",29091,{key:t.toString()}),t.popFirst(5)}function Y1(t,e,n){return{name:pu(t,e),fields:n.value.mapValue.fields}}function i4(t,e,n){const r=Xr(t,e.name),s=Lt(e.updateTime),i=e.createTime?Lt(e.createTime):ce.min(),o=new Ut({mapValue:{fields:e.fields}}),a=rt.newFoundDocument(r,s,i,o);return n&&a.setHasCommittedMutations(),n?a.setHasCommittedMutations():a}function o4(t,e){return"found"in e?function(r,s){ie(!!s.found,43571),s.found.name,s.found.updateTime;const i=Xr(r,s.found.name),o=Lt(s.found.updateTime),a=s.found.createTime?Lt(s.found.createTime):ce.min(),c=new Ut({mapValue:{fields:s.found.fields}});return rt.newFoundDocument(i,o,a,c)}(t,e):"missing"in e?function(r,s){ie(!!s.missing,3894),ie(!!s.readTime,22933);const i=Xr(r,s.missing),o=Lt(s.readTime);return rt.newNoDocument(i,o)}(t,e):te(7234,{result:e})}function a4(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:te(39313,{state:d})}(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=function(d,h){return d.useProto3Json?(ie(h===void 0||typeof h=="string",58123),yt.fromBase64String(h||"")):(ie(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),yt.fromUint8Array(h||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,a=o&&function(d){const h=d.code===void 0?B.UNKNOWN:IP(d.code);return new Y(h,d.message||"")}(o);n=new TP(r,s,i,a||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const s=Xr(t,r.document.name),i=Lt(r.document.updateTime),o=r.document.createTime?Lt(r.document.createTime):ce.min(),a=new Ut({mapValue:{fields:r.document.fields}}),c=rt.newFoundDocument(s,i,o,a),d=r.targetIds||[],h=r.removedTargetIds||[];n=new Ih(d,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const s=Xr(t,r.document),i=r.readTime?Lt(r.readTime):ce.min(),o=rt.newNoDocument(s,i),a=r.removedTargetIds||[];n=new Ih([],a,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const s=Xr(t,r.document),i=r.removedTargetIds||[];n=new Ih([],i,s,null)}else{if(!("filter"in e))return te(11601,{Rt:e});{e.filter;const r=e.filter;r.targetId;const{count:s=0,unchangedNames:i}=r,o=new YV(s,i),a=r.targetId;n=new EP(a,o)}}return n}function mu(t,e){let n;if(e instanceof yl)n={update:Y1(t,e.key,e.value)};else if(e instanceof xl)n={delete:pu(t,e.key)};else if(e instanceof gs)n={update:Y1(t,e.key,e.data),updateMask:f4(e.fieldMask)};else{if(!(e instanceof Av))return te(16599,{Vt:e.type});n={verify:pu(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(i,o){const a=o.transform;if(a instanceof Za)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(a instanceof Io)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:a.elements}};if(a instanceof Eo)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:a.elements}};if(a instanceof el)return{fieldPath:o.field.canonicalString(),increment:a.Ae};throw te(20930,{transform:o.transform})}(0,r))),e.precondition.isNone||(n.currentDocument=function(s,i){return i.updateTime!==void 0?{updateTime:s4(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:te(27497)}(t,e.precondition)),n}function Oy(t,e){const n=e.currentDocument?function(i){return i.updateTime!==void 0?ot.updateTime(Lt(i.updateTime)):i.exists!==void 0?ot.exists(i.exists):ot.none()}(e.currentDocument):ot.none(),r=e.updateTransforms?e.updateTransforms.map(s=>function(o,a){let c=null;if("setToServerValue"in a)ie(a.setToServerValue==="REQUEST_TIME",16630,{proto:a}),c=new Za;else if("appendMissingElements"in a){const h=a.appendMissingElements.values||[];c=new Io(h)}else if("removeAllFromArray"in a){const h=a.removeAllFromArray.values||[];c=new Eo(h)}else"increment"in a?c=new el(o,a.increment):te(16584,{proto:a});const d=it.fromServerFormat(a.fieldPath);return new Nu(d,c)}(t,s)):[];if(e.update){e.update.name;const s=Xr(t,e.update.name),i=new Ut({mapValue:{fields:e.update.fields}});if(e.updateMask){const o=function(c){const d=c.fieldPaths||[];return new yn(d.map(h=>it.fromServerFormat(h)))}(e.updateMask);return new gs(s,i,o,n,r)}return new yl(s,i,n,r)}if(e.delete){const s=Xr(t,e.delete);return new xl(s,n)}if(e.verify){const s=Xr(t,e.verify);return new Av(s,n)}return te(1463,{proto:e})}function l4(t,e){return t&&t.length>0?(ie(e!==void 0,14353),t.map(n=>function(s,i){let o=s.updateTime?Lt(s.updateTime):Lt(i);return o.isEqual(ce.min())&&(o=Lt(i)),new qV(o,s.transformResults||[])}(n,e))):[]}function RP(t,e){return{documents:[bP(t,e.path)]}}function kP(t,e){const n={structuredQuery:{}},r=e.path;let s;e.collectionGroup!==null?(s=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=bP(t,s);const i=function(d){if(d.length!==0)return NP(Ue.create(d,"and"))}(e.filters);i&&(n.structuredQuery.where=i);const o=function(d){if(d.length!==0)return d.map(h=>function(m){return{field:ta(m.field),direction:u4(m.dir)}}(h))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const a=$y(t,e.limit);return a!==null&&(n.structuredQuery.limit=a),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{ft:n,parent:s}}function jP(t){let e=PP(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let s=null;if(r>0){ie(r===1,65062);const h=n.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];n.where&&(i=function(f){const m=DP(f);return m instanceof Ue&&Ev(m)?m.getFilters():[m]}(n.where));let o=[];n.orderBy&&(o=function(f){return f.map(m=>function(y){return new pf(na(y.field),function(E){switch(E){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(y.direction))}(m))}(n.orderBy));let a=null;n.limit&&(a=function(f){let m;return m=typeof f=="object"?f.value:f,Cu(m)?null:m}(n.limit));let c=null;n.startAt&&(c=function(f){const m=!!f.before,w=f.values||[];return new Ja(w,m)}(n.startAt));let d=null;return n.endAt&&(d=function(f){const m=!f.before,w=f.values||[];return new Ja(w,m)}(n.endAt)),oP(e,s,o,i,a,"F",c,d)}function c4(t,e){const n=function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return te(28987,{purpose:s})}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function DP(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=na(n.unaryFilter.field);return be.create(r,"==",{doubleValue:NaN});case"IS_NULL":const s=na(n.unaryFilter.field);return be.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=na(n.unaryFilter.field);return be.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=na(n.unaryFilter.field);return be.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return te(61313);default:return te(60726)}}(t):t.fieldFilter!==void 0?function(n){return be.create(na(n.fieldFilter.field),function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return te(58110);default:return te(50506)}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return Ue.create(n.compositeFilter.filters.map(r=>DP(r)),function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return te(1026)}}(n.compositeFilter.op))}(t):te(30097,{filter:t})}function u4(t){return e4[t]}function d4(t){return t4[t]}function h4(t){return n4[t]}function ta(t){return{fieldPath:t.canonicalString()}}function na(t){return it.fromServerFormat(t.fieldPath)}function NP(t){return t instanceof be?function(n){if(n.op==="=="){if(N1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NAN"}};if(D1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(N1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NOT_NAN"}};if(D1(n.value))return{unaryFilter:{field:ta(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:ta(n.field),op:d4(n.op),value:n.value}}}(t):t instanceof Ue?function(n){const r=n.getFilters().map(s=>NP(s));return r.length===1?r[0]:{compositeFilter:{op:h4(n.op),filters:r}}}(t):te(54877,{filter:t})}function f4(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function $P(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kr{constructor(e,n,r,s,i=ce.min(),o=ce.min(),a=yt.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=a,this.expectedCount=c}withSequenceNumber(e){return new Kr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new Kr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new Kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new Kr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MP{constructor(e){this.yt=e}}function p4(t,e){let n;if(e.document)n=i4(t.yt,e.document,!!e.hasCommittedMutations);else if(e.noDocument){const r=Z.fromSegments(e.noDocument.path),s=So(e.noDocument.readTime);n=rt.newNoDocument(r,s),e.hasCommittedMutations&&n.setHasCommittedMutations()}else{if(!e.unknownDocument)return te(56709);{const r=Z.fromSegments(e.unknownDocument.path),s=So(e.unknownDocument.version);n=rt.newUnknownDocument(r,s)}}return e.readTime&&n.setReadTime(function(s){const i=new Oe(s[0],s[1]);return ce.fromTimestamp(i)}(e.readTime)),n}function J1(t,e){const n=e.key,r={prefixPath:n.getCollectionPath().popLast().toArray(),collectionGroup:n.collectionGroup,documentId:n.path.lastSegment(),readTime:yf(e.readTime),hasCommittedMutations:e.hasCommittedMutations};if(e.isFoundDocument())r.document=function(i,o){return{name:pu(i,o.key),fields:o.data.value.mapValue.fields,updateTime:tl(i,o.version.toTimestamp()),createTime:tl(i,o.createTime.toTimestamp())}}(t.yt,e);else if(e.isNoDocument())r.noDocument={path:n.path.toArray(),readTime:To(e.version)};else{if(!e.isUnknownDocument())return te(57904,{document:e});r.unknownDocument={path:n.path.toArray(),version:To(e.version)}}return r}function yf(t){const e=t.toTimestamp();return[e.seconds,e.nanoseconds]}function To(t){const e=t.toTimestamp();return{seconds:e.seconds,nanoseconds:e.nanoseconds}}function So(t){const e=new Oe(t.seconds,t.nanoseconds);return ce.fromTimestamp(e)}function Ki(t,e){const n=(e.baseMutations||[]).map(i=>Oy(t.yt,i));for(let i=0;i<e.mutations.length-1;++i){const o=e.mutations[i];if(i+1<e.mutations.length&&e.mutations[i+1].transform!==void 0){const a=e.mutations[i+1];o.updateTransforms=a.transform.fieldTransforms,e.mutations.splice(i+1,1),++i}}const r=e.mutations.map(i=>Oy(t.yt,i)),s=Oe.fromMillis(e.localWriteTimeMs);return new bv(e.batchId,s,n,r)}function fc(t){const e=So(t.readTime),n=t.lastLimboFreeSnapshotVersion!==void 0?So(t.lastLimboFreeSnapshotVersion):ce.min();let r;return r=function(i){return i.documents!==void 0}(t.query)?function(i){const o=i.documents.length;return ie(o===1,1966,{count:o}),Mn(ju(PP(i.documents[0])))}(t.query):function(i){return Mn(jP(i))}(t.query),new Kr(r,t.targetId,"TargetPurposeListen",t.lastListenSequenceNumber,e,n,yt.fromBase64String(t.resumeToken))}function VP(t,e){const n=To(e.snapshotVersion),r=To(e.lastLimboFreeSnapshotVersion);let s;s=mf(e.target)?RP(t.yt,e.target):kP(t.yt,e.target).ft;const i=e.resumeToken.toBase64();return{targetId:e.targetId,canonicalId:wo(e.target),readTime:n,resumeToken:i,lastListenSequenceNumber:e.sequenceNumber,lastLimboFreeSnapshotVersion:r,query:s}}function OP(t){const e=jP({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?Ny(e,e.limit,"L"):e}function Lm(t,e){return new Cv(e.largestBatchId,Oy(t.yt,e.overlayMutation))}function X1(t,e){const n=e.path.lastSegment();return[t,tn(e.path.popLast()),n]}function Z1(t,e,n,r){return{indexId:t,uid:e,sequenceNumber:n,readTime:To(r.readTime),documentKey:tn(r.documentKey.path),largestBatchId:r.largestBatchId}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m4{getBundleMetadata(e,n){return eI(e).get(n).next(r=>{if(r)return function(i){return{id:i.bundleId,createTime:So(i.createTime),version:i.version}}(r)})}saveBundleMetadata(e,n){return eI(e).put(function(s){return{bundleId:s.id,createTime:To(Lt(s.createTime)),version:s.version}}(n))}getNamedQuery(e,n){return tI(e).get(n).next(r=>{if(r)return function(i){return{name:i.name,query:OP(i.bundledQuery),readTime:So(i.readTime)}}(r)})}saveNamedQuery(e,n){return tI(e).put(function(s){return{name:s.name,readTime:To(Lt(s.readTime)),bundledQuery:s.bundledQuery}}(n))}}function eI(t){return kt(t,hp)}function tI(t){return kt(t,fp)}/**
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
 */class wp{constructor(e,n){this.serializer=e,this.userId=n}static wt(e,n){const r=n.uid||"";return new wp(e,r)}getOverlay(e,n){return Yl(e).get(X1(this.userId,n)).next(r=>r?Lm(this.serializer,r):null)}getOverlays(e,n){const r=Rr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){const s=[];return r.forEach((i,o)=>{const a=new Cv(n,o);s.push(this.St(e,a))}),O.waitFor(s)}removeOverlaysForBatchId(e,n,r){const s=new Set;n.forEach(o=>s.add(tn(o.getCollectionPath())));const i=[];return s.forEach(o=>{const a=IDBKeyRange.bound([this.userId,o,r],[this.userId,o,r+1],!1,!0);i.push(Yl(e).Z(by,a))}),O.waitFor(i)}getOverlaysForCollection(e,n,r){const s=Rr(),i=tn(n),o=IDBKeyRange.bound([this.userId,i,r],[this.userId,i,Number.POSITIVE_INFINITY],!0);return Yl(e).J(by,o).next(a=>{for(const c of a){const d=Lm(this.serializer,c);s.set(d.getKey(),d)}return s})}getOverlaysForCollectionGroup(e,n,r,s){const i=Rr();let o;const a=IDBKeyRange.bound([this.userId,n,r],[this.userId,n,Number.POSITIVE_INFINITY],!0);return Yl(e).ee({index:Ob,range:a},(c,d,h)=>{const f=Lm(this.serializer,d);i.size()<s||f.largestBatchId===o?(i.set(f.getKey(),f),o=f.largestBatchId):h.done()}).next(()=>i)}St(e,n){return Yl(e).put(function(s,i,o){const[a,c,d]=X1(i,o.mutation.key);return{userId:i,collectionPath:c,documentId:d,collectionGroup:o.mutation.key.getCollectionGroup(),largestBatchId:o.largestBatchId,overlayMutation:mu(s.yt,o.mutation)}}(this.serializer,this.userId,n))}}function Yl(t){return kt(t,pp)}/**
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
 */class g4{bt(e){return kt(e,yv)}getSessionToken(e){return this.bt(e).get("sessionToken").next(n=>{const r=n==null?void 0:n.value;return r?yt.fromUint8Array(r):yt.EMPTY_BYTE_STRING})}setSessionToken(e,n){return this.bt(e).put({name:"sessionToken",value:n.toUint8Array()})}}/**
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
 */class Qi{constructor(){}Dt(e,n){this.Ct(e,n),n.vt()}Ct(e,n){if("nullValue"in e)this.Ft(n,5);else if("booleanValue"in e)this.Ft(n,10),n.Mt(e.booleanValue?1:0);else if("integerValue"in e)this.Ft(n,15),n.Mt(tt(e.integerValue));else if("doubleValue"in e){const r=tt(e.doubleValue);isNaN(r)?this.Ft(n,13):(this.Ft(n,15),au(r)?n.Mt(0):n.Mt(r))}else if("timestampValue"in e){let r=e.timestampValue;this.Ft(n,20),typeof r=="string"&&(r=cs(r)),n.xt(`${r.seconds||""}`),n.Mt(r.nanos||0)}else if("stringValue"in e)this.Ot(e.stringValue,n),this.Nt(n);else if("bytesValue"in e)this.Ft(n,30),n.Bt(us(e.bytesValue)),this.Nt(n);else if("referenceValue"in e)this.Lt(e.referenceValue,n);else if("geoPointValue"in e){const r=e.geoPointValue;this.Ft(n,45),n.Mt(r.latitude||0),n.Mt(r.longitude||0)}else"mapValue"in e?Yb(e)?this.Ft(n,Number.MAX_SAFE_INTEGER):gp(e)?this.kt(e.mapValue,n):(this.qt(e.mapValue,n),this.Nt(n)):"arrayValue"in e?(this.Qt(e.arrayValue,n),this.Nt(n)):te(19022,{$t:e})}Ot(e,n){this.Ft(n,25),this.Ut(e,n)}Ut(e,n){n.xt(e)}qt(e,n){const r=e.fields||{};this.Ft(n,55);for(const s of Object.keys(r))this.Ot(s,n),this.Ct(r[s],n)}kt(e,n){var o,a;const r=e.fields||{};this.Ft(n,53);const s=Qa,i=((a=(o=r[s].arrayValue)==null?void 0:o.values)==null?void 0:a.length)||0;this.Ft(n,15),n.Mt(tt(i)),this.Ot(s,n),this.Ct(r[s],n)}Qt(e,n){const r=e.values||[];this.Ft(n,50);for(const s of r)this.Ct(s,n)}Lt(e,n){this.Ft(n,37),Z.fromName(e).path.forEach(r=>{this.Ft(n,60),this.Ut(r,n)})}Ft(e,n){e.Mt(n)}Nt(e){e.Mt(2)}}Qi.Kt=new Qi;/**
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
 */const Wo=255;function y4(t){if(t===0)return 8;let e=0;return t>>4||(e+=4,t<<=4),t>>6||(e+=2,t<<=2),t>>7||(e+=1),e}function nI(t){const e=64-function(r){let s=0;for(let i=0;i<8;++i){const o=y4(255&r[i]);if(s+=o,o!==8)break}return s}(t);return Math.ceil(e/8)}class x4{constructor(){this.buffer=new Uint8Array(1024),this.position=0}Wt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Gt(r.value),r=n.next();this.zt()}jt(e){const n=e[Symbol.iterator]();let r=n.next();for(;!r.done;)this.Jt(r.value),r=n.next();this.Ht()}Yt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Gt(r);else if(r<2048)this.Gt(960|r>>>6),this.Gt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Gt(480|r>>>12),this.Gt(128|63&r>>>6),this.Gt(128|63&r);else{const s=n.codePointAt(0);this.Gt(240|s>>>18),this.Gt(128|63&s>>>12),this.Gt(128|63&s>>>6),this.Gt(128|63&s)}}this.zt()}Zt(e){for(const n of e){const r=n.charCodeAt(0);if(r<128)this.Jt(r);else if(r<2048)this.Jt(960|r>>>6),this.Jt(128|63&r);else if(n<"\uD800"||"\uDBFF"<n)this.Jt(480|r>>>12),this.Jt(128|63&r>>>6),this.Jt(128|63&r);else{const s=n.codePointAt(0);this.Jt(240|s>>>18),this.Jt(128|63&s>>>12),this.Jt(128|63&s>>>6),this.Jt(128|63&s)}}this.Ht()}Xt(e){const n=this.en(e),r=nI(n);this.tn(1+r),this.buffer[this.position++]=255&r;for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=255&n[s]}nn(e){const n=this.en(e),r=nI(n);this.tn(1+r),this.buffer[this.position++]=~(255&r);for(let s=n.length-r;s<n.length;++s)this.buffer[this.position++]=~(255&n[s])}rn(){this.sn(Wo),this.sn(255)}_n(){this.an(Wo),this.an(255)}reset(){this.position=0}seed(e){this.tn(e.length),this.buffer.set(e,this.position),this.position+=e.length}un(){return this.buffer.slice(0,this.position)}en(e){const n=function(i){const o=new DataView(new ArrayBuffer(8));return o.setFloat64(0,i,!1),new Uint8Array(o.buffer)}(e),r=!!(128&n[0]);n[0]^=r?255:128;for(let s=1;s<n.length;++s)n[s]^=r?255:0;return n}Gt(e){const n=255&e;n===0?(this.sn(0),this.sn(255)):n===Wo?(this.sn(Wo),this.sn(0)):this.sn(n)}Jt(e){const n=255&e;n===0?(this.an(0),this.an(255)):n===Wo?(this.an(Wo),this.an(0)):this.an(e)}zt(){this.sn(0),this.sn(1)}Ht(){this.an(0),this.an(1)}sn(e){this.tn(1),this.buffer[this.position++]=e}an(e){this.tn(1),this.buffer[this.position++]=~e}tn(e){const n=e+this.position;if(n<=this.buffer.length)return;let r=2*this.buffer.length;r<n&&(r=n);const s=new Uint8Array(r);s.set(this.buffer),this.buffer=s}}class v4{constructor(e){this.cn=e}Bt(e){this.cn.Wt(e)}xt(e){this.cn.Yt(e)}Mt(e){this.cn.Xt(e)}vt(){this.cn.rn()}}class _4{constructor(e){this.cn=e}Bt(e){this.cn.jt(e)}xt(e){this.cn.Zt(e)}Mt(e){this.cn.nn(e)}vt(){this.cn._n()}}class Jl{constructor(){this.cn=new x4,this.ln=new v4(this.cn),this.hn=new _4(this.cn)}seed(e){this.cn.seed(e)}Pn(e){return e===0?this.ln:this.hn}un(){return this.cn.un()}reset(){this.cn.reset()}}/**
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
 */class Yi{constructor(e,n,r,s){this.Tn=e,this.In=n,this.En=r,this.dn=s}An(){const e=this.dn.length,n=e===0||this.dn[e-1]===255?e+1:e,r=new Uint8Array(n);return r.set(this.dn,0),n!==e?r.set([0],this.dn.length):++r[r.length-1],new Yi(this.Tn,this.In,this.En,r)}Rn(e,n,r){return{indexId:this.Tn,uid:e,arrayValue:Eh(this.En),directionalValue:Eh(this.dn),orderedDocumentKey:Eh(n),documentKey:r.path.toArray()}}Vn(e,n,r){const s=this.Rn(e,n,r);return[s.indexId,s.uid,s.arrayValue,s.directionalValue,s.orderedDocumentKey,s.documentKey]}}function js(t,e){let n=t.Tn-e.Tn;return n!==0?n:(n=rI(t.En,e.En),n!==0?n:(n=rI(t.dn,e.dn),n!==0?n:Z.comparator(t.In,e.In)))}function rI(t,e){for(let n=0;n<t.length&&n<e.length;++n){const r=t[n]-e[n];if(r!==0)return r}return t.length-e.length}function Eh(t){return ub()?function(n){let r="";for(let s=0;s<n.length;s++)r+=String.fromCharCode(n[s]);return r}(t):t}function sI(t){return typeof t!="string"?t:function(n){const r=new Uint8Array(n.length);for(let s=0;s<n.length;s++)r[s]=n.charCodeAt(s);return r}(t)}class iI{constructor(e){this.mn=new Fe((n,r)=>it.comparator(n.field,r.field)),this.collectionId=e.collectionGroup!=null?e.collectionGroup:e.path.lastSegment(),this.fn=e.orderBy,this.gn=[];for(const n of e.filters){const r=n;r.isInequality()?this.mn=this.mn.add(r):this.gn.push(r)}}get pn(){return this.mn.size>1}yn(e){if(ie(e.collectionGroup===this.collectionId,49279),this.pn)return!1;const n=Ty(e);if(n!==void 0&&!this.wn(n))return!1;const r=Wi(e);let s=new Set,i=0,o=0;for(;i<r.length&&this.wn(r[i]);++i)s=s.add(r[i].fieldPath.canonicalString());if(i===r.length)return!0;if(this.mn.size>0){const a=this.mn.getIterator().getNext();if(!s.has(a.field.canonicalString())){const c=r[i];if(!this.Sn(a,c)||!this.bn(this.fn[o++],c))return!1}++i}for(;i<r.length;++i){const a=r[i];if(o>=this.fn.length||!this.bn(this.fn[o++],a))return!1}return!0}Dn(){if(this.pn)return null;let e=new Fe(it.comparator);const n=[];for(const r of this.gn)if(!r.field.isKeyField())if(r.op==="array-contains"||r.op==="array-contains-any")n.push(new mh(r.field,2));else{if(e.has(r.field))continue;e=e.add(r.field),n.push(new mh(r.field,0))}for(const r of this.fn)r.field.isKeyField()||e.has(r.field)||(e=e.add(r.field),n.push(new mh(r.field,r.dir==="asc"?0:1)));return new cf(cf.UNKNOWN_ID,this.collectionId,n,ou.empty())}wn(e){for(const n of this.gn)if(this.Sn(n,e))return!0;return!1}Sn(e,n){if(e===void 0||!e.field.isEqual(n.fieldPath))return!1;const r=e.op==="array-contains"||e.op==="array-contains-any";return n.kind===2===r}bn(e,n){return!!e.field.isEqual(n.fieldPath)&&(n.kind===0&&e.dir==="asc"||n.kind===1&&e.dir==="desc")}}/**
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
 */function LP(t){var n,r;if(ie(t instanceof be||t instanceof Ue,20012),t instanceof be){if(t instanceof iP){const s=((r=(n=t.value.arrayValue)==null?void 0:n.values)==null?void 0:r.map(i=>be.create(t.field,"==",i)))||[];return Ue.create(s,"or")}return t}const e=t.filters.map(s=>LP(s));return Ue.create(e,t.op)}function w4(t){if(t.getFilters().length===0)return[];const e=zy(LP(t));return ie(FP(e),7391),Ly(e)||Fy(e)?[e]:e.getFilters()}function Ly(t){return t instanceof be}function Fy(t){return t instanceof Ue&&Ev(t)}function FP(t){return Ly(t)||Fy(t)||function(n){if(n instanceof Ue&&ky(n)){for(const r of n.getFilters())if(!Ly(r)&&!Fy(r))return!1;return!0}return!1}(t)}function zy(t){if(ie(t instanceof be||t instanceof Ue,34018),t instanceof be)return t;if(t.filters.length===1)return zy(t.filters[0]);const e=t.filters.map(r=>zy(r));let n=Ue.create(e,t.op);return n=xf(n),FP(n)?n:(ie(n instanceof Ue,64498),ie(Xa(n),40251),ie(n.filters.length>1,57927),n.filters.reduce((r,s)=>jv(r,s)))}function jv(t,e){let n;return ie(t instanceof be||t instanceof Ue,38388),ie(e instanceof be||e instanceof Ue,25473),n=t instanceof be?e instanceof be?function(s,i){return Ue.create([s,i],"and")}(t,e):oI(t,e):e instanceof be?oI(e,t):function(s,i){if(ie(s.filters.length>0&&i.filters.length>0,48005),Xa(s)&&Xa(i))return nP(s,i.getFilters());const o=ky(s)?s:i,a=ky(s)?i:s,c=o.filters.map(d=>jv(d,a));return Ue.create(c,"or")}(t,e),xf(n)}function oI(t,e){if(Xa(e))return nP(e,t.getFilters());{const n=e.filters.map(r=>jv(t,r));return Ue.create(n,"or")}}function xf(t){if(ie(t instanceof be||t instanceof Ue,11850),t instanceof be)return t;const e=t.getFilters();if(e.length===1)return xf(e[0]);if(eP(t))return t;const n=e.map(s=>xf(s)),r=[];return n.forEach(s=>{s instanceof be?r.push(s):s instanceof Ue&&(s.op===t.op?r.push(...s.filters):r.push(s))}),r.length===1?r[0]:Ue.create(r,t.op)}/**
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
 */class I4{constructor(){this.Cn=new Dv}addToCollectionParentIndex(e,n){return this.Cn.add(n),O.resolve()}getCollectionParents(e,n){return O.resolve(this.Cn.getEntries(n))}addFieldIndex(e,n){return O.resolve()}deleteFieldIndex(e,n){return O.resolve()}deleteAllFieldIndexes(e){return O.resolve()}createTargetIndexes(e,n){return O.resolve()}getDocumentsMatchingTarget(e,n){return O.resolve(null)}getIndexType(e,n){return O.resolve(0)}getFieldIndexes(e,n){return O.resolve([])}getNextCollectionGroupToUpdate(e){return O.resolve(null)}getMinOffset(e,n){return O.resolve(On.min())}getMinOffsetFromCollectionGroup(e,n){return O.resolve(On.min())}updateCollectionGroup(e,n,r){return O.resolve()}updateIndexEntries(e,n){return O.resolve()}}class Dv{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n]||new Fe(De.comparator),i=!s.has(r);return this.index[n]=s.add(r),i}has(e){const n=e.lastSegment(),r=e.popLast(),s=this.index[n];return s&&s.has(r)}getEntries(e){return(this.index[e]||new Fe(De.comparator)).toArray()}}/**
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
 */const aI="IndexedDbIndexManager",Pd=new Uint8Array(0);class E4{constructor(e,n){this.databaseId=n,this.vn=new Dv,this.Fn=new ms(r=>wo(r),(r,s)=>ku(r,s)),this.uid=e.uid||""}addToCollectionParentIndex(e,n){if(!this.vn.has(n)){const r=n.lastSegment(),s=n.popLast();e.addOnCommittedListener(()=>{this.vn.add(n)});const i={collectionId:r,parent:tn(s)};return lI(e).put(i)}return O.resolve()}getCollectionParents(e,n){const r=[],s=IDBKeyRange.bound([n,""],[Tb(n),""],!1,!0);return lI(e).J(s).next(i=>{for(const o of i){if(o.collectionId!==n)break;r.push(Cr(o.parent))}return r})}addFieldIndex(e,n){const r=Xl(e),s=function(a){return{indexId:a.indexId,collectionGroup:a.collectionGroup,fields:a.fields.map(c=>[c.fieldPath.canonicalString(),c.kind])}}(n);delete s.indexId;const i=r.add(s);if(n.indexState){const o=qo(e);return i.next(a=>{o.put(Z1(a,this.uid,n.indexState.sequenceNumber,n.indexState.offset))})}return i.next()}deleteFieldIndex(e,n){const r=Xl(e),s=qo(e),i=Ho(e);return r.delete(n.indexId).next(()=>s.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0))).next(()=>i.delete(IDBKeyRange.bound([n.indexId],[n.indexId+1],!1,!0)))}deleteAllFieldIndexes(e){const n=Xl(e),r=Ho(e),s=qo(e);return n.Z().next(()=>r.Z()).next(()=>s.Z())}createTargetIndexes(e,n){return O.forEach(this.Mn(n),r=>this.getIndexType(e,r).next(s=>{if(s===0||s===1){const i=new iI(r).Dn();if(i!=null)return this.addFieldIndex(e,i)}}))}getDocumentsMatchingTarget(e,n){const r=Ho(e);let s=!0;const i=new Map;return O.forEach(this.Mn(n),o=>this.xn(e,o).next(a=>{s&&(s=!!a),i.set(o,a)})).next(()=>{if(s){let o=Ee();const a=[];return O.forEach(i,(c,d)=>{H(aI,`Using index ${function(_){return`id=${_.indexId}|cg=${_.collectionGroup}|f=${_.fields.map(j=>`${j.fieldPath}:${j.kind}`).join(",")}`}(c)} to execute ${wo(n)}`);const h=function(_,j){const N=Ty(j);if(N===void 0)return null;for(const D of gf(_,N.fieldPath))switch(D.op){case"array-contains-any":return D.value.arrayValue.values||[];case"array-contains":return[D.value]}return null}(d,c),f=function(_,j){const N=new Map;for(const D of Wi(j))for(const T of gf(_,D.fieldPath))switch(T.op){case"==":case"in":N.set(D.fieldPath.canonicalString(),T.value);break;case"not-in":case"!=":return N.set(D.fieldPath.canonicalString(),T.value),Array.from(N.values())}return null}(d,c),m=function(_,j){const N=[];let D=!0;for(const T of Wi(j)){const x=T.kind===0?L1(_,T.fieldPath,_.startAt):F1(_,T.fieldPath,_.startAt);N.push(x.value),D&&(D=x.inclusive)}return new Ja(N,D)}(d,c),w=function(_,j){const N=[];let D=!0;for(const T of Wi(j)){const x=T.kind===0?F1(_,T.fieldPath,_.endAt):L1(_,T.fieldPath,_.endAt);N.push(x.value),D&&(D=x.inclusive)}return new Ja(N,D)}(d,c),y=this.On(c,d,m),A=this.On(c,d,w),E=this.Nn(c,d,f),I=this.Bn(c.indexId,h,y,m.inclusive,A,w.inclusive,E);return O.forEach(I,v=>r.Y(v,n.limit).next(_=>{_.forEach(j=>{const N=Z.fromSegments(j.documentKey);o.has(N)||(o=o.add(N),a.push(N))})}))}).next(()=>a)}return O.resolve(null)})}Mn(e){let n=this.Fn.get(e);return n||(e.filters.length===0?n=[e]:n=w4(Ue.create(e.filters,"and")).map(r=>Dy(e.path,e.collectionGroup,e.orderBy,r.getFilters(),e.limit,e.startAt,e.endAt)),this.Fn.set(e,n),n)}Bn(e,n,r,s,i,o,a){const c=(n!=null?n.length:1)*Math.max(r.length,i.length),d=c/(n!=null?n.length:1),h=[];for(let f=0;f<c;++f){const m=n?this.Ln(n[f/d]):Pd,w=this.kn(e,m,r[f%d],s),y=this.qn(e,m,i[f%d],o),A=a.map(E=>this.kn(e,m,E,!0));h.push(...this.createRange(w,y,A))}return h}kn(e,n,r,s){const i=new Yi(e,Z.empty(),n,r);return s?i:i.An()}qn(e,n,r,s){const i=new Yi(e,Z.empty(),n,r);return s?i.An():i}xn(e,n){const r=new iI(n),s=n.collectionGroup!=null?n.collectionGroup:n.path.lastSegment();return this.getFieldIndexes(e,s).next(i=>{let o=null;for(const a of i)r.yn(a)&&(!o||a.fields.length>o.fields.length)&&(o=a);return o})}getIndexType(e,n){let r=2;const s=this.Mn(n);return O.forEach(s,i=>this.xn(e,i).next(o=>{o?r!==0&&o.fields.length<function(c){let d=new Fe(it.comparator),h=!1;for(const f of c.filters)for(const m of f.getFlattenedFilters())m.field.isKeyField()||(m.op==="array-contains"||m.op==="array-contains-any"?h=!0:d=d.add(m.field));for(const f of c.orderBy)f.field.isKeyField()||(d=d.add(f.field));return d.size+(h?1:0)}(i)&&(r=1):r=0})).next(()=>function(o){return o.limit!==null}(n)&&s.length>1&&r===2?1:r)}Qn(e,n){const r=new Jl;for(const s of Wi(e)){const i=n.data.field(s.fieldPath);if(i==null)return null;const o=r.Pn(s.kind);Qi.Kt.Dt(i,o)}return r.un()}Ln(e){const n=new Jl;return Qi.Kt.Dt(e,n.Pn(0)),n.un()}$n(e,n){const r=new Jl;return Qi.Kt.Dt(Iv(this.databaseId,n),r.Pn(function(i){const o=Wi(i);return o.length===0?0:o[o.length-1].kind}(e))),r.un()}Nn(e,n,r){if(r===null)return[];let s=[];s.push(new Jl);let i=0;for(const o of Wi(e)){const a=r[i++];for(const c of s)if(this.Un(n,o.fieldPath)&&fu(a))s=this.Kn(s,o,a);else{const d=c.Pn(o.kind);Qi.Kt.Dt(a,d)}}return this.Wn(s)}On(e,n,r){return this.Nn(e,n,r.position)}Wn(e){const n=[];for(let r=0;r<e.length;++r)n[r]=e[r].un();return n}Kn(e,n,r){const s=[...e],i=[];for(const o of r.arrayValue.values||[])for(const a of s){const c=new Jl;c.seed(a.un()),Qi.Kt.Dt(o,c.Pn(n.kind)),i.push(c)}return i}Un(e,n){return!!e.filters.find(r=>r instanceof be&&r.field.isEqual(n)&&(r.op==="in"||r.op==="not-in"))}getFieldIndexes(e,n){const r=Xl(e),s=qo(e);return(n?r.J(Ay,IDBKeyRange.bound(n,n)):r.J()).next(i=>{const o=[];return O.forEach(i,a=>s.get([a.indexId,this.uid]).next(c=>{o.push(function(h,f){const m=f?new ou(f.sequenceNumber,new On(So(f.readTime),new Z(Cr(f.documentKey)),f.largestBatchId)):ou.empty(),w=h.fields.map(([y,A])=>new mh(it.fromServerFormat(y),A));return new cf(h.indexId,h.collectionGroup,w,m)}(a,c))})).next(()=>o)})}getNextCollectionGroupToUpdate(e){return this.getFieldIndexes(e).next(n=>n.length===0?null:(n.sort((r,s)=>{const i=r.indexState.sequenceNumber-s.indexState.sequenceNumber;return i!==0?i:xe(r.collectionGroup,s.collectionGroup)}),n[0].collectionGroup))}updateCollectionGroup(e,n,r){const s=Xl(e),i=qo(e);return this.Gn(e).next(o=>s.J(Ay,IDBKeyRange.bound(n,n)).next(a=>O.forEach(a,c=>i.put(Z1(c.indexId,this.uid,o,r)))))}updateIndexEntries(e,n){const r=new Map;return O.forEach(n,(s,i)=>{const o=r.get(s.collectionGroup);return(o?O.resolve(o):this.getFieldIndexes(e,s.collectionGroup)).next(a=>(r.set(s.collectionGroup,a),O.forEach(a,c=>this.zn(e,s,c).next(d=>{const h=this.jn(i,c);return d.isEqual(h)?O.resolve():this.Jn(e,i,c,d,h)}))))})}Hn(e,n,r,s){return Ho(e).put(s.Rn(this.uid,this.$n(r,n.key),n.key))}Yn(e,n,r,s){return Ho(e).delete(s.Vn(this.uid,this.$n(r,n.key),n.key))}zn(e,n,r){const s=Ho(e);let i=new Fe(js);return s.ee({index:Vb,range:IDBKeyRange.only([r.indexId,this.uid,Eh(this.$n(r,n))])},(o,a)=>{i=i.add(new Yi(r.indexId,n,sI(a.arrayValue),sI(a.directionalValue)))}).next(()=>i)}jn(e,n){let r=new Fe(js);const s=this.Qn(n,e);if(s==null)return r;const i=Ty(n);if(i!=null){const o=e.data.field(i.fieldPath);if(fu(o))for(const a of o.arrayValue.values||[])r=r.add(new Yi(n.indexId,e.key,this.Ln(a),s))}else r=r.add(new Yi(n.indexId,e.key,Pd,s));return r}Jn(e,n,r,s,i){H(aI,"Updating index entries for document '%s'",n.key);const o=[];return function(c,d,h,f,m){const w=c.getIterator(),y=d.getIterator();let A=Go(w),E=Go(y);for(;A||E;){let I=!1,v=!1;if(A&&E){const _=h(A,E);_<0?v=!0:_>0&&(I=!0)}else A!=null?v=!0:I=!0;I?(f(E),E=Go(y)):v?(m(A),A=Go(w)):(A=Go(w),E=Go(y))}}(s,i,js,a=>{o.push(this.Hn(e,n,r,a))},a=>{o.push(this.Yn(e,n,r,a))}),O.waitFor(o)}Gn(e){let n=1;return qo(e).ee({index:Mb,reverse:!0,range:IDBKeyRange.upperBound([this.uid,Number.MAX_SAFE_INTEGER])},(r,s,i)=>{i.done(),n=s.sequenceNumber+1}).next(()=>n)}createRange(e,n,r){r=r.sort((o,a)=>js(o,a)).filter((o,a,c)=>!a||js(o,c[a-1])!==0);const s=[];s.push(e);for(const o of r){const a=js(o,e),c=js(o,n);if(a===0)s[0]=e.An();else if(a>0&&c<0)s.push(o),s.push(o.An());else if(c>0)break}s.push(n);const i=[];for(let o=0;o<s.length;o+=2){if(this.Zn(s[o],s[o+1]))return[];const a=s[o].Vn(this.uid,Pd,Z.empty()),c=s[o+1].Vn(this.uid,Pd,Z.empty());i.push(IDBKeyRange.bound(a,c))}return i}Zn(e,n){return js(e,n)>0}getMinOffsetFromCollectionGroup(e,n){return this.getFieldIndexes(e,n).next(cI)}getMinOffset(e,n){return O.mapArray(this.Mn(n),r=>this.xn(e,r).next(s=>s||te(44426))).next(cI)}}function lI(t){return kt(t,uu)}function Ho(t){return kt(t,Cc)}function Xl(t){return kt(t,gv)}function qo(t){return kt(t,Pc)}function cI(t){ie(t.length!==0,28825);let e=t[0].indexState.offset,n=e.largestBatchId;for(let r=1;r<t.length;r++){const s=t[r].indexState.offset;fv(s,e)<0&&(e=s),n<s.largestBatchId&&(n=s.largestBatchId)}return new On(e.readTime,e.documentKey,n)}/**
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
 */const uI={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},zP=41943040;class Xt{static withCacheSize(e){return new Xt(e,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,n,r){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=n,this.maximumSequenceNumbersToCollect=r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function UP(t,e,n){const r=t.store(or),s=t.store(Wa),i=[],o=IDBKeyRange.only(n.batchId);let a=0;const c=r.ee({range:o},(h,f,m)=>(a++,m.delete()));i.push(c.next(()=>{ie(a===1,47070,{batchId:n.batchId})}));const d=[];for(const h of n.mutations){const f=Db(e,h.key.path,n.batchId);i.push(s.delete(f)),d.push(h.key)}return O.waitFor(i).next(()=>d)}function vf(t){if(!t)return 0;let e;if(t.document)e=t.document;else if(t.unknownDocument)e=t.unknownDocument;else{if(!t.noDocument)throw te(14731);e=t.noDocument}return JSON.stringify(e).length}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Xt.DEFAULT_COLLECTION_PERCENTILE=10,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,Xt.DEFAULT=new Xt(zP,Xt.DEFAULT_COLLECTION_PERCENTILE,Xt.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),Xt.DISABLED=new Xt(-1,0,0);class Ip{constructor(e,n,r,s){this.userId=e,this.serializer=n,this.indexManager=r,this.referenceDelegate=s,this.Xn={}}static wt(e,n,r,s){ie(e.uid!=="",64387);const i=e.isAuthenticated()?e.uid:"";return new Ip(i,n,r,s)}checkEmpty(e){let n=!0;const r=IDBKeyRange.bound([this.userId,Number.NEGATIVE_INFINITY],[this.userId,Number.POSITIVE_INFINITY]);return Ds(e).ee({index:to,range:r},(s,i,o)=>{n=!1,o.done()}).next(()=>n)}addMutationBatch(e,n,r,s){const i=ra(e),o=Ds(e);return o.add({}).next(a=>{ie(typeof a=="number",49019);const c=new bv(a,n,r,s),d=function(w,y,A){const E=A.baseMutations.map(v=>mu(w.yt,v)),I=A.mutations.map(v=>mu(w.yt,v));return{userId:y,batchId:A.batchId,localWriteTimeMs:A.localWriteTime.toMillis(),baseMutations:E,mutations:I}}(this.serializer,this.userId,c),h=[];let f=new Fe((m,w)=>xe(m.canonicalString(),w.canonicalString()));for(const m of s){const w=Db(this.userId,m.key.path,a);f=f.add(m.key.path.popLast()),h.push(o.put(d)),h.push(i.put(w,tV))}return f.forEach(m=>{h.push(this.indexManager.addToCollectionParentIndex(e,m))}),e.addOnCommittedListener(()=>{this.Xn[a]=c.keys()}),O.waitFor(h).next(()=>c)})}lookupMutationBatch(e,n){return Ds(e).get(n).next(r=>r?(ie(r.userId===this.userId,48,"Unexpected user for mutation batch",{userId:r.userId,batchId:n}),Ki(this.serializer,r)):null)}er(e,n){return this.Xn[n]?O.resolve(this.Xn[n]):this.lookupMutationBatch(e,n).next(r=>{if(r){const s=r.keys();return this.Xn[n]=s,s}return null})}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=IDBKeyRange.lowerBound([this.userId,r]);let i=null;return Ds(e).ee({index:to,range:s},(o,a,c)=>{a.userId===this.userId&&(ie(a.batchId>=r,47524,{tr:r}),i=Ki(this.serializer,a)),c.done()}).next(()=>i)}getHighestUnacknowledgedBatchId(e){const n=IDBKeyRange.upperBound([this.userId,Number.POSITIVE_INFINITY]);let r=ao;return Ds(e).ee({index:to,range:n,reverse:!0},(s,i,o)=>{r=i.batchId,o.done()}).next(()=>r)}getAllMutationBatches(e){const n=IDBKeyRange.bound([this.userId,ao],[this.userId,Number.POSITIVE_INFINITY]);return Ds(e).J(to,n).next(r=>r.map(s=>Ki(this.serializer,s)))}getAllMutationBatchesAffectingDocumentKey(e,n){const r=gh(this.userId,n.path),s=IDBKeyRange.lowerBound(r),i=[];return ra(e).ee({range:s},(o,a,c)=>{const[d,h,f]=o,m=Cr(h);if(d===this.userId&&n.path.isEqual(m))return Ds(e).get(f).next(w=>{if(!w)throw te(61480,{nr:o,batchId:f});ie(w.userId===this.userId,10503,"Unexpected user for mutation batch",{userId:w.userId,batchId:f}),i.push(Ki(this.serializer,w))});c.done()}).next(()=>i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Fe(xe);const s=[];return n.forEach(i=>{const o=gh(this.userId,i.path),a=IDBKeyRange.lowerBound(o),c=ra(e).ee({range:a},(d,h,f)=>{const[m,w,y]=d,A=Cr(w);m===this.userId&&i.path.isEqual(A)?r=r.add(y):f.done()});s.push(c)}),O.waitFor(s).next(()=>this.rr(e,r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1,i=gh(this.userId,r),o=IDBKeyRange.lowerBound(i);let a=new Fe(xe);return ra(e).ee({range:o},(c,d,h)=>{const[f,m,w]=c,y=Cr(m);f===this.userId&&r.isPrefixOf(y)?y.length===s&&(a=a.add(w)):h.done()}).next(()=>this.rr(e,a))}rr(e,n){const r=[],s=[];return n.forEach(i=>{s.push(Ds(e).get(i).next(o=>{if(o===null)throw te(35274,{batchId:i});ie(o.userId===this.userId,9748,"Unexpected user for mutation batch",{userId:o.userId,batchId:i}),r.push(Ki(this.serializer,o))}))}),O.waitFor(s).next(()=>r)}removeMutationBatch(e,n){return UP(e.le,this.userId,n).next(r=>(e.addOnCommittedListener(()=>{this.ir(n.batchId)}),O.forEach(r,s=>this.referenceDelegate.markPotentiallyOrphaned(e,s))))}ir(e){delete this.Xn[e]}performConsistencyCheck(e){return this.checkEmpty(e).next(n=>{if(!n)return O.resolve();const r=IDBKeyRange.lowerBound(function(o){return[o]}(this.userId)),s=[];return ra(e).ee({range:r},(i,o,a)=>{if(i[0]===this.userId){const c=Cr(i[1]);s.push(c)}else a.done()}).next(()=>{ie(s.length===0,56720,{sr:s.map(i=>i.canonicalString())})})})}containsKey(e,n){return BP(e,this.userId,n)}_r(e){return GP(e).get(this.userId).next(n=>n||{userId:this.userId,lastAcknowledgedBatchId:ao,lastStreamToken:""})}}function BP(t,e,n){const r=gh(e,n.path),s=r[1],i=IDBKeyRange.lowerBound(r);let o=!1;return ra(t).ee({range:i,X:!0},(a,c,d)=>{const[h,f,m]=a;h===e&&f===s&&(o=!0),d.done()}).next(()=>o)}function Ds(t){return kt(t,or)}function ra(t){return kt(t,Wa)}function GP(t){return kt(t,lu)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class T4{constructor(e,n){this.referenceDelegate=e,this.serializer=n}allocateTargetId(e){return this.lr(e).next(n=>{const r=new Ao(n.highestTargetId);return n.highestTargetId=r.next(),this.hr(e,n).next(()=>n.highestTargetId)})}getLastRemoteSnapshotVersion(e){return this.lr(e).next(n=>ce.fromTimestamp(new Oe(n.lastRemoteSnapshotVersion.seconds,n.lastRemoteSnapshotVersion.nanoseconds)))}getHighestSequenceNumber(e){return this.lr(e).next(n=>n.highestListenSequenceNumber)}setTargetsMetadata(e,n,r){return this.lr(e).next(s=>(s.highestListenSequenceNumber=n,r&&(s.lastRemoteSnapshotVersion=r.toTimestamp()),n>s.highestListenSequenceNumber&&(s.highestListenSequenceNumber=n),this.hr(e,s)))}addTargetData(e,n){return this.Pr(e,n).next(()=>this.lr(e).next(r=>(r.targetCount+=1,this.Tr(n,r),this.hr(e,r))))}updateTargetData(e,n){return this.Pr(e,n)}removeTargetData(e,n){return this.removeMatchingKeysForTargetId(e,n.targetId).next(()=>Ko(e).delete(n.targetId)).next(()=>this.lr(e)).next(r=>(ie(r.targetCount>0,8065),r.targetCount-=1,this.hr(e,r)))}removeTargets(e,n,r){let s=0;const i=[];return Ko(e).ee((o,a)=>{const c=fc(a);c.sequenceNumber<=n&&r.get(c.targetId)===null&&(s++,i.push(this.removeTargetData(e,c)))}).next(()=>O.waitFor(i)).next(()=>s)}forEachTarget(e,n){return Ko(e).ee((r,s)=>{const i=fc(s);n(i)})}lr(e){return dI(e).get(hf).next(n=>(ie(n!==null,2888),n))}hr(e,n){return dI(e).put(hf,n)}Pr(e,n){return Ko(e).put(VP(this.serializer,n))}Tr(e,n){let r=!1;return e.targetId>n.highestTargetId&&(n.highestTargetId=e.targetId,r=!0),e.sequenceNumber>n.highestListenSequenceNumber&&(n.highestListenSequenceNumber=e.sequenceNumber,r=!0),r}getTargetCount(e){return this.lr(e).next(n=>n.targetCount)}getTargetData(e,n){const r=wo(n),s=IDBKeyRange.bound([r,Number.NEGATIVE_INFINITY],[r,Number.POSITIVE_INFINITY]);let i=null;return Ko(e).ee({range:s,index:$b},(o,a,c)=>{const d=fc(a);ku(n,d.target)&&(i=d,c.done())}).next(()=>i)}addMatchingKeys(e,n,r){const s=[],i=Us(e);return n.forEach(o=>{const a=tn(o.path);s.push(i.put({targetId:r,path:a})),s.push(this.referenceDelegate.addReference(e,r,o))}),O.waitFor(s)}removeMatchingKeys(e,n,r){const s=Us(e);return O.forEach(n,i=>{const o=tn(i.path);return O.waitFor([s.delete([r,o]),this.referenceDelegate.removeReference(e,r,i)])})}removeMatchingKeysForTargetId(e,n){const r=Us(e),s=IDBKeyRange.bound([n],[n+1],!1,!0);return r.delete(s)}getMatchingKeysForTargetId(e,n){const r=IDBKeyRange.bound([n],[n+1],!1,!0),s=Us(e);let i=Ee();return s.ee({range:r,X:!0},(o,a,c)=>{const d=Cr(o[1]),h=new Z(d);i=i.add(h)}).next(()=>i)}containsKey(e,n){const r=tn(n.path),s=IDBKeyRange.bound([r],[Tb(r)],!1,!0);let i=0;return Us(e).ee({index:mv,X:!0,range:s},([o,a],c,d)=>{o!==0&&(i++,d.done())}).next(()=>i>0)}At(e,n){return Ko(e).get(n).next(r=>r?fc(r):null)}}function Ko(t){return kt(t,Ha)}function dI(t){return kt(t,lo)}function Us(t){return kt(t,qa)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hI="LruGarbageCollector",WP=1048576;function fI([t,e],[n,r]){const s=xe(t,n);return s===0?xe(e,r):s}class S4{constructor(e){this.Ir=e,this.buffer=new Fe(fI),this.Er=0}dr(){return++this.Er}Ar(e){const n=[e,this.dr()];if(this.buffer.size<this.Ir)this.buffer=this.buffer.add(n);else{const r=this.buffer.last();fI(n,r)<0&&(this.buffer=this.buffer.delete(r).add(n))}}get maxValue(){return this.buffer.last()[0]}}class HP{constructor(e,n,r){this.garbageCollector=e,this.asyncQueue=n,this.localStore=r,this.Rr=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Vr(6e4)}stop(){this.Rr&&(this.Rr.cancel(),this.Rr=null)}get started(){return this.Rr!==null}Vr(e){H(hI,`Garbage collection scheduled in ${e}ms`),this.Rr=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.Rr=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(n){bi(n)?H(hI,"Ignoring IndexedDB error during garbage collection: ",n):await Ai(n)}await this.Vr(3e5)})}}class A4{constructor(e,n){this.mr=e,this.params=n}calculateTargetCount(e,n){return this.mr.gr(e).next(r=>Math.floor(n/100*r))}nthSequenceNumber(e,n){if(n===0)return O.resolve(gn.ce);const r=new S4(n);return this.mr.forEachTarget(e,s=>r.Ar(s.sequenceNumber)).next(()=>this.mr.pr(e,s=>r.Ar(s))).next(()=>r.maxValue)}removeTargets(e,n,r){return this.mr.removeTargets(e,n,r)}removeOrphanedDocuments(e,n){return this.mr.removeOrphanedDocuments(e,n)}collect(e,n){return this.params.cacheSizeCollectionThreshold===-1?(H("LruGarbageCollector","Garbage collection skipped; disabled"),O.resolve(uI)):this.getCacheSize(e).next(r=>r<this.params.cacheSizeCollectionThreshold?(H("LruGarbageCollector",`Garbage collection skipped; Cache size ${r} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),uI):this.yr(e,n))}getCacheSize(e){return this.mr.getCacheSize(e)}yr(e,n){let r,s,i,o,a,c,d;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(f=>(f>this.params.maximumSequenceNumbersToCollect?(H("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${f}`),s=this.params.maximumSequenceNumbersToCollect):s=f,o=Date.now(),this.nthSequenceNumber(e,s))).next(f=>(r=f,a=Date.now(),this.removeTargets(e,r,n))).next(f=>(i=f,c=Date.now(),this.removeOrphanedDocuments(e,r))).next(f=>(d=Date.now(),Zo()<=Se.DEBUG&&H("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(a-o)+`ms
	Removed ${i} targets in `+(c-a)+`ms
	Removed ${f} documents in `+(d-c)+`ms
Total Duration: ${d-h}ms`),O.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:f})))}}function qP(t,e){return new A4(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class b4{constructor(e,n){this.db=e,this.garbageCollector=qP(this,n)}gr(e){const n=this.wr(e);return this.db.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}forEachTarget(e,n){return this.db.getTargetCache().forEachTarget(e,n)}pr(e,n){return this.Sr(e,(r,s)=>n(s))}addReference(e,n,r){return Cd(e,r)}removeReference(e,n,r){return Cd(e,r)}removeTargets(e,n,r){return this.db.getTargetCache().removeTargets(e,n,r)}markPotentiallyOrphaned(e,n){return Cd(e,n)}br(e,n){return function(s,i){let o=!1;return GP(s).te(a=>BP(s,a,i).next(c=>(c&&(o=!0),O.resolve(!c)))).next(()=>o)}(e,n)}removeOrphanedDocuments(e,n){const r=this.db.getRemoteDocumentCache().newChangeBuffer(),s=[];let i=0;return this.Sr(e,(o,a)=>{if(a<=n){const c=this.br(e,o).next(d=>{if(!d)return i++,r.getEntry(e,o).next(()=>(r.removeEntry(o,ce.min()),Us(e).delete(function(f){return[0,tn(f.path)]}(o))))});s.push(c)}}).next(()=>O.waitFor(s)).next(()=>r.apply(e)).next(()=>i)}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.db.getTargetCache().updateTargetData(e,r)}updateLimboDocument(e,n){return Cd(e,n)}Sr(e,n){const r=Us(e);let s,i=gn.ce;return r.ee({index:mv},([o,a],{path:c,sequenceNumber:d})=>{o===0?(i!==gn.ce&&n(new Z(Cr(s)),i),i=d,s=c):i=gn.ce}).next(()=>{i!==gn.ce&&n(new Z(Cr(s)),i)})}getCacheSize(e){return this.db.getRemoteDocumentCache().getSize(e)}}function Cd(t,e){return Us(t).put(function(r,s){return{targetId:0,path:tn(r.path),sequenceNumber:s}}(e,t.currentSequenceNumber))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KP{constructor(){this.changes=new ms(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,rt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?O.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class P4{constructor(e){this.serializer=e}setIndexManager(e){this.indexManager=e}addEntry(e,n,r){return zi(e).put(r)}removeEntry(e,n,r){return zi(e).delete(function(i,o){const a=i.path.toArray();return[a.slice(0,a.length-2),a[a.length-2],yf(o),a[a.length-1]]}(n,r))}updateMetadata(e,n){return this.getMetadata(e).next(r=>(r.byteSize+=n,this.Dr(e,r)))}getEntry(e,n){let r=rt.newInvalidDocument(n);return zi(e).ee({index:yh,range:IDBKeyRange.only(Zl(n))},(s,i)=>{r=this.Cr(n,i)}).next(()=>r)}vr(e,n){let r={size:0,document:rt.newInvalidDocument(n)};return zi(e).ee({index:yh,range:IDBKeyRange.only(Zl(n))},(s,i)=>{r={document:this.Cr(n,i),size:vf(i)}}).next(()=>r)}getEntries(e,n){let r=Nn();return this.Fr(e,n,(s,i)=>{const o=this.Cr(s,i);r=r.insert(s,o)}).next(()=>r)}Mr(e,n){let r=Nn(),s=new Ke(Z.comparator);return this.Fr(e,n,(i,o)=>{const a=this.Cr(i,o);r=r.insert(i,a),s=s.insert(i,vf(o))}).next(()=>({documents:r,Or:s}))}Fr(e,n,r){if(n.isEmpty())return O.resolve();let s=new Fe(gI);n.forEach(c=>s=s.add(c));const i=IDBKeyRange.bound(Zl(s.first()),Zl(s.last())),o=s.getIterator();let a=o.getNext();return zi(e).ee({index:yh,range:i},(c,d,h)=>{const f=Z.fromSegments([...d.prefixPath,d.collectionGroup,d.documentId]);for(;a&&gI(a,f)<0;)r(a,null),a=o.getNext();a&&a.isEqual(f)&&(r(a,d),a=o.hasNext()?o.getNext():null),a?h.j(Zl(a)):h.done()}).next(()=>{for(;a;)r(a,null),a=o.hasNext()?o.getNext():null})}getDocumentsMatchingQuery(e,n,r,s,i){const o=n.path,a=[o.popLast().toArray(),o.lastSegment(),yf(r.readTime),r.documentKey.path.isEmpty()?"":r.documentKey.path.lastSegment()],c=[o.popLast().toArray(),o.lastSegment(),[Number.MAX_SAFE_INTEGER,Number.MAX_SAFE_INTEGER],""];return zi(e).J(IDBKeyRange.bound(a,c,!0)).next(d=>{i==null||i.incrementDocumentReadCount(d.length);let h=Nn();for(const f of d){const m=this.Cr(Z.fromSegments(f.prefixPath.concat(f.collectionGroup,f.documentId)),f);m.isFoundDocument()&&(Du(n,m)||s.has(m.key))&&(h=h.insert(m.key,m))}return h})}getAllFromCollectionGroup(e,n,r,s){let i=Nn();const o=mI(n,r),a=mI(n,On.max());return zi(e).ee({index:Nb,range:IDBKeyRange.bound(o,a,!0)},(c,d,h)=>{const f=this.Cr(Z.fromSegments(d.prefixPath.concat(d.collectionGroup,d.documentId)),d);i=i.insert(f.key,f),i.size===s&&h.done()}).next(()=>i)}newChangeBuffer(e){return new C4(this,!!e&&e.trackRemovals)}getSize(e){return this.getMetadata(e).next(n=>n.byteSize)}getMetadata(e){return pI(e).get(Sy).next(n=>(ie(!!n,20021),n))}Dr(e,n){return pI(e).put(Sy,n)}Cr(e,n){if(n){const r=p4(this.serializer,n);if(!(r.isNoDocument()&&r.version.isEqual(ce.min())))return r}return rt.newInvalidDocument(e)}}function QP(t){return new P4(t)}class C4 extends KP{constructor(e,n){super(),this.Nr=e,this.trackRemovals=n,this.Br=new ms(r=>r.toString(),(r,s)=>r.isEqual(s))}applyChanges(e){const n=[];let r=0,s=new Fe((i,o)=>xe(i.canonicalString(),o.canonicalString()));return this.changes.forEach((i,o)=>{const a=this.Br.get(i);if(n.push(this.Nr.removeEntry(e,i,a.readTime)),o.isValidDocument()){const c=J1(this.Nr.serializer,o);s=s.add(i.path.popLast());const d=vf(c);r+=d-a.size,n.push(this.Nr.addEntry(e,i,c))}else if(r-=a.size,this.trackRemovals){const c=J1(this.Nr.serializer,o.convertToNoDocument(ce.min()));n.push(this.Nr.addEntry(e,i,c))}}),s.forEach(i=>{n.push(this.Nr.indexManager.addToCollectionParentIndex(e,i))}),n.push(this.Nr.updateMetadata(e,r)),O.waitFor(n)}getFromCache(e,n){return this.Nr.vr(e,n).next(r=>(this.Br.set(n,{size:r.size,readTime:r.document.readTime}),r.document))}getAllFromCache(e,n){return this.Nr.Mr(e,n).next(({documents:r,Or:s})=>(s.forEach((i,o)=>{this.Br.set(i,{size:o,readTime:r.get(i).readTime})}),r))}}function pI(t){return kt(t,cu)}function zi(t){return kt(t,df)}function Zl(t){const e=t.path.toArray();return[e.slice(0,e.length-2),e[e.length-2],e[e.length-1]]}function mI(t,e){const n=e.documentKey.path.toArray();return[t,yf(e.readTime),n.slice(0,n.length-2),n.length>0?n[n.length-1]:""]}function gI(t,e){const n=t.path.toArray(),r=e.path.toArray();let s=0;for(let i=0;i<n.length-2&&i<r.length-2;++i)if(s=xe(n[i],r[i]),s)return s;return s=xe(n.length,r.length),s||(s=xe(n[n.length-2],r[r.length-2]),s||xe(n[n.length-1],r[r.length-1]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class R4{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YP{constructor(e,n,r,s){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=s}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(s=>(r=s,this.remoteDocumentCache.getEntry(e,n))).next(s=>(r!==null&&Dc(r.mutation,s,yn.empty(),Oe.now()),s))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,Ee()).next(()=>r))}getLocalViewOfDocuments(e,n,r=Ee()){const s=Rr();return this.populateOverlays(e,s,n).next(()=>this.computeViews(e,n,s,r).next(i=>{let o=dc();return i.forEach((a,c)=>{o=o.insert(a,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=Rr();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,Ee()))}populateOverlays(e,n,r){const s=[];return r.forEach(i=>{n.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,a)=>{n.set(o,a)})})}computeViews(e,n,r,s){let i=Nn();const o=jc(),a=function(){return jc()}();return n.forEach((c,d)=>{const h=r.get(d.key);s.has(d.key)&&(h===void 0||h.mutation instanceof gs)?i=i.insert(d.key,d):h!==void 0?(o.set(d.key,h.mutation.getFieldMask()),Dc(h.mutation,d,h.mutation.getFieldMask(),Oe.now())):o.set(d.key,yn.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((d,h)=>o.set(d,h)),n.forEach((d,h)=>a.set(d,new R4(h,o.get(d)??null))),a))}recalculateAndSaveOverlays(e,n){const r=jc();let s=new Ke((o,a)=>o-a),i=Ee();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const a of o)a.keys().forEach(c=>{const d=n.get(c);if(d===null)return;let h=r.get(c)||yn.empty();h=a.applyToLocalView(d,h),r.set(c,h);const f=(s.get(a.batchId)||Ee()).add(c);s=s.insert(a.batchId,f)})}).next(()=>{const o=[],a=s.getReverseIterator();for(;a.hasNext();){const c=a.getNext(),d=c.key,h=c.value,f=hP();h.forEach(m=>{if(!i.has(m)){const w=vP(n.get(m),r.get(m));w!==null&&f.set(m,w),i=i.add(m)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,f))}return O.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,s){return function(o){return Z.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):VV(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,s):this.getDocumentsMatchingCollectionQuery(e,n,r,s)}getNextDocuments(e,n,r,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,s-i.size):O.resolve(Rr());let a=Ga,c=i;return o.next(d=>O.forEach(d,(h,f)=>(a<f.largestBatchId&&(a=f.largestBatchId),i.get(h)?O.resolve():this.remoteDocumentCache.getEntry(e,h).next(m=>{c=c.insert(h,m)}))).next(()=>this.populateOverlays(e,d,i)).next(()=>this.computeViews(e,c,d,Ee())).next(h=>({batchId:a,changes:dP(h)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new Z(n)).next(r=>{let s=dc();return r.isFoundDocument()&&(s=s.insert(r.key,r)),s})}getDocumentsMatchingCollectionGroupQuery(e,n,r,s){const i=n.collectionGroup;let o=dc();return this.indexManager.getCollectionParents(e,i).next(a=>O.forEach(a,c=>{const d=function(f,m){return new yp(m,null,f.explicitOrderBy.slice(),f.filters.slice(),f.limit,f.limitType,f.startAt,f.endAt)}(n,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,d,r,s).next(h=>{h.forEach((f,m)=>{o=o.insert(f,m)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,i,s))).next(o=>{i.forEach((c,d)=>{const h=d.getKey();o.get(h)===null&&(o=o.insert(h,rt.newInvalidDocument(h)))});let a=dc();return o.forEach((c,d)=>{const h=i.get(c);h!==void 0&&Dc(h.mutation,d,yn.empty(),Oe.now()),Du(n,d)&&(a=a.insert(c,d))}),a})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k4{constructor(e){this.serializer=e,this.Lr=new Map,this.kr=new Map}getBundleMetadata(e,n){return O.resolve(this.Lr.get(n))}saveBundleMetadata(e,n){return this.Lr.set(n.id,function(s){return{id:s.id,version:s.version,createTime:Lt(s.createTime)}}(n)),O.resolve()}getNamedQuery(e,n){return O.resolve(this.kr.get(n))}saveNamedQuery(e,n){return this.kr.set(n.name,function(s){return{name:s.name,query:OP(s.bundledQuery),readTime:Lt(s.readTime)}}(n)),O.resolve()}}/**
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
 */class j4{constructor(){this.overlays=new Ke(Z.comparator),this.qr=new Map}getOverlay(e,n){return O.resolve(this.overlays.get(n))}getOverlays(e,n){const r=Rr();return O.forEach(n,s=>this.getOverlay(e,s).next(i=>{i!==null&&r.set(s,i)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((s,i)=>{this.St(e,n,i)}),O.resolve()}removeOverlaysForBatchId(e,n,r){const s=this.qr.get(r);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.qr.delete(r)),O.resolve()}getOverlaysForCollection(e,n,r){const s=Rr(),i=n.length+1,o=new Z(n.child("")),a=this.overlays.getIteratorFrom(o);for(;a.hasNext();){const c=a.getNext().value,d=c.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===i&&c.largestBatchId>r&&s.set(c.getKey(),c)}return O.resolve(s)}getOverlaysForCollectionGroup(e,n,r,s){let i=new Ke((d,h)=>d-h);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let h=i.get(d.largestBatchId);h===null&&(h=Rr(),i=i.insert(d.largestBatchId,h)),h.set(d.getKey(),d)}}const a=Rr(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((d,h)=>a.set(d,h)),!(a.size()>=s)););return O.resolve(a)}St(e,n,r){const s=this.overlays.get(r.key);if(s!==null){const o=this.qr.get(s.largestBatchId).delete(r.key);this.qr.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Cv(n,r));let i=this.qr.get(n);i===void 0&&(i=Ee(),this.qr.set(n,i)),this.qr.set(n,i.add(r.key))}}/**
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
 */class D4{constructor(){this.sessionToken=yt.EMPTY_BYTE_STRING}getSessionToken(e){return O.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,O.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nv{constructor(){this.Qr=new Fe(Nt.$r),this.Ur=new Fe(Nt.Kr)}isEmpty(){return this.Qr.isEmpty()}addReference(e,n){const r=new Nt(e,n);this.Qr=this.Qr.add(r),this.Ur=this.Ur.add(r)}Wr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Gr(new Nt(e,n))}zr(e,n){e.forEach(r=>this.removeReference(r,n))}jr(e){const n=new Z(new De([])),r=new Nt(n,e),s=new Nt(n,e+1),i=[];return this.Ur.forEachInRange([r,s],o=>{this.Gr(o),i.push(o.key)}),i}Jr(){this.Qr.forEach(e=>this.Gr(e))}Gr(e){this.Qr=this.Qr.delete(e),this.Ur=this.Ur.delete(e)}Hr(e){const n=new Z(new De([])),r=new Nt(n,e),s=new Nt(n,e+1);let i=Ee();return this.Ur.forEachInRange([r,s],o=>{i=i.add(o.key)}),i}containsKey(e){const n=new Nt(e,0),r=this.Qr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Nt{constructor(e,n){this.key=e,this.Yr=n}static $r(e,n){return Z.comparator(e.key,n.key)||xe(e.Yr,n.Yr)}static Kr(e,n){return xe(e.Yr,n.Yr)||Z.comparator(e.key,n.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class N4{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.tr=1,this.Zr=new Fe(Nt.$r)}checkEmpty(e){return O.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,s){const i=this.tr;this.tr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new bv(i,n,r,s);this.mutationQueue.push(o);for(const a of s)this.Zr=this.Zr.add(new Nt(a.key,i)),this.indexManager.addToCollectionParentIndex(e,a.key.path.popLast());return O.resolve(o)}lookupMutationBatch(e,n){return O.resolve(this.Xr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,s=this.ei(r),i=s<0?0:s;return O.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return O.resolve(this.mutationQueue.length===0?ao:this.tr-1)}getAllMutationBatches(e){return O.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Nt(n,0),s=new Nt(n,Number.POSITIVE_INFINITY),i=[];return this.Zr.forEachInRange([r,s],o=>{const a=this.Xr(o.Yr);i.push(a)}),O.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new Fe(xe);return n.forEach(s=>{const i=new Nt(s,0),o=new Nt(s,Number.POSITIVE_INFINITY);this.Zr.forEachInRange([i,o],a=>{r=r.add(a.Yr)})}),O.resolve(this.ti(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,s=r.length+1;let i=r;Z.isDocumentKey(i)||(i=i.child(""));const o=new Nt(new Z(i),0);let a=new Fe(xe);return this.Zr.forEachWhile(c=>{const d=c.key.path;return!!r.isPrefixOf(d)&&(d.length===s&&(a=a.add(c.Yr)),!0)},o),O.resolve(this.ti(a))}ti(e){const n=[];return e.forEach(r=>{const s=this.Xr(r);s!==null&&n.push(s)}),n}removeMutationBatch(e,n){ie(this.ni(n.batchId,"removed")===0,55003),this.mutationQueue.shift();let r=this.Zr;return O.forEach(n.mutations,s=>{const i=new Nt(s.key,n.batchId);return r=r.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.Zr=r})}ir(e){}containsKey(e,n){const r=new Nt(n,0),s=this.Zr.firstAfterOrEqual(r);return O.resolve(n.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,O.resolve()}ni(e,n){return this.ei(e)}ei(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Xr(e){const n=this.ei(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $4{constructor(e){this.ri=e,this.docs=function(){return new Ke(Z.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,s=this.docs.get(r),i=s?s.size:0,o=this.ri(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return O.resolve(r?r.document.mutableCopy():rt.newInvalidDocument(n))}getEntries(e,n){let r=Nn();return n.forEach(s=>{const i=this.docs.get(s);r=r.insert(s,i?i.document.mutableCopy():rt.newInvalidDocument(s))}),O.resolve(r)}getDocumentsMatchingQuery(e,n,r,s){let i=Nn();const o=n.path,a=new Z(o.child("__id-9223372036854775808__")),c=this.docs.getIteratorFrom(a);for(;c.hasNext();){const{key:d,value:{document:h}}=c.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||fv(Pb(h),r)<=0||(s.has(h.key)||Du(n,h))&&(i=i.insert(h.key,h.mutableCopy()))}return O.resolve(i)}getAllFromCollectionGroup(e,n,r,s){te(9500)}ii(e,n){return O.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new M4(this)}getSize(e){return O.resolve(this.size)}}class M4 extends KP{constructor(e){super(),this.Nr=e}applyChanges(e){const n=[];return this.changes.forEach((r,s)=>{s.isValidDocument()?n.push(this.Nr.addEntry(e,s)):this.Nr.removeEntry(r)}),O.waitFor(n)}getFromCache(e,n){return this.Nr.getEntry(e,n)}getAllFromCache(e,n){return this.Nr.getEntries(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V4{constructor(e){this.persistence=e,this.si=new ms(n=>wo(n),ku),this.lastRemoteSnapshotVersion=ce.min(),this.highestTargetId=0,this.oi=0,this._i=new Nv,this.targetCount=0,this.ai=Ao.ur()}forEachTarget(e,n){return this.si.forEach((r,s)=>n(s)),O.resolve()}getLastRemoteSnapshotVersion(e){return O.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return O.resolve(this.oi)}allocateTargetId(e){return this.highestTargetId=this.ai.next(),O.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.oi&&(this.oi=n),O.resolve()}Pr(e){this.si.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.ai=new Ao(n),this.highestTargetId=n),e.sequenceNumber>this.oi&&(this.oi=e.sequenceNumber)}addTargetData(e,n){return this.Pr(n),this.targetCount+=1,O.resolve()}updateTargetData(e,n){return this.Pr(n),O.resolve()}removeTargetData(e,n){return this.si.delete(n.target),this._i.jr(n.targetId),this.targetCount-=1,O.resolve()}removeTargets(e,n,r){let s=0;const i=[];return this.si.forEach((o,a)=>{a.sequenceNumber<=n&&r.get(a.targetId)===null&&(this.si.delete(o),i.push(this.removeMatchingKeysForTargetId(e,a.targetId)),s++)}),O.waitFor(i).next(()=>s)}getTargetCount(e){return O.resolve(this.targetCount)}getTargetData(e,n){const r=this.si.get(n)||null;return O.resolve(r)}addMatchingKeys(e,n,r){return this._i.Wr(n,r),O.resolve()}removeMatchingKeys(e,n,r){this._i.zr(n,r);const s=this.persistence.referenceDelegate,i=[];return s&&n.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),O.waitFor(i)}removeMatchingKeysForTargetId(e,n){return this._i.jr(n),O.resolve()}getMatchingKeysForTargetId(e,n){const r=this._i.Hr(n);return O.resolve(r)}containsKey(e,n){return O.resolve(this._i.containsKey(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $v{constructor(e,n){this.ui={},this.overlays={},this.ci=new gn(0),this.li=!1,this.li=!0,this.hi=new D4,this.referenceDelegate=e(this),this.Pi=new V4(this),this.indexManager=new I4,this.remoteDocumentCache=function(s){return new $4(s)}(r=>this.referenceDelegate.Ti(r)),this.serializer=new MP(n),this.Ii=new k4(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.li=!1,Promise.resolve()}get started(){return this.li}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new j4,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.ui[e.toKey()];return r||(r=new N4(n,this.referenceDelegate),this.ui[e.toKey()]=r),r}getGlobalsCache(){return this.hi}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ii}runTransaction(e,n,r){H("MemoryPersistence","Starting transaction:",e);const s=new O4(this.ci.next());return this.referenceDelegate.Ei(),r(s).next(i=>this.referenceDelegate.di(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}Ai(e,n){return O.or(Object.values(this.ui).map(r=>()=>r.containsKey(e,n)))}}class O4 extends Rb{constructor(e){super(),this.currentSequenceNumber=e}}class Ep{constructor(e){this.persistence=e,this.Ri=new Nv,this.Vi=null}static mi(e){return new Ep(e)}get fi(){if(this.Vi)return this.Vi;throw te(60996)}addReference(e,n,r){return this.Ri.addReference(r,n),this.fi.delete(r.toString()),O.resolve()}removeReference(e,n,r){return this.Ri.removeReference(r,n),this.fi.add(r.toString()),O.resolve()}markPotentiallyOrphaned(e,n){return this.fi.add(n.toString()),O.resolve()}removeTarget(e,n){this.Ri.jr(n.targetId).forEach(s=>this.fi.add(s.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(s=>{s.forEach(i=>this.fi.add(i.toString()))}).next(()=>r.removeTargetData(e,n))}Ei(){this.Vi=new Set}di(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return O.forEach(this.fi,r=>{const s=Z.fromPath(r);return this.gi(e,s).next(i=>{i||n.removeEntry(s,ce.min())})}).next(()=>(this.Vi=null,n.apply(e)))}updateLimboDocument(e,n){return this.gi(e,n).next(r=>{r?this.fi.delete(n.toString()):this.fi.add(n.toString())})}Ti(e){return 0}gi(e,n){return O.or([()=>O.resolve(this.Ri.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Ai(e,n)])}}class _f{constructor(e,n){this.persistence=e,this.pi=new ms(r=>tn(r.path),(r,s)=>r.isEqual(s)),this.garbageCollector=qP(this,n)}static mi(e,n){return new _f(e,n)}Ei(){}di(e){return O.resolve()}forEachTarget(e,n){return this.persistence.getTargetCache().forEachTarget(e,n)}gr(e){const n=this.wr(e);return this.persistence.getTargetCache().getTargetCount(e).next(r=>n.next(s=>r+s))}wr(e){let n=0;return this.pr(e,r=>{n++}).next(()=>n)}pr(e,n){return O.forEach(this.pi,(r,s)=>this.br(e,r,s).next(i=>i?O.resolve():n(s)))}removeTargets(e,n,r){return this.persistence.getTargetCache().removeTargets(e,n,r)}removeOrphanedDocuments(e,n){let r=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.ii(e,o=>this.br(e,o,n).next(a=>{a||(r++,i.removeEntry(o,ce.min()))})).next(()=>i.apply(e)).next(()=>r)}markPotentiallyOrphaned(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}removeTarget(e,n){const r=n.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,r)}addReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}removeReference(e,n,r){return this.pi.set(r,e.currentSequenceNumber),O.resolve()}updateLimboDocument(e,n){return this.pi.set(n,e.currentSequenceNumber),O.resolve()}Ti(e){let n=e.key.toString().length;return e.isFoundDocument()&&(n+=vh(e.data.value)),n}br(e,n,r){return O.or([()=>this.persistence.Ai(e,n),()=>this.persistence.getTargetCache().containsKey(e,n),()=>{const s=this.pi.get(n);return O.resolve(s!==void 0&&s>r)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class L4{constructor(e){this.serializer=e}k(e,n,r,s){const i=new dp("createOrUpgrade",n);r<1&&s>=1&&(function(c){c.createObjectStore(Ru)}(e),function(c){c.createObjectStore(lu,{keyPath:eV}),c.createObjectStore(or,{keyPath:b1,autoIncrement:!0}).createIndex(to,P1,{unique:!0}),c.createObjectStore(Wa)}(e),yI(e),function(c){c.createObjectStore(Hi)}(e));let o=O.resolve();return r<3&&s>=3&&(r!==0&&(function(c){c.deleteObjectStore(qa),c.deleteObjectStore(Ha),c.deleteObjectStore(lo)}(e),yI(e)),o=o.next(()=>function(c){const d=c.store(lo),h={highestTargetId:0,highestListenSequenceNumber:0,lastRemoteSnapshotVersion:ce.min().toTimestamp(),targetCount:0};return d.put(hf,h)}(i))),r<4&&s>=4&&(r!==0&&(o=o.next(()=>function(c,d){return d.store(or).J().next(f=>{c.deleteObjectStore(or),c.createObjectStore(or,{keyPath:b1,autoIncrement:!0}).createIndex(to,P1,{unique:!0});const m=d.store(or),w=f.map(y=>m.put(y));return O.waitFor(w)})}(e,i))),o=o.next(()=>{(function(c){c.createObjectStore(Ka,{keyPath:cV})})(e)})),r<5&&s>=5&&(o=o.next(()=>this.yi(i))),r<6&&s>=6&&(o=o.next(()=>(function(c){c.createObjectStore(cu)}(e),this.wi(i)))),r<7&&s>=7&&(o=o.next(()=>this.Si(i))),r<8&&s>=8&&(o=o.next(()=>this.bi(e,i))),r<9&&s>=9&&(o=o.next(()=>{(function(c){c.objectStoreNames.contains("remoteDocumentChanges")&&c.deleteObjectStore("remoteDocumentChanges")})(e)})),r<10&&s>=10&&(o=o.next(()=>this.Di(i))),r<11&&s>=11&&(o=o.next(()=>{(function(c){c.createObjectStore(hp,{keyPath:uV})})(e),function(c){c.createObjectStore(fp,{keyPath:dV})}(e)})),r<12&&s>=12&&(o=o.next(()=>{(function(c){const d=c.createObjectStore(pp,{keyPath:xV});d.createIndex(by,vV,{unique:!1}),d.createIndex(Ob,_V,{unique:!1})})(e)})),r<13&&s>=13&&(o=o.next(()=>function(c){const d=c.createObjectStore(df,{keyPath:nV});d.createIndex(yh,rV),d.createIndex(Nb,sV)}(e)).next(()=>this.Ci(e,i)).next(()=>e.deleteObjectStore(Hi))),r<14&&s>=14&&(o=o.next(()=>this.Fi(e,i))),r<15&&s>=15&&(o=o.next(()=>function(c){c.createObjectStore(gv,{keyPath:hV,autoIncrement:!0}).createIndex(Ay,fV,{unique:!1}),c.createObjectStore(Pc,{keyPath:pV}).createIndex(Mb,mV,{unique:!1}),c.createObjectStore(Cc,{keyPath:gV}).createIndex(Vb,yV,{unique:!1})}(e))),r<16&&s>=16&&(o=o.next(()=>{n.objectStore(Pc).clear()}).next(()=>{n.objectStore(Cc).clear()})),r<17&&s>=17&&(o=o.next(()=>{(function(c){c.createObjectStore(yv,{keyPath:wV})})(e)})),r<18&&s>=18&&ub()&&(o=o.next(()=>{n.objectStore(Pc).clear()}).next(()=>{n.objectStore(Cc).clear()})),o}wi(e){let n=0;return e.store(Hi).ee((r,s)=>{n+=vf(s)}).next(()=>{const r={byteSize:n};return e.store(cu).put(Sy,r)})}yi(e){const n=e.store(lu),r=e.store(or);return n.J().next(s=>O.forEach(s,i=>{const o=IDBKeyRange.bound([i.userId,ao],[i.userId,i.lastAcknowledgedBatchId]);return r.J(to,o).next(a=>O.forEach(a,c=>{ie(c.userId===i.userId,18650,"Cannot process batch from unexpected user",{batchId:c.batchId});const d=Ki(this.serializer,c);return UP(e,i.userId,d).next(()=>{})}))}))}Si(e){const n=e.store(qa),r=e.store(Hi);return e.store(lo).get(hf).next(s=>{const i=[];return r.ee((o,a)=>{const c=new De(o),d=function(f){return[0,tn(f)]}(c);i.push(n.get(d).next(h=>h?O.resolve():(f=>n.put({targetId:0,path:tn(f),sequenceNumber:s.highestListenSequenceNumber}))(c)))}).next(()=>O.waitFor(i))})}bi(e,n){e.createObjectStore(uu,{keyPath:lV});const r=n.store(uu),s=new Dv,i=o=>{if(s.add(o)){const a=o.lastSegment(),c=o.popLast();return r.put({collectionId:a,parent:tn(c)})}};return n.store(Hi).ee({X:!0},(o,a)=>{const c=new De(o);return i(c.popLast())}).next(()=>n.store(Wa).ee({X:!0},([o,a,c],d)=>{const h=Cr(a);return i(h.popLast())}))}Di(e){const n=e.store(Ha);return n.ee((r,s)=>{const i=fc(s),o=VP(this.serializer,i);return n.put(o)})}Ci(e,n){const r=n.store(Hi),s=[];return r.ee((i,o)=>{const a=n.store(df),c=function(f){return f.document?new Z(De.fromString(f.document.name).popFirst(5)):f.noDocument?Z.fromSegments(f.noDocument.path):f.unknownDocument?Z.fromSegments(f.unknownDocument.path):te(36783)}(o).path.toArray(),d={prefixPath:c.slice(0,c.length-2),collectionGroup:c[c.length-2],documentId:c[c.length-1],readTime:o.readTime||[0,0],unknownDocument:o.unknownDocument,noDocument:o.noDocument,document:o.document,hasCommittedMutations:!!o.hasCommittedMutations};s.push(a.put(d))}).next(()=>O.waitFor(s))}Fi(e,n){const r=n.store(or),s=QP(this.serializer),i=new $v(Ep.mi,this.serializer.yt);return r.J().next(o=>{const a=new Map;return o.forEach(c=>{let d=a.get(c.userId)??Ee();Ki(this.serializer,c).keys().forEach(h=>d=d.add(h)),a.set(c.userId,d)}),O.forEach(a,(c,d)=>{const h=new Jt(d),f=wp.wt(this.serializer,h),m=i.getIndexManager(h),w=Ip.wt(h,this.serializer,m,i.referenceDelegate);return new YP(s,w,f,m).recalculateAndSaveOverlaysForDocumentKeys(new Py(n,gn.ce),c).next()})})}}function yI(t){t.createObjectStore(qa,{keyPath:oV}).createIndex(mv,aV,{unique:!0}),t.createObjectStore(Ha,{keyPath:"targetId"}).createIndex($b,iV,{unique:!0}),t.createObjectStore(lo)}const Ns="IndexedDbPersistence",Fm=18e5,zm=5e3,Um="Failed to obtain exclusive access to the persistence layer. To allow shared access, multi-tab synchronization has to be enabled in all tabs. If you are using `experimentalForceOwningTab:true`, make sure that only one tab has persistence enabled at any given time.",F4="main";class Mv{constructor(e,n,r,s,i,o,a,c,d,h,f=18){if(this.allowTabSynchronization=e,this.persistenceKey=n,this.clientId=r,this.Mi=i,this.window=o,this.document=a,this.xi=d,this.Oi=h,this.Ni=f,this.ci=null,this.li=!1,this.isPrimary=!1,this.networkEnabled=!0,this.Bi=null,this.inForeground=!1,this.Li=null,this.ki=null,this.qi=Number.NEGATIVE_INFINITY,this.Qi=m=>Promise.resolve(),!Mv.v())throw new Y(B.UNIMPLEMENTED,"This platform is either missing IndexedDB or is known to have an incomplete implementation. Offline persistence has been disabled.");this.referenceDelegate=new b4(this,s),this.$i=n+F4,this.serializer=new MP(c),this.Ui=new fi(this.$i,this.Ni,new L4(this.serializer)),this.hi=new g4,this.Pi=new T4(this.referenceDelegate,this.serializer),this.remoteDocumentCache=QP(this.serializer),this.Ii=new m4,this.window&&this.window.localStorage?this.Ki=this.window.localStorage:(this.Ki=null,h===!1&&mt(Ns,"LocalStorage is unavailable. As a result, persistence may not work reliably. In particular enablePersistence() could fail immediately after refreshing the page."))}start(){return this.Wi().then(()=>{if(!this.isPrimary&&!this.allowTabSynchronization)throw new Y(B.FAILED_PRECONDITION,Um);return this.Gi(),this.zi(),this.ji(),this.runTransaction("getHighestListenSequenceNumber","readonly",e=>this.Pi.getHighestSequenceNumber(e))}).then(e=>{this.ci=new gn(e,this.xi)}).then(()=>{this.li=!0}).catch(e=>(this.Ui&&this.Ui.close(),Promise.reject(e)))}Ji(e){return this.Qi=async n=>{if(this.started)return e(n)},e(this.isPrimary)}setDatabaseDeletedListener(e){this.Ui.$(async n=>{n.newVersion===null&&await e()})}setNetworkEnabled(e){this.networkEnabled!==e&&(this.networkEnabled=e,this.Mi.enqueueAndForget(async()=>{this.started&&await this.Wi()}))}Wi(){return this.runTransaction("updateClientMetadataAndTryBecomePrimary","readwrite",e=>Rd(e).put({clientId:this.clientId,updateTimeMs:Date.now(),networkEnabled:this.networkEnabled,inForeground:this.inForeground}).next(()=>{if(this.isPrimary)return this.Hi(e).next(n=>{n||(this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)))})}).next(()=>this.Yi(e)).next(n=>this.isPrimary&&!n?this.Zi(e).next(()=>!1):!!n&&this.Xi(e).next(()=>!0))).catch(e=>{if(bi(e))return H(Ns,"Failed to extend owner lease: ",e),this.isPrimary;if(!this.allowTabSynchronization)throw e;return H(Ns,"Releasing owner lease after error during lease refresh",e),!1}).then(e=>{this.isPrimary!==e&&this.Mi.enqueueRetryable(()=>this.Qi(e)),this.isPrimary=e})}Hi(e){return ec(e).get(Bo).next(n=>O.resolve(this.es(n)))}ts(e){return Rd(e).delete(this.clientId)}async ns(){if(this.isPrimary&&!this.rs(this.qi,Fm)){this.qi=Date.now();const e=await this.runTransaction("maybeGarbageCollectMultiClientState","readwrite-primary",n=>{const r=kt(n,Ka);return r.J().next(s=>{const i=this.ss(s,Fm),o=s.filter(a=>i.indexOf(a)===-1);return O.forEach(o,a=>r.delete(a.clientId)).next(()=>o)})}).catch(()=>[]);if(this.Ki)for(const n of e)this.Ki.removeItem(this._s(n.clientId))}}ji(){this.ki=this.Mi.enqueueAfterDelay("client_metadata_refresh",4e3,()=>this.Wi().then(()=>this.ns()).then(()=>this.ji()))}es(e){return!!e&&e.ownerId===this.clientId}Yi(e){return this.Oi?O.resolve(!0):ec(e).get(Bo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,zm)&&!this.us(n.ownerId)){if(this.es(n)&&this.networkEnabled)return!0;if(!this.es(n)){if(!n.allowTabSynchronization)throw new Y(B.FAILED_PRECONDITION,Um);return!1}}return!(!this.networkEnabled||!this.inForeground)||Rd(e).J().next(r=>this.ss(r,zm).find(s=>{if(this.clientId!==s.clientId){const i=!this.networkEnabled&&s.networkEnabled,o=!this.inForeground&&s.inForeground,a=this.networkEnabled===s.networkEnabled;if(i||o&&a)return!0}return!1})===void 0)}).next(n=>(this.isPrimary!==n&&H(Ns,`Client ${n?"is":"is not"} eligible for a primary lease.`),n))}async shutdown(){this.li=!1,this.cs(),this.ki&&(this.ki.cancel(),this.ki=null),this.ls(),this.hs(),await this.Ui.runTransaction("shutdown","readwrite",[Ru,Ka],e=>{const n=new Py(e,gn.ce);return this.Zi(n).next(()=>this.ts(n))}),this.Ui.close(),this.Ps()}ss(e,n){return e.filter(r=>this.rs(r.updateTimeMs,n)&&!this.us(r.clientId))}Ts(){return this.runTransaction("getActiveClients","readonly",e=>Rd(e).J().next(n=>this.ss(n,Fm).map(r=>r.clientId)))}get started(){return this.li}getGlobalsCache(){return this.hi}getMutationQueue(e,n){return Ip.wt(e,this.serializer,n,this.referenceDelegate)}getTargetCache(){return this.Pi}getRemoteDocumentCache(){return this.remoteDocumentCache}getIndexManager(e){return new E4(e,this.serializer.yt.databaseId)}getDocumentOverlayCache(e){return wp.wt(this.serializer,e)}getBundleCache(){return this.Ii}runTransaction(e,n,r){H(Ns,"Starting transaction:",e);const s=n==="readonly"?"readonly":"readwrite",i=function(c){return c===18?TV:c===17?Ub:c===16?EV:c===15?xv:c===14?zb:c===13?Fb:c===12?IV:c===11?Lb:void te(60245)}(this.Ni);let o;return this.Ui.runTransaction(e,s,i,a=>(o=new Py(a,this.ci?this.ci.next():gn.ce),n==="readwrite-primary"?this.Hi(o).next(c=>!!c||this.Yi(o)).next(c=>{if(!c)throw mt(`Failed to obtain primary lease for action '${e}'.`),this.isPrimary=!1,this.Mi.enqueueRetryable(()=>this.Qi(!1)),new Y(B.FAILED_PRECONDITION,Cb);return r(o)}).next(c=>this.Xi(o).next(()=>c)):this.Is(o).next(()=>r(o)))).then(a=>(o.raiseOnCommittedEvent(),a))}Is(e){return ec(e).get(Bo).next(n=>{if(n!==null&&this.rs(n.leaseTimestampMs,zm)&&!this.us(n.ownerId)&&!this.es(n)&&!(this.Oi||this.allowTabSynchronization&&n.allowTabSynchronization))throw new Y(B.FAILED_PRECONDITION,Um)})}Xi(e){const n={ownerId:this.clientId,allowTabSynchronization:this.allowTabSynchronization,leaseTimestampMs:Date.now()};return ec(e).put(Bo,n)}static v(){return fi.v()}Zi(e){const n=ec(e);return n.get(Bo).next(r=>this.es(r)?(H(Ns,"Releasing primary lease."),n.delete(Bo)):O.resolve())}rs(e,n){const r=Date.now();return!(e<r-n)&&(!(e>r)||(mt(`Detected an update time that is in the future: ${e} > ${r}`),!1))}Gi(){this.document!==null&&typeof this.document.addEventListener=="function"&&(this.Li=()=>{this.Mi.enqueueAndForget(()=>(this.inForeground=this.document.visibilityState==="visible",this.Wi()))},this.document.addEventListener("visibilitychange",this.Li),this.inForeground=this.document.visibilityState==="visible")}ls(){this.Li&&(this.document.removeEventListener("visibilitychange",this.Li),this.Li=null)}zi(){var e;typeof((e=this.window)==null?void 0:e.addEventListener)=="function"&&(this.Bi=()=>{this.cs();const n=/(?:Version|Mobile)\/1[456]/;cb()&&(navigator.appVersion.match(n)||navigator.userAgent.match(n))&&this.Mi.enterRestrictedMode(!0),this.Mi.enqueueAndForget(()=>this.shutdown())},this.window.addEventListener("pagehide",this.Bi))}hs(){this.Bi&&(this.window.removeEventListener("pagehide",this.Bi),this.Bi=null)}us(e){var n;try{const r=((n=this.Ki)==null?void 0:n.getItem(this._s(e)))!==null;return H(Ns,`Client '${e}' ${r?"is":"is not"} zombied in LocalStorage`),r}catch(r){return mt(Ns,"Failed to get zombied client id.",r),!1}}cs(){if(this.Ki)try{this.Ki.setItem(this._s(this.clientId),String(Date.now()))}catch(e){mt("Failed to set zombie client id.",e)}}Ps(){if(this.Ki)try{this.Ki.removeItem(this._s(this.clientId))}catch{}}_s(e){return`firestore_zombie_${this.persistenceKey}_${e}`}}function ec(t){return kt(t,Ru)}function Rd(t){return kt(t,Ka)}function JP(t,e){let n=t.projectId;return t.isDefaultDatabase||(n+="."+t.database),"firestore/"+e+"/"+n+"/"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vv{constructor(e,n,r,s){this.targetId=e,this.fromCache=n,this.Es=r,this.ds=s}static As(e,n){let r=Ee(),s=Ee();for(const i of n.docChanges)switch(i.type){case 0:r=r.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new Vv(e,n.fromCache,r,s)}}/**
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
 */class z4{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class XP{constructor(){this.Rs=!1,this.Vs=!1,this.fs=100,this.gs=function(){return cb()?8:kb(Rt())>0?6:4}()}initialize(e,n){this.ps=e,this.indexManager=n,this.Rs=!0}getDocumentsMatchingQuery(e,n,r,s){const i={result:null};return this.ys(e,n).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.ws(e,n,s,r).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new z4;return this.Ss(e,n,o).next(a=>{if(i.result=a,this.Vs)return this.bs(e,n,o,a.size)})}).next(()=>i.result)}bs(e,n,r,s){return r.documentReadCount<this.fs?(Zo()<=Se.DEBUG&&H("QueryEngine","SDK will not create cache indexes for query:",ea(n),"since it only creates cache indexes for collection contains","more than or equal to",this.fs,"documents"),O.resolve()):(Zo()<=Se.DEBUG&&H("QueryEngine","Query:",ea(n),"scans",r.documentReadCount,"local documents and returns",s,"documents as results."),r.documentReadCount>this.gs*s?(Zo()<=Se.DEBUG&&H("QueryEngine","The SDK decides to create cache indexes for query:",ea(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Mn(n))):O.resolve())}ys(e,n){if(z1(n))return O.resolve(null);let r=Mn(n);return this.indexManager.getIndexType(e,r).next(s=>s===0?null:(n.limit!==null&&s===1&&(n=Ny(n,null,"F"),r=Mn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(i=>{const o=Ee(...i);return this.ps.getDocuments(e,o).next(a=>this.indexManager.getMinOffset(e,r).next(c=>{const d=this.Ds(n,a);return this.Cs(n,d,o,c.readTime)?this.ys(e,Ny(n,null,"F")):this.vs(e,d,n,c)}))})))}ws(e,n,r,s){return z1(n)||s.isEqual(ce.min())?O.resolve(null):this.ps.getDocuments(e,r).next(i=>{const o=this.Ds(n,i);return this.Cs(n,o,r,s)?O.resolve(null):(Zo()<=Se.DEBUG&&H("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),ea(n)),this.vs(e,o,n,bb(s,Ga)).next(a=>a))})}Ds(e,n){let r=new Fe(cP(e));return n.forEach((s,i)=>{Du(e,i)&&(r=r.add(i))}),r}Cs(e,n,r,s){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const i=e.limitType==="F"?n.last():n.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ss(e,n,r){return Zo()<=Se.DEBUG&&H("QueryEngine","Using full collection scan to execute query:",ea(n)),this.ps.getDocumentsMatchingQuery(e,n,On.min(),r)}vs(e,n,r,s){return this.ps.getDocumentsMatchingQuery(e,r,s).next(i=>(n.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ov="LocalStore",U4=3e8;class B4{constructor(e,n,r,s){this.persistence=e,this.Fs=n,this.serializer=s,this.Ms=new Ke(xe),this.xs=new ms(i=>wo(i),ku),this.Os=new Map,this.Ns=e.getRemoteDocumentCache(),this.Pi=e.getTargetCache(),this.Ii=e.getBundleCache(),this.Bs(r)}Bs(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new YP(this.Ns,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.Ns.setIndexManager(this.indexManager),this.Fs.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.Ms))}}function ZP(t,e,n,r){return new B4(t,e,n,r)}async function eC(t,e){const n=re(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let s;return n.mutationQueue.getAllMutationBatches(r).next(i=>(s=i,n.Bs(e),n.mutationQueue.getAllMutationBatches(r))).next(i=>{const o=[],a=[];let c=Ee();for(const d of s){o.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}for(const d of i){a.push(d.batchId);for(const h of d.mutations)c=c.add(h.key)}return n.localDocuments.getDocuments(r,c).next(d=>({Ls:d,removedBatchIds:o,addedBatchIds:a}))})})}function G4(t,e){const n=re(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const s=e.batch.keys(),i=n.Ns.newChangeBuffer({trackRemovals:!0});return function(a,c,d,h){const f=d.batch,m=f.keys();let w=O.resolve();return m.forEach(y=>{w=w.next(()=>h.getEntry(c,y)).next(A=>{const E=d.docVersions.get(y);ie(E!==null,48541),A.version.compareTo(E)<0&&(f.applyToRemoteDocument(A,d),A.isValidDocument()&&(A.setReadTime(d.commitVersion),h.addEntry(A)))})}),w.next(()=>a.mutationQueue.removeMutationBatch(c,f))}(n,r,e,i).next(()=>i.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,s,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(a){let c=Ee();for(let d=0;d<a.mutationResults.length;++d)a.mutationResults[d].transformResults.length>0&&(c=c.add(a.batch.mutations[d].key));return c}(e))).next(()=>n.localDocuments.getDocuments(r,s))})}function tC(t){const e=re(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Pi.getLastRemoteSnapshotVersion(n))}function W4(t,e){const n=re(t),r=e.snapshotVersion;let s=n.Ms;return n.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=n.Ns.newChangeBuffer({trackRemovals:!0});s=n.Ms;const a=[];e.targetChanges.forEach((h,f)=>{const m=s.get(f);if(!m)return;a.push(n.Pi.removeMatchingKeys(i,h.removedDocuments,f).next(()=>n.Pi.addMatchingKeys(i,h.addedDocuments,f)));let w=m.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(f)!==null?w=w.withResumeToken(yt.EMPTY_BYTE_STRING,ce.min()).withLastLimboFreeSnapshotVersion(ce.min()):h.resumeToken.approximateByteSize()>0&&(w=w.withResumeToken(h.resumeToken,r)),s=s.insert(f,w),function(A,E,I){return A.resumeToken.approximateByteSize()===0||E.snapshotVersion.toMicroseconds()-A.snapshotVersion.toMicroseconds()>=U4?!0:I.addedDocuments.size+I.modifiedDocuments.size+I.removedDocuments.size>0}(m,w,h)&&a.push(n.Pi.updateTargetData(i,w))});let c=Nn(),d=Ee();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&a.push(n.persistence.referenceDelegate.updateLimboDocument(i,h))}),a.push(H4(i,o,e.documentUpdates).next(h=>{c=h.ks,d=h.qs})),!r.isEqual(ce.min())){const h=n.Pi.getLastRemoteSnapshotVersion(i).next(f=>n.Pi.setTargetsMetadata(i,i.currentSequenceNumber,r));a.push(h)}return O.waitFor(a).next(()=>o.apply(i)).next(()=>n.localDocuments.getLocalViewOfDocuments(i,c,d)).next(()=>c)}).then(i=>(n.Ms=s,i))}function H4(t,e,n){let r=Ee(),s=Ee();return n.forEach(i=>r=r.add(i)),e.getEntries(t,r).next(i=>{let o=Nn();return n.forEach((a,c)=>{const d=i.get(a);c.isFoundDocument()!==d.isFoundDocument()&&(s=s.add(a)),c.isNoDocument()&&c.version.isEqual(ce.min())?(e.removeEntry(a,c.readTime),o=o.insert(a,c)):!d.isValidDocument()||c.version.compareTo(d.version)>0||c.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(c),o=o.insert(a,c)):H(Ov,"Ignoring outdated watch update for ",a,". Current version:",d.version," Watch version:",c.version)}),{ks:o,qs:s}})}function q4(t,e){const n=re(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=ao),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function wf(t,e){const n=re(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let s;return n.Pi.getTargetData(r,e).next(i=>i?(s=i,O.resolve(s)):n.Pi.allocateTargetId(r).next(o=>(s=new Kr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Pi.addTargetData(r,s).next(()=>s))))}).then(r=>{const s=n.Ms.get(r.targetId);return(s===null||r.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(n.Ms=n.Ms.insert(r.targetId,r),n.xs.set(e,r.targetId)),r})}async function nl(t,e,n){const r=re(t),s=r.Ms.get(e),i=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",i,o=>r.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!bi(o))throw o;H(Ov,`Failed to update sequence numbers for target ${e}: ${o}`)}r.Ms=r.Ms.remove(e),r.xs.delete(s.target)}function Uy(t,e,n){const r=re(t);let s=ce.min(),i=Ee();return r.persistence.runTransaction("Execute query","readwrite",o=>function(c,d,h){const f=re(c),m=f.xs.get(h);return m!==void 0?O.resolve(f.Ms.get(m)):f.Pi.getTargetData(d,h)}(r,o,Mn(e)).next(a=>{if(a)return s=a.lastLimboFreeSnapshotVersion,r.Pi.getMatchingKeysForTargetId(o,a.targetId).next(c=>{i=c})}).next(()=>r.Fs.getDocumentsMatchingQuery(o,e,n?s:ce.min(),n?i:Ee())).next(a=>(sC(r,lP(e),a),{documents:a,Qs:i})))}function nC(t,e){const n=re(t),r=re(n.Pi),s=n.Ms.get(e);return s?Promise.resolve(s.target):n.persistence.runTransaction("Get target data","readonly",i=>r.At(i,e).next(o=>o?o.target:null))}function rC(t,e){const n=re(t),r=n.Os.get(e)||ce.min();return n.persistence.runTransaction("Get new document changes","readonly",s=>n.Ns.getAllFromCollectionGroup(s,e,bb(r,Ga),Number.MAX_SAFE_INTEGER)).then(s=>(sC(n,e,s),s))}function sC(t,e,n){let r=t.Os.get(e)||ce.min();n.forEach((s,i)=>{i.readTime.compareTo(r)>0&&(r=i.readTime)}),t.Os.set(e,r)}/**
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
 */const iC="firestore_clients";function xI(t,e){return`${iC}_${t}_${e}`}const oC="firestore_mutations";function vI(t,e,n){let r=`${oC}_${t}_${n}`;return e.isAuthenticated()&&(r+=`_${e.uid}`),r}const aC="firestore_targets";function Bm(t,e){return`${aC}_${t}_${e}`}/**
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
 */const br="SharedClientState";class If{constructor(e,n,r,s){this.user=e,this.batchId=n,this.state=r,this.error=s}static Ws(e,n,r){const s=JSON.parse(r);let i,o=typeof s=="object"&&["pending","acknowledged","rejected"].indexOf(s.state)!==-1&&(s.error===void 0||typeof s.error=="object");return o&&s.error&&(o=typeof s.error.message=="string"&&typeof s.error.code=="string",o&&(i=new Y(s.error.code,s.error.message))),o?new If(e,n,s.state,i):(mt(br,`Failed to parse mutation state for ID '${n}': ${r}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Nc{constructor(e,n,r){this.targetId=e,this.state=n,this.error=r}static Ws(e,n){const r=JSON.parse(n);let s,i=typeof r=="object"&&["not-current","current","rejected"].indexOf(r.state)!==-1&&(r.error===void 0||typeof r.error=="object");return i&&r.error&&(i=typeof r.error.message=="string"&&typeof r.error.code=="string",i&&(s=new Y(r.error.code,r.error.message))),i?new Nc(e,r.state,s):(mt(br,`Failed to parse target state for ID '${e}': ${n}`),null)}Gs(){const e={state:this.state,updateTimeMs:Date.now()};return this.error&&(e.error={code:this.error.code,message:this.error.message}),JSON.stringify(e)}}class Ef{constructor(e,n){this.clientId=e,this.activeTargetIds=n}static Ws(e,n){const r=JSON.parse(n);let s=typeof r=="object"&&r.activeTargetIds instanceof Array,i=Tv();for(let o=0;s&&o<r.activeTargetIds.length;++o)s=jb(r.activeTargetIds[o]),i=i.add(r.activeTargetIds[o]);return s?new Ef(e,i):(mt(br,`Failed to parse client data for instance '${e}': ${n}`),null)}}class Lv{constructor(e,n){this.clientId=e,this.onlineState=n}static Ws(e){const n=JSON.parse(e);return typeof n=="object"&&["Unknown","Online","Offline"].indexOf(n.onlineState)!==-1&&typeof n.clientId=="string"?new Lv(n.clientId,n.onlineState):(mt(br,`Failed to parse online state: ${e}`),null)}}class By{constructor(){this.activeTargetIds=Tv()}zs(e){this.activeTargetIds=this.activeTargetIds.add(e)}js(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Gs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class Gm{constructor(e,n,r,s,i){this.window=e,this.Mi=n,this.persistenceKey=r,this.Js=s,this.syncEngine=null,this.onlineStateHandler=null,this.sequenceNumberHandler=null,this.Hs=this.Ys.bind(this),this.Zs=new Ke(xe),this.started=!1,this.Xs=[];const o=r.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");this.storage=this.window.localStorage,this.currentUser=i,this.eo=xI(this.persistenceKey,this.Js),this.no=function(c){return`firestore_sequence_number_${c}`}(this.persistenceKey),this.Zs=this.Zs.insert(this.Js,new By),this.ro=new RegExp(`^${iC}_${o}_([^_]*)$`),this.io=new RegExp(`^${oC}_${o}_(\\d+)(?:_(.*))?$`),this.so=new RegExp(`^${aC}_${o}_(\\d+)$`),this.oo=function(c){return`firestore_online_state_${c}`}(this.persistenceKey),this._o=function(c){return`firestore_bundle_loaded_v2_${c}`}(this.persistenceKey),this.window.addEventListener("storage",this.Hs)}static v(e){return!(!e||!e.localStorage)}async start(){const e=await this.syncEngine.Ts();for(const r of e){if(r===this.Js)continue;const s=this.getItem(xI(this.persistenceKey,r));if(s){const i=Ef.Ws(r,s);i&&(this.Zs=this.Zs.insert(i.clientId,i))}}this.ao();const n=this.storage.getItem(this.oo);if(n){const r=this.uo(n);r&&this.co(r)}for(const r of this.Xs)this.Ys(r);this.Xs=[],this.window.addEventListener("pagehide",()=>this.shutdown()),this.started=!0}writeSequenceNumber(e){this.setItem(this.no,JSON.stringify(e))}getAllActiveQueryTargets(){return this.lo(this.Zs)}isActiveQueryTarget(e){let n=!1;return this.Zs.forEach((r,s)=>{s.activeTargetIds.has(e)&&(n=!0)}),n}addPendingMutation(e){this.ho(e,"pending")}updateMutationState(e,n,r){this.ho(e,n,r),this.Po(e)}addLocalQueryTarget(e,n=!0){let r="not-current";if(this.isActiveQueryTarget(e)){const s=this.storage.getItem(Bm(this.persistenceKey,e));if(s){const i=Nc.Ws(e,s);i&&(r=i.state)}}return n&&this.To.zs(e),this.ao(),r}removeLocalQueryTarget(e){this.To.js(e),this.ao()}isLocalQueryTarget(e){return this.To.activeTargetIds.has(e)}clearQueryState(e){this.removeItem(Bm(this.persistenceKey,e))}updateQueryState(e,n,r){this.Io(e,n,r)}handleUserChange(e,n,r){n.forEach(s=>{this.Po(s)}),this.currentUser=e,r.forEach(s=>{this.addPendingMutation(s)})}setOnlineState(e){this.Eo(e)}notifyBundleLoaded(e){this.Ao(e)}shutdown(){this.started&&(this.window.removeEventListener("storage",this.Hs),this.removeItem(this.eo),this.started=!1)}getItem(e){const n=this.storage.getItem(e);return H(br,"READ",e,n),n}setItem(e,n){H(br,"SET",e,n),this.storage.setItem(e,n)}removeItem(e){H(br,"REMOVE",e),this.storage.removeItem(e)}Ys(e){const n=e;if(n.storageArea===this.storage){if(H(br,"EVENT",n.key,n.newValue),n.key===this.eo)return void mt("Received WebStorage notification for local change. Another client might have garbage-collected our state");this.Mi.enqueueRetryable(async()=>{if(this.started){if(n.key!==null){if(this.ro.test(n.key)){if(n.newValue==null){const r=this.Ro(n.key);return this.Vo(r,null)}{const r=this.mo(n.key,n.newValue);if(r)return this.Vo(r.clientId,r)}}else if(this.io.test(n.key)){if(n.newValue!==null){const r=this.fo(n.key,n.newValue);if(r)return this.po(r)}}else if(this.so.test(n.key)){if(n.newValue!==null){const r=this.yo(n.key,n.newValue);if(r)return this.wo(r)}}else if(n.key===this.oo){if(n.newValue!==null){const r=this.uo(n.newValue);if(r)return this.co(r)}}else if(n.key===this.no){const r=function(i){let o=gn.ce;if(i!=null)try{const a=JSON.parse(i);ie(typeof a=="number",30636,{So:i}),o=a}catch(a){mt(br,"Failed to read sequence number from WebStorage",a)}return o}(n.newValue);r!==gn.ce&&this.sequenceNumberHandler(r)}else if(n.key===this._o){const r=this.bo(n.newValue);await Promise.all(r.map(s=>this.syncEngine.Do(s)))}}}else this.Xs.push(n)})}}get To(){return this.Zs.get(this.Js)}ao(){this.setItem(this.eo,this.To.Gs())}ho(e,n,r){const s=new If(this.currentUser,e,n,r),i=vI(this.persistenceKey,this.currentUser,e);this.setItem(i,s.Gs())}Po(e){const n=vI(this.persistenceKey,this.currentUser,e);this.removeItem(n)}Eo(e){const n={clientId:this.Js,onlineState:e};this.storage.setItem(this.oo,JSON.stringify(n))}Io(e,n,r){const s=Bm(this.persistenceKey,e),i=new Nc(e,n,r);this.setItem(s,i.Gs())}Ao(e){const n=JSON.stringify(Array.from(e));this.setItem(this._o,n)}Ro(e){const n=this.ro.exec(e);return n?n[1]:null}mo(e,n){const r=this.Ro(e);return Ef.Ws(r,n)}fo(e,n){const r=this.io.exec(e),s=Number(r[1]),i=r[2]!==void 0?r[2]:null;return If.Ws(new Jt(i),s,n)}yo(e,n){const r=this.so.exec(e),s=Number(r[1]);return Nc.Ws(s,n)}uo(e){return Lv.Ws(e)}bo(e){return JSON.parse(e)}async po(e){if(e.user.uid===this.currentUser.uid)return this.syncEngine.Co(e.batchId,e.state,e.error);H(br,`Ignoring mutation for non-active user ${e.user.uid}`)}wo(e){return this.syncEngine.vo(e.targetId,e.state,e.error)}Vo(e,n){const r=n?this.Zs.insert(e,n):this.Zs.remove(e),s=this.lo(this.Zs),i=this.lo(r),o=[],a=[];return i.forEach(c=>{s.has(c)||o.push(c)}),s.forEach(c=>{i.has(c)||a.push(c)}),this.syncEngine.Fo(o,a).then(()=>{this.Zs=r})}co(e){this.Zs.get(e.clientId)&&this.onlineStateHandler(e.onlineState)}lo(e){let n=Tv();return e.forEach((r,s)=>{n=n.unionWith(s.activeTargetIds)}),n}}class lC{constructor(){this.Mo=new By,this.xo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.Mo.zs(e),this.xo[e]||"not-current"}updateQueryState(e,n,r){this.xo[e]=n}removeLocalQueryTarget(e){this.Mo.js(e)}isLocalQueryTarget(e){return this.Mo.activeTargetIds.has(e)}clearQueryState(e){delete this.xo[e]}getAllActiveQueryTargets(){return this.Mo.activeTargetIds}isActiveQueryTarget(e){return this.Mo.activeTargetIds.has(e)}start(){return this.Mo=new By,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class K4{Oo(e){}shutdown(){}}/**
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
 */const _I="ConnectivityMonitor";class wI{constructor(){this.No=()=>this.Bo(),this.Lo=()=>this.ko(),this.qo=[],this.Qo()}Oo(e){this.qo.push(e)}shutdown(){window.removeEventListener("online",this.No),window.removeEventListener("offline",this.Lo)}Qo(){window.addEventListener("online",this.No),window.addEventListener("offline",this.Lo)}Bo(){H(_I,"Network connectivity changed: AVAILABLE");for(const e of this.qo)e(0)}ko(){H(_I,"Network connectivity changed: UNAVAILABLE");for(const e of this.qo)e(1)}static v(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let kd=null;function Gy(){return kd===null?kd=function(){return 268435456+Math.round(2147483648*Math.random())}():kd++,"0x"+kd.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Wm="RestConnection",Q4={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};class Y4{get $o(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const n=e.ssl?"https":"http",r=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Uo=n+"://"+e.host,this.Ko=`projects/${r}/databases/${s}`,this.Wo=this.databaseId.database===ff?`project_id=${r}`:`project_id=${r}&database_id=${s}`}Go(e,n,r,s,i){const o=Gy(),a=this.zo(e,n.toUriEncodedString());H(Wm,`Sending RPC '${e}' ${o}:`,a,r);const c={"google-cloud-resource-prefix":this.Ko,"x-goog-request-params":this.Wo};this.jo(c,s,i);const{host:d}=new URL(a),h=pl(d);return this.Jo(e,a,c,r,h).then(f=>(H(Wm,`Received RPC '${e}' ${o}: `,f),f),f=>{throw iu(Wm,`RPC '${e}' ${o} failed with error: `,f,"url: ",a,"request:",r),f})}Ho(e,n,r,s,i,o){return this.Go(e,n,r,s,i)}jo(e,n,r){e["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+gl}(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),n&&n.headers.forEach((s,i)=>e[i]=s),r&&r.headers.forEach((s,i)=>e[i]=s)}zo(e,n){const r=Q4[e];return`${this.Uo}/v1/${n}:${r}`}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class J4{constructor(e){this.Yo=e.Yo,this.Zo=e.Zo}Xo(e){this.e_=e}t_(e){this.n_=e}r_(e){this.i_=e}onMessage(e){this.s_=e}close(){this.Zo()}send(e){this.Yo(e)}o_(){this.e_()}__(){this.n_()}a_(e){this.i_(e)}u_(e){this.s_(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yt="WebChannelConnection";class X4 extends Y4{constructor(e){super(e),this.c_=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}Jo(e,n,r,s,i){const o=Gy();return new Promise((a,c)=>{const d=new xb;d.setWithCredentials(!0),d.listenOnce(vb.COMPLETE,()=>{try{switch(d.getLastErrorCode()){case ph.NO_ERROR:const f=d.getResponseJson();H(Yt,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(f)),a(f);break;case ph.TIMEOUT:H(Yt,`RPC '${e}' ${o} timed out`),c(new Y(B.DEADLINE_EXCEEDED,"Request time out"));break;case ph.HTTP_ERROR:const m=d.getStatus();if(H(Yt,`RPC '${e}' ${o} failed with status:`,m,"response text:",d.getResponseText()),m>0){let w=d.getResponseJson();Array.isArray(w)&&(w=w[0]);const y=w==null?void 0:w.error;if(y&&y.status&&y.message){const A=function(I){const v=I.toLowerCase().replace(/_/g,"-");return Object.values(B).indexOf(v)>=0?v:B.UNKNOWN}(y.status);c(new Y(A,y.message))}else c(new Y(B.UNKNOWN,"Server responded with status "+d.getStatus()))}else c(new Y(B.UNAVAILABLE,"Connection failed."));break;default:te(9055,{l_:e,streamId:o,h_:d.getLastErrorCode(),P_:d.getLastError()})}}finally{H(Yt,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);H(Yt,`RPC '${e}' ${o} sending request:`,s),d.send(n,"POST",h,r,15)})}T_(e,n,r){const s=Gy(),i=[this.Uo,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Ib(),a=wb(),c={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(c.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(c.useFetchStreams=!0),this.jo(c.initMessageHeaders,n,r),c.encodeInitMessageHeaders=!0;const h=i.join("");H(Yt,`Creating RPC '${e}' stream ${s}: ${h}`,c);const f=o.createWebChannel(h,c);this.I_(f);let m=!1,w=!1;const y=new J4({Yo:E=>{w?H(Yt,`Not sending because RPC '${e}' stream ${s} is closed:`,E):(m||(H(Yt,`Opening RPC '${e}' stream ${s} transport.`),f.open(),m=!0),H(Yt,`RPC '${e}' stream ${s} sending:`,E),f.send(E))},Zo:()=>f.close()}),A=(E,I,v)=>{E.listen(I,_=>{try{v(_)}catch(j){setTimeout(()=>{throw j},0)}})};return A(f,uc.EventType.OPEN,()=>{w||(H(Yt,`RPC '${e}' stream ${s} transport opened.`),y.o_())}),A(f,uc.EventType.CLOSE,()=>{w||(w=!0,H(Yt,`RPC '${e}' stream ${s} transport closed`),y.a_(),this.E_(f))}),A(f,uc.EventType.ERROR,E=>{w||(w=!0,iu(Yt,`RPC '${e}' stream ${s} transport errored. Name:`,E.name,"Message:",E.message),y.a_(new Y(B.UNAVAILABLE,"The operation could not be completed")))}),A(f,uc.EventType.MESSAGE,E=>{var I;if(!w){const v=E.data[0];ie(!!v,16349);const _=v,j=(_==null?void 0:_.error)||((I=_[0])==null?void 0:I.error);if(j){H(Yt,`RPC '${e}' stream ${s} received error:`,j);const N=j.status;let D=function(S){const P=vt[S];if(P!==void 0)return IP(P)}(N),T=j.message;D===void 0&&(D=B.INTERNAL,T="Unknown error status: "+N+" with message "+j.message),w=!0,y.a_(new Y(D,T)),f.close()}else H(Yt,`RPC '${e}' stream ${s} received:`,v),y.u_(v)}}),A(a,_b.STAT_EVENT,E=>{E.stat===Iy.PROXY?H(Yt,`RPC '${e}' stream ${s} detected buffering proxy`):E.stat===Iy.NOPROXY&&H(Yt,`RPC '${e}' stream ${s} detected no buffering proxy`)}),setTimeout(()=>{y.__()},0),y}terminate(){this.c_.forEach(e=>e.close()),this.c_=[]}I_(e){this.c_.push(e)}E_(e){this.c_=this.c_.filter(n=>n===e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function cC(){return typeof window<"u"?window:null}function Th(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tp(t){return new r4(t,!0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fv{constructor(e,n,r=1e3,s=1.5,i=6e4){this.Mi=e,this.timerId=n,this.d_=r,this.A_=s,this.R_=i,this.V_=0,this.m_=null,this.f_=Date.now(),this.reset()}reset(){this.V_=0}g_(){this.V_=this.R_}p_(e){this.cancel();const n=Math.floor(this.V_+this.y_()),r=Math.max(0,Date.now()-this.f_),s=Math.max(0,n-r);s>0&&H("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.V_} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.m_=this.Mi.enqueueAfterDelay(this.timerId,s,()=>(this.f_=Date.now(),e())),this.V_*=this.A_,this.V_<this.d_&&(this.V_=this.d_),this.V_>this.R_&&(this.V_=this.R_)}w_(){this.m_!==null&&(this.m_.skipDelay(),this.m_=null)}cancel(){this.m_!==null&&(this.m_.cancel(),this.m_=null)}y_(){return(Math.random()-.5)*this.V_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const II="PersistentStream";class uC{constructor(e,n,r,s,i,o,a,c){this.Mi=e,this.S_=r,this.b_=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=a,this.listener=c,this.state=0,this.D_=0,this.C_=null,this.v_=null,this.stream=null,this.F_=0,this.M_=new Fv(e,n)}x_(){return this.state===1||this.state===5||this.O_()}O_(){return this.state===2||this.state===3}start(){this.F_=0,this.state!==4?this.auth():this.N_()}async stop(){this.x_()&&await this.close(0)}B_(){this.state=0,this.M_.reset()}L_(){this.O_()&&this.C_===null&&(this.C_=this.Mi.enqueueAfterDelay(this.S_,6e4,()=>this.k_()))}q_(e){this.Q_(),this.stream.send(e)}async k_(){if(this.O_())return this.close(0)}Q_(){this.C_&&(this.C_.cancel(),this.C_=null)}U_(){this.v_&&(this.v_.cancel(),this.v_=null)}async close(e,n){this.Q_(),this.U_(),this.M_.cancel(),this.D_++,e!==4?this.M_.reset():n&&n.code===B.RESOURCE_EXHAUSTED?(mt(n.toString()),mt("Using maximum backoff delay to prevent overloading the backend."),this.M_.g_()):n&&n.code===B.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.K_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.r_(n)}K_(){}auth(){this.state=1;const e=this.W_(this.D_),n=this.D_;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,s])=>{this.D_===n&&this.G_(r,s)},r=>{e(()=>{const s=new Y(B.UNKNOWN,"Fetching auth token failed: "+r.message);return this.z_(s)})})}G_(e,n){const r=this.W_(this.D_);this.stream=this.j_(e,n),this.stream.Xo(()=>{r(()=>this.listener.Xo())}),this.stream.t_(()=>{r(()=>(this.state=2,this.v_=this.Mi.enqueueAfterDelay(this.b_,1e4,()=>(this.O_()&&(this.state=3),Promise.resolve())),this.listener.t_()))}),this.stream.r_(s=>{r(()=>this.z_(s))}),this.stream.onMessage(s=>{r(()=>++this.F_==1?this.J_(s):this.onNext(s))})}N_(){this.state=5,this.M_.p_(async()=>{this.state=0,this.start()})}z_(e){return H(II,`close with error: ${e}`),this.stream=null,this.close(4,e)}W_(e){return n=>{this.Mi.enqueueAndForget(()=>this.D_===e?n():(H(II,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class Z4 extends uC{constructor(e,n,r,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}j_(e,n){return this.connection.T_("Listen",e,n)}J_(e){return this.onNext(e)}onNext(e){this.M_.reset();const n=a4(this.serializer,e),r=function(i){if(!("targetChange"in i))return ce.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?ce.min():o.readTime?Lt(o.readTime):ce.min()}(e);return this.listener.H_(n,r)}Y_(e){const n={};n.database=Vy(this.serializer),n.addTarget=function(i,o){let a;const c=o.target;if(a=mf(c)?{documents:RP(i,c)}:{query:kP(i,c).ft},a.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){a.resumeToken=SP(i,o.resumeToken);const d=$y(i,o.expectedCount);d!==null&&(a.expectedCount=d)}else if(o.snapshotVersion.compareTo(ce.min())>0){a.readTime=tl(i,o.snapshotVersion.toTimestamp());const d=$y(i,o.expectedCount);d!==null&&(a.expectedCount=d)}return a}(this.serializer,e);const r=c4(this.serializer,e);r&&(n.labels=r),this.q_(n)}Z_(e){const n={};n.database=Vy(this.serializer),n.removeTarget=e,this.q_(n)}}class eO extends uC{constructor(e,n,r,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,s,o),this.serializer=i}get X_(){return this.F_>0}start(){this.lastStreamToken=void 0,super.start()}K_(){this.X_&&this.ea([])}j_(e,n){return this.connection.T_("Write",e,n)}J_(e){return ie(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,ie(!e.writeResults||e.writeResults.length===0,55816),this.listener.ta()}onNext(e){ie(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.M_.reset();const n=l4(e.writeResults,e.commitTime),r=Lt(e.commitTime);return this.listener.na(r,n)}ra(){const e={};e.database=Vy(this.serializer),this.q_(e)}ea(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>mu(this.serializer,r))};this.q_(n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class tO{}class nO extends tO{constructor(e,n,r,s){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=s,this.ia=!1}sa(){if(this.ia)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.")}Go(e,n,r,s){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Go(e,My(n,r),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new Y(B.UNKNOWN,i.toString())})}Ho(e,n,r,s,i){return this.sa(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,a])=>this.connection.Ho(e,My(n,r),s,o,a,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===B.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new Y(B.UNKNOWN,o.toString())})}terminate(){this.ia=!0,this.connection.terminate()}}class rO{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.oa=0,this._a=null,this.aa=!0}ua(){this.oa===0&&(this.ca("Unknown"),this._a=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this._a=null,this.la("Backend didn't respond within 10 seconds."),this.ca("Offline"),Promise.resolve())))}ha(e){this.state==="Online"?this.ca("Unknown"):(this.oa++,this.oa>=1&&(this.Pa(),this.la(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.ca("Offline")))}set(e){this.Pa(),this.oa=0,e==="Online"&&(this.aa=!1),this.ca(e)}ca(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}la(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.aa?(mt(n),this.aa=!1):H("OnlineStateTracker",n)}Pa(){this._a!==null&&(this._a.cancel(),this._a=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bo="RemoteStore";class sO{constructor(e,n,r,s,i){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.Ta=[],this.Ia=new Map,this.Ea=new Set,this.da=[],this.Aa=i,this.Aa.Oo(o=>{r.enqueueAndForget(async()=>{No(this)&&(H(bo,"Restarting streams for network reachability change."),await async function(c){const d=re(c);d.Ea.add(4),await Vu(d),d.Ra.set("Unknown"),d.Ea.delete(4),await Sp(d)}(this))})}),this.Ra=new rO(r,s)}}async function Sp(t){if(No(t))for(const e of t.da)await e(!0)}async function Vu(t){for(const e of t.da)await e(!1)}function Ap(t,e){const n=re(t);n.Ia.has(e.targetId)||(n.Ia.set(e.targetId,e),Bv(n)?Uv(n):_l(n).O_()&&zv(n,e))}function rl(t,e){const n=re(t),r=_l(n);n.Ia.delete(e),r.O_()&&dC(n,e),n.Ia.size===0&&(r.O_()?r.L_():No(n)&&n.Ra.set("Unknown"))}function zv(t,e){if(t.Va.Ue(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(ce.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}_l(t).Y_(e)}function dC(t,e){t.Va.Ue(e),_l(t).Z_(e)}function Uv(t){t.Va=new ZV({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),At:e=>t.Ia.get(e)||null,ht:()=>t.datastore.serializer.databaseId}),_l(t).start(),t.Ra.ua()}function Bv(t){return No(t)&&!_l(t).x_()&&t.Ia.size>0}function No(t){return re(t).Ea.size===0}function hC(t){t.Va=void 0}async function iO(t){t.Ra.set("Online")}async function oO(t){t.Ia.forEach((e,n)=>{zv(t,e)})}async function aO(t,e){hC(t),Bv(t)?(t.Ra.ha(e),Uv(t)):t.Ra.set("Unknown")}async function lO(t,e,n){if(t.Ra.set("Online"),e instanceof TP&&e.state===2&&e.cause)try{await async function(s,i){const o=i.cause;for(const a of i.targetIds)s.Ia.has(a)&&(await s.remoteSyncer.rejectListen(a,o),s.Ia.delete(a),s.Va.removeTarget(a))}(t,e)}catch(r){H(bo,"Failed to remove targets %s: %s ",e.targetIds.join(","),r),await Tf(t,r)}else if(e instanceof Ih?t.Va.Ze(e):e instanceof EP?t.Va.st(e):t.Va.tt(e),!n.isEqual(ce.min()))try{const r=await tC(t.localStore);n.compareTo(r)>=0&&await function(i,o){const a=i.Va.Tt(o);return a.targetChanges.forEach((c,d)=>{if(c.resumeToken.approximateByteSize()>0){const h=i.Ia.get(d);h&&i.Ia.set(d,h.withResumeToken(c.resumeToken,o))}}),a.targetMismatches.forEach((c,d)=>{const h=i.Ia.get(c);if(!h)return;i.Ia.set(c,h.withResumeToken(yt.EMPTY_BYTE_STRING,h.snapshotVersion)),dC(i,c);const f=new Kr(h.target,c,d,h.sequenceNumber);zv(i,f)}),i.remoteSyncer.applyRemoteEvent(a)}(t,n)}catch(r){H(bo,"Failed to raise snapshot:",r),await Tf(t,r)}}async function Tf(t,e,n){if(!bi(e))throw e;t.Ea.add(1),await Vu(t),t.Ra.set("Offline"),n||(n=()=>tC(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{H(bo,"Retrying IndexedDB access"),await n(),t.Ea.delete(1),await Sp(t)})}function fC(t,e){return e().catch(n=>Tf(t,n,e))}async function vl(t){const e=re(t),n=vi(e);let r=e.Ta.length>0?e.Ta[e.Ta.length-1].batchId:ao;for(;cO(e);)try{const s=await q4(e.localStore,r);if(s===null){e.Ta.length===0&&n.L_();break}r=s.batchId,uO(e,s)}catch(s){await Tf(e,s)}pC(e)&&mC(e)}function cO(t){return No(t)&&t.Ta.length<10}function uO(t,e){t.Ta.push(e);const n=vi(t);n.O_()&&n.X_&&n.ea(e.mutations)}function pC(t){return No(t)&&!vi(t).x_()&&t.Ta.length>0}function mC(t){vi(t).start()}async function dO(t){vi(t).ra()}async function hO(t){const e=vi(t);for(const n of t.Ta)e.ea(n.mutations)}async function fO(t,e,n){const r=t.Ta.shift(),s=Pv.from(r,e,n);await fC(t,()=>t.remoteSyncer.applySuccessfulWrite(s)),await vl(t)}async function pO(t,e){e&&vi(t).X_&&await async function(r,s){if(function(o){return wP(o)&&o!==B.ABORTED}(s.code)){const i=r.Ta.shift();vi(r).B_(),await fC(r,()=>r.remoteSyncer.rejectFailedWrite(i.batchId,s)),await vl(r)}}(t,e),pC(t)&&mC(t)}async function EI(t,e){const n=re(t);n.asyncQueue.verifyOperationInProgress(),H(bo,"RemoteStore received new credentials");const r=No(n);n.Ea.add(3),await Vu(n),r&&n.Ra.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.Ea.delete(3),await Sp(n)}async function Wy(t,e){const n=re(t);e?(n.Ea.delete(2),await Sp(n)):e||(n.Ea.add(2),await Vu(n),n.Ra.set("Unknown"))}function _l(t){return t.ma||(t.ma=function(n,r,s){const i=re(n);return i.sa(),new Z4(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:iO.bind(null,t),t_:oO.bind(null,t),r_:aO.bind(null,t),H_:lO.bind(null,t)}),t.da.push(async e=>{e?(t.ma.B_(),Bv(t)?Uv(t):t.Ra.set("Unknown")):(await t.ma.stop(),hC(t))})),t.ma}function vi(t){return t.fa||(t.fa=function(n,r,s){const i=re(n);return i.sa(),new eO(r,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)}(t.datastore,t.asyncQueue,{Xo:()=>Promise.resolve(),t_:dO.bind(null,t),r_:pO.bind(null,t),ta:hO.bind(null,t),na:fO.bind(null,t)}),t.da.push(async e=>{e?(t.fa.B_(),await vl(t)):(await t.fa.stop(),t.Ta.length>0&&(H(bo,`Stopping write stream with ${t.Ta.length} pending writes`),t.Ta=[]))})),t.fa}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{constructor(e,n,r,s,i){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=s,this.removalCallback=i,this.deferred=new Kn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,s,i){const o=Date.now()+r,a=new Gv(e,n,o,s,i);return a.start(r),a}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new Y(B.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function bp(t,e){if(mt("AsyncQueue",`${e}: ${t}`),bi(t))return new Y(B.UNAVAILABLE,`${e}: ${t}`);throw t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ta{static emptySet(e){return new Ta(e.comparator)}constructor(e){this.comparator=e?(n,r)=>e(n,r)||Z.comparator(n.key,r.key):(n,r)=>Z.comparator(n.key,r.key),this.keyedMap=dc(),this.sortedSet=new Ke(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof Ta)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const s=n.getNext().key,i=r.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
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
 */class TI{constructor(){this.ga=new Ke(Z.comparator)}track(e){const n=e.doc.key,r=this.ga.get(n);r?e.type!==0&&r.type===3?this.ga=this.ga.insert(n,e):e.type===3&&r.type!==1?this.ga=this.ga.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.ga=this.ga.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.ga=this.ga.remove(n):e.type===1&&r.type===2?this.ga=this.ga.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.ga=this.ga.insert(n,{type:2,doc:e.doc}):te(63341,{Rt:e,pa:r}):this.ga=this.ga.insert(n,e)}ya(){const e=[];return this.ga.inorderTraversal((n,r)=>{e.push(r)}),e}}class sl{constructor(e,n,r,s,i,o,a,c,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=a,this.excludesMetadataChanges=c,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,s,i){const o=[];return n.forEach(a=>{o.push({type:0,doc:a})}),new sl(e,n,Ta.emptySet(n),o,r,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&xp(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let s=0;s<n.length;s++)if(n[s].type!==r[s].type||!n[s].doc.isEqual(r[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mO{constructor(){this.wa=void 0,this.Sa=[]}ba(){return this.Sa.some(e=>e.Da())}}class gO{constructor(){this.queries=SI(),this.onlineState="Unknown",this.Ca=new Set}terminate(){(function(n,r){const s=re(n),i=s.queries;s.queries=SI(),i.forEach((o,a)=>{for(const c of a.Sa)c.onError(r)})})(this,new Y(B.ABORTED,"Firestore shutting down"))}}function SI(){return new ms(t=>aP(t),xp)}async function Wv(t,e){const n=re(t);let r=3;const s=e.query;let i=n.queries.get(s);i?!i.ba()&&e.Da()&&(r=2):(i=new mO,r=e.Da()?0:1);try{switch(r){case 0:i.wa=await n.onListen(s,!0);break;case 1:i.wa=await n.onListen(s,!1);break;case 2:await n.onFirstRemoteStoreListen(s)}}catch(o){const a=bp(o,`Initialization of query '${ea(e.query)}' failed`);return void e.onError(a)}n.queries.set(s,i),i.Sa.push(e),e.va(n.onlineState),i.wa&&e.Fa(i.wa)&&qv(n)}async function Hv(t,e){const n=re(t),r=e.query;let s=3;const i=n.queries.get(r);if(i){const o=i.Sa.indexOf(e);o>=0&&(i.Sa.splice(o,1),i.Sa.length===0?s=e.Da()?0:1:!i.ba()&&e.Da()&&(s=2))}switch(s){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function yO(t,e){const n=re(t);let r=!1;for(const s of e){const i=s.query,o=n.queries.get(i);if(o){for(const a of o.Sa)a.Fa(s)&&(r=!0);o.wa=s}}r&&qv(n)}function xO(t,e,n){const r=re(t),s=r.queries.get(e);if(s)for(const i of s.Sa)i.onError(n);r.queries.delete(e)}function qv(t){t.Ca.forEach(e=>{e.next()})}var Hy,AI;(AI=Hy||(Hy={})).Ma="default",AI.Cache="cache";class Kv{constructor(e,n,r){this.query=e,this.xa=n,this.Oa=!1,this.Na=null,this.onlineState="Unknown",this.options=r||{}}Fa(e){if(!this.options.includeMetadataChanges){const r=[];for(const s of e.docChanges)s.type!==3&&r.push(s);e=new sl(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.Oa?this.Ba(e)&&(this.xa.next(e),n=!0):this.La(e,this.onlineState)&&(this.ka(e),n=!0),this.Na=e,n}onError(e){this.xa.error(e)}va(e){this.onlineState=e;let n=!1;return this.Na&&!this.Oa&&this.La(this.Na,e)&&(this.ka(this.Na),n=!0),n}La(e,n){if(!e.fromCache||!this.Da())return!0;const r=n!=="Offline";return(!this.options.qa||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}Ba(e){if(e.docChanges.length>0)return!0;const n=this.Na&&this.Na.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}ka(e){e=sl.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.Oa=!0,this.xa.next(e)}Da(){return this.options.source!==Hy.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gC{constructor(e){this.key=e}}class yC{constructor(e){this.key=e}}class vO{constructor(e,n){this.query=e,this.Ya=n,this.Za=null,this.hasCachedResults=!1,this.current=!1,this.Xa=Ee(),this.mutatedKeys=Ee(),this.eu=cP(e),this.tu=new Ta(this.eu)}get nu(){return this.Ya}ru(e,n){const r=n?n.iu:new TI,s=n?n.tu:this.tu;let i=n?n.mutatedKeys:this.mutatedKeys,o=s,a=!1;const c=this.query.limitType==="F"&&s.size===this.query.limit?s.last():null,d=this.query.limitType==="L"&&s.size===this.query.limit?s.first():null;if(e.inorderTraversal((h,f)=>{const m=s.get(h),w=Du(this.query,f)?f:null,y=!!m&&this.mutatedKeys.has(m.key),A=!!w&&(w.hasLocalMutations||this.mutatedKeys.has(w.key)&&w.hasCommittedMutations);let E=!1;m&&w?m.data.isEqual(w.data)?y!==A&&(r.track({type:3,doc:w}),E=!0):this.su(m,w)||(r.track({type:2,doc:w}),E=!0,(c&&this.eu(w,c)>0||d&&this.eu(w,d)<0)&&(a=!0)):!m&&w?(r.track({type:0,doc:w}),E=!0):m&&!w&&(r.track({type:1,doc:m}),E=!0,(c||d)&&(a=!0)),E&&(w?(o=o.add(w),i=A?i.add(h):i.delete(h)):(o=o.delete(h),i=i.delete(h)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const h=this.query.limitType==="F"?o.last():o.first();o=o.delete(h.key),i=i.delete(h.key),r.track({type:1,doc:h})}return{tu:o,iu:r,Cs:a,mutatedKeys:i}}su(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,s){const i=this.tu;this.tu=e.tu,this.mutatedKeys=e.mutatedKeys;const o=e.iu.ya();o.sort((h,f)=>function(w,y){const A=E=>{switch(E){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return te(20277,{Rt:E})}};return A(w)-A(y)}(h.type,f.type)||this.eu(h.doc,f.doc)),this.ou(r),s=s??!1;const a=n&&!s?this._u():[],c=this.Xa.size===0&&this.current&&!s?1:0,d=c!==this.Za;return this.Za=c,o.length!==0||d?{snapshot:new sl(this.query,e.tu,i,o,e.mutatedKeys,c===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),au:a}:{au:a}}va(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({tu:this.tu,iu:new TI,mutatedKeys:this.mutatedKeys,Cs:!1},!1)):{au:[]}}uu(e){return!this.Ya.has(e)&&!!this.tu.has(e)&&!this.tu.get(e).hasLocalMutations}ou(e){e&&(e.addedDocuments.forEach(n=>this.Ya=this.Ya.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ya=this.Ya.delete(n)),this.current=e.current)}_u(){if(!this.current)return[];const e=this.Xa;this.Xa=Ee(),this.tu.forEach(r=>{this.uu(r.key)&&(this.Xa=this.Xa.add(r.key))});const n=[];return e.forEach(r=>{this.Xa.has(r)||n.push(new yC(r))}),this.Xa.forEach(r=>{e.has(r)||n.push(new gC(r))}),n}cu(e){this.Ya=e.Qs,this.Xa=Ee();const n=this.ru(e.documents);return this.applyChanges(n,!0)}lu(){return sl.fromInitialDocuments(this.query,this.tu,this.mutatedKeys,this.Za===0,this.hasCachedResults)}}const wl="SyncEngine";class _O{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class wO{constructor(e){this.key=e,this.hu=!1}}class IO{constructor(e,n,r,s,i,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Pu={},this.Tu=new ms(a=>aP(a),xp),this.Iu=new Map,this.Eu=new Set,this.du=new Ke(Z.comparator),this.Au=new Map,this.Ru=new Nv,this.Vu={},this.mu=new Map,this.fu=Ao.cr(),this.onlineState="Unknown",this.gu=void 0}get isPrimaryClient(){return this.gu===!0}}async function EO(t,e,n=!0){const r=Pp(t);let s;const i=r.Tu.get(e);return i?(r.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.lu()):s=await xC(r,e,n,!0),s}async function TO(t,e){const n=Pp(t);await xC(n,e,!0,!1)}async function xC(t,e,n,r){const s=await wf(t.localStore,Mn(e)),i=s.targetId,o=t.sharedClientState.addLocalQueryTarget(i,n);let a;return r&&(a=await Qv(t,e,i,o==="current",s.resumeToken)),t.isPrimaryClient&&n&&Ap(t.remoteStore,s),a}async function Qv(t,e,n,r,s){t.pu=(f,m,w)=>async function(A,E,I,v){let _=E.view.ru(I);_.Cs&&(_=await Uy(A.localStore,E.query,!1).then(({documents:T})=>E.view.ru(T,_)));const j=v&&v.targetChanges.get(E.targetId),N=v&&v.targetMismatches.get(E.targetId)!=null,D=E.view.applyChanges(_,A.isPrimaryClient,j,N);return qy(A,E.targetId,D.au),D.snapshot}(t,f,m,w);const i=await Uy(t.localStore,e,!0),o=new vO(e,i.Qs),a=o.ru(i.documents),c=Mu.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",s),d=o.applyChanges(a,t.isPrimaryClient,c);qy(t,n,d.au);const h=new _O(e,n,o);return t.Tu.set(e,h),t.Iu.has(n)?t.Iu.get(n).push(e):t.Iu.set(n,[e]),d.snapshot}async function SO(t,e,n){const r=re(t),s=r.Tu.get(e),i=r.Iu.get(s.targetId);if(i.length>1)return r.Iu.set(s.targetId,i.filter(o=>!xp(o,e))),void r.Tu.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(s.targetId),r.sharedClientState.isActiveQueryTarget(s.targetId)||await nl(r.localStore,s.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(s.targetId),n&&rl(r.remoteStore,s.targetId),il(r,s.targetId)}).catch(Ai)):(il(r,s.targetId),await nl(r.localStore,s.targetId,!0))}async function AO(t,e){const n=re(t),r=n.Tu.get(e),s=n.Iu.get(r.targetId);n.isPrimaryClient&&s.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),rl(n.remoteStore,r.targetId))}async function bO(t,e,n){const r=Zv(t);try{const s=await function(o,a){const c=re(o),d=Oe.now(),h=a.reduce((w,y)=>w.add(y.key),Ee());let f,m;return c.persistence.runTransaction("Locally write mutations","readwrite",w=>{let y=Nn(),A=Ee();return c.Ns.getEntries(w,h).next(E=>{y=E,y.forEach((I,v)=>{v.isValidDocument()||(A=A.add(I))})}).next(()=>c.localDocuments.getOverlayedDocuments(w,y)).next(E=>{f=E;const I=[];for(const v of a){const _=QV(v,f.get(v.key).overlayedDocument);_!=null&&I.push(new gs(v.key,_,Xb(_.value.mapValue),ot.exists(!0)))}return c.mutationQueue.addMutationBatch(w,d,I,a)}).next(E=>{m=E;const I=E.applyToLocalDocumentSet(f,A);return c.documentOverlayCache.saveOverlays(w,E.batchId,I)})}).then(()=>({batchId:m.batchId,changes:dP(f)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(s.batchId),function(o,a,c){let d=o.Vu[o.currentUser.toKey()];d||(d=new Ke(xe)),d=d.insert(a,c),o.Vu[o.currentUser.toKey()]=d}(r,s.batchId,n),await Ci(r,s.changes),await vl(r.remoteStore)}catch(s){const i=bp(s,"Failed to persist write");n.reject(i)}}async function vC(t,e){const n=re(t);try{const r=await W4(n.localStore,e);e.targetChanges.forEach((s,i)=>{const o=n.Au.get(i);o&&(ie(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.hu=!0:s.modifiedDocuments.size>0?ie(o.hu,14607):s.removedDocuments.size>0&&(ie(o.hu,42227),o.hu=!1))}),await Ci(n,r,e)}catch(r){await Ai(r)}}function bI(t,e,n){const r=re(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const s=[];r.Tu.forEach((i,o)=>{const a=o.view.va(e);a.snapshot&&s.push(a.snapshot)}),function(o,a){const c=re(o);c.onlineState=a;let d=!1;c.queries.forEach((h,f)=>{for(const m of f.Sa)m.va(a)&&(d=!0)}),d&&qv(c)}(r.eventManager,e),s.length&&r.Pu.H_(s),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function PO(t,e,n){const r=re(t);r.sharedClientState.updateQueryState(e,"rejected",n);const s=r.Au.get(e),i=s&&s.key;if(i){let o=new Ke(Z.comparator);o=o.insert(i,rt.newNoDocument(i,ce.min()));const a=Ee().add(i),c=new $u(ce.min(),new Map,new Ke(xe),o,a);await vC(r,c),r.du=r.du.remove(i),r.Au.delete(e),Xv(r)}else await nl(r.localStore,e,!1).then(()=>il(r,e,n)).catch(Ai)}async function CO(t,e){const n=re(t),r=e.batch.batchId;try{const s=await G4(n.localStore,e);Jv(n,r,null),Yv(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Ci(n,s)}catch(s){await Ai(s)}}async function RO(t,e,n){const r=re(t);try{const s=await function(o,a){const c=re(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let h;return c.mutationQueue.lookupMutationBatch(d,a).next(f=>(ie(f!==null,37113),h=f.keys(),c.mutationQueue.removeMutationBatch(d,f))).next(()=>c.mutationQueue.performConsistencyCheck(d)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(d,h,a)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,h)).next(()=>c.localDocuments.getDocuments(d,h))})}(r.localStore,e);Jv(r,e,n),Yv(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Ci(r,s)}catch(s){await Ai(s)}}function Yv(t,e){(t.mu.get(e)||[]).forEach(n=>{n.resolve()}),t.mu.delete(e)}function Jv(t,e,n){const r=re(t);let s=r.Vu[r.currentUser.toKey()];if(s){const i=s.get(e);i&&(n?i.reject(n):i.resolve(),s=s.remove(e)),r.Vu[r.currentUser.toKey()]=s}}function il(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Iu.get(e))t.Tu.delete(r),n&&t.Pu.yu(r,n);t.Iu.delete(e),t.isPrimaryClient&&t.Ru.jr(e).forEach(r=>{t.Ru.containsKey(r)||_C(t,r)})}function _C(t,e){t.Eu.delete(e.path.canonicalString());const n=t.du.get(e);n!==null&&(rl(t.remoteStore,n),t.du=t.du.remove(e),t.Au.delete(n),Xv(t))}function qy(t,e,n){for(const r of n)r instanceof gC?(t.Ru.addReference(r.key,e),kO(t,r)):r instanceof yC?(H(wl,"Document no longer in limbo: "+r.key),t.Ru.removeReference(r.key,e),t.Ru.containsKey(r.key)||_C(t,r.key)):te(19791,{wu:r})}function kO(t,e){const n=e.key,r=n.path.canonicalString();t.du.get(n)||t.Eu.has(r)||(H(wl,"New document in limbo: "+n),t.Eu.add(r),Xv(t))}function Xv(t){for(;t.Eu.size>0&&t.du.size<t.maxConcurrentLimboResolutions;){const e=t.Eu.values().next().value;t.Eu.delete(e);const n=new Z(De.fromString(e)),r=t.fu.next();t.Au.set(r,new wO(n)),t.du=t.du.insert(n,r),Ap(t.remoteStore,new Kr(Mn(ju(n.path)),r,"TargetPurposeLimboResolution",gn.ce))}}async function Ci(t,e,n){const r=re(t),s=[],i=[],o=[];r.Tu.isEmpty()||(r.Tu.forEach((a,c)=>{o.push(r.pu(c,e,n).then(d=>{var h;if((d||n)&&r.isPrimaryClient){const f=d?!d.fromCache:(h=n==null?void 0:n.targetChanges.get(c.targetId))==null?void 0:h.current;r.sharedClientState.updateQueryState(c.targetId,f?"current":"not-current")}if(d){s.push(d);const f=Vv.As(c.targetId,d);i.push(f)}}))}),await Promise.all(o),r.Pu.H_(s),await async function(c,d){const h=re(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",f=>O.forEach(d,m=>O.forEach(m.Es,w=>h.persistence.referenceDelegate.addReference(f,m.targetId,w)).next(()=>O.forEach(m.ds,w=>h.persistence.referenceDelegate.removeReference(f,m.targetId,w)))))}catch(f){if(!bi(f))throw f;H(Ov,"Failed to update sequence numbers: "+f)}for(const f of d){const m=f.targetId;if(!f.fromCache){const w=h.Ms.get(m),y=w.snapshotVersion,A=w.withLastLimboFreeSnapshotVersion(y);h.Ms=h.Ms.insert(m,A)}}}(r.localStore,i))}async function jO(t,e){const n=re(t);if(!n.currentUser.isEqual(e)){H(wl,"User change. New user:",e.toKey());const r=await eC(n.localStore,e);n.currentUser=e,function(i,o){i.mu.forEach(a=>{a.forEach(c=>{c.reject(new Y(B.CANCELLED,o))})}),i.mu.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Ci(n,r.Ls)}}function DO(t,e){const n=re(t),r=n.Au.get(e);if(r&&r.hu)return Ee().add(r.key);{let s=Ee();const i=n.Iu.get(e);if(!i)return s;for(const o of i){const a=n.Tu.get(o);s=s.unionWith(a.view.nu)}return s}}async function NO(t,e){const n=re(t),r=await Uy(n.localStore,e.query,!0),s=e.view.cu(r);return n.isPrimaryClient&&qy(n,e.targetId,s.au),s}async function $O(t,e){const n=re(t);return rC(n.localStore,e).then(r=>Ci(n,r))}async function MO(t,e,n,r){const s=re(t),i=await function(a,c){const d=re(a),h=re(d.mutationQueue);return d.persistence.runTransaction("Lookup mutation documents","readonly",f=>h.er(f,c).next(m=>m?d.localDocuments.getDocuments(f,m):O.resolve(null)))}(s.localStore,e);i!==null?(n==="pending"?await vl(s.remoteStore):n==="acknowledged"||n==="rejected"?(Jv(s,e,r||null),Yv(s,e),function(a,c){re(re(a).mutationQueue).ir(c)}(s.localStore,e)):te(6720,"Unknown batchState",{Su:n}),await Ci(s,i)):H(wl,"Cannot apply mutation batch with id: "+e)}async function VO(t,e){const n=re(t);if(Pp(n),Zv(n),e===!0&&n.gu!==!0){const r=n.sharedClientState.getAllActiveQueryTargets(),s=await PI(n,r.toArray());n.gu=!0,await Wy(n.remoteStore,!0);for(const i of s)Ap(n.remoteStore,i)}else if(e===!1&&n.gu!==!1){const r=[];let s=Promise.resolve();n.Iu.forEach((i,o)=>{n.sharedClientState.isLocalQueryTarget(o)?r.push(o):s=s.then(()=>(il(n,o),nl(n.localStore,o,!0))),rl(n.remoteStore,o)}),await s,await PI(n,r),function(o){const a=re(o);a.Au.forEach((c,d)=>{rl(a.remoteStore,d)}),a.Ru.Jr(),a.Au=new Map,a.du=new Ke(Z.comparator)}(n),n.gu=!1,await Wy(n.remoteStore,!1)}}async function PI(t,e,n){const r=re(t),s=[],i=[];for(const o of e){let a;const c=r.Iu.get(o);if(c&&c.length!==0){a=await wf(r.localStore,Mn(c[0]));for(const d of c){const h=r.Tu.get(d),f=await NO(r,h);f.snapshot&&i.push(f.snapshot)}}else{const d=await nC(r.localStore,o);a=await wf(r.localStore,d),await Qv(r,wC(d),o,!1,a.resumeToken)}s.push(a)}return r.Pu.H_(i),s}function wC(t){return oP(t.path,t.collectionGroup,t.orderBy,t.filters,t.limit,"F",t.startAt,t.endAt)}function OO(t){return function(n){return re(re(n).persistence).Ts()}(re(t).localStore)}async function LO(t,e,n,r){const s=re(t);if(s.gu)return void H(wl,"Ignoring unexpected query state notification.");const i=s.Iu.get(e);if(i&&i.length>0)switch(n){case"current":case"not-current":{const o=await rC(s.localStore,lP(i[0])),a=$u.createSynthesizedRemoteEventForCurrentChange(e,n==="current",yt.EMPTY_BYTE_STRING);await Ci(s,o,a);break}case"rejected":await nl(s.localStore,e,!0),il(s,e,r);break;default:te(64155,n)}}async function FO(t,e,n){const r=Pp(t);if(r.gu){for(const s of e){if(r.Iu.has(s)&&r.sharedClientState.isActiveQueryTarget(s)){H(wl,"Adding an already active target "+s);continue}const i=await nC(r.localStore,s),o=await wf(r.localStore,i);await Qv(r,wC(i),o.targetId,!1,o.resumeToken),Ap(r.remoteStore,o)}for(const s of n)r.Iu.has(s)&&await nl(r.localStore,s,!1).then(()=>{rl(r.remoteStore,s),il(r,s)}).catch(Ai)}}function Pp(t){const e=re(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=vC.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=DO.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=PO.bind(null,e),e.Pu.H_=yO.bind(null,e.eventManager),e.Pu.yu=xO.bind(null,e.eventManager),e}function Zv(t){const e=re(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=CO.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=RO.bind(null,e),e}class gu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Tp(e.databaseInfo.databaseId),this.sharedClientState=this.Du(e),this.persistence=this.Cu(e),await this.persistence.start(),this.localStore=this.vu(e),this.gcScheduler=this.Fu(e,this.localStore),this.indexBackfillerScheduler=this.Mu(e,this.localStore)}Fu(e,n){return null}Mu(e,n){return null}vu(e){return ZP(this.persistence,new XP,e.initialUser,this.serializer)}Cu(e){return new $v(Ep.mi,this.serializer)}Du(e){return new lC}async terminate(){var e,n;(e=this.gcScheduler)==null||e.stop(),(n=this.indexBackfillerScheduler)==null||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}gu.provider={build:()=>new gu};class zO extends gu{constructor(e){super(),this.cacheSizeBytes=e}Fu(e,n){ie(this.persistence.referenceDelegate instanceof _f,46915);const r=this.persistence.referenceDelegate.garbageCollector;return new HP(r,e.asyncQueue,n)}Cu(e){const n=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new $v(r=>_f.mi(r,n),this.serializer)}}class IC extends gu{constructor(e,n,r){super(),this.xu=e,this.cacheSizeBytes=n,this.forceOwnership=r,this.kind="persistent",this.synchronizeTabs=!1}async initialize(e){await super.initialize(e),await this.xu.initialize(this,e),await Zv(this.xu.syncEngine),await vl(this.xu.remoteStore),await this.persistence.Ji(()=>(this.gcScheduler&&!this.gcScheduler.started&&this.gcScheduler.start(),this.indexBackfillerScheduler&&!this.indexBackfillerScheduler.started&&this.indexBackfillerScheduler.start(),Promise.resolve()))}vu(e){return ZP(this.persistence,new XP,e.initialUser,this.serializer)}Fu(e,n){const r=this.persistence.referenceDelegate.garbageCollector;return new HP(r,e.asyncQueue,n)}Mu(e,n){const r=new XM(n,this.persistence);return new JM(e.asyncQueue,r)}Cu(e){const n=JP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey),r=this.cacheSizeBytes!==void 0?Xt.withCacheSize(this.cacheSizeBytes):Xt.DEFAULT;return new Mv(this.synchronizeTabs,n,e.clientId,r,e.asyncQueue,cC(),Th(),this.serializer,this.sharedClientState,!!this.forceOwnership)}Du(e){return new lC}}class UO extends IC{constructor(e,n){super(e,n,!1),this.xu=e,this.cacheSizeBytes=n,this.synchronizeTabs=!0}async initialize(e){await super.initialize(e);const n=this.xu.syncEngine;this.sharedClientState instanceof Gm&&(this.sharedClientState.syncEngine={Co:MO.bind(null,n),vo:LO.bind(null,n),Fo:FO.bind(null,n),Ts:OO.bind(null,n),Do:$O.bind(null,n)},await this.sharedClientState.start()),await this.persistence.Ji(async r=>{await VO(this.xu.syncEngine,r),this.gcScheduler&&(r&&!this.gcScheduler.started?this.gcScheduler.start():r||this.gcScheduler.stop()),this.indexBackfillerScheduler&&(r&&!this.indexBackfillerScheduler.started?this.indexBackfillerScheduler.start():r||this.indexBackfillerScheduler.stop())})}Du(e){const n=cC();if(!Gm.v(n))throw new Y(B.UNIMPLEMENTED,"IndexedDB persistence is only available on platforms that support LocalStorage.");const r=JP(e.databaseInfo.databaseId,e.databaseInfo.persistenceKey);return new Gm(n,e.asyncQueue,r,e.clientId,e.initialUser)}}class yu{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>bI(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=jO.bind(null,this.syncEngine),await Wy(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new gO}()}createDatastore(e){const n=Tp(e.databaseInfo.databaseId),r=function(i){return new X4(i)}(e.databaseInfo);return function(i,o,a,c){return new nO(i,o,a,c)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,s,i,o,a){return new sO(r,s,i,o,a)}(this.localStore,this.datastore,e.asyncQueue,n=>bI(this.syncEngine,n,0),function(){return wI.v()?new wI:new K4}())}createSyncEngine(e,n){return function(s,i,o,a,c,d,h){const f=new IO(s,i,o,a,c,d);return h&&(f.gu=!0),f}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(s){const i=re(s);H(bo,"RemoteStore shutting down."),i.Ea.add(5),await Vu(i),i.Aa.shutdown(),i.Ra.set("Unknown")}(this.remoteStore),(e=this.datastore)==null||e.terminate(),(n=this.eventManager)==null||n.terminate()}}yu.provider={build:()=>new yu};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class e0{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ou(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ou(this.observer.error,e):mt("Uncaught Error in snapshot listener:",e.toString()))}Nu(){this.muted=!0}Ou(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BO{constructor(e){this.datastore=e,this.readVersions=new Map,this.mutations=[],this.committed=!1,this.lastTransactionError=null,this.writtenDocs=new Set}async lookup(e){if(this.ensureCommitNotCalled(),this.mutations.length>0)throw this.lastTransactionError=new Y(B.INVALID_ARGUMENT,"Firestore transactions require all reads to be executed before all writes."),this.lastTransactionError;const n=await async function(s,i){const o=re(s),a={documents:i.map(f=>pu(o.serializer,f))},c=await o.Ho("BatchGetDocuments",o.serializer.databaseId,De.emptyPath(),a,i.length),d=new Map;c.forEach(f=>{const m=o4(o.serializer,f);d.set(m.key.toString(),m)});const h=[];return i.forEach(f=>{const m=d.get(f.toString());ie(!!m,55234,{key:f}),h.push(m)}),h}(this.datastore,e);return n.forEach(r=>this.recordVersion(r)),n}set(e,n){this.write(n.toMutation(e,this.precondition(e))),this.writtenDocs.add(e.toString())}update(e,n){try{this.write(n.toMutation(e,this.preconditionForUpdate(e)))}catch(r){this.lastTransactionError=r}this.writtenDocs.add(e.toString())}delete(e){this.write(new xl(e,this.precondition(e))),this.writtenDocs.add(e.toString())}async commit(){if(this.ensureCommitNotCalled(),this.lastTransactionError)throw this.lastTransactionError;const e=this.readVersions;this.mutations.forEach(n=>{e.delete(n.key.toString())}),e.forEach((n,r)=>{const s=Z.fromPath(r);this.mutations.push(new Av(s,this.precondition(s)))}),await async function(r,s){const i=re(r),o={writes:s.map(a=>mu(i.serializer,a))};await i.Go("Commit",i.serializer.databaseId,De.emptyPath(),o)}(this.datastore,this.mutations),this.committed=!0}recordVersion(e){let n;if(e.isFoundDocument())n=e.version;else{if(!e.isNoDocument())throw te(50498,{Gu:e.constructor.name});n=ce.min()}const r=this.readVersions.get(e.key.toString());if(r){if(!n.isEqual(r))throw new Y(B.ABORTED,"Document version changed between two reads.")}else this.readVersions.set(e.key.toString(),n)}precondition(e){const n=this.readVersions.get(e.toString());return!this.writtenDocs.has(e.toString())&&n?n.isEqual(ce.min())?ot.exists(!1):ot.updateTime(n):ot.none()}preconditionForUpdate(e){const n=this.readVersions.get(e.toString());if(!this.writtenDocs.has(e.toString())&&n){if(n.isEqual(ce.min()))throw new Y(B.INVALID_ARGUMENT,"Can't update a document that doesn't exist.");return ot.updateTime(n)}return ot.exists(!0)}write(e){this.ensureCommitNotCalled(),this.mutations.push(e)}ensureCommitNotCalled(){}}/**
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
 */class GO{constructor(e,n,r,s,i){this.asyncQueue=e,this.datastore=n,this.options=r,this.updateFunction=s,this.deferred=i,this.zu=r.maxAttempts,this.M_=new Fv(this.asyncQueue,"transaction_retry")}ju(){this.zu-=1,this.Ju()}Ju(){this.M_.p_(async()=>{const e=new BO(this.datastore),n=this.Hu(e);n&&n.then(r=>{this.asyncQueue.enqueueAndForget(()=>e.commit().then(()=>{this.deferred.resolve(r)}).catch(s=>{this.Yu(s)}))}).catch(r=>{this.Yu(r)})})}Hu(e){try{const n=this.updateFunction(e);return!Cu(n)&&n.catch&&n.then?n:(this.deferred.reject(Error("Transaction callback must return a Promise")),null)}catch(n){return this.deferred.reject(n),null}}Yu(e){this.zu>0&&this.Zu(e)?(this.zu-=1,this.asyncQueue.enqueueAndForget(()=>(this.Ju(),Promise.resolve()))):this.deferred.reject(e)}Zu(e){if((e==null?void 0:e.name)==="FirebaseError"){const n=e.code;return n==="aborted"||n==="failed-precondition"||n==="already-exists"||!wP(n)}return!1}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _i="FirestoreClient";class WO{constructor(e,n,r,s,i){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=s,this.user=Jt.UNAUTHENTICATED,this.clientId=dv.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(r,async o=>{H(_i,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(H(_i,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Kn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=bp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function Hm(t,e){t.asyncQueue.verifyOperationInProgress(),H(_i,"Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async s=>{r.isEqual(s)||(await eC(e.localStore,s),r=s)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function CI(t,e){t.asyncQueue.verifyOperationInProgress();const n=await EC(t);H(_i,"Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>EI(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,s)=>EI(e.remoteStore,s)),t._onlineComponents=e}async function EC(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){H(_i,"Using user provided OfflineComponentProvider");try{await Hm(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(s){return s.name==="FirebaseError"?s.code===B.FAILED_PRECONDITION||s.code===B.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11}(n))throw n;iu("Error using user provided cache. Falling back to memory cache: "+n),await Hm(t,new gu)}}else H(_i,"Using default OfflineComponentProvider"),await Hm(t,new zO(void 0));return t._offlineComponents}async function t0(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(H(_i,"Using user provided OnlineComponentProvider"),await CI(t,t._uninitializedComponentsProvider._online)):(H(_i,"Using default OnlineComponentProvider"),await CI(t,new yu))),t._onlineComponents}function HO(t){return EC(t).then(e=>e.localStore)}function qO(t){return t0(t).then(e=>e.syncEngine)}function KO(t){return t0(t).then(e=>e.datastore)}async function Sf(t){const e=await t0(t),n=e.eventManager;return n.onListen=EO.bind(null,e.syncEngine),n.onUnlisten=SO.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=TO.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=AO.bind(null,e.syncEngine),n}function QO(t,e){const n=new Kn;return t.asyncQueue.enqueueAndForget(async()=>async function(s,i,o){try{const a=await function(d,h){const f=re(d);return f.persistence.runTransaction("read document","readonly",m=>f.localDocuments.getDocument(m,h))}(s,i);a.isFoundDocument()?o.resolve(a):a.isNoDocument()?o.resolve(null):o.reject(new Y(B.UNAVAILABLE,"Failed to get document from cache. (However, this document may exist on the server. Run again without setting 'source' in the GetOptions to attempt to retrieve the document from the server.)"))}catch(a){const c=bp(a,`Failed to get document '${i} from cache`);o.reject(c)}}(await HO(t),e,n)),n.promise}function YO(t,e,n={}){const r=new Kn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new e0({next:m=>{h.Nu(),o.enqueueAndForget(()=>Hv(i,f));const w=m.docs.has(a);!w&&m.fromCache?d.reject(new Y(B.UNAVAILABLE,"Failed to get document because the client is offline.")):w&&m.fromCache&&c&&c.source==="server"?d.reject(new Y(B.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Kv(ju(a.path),h,{includeMetadataChanges:!0,qa:!0});return Wv(i,f)}(await Sf(t),t.asyncQueue,e,n,r)),r.promise}function JO(t,e,n={}){const r=new Kn;return t.asyncQueue.enqueueAndForget(async()=>function(i,o,a,c,d){const h=new e0({next:m=>{h.Nu(),o.enqueueAndForget(()=>Hv(i,f)),m.fromCache&&c.source==="server"?d.reject(new Y(B.UNAVAILABLE,'Failed to get documents from server. (However, these documents may exist in the local cache. Run again without setting source to "server" to retrieve the cached documents.)')):d.resolve(m)},error:m=>d.reject(m)}),f=new Kv(a,h,{includeMetadataChanges:!0,qa:!0});return Wv(i,f)}(await Sf(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function TC(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */const XO="firestore.googleapis.com",kI=!0;class jI{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new Y(B.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=XO,this.ssl=kI}else this.host=e.host,this.ssl=e.ssl??kI;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=zP;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<WP)throw new Y(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}KM("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=TC(e.experimentalLongPollingOptions??{}),function(r){if(r.timeoutSeconds!==void 0){if(isNaN(r.timeoutSeconds))throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (must not be NaN)`);if(r.timeoutSeconds<5)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (minimum allowed value is 5)`);if(r.timeoutSeconds>30)throw new Y(B.INVALID_ARGUMENT,`invalid long polling timeout: ${r.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,s){return r.timeoutSeconds===s.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class n0{constructor(e,n,r,s){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new jI({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new Y(B.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new Y(B.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new jI(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new LM;switch(r.type){case"firstParty":return new UM(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new Y(B.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=RI.get(n);r&&(H("ComponentProvider","Removing Datastore"),RI.delete(n),r.terminate())}(this),Promise.resolve()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ou{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Ou(this.firestore,e,this._query)}}class at{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new pi(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new at(this.firestore,e,this._key)}toJSON(){return{type:at._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,n,r){if(Pu(n,at._jsonSchema))return new at(e,r||null,new Z(De.fromString(n.referencePath)))}}at._jsonSchemaVersion="firestore/documentReference/1.0",at._jsonSchema={type:St("string",at._jsonSchemaVersion),referencePath:St("string")};class pi extends Ou{constructor(e,n,r){super(e,n,ju(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new at(this.firestore,null,new Z(e))}withConverter(e){return new pi(this.firestore,e,this._path)}}function Ys(t,e,...n){if(t=ht(t),Sb("collection","path",e),t instanceof n0){const r=De.fromString(e,...n);return I1(r),new pi(t,null,r)}{if(!(t instanceof at||t instanceof pi))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(De.fromString(e,...n));return I1(r),new pi(t.firestore,null,r)}}function et(t,e,...n){if(t=ht(t),arguments.length===1&&(e=dv.newId()),Sb("doc","path",e),t instanceof n0){const r=De.fromString(e,...n);return w1(r),new at(t,null,new Z(r))}{if(!(t instanceof at||t instanceof pi))throw new Y(B.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(De.fromString(e,...n));return w1(r),new at(t.firestore,t instanceof pi?t.converter:null,new Z(r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const DI="AsyncQueue";class NI{constructor(e=Promise.resolve()){this.Xu=[],this.ec=!1,this.tc=[],this.nc=null,this.rc=!1,this.sc=!1,this.oc=[],this.M_=new Fv(this,"async_queue_retry"),this._c=()=>{const r=Th();r&&H(DI,"Visibility state changed to "+r.visibilityState),this.M_.w_()},this.ac=e;const n=Th();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this._c)}get isShuttingDown(){return this.ec}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.uc(),this.cc(e)}enterRestrictedMode(e){if(!this.ec){this.ec=!0,this.sc=e||!1;const n=Th();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this._c)}}enqueue(e){if(this.uc(),this.ec)return new Promise(()=>{});const n=new Kn;return this.cc(()=>this.ec&&this.sc?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Xu.push(e),this.lc()))}async lc(){if(this.Xu.length!==0){try{await this.Xu[0](),this.Xu.shift(),this.M_.reset()}catch(e){if(!bi(e))throw e;H(DI,"Operation failed with retryable error: "+e)}this.Xu.length>0&&this.M_.p_(()=>this.lc())}}cc(e){const n=this.ac.then(()=>(this.rc=!0,e().catch(r=>{throw this.nc=r,this.rc=!1,mt("INTERNAL UNHANDLED ERROR: ",$I(r)),r}).then(r=>(this.rc=!1,r))));return this.ac=n,n}enqueueAfterDelay(e,n,r){this.uc(),this.oc.indexOf(e)>-1&&(n=0);const s=Gv.createAndSchedule(this,e,n,r,i=>this.hc(i));return this.tc.push(s),s}uc(){this.nc&&te(47125,{Pc:$I(this.nc)})}verifyOperationInProgress(){}async Tc(){let e;do e=this.ac,await e;while(e!==this.ac)}Ic(e){for(const n of this.tc)if(n.timerId===e)return!0;return!1}Ec(e){return this.Tc().then(()=>{this.tc.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.tc)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.Tc()})}dc(e){this.oc.push(e)}hc(e){const n=this.tc.indexOf(e);this.tc.splice(n,1)}}function $I(t){let e=t.message||"";return t.stack&&(e=t.stack.includes(t.message)?t.stack:t.message+`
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
 */function MI(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const s=n;for(const i of r)if(i in s&&typeof s[i]=="function")return!0;return!1}(t,["next","error","complete"])}class gr extends n0{constructor(e,n,r,s){super(e,n,r,s),this.type="firestore",this._queue=new NI,this._persistenceKey=(s==null?void 0:s.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new NI(e),this._firestoreClient=void 0,await e}}}function ZO(t,e,n){n||(n=ff);const r=cv(t,"firestore");if(r.isInitialized(n)){const s=r.getImmediate({identifier:n}),i=r.getOptions(n);if(as(i,e))return s;throw new Y(B.FAILED_PRECONDITION,"initializeFirestore() has already been called with different options. To avoid this error, call initializeFirestore() with the same options as when it was originally called, or call getFirestore() to return the already initialized instance.")}if(e.cacheSizeBytes!==void 0&&e.localCache!==void 0)throw new Y(B.INVALID_ARGUMENT,"cache and cacheSizeBytes cannot be specified at the same time as cacheSizeBytes willbe deprecated. Instead, specify the cache size in the cache object");if(e.cacheSizeBytes!==void 0&&e.cacheSizeBytes!==-1&&e.cacheSizeBytes<WP)throw new Y(B.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");return e.host&&pl(e.host)&&ab(e.host),r.initialize({options:e,instanceIdentifier:n})}function $o(t){if(t._terminated)throw new Y(B.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||eL(t),t._firestoreClient}function eL(t){var r,s,i;const e=t._freezeSettings(),n=function(a,c,d,h){return new AV(a,c,d,h.host,h.ssl,h.experimentalForceLongPolling,h.experimentalAutoDetectLongPolling,TC(h.experimentalLongPollingOptions),h.useFetchStreams,h.isUsingEmulator)}(t._databaseId,((r=t._app)==null?void 0:r.options.appId)||"",t._persistenceKey,e);t._componentsProvider||(s=e.localCache)!=null&&s._offlineComponentProvider&&((i=e.localCache)!=null&&i._onlineComponentProvider)&&(t._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),t._firestoreClient=new WO(t._authCredentials,t._appCheckCredentials,t._queue,n,t._componentsProvider&&function(a){const c=a==null?void 0:a._online.build();return{_offline:a==null?void 0:a._offline.build(c),_online:c}}(t._componentsProvider))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jn{constructor(e){this._byteString=e}static fromBase64String(e){try{return new jn(yt.fromBase64String(e))}catch(n){throw new Y(B.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new jn(yt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}toJSON(){return{type:jn._jsonSchemaVersion,bytes:this.toBase64()}}static fromJSON(e){if(Pu(e,jn._jsonSchema))return jn.fromBase64String(e.bytes)}}jn._jsonSchemaVersion="firestore/bytes/1.0",jn._jsonSchema={type:St("string",jn._jsonSchemaVersion),bytes:St("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Il{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new Y(B.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new it(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class $r{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new Y(B.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new Y(B.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return xe(this._lat,e._lat)||xe(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:$r._jsonSchemaVersion}}static fromJSON(e){if(Pu(e,$r._jsonSchema))return new $r(e.latitude,e.longitude)}}$r._jsonSchemaVersion="firestore/geoPoint/1.0",$r._jsonSchema={type:St("string",$r._jsonSchemaVersion),latitude:St("number"),longitude:St("number")};/**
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
 */class Mr{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,s){if(r.length!==s.length)return!1;for(let i=0;i<r.length;++i)if(r[i]!==s[i])return!1;return!0}(this._values,e._values)}toJSON(){return{type:Mr._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Pu(e,Mr._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(n=>typeof n=="number"))return new Mr(e.vectorValues);throw new Y(B.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}Mr._jsonSchemaVersion="firestore/vectorValue/1.0",Mr._jsonSchema={type:St("string",Mr._jsonSchemaVersion),vectorValues:St("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tL=/^__.*__$/;class nL{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new gs(e,this.data,this.fieldMask,n,this.fieldTransforms):new yl(e,this.data,n,this.fieldTransforms)}}class SC{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new gs(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function AC(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw te(40011,{Ac:t})}}class Cp{constructor(e,n,r,s,i,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=s,i===void 0&&this.Rc(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Ac(){return this.settings.Ac}Vc(e){return new Cp({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}mc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.gc(e),r}yc(e){var s;const n=(s=this.path)==null?void 0:s.child(e),r=this.Vc({path:n,fc:!1});return r.Rc(),r}wc(e){return this.Vc({path:void 0,fc:!0})}Sc(e){return Af(e,this.settings.methodName,this.settings.bc||!1,this.path,this.settings.Dc)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}Rc(){if(this.path)for(let e=0;e<this.path.length;e++)this.gc(this.path.get(e))}gc(e){if(e.length===0)throw this.Sc("Document fields must not be empty");if(AC(this.Ac)&&tL.test(e))throw this.Sc('Document fields cannot begin and end with "__"')}}class rL{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||Tp(e)}Cc(e,n,r,s=!1){return new Cp({Ac:e,methodName:n,Dc:r,path:it.emptyPath(),fc:!1,bc:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function Rp(t){const e=t._freezeSettings(),n=Tp(t._databaseId);return new rL(t._databaseId,!!e.ignoreUndefinedProperties,n)}function r0(t,e,n,r,s,i={}){const o=t.Cc(i.merge||i.mergeFields?2:0,e,n,s);u0("Data must be an object, but it was:",o,r);const a=PC(r,o);let c,d;if(i.merge)c=new yn(o.fieldMask),d=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const f of i.mergeFields){const m=Ky(e,f,n);if(!o.contains(m))throw new Y(B.INVALID_ARGUMENT,`Field '${m}' is specified in your field mask but missing from your input data.`);RC(h,m)||h.push(m)}c=new yn(h),d=o.fieldTransforms.filter(f=>c.covers(f.field))}else c=null,d=o.fieldTransforms;return new nL(new Ut(a),c,d)}class Lu extends Mo{_toFieldTransform(e){if(e.Ac!==2)throw e.Ac===1?e.Sc(`${this._methodName}() can only appear at the top level of your update data`):e.Sc(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof Lu}}function bC(t,e,n){return new Cp({Ac:3,Dc:e.settings.Dc,methodName:t._methodName,fc:n},e.databaseId,e.serializer,e.ignoreUndefinedProperties)}class s0 extends Mo{_toFieldTransform(e){return new Nu(e.path,new Za)}isEqual(e){return e instanceof s0}}class i0 extends Mo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=bC(this,e,!0),r=this.vc.map(i=>El(i,n)),s=new Io(r);return new Nu(e.path,s)}isEqual(e){return e instanceof i0&&as(this.vc,e.vc)}}class o0 extends Mo{constructor(e,n){super(e),this.vc=n}_toFieldTransform(e){const n=bC(this,e,!0),r=this.vc.map(i=>El(i,n)),s=new Eo(r);return new Nu(e.path,s)}isEqual(e){return e instanceof o0&&as(this.vc,e.vc)}}class a0 extends Mo{constructor(e,n){super(e),this.Fc=n}_toFieldTransform(e){const n=new el(e.serializer,pP(e.serializer,this.Fc));return new Nu(e.path,n)}isEqual(e){return e instanceof a0&&this.Fc===e.Fc}}function l0(t,e,n,r){const s=t.Cc(1,e,n);u0("Data must be an object, but it was:",s,r);const i=[],o=Ut.empty();Pi(r,(c,d)=>{const h=d0(e,c,n);d=ht(d);const f=s.yc(h);if(d instanceof Lu)i.push(h);else{const m=El(d,f);m!=null&&(i.push(h),o.set(h,m))}});const a=new yn(i);return new SC(o,a,s.fieldTransforms)}function c0(t,e,n,r,s,i){const o=t.Cc(1,e,n),a=[Ky(e,r,n)],c=[s];if(i.length%2!=0)throw new Y(B.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let m=0;m<i.length;m+=2)a.push(Ky(e,i[m])),c.push(i[m+1]);const d=[],h=Ut.empty();for(let m=a.length-1;m>=0;--m)if(!RC(d,a[m])){const w=a[m];let y=c[m];y=ht(y);const A=o.yc(w);if(y instanceof Lu)d.push(w);else{const E=El(y,A);E!=null&&(d.push(w),h.set(w,E))}}const f=new yn(d);return new SC(h,f,o.fieldTransforms)}function El(t,e){if(CC(t=ht(t)))return u0("Unsupported field value:",e,t),PC(t,e);if(t instanceof Mo)return function(r,s){if(!AC(s.Ac))throw s.Sc(`${r._methodName}() can only be used with update() and set()`);if(!s.path)throw s.Sc(`${r._methodName}() is not currently supported inside arrays`);const i=r._toFieldTransform(s);i&&s.fieldTransforms.push(i)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.fc&&e.Ac!==4)throw e.Sc("Nested arrays are not supported");return function(r,s){const i=[];let o=0;for(const a of r){let c=El(a,s.wc(o));c==null&&(c={nullValue:"NULL_VALUE"}),i.push(c),o++}return{arrayValue:{values:i}}}(t,e)}return function(r,s){if((r=ht(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return pP(s.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const i=Oe.fromDate(r);return{timestampValue:tl(s.serializer,i)}}if(r instanceof Oe){const i=new Oe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:tl(s.serializer,i)}}if(r instanceof $r)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof jn)return{bytesValue:SP(s.serializer,r._byteString)};if(r instanceof at){const i=s.databaseId,o=r.firestore._databaseId;if(!o.isEqual(i))throw s.Sc(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${i.projectId}/${i.database}`);return{referenceValue:kv(r.firestore._databaseId||s.databaseId,r._key.path)}}if(r instanceof Mr)return function(o,a){return{mapValue:{fields:{[_v]:{stringValue:wv},[Qa]:{arrayValue:{values:o.toArray().map(d=>{if(typeof d!="number")throw a.Sc("VectorValues must only contain numeric values.");return Sv(a.serializer,d)})}}}}}}(r,s);throw s.Sc(`Unsupported field value: ${hv(r)}`)}(t,e)}function PC(t,e){const n={};return Bb(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Pi(t,(r,s)=>{const i=El(s,e.mc(r));i!=null&&(n[r]=i)}),{mapValue:{fields:n}}}function CC(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof Oe||t instanceof $r||t instanceof jn||t instanceof at||t instanceof Mo||t instanceof Mr)}function u0(t,e,n){if(!CC(n)||!Ab(n)){const r=hv(n);throw r==="an object"?e.Sc(t+" a custom object"):e.Sc(t+" "+r)}}function Ky(t,e,n){if((e=ht(e))instanceof Il)return e._internalPath;if(typeof e=="string")return d0(t,e);throw Af("Field path arguments must be of type string or ",t,!1,void 0,n)}const sL=new RegExp("[~\\*/\\[\\]]");function d0(t,e,n){if(e.search(sL)>=0)throw Af(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new Il(...e.split("."))._internalPath}catch{throw Af(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Af(t,e,n,r,s){const i=r&&!r.isEmpty(),o=s!==void 0;let a=`Function ${e}() called with invalid data`;n&&(a+=" (via `toFirestore()`)"),a+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${r}`),o&&(c+=` in document ${s}`),c+=")"),new Y(B.INVALID_ARGUMENT,a+t+c)}function RC(t,e){return t.some(n=>n.isEqual(e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bf{constructor(e,n,r,s,i){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new at(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new iL(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(kC("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class iL extends bf{data(){return super.data()}}function kC(t,e){return typeof e=="string"?d0(t,e):e instanceof Il?e._internalPath:e._delegate._internalPath}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jC(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new Y(B.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class DC{convertValue(e,n="none"){switch(yi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return tt(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(us(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw te(62114,{value:e})}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Pi(e,(s,i)=>{r[s]=this.convertValue(i,n)}),r}convertVectorValue(e){var r,s,i;const n=(i=(s=(r=e.fields)==null?void 0:r[Qa].arrayValue)==null?void 0:s.values)==null?void 0:i.map(o=>tt(o.doubleValue));return new Mr(n)}convertGeoPoint(e){return new $r(tt(e.latitude),tt(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=mp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(du(e));default:return null}}convertTimestamp(e){const n=cs(e);return new Oe(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=De.fromString(e);ie($P(r),9688,{name:e});const s=new _o(r.get(1),r.get(3)),i=new Z(r.popFirst(5));return s.isEqual(n)||mt(`Document ${i} contains a document reference within a different database (${s.projectId}/${s.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function h0(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}class oL extends DC{constructor(e){super(),this.firestore=e}convertBytes(e){return new jn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}class no{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class Zr extends bf{constructor(e,n,r,s,i,o){super(e,n,r,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new Sh(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(kC("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,n={};return n.type=Zr._jsonSchemaVersion,n.bundle="",n.bundleSource="DocumentSnapshot",n.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?n:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),n.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),n)}}Zr._jsonSchemaVersion="firestore/documentSnapshot/1.0",Zr._jsonSchema={type:St("string",Zr._jsonSchemaVersion),bundleSource:St("string","DocumentSnapshot"),bundleName:St("string"),bundle:St("string")};class Sh extends Zr{data(e={}){return super.data(e)}}class co{constructor(e,n,r,s){this._firestore=e,this._userDataWriter=n,this._snapshot=s,this.metadata=new no(s.hasPendingWrites,s.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new Sh(this._firestore,this._userDataWriter,r.key,r,new no(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new Y(B.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(a=>{const c=new Sh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new no(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);return a.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(a=>i||a.type!==3).map(a=>{const c=new Sh(s._firestore,s._userDataWriter,a.doc.key,a.doc,new no(s._snapshot.mutatedKeys.has(a.doc.key),s._snapshot.fromCache),s.query.converter);let d=-1,h=-1;return a.type!==0&&(d=o.indexOf(a.doc.key),o=o.delete(a.doc.key)),a.type!==1&&(o=o.add(a.doc),h=o.indexOf(a.doc.key)),{type:aL(a.type),doc:c,oldIndex:d,newIndex:h}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new Y(B.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=co._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=dv.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const n=[],r=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(n.push(i._document),r.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function aL(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return te(61501,{type:t})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lL(t){t=en(t,at);const e=en(t.firestore,gr);return YO($o(e),t._key).then(n=>NC(e,t,n))}co._jsonSchemaVersion="firestore/querySnapshot/1.0",co._jsonSchema={type:St("string",co._jsonSchemaVersion),bundleSource:St("string","QuerySnapshot"),bundleName:St("string"),bundle:St("string")};class Fu extends DC{constructor(e){super(),this.firestore=e}convertBytes(e){return new jn(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new at(this.firestore,null,n)}}function cL(t){t=en(t,at);const e=en(t.firestore,gr),n=$o(e),r=new Fu(e);return QO(n,t._key).then(s=>new Zr(e,r,t._key,s,new no(s!==null&&s.hasLocalMutations,!0),t.converter))}function uL(t){t=en(t,Ou);const e=en(t.firestore,gr),n=$o(e),r=new Fu(e);return jC(t._query),JO(n,t._query).then(s=>new co(e,r,t,s))}function ar(t,e,n){t=en(t,at);const r=en(t.firestore,gr),s=h0(t.converter,e,n);return kp(r,[r0(Rp(r),"setDoc",t._key,s,t.converter!==null,n).toMutation(t._key,ot.none())])}function rr(t,e,n,...r){t=en(t,at);const s=en(t.firestore,gr),i=Rp(s);let o;return o=typeof(e=ht(e))=="string"||e instanceof Il?c0(i,"updateDoc",t._key,e,n,r):l0(i,"updateDoc",t._key,e),kp(s,[o.toMutation(t._key,ot.exists(!0))])}function ya(t){return kp(en(t.firestore,gr),[new xl(t._key,ot.none())])}function kr(t,...e){var c,d,h;t=ht(t);let n={includeMetadataChanges:!1,source:"default"},r=0;typeof e[r]!="object"||MI(e[r])||(n=e[r++]);const s={includeMetadataChanges:n.includeMetadataChanges,source:n.source};if(MI(e[r])){const f=e[r];e[r]=(c=f.next)==null?void 0:c.bind(f),e[r+1]=(d=f.error)==null?void 0:d.bind(f),e[r+2]=(h=f.complete)==null?void 0:h.bind(f)}let i,o,a;if(t instanceof at)o=en(t.firestore,gr),a=ju(t._key.path),i={next:f=>{e[r]&&e[r](NC(o,t,f))},error:e[r+1],complete:e[r+2]};else{const f=en(t,Ou);o=en(f.firestore,gr),a=f._query;const m=new Fu(o);i={next:w=>{e[r]&&e[r](new co(o,m,f,w))},error:e[r+1],complete:e[r+2]},jC(t._query)}return function(m,w,y,A){const E=new e0(A),I=new Kv(w,E,y);return m.asyncQueue.enqueueAndForget(async()=>Wv(await Sf(m),I)),()=>{E.Nu(),m.asyncQueue.enqueueAndForget(async()=>Hv(await Sf(m),I))}}($o(o),a,s,i)}function kp(t,e){return function(r,s){const i=new Kn;return r.asyncQueue.enqueueAndForget(async()=>bO(await qO(r),s,i)),i.promise}($o(t),e)}function NC(t,e,n){const r=n.docs.get(e._key),s=new Fu(t);return new Zr(t,s,e._key,r,new no(n.hasPendingWrites,n.fromCache),e.converter)}class dL{constructor(e){let n;this.kind="persistent",e!=null&&e.tabManager?(e.tabManager._initialize(e),n=e.tabManager):(n=mL(void 0),n._initialize(e)),this._onlineComponentProvider=n._onlineComponentProvider,this._offlineComponentProvider=n._offlineComponentProvider}toJSON(){return{kind:this.kind}}}function hL(t){return new dL(t)}class fL{constructor(e){this.forceOwnership=e,this.kind="persistentSingleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=yu.provider,this._offlineComponentProvider={build:n=>new IC(n,e==null?void 0:e.cacheSizeBytes,this.forceOwnership)}}}class pL{constructor(){this.kind="PersistentMultipleTab"}toJSON(){return{kind:this.kind}}_initialize(e){this._onlineComponentProvider=yu.provider,this._offlineComponentProvider={build:n=>new UO(n,e==null?void 0:e.cacheSizeBytes)}}}function mL(t){return new fL(t==null?void 0:t.forceOwnership)}function gL(){return new pL}/**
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
 */const yL={maxAttempts:5};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xL{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=Rp(e)}set(e,n,r){this._verifyNotCommitted();const s=Js(e,this._firestore),i=h0(s.converter,n,r),o=r0(this._dataReader,"WriteBatch.set",s._key,i,s.converter!==null,r);return this._mutations.push(o.toMutation(s._key,ot.none())),this}update(e,n,r,...s){this._verifyNotCommitted();const i=Js(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof Il?c0(this._dataReader,"WriteBatch.update",i._key,n,r,s):l0(this._dataReader,"WriteBatch.update",i._key,n),this._mutations.push(o.toMutation(i._key,ot.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=Js(e,this._firestore);return this._mutations=this._mutations.concat(new xl(n._key,ot.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new Y(B.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function Js(t,e){if((t=ht(t)).firestore!==e)throw new Y(B.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vL{constructor(e,n){this._firestore=e,this._transaction=n,this._dataReader=Rp(e)}get(e){const n=Js(e,this._firestore),r=new oL(this._firestore);return this._transaction.lookup([n._key]).then(s=>{if(!s||s.length!==1)return te(24041);const i=s[0];if(i.isFoundDocument())return new bf(this._firestore,r,i.key,i,n.converter);if(i.isNoDocument())return new bf(this._firestore,r,n._key,null,n.converter);throw te(18433,{doc:i})})}set(e,n,r){const s=Js(e,this._firestore),i=h0(s.converter,n,r),o=r0(this._dataReader,"Transaction.set",s._key,i,s.converter!==null,r);return this._transaction.set(s._key,o),this}update(e,n,r,...s){const i=Js(e,this._firestore);let o;return o=typeof(n=ht(n))=="string"||n instanceof Il?c0(this._dataReader,"Transaction.update",i._key,n,r,s):l0(this._dataReader,"Transaction.update",i._key,n),this._transaction.update(i._key,o),this}delete(e){const n=Js(e,this._firestore);return this._transaction.delete(n._key),this}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _L extends vL{constructor(e,n){super(e,n),this._firestore=e}get(e){const n=Js(e,this._firestore),r=new Fu(this._firestore);return super.get(e).then(s=>new Zr(this._firestore,r,n._key,s._document,new no(!1,!1),n.converter))}}function wL(t,e,n){t=en(t,gr);const r={...yL,...n};return function(i){if(i.maxAttempts<1)throw new Y(B.INVALID_ARGUMENT,"Max attempts must be at least 1")}(r),function(i,o,a){const c=new Kn;return i.asyncQueue.enqueueAndForget(async()=>{const d=await KO(i);new GO(i.asyncQueue,d,a,o,c).ju()}),c.promise}($o(t),s=>e(new _L(t,s)),r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function IL(){return new Lu("deleteField")}function EL(){return new s0("serverTimestamp")}function qm(...t){return new i0("arrayUnion",t)}function TL(...t){return new o0("arrayRemove",t)}function VI(t){return new a0("increment",t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SL(t){return $o(t=en(t,gr)),new xL(t,e=>kp(t,e))}(function(e,n=!0){(function(s){gl=s})(ml),Ua(new xo("firestore",(r,{instanceIdentifier:s,options:i})=>{const o=r.getProvider("app").getImmediate(),a=new gr(new FM(r.getProvider("auth-internal")),new BM(o,r.getProvider("app-check-internal")),function(d,h){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new Y(B.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new _o(d.options.projectId,h)}(o,s),o);return i={useFetchStreams:n,...i},a._setSettings(i),a},"PUBLIC").setMultipleInstances(!0)),di(y1,x1,e),di(y1,x1,"esm2020")})();var AL="firebase",bL="12.6.0";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */di(AL,bL,"app");function $C(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const PL=$C,MC=new Au("auth","Firebase",$C());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pf=new av("@firebase/auth");function CL(t,...e){Pf.logLevel<=Se.WARN&&Pf.warn(`Auth (${ml}): ${t}`,...e)}function Ah(t,...e){Pf.logLevel<=Se.ERROR&&Pf.error(`Auth (${ml}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Xn(t,...e){throw p0(t,...e)}function pr(t,...e){return p0(t,...e)}function f0(t,e,n){const r={...PL(),[e]:n};return new Au("auth","Firebase",r).create(e,{appName:t.name})}function es(t){return f0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function RL(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Xn(t,"argument-error"),f0(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function p0(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return MC.create(t,...e)}function pe(t,e,...n){if(!t)throw p0(e,...n)}function Qr(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Ah(e),new Error(e)}function ds(t,e){t||Qr(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Qy(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.href)||""}function kL(){return OI()==="http:"||OI()==="https:"}function OI(){var t;return typeof self<"u"&&((t=self.location)==null?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jL(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(kL()||x$()||"connection"in navigator)?navigator.onLine:!0}function DL(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zu{constructor(e,n){this.shortDelay=e,this.longDelay=n,ds(n>e,"Short delay should be less than long delay!"),this.isMobile=g$()||v$()}get(){return jL()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function m0(t,e){ds(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VC{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Qr("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Qr("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Qr("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */const $L=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],ML=new zu(3e4,6e4);function ys(t,e){return t.tenantId&&!e.tenantId?{...e,tenantId:t.tenantId}:e}async function Lr(t,e,n,r,s={}){return OC(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=bu({key:t.config.apiKey,...o}).slice(1),c=await t._getAdditionalHeaders();c["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode);const d={method:e,headers:c,...i};return y$()||(d.referrerPolicy="no-referrer"),t.emulatorConfig&&pl(t.emulatorConfig.host)&&(d.credentials="include"),VC.fetch()(await LC(t,t.config.apiHost,n,a),d)})}async function OC(t,e,n){t._canInitEmulator=!1;const r={...NL,...e};try{const s=new OL(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw jd(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[c,d]=a.split(" : ");if(c==="FEDERATED_USER_ID_ALREADY_LINKED")throw jd(t,"credential-already-in-use",o);if(c==="EMAIL_EXISTS")throw jd(t,"email-already-in-use",o);if(c==="USER_DISABLED")throw jd(t,"user-disabled",o);const h=r[c]||c.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw f0(t,h,d);Xn(t,h)}}catch(s){if(s instanceof ps)throw s;Xn(t,"network-request-failed",{message:String(s)})}}async function Uu(t,e,n,r,s={}){const i=await Lr(t,e,n,r,s);return"mfaPendingCredential"in i&&Xn(t,"multi-factor-auth-required",{_serverResponse:i}),i}async function LC(t,e,n,r){const s=`${e}${n}?${r}`,i=t,o=i.config.emulator?m0(t.config,s):`${t.config.apiScheme}://${s}`;return $L.includes(n)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}function VL(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class OL{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(pr(this.auth,"network-request-failed")),ML.get())})}}function jd(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=pr(t,e,r);return s.customData._tokenResponse=n,s}function LI(t){return t!==void 0&&t.enterprise!==void 0}class LL{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return VL(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}isAnyProviderEnabled(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}async function FL(t,e){return Lr(t,"GET","/v2/recaptchaConfig",ys(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function $c(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function UL(t,e=!1){const n=ht(t),r=await n.getIdToken(e),s=g0(r);pe(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:$c(Km(s.auth_time)),issuedAtTime:$c(Km(s.iat)),expirationTime:$c(Km(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function Km(t){return Number(t)*1e3}function g0(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Ah("JWT malformed, contained fewer than 3 sections"),null;try{const s=rb(n);return s?JSON.parse(s):(Ah("Failed to decode base64 JWT payload"),null)}catch(s){return Ah("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function FI(t){const e=g0(t);return pe(e,"internal-error"),pe(typeof e.exp<"u","internal-error"),pe(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ol(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ps&&BL(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function BL({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class Yy{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=$c(this.lastLoginAt),this.creationTime=$c(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function Rf(t){var f;const e=t.auth,n=await t.getIdToken(),r=await ol(t,Cf(e,{idToken:n}));pe(r==null?void 0:r.users.length,e,"internal-error");const s=r.users[0];t._notifyReloadListener(s);const i=(f=s.providerUserInfo)!=null&&f.length?FC(s.providerUserInfo):[],o=HL(t.providerData,i),a=t.isAnonymous,c=!(t.email&&s.passwordHash)&&!(o!=null&&o.length),d=a?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new Yy(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function WL(t){const e=ht(t);await Rf(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function HL(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function FC(t){return t.map(({providerId:e,...n})=>({providerId:e,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qL(t,e){const n=await OC(t,{},async()=>{const r=bu({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=await LC(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();a["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:a,body:r};return t.emulatorConfig&&pl(t.emulatorConfig.host)&&(c.credentials="include"),VC.fetch()(o,c)});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function KL(t,e){return Lr(t,"POST","/v2/accounts:revokeToken",ys(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sa{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){pe(e.idToken,"internal-error"),pe(typeof e.idToken<"u","internal-error"),pe(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):FI(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){pe(e.length!==0,"internal-error");const n=FI(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(pe(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await qL(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Sa;return r&&(pe(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(pe(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(pe(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Sa,this.toJSON())}_performRefresh(){return Qr("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $s(t,e){pe(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class ur{constructor({uid:e,auth:n,stsTokenManager:r,...s}){this.providerId="firebase",this.proactiveRefresh=new GL(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=n,this.stsTokenManager=r,this.accessToken=r.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Yy(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ol(this,this.stsTokenManager.getToken(this.auth,e));return pe(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return UL(this,e)}reload(){return WL(this)}_assign(e){this!==e&&(pe(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>({...n})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new ur({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return n.metadata._copy(this.metadata),n}_onReload(e){pe(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await Rf(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(kn(this.auth.app))return Promise.reject(es(this.auth));const e=await this.getIdToken();return await ol(this,zL(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){const r=n.displayName??void 0,s=n.email??void 0,i=n.phoneNumber??void 0,o=n.photoURL??void 0,a=n.tenantId??void 0,c=n._redirectEventId??void 0,d=n.createdAt??void 0,h=n.lastLoginAt??void 0,{uid:f,emailVerified:m,isAnonymous:w,providerData:y,stsTokenManager:A}=n;pe(f&&A,e,"internal-error");const E=Sa.fromJSON(this.name,A);pe(typeof f=="string",e,"internal-error"),$s(r,e.name),$s(s,e.name),pe(typeof m=="boolean",e,"internal-error"),pe(typeof w=="boolean",e,"internal-error"),$s(i,e.name),$s(o,e.name),$s(a,e.name),$s(c,e.name),$s(d,e.name),$s(h,e.name);const I=new ur({uid:f,auth:e,email:s,emailVerified:m,displayName:r,isAnonymous:w,photoURL:o,phoneNumber:i,tenantId:a,stsTokenManager:E,createdAt:d,lastLoginAt:h});return y&&Array.isArray(y)&&(I.providerData=y.map(v=>({...v}))),c&&(I._redirectEventId=c),I}static async _fromIdTokenResponse(e,n,r=!1){const s=new Sa;s.updateFromServerResponse(n);const i=new ur({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await Rf(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];pe(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?FC(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new Sa;a.updateFromIdToken(r);const c=new ur({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),d={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Yy(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(c,d),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zI=new Map;function Yr(t){ds(t instanceof Function,"Expected a class definition");let e=zI.get(t);return e?(ds(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,zI.set(t,e),e)}/**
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
 */class zC{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}zC.type="NONE";const UI=zC;/**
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
 */function bh(t,e,n){return`firebase:${t}:${e}:${n}`}class Aa{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=bh(this.userKey,s.apiKey,i),this.fullPersistenceKey=bh("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const n=await Cf(this.auth,{idToken:e}).catch(()=>{});return n?ur._fromGetAccountInfoResponse(this.auth,n,e):null}return ur._fromJSON(this.auth,e)}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Aa(Yr(UI),e,r);const s=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let i=s[0]||Yr(UI);const o=bh(r,e.config.apiKey,e.name);let a=null;for(const d of n)try{const h=await d._get(o);if(h){let f;if(typeof h=="string"){const m=await Cf(e,{idToken:h}).catch(()=>{});if(!m)break;f=await ur._fromGetAccountInfoResponse(e,m,h)}else f=ur._fromJSON(e,h);d!==i&&(a=f),i=d;break}}catch{}const c=s.filter(d=>d._shouldAllowMigration);return!i._shouldAllowMigration||!c.length?new Aa(i,e,r):(i=c[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async d=>{if(d!==i)try{await d._remove(o)}catch{}})),new Aa(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BI(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(WC(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(UC(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(qC(e))return"Blackberry";if(KC(e))return"Webos";if(BC(e))return"Safari";if((e.includes("chrome/")||GC(e))&&!e.includes("edge/"))return"Chrome";if(HC(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function UC(t=Rt()){return/firefox\//i.test(t)}function BC(t=Rt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function GC(t=Rt()){return/crios\//i.test(t)}function WC(t=Rt()){return/iemobile/i.test(t)}function HC(t=Rt()){return/android/i.test(t)}function qC(t=Rt()){return/blackberry/i.test(t)}function KC(t=Rt()){return/webos/i.test(t)}function y0(t=Rt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function QL(t=Rt()){var e;return y0(t)&&!!((e=window.navigator)!=null&&e.standalone)}function YL(){return _$()&&document.documentMode===10}function QC(t=Rt()){return y0(t)||HC(t)||KC(t)||qC(t)||/windows phone/i.test(t)||WC(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YC(t,e=[]){let n;switch(t){case"Browser":n=BI(Rt());break;case"Worker":n=`${BI(Rt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${ml}/${r}`}/**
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
 */async function XL(t,e={}){return Lr(t,"GET","/v2/passwordPolicy",ys(t,e))}/**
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
 */class t6{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new GI(this),this.idTokenSubscription=new GI(this),this.beforeStateQueue=new JL(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=MC,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Yr(n)),this._initializationPromise=this.queue(async()=>{var r,s,i;if(!this._deleted&&(this.persistenceManager=await Aa.create(this,e),(r=this._resolvePersistenceManagerAvailable)==null||r.call(this),!this._deleted)){if((s=this._popupRedirectResolver)!=null&&s._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)==null?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Cf(this,{idToken:e}),r=await ur._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var i;if(kn(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const n=await this.assertedPersistence.getCurrentUser();let r=n,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(i=this.redirectUser)==null?void 0:i._redirectEventId,a=r==null?void 0:r._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===a)&&(c!=null&&c.user)&&(r=c.user,s=!0)}if(!r)return this.directlySetCurrentUser(null);if(!r._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(r)}catch(o){r=n,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return r?this.reloadAndSetCurrentUserOrClear(r):this.directlySetCurrentUser(null)}return pe(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===r._redirectEventId?this.directlySetCurrentUser(r):this.reloadAndSetCurrentUserOrClear(r)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await Rf(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=DL()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(kn(this.app))return Promise.reject(es(this));const n=e?ht(e):null;return n&&pe(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&pe(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return kn(this.app)?Promise.reject(es(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return kn(this.app)?Promise.reject(es(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Yr(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await XL(this),n=new e6(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new Au("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await KL(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)==null?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Yr(e)||this._popupRedirectResolver;pe(n,this,"argument-error"),this.redirectPersistenceManager=await Aa.create(this,[Yr(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)==null?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)==null?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const e=((n=this.currentUser)==null?void 0:n.uid)??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(pe(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const c=e.addObserver(n,r,s);return()=>{o=!0,c()}}else{const c=e.addObserver(n);return()=>{o=!0,c()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return pe(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=YC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var s;const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const n=await((s=this.heartbeatServiceProvider.getImmediate({optional:!0}))==null?void 0:s.getHeartbeatsHeader());n&&(e["X-Firebase-Client"]=n);const r=await this._getAppCheckToken();return r&&(e["X-Firebase-AppCheck"]=r),e}async _getAppCheckToken(){var n;if(kn(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await((n=this.appCheckServiceProvider.getImmediate({optional:!0}))==null?void 0:n.getToken());return e!=null&&e.error&&CL(`Error while retrieving App Check token: ${e.error}`),e==null?void 0:e.token}}function xs(t){return ht(t)}class GI{constructor(e){this.auth=e,this.observer=null,this.addObserver=A$(n=>this.observer=n)}get next(){return pe(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let jp={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function n6(t){jp=t}function JC(t){return jp.loadJS(t)}function r6(){return jp.recaptchaEnterpriseScript}function s6(){return jp.gapiScript}function i6(t){return`__${t}${Math.floor(Math.random()*1e6)}`}class o6{constructor(){this.enterprise=new a6}ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}class a6{ready(e){e()}execute(e,n){return Promise.resolve("token")}render(e,n){return""}}const l6="recaptcha-enterprise",XC="NO_RECAPTCHA";class c6{constructor(e){this.type=l6,this.auth=xs(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{FL(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(c=>{if(c.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const d=new LL(c);return i.tenantId==null?i._agentRecaptchaConfig=d:i._tenantRecaptchaConfigs[i.tenantId]=d,o(d.siteKey)}}).catch(c=>{a(c)})})}function s(i,o,a){const c=window.grecaptcha;LI(c)?c.enterprise.ready(()=>{c.enterprise.execute(i,{action:e}).then(d=>{o(d)}).catch(()=>{o(XC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return this.auth.settings.appVerificationDisabledForTesting?new o6().execute("siteKey",{action:"verify"}):new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&LI(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let c=r6();c.length!==0&&(c+=a),JC(c).then(()=>{s(a,i,o)}).catch(d=>{o(d)})}}).catch(a=>{o(a)})})}}async function WI(t,e,n,r=!1,s=!1){const i=new c6(t);let o;if(s)o=XC;else try{o=await i.verify(n)}catch{o=await i.verify(n,!0)}const a={...e};if(n==="mfaSmsEnrollment"||n==="mfaSmsSignIn"){if("phoneEnrollmentInfo"in a){const c=a.phoneEnrollmentInfo.phoneNumber,d=a.phoneEnrollmentInfo.recaptchaToken;Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:c,recaptchaToken:d,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}else if("phoneSignInInfo"in a){const c=a.phoneSignInInfo.recaptchaToken;Object.assign(a,{phoneSignInInfo:{recaptchaToken:c,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})}return a}return r?Object.assign(a,{captchaResp:o}):Object.assign(a,{captchaResponse:o}),Object.assign(a,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(a,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),a}async function kf(t,e,n,r,s){var i;if((i=t._getRecaptchaConfig())!=null&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const o=await WI(t,e,n,n==="getOobCode");return r(t,o)}else return r(t,e).catch(async o=>{if(o.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const a=await WI(t,e,n,n==="getOobCode");return r(t,a)}else return Promise.reject(o)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function u6(t,e){const n=cv(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(as(i,e??{}))return s;Xn(s,"already-initialized")}return n.initialize({options:e})}function d6(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Yr);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function h6(t,e,n){const r=xs(t);pe(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=ZC(e),{host:o,port:a}=f6(e),c=a===null?"":`:${a}`,d={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!r._canInitEmulator){pe(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),pe(as(d,r.config.emulator)&&as(h,r.emulatorConfig),r,"emulator-config-failed");return}r.config.emulator=d,r.emulatorConfig=h,r.settings.appVerificationDisabledForTesting=!0,pl(o)?(ab(`${i}//${o}${c}`),m$("Auth",!0)):p6()}function ZC(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function f6(t){const e=ZC(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:HI(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:HI(o)}}}function HI(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function p6(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x0{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Qr("not implemented")}_getIdTokenResponse(e){return Qr("not implemented")}_linkToIdToken(e,n){return Qr("not implemented")}_getReauthenticationResolver(e){return Qr("not implemented")}}async function m6(t,e){return Lr(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function g6(t,e){return Uu(t,"POST","/v1/accounts:signInWithPassword",ys(t,e))}async function y6(t,e){return Lr(t,"POST","/v1/accounts:sendOobCode",ys(t,e))}async function x6(t,e){return y6(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function v6(t,e){return Uu(t,"POST","/v1/accounts:signInWithEmailLink",ys(t,e))}async function _6(t,e){return Uu(t,"POST","/v1/accounts:signInWithEmailLink",ys(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xu extends x0{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new xu(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new xu(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kf(e,n,"signInWithPassword",g6);case"emailLink":return v6(e,{email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return kf(e,r,"signUpPassword",m6);case"emailLink":return _6(e,{idToken:n,email:this._email,oobCode:this._password});default:Xn(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ba(t,e){return Uu(t,"POST","/v1/accounts:signInWithIdp",ys(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const w6="http://localhost";class Po extends x0{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new Po(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Xn("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s,...i}=n;if(!r||!s)return null;const o=new Po(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ba(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,ba(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ba(e,n)}buildRequest(){const e={requestUri:w6,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=bu(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function I6(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function E6(t){const e=lc(cc(t)).link,n=e?lc(cc(e)).deep_link_id:null,r=lc(cc(t)).deep_link_id;return(r?lc(cc(r)).link:null)||r||n||e||t}class v0{constructor(e){const n=lc(cc(e)),r=n.apiKey??null,s=n.oobCode??null,i=I6(n.mode??null);pe(r&&s&&i,"argument-error"),this.apiKey=r,this.operation=i,this.code=s,this.continueUrl=n.continueUrl??null,this.languageCode=n.lang??null,this.tenantId=n.tenantId??null}static parseLink(e){const n=E6(e);try{return new v0(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tl{constructor(){this.providerId=Tl.PROVIDER_ID}static credential(e,n){return xu._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=v0.parseLink(n);return pe(r,"argument-error"),xu._fromEmailAndCode(e,r.code,r.tenantId)}}Tl.PROVIDER_ID="password";Tl.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Tl.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class Bu extends _0{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bs extends Bu{constructor(){super("facebook.com")}static credential(e){return Po._fromParams({providerId:Bs.PROVIDER_ID,signInMethod:Bs.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Bs.credentialFromTaggedObject(e)}static credentialFromError(e){return Bs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Bs.credential(e.oauthAccessToken)}catch{return null}}}Bs.FACEBOOK_SIGN_IN_METHOD="facebook.com";Bs.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gr extends Bu{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return Po._fromParams({providerId:Gr.PROVIDER_ID,signInMethod:Gr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Gr.credentialFromTaggedObject(e)}static credentialFromError(e){return Gr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Gr.credential(n,r)}catch{return null}}}Gr.GOOGLE_SIGN_IN_METHOD="google.com";Gr.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gs extends Bu{constructor(){super("github.com")}static credential(e){return Po._fromParams({providerId:Gs.PROVIDER_ID,signInMethod:Gs.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Gs.credentialFromTaggedObject(e)}static credentialFromError(e){return Gs.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Gs.credential(e.oauthAccessToken)}catch{return null}}}Gs.GITHUB_SIGN_IN_METHOD="github.com";Gs.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ws extends Bu{constructor(){super("twitter.com")}static credential(e,n){return Po._fromParams({providerId:Ws.PROVIDER_ID,signInMethod:Ws.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Ws.credentialFromTaggedObject(e)}static credentialFromError(e){return Ws.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Ws.credential(n,r)}catch{return null}}}Ws.TWITTER_SIGN_IN_METHOD="twitter.com";Ws.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function T6(t,e){return Uu(t,"POST","/v1/accounts:signUp",ys(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Co{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await ur._fromIdTokenResponse(e,r,s),o=qI(r);return new Co({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=qI(r);return new Co({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function qI(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jf extends ps{constructor(e,n,r,s){super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,jf.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new jf(e,n,r,s)}}function eR(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?jf._fromErrorAndOperation(t,i,e,r):i})}async function S6(t,e,n=!1){const r=await ol(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Co._forOperation(t,"link",r)}/**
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
 */async function A6(t,e,n=!1){const{auth:r}=t;if(kn(r.app))return Promise.reject(es(r));const s="reauthenticate";try{const i=await ol(t,eR(r,s,e,t),n);pe(i.idToken,r,"internal-error");const o=g0(i.idToken);pe(o,r,"internal-error");const{sub:a}=o;return pe(t.uid===a,r,"user-mismatch"),Co._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&Xn(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function tR(t,e,n=!1){if(kn(t.app))return Promise.reject(es(t));const r="signIn",s=await eR(t,r,e),i=await Co._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function b6(t,e){return tR(xs(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function nR(t){const e=xs(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function P6(t,e,n){const r=xs(t);await kf(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",x6)}async function C6(t,e,n){if(kn(t.app))return Promise.reject(es(t));const r=xs(t),o=await kf(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",T6).catch(c=>{throw c.code==="auth/password-does-not-meet-requirements"&&nR(t),c}),a=await Co._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function R6(t,e,n){return kn(t.app)?Promise.reject(es(t)):b6(ht(t),Tl.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&nR(t),r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */async function j6(t,{displayName:e,photoURL:n}){if(e===void 0&&n===void 0)return;const r=ht(t),i={idToken:await r.getIdToken(),displayName:e,photoUrl:n,returnSecureToken:!0},o=await ol(r,k6(r.auth,i));r.displayName=o.displayName||null,r.photoURL=o.photoUrl||null;const a=r.providerData.find(({providerId:c})=>c==="password");a&&(a.displayName=r.displayName,a.photoURL=r.photoURL),await r._updateTokensIfNecessary(o)}function D6(t,e,n,r){return ht(t).onIdTokenChanged(e,n,r)}function N6(t,e,n){return ht(t).beforeAuthStateChanged(e,n)}function $6(t,e,n,r){return ht(t).onAuthStateChanged(e,n,r)}function M6(t){return ht(t).signOut()}const Df="__sak";/**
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
 */class rR{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Df,"1"),this.storage.removeItem(Df),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const V6=1e3,O6=10;class sR extends rR{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=QC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,c)=>{this.notifyListeners(o,c)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);YL()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,O6):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},V6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}sR.type="LOCAL";const L6=sR;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iR extends rR{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}iR.type="SESSION";const oR=iR;/**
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
 */class Dp{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Dp(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async d=>d(n.origin,i)),c=await F6(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:c})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Dp.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */class z6{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,c)=>{const d=w0("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(f){const m=f;if(m.data.eventId===d)switch(m.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(m.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */function aR(){return typeof Vr().WorkerGlobalScope<"u"&&typeof Vr().importScripts=="function"}async function B6(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function G6(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)==null?void 0:t.controller)||null}function W6(){return aR()?self:null}/**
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
 */const lR="firebaseLocalStorageDb",H6=1,Nf="firebaseLocalStorage",cR="fbase_key";class Gu{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Np(t,e){return t.transaction([Nf],e?"readwrite":"readonly").objectStore(Nf)}function q6(){const t=indexedDB.deleteDatabase(lR);return new Gu(t).toPromise()}function Jy(){const t=indexedDB.open(lR,H6);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Nf,{keyPath:cR})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Nf)?e(r):(r.close(),await q6(),e(await Jy()))})})}async function KI(t,e,n){const r=Np(t,!0).put({[cR]:e,value:n});return new Gu(r).toPromise()}async function K6(t,e){const n=Np(t,!1).get(e),r=await new Gu(n).toPromise();return r===void 0?null:r.value}function QI(t,e){const n=Np(t,!0).delete(e);return new Gu(n).toPromise()}const Q6=800,Y6=3;class uR{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Jy(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>Y6)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return aR()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Dp._getInstance(W6()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var n,r;if(this.activeServiceWorker=await B6(),!this.activeServiceWorker)return;this.sender=new z6(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&(n=e[0])!=null&&n.fulfilled&&(r=e[0])!=null&&r.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||G6()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Jy();return await KI(e,Df,"1"),await QI(e,Df),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>KI(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>K6(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>QI(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Np(s,!1).getAll();return new Gu(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Q6)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}uR.type="LOCAL";const J6=uR;new zu(3e4,6e4);/**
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
 */function dR(t,e){return e?Yr(e):(pe(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class I0 extends x0{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ba(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ba(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ba(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function X6(t){return tR(t.auth,new I0(t),t.bypassAuthState)}function Z6(t){const{auth:e,user:n}=t;return pe(n,e,"internal-error"),A6(n,new I0(t),t.bypassAuthState)}async function e5(t){const{auth:e,user:n}=t;return pe(n,e,"internal-error"),S6(n,new I0(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hR{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(c))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return X6;case"linkViaPopup":case"linkViaRedirect":return e5;case"reauthViaPopup":case"reauthViaRedirect":return Z6;default:Xn(this.auth,"internal-error")}}resolve(e){ds(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){ds(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const t5=new zu(2e3,1e4);async function n5(t,e,n){if(kn(t.app))return Promise.reject(pr(t,"operation-not-supported-in-this-environment"));const r=xs(t);RL(t,e,_0);const s=dR(r,n);return new ro(r,"signInViaPopup",e,s).executeNotNull()}class ro extends hR{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,ro.currentPopupAction&&ro.currentPopupAction.cancel(),ro.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return pe(e,this.auth,"internal-error"),e}async onExecution(){ds(this.filter.length===1,"Popup operations only handle one event");const e=w0();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(pr(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)==null?void 0:e.associatedEvent)||null}cancel(){this.reject(pr(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ro.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if((r=(n=this.authWindow)==null?void 0:n.window)!=null&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(pr(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,t5.get())};e()}}ro.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const r5="pendingRedirect",Ph=new Map;class s5 extends hR{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Ph.get(this.auth._key());if(!e){try{const r=await i5(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Ph.set(this.auth._key(),e)}return this.bypassAuthState||Ph.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function i5(t,e){const n=l5(e),r=a5(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function o5(t,e){Ph.set(t._key(),e)}function a5(t){return Yr(t._redirectPersistence)}function l5(t){return bh(r5,t.config.apiKey,t.name)}async function c5(t,e,n=!1){if(kn(t.app))return Promise.reject(es(t));const r=xs(t),s=dR(r,e),o=await new s5(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const u5=10*60*1e3;class d5{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!h5(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!fR(e)){const s=((r=e.error.code)==null?void 0:r.split("auth/")[1])||"internal-error";n.onError(pr(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=u5&&this.cachedEventUids.clear(),this.cachedEventUids.has(YI(e))}saveEventToCache(e){this.cachedEventUids.add(YI(e)),this.lastProcessedEventTime=Date.now()}}function YI(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function fR({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function h5(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return fR(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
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
 */const p5=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,m5=/^https?/;async function g5(t){if(t.config.emulator)return;const{authorizedDomains:e}=await f5(t);for(const n of e)try{if(y5(n))return}catch{}Xn(t,"unauthorized-domain")}function y5(t){const e=Qy(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!m5.test(n))return!1;if(p5.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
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
 */const x5=new zu(3e4,6e4);function JI(){const t=Vr().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function v5(t){return new Promise((e,n)=>{var s,i,o;function r(){JI(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{JI(),n(pr(t,"network-request-failed"))},timeout:x5.get()})}if((i=(s=Vr().gapi)==null?void 0:s.iframes)!=null&&i.Iframe)e(gapi.iframes.getContext());else if((o=Vr().gapi)!=null&&o.load)r();else{const a=i6("iframefcb");return Vr()[a]=()=>{gapi.load?r():n(pr(t,"network-request-failed"))},JC(`${s6()}?onload=${a}`).catch(c=>n(c))}}).catch(e=>{throw Ch=null,e})}let Ch=null;function _5(t){return Ch=Ch||v5(t),Ch}/**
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
 */const w5=new zu(5e3,15e3),I5="__/auth/iframe",E5="emulator/auth/iframe",T5={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},S5=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function A5(t){const e=t.config;pe(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?m0(e,E5):`https://${t.config.authDomain}/${I5}`,r={apiKey:e.apiKey,appName:t.name,v:ml},s=S5.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${bu(r).slice(1)}`}async function b5(t){const e=await _5(t),n=Vr().gapi;return pe(n,t,"internal-error"),e.open({where:document.body,url:A5(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:T5,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=pr(t,"network-request-failed"),a=Vr().setTimeout(()=>{i(o)},w5.get());function c(){Vr().clearTimeout(a),s(r)}r.ping(c).then(c,()=>{i(o)})}))}/**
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
 */const P5={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},C5=500,R5=600,k5="_blank",j5="http://localhost";class XI{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function D5(t,e,n,r=C5,s=R5){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const c={...P5,width:r.toString(),height:s.toString(),top:i,left:o},d=Rt().toLowerCase();n&&(a=GC(d)?k5:n),UC(d)&&(e=e||j5,c.scrollbars="yes");const h=Object.entries(c).reduce((m,[w,y])=>`${m}${w}=${y},`,"");if(QL(d)&&a!=="_self")return N5(e||"",a),new XI(null);const f=window.open(e||"",a,h);pe(f,t,"popup-blocked");try{f.focus()}catch{}return new XI(f)}function N5(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const $5="__/auth/handler",M5="emulator/auth/handler",V5=encodeURIComponent("fac");async function ZI(t,e,n,r,s,i){pe(t.config.authDomain,t,"auth-domain-config-required"),pe(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:ml,eventId:s};if(e instanceof _0){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",S$(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,f]of Object.entries({}))o[h]=f}if(e instanceof Bu){const h=e.getScopes().filter(f=>f!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const c=await t._getAppCheckToken(),d=c?`#${V5}=${encodeURIComponent(c)}`:"";return`${O5(t)}?${bu(a).slice(1)}${d}`}function O5({config:t}){return t.emulator?m0(t,M5):`https://${t.authDomain}/${$5}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qm="webStorageSupport";class L5{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=oR,this._completeRedirectFn=c5,this._overrideRedirectResult=o5}async _openPopup(e,n,r,s){var o;ds((o=this.eventManagers[e._key()])==null?void 0:o.manager,"_initialize() not called before _openPopup()");const i=await ZI(e,n,r,Qy(),s);return D5(e,i,w0())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await ZI(e,n,r,Qy(),s);return U6(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(ds(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await b5(e),r=new d5(e);return n.register("authEvent",s=>(pe(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(Qm,{type:Qm},s=>{var o;const i=(o=s==null?void 0:s[0])==null?void 0:o[Qm];i!==void 0&&n(!!i),Xn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=g5(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return QC()||BC()||y0()}}const F5=L5;var eE="@firebase/auth",tE="1.11.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class z5{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)==null?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){pe(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U5(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function B5(t){Ua(new xo("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;pe(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const c={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:YC(t)},d=new t6(r,s,i,c);return d6(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),Ua(new xo("auth-internal",e=>{const n=xs(e.getProvider("auth").getImmediate());return(r=>new z5(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),di(eE,tE,U5(t)),di(eE,tE,"esm2020")}/**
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
 */const G5=5*60,W5=ob("authIdTokenMaxAge")||G5;let nE=null;const H5=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>W5)return;const s=n==null?void 0:n.token;nE!==s&&(nE=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function q5(t=bM()){const e=cv(t,"auth");if(e.isInitialized())return e.getImmediate();const n=u6(t,{popupRedirectResolver:F5,persistence:[J6,L6,oR]}),r=ob("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=H5(i.toString());N6(n,o,()=>o(n.currentUser)),D6(n,a=>o(a))}}const s=d$("auth");return s&&h6(n,`http://${s}`),n}function K5(){var t;return((t=document.getElementsByTagName("head"))==null?void 0:t[0])??document}n6({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=pr("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",K5().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});B5("Browser");const Q5={apiKey:"AIzaSyCfPO-haIfxOPeLZEcuTRwpAxDWWOflOsc",authDomain:"futsal-league-67ce9.firebaseapp.com",projectId:"futsal-league-67ce9",storageBucket:"futsal-league-67ce9.firebasestorage.app",messagingSenderId:"610277007826",appId:"1:610277007826:web:10c9b17f7229186c76e80b",measurementId:"G-SB1MCZNKSM"},pR=pb(Q5),Re=ZO(pR,{ignoreUndefinedProperties:!0,localCache:hL({tabManager:gL()})}),Qo=q5(pR),Ri=t=>[...t].sort((e,n)=>e.date!==n.date?e.date<n.date?-1:1:e.id<n.id?-1:e.id>n.id?1:0),Wu=t=>[...t].sort((e,n)=>e.timestamp-n.timestamp),E0=(t,e,n)=>{const r=t.playerTeamAssignments.find(o=>o.playerId===e);if(!r)return null;const s=[...r.transfers||[]].sort((o,a)=>o.timestamp-a.timestamp);if(s.length===0)return r.teamId;let i=s[0].fromTeamId;for(const o of s)if(o.timestamp<=n)i=o.toTeamId;else break;return i},T0=(t,e)=>{const n=[],r=[];return t.playerTeamAssignments.forEach(({playerId:s})=>{const i=E0(t,s,e.timestamp);i===e.team1Id?n.push(s):i===e.team2Id&&r.push(s)}),{team1:n,team2:r}},mR=(t,e)=>t>e?"W":t<e?"L":"D",S0=t=>t==="W"?3:t==="D"?1:0,Sl=t=>{const e=[];return Ri(t).forEach(n=>{Wu(n.matches).forEach(r=>{const{team1:s,team2:i}=T0(n,r),o=(a,c)=>{const d=c?r.score1:r.score2,h=c?r.score2:r.score1,f=c?s:i;e.push({gameDay:n,match:r,playerId:a,teamId:c?r.team1Id:r.team2Id,opponentTeamId:c?r.team2Id:r.team1Id,goalsFor:d,goalsAgainst:h,result:mR(d,h),teammates:f.filter(m=>m!==a),opponents:c?i:s})};s.forEach(a=>o(a,!0)),i.forEach(a=>o(a,!1))})}),e},A0=(t,e)=>{const n=new Map;return e.forEach(r=>{n.set(r.id,{teamId:r.id,teamName:r.name,teamColor:r.color,matchesPlayed:0,wins:0,draws:0,losses:0,goalsFor:0,goalsAgainst:0,goalDifference:0,points:0})}),t.matches.forEach(r=>{const s=[[n.get(r.team1Id),r.score1,r.score2],[n.get(r.team2Id),r.score2,r.score1]];!s[0][0]||!s[1][0]||s.forEach(([i,o,a])=>{const c=i,d=mR(o,a);c.matchesPlayed++,c.goalsFor+=o,c.goalsAgainst+=a,c.goalDifference=c.goalsFor-c.goalsAgainst,c.points+=S0(d),d==="W"?c.wins++:d==="L"?c.losses++:c.draws++})}),Array.from(n.values()).sort((r,s)=>s.points!==r.points?s.points-r.points:s.goalDifference!==r.goalDifference?s.goalDifference-r.goalDifference:s.goalsFor-r.goalsFor)},Dd=t=>Math.round(t*100)/100,Y5=t=>({playerId:t.id,playerName:t.name,totalGoals:0,totalAssists:0,goalContributions:0,totalMatches:0,gameDaysPlayed:0,goalsByTeam:{},wins:0,draws:0,losses:0,teamGoalsFor:0,teamGoalsAgainst:0,goalsPerMatch:0,assistsPerMatch:0,goalsPerGameDay:0,winRate:0,points:0,pointsPerMatch:0,goalDifference:0,cleanSheets:0,mvpCount:0}),gR=(t,e)=>{const n=new Map;t.forEach(s=>n.set(s.id,Y5(s)));const r=new Map;return Sl(e).forEach(s=>{const i=n.get(s.playerId);i&&(i.totalMatches++,i.teamGoalsFor+=s.goalsFor,i.teamGoalsAgainst+=s.goalsAgainst,s.goalsAgainst===0&&i.cleanSheets++,i.points+=S0(s.result),s.result==="W"?i.wins++:s.result==="L"?i.losses++:i.draws++,r.has(s.playerId)||r.set(s.playerId,new Set),r.get(s.playerId).add(s.gameDay.id))}),e.forEach(s=>{if(s.matches.forEach(i=>{i.goals.forEach(o=>{const a=n.get(o.playerId);if(a&&(a.totalGoals++,a.goalsByTeam[o.teamId]=(a.goalsByTeam[o.teamId]||0)+1),o.assistPlayerId){const c=n.get(o.assistPlayerId);c&&c.totalAssists++}})}),s.mvpPlayerId){const i=n.get(s.mvpPlayerId);i&&i.mvpCount++}}),n.forEach(s=>{var i;s.gameDaysPlayed=((i=r.get(s.playerId))==null?void 0:i.size)??0,s.goalContributions=s.totalGoals+s.totalAssists,s.goalsPerMatch=s.totalMatches>0?Dd(s.totalGoals/s.totalMatches):0,s.assistsPerMatch=s.totalMatches>0?Dd(s.totalAssists/s.totalMatches):0,s.goalsPerGameDay=s.gameDaysPlayed>0?Dd(s.totalGoals/s.gameDaysPlayed):0,s.winRate=s.totalMatches>0?Math.round(s.wins/s.totalMatches*100):0,s.pointsPerMatch=s.totalMatches>0?Dd(s.points/s.totalMatches):0,s.goalDifference=s.teamGoalsFor-s.teamGoalsAgainst}),Array.from(n.values()).sort((s,i)=>i.totalGoals!==s.totalGoals?i.totalGoals-s.totalGoals:i.winRate!==s.winRate?i.winRate-s.winRate:i.totalMatches-s.totalMatches)},b0=t=>{const e=new Map,n=r=>(e.has(r)||e.set(r,{playerId:r,matches:0,wins:0,draws:0,losses:0,points:0,goals:0,assists:0,mvpScore:0}),e.get(r));return Sl([t]).forEach(r=>{const s=n(r.playerId);s.matches++,s.points+=S0(r.result),r.result==="W"?s.wins++:r.result==="L"?s.losses++:s.draws++}),t.matches.forEach(r=>r.goals.forEach(s=>{n(s.playerId).goals++,s.assistPlayerId&&n(s.assistPlayerId).assists++})),e.forEach(r=>{r.mvpScore=r.goals*2+r.assists*1.5+r.points}),Array.from(e.values()).sort((r,s)=>s.mvpScore-r.mvpScore||s.goals-r.goals)},J5=t=>{const[e]=b0(t);return e&&e.mvpScore>0?e.playerId:void 0},yR=t=>{const e=t.reduce((n,r)=>n+r.totalMatches,0);return e>0?t.reduce((n,r)=>n+r.wins,0)/e:.5},rE={"round-robin":"Кругова система","winner-stays":"Переможець лишається"},sE=(t,e)=>t<e?`${t}|${e}`:`${e}|${t}`,xR=(t,e)=>Wu(t.matches).filter(n=>e.includes(n.team1Id)&&e.includes(n.team2Id)),X5=(t,e)=>{if(e.length<2)return null;const n=[];e.forEach((h,f)=>e.slice(f+1).forEach(m=>n.push([h,m])));const r=xR(t,e),s=r.length,i=[],o=new Set;for(const h of r){const f=sE(h.team1Id,h.team2Id);if(o.has(f)||(o.add(f),i.push([h.team1Id,h.team2Id])),i.length===n.length)break}if(i.length===n.length){const[h,f]=i[s%n.length];return{team1Id:h,team2Id:f,reason:`Коло ${Math.floor(s/n.length)+1}, матч ${s%n.length+1} з ${n.length}`}}const a=h=>{for(let f=s-1;f>=0;f--)if(r[f].team1Id===h||r[f].team2Id===h)return f;return-1},[c,d]=n.filter(([h,f])=>!o.has(sE(h,f))).sort((h,f)=>a(h[0])+a(h[1])-(a(f[0])+a(f[1])))[0];return{team1Id:c,team2Id:d,reason:s===0?`Перший матч дня · коло з ${n.length} матчів`:`Коло 1, матч ${s+1} з ${n.length}`}},Z5=(t,e,n,r=s=>s)=>n==="round-robin"?X5(t,e):eF(t,e,r),iE=(t,e)=>{let n=0;for(let r=t.length-1;r>=0;r--){const s=t[r];if(s.team1Id===e||s.team2Id===e)n++;else break}return n},eF=(t,e,n=r=>r)=>{if(e.length<2)return null;const r=xR(t,e);if(r.length===0)return{team1Id:e[0],team2Id:e[1],reason:"Перший матч дня"};const s=r[r.length-1];let i,o;if(s.score1!==s.score2){i=s.score1>s.score2?s.team1Id:s.team2Id;const d=i===s.team1Id?s.team2Id:s.team1Id;o=`«${n(i)}» перемогли й залишаються, «${n(d)}» відпочивають`}else{const d=iE(r,s.team1Id),h=iE(r,s.team2Id);i=d<h?s.team1Id:s.team2Id;const f=i===s.team1Id?s.team2Id:s.team1Id;o=`Нічия: «${n(f)}» довше на полі й відпочивають`}if(e.length===2){const d=e.find(h=>h!==i);return{team1Id:i,team2Id:d,reason:o}}const a=d=>{for(let h=r.length-1;h>=0;h--)if(r[h].team1Id===d||r[h].team2Id===d)return h;return-1},c=e.filter(d=>d!==s.team1Id&&d!==s.team2Id).sort((d,h)=>a(d)-a(h)||e.indexOf(d)-e.indexOf(h))[0];return{team1Id:i,team2Id:c,reason:o}},Rh=(t,e)=>t.elapsedMs+(t.runningSince!==null?Math.max(0,e-t.runningSince):0),tF=(t,e)=>Math.floor(Rh(t,e)/6e4)+1,Ym=t=>{const e=Math.floor(Math.abs(t)/1e3),n=Math.floor(e/60),r=e%60;return`${n}:${String(r).padStart(2,"0")}`},nF=(t,e,n,r)=>({team1Id:t,team2Id:e,score1:0,score2:0,goals:[],runningSince:r,elapsedMs:0,durationMin:n,startedAt:r}),rF=(t,e,n)=>({id:e,gameDayId:n,team1Id:t.team1Id,team2Id:t.team2Id,score1:t.score1,score2:t.score2,goals:t.goals.filter(r=>r.playerId),timestamp:t.startedAt}),sF=(t,e,n)=>{const r=[];return n>1&&t>6e4&&e<=6e4&&e>0&&r.push("one-minute"),t>0&&e<=0&&r.push("time-up"),r},Ls=()=>typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`,_t={green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},iF=[{name:"Зелені",hex:_t.green},{name:"Сині",hex:_t.blue},{name:"Червоні",hex:_t.red},{name:"Жовті",hex:_t.yellow}],oF={"#4caf50":_t.green,"#22c55e":_t.green,"#10b981":_t.green,"#2196f3":_t.blue,"#3b82f6":_t.blue,"#06b6d4":_t.blue,"#f44336":_t.red,"#ef4444":_t.red,"#f59e0b":_t.yellow,"#ffeb3b":_t.yellow},aF=[[/зелен/i,_t.green],[/син|блак/i,_t.blue],[/червон/i,_t.red],[/жовт/i,_t.yellow]],lF=(t,e)=>{const n=aF.find(([r])=>r.test(t));return n?n[1]:oF[e==null?void 0:e.toLowerCase()]??e},Wn=1e3,oE=10,cF=40,uF=24,dF=(t,e)=>1/(1+Math.pow(10,(e-t)/400)),hF=t=>{const e=Math.abs(t);return e<=1?1:e===2?1.5:(11+e)/8},aE=t=>t.reduce((e,n)=>e+n,0)/t.length,vR=t=>{const e={},n={},r=a=>(e[a]||(e[a]={playerId:a,rating:Wn,matches:0,provisional:!0,lastChange:0,peak:Wn}),e[a]),s=()=>{const a=Object.values(e);return a.length?aE(a.map(c=>c.rating)):Wn};let i=0;const o={};return Ri(t).forEach(a=>{const c=new Map,d=i;Wu(a.matches).forEach(h=>{const{team1:f,team2:m}=T0(a,h);if(f.length===0&&m.length===0)return;[...f,...m].forEach(N=>{c.has(N)||c.set(N,r(N).rating)});const w=s(),y=N=>N.length?aE(N.map(D=>r(D).rating)):w,A=y(f),E=y(m),I=h.score1>h.score2?1:h.score1<h.score2?0:.5,_=hF(h.score1-h.score2)*(I-dF(A,E)),j=(N,D)=>{const T=r(N),x=T.matches<oE?cF:uF;T.rating+=x*D,T.matches++,T.provisional=T.matches<oE};f.forEach(N=>j(N,_)),m.forEach(N=>j(N,-_))}),c.size!==0&&(i=Wn-s(),c.forEach((h,f)=>{const m=r(f),w=m.rating+i;m.lastChange=w-(h+d),o[f]=Math.max(o[f]??Wn,w),(n[f]||(n[f]=[])).push({gameDayId:a.id,date:a.date,rating:w})}))}),Object.values(e).forEach(a=>{a.rating=Math.round(a.rating+i),a.peak=Math.round(Math.max(o[a.playerId]??Wn,a.rating)),a.lastChange=Math.round(a.lastChange)}),Object.values(n).forEach(a=>a.forEach(c=>c.rating=Math.round(c.rating))),{ratings:e,history:n}},lE=()=>({matches:0,wins:0,draws:0,losses:0}),cE=t=>t.matches===0?0:(t.wins+t.draws*.5)/t.matches,cr=t=>t.matches===0?0:t.wins/t.matches,_R=t=>{const e=new Map,n=(s,i)=>{e.has(s)||e.set(s,new Map);const o=e.get(s);return o.has(i)||o.set(i,{otherId:i,together:lE(),against:lE()}),o.get(i)},r=(s,i)=>{s.matches++,i==="W"?s.wins++:i==="L"?s.losses++:s.draws++};return Sl(t).forEach(s=>{s.teammates.forEach(i=>r(n(s.playerId,i).together,s.result)),s.opponents.forEach(i=>r(n(s.playerId,i).against,s.result))}),e},wR=(t,e,n)=>{var r;return(r=t.get(e))==null?void 0:r.get(n)},P0=(t,e)=>cr(e)-cr(t)||cE(e)-cE(t)||e.matches-t.matches,IR=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.together.matches>=n).sort((s,i)=>P0(s.together,i.together))},fF=(t,e,n)=>{var r;return Array.from(((r=t.get(e))==null?void 0:r.values())??[]).filter(s=>s.against.matches>=n).sort((s,i)=>P0(s.against,i.against))},ER=(t,e)=>{const n=[];return t.forEach((r,s)=>{r.forEach((i,o)=>{s<o&&i.together.matches>=e&&n.push({a:s,b:o,record:i.together})})}),n.sort((r,s)=>P0(r.record,s.record))},$f={"hat-trick":{id:"hat-trick",icon:"🎩",title:"Хет-трик",description:"3 голи в одному матчі",repeatable:!0},poker:{id:"poker",icon:"🃏",title:"Покер",description:"4+ голи в одному матчі",repeatable:!0},playmaker:{id:"playmaker",icon:"🎯",title:"Диспетчер",description:"3+ асисти за ігровий день",repeatable:!0},"win-streak-5":{id:"win-streak-5",icon:"🔥",title:"У вогні",description:"5 перемог поспіль",repeatable:!0},"iron-man":{id:"iron-man",icon:"🦾",title:"Залізна людина",description:"5 ігрових днів поспіль без пропусків",repeatable:!0},mvp:{id:"mvp",icon:"🏅",title:"MVP дня",description:"Найкращий гравець ігрового дня",repeatable:!0},"goals-10":{id:"goals-10",icon:"⚽",title:"10 голів",description:"Забито 10 голів за весь час",repeatable:!1},"goals-50":{id:"goals-50",icon:"💫",title:"50 голів",description:"Забито 50 голів за весь час",repeatable:!1},"goals-100":{id:"goals-100",icon:"👑",title:"100 голів",description:"Забито 100 голів за весь час",repeatable:!1},"assists-10":{id:"assists-10",icon:"🤝",title:"10 асистів",description:"10 гольових передач за весь час",repeatable:!1},"assists-50":{id:"assists-50",icon:"🧠",title:"50 асистів",description:"50 гольових передач за весь час",repeatable:!1},"matches-50":{id:"matches-50",icon:"🎽",title:"50 матчів",description:"Зіграно 50 матчів",repeatable:!1},"matches-100":{id:"matches-100",icon:"🏟️",title:"100 матчів",description:"Зіграно 100 матчів",repeatable:!1}},pF=[{id:"goals-10",kind:"goals",at:10},{id:"goals-50",kind:"goals",at:50},{id:"goals-100",kind:"goals",at:100},{id:"assists-10",kind:"assists",at:10},{id:"assists-50",kind:"assists",at:50},{id:"matches-50",kind:"matches",at:50},{id:"matches-100",kind:"matches",at:100}],mF=t=>{const e=[],n=Ri(t),r=new Map,s=c=>(r.has(c)||r.set(c,{goals:0,assists:0,matches:0}),r.get(c)),i=new Map,o=new Map,a=new Map;return Sl(n).forEach(c=>{a.has(c.gameDay.id)||a.set(c.gameDay.id,[]),a.get(c.gameDay.id).push(c)}),n.forEach(c=>{const d={gameDayId:c.id,date:c.date},h=new Map,f=y=>{h.has(y)||h.set(y,{...s(y)})},m=new Map;Wu(c.matches).forEach(y=>{const A=new Map;y.goals.forEach(E=>{f(E.playerId),s(E.playerId).goals++,A.set(E.playerId,(A.get(E.playerId)||0)+1),E.assistPlayerId&&(f(E.assistPlayerId),s(E.assistPlayerId).assists++,m.set(E.assistPlayerId,(m.get(E.assistPlayerId)||0)+1))}),A.forEach((E,I)=>{E>=4?e.push({...d,achievementId:"poker",playerId:I,matchId:y.id}):E===3&&e.push({...d,achievementId:"hat-trick",playerId:I,matchId:y.id})})});const w=a.get(c.id)||[];if(w.forEach(y=>{f(y.playerId),s(y.playerId).matches++;const A=y.result==="W"?(i.get(y.playerId)||0)+1:0;i.set(y.playerId,A),A>0&&A%5===0&&e.push({...d,achievementId:"win-streak-5",playerId:y.playerId,matchId:y.match.id})}),m.forEach((y,A)=>{y>=3&&e.push({...d,achievementId:"playmaker",playerId:A})}),c.matches.length>0){const y=new Set(w.map(E=>E.playerId));new Set([...o.keys(),...y]).forEach(E=>{const I=y.has(E)?(o.get(E)||0)+1:0;o.set(E,I),I>0&&I%5===0&&e.push({...d,achievementId:"iron-man",playerId:E})})}c.mvpPlayerId&&e.push({...d,achievementId:"mvp",playerId:c.mvpPlayerId}),h.forEach((y,A)=>{const E=s(A);pF.forEach(I=>{y[I.kind]<I.at&&E[I.kind]>=I.at&&e.push({...d,achievementId:I.id,playerId:A})})})}),e},gF=(t,e)=>{const n=new Map;return t.filter(r=>r.playerId===e).forEach(r=>{const s=n.get(r.achievementId);s?(s.count++,s.lastDate=r.date):n.set(r.achievementId,{def:$f[r.achievementId],count:1,firstDate:r.date,lastDate:r.date})}),Array.from(n.values()).sort((r,s)=>r.lastDate<s.lastDate?1:-1)},TR=M.createContext(void 0),uE="futsal-league:season",yF=[{id:"1",name:"Сині",color:"#2196F3"},{id:"2",name:"Зелені",color:"#4CAF50"},{id:"3",name:"Червоні",color:"#F44336"}],Mf=()=>typeof navigator<"u"&&navigator.onLine===!1,dE=(t,e)=>{console.error(`Error: ${t}`,e);const n=e==null?void 0:e.code;alert(n==="permission-denied"?"Немає прав на редагування. Увійдіть як адміністратор.":`Не вдалося зберегти зміни (${t}). Спробуйте ще раз.`)},Ye=async(t,e)=>{if(Mf()){e().catch(n=>dE(t,n));return}try{await e()}catch(n){throw dE(t,n),n}},Nd=async(t,e)=>{const n=et(Re,"gameDays",t);if(Mf()){const r=await cL(n),s={id:r.id,...r.data()};return rr(n,e(s))}return wL(Re,async r=>{const s=await r.get(n);if(!s.exists())throw new Error(`Game day ${t} not found`);const i={id:s.id,...s.data()};r.update(n,e(i))})},xF=({children:t})=>{const[e,n]=M.useState([]),[r,s]=M.useState([]),[i,o]=M.useState([]),[a,c]=M.useState([]),[d,h]=M.useState({teams:!1,players:!1,gameDays:!1,seasons:!1}),[f,m]=M.useState(()=>{try{return localStorage.getItem(uE)??""}catch{return""}}),w=z=>{m(z);try{localStorage.setItem(uE,z)}catch{}},[y,A]=M.useState(!1),[E,I]=M.useState(()=>!Mf());M.useEffect(()=>{const z=()=>I(!Mf());return window.addEventListener("online",z),window.addEventListener("offline",z),()=>{window.removeEventListener("online",z),window.removeEventListener("offline",z)}},[]),M.useEffect(()=>{const z=Me=>h(ze=>ze[Me]?ze:{...ze,[Me]:!0}),W=Me=>ze=>{console.error(`Firebase ${Me} error:`,ze),A(!1),z(Me)},ge=kr(Ys(Re,"teams"),{includeMetadataChanges:!0},Me=>{const ze=Me.empty?yF:Me.docs.map(je=>({id:je.id,...je.data()}));n(ze.map(je=>({...je,color:lF(je.name,je.color)}))),A(!Me.metadata.fromCache),z("teams")},W("teams")),Ge=kr(Ys(Re,"players"),Me=>{s(Me.docs.map(ze=>({id:ze.id,...ze.data()}))),z("players")},W("players")),jt=kr(Ys(Re,"gameDays"),Me=>{o(Me.docs.map(ze=>({id:ze.id,...ze.data()}))),z("gameDays")},W("gameDays")),qt=kr(Ys(Re,"seasons"),Me=>{c(Me.docs.map(ze=>({id:ze.id,...ze.data()})).sort((ze,je)=>ze.startDate<je.startDate?1:-1)),z("seasons")},W("seasons"));return()=>{ge(),Ge(),jt(),qt()}},[]);const v=!(d.teams&&d.players&&d.gameDays&&d.seasons);M.useEffect(()=>{d.seasons&&f&&!a.some(z=>z.id===f)&&m("")},[d.seasons,a,f]);const _=z=>Ye("додавання команди",()=>ar(et(Re,"teams",Ls()),{name:z.name,color:z.color})),j=async(z,W)=>{const{id:ge,...Ge}={...e.find(jt=>jt.id===z),...W};await Ye("оновлення команди",()=>ar(et(Re,"teams",z),Ge,{merge:!0}))},N=z=>Ye("видалення команди",()=>ya(et(Re,"teams",z))),D=z=>Ye("додавання гравця",()=>ar(et(Re,"players",Ls()),{name:z.name})),T=(z,W)=>Ye("оновлення гравця",()=>{const{id:ge,...Ge}=W;return ar(et(Re,"players",z),Ge,{merge:!0})}),x=z=>Ye("видалення гравця",()=>ya(et(Re,"players",z))),S=async z=>{const W=Ls();return await Ye("створення ігрового дня",()=>ar(et(Re,"gameDays",W),z)),{...z,id:W}},P=(z,W)=>{const{id:ge,...Ge}=W;return!Ge.playerTeamAssignments&&!Ge.matches?Ye("оновлення ігрового дня",()=>rr(et(Re,"gameDays",z),Ge)):Ye("оновлення ігрового дня",()=>Nd(z,jt=>{const{id:qt,...Me}=W;return Me.playerTeamAssignments&&(Me.playerTeamAssignments=Me.playerTeamAssignments.map(ze=>{const je=jt.playerTeamAssignments.find(xt=>xt.playerId===ze.playerId);return je&&je.teamId===ze.teamId?je:ze})),Me}))},R=z=>Ye("видалення ігрового дня",()=>ya(et(Re,"gameDays",z))),$=z=>i.find(W=>W.id===z),C=z=>Ye("зміна активного дня",()=>{const W=SL(Re);return i.forEach(ge=>W.update(et(Re,"gameDays",ge.id),{isActive:ge.id===z})),W.commit()}),G=()=>i.find(z=>z.isActive),se=(z,W)=>Ye("додавання матчу",()=>rr(et(Re,"gameDays",z),{matches:qm({...W,id:Ls(),gameDayId:z})})),le=(z,W,ge)=>Ye("оновлення матчу",()=>Nd(z,Ge=>({matches:Ge.matches.map(jt=>jt.id===W?{...jt,...ge}:jt)}))),$e=(z,W)=>Ye("видалення матчу",()=>Nd(z,ge=>({matches:ge.matches.filter(Ge=>Ge.id!==W)}))),q=z=>et(Re,"gameDays",z),ee={start:(z,W)=>Ye("початок матчу",()=>rr(q(z),{liveMatch:W})),addGoal:(z,W,ge)=>Ye("гол",()=>rr(q(z),{"liveMatch.goals":qm(W),[`liveMatch.score${ge}`]:VI(1)})),removeGoal:(z,W,ge)=>Ye("скасування голу",()=>rr(q(z),{"liveMatch.goals":TL(W),[`liveMatch.score${ge}`]:VI(-1)})),pause:(z,W)=>Ye("пауза",()=>rr(q(z),{"liveMatch.runningSince":null,"liveMatch.elapsedMs":W})),resume:(z,W)=>Ye("продовження",()=>rr(q(z),{"liveMatch.runningSince":W})),finish:(z,W)=>Ye("завершення матчу",()=>rr(q(z),{matches:qm(rF(W,Ls(),z)),liveMatch:null})),cancel:z=>Ye("скасування матчу",()=>rr(q(z),{liveMatch:null}))},ae=(z,W,ge,Ge)=>Ye("трансфер",()=>Nd(z,jt=>({playerTeamAssignments:jt.playerTeamAssignments.map(qt=>qt.playerId!==W?qt:{...qt,teamId:Ge,transfers:[...qt.transfers||[],{fromTeamId:ge,toTeamId:Ge,timestamp:Date.now()}]})}))),ve=z=>Ye("створення сезону",()=>ar(et(Re,"seasons",Ls()),z)),ue=(z,W)=>Ye("оновлення сезону",()=>ar(et(Re,"seasons",z),W)),He=z=>Ye("видалення сезону",()=>ya(et(Re,"seasons",z))),Ae=M.useMemo(()=>gR(r,i),[r,i]),Be=M.useMemo(()=>_R(i),[i]),V=M.useMemo(()=>vR(i),[i]),he=M.useMemo(()=>mF(i),[i]),Q={isLoading:v,isFirebaseConnected:y&&E,teams:e,addTeam:_,updateTeam:j,deleteTeam:N,players:r,addPlayer:D,updatePlayer:T,deletePlayer:x,gameDays:i,addGameDay:S,updateGameDay:P,deleteGameDay:R,getGameDay:$,setActiveGameDay:C,getActiveGameDay:G,addMatch:se,updateMatch:le,deleteMatch:$e,transferPlayer:ae,live:ee,seasons:a,addSeason:ve,updateSeason:ue,deleteSeason:He,selectedSeasonId:f,setSelectedSeasonId:w,getTeamDayStats:z=>{const W=$(z);return W?A0(W,e):[]},getPlayerStats:()=>Ae,achievementEvents:he,elo:V,chemistry:Be};return l.jsx(TR.Provider,{value:Q,children:t})},Ht=()=>{const t=M.useContext(TR);if(!t)throw new Error("useApp must be used within AppProvider");return t},SR=M.createContext(void 0),vF=t=>{const e=(t==null?void 0:t.code)??"";return e.includes("invalid-credential")||e.includes("wrong-password")||e.includes("user-not-found")?"Невірний email або пароль":e.includes("email-already-in-use")?"Акаунт з таким email вже існує. Спробуйте увійти":e.includes("weak-password")?"Пароль занадто простий (мінімум 6 символів)":e.includes("invalid-email")?"Невірний формат email":e.includes("too-many-requests")?"Забагато спроб. Спробуйте пізніше":e.includes("popup-closed-by-user")||e.includes("cancelled-popup-request")?"":e.includes("operation-not-allowed")?"Цей спосіб входу ще не увімкнено адміністратором":e.includes("unauthorized-domain")?"Вхід через Google не дозволено на цьому домені":"Не вдалося виконати дію. Спробуйте ще раз"},hE=async(t,e)=>{var i;const n=et(Re,"users",t.uid);if((await lL(n)).exists())return;const s=(e||t.displayName||((i=t.email)==null?void 0:i.split("@")[0])||"Гравець").slice(0,60);await ar(n,{email:t.email??null,displayName:s,createdAt:Date.now()})},_F=({children:t})=>{const[e,n]=M.useState(null),[r,s]=M.useState(null),[i,o]=M.useState(!1),[a,c]=M.useState(null),[d,h]=M.useState(null),[f,m]=M.useState(!0);M.useEffect(()=>{let N,D;const T=$6(Qo,async x=>{if(N==null||N(),D==null||D(),m(!0),!x){n(null),s(null),o(!1),m(!1);return}n({uid:x.uid,email:x.email});try{await hE(x)}catch($){console.error("Error creating user profile:",$)}let S=!1,P=!1;const R=()=>S&&P&&m(!1);N=kr(et(Re,"admins",x.uid),$=>{o($.exists()),S=!0,R()},$=>{console.error("Error checking admin status:",$),o(!1),S=!0,R()}),D=kr(et(Re,"users",x.uid),$=>{s($.exists()?{uid:$.id,...$.data()}:null),P=!0,R()},$=>{console.error("Error loading profile:",$),P=!0,R()})});return()=>{T(),N==null||N(),D==null||D()}},[]);const w=async N=>{c(null),h(null);try{return await N(),!0}catch(D){const T=vF(D);return T&&c(T),!1}},j={user:e,profile:r,isAuthenticated:!!e,isAdmin:i,isLoading:f,signIn:(N,D)=>w(()=>R6(Qo,N,D)),signUp:(N,D,T)=>w(async()=>{const x=await C6(Qo,N,D);await j6(x.user,{displayName:T}),await hE(x.user,T)}),signInWithGoogle:()=>w(()=>n5(Qo,new Gr)),resetPassword:async N=>{const D=await w(()=>P6(Qo,N));return D&&h("Лист для відновлення пароля надіслано на пошту"),D},updateDisplayName:async N=>{e&&await ar(et(Re,"users",e.uid),{displayName:N.trim().slice(0,60)},{merge:!0})},signOut:async()=>{c(null);try{await M6(Qo)}catch(N){console.error("Sign out error:",N)}},error:a,info:d,clearError:()=>{c(null),h(null)}};return l.jsx(SR.Provider,{value:j,children:t})},xr=()=>{const t=M.useContext(SR);if(!t)throw new Error("useAuth must be used within AuthProvider");return t},wF=zn`
  from {
    opacity: 0;
    transform: translateY(12px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
`;zn`
  from { opacity: 0; }
  to { opacity: 1; }
`;zn`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;zn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;const C0=64,IF=r$`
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
`,Yo="#fffce1",EF={colors:{primary:Yo,primaryHover:"#f0edcf",primaryLight:"rgba(255, 252, 225, 0.08)",onPrimary:"#0e100f",secondary:"#2a2b27",secondaryHover:"#34352f",success:Yo,warning:"#ffc933",error:"#ff8a7a",info:"#c9c7b4",online:"#abff84",background:"#0e100f",backgroundSecondary:"#151816",surface:"#191919",surfaceHover:"#2a2b27",surfaceElevated:"#2a2b27",text:{primary:Yo,secondary:"#8a8a7c",muted:"#c9c7b4",disabled:"#5d5d53",accent:Yo},border:"#42433d",borderLight:"#2a2b27",teams:{green:"#0ae448",blue:"#00bae2",red:"#ff5a47",yellow:"#ffc933"},gradients:{primary:`linear-gradient(${Yo}, ${Yo})`,card:"linear-gradient(#191919, #191919)",hero:"radial-gradient(ellipse 80% 60% at 50% 0%, rgba(10, 228, 72, 0.14), transparent 70%)",glow:"none"}},spacing:{xs:"4px",sm:"8px",md:"16px",lg:"24px",xl:"32px",xxl:"48px",xxxl:"80px"},borderRadius:{sm:"8px",md:"12px",lg:"20px",xl:"24px",full:"9999px"},shadows:{sm:"none",md:"none",lg:"none",glow:"none",glowStrong:"none"},transitions:{fast:"0.15s ease",normal:"0.25s ease",slow:"0.4s ease",bounce:"0.25s ease"},typography:{heading:"'Inter Tight', 'Segoe UI', system-ui, sans-serif",body:"'Inter Tight', 'Segoe UI', system-ui, sans-serif"}},TF="modulepreload",SF=function(t){return"/futsal-league/"+t},fE={},AF=function(e,n,r){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),a=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));s=Promise.allSettled(n.map(c=>{if(c=SF(c),c in fE)return;fE[c]=!0;const d=c.endsWith(".css"),h=d?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const f=document.createElement("link");if(f.rel=d?"stylesheet":TF,d||(f.as="script"),f.crossOrigin="",f.href=c,a&&f.setAttribute("nonce",a),document.head.appendChild(f),d)return new Promise((m,w)=>{f.addEventListener("load",m),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${c}`)))})}))}function i(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return s.then(o=>{for(const a of o||[])a.status==="rejected"&&i(a.reason);return e().catch(i)})};function bF(t={}){const{immediate:e=!1,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t;let a,c,d;const h=async(m=!0)=>{await c,d==null||d()};async function f(){if("serviceWorker"in navigator){if(a=await AF(async()=>{const{Workbox:m}=await import("./workbox-window.prod.es5-BqEJf4Xk.js");return{Workbox:m}},[]).then(({Workbox:m})=>new m("/futsal-league/sw.js",{scope:"/futsal-league/",type:"classic"})).catch(m=>{o==null||o(m)}),!a)return;d=()=>{a==null||a.messageSkipWaiting()};{let m=!1;const w=()=>{m=!0,a==null||a.addEventListener("controlling",y=>{y.isUpdate&&window.location.reload()}),n==null||n()};a.addEventListener("installed",y=>{typeof y.isUpdate>"u"?typeof y.isExternal<"u"&&y.isExternal?w():!m&&(r==null||r()):y.isUpdate||r==null||r()}),a.addEventListener("waiting",w)}a.register({immediate:e}).then(m=>{i?i("/futsal-league/sw.js",m):s==null||s(m)}).catch(m=>{o==null||o(m)})}}return c=f(),h}function PF(t={}){const{immediate:e=!0,onNeedRefresh:n,onOfflineReady:r,onRegistered:s,onRegisteredSW:i,onRegisterError:o}=t,[a,c]=M.useState(!1),[d,h]=M.useState(!1),[f]=M.useState(()=>bF({immediate:e,onOfflineReady(){h(!0),r==null||r()},onNeedRefresh(){c(!0),n==null||n()},onRegistered:s,onRegisteredSW:i,onRegisterError:o}));return{needRefresh:[a,c],offlineReady:[d,h],updateServiceWorker:f}}const CF=30*60*1e3,RF=zn`
  from { transform: translateY(16px); opacity: 0; }
  to { transform: translateY(0); opacity: 1; }
`,kF=k.div`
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
    bottom: calc(${C0+12}px + env(safe-area-inset-bottom, 0px));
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
`,jF=k.button`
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
`,DF=k.button`
  min-height: 48px;
  padding: 0 8px;
  border: none;
  background: none;
  color: ${({theme:t})=>t.colors.text.secondary};
  font-family: inherit;
  font-size: 14px;
  cursor: pointer;
`,NF=()=>{const{needRefresh:[t,e],updateServiceWorker:n}=PF({onRegisteredSW(r,s){s&&(setInterval(()=>s.update().catch(()=>{}),CF),document.addEventListener("visibilitychange",()=>{document.visibilityState==="visible"&&s.update().catch(()=>{})}))}});return t?l.jsxs(kF,{role:"status","aria-live":"polite",children:[l.jsxs("div",{className:"text",children:["Доступна нова версія",l.jsx("small",{children:"Оновлення займе секунду"})]}),l.jsx(DF,{onClick:()=>e(!1),children:"Пізніше"}),l.jsx(jF,{onClick:()=>n(!0),children:"Оновити"})]}):null},$F=()=>{const[t,e]=M.useState(null);return M.useEffect(()=>{const n=s=>{s.preventDefault(),e(s)},r=()=>e(null);return window.addEventListener("beforeinstallprompt",n),window.addEventListener("appinstalled",r),()=>{window.removeEventListener("beforeinstallprompt",n),window.removeEventListener("appinstalled",r)}},[]),t?async()=>{await t.prompt(),await t.userChoice,e(null)}:null},En=({size:t=22,strokeWidth:e=1.5,children:n})=>l.jsx("svg",{width:t,height:t,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:n}),MF=t=>l.jsxs(En,{...t,children:[l.jsx("rect",{x:"4",y:"5",width:"16",height:"15",rx:"2"}),l.jsx("path",{d:"M8 3v4M16 3v4M4 10h16"})]}),VF=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"9",cy:"8",r:"3.5"}),l.jsx("path",{d:"M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 0 1 0 7M21 20c0-2.6-1.6-4.8-4-5.6"})]}),OF=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M5 20V11M12 20V4M19 20v-6"})}),LF=t=>l.jsxs(En,{...t,children:[l.jsx("path",{d:"M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"}),l.jsx("path",{d:"M7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3"})]}),FF=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"5",cy:"12",r:"1"}),l.jsx("circle",{cx:"12",cy:"12",r:"1"}),l.jsx("circle",{cx:"19",cy:"12",r:"1"})]}),zF=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M4 8l4-4 4 3 4-3 4 4-3 3v9H7v-9z"})}),UF=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"9",cy:"12",r:"5"}),l.jsx("circle",{cx:"15",cy:"12",r:"5"})]}),BF=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"12",cy:"12",r:"3"}),l.jsx("path",{d:"M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"})]}),pE=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"12",cy:"8",r:"4"}),l.jsx("path",{d:"M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"})]}),GF=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M12 4v11M7 10l5 5 5-5M5 20h14"})}),WF=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"})}),mE=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M6 6l12 12M18 6L6 18"})}),Jm=t=>l.jsx(En,{...t,children:l.jsx("path",{d:"M9 5l7 7-7 7"})}),HF=t=>l.jsxs(En,{...t,children:[l.jsx("circle",{cx:"12",cy:"10",r:"6"}),l.jsx("path",{d:"M7 20h10M9 16.5l-1 3.5M15 16.5l1 3.5M10 8a2.5 2.5 0 0 1 2-2"})]}),vs="(max-width: 767px)",AR="(min-width: 768px)",qF=k.header`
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
`,KF=k.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: 16px 32px;
  display: flex;
  align-items: center;
  gap: 24px;

  @media ${vs} {
    padding: 12px 20px;
    gap: 12px;
  }
`,QF=k(sn)`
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

  @media ${vs} {
    font-size: 17px;
  }
`,YF=k.nav`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-left: auto;

  @media ${vs} {
    display: none;
  }
`,JF=k(sn)`
  font-size: 16px;
  padding: 10px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  text-decoration: none;
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};

  &:hover {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,XF=k.div`
  display: flex;
  align-items: center;
  gap: 12px;

  @media ${vs} {
    margin-left: auto;
  }
`,ZF=k.span`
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
`,e3=k.button`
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

  @media ${vs} {
    font-size: 14px;
    padding: 13px 16px;
  }
`,t3=k.span`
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
`,n3=k(sn)`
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

  @media ${vs} {
    span:last-child {
      display: none;
    }
  }
`,r3=k.button`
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

  @media ${vs} {
    display: none;
  }
`,s3=k.span`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  padding: 6px 12px;
  border: 1px dashed ${({theme:t})=>t.colors.border};
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  white-space: nowrap;

  @media ${vs} {
    display: none;
  }
`,i3=k.nav`
  position: fixed;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 100;
  background: ${({theme:t})=>t.colors.surface};
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  height: calc(${C0}px + env(safe-area-inset-bottom, 0px));
  padding: 4px 4px env(safe-area-inset-bottom, 0px);

  @media ${AR} {
    display: none;
  }
`,bR=mn`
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
`,$d=k(sn)`
  ${bR}
`,o3=k.button`
  ${bR}
`,gE=k.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: ${({$center:t})=>t?"center":"flex-end"};
  justify-content: center;
  padding: ${({$center:t})=>t?"20px":"0"};

  @media ${AR} {
    align-items: center;
    padding: 20px;
  }
`,yE=k.div`
  width: 100%;
  max-width: 440px;
  max-height: 90vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: 24px 20px calc(24px + env(safe-area-inset-bottom, 0px));

  @media ${vs} {
    border-radius: ${({theme:t})=>t.borderRadius.lg} ${({theme:t})=>t.borderRadius.lg} 0 0;
  }
`,xE=k.div`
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
`,vE=k.button`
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
`,tc=k(sn)`
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  padding: 0 4px;
  font-size: 19px;
  color: ${({theme:t})=>t.colors.text.primary};
  text-decoration: none;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
`,Xm=k.button`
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
`,a3=k.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.background};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: 16px;
`,_E=k.button`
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
`,l3=k.form`
  display: flex;
  flex-direction: column;
  gap: 16px;
`,Zm=k.label`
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
`,wE=k.div`
  padding: 12px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  font-size: 14px;
  line-height: 1.4;
  background: ${({theme:t})=>t.colors.background};
  border: 1px solid ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.border};
  color: ${({$kind:t,theme:e})=>t==="error"?e.colors.error:e.colors.text.primary};
`,c3=k.button`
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
`,IE=k.button`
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
`,u3=k.button`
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
`,d3=k.div`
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
`,h3=()=>l.jsxs("svg",{width:"18",height:"18",viewBox:"0 0 48 48","aria-hidden":"true",children:[l.jsx("path",{fill:"#FFC107",d:"M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"}),l.jsx("path",{fill:"#FF3D00",d:"M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"}),l.jsx("path",{fill:"#4CAF50",d:"M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z"}),l.jsx("path",{fill:"#1976D2",d:"M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"})]}),f3=()=>{const[t,e]=M.useState(()=>typeof navigator>"u"?!0:navigator.onLine);return M.useEffect(()=>{const n=()=>e(navigator.onLine);return window.addEventListener("online",n),window.addEventListener("offline",n),()=>{window.removeEventListener("online",n),window.removeEventListener("offline",n)}},[]),t},p3=()=>{var Be;const t=Do(),e=f3(),n=$F(),[r,s]=M.useState(!1),[i,o]=M.useState(!1),[a,c]=M.useState("login"),[d,h]=M.useState(""),[f,m]=M.useState(""),[w,y]=M.useState(""),[A,E]=M.useState(!1),{user:I,profile:v,isAuthenticated:_,isAdmin:j,signIn:N,signUp:D,signInWithGoogle:T,resetPassword:x,signOut:S,error:P,info:R,clearError:$}=xr();M.useEffect(()=>s(!1),[t.pathname]);const C=V=>V==="/"?t.pathname==="/"||t.pathname.startsWith("/game-day"):t.pathname.startsWith(V),G=[{path:"/",label:"Ігрові дні"},{path:"/players",label:"Гравці"},{path:"/teams",label:"Команди"},{path:"/stats",label:"Статистика"},{path:"/duos",label:"Дуети"},{path:"/records",label:"Рекорди"},{path:"/predictions",label:"Прогнози"},...j?[{path:"/admin",label:"Адмін"}]:[]],se=["/teams","/duos","/predictions","/admin"].some(V=>t.pathname.startsWith(V)),le=V=>{c(V),m(""),$()},$e=()=>{s(!1),o(!0),c("login"),h(""),m(""),y(""),$()},q=()=>{o(!1),m(""),$()},ee=async V=>{V.preventDefault(),E(!0);let he=!1;a==="login"?he=await N(d,f):a==="register"?he=await D(d,f,w.trim()):await x(d),E(!1),he&&q()},ae=async()=>{E(!0);const V=await T();E(!1),V&&q()},ve=async()=>{s(!1),await S()},ue=(v==null?void 0:v.displayName)||((Be=I==null?void 0:I.email)==null?void 0:Be.split("@")[0])||"Гравець",He=v!=null&&v.playerId?`/players/${v.playerId}`:void 0,Ae=!!d&&!A&&(a==="reset"||f.length>=6)&&(a!=="register"||w.trim().length>0);return l.jsxs(l.Fragment,{children:[l.jsx(qF,{children:l.jsxs(KF,{children:[l.jsxs(QF,{to:"/","aria-label":"Futsal League — на головну",children:[l.jsx("img",{src:"/futsal-league/favicon-64.png",alt:""}),"Futsal League"]}),l.jsx(YF,{"aria-label":"Основна навігація",children:G.map(V=>l.jsx(JF,{to:V.path,$active:C(V.path),"aria-current":C(V.path)?"page":void 0,children:V.label},V.path))}),l.jsxs(XF,{children:[!e&&l.jsx(ZF,{role:"status",children:"Офлайн"}),_&&I?l.jsxs(l.Fragment,{children:[!j&&!(v!=null&&v.playerId)&&l.jsx(s3,{title:"Попросіть адміністратора пов'язати акаунт з вашим гравцем",children:"Очікує прив'язки"}),l.jsxs(n3,{to:He??"#",onClick:V=>!He&&V.preventDefault(),title:I.email??"",children:[l.jsx(t3,{children:ue[0]}),l.jsx("span",{children:ue})]}),l.jsx(r3,{onClick:ve,children:"Вийти"})]}):l.jsx(e3,{onClick:$e,children:"Увійти"})]})]})}),l.jsxs(i3,{"aria-label":"Основна навігація",children:[l.jsxs($d,{to:"/",$active:C("/"),"aria-current":C("/")?"page":void 0,children:[l.jsx(MF,{}),"Ігрові дні"]}),l.jsxs($d,{to:"/players",$active:C("/players"),"aria-current":C("/players")?"page":void 0,children:[l.jsx(VF,{}),"Гравці"]}),l.jsxs($d,{to:"/stats",$active:C("/stats"),"aria-current":C("/stats")?"page":void 0,children:[l.jsx(OF,{}),"Статистика"]}),l.jsxs($d,{to:"/records",$active:C("/records"),"aria-current":C("/records")?"page":void 0,children:[l.jsx(LF,{}),"Рекорди"]}),l.jsxs(o3,{$active:se||r,onClick:()=>s(!0),"aria-haspopup":"dialog",children:[l.jsx(FF,{}),"Ще"]})]}),r&&l.jsx(gE,{onClick:()=>s(!1),children:l.jsxs(yE,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Ще",children:[l.jsxs(xE,{children:[l.jsx("h2",{children:"Ще"}),l.jsx(vE,{onClick:()=>s(!1),"aria-label":"Закрити",children:l.jsx(mE,{})})]}),l.jsxs(tc,{to:"/teams",children:[l.jsx(zF,{})," Команди"]}),l.jsxs(tc,{to:"/duos",children:[l.jsx(UF,{})," Дуети"]}),l.jsxs(tc,{to:"/predictions",children:[l.jsx(HF,{})," Прогнози"]}),j&&l.jsxs(tc,{to:"/admin",children:[l.jsx(BF,{})," Адміністрування"]}),He&&l.jsxs(tc,{to:He,children:[l.jsx(pE,{})," Мій профіль"]}),n&&l.jsxs(Xm,{onClick:()=>{s(!1),n()},children:[l.jsx(GF,{})," Встановити застосунок"]}),_?l.jsxs(Xm,{onClick:ve,children:[l.jsx(WF,{})," Вийти (",ue,")"]}):l.jsxs(Xm,{onClick:$e,children:[l.jsx(pE,{})," Увійти або зареєструватися"]})]})}),i&&l.jsx(gE,{$center:!0,onClick:q,children:l.jsxs(yE,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Вхід",children:[l.jsxs(xE,{children:[l.jsx("h2",{children:a==="register"?"Реєстрація":a==="reset"?"Пароль":"Вхід"}),l.jsx(vE,{type:"button",onClick:q,"aria-label":"Закрити",children:l.jsx(mE,{})})]}),a!=="reset"&&l.jsxs(a3,{children:[l.jsx(_E,{type:"button",$active:a==="login",onClick:()=>le("login"),children:"Вхід"}),l.jsx(_E,{type:"button",$active:a==="register",onClick:()=>le("register"),children:"Реєстрація"})]}),l.jsxs(l3,{onSubmit:ee,children:[P&&l.jsx(wE,{$kind:"error",children:P}),R&&l.jsx(wE,{$kind:"info",children:R}),a==="register"&&l.jsxs(Zm,{children:["Імʼя",l.jsx("input",{type:"text",value:w,onChange:V=>y(V.target.value),placeholder:"Як вас звати",maxLength:60,autoComplete:"name",autoFocus:!0})]}),l.jsxs(Zm,{children:["Email",l.jsx("input",{type:"email",value:d,onChange:V=>h(V.target.value),placeholder:"Введіть email",autoFocus:a!=="register",autoComplete:"email"})]}),a!=="reset"&&l.jsxs(Zm,{children:["Пароль",l.jsx("input",{type:"password",value:f,onChange:V=>m(V.target.value),placeholder:a==="register"?"Мінімум 6 символів":"Введіть пароль",autoComplete:a==="register"?"new-password":"current-password"})]}),a==="login"&&l.jsx(u3,{type:"button",onClick:()=>le("reset"),children:"Забули пароль?"}),l.jsx(c3,{type:"submit",disabled:!Ae,children:A?"Зачекайте…":a==="register"?"Створити акаунт":a==="reset"?"Надіслати лист":"Увійти"}),a==="reset"?l.jsx(IE,{type:"button",onClick:()=>le("login"),children:"Назад до входу"}):l.jsxs(l.Fragment,{children:[l.jsx(d3,{children:"або"}),l.jsxs(IE,{type:"button",onClick:ae,disabled:A,children:[l.jsx(h3,{}),"Продовжити з Google"]})]})]})]})})]})},nn=k.div`
  max-width: 1280px;
  margin: 0 auto;
  padding: ${({theme:t})=>t.spacing.xl} 32px ${({theme:t})=>t.spacing.xxl};
  animation: ${wF} 0.35s ease;

  @media (max-width: 600px) {
    padding: ${({theme:t})=>t.spacing.lg} 16px ${({theme:t})=>t.spacing.xl};
  }
`,ye=k.div`
  background: ${({theme:t,$variant:e})=>e==="elevated"?t.colors.surfaceElevated:t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.lg};
  padding: ${({theme:t})=>t.spacing.lg};
  margin-bottom: ${({theme:t})=>t.spacing.md};
  position: relative;
  overflow: hidden;

  @media (max-width: 600px) {
    padding: 16px;
  }
`,m3={primary:mn`
    background: ${({theme:t})=>t.colors.primary};
    color: ${({theme:t})=>t.colors.onPrimary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.primaryHover};
    }
  `,secondary:mn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.text.primary};

    &:hover:not(:disabled) {
      background: ${({theme:t})=>t.colors.secondaryHover};
    }
  `,danger:mn`
    background: ${({theme:t})=>t.colors.secondary};
    color: ${({theme:t})=>t.colors.error};

    &:hover:not(:disabled) {
      background: rgba(255, 138, 122, 0.14);
    }
  `,ghost:mn`
    background: transparent;
    color: ${({theme:t})=>t.colors.text.primary};
    text-decoration: underline;
    text-underline-offset: 4px;
    text-decoration-color: ${({theme:t})=>t.colors.border};

    &:hover:not(:disabled) {
      text-decoration-color: currentColor;
    }
  `},oe=k.button`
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
`,PR=mn`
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
`,ts=k.input`
  ${PR}
`,ln=k.select`
  ${PR}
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
`,It=k.label`
  display: block;
  margin-bottom: ${({theme:t})=>t.spacing.sm};
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,Pt=k.div`
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,_s=k.h1`
  font-size: clamp(40px, 8vw, 88px);
  font-weight: 600;
  font-style: italic;
  line-height: 0.95;
  letter-spacing: -0.02em;
  margin-bottom: ${({theme:t})=>t.spacing.lg};
  color: ${({theme:t})=>t.colors.text.primary};
  overflow-wrap: anywhere;
`,Ne=k.h2`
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
`,CR=k.p`
  font-size: 16px;
  color: ${({theme:t})=>t.colors.text.primary};
  margin-bottom: ${({theme:t})=>t.spacing.md};

  &::before {
    content: '{ ';
  }
  &::after {
    content: ' }';
  }
`,ki=k.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
  margin: 0 -${({theme:t})=>t.spacing.lg};
  padding: 0 ${({theme:t})=>t.spacing.lg};
  scrollbar-width: thin;

  @media (max-width: 600px) {
    margin: 0 -16px;
    padding: 0 16px;
  }
`,Al=k.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 16px;
  font-variant-numeric: tabular-nums;

  @media (max-width: 600px) {
    font-size: 15px;
  }
`,fe=k.th`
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
`,de=k.td`
  padding: 14px 12px;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};
  color: ${({theme:t})=>t.colors.text.primary};
  vertical-align: middle;

  @media (max-width: 600px) {
    padding: 12px 8px;
  }
`,ji=k.tr`
  &:last-child td {
    border-bottom: none;
  }
`;k.div`
  display: flex;
  gap: ${({$gap:t,theme:e})=>t||e.spacing.md};
  justify-content: ${({$justify:t})=>t||"flex-start"};
  align-items: ${({$align:t})=>t||"stretch"};
  flex-wrap: ${({$wrap:t})=>t||"nowrap"};
  flex-direction: ${({$direction:t})=>t||"row"};
`;const vu=k.div`
  display: flex;
  gap: ${({theme:t})=>t.spacing.md};
  align-items: center;

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    gap: ${({theme:t})=>t.spacing.sm};
  }
`,RR=k.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 14px;
  font-weight: 600;
  line-height: 1.1;
  white-space: nowrap;

  ${({$color:t,$variant:e,theme:n})=>e==="outline"?mn`
          background: transparent;
          border: 1px solid ${n.colors.border};
          color: ${t||n.colors.text.primary};
        `:t?mn`
            background: ${t};
            color: ${n.colors.onPrimary};
          `:mn`
            background: ${n.colors.secondary};
            color: ${n.colors.text.primary};
          `}
`;k.span`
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
`;const Gt=k.div`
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
`,xn=k.div`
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
`,Di=k.div`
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
`;k.div`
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
`;k.button`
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
`;k.hr`
  border: none;
  height: 1px;
  background: ${({theme:t})=>t.colors.border};
  margin: ${({theme:t})=>t.spacing.lg} 0;
`;const R0=3,k0=2,Wr=3,j0=t=>t.matches.length<Wr&&!t.finishedAt,D0=(t,e=new Date().toISOString().slice(0,10))=>t.date>=e&&j0(t)&&t.playerTeamAssignments.length>0,kR=(t,e=new Date().toISOString().slice(0,10))=>t.matches.length>0&&(!!t.finishedAt||t.date<e),g3=(t,e)=>{const n=A0(t,e).filter(s=>s.matchesPlayed>0);if(n.length===0)return[];const[r]=n;return n.filter(s=>s.points===r.points&&s.goalDifference===r.goalDifference&&s.goalsFor===r.goalsFor).map(s=>s.teamId)},y3=t=>{const e=new Map;t.matches.forEach(r=>r.goals.forEach(s=>s.playerId&&e.set(s.playerId,(e.get(s.playerId)??0)+1)));const n=Math.max(0,...e.values());return n>0?[...e.entries()].filter(([,r])=>r===n).map(([r])=>r):[]},jR=(t,e,n)=>{const r=g3(e,n).includes(t.winnerTeamId),s=y3(e),i=t.topScorerId&&s.length>0?s.includes(t.topScorerId):null;return{winnerHit:r,scorerHit:i,points:(r?R0:0)+(i?k0:0)}},DR=(t,e,n)=>{const r=new Map;return[...t].filter(s=>{var i;return kR(s)&&((i=e[s.id])==null?void 0:i.length)}).sort((s,i)=>s.date<i.date?-1:1).forEach(s=>{e[s.id].forEach(i=>{const o=r.get(i.playerId)??{playerId:i.playerId,predictions:0,winnerHits:0,scorerHits:0,points:0,streak:0,bestStreak:0},a=jR(i,s,n);o.predictions++,o.points+=a.points,a.scorerHit&&o.scorerHits++,a.winnerHit?(o.winnerHits++,o.streak++,o.bestStreak=Math.max(o.bestStreak,o.streak)):o.streak=0,r.set(i.playerId,o)})}),[...r.values()].sort((s,i)=>i.points-s.points||i.winnerHits-s.winnerHits||s.predictions-i.predictions)},Ro="#fffce1",yr="#8a8a7c",Hu="#42433d",EE=(t,e)=>{const n=t.replace("#",""),r=parseInt(n.length===3?n.split("").map(s=>s+s).join(""):n,16);return`rgba(${r>>16&255}, ${r>>8&255}, ${r&255}, ${e})`},x3=t=>new Date(t).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"}),Pa=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"long"}),N0=t=>{const e=new Date(t),n=e.toLocaleDateString("uk-UA",{weekday:"long"});return`${n[0].toUpperCase()}${n.slice(1)}, ${e.getFullYear()}`},$0=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},Xy=t=>$0(t,"матч","матчі","матчів"),v3=t=>$0(t,"гравець","гравці","гравців"),_3=t=>$0(t,"ігровий день","ігрові дні","ігрових днів"),NR=k.span`
  width: ${({$size:t=10})=>t}px;
  height: ${({$size:t=10})=>t}px;
  border-radius: 50%;
  background: ${({$color:t})=>t};
  flex-shrink: 0;
`,TE=({team:t,muted:e,reverse:n,size:r=17})=>l.jsxs("span",{style:{display:"inline-flex",alignItems:"center",justifyContent:n?"flex-end":"flex-start",gap:8,fontSize:r,color:e?yr:(t==null?void 0:t.color)??Ro,minWidth:0},children:[n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"}),l.jsx(NR,{$color:(t==null?void 0:t.color)??yr,$size:r<20?10:12}),!n&&l.jsx("span",{style:{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"},children:(t==null?void 0:t.name)??"?"})]}),$R=({a:t,b:e,size:n})=>l.jsxs("span",{style:{fontSize:n||"inherit",fontWeight:600,fontStyle:"italic",letterSpacing:"-0.02em",lineHeight:1,fontVariantNumeric:"tabular-nums",whiteSpace:"nowrap"},children:[l.jsx("span",{style:{color:t<e?yr:Ro},children:t}),l.jsx("span",{style:{color:Hu,padding:"0 6px"},children:":"}),l.jsx("span",{style:{color:e<t?yr:Ro},children:e})]}),w3=k(sn)`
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
    ${({$c1:t})=>EE(t,.32)} 0%,
    #191919 42%,
    #191919 58%,
    ${({$c2:t})=>EE(t,.32)} 100%
  );

  @media (max-width: 600px) {
    gap: 8px;
    padding: 28px 16px;
  }
`,SE=k.span`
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
`,AE=k.span`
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
`,I3=k.span`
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
`,E3=({match:t,team1:e,team2:n,to:r,tag:s="Останній матч",caption:i})=>{var c,d;const o=(e==null?void 0:e.color)??yr,a=(n==null?void 0:n.color)??yr;return l.jsxs(w3,{to:r,$c1:o,$c2:a,"aria-label":`${s}: ${(e==null?void 0:e.name)??"?"} ${t.score1}, ${(n==null?void 0:n.name)??"?"} ${t.score2}`,children:[l.jsxs(SE,{children:[l.jsx(AE,{$color:o,"aria-hidden":"true",children:((c=e==null?void 0:e.name)==null?void 0:c[0])??"?"}),l.jsx("span",{className:"name",children:(e==null?void 0:e.name)??"?"})]}),l.jsxs(I3,{children:[l.jsx("span",{className:"tag",children:s}),l.jsx("span",{className:"score",children:l.jsx($R,{a:t.score1,b:t.score2,size:0})}),l.jsx("span",{className:"when",children:i??x3(t.timestamp)})]}),l.jsxs(SE,{children:[l.jsx(AE,{$color:a,"aria-hidden":"true",children:((d=n==null?void 0:n.name)==null?void 0:d[0])??"?"}),l.jsx("span",{className:"name",children:(n==null?void 0:n.name)??"?"})]})]})},T3=k.div`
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
`,S3=({match:t,team1:e,team2:n,caption:r,onClick:s,children:i})=>l.jsxs(T3,{$clickable:!!s,onClick:s,children:[l.jsxs("div",{className:"line",children:[l.jsx(TE,{team:e,muted:t.score1<t.score2,reverse:!0}),l.jsx("span",{className:"score",children:l.jsx(b3,{a:t.score1,b:t.score2})}),l.jsx(TE,{team:n,muted:t.score2<t.score1})]}),r&&l.jsx("span",{className:"when",children:r}),i]}),A3=k.span`
  font-size: 40px;

  @media (min-width: 768px) {
    font-size: 56px;
  }
`,b3=({a:t,b:e})=>l.jsx(A3,{children:l.jsx($R,{a:t,b:e,size:0})}),P3=k.div`
  display: flex;
  flex-direction: column;
  border-top: 1px solid ${Hu};
`,C3=k(sn)`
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
`,R3=k.span`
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
`,Vf=({value:t,label:e})=>l.jsxs(R3,{children:[l.jsx("b",{children:t}),l.jsx("span",{children:e})]}),k3=({day:t,teams:e})=>{const n=Array.from(new Set([...t.playerTeamAssignments.map(a=>a.teamId),...t.matches.flatMap(a=>[a.team1Id,a.team2Id])])),r=new Map(A0(t,e).map((a,c)=>[a.teamId,a.matchesPlayed>0?c:100+c])),s=e.filter(a=>n.includes(a.id)).sort((a,c)=>(r.get(a.id)??999)-(r.get(c.id)??999)),i=/тест/i.test(t.name),o=!!t.liveMatch;return l.jsxs(C3,{to:`/game-day/${t.id}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("div",{className:"title",children:Pa(t.date)}),l.jsx("div",{className:"sub",children:N0(t.date)})]}),o?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},children:"🔴 Наживо"}):D0(t)?l.jsx("span",{className:"tag",style:{borderStyle:"solid",color:Ro},title:"Прогноз можна зробити до кінця 3-го матчу",children:"Прогноз відкрито"}):i?l.jsx("span",{className:"tag",children:"Тест"}):l.jsx("span",{className:"dots","aria-label":`Місця: ${s.map(a=>a.name).join(", ")}`,children:s.map((a,c)=>l.jsx(NR,{$color:a.color,title:`${c+1}. ${a.name}`},a.id))})]}),l.jsxs("div",{className:"counters",children:[l.jsx(Vf,{value:t.matches.length,label:Xy(t.matches.length)}),l.jsx(Vf,{value:t.playerTeamAssignments.length,label:v3(t.playerTeamAssignments.length)})]})]})},j3=k.table`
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
`,D3=k.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  margin-right: 6px;
  vertical-align: 0;
  background: ${({$color:t})=>t};
`,MR=({stats:t})=>l.jsxs(j3,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{className:"rank",children:"#"}),l.jsx("th",{className:"team",children:"Команда"}),l.jsx("th",{title:"Ігри",children:"І"}),l.jsx("th",{title:"Перемоги",children:"В"}),l.jsx("th",{title:"Нічиї",children:"Н"}),l.jsx("th",{title:"Поразки",children:"П"}),l.jsx("th",{title:"Забиті – пропущені м'ячі",children:"М"}),l.jsx("th",{title:"Різниця м'ячів",children:"РМ"}),l.jsx("th",{title:"Очки",children:"О"})]})}),l.jsx("tbody",{children:t.map((e,n)=>{const r=n===0&&e.matchesPlayed>0;return l.jsxs("tr",{className:r?"leader":void 0,children:[l.jsx("td",{className:"rank",children:r?"👑":n+1}),l.jsxs("td",{className:"team",children:[l.jsx(D3,{$color:e.teamColor}),e.teamName]}),l.jsx("td",{children:e.matchesPlayed}),l.jsx("td",{className:"win",children:e.wins}),l.jsx("td",{children:e.draws}),l.jsx("td",{className:"loss",children:e.losses}),l.jsxs("td",{className:"goals",children:[e.goalsFor,"–",e.goalsAgainst]}),l.jsx("td",{children:e.goalDifference>0?`+${e.goalDifference}`:e.goalDifference}),l.jsx("td",{className:"points",children:e.points})]},e.teamId)})})]}),bE=12,N3=k.section`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    gap: 16px;
    margin-bottom: 56px;
  }
`,$3=k.span`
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
`,M3=k.span`
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
`,V3=k.div`
  position: relative;
  display: flex;
  flex-wrap: wrap;
  gap: 12px;

  > span {
    background: ${({theme:t})=>t.colors.background};
  }
`,O3=k(sn)`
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
`,L3=k(sn)`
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
`,F3=k.section`
  display: flex;
  flex-direction: column;
  gap: 16px;
  margin-bottom: 96px;

  @media (max-width: 600px) {
    margin-bottom: 56px;
  }
`,z3=k.div`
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
`,U3=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 24px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
    gap: 16px;
  }
`,B3=()=>{const{gameDays:t,teams:e,getTeamDayStats:n}=Ht(),{isAdmin:r}=xr(),s=Si(),[i,o]=M.useState(bE),a=y=>e.find(A=>A.id===y),c=M.useMemo(()=>Ri(t).reverse(),[t]),d=t.reduce((y,A)=>y+A.matches.length,0),h=c.find(y=>y.liveMatch),f=[...c].reverse().find(y=>D0(y)),m=c.find(y=>y.matches.length>0),w=m?n(m.id).filter(y=>y.matchesPlayed>0):[];return l.jsxs(nn,{children:[l.jsxs(N3,{children:[l.jsx($3,{"aria-hidden":"true",children:"FUTSAL"}),l.jsx(M3,{as:"h1",children:"Ігрові дні"}),f&&l.jsxs(O3,{to:`/game-day/${f.id}`,children:[l.jsxs("span",{children:[l.jsxs("strong",{children:["Прогноз на ",Pa(f.date)]}),l.jsxs("small",{children:["Хто виграє день і хто заб'є найбільше · відкрито до кінця 3-го матчу (зіграно ",f.matches.length," з 3)"]})]}),l.jsx(Jm,{})]}),m&&w.length>0&&l.jsxs(L3,{to:`/game-day/${m.id}`,"aria-label":`Відкрити ігровий день ${Pa(m.date)}`,children:[l.jsxs("div",{className:"head",children:[l.jsxs("div",{children:[l.jsx("span",{className:"kicker",children:"Останній ігровий день"}),l.jsx("span",{className:"title",children:Pa(m.date)}),l.jsxs("span",{className:"sub",children:[N0(m.date)," · ",m.matches.length," ",Xy(m.matches.length)]})]}),l.jsx("span",{className:"chevron","aria-hidden":"true",children:l.jsx(Jm,{})})]}),l.jsx(MR,{stats:w}),l.jsxs("span",{className:"open",children:["Відкрити день: матчі, голи, MVP",l.jsx(Jm,{size:18})]})]}),(h==null?void 0:h.liveMatch)&&l.jsx(E3,{match:{...h.liveMatch,id:"live",gameDayId:h.id,timestamp:h.liveMatch.startedAt},team1:a(h.liveMatch.team1Id),team2:a(h.liveMatch.team2Id),to:`/game-day/${h.id}/live`,tag:"Наживо",caption:"Матч триває · дивитись"})]}),l.jsxs(F3,{children:[l.jsxs(z3,{children:[l.jsx(CR,{children:"Усі ігрові дні"}),r&&c.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>s("/game-day/new"),children:"Новий ігровий день"})]}),c.length>0&&l.jsxs(V3,{children:[l.jsx(Vf,{value:c.length,label:_3(c.length)}),l.jsx(Vf,{value:d,label:Xy(d)})]}),c.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Перший ігровий день"}),l.jsx("span",{children:r?"Створи день, поділи гравців на манішки і записуй рахунки прямо із залу.":"Ігрових днів ще немає. Щойно адміністратор створить перший, він зʼявиться тут."}),r&&l.jsx(oe,{onClick:()=>s("/game-day/new"),children:"Створити день"})]}):l.jsxs(l.Fragment,{children:[l.jsx(U3,{children:c.slice(0,i).map(y=>l.jsx(k3,{day:y,teams:e},y.id))}),i<c.length&&l.jsxs(oe,{$variant:"secondary",onClick:()=>o(i+bE),style:{alignSelf:"center"},children:["Показати ще (",c.length-i,")"]})]})]})]})},G3=t=>()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296},W3=(t,e,n,r,s={})=>{const{seed:i=1,chemistryWeight:o=50,chemistryMinMatches:a=3,baselineWinRate:c=.4,restarts:d=30}=s,h=e.length;if(h===0)return{assignment:{},strength:{},spread:0};const f=new Map(t.map(S=>[S,n(S)])),m=(S,P)=>{var $;if(!r||o===0)return 0;const R=($=wR(r,S,P))==null?void 0:$.together;return R&&R.matches>=a?cr(R)-c:0},w=S=>{const P=S.map(C=>C.length?C.reduce((G,se)=>G+f.get(se),0)/C.length:0),R=Math.max(...P)-Math.min(...P);if(!r||o===0)return R;const $=S.map(C=>{let G=0;for(let se=0;se<C.length;se++)for(let le=se+1;le<C.length;le++)G+=m(C[se],C[le]);return G});return R+o*(Math.max(...$)-Math.min(...$))},y=G3(i),A=S=>{const P=e.map(()=>[]);return S.forEach((R,$)=>{const C=Math.floor($/h),G=$%h;P[C%2===0?G:h-1-G].push(R)}),P},E=S=>{let P=w(S),R=!0;for(;R;){R=!1;for(let $=0;$<h;$++)for(let C=$+1;C<h;C++)for(let G=0;G<S[$].length;G++)for(let se=0;se<S[C].length;se++){[S[$][G],S[C][se]]=[S[C][se],S[$][G]];const le=w(S);le<P-1e-9?(P=le,R=!0):[S[$][G],S[C][se]]=[S[C][se],S[$][G]]}}return P},I=[...t].sort((S,P)=>f.get(P)-f.get(S)),v=[];for(let S=0;S<d;S++){const P=S===0?I:[...t].sort(($,C)=>f.get(C)+(y()-.5)*120-(f.get($)+(y()-.5)*120)),R=A(P);v.push({teams:R,cost:E(R)})}const _=Math.min(...v.map(S=>S.cost)),j=v.filter(S=>S.cost<=_+8),N=j[Math.floor(y()*j.length)],D={},T={};N.teams.forEach((S,P)=>{T[e[P]]=S.length?Math.round(S.reduce((R,$)=>R+f.get($),0)/S.length):0,S.forEach(R=>D[R]=e[P])});const x=Object.values(T);return{assignment:D,strength:T,spread:Math.max(...x)-Math.min(...x)}},VR=3,OR=t=>{const e=new Set,n=new Map;let r=0;return t.matches.forEach(s=>{const{team1:i,team2:o}=T0(t,s);i.length===0&&e.add(s.team1Id),o.length===0&&e.add(s.team2Id),(i.length===0||o.length===0)&&r++,n.set(s.team1Id,Math.max(n.get(s.team1Id)??0,i.length)),n.set(s.team2Id,Math.max(n.get(s.team2Id)??0,o.length))}),{matches:t.matches.length,incompleteMatches:r,missingTeamIds:Array.from(e),thinTeams:Array.from(n.entries()).filter(([,s])=>s>0&&s<VR).map(([s,i])=>({teamId:s,players:i}))}},LR=t=>t.incompleteMatches===0&&t.thinTeams.length===0,H3=t=>Ri(t).map(e=>({day:e,report:OR(e)})).filter(({report:e})=>e.matches>0&&!LR(e)).sort((e,n)=>n.report.incompleteMatches-e.report.incompleteMatches||(e.day.date<n.day.date?1:-1)),q3=(t,e)=>Ri(t).reverse().find(n=>n.id!==e&&n.playerTeamAssignments.length>0),K3=zn`
  from { opacity: 0; transform: translateX(-10px); }
  to { opacity: 1; transform: translateX(0); }
`,Q3=k.div`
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
`,Y3=k.div`
  margin-top: ${({theme:t})=>t.spacing.xl};
`,J3=k.div`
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
`,X3=k.span`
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
`,PE=k.p`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
  padding: ${({theme:t})=>t.spacing.md};
  text-align: center;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  border: 1px dashed ${({theme:t})=>t.colors.border};
`,eg=k.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 13px;
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 6px;
`,Z3=k.div`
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
`,ez=k.div`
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
`,tz=k.div`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px dashed ${({theme:t})=>t.colors.primary};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  padding: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,nz=k.div`
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  margin-bottom: 4px;
`,CE=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin: 8px 0 12px;
`,RE=k.button`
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
`,rz=k.span`
  margin-left: auto;
  font-size: 12px;
  font-weight: 500;
  opacity: 0.85;
`,sz=k(ye)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
`,kE=()=>{const{id:t}=rp(),{players:e,teams:n,gameDays:r,addGameDay:s,updateGameDay:i,getGameDay:o,elo:a,chemistry:c,getPlayerStats:d}=Ht(),{isAdmin:h,isLoading:f}=xr(),m=Si(),w=!!t,y=t?o(t):void 0;M.useEffect(()=>{!f&&!h&&m("/")},[h,f,m]);const[A,E]=M.useState(""),[I,v]=M.useState(new Date().toISOString().split("T")[0]),[_,j]=M.useState([]);M.useEffect(()=>{w&&y&&(E(y.name),v(y.date),j(y.playerTeamAssignments.map(Q=>({playerId:Q.playerId,teamId:Q.teamId}))))},[w,y]);const N=Q=>{var z;return((z=a.ratings[Q])==null?void 0:z.rating)??Wn},D=!y||y.matches.length===0,[T,x]=M.useState(new Set),[S,P]=M.useState([]),[R,$]=M.useState(1);M.useEffect(()=>{y&&x(new Set(y.playerTeamAssignments.map(Q=>Q.playerId)))},[y]),M.useEffect(()=>{S.length===0&&n.length>0&&P(n.map(Q=>Q.id))},[n,S.length]);const C=(Q,z)=>{const W=new Set(Q);return W.has(z)?W.delete(z):W.add(z),W},G=Q=>{if(T.size<S.length){alert("Гравців менше, ніж команд");return}const{assignment:z}=W3(Array.from(T),S,N,c,{seed:Q,baselineWinRate:yR(d())});$(Q),j(Object.entries(z).map(([W,ge])=>({playerId:W,teamId:ge})))},se=[...e].sort((Q,z)=>N(z.id)-N(Q.id)),le=new Set(_.map(Q=>Q.playerId)),$e=()=>{if(n.length===0)return;const Q=e.find(z=>!le.has(z.id));if(!Q){alert("Всі гравці вже додані");return}j([..._,{playerId:Q.id,teamId:n[0].id}])},q=Q=>{j(_.filter((z,W)=>W!==Q))},ee=(Q,z)=>{if(_.some((Ge,jt)=>jt!==Q&&Ge.playerId===z)){alert("Цей гравець вже доданий до іншої команди");return}const ge=[..._];ge[Q].playerId=z,j(ge)},ae=(Q,z)=>{const W=[..._];W[Q].teamId=z,j(W)},ve=async Q=>{if(Q.preventDefault(),!A.trim()){alert("Будь ласка, введіть назву ігрового дня");return}if(w&&t)await i(t,{name:A.trim(),date:I,playerTeamAssignments:_.map(z=>({playerId:z.playerId,teamId:z.teamId}))}),m(`/game-day/${t}`);else{const z=await s({name:A.trim(),date:I,playerTeamAssignments:_.map(W=>({playerId:W.playerId,teamId:W.teamId})),matches:[],isActive:!1});m(`/game-day/${z.id}`)}},ue=q3(r,t),He=()=>{if(!ue||_.length>0&&!window.confirm(`Замінити поточний склад складом з «${ue.name}»?`))return;const Q=new Set(e.map(W=>W.id)),z=ue.playerTeamAssignments.filter(W=>Q.has(W.playerId)).map(W=>{var ge;return{playerId:W.playerId,teamId:(ge=W.transfers)!=null&&ge.length?W.transfers[0].fromTeamId:W.teamId}});j(z),x(new Set(z.map(W=>W.playerId)))},Ae=n.map(Q=>({team:Q,size:_.filter(z=>z.teamId===Q.id).length})),Be=Ae.filter(Q=>Q.size>0),V=_.length===0?[]:[...Ae.filter(Q=>Q.size===0&&Be.length>=2).map(Q=>`«${Q.team.name}» без гравців — якщо ця команда гратиме, додайте її склад`),...Ae.filter(Q=>Q.size>0&&Q.size<VR).map(Q=>`У «${Q.team.name}» лише ${Q.size} ${Q.size===1?"гравець":"гравці"}`)],he=n.map(Q=>({team:Q,players:_.map((z,W)=>({...z,index:W})).filter(z=>z.teamId===Q.id)})),_e=e.length-le.size,ft=e.length>0?_.length/e.length*100:0;return l.jsxs(nn,{children:[l.jsx(Di,{children:l.jsx(_s,{style:{margin:0},children:w?"Склад і назва":"Новий ігровий день"})}),l.jsx(sz,{children:l.jsxs("form",{onSubmit:ve,children:[l.jsxs(Pt,{children:[l.jsx(It,{children:"Назва"}),l.jsx(ts,{type:"text",value:A,onChange:Q=>E(Q.target.value),placeholder:"Наприклад: Гра 15 грудня",autoFocus:!0})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Дата"}),l.jsx(ts,{type:"date",value:I,onChange:Q=>v(Q.target.value)})]}),l.jsx(Pt,{children:l.jsxs(vu,{children:[l.jsxs("div",{style:{flex:1},children:[l.jsx(It,{style:{margin:0},children:"👥 Гравці та команди"}),l.jsxs(eg,{children:["Додано: ",_.length," з ",e.length," гравців"]}),l.jsx(Z3,{$percentage:ft})]}),l.jsxs(xn,{children:[ue&&l.jsx(oe,{type:"button",$variant:"secondary",onClick:He,title:`Скопіювати склад з «${ue.name}»`,children:"↺ Як минулого разу"}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:$e,disabled:_e===0,children:"+ Додати гравця"})]})]})}),D&&e.length>0&&n.length>=2&&l.jsxs(tz,{children:[l.jsx(nz,{children:"⚖️ Автоподіл за рейтингом"}),l.jsx(eg,{style:{margin:0},children:"Відмітьте, хто прийшов: команди підберуться рівні за силою, а найсильніші дуети розведуться по різних командах."}),l.jsx(CE,{children:se.map(Q=>l.jsxs(RE,{type:"button",$active:T.has(Q.id),onClick:()=>x(C(T,Q.id)),children:[T.has(Q.id)?"✓ ":"",Q.name,l.jsx("small",{children:N(Q.id)})]},Q.id))}),l.jsx(eg,{style:{margin:0},children:"Команди:"}),l.jsx(CE,{children:n.map(Q=>l.jsx(RE,{type:"button",$color:Q.color,$active:S.includes(Q.id),onClick:()=>{const z=S.includes(Q.id)?S.filter(W=>W!==Q.id):n.filter(W=>W.id===Q.id||S.includes(W.id)).map(W=>W.id);z.length>=2&&P(z)},children:Q.name},Q.id))}),l.jsxs(xn,{children:[l.jsxs(oe,{type:"button",onClick:()=>G(R),disabled:T.size<2,children:["⚖️ Розподілити (",T.size,")"]}),l.jsx(oe,{type:"button",$variant:"secondary",onClick:()=>G(R+1),disabled:T.size<2||_.length===0,children:"🔀 Інший варіант"})]})]}),e.length===0&&l.jsx(PE,{children:'⚠️ Спочатку додайте гравців у розділі "Гравці"'}),he.map(({team:Q,players:z})=>l.jsxs(Y3,{children:[l.jsxs(J3,{$color:Q.color,children:[Q.name,l.jsx(X3,{children:z.length}),z.length>0&&l.jsxs(rz,{title:"Середній рейтинг гравців команди",children:["⭐ сер. ",Math.round(z.reduce((W,ge)=>W+N(ge.playerId),0)/z.length)]})]}),z.length===0?l.jsx(PE,{children:"Немає гравців у цій команді"}):z.map(W=>l.jsxs(Q3,{children:[l.jsx(ln,{value:W.playerId,onChange:ge=>ee(W.index,ge.target.value),style:{flex:2},children:e.map(ge=>{const Ge=le.has(ge.id)&&ge.id!==W.playerId;return l.jsxs("option",{value:ge.id,disabled:Ge,children:[ge.name,Ge?" (вже додано)":""]},ge.id)})}),l.jsx(ln,{value:W.teamId,onChange:ge=>ae(W.index,ge.target.value),style:{flex:1},children:n.map(ge=>l.jsx("option",{value:ge.id,children:ge.name},ge.id))}),l.jsx(oe,{type:"button",$variant:"danger",$size:"sm",onClick:()=>q(W.index),children:"✕"})]},W.index))]},Q.id)),V.length>0&&l.jsxs(ez,{role:"status",children:[l.jsx("strong",{children:"⚠️ Неповний склад"}),l.jsx("ul",{children:V.map(Q=>l.jsx("li",{children:Q},Q))}),l.jsx("span",{children:"Рейтинг і статистика дуетів рахуються лише для записаних гравців, тому вносьте всіх, хто грав."})]}),l.jsxs(xn,{style:{marginTop:"32px",paddingTop:"24px",borderTop:"1px solid var(--border, #42433d)"},children:[l.jsx(oe,{type:"submit",children:w?"Зберегти зміни":"Створити ігровий день"}),l.jsx(oe,{type:"button",$variant:"ghost",onClick:()=>m(w?`/game-day/${t}`:"/"),children:"Скасувати"})]})]})})]})},iz=1080,oz=1350,az=k.div`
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
`,lz=k.div`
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
`,pc=k.div`
  background: #191919;
  border: 1px solid #42433d;
  border-radius: 28px;
  padding: 28px 32px;
`,Md=k.div`
  font-size: 22px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: #8a8a7c;
  margin-bottom: 16px;
`,jE=k.div`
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
`,cz=k.span`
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
`,uz=k.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
`,tg=k.div`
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
`,dz=k(pc)`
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
`,hz=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
`,fz=k.span`
  white-space: nowrap;
  font-size: 24px;
  font-weight: 600;
  padding: 10px 18px;
  border-radius: 999px;
  background: #151c24;
  border: 1px solid #42433d;
`,pz=k.div`
  margin-top: auto;
  font-size: 20px;
  color: #8a8a7c;
  text-align: center;
`,FR=M.forwardRef(({gameDay:t,standings:e,dayStats:n,achievements:r,players:s},i)=>{const o=f=>{var m;return((m=s.find(w=>w.id===f))==null?void 0:m.name)??"?"},a=n.filter(f=>f.goals>0).sort((f,m)=>m.goals-f.goals||m.assists-f.assists).slice(0,5),c=n.filter(f=>f.assists>0).sort((f,m)=>m.assists-f.assists).slice(0,5),d=t.mvpPlayerId?n.find(f=>f.playerId===t.mvpPlayerId):void 0,h=e.filter(f=>f.matchesPlayed>0);return l.jsxs(az,{ref:i,children:[l.jsxs(lz,{children:[l.jsxs("div",{children:[l.jsx("div",{className:"brand",children:"⚽ Futsal League"}),l.jsx("div",{className:"title",children:t.name}),l.jsx("div",{className:"date",children:new Date(t.date).toLocaleDateString("uk-UA",{weekday:"long",day:"numeric",month:"long",year:"numeric"})})]}),l.jsxs("div",{className:"matches",children:[l.jsx("b",{children:t.matches.length}),"матчів"]})]}),l.jsxs(pc,{children:[l.jsx(Md,{children:"🏆 Таблиця дня"}),l.jsxs(jE,{$first:!1,style:{fontSize:20,color:"#8a8a7c",padding:"0 0 8px"},children:[l.jsx("span",{}),l.jsx("span",{}),l.jsx("span",{className:"num",style:{fontSize:20},children:"І"}),l.jsx("span",{className:"num",style:{fontSize:20},children:"В-Н-П"}),l.jsx("span",{className:"pts",style:{fontSize:20},children:"О"})]}),h.map((f,m)=>l.jsxs(jE,{$first:m===0,children:[l.jsx("span",{children:m===0?"🥇":m===1?"🥈":m===2?"🥉":m+1}),l.jsx(cz,{$color:f.teamColor,children:f.teamName}),l.jsx("span",{className:"num",children:f.matchesPlayed}),l.jsxs("span",{className:"num",children:[f.wins,"-",f.draws,"-",f.losses]}),l.jsx("span",{className:"pts",children:f.points})]},f.teamId))]}),t.mvpPlayerId&&l.jsxs(dz,{children:[l.jsx("div",{className:"medal",children:"🏅"}),l.jsxs("div",{children:[l.jsx("div",{className:"label",children:"MVP дня"}),l.jsx("div",{className:"name",children:o(t.mvpPlayerId)}),d&&l.jsxs("div",{className:"meta",children:["⚽ ",d.goals," · 🅰️ ",d.assists," · ",d.wins,"В ",d.draws,"Н ",d.losses,"П"]})]})]}),l.jsxs(uz,{style:c.length===0?{gridTemplateColumns:"1fr"}:void 0,children:[l.jsxs(pc,{children:[l.jsx(Md,{children:"⚽ Бомбардири"}),a.length===0&&l.jsx(tg,{style:{color:"#8a8a7c"},children:"—"}),a.map(f=>l.jsxs(tg,{children:[l.jsx("span",{children:o(f.playerId)}),l.jsx("b",{children:f.goals})]},f.playerId))]}),c.length>0&&l.jsxs(pc,{children:[l.jsx(Md,{children:"🅰️ Асистенти"}),c.map(f=>l.jsxs(tg,{children:[l.jsx("span",{children:o(f.playerId)}),l.jsx("b",{children:f.assists})]},f.playerId))]})]}),r.length>0&&l.jsxs(pc,{children:[l.jsx(Md,{children:"🎖️ Досягнення дня"}),l.jsx(hz,{children:r.slice(0,8).map((f,m)=>l.jsxs(fz,{children:[$f[f.achievementId].icon," ",$f[f.achievementId].title," — ",o(f.playerId)]},m))})]}),l.jsx(pz,{children:`${window.location.host}/futsal-league/`.replace(/\/$/,"")})]})});FR.displayName="ShareCard";const mz=k(sn)`
  color: inherit;
  text-decoration: none;
  font-weight: 600;

  &:hover {
    color: ${({theme:t})=>t.colors.primary};
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,jr=({playerId:t,children:e})=>l.jsx(mz,{to:`/players/${t}`,children:e}),al=({name:t,align:e="start"})=>{const n=t.trim(),r=n.indexOf(" ");return r<0?l.jsx(l.Fragment,{children:n}):l.jsxs("span",{style:{display:"inline-flex",flexDirection:"column",alignItems:`flex-${e}`,lineHeight:1.15},children:[l.jsx("span",{children:n.slice(0,r)}),l.jsx("span",{children:n.slice(r+1)})]})},zR="2026-11-25",M0=(t,e)=>({uid:t,playerId:e.playerId,winnerTeamId:e.winnerTeamId,topScorerId:e.topScorerId||void 0,updatedAt:e.updatedAt instanceof Oe?e.updatedAt.toMillis():void 0}),ng=(t,e)=>et(Re,"gameDays",t,"predictions",e),gz=t=>{const{user:e,profile:n}=xr(),[r,s]=M.useState(null),[i,o]=M.useState(!1);return M.useEffect(()=>{if(s(null),o(!1),!t||!e){o(!0);return}return kr(ng(t,e.uid),d=>{s(d.exists()?M0(d.id,d.data()):null),o(!0)},()=>o(!0))},[t,e]),{prediction:r,loaded:i,save:(d,h)=>!t||!e||!(n!=null&&n.playerId)?Promise.resolve():ar(ng(t,e.uid),{playerId:n.playerId,winnerTeamId:d,...h?{topScorerId:h}:{},updatedAt:EL()}),remove:()=>t&&e?ya(ng(t,e.uid)):Promise.resolve(),canPredict:!!(n!=null&&n.playerId)}},yz=t=>{const[e,n]=M.useState([]),r=!!t&&!j0(t)&&t.date>=zR;return M.useEffect(()=>{if(n([]),!(!t||!r))return kr(Ys(Re,"gameDays",t.id,"predictions"),s=>n(s.docs.map(i=>M0(i.id,i.data()))),()=>n([]))},[t==null?void 0:t.id,r]),e},UR=t=>{const[e,n]=M.useState({}),[r,s]=M.useState(!0),i=t.filter(o=>o.date>=zR&&!j0(o)).map(o=>o.id).sort().join(",");return M.useEffect(()=>{let o=!1;const a=i?i.split(","):[];return s(!0),Promise.all(a.map(async c=>{try{const d=await uL(Ys(Re,"gameDays",c,"predictions"));return[c,d.docs.map(h=>M0(h.id,h.data()))]}catch{return[c,[]]}})).then(c=>{o||(n(Object.fromEntries(c)),s(!1))}),()=>{o=!0}},[i]),{byDay:e,loading:r}},xz=k.div`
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
`,BR=({played:t})=>{const e=Math.max(0,Wr-t),n=e>0;return l.jsxs(xz,{$open:n,role:"status",children:[l.jsxs("span",{className:"head",children:[l.jsx("span",{className:"dot","aria-hidden":"true"}),n?`Прогнози відкриті · ще ${e} ${e===1?"матч":"матчі"} до закриття`:`Прогнози закрито після ${Wr}-го матчу`]}),l.jsx("span",{className:"steps","aria-hidden":"true",children:Array.from({length:Wr},(r,s)=>l.jsx("span",{className:s<t?"step done":"step"},s))}),l.jsx("span",{className:"note",children:n?`Прогноз можна зробити або змінити, доки не записано ${Wr}-й матч дня (зараз ${t} з ${Wr}).`:"Змінити прогноз уже не можна. Очки зʼявляться, щойно адмін завершить ігровий день (або автоматично наступного дня)."})]})},V0=k.p`
  font-size: 14px;
  line-height: 1.4;
  color: ${({theme:t})=>t.colors.text.secondary};
`,DE=k.p`
  font-size: 16px;
  font-weight: 600;
  margin: 20px 0 10px;
`,vz=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(96px, 1fr));
  gap: 8px;
`,_z=k.button`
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
`,rg=k.p`
  margin-top: 14px;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};

  strong {
    color: ${({theme:t})=>t.colors.text.primary};
  }
`,wz=k.div`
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
`,Iz=k.div`
  display: flex;
  height: 8px;
  border-radius: 4px;
  overflow: hidden;
  gap: 2px;
  margin: 8px 0 4px;
`,Ez=(t,e,n)=>n.map(r=>({team:r,players:t.playerTeamAssignments.filter(s=>s.teamId===r.id).map(s=>e.find(i=>i.id===s.playerId)).filter(s=>!!s).sort((s,i)=>s.name.localeCompare(i.name,"uk"))})).filter(r=>r.players.length>0),Tz=({day:t,teams:e,players:n})=>{var y,A;const{isAuthenticated:r}=xr(),{prediction:s,loaded:i,save:o,canPredict:a}=gz(t.id),[c,d]=M.useState(null),h=Ez(t,n,e),f=h.map(E=>E.team),m=t.matches.length,w=(E,I)=>{d(null),o(E,I).catch(()=>d("Не вдалося зберегти. Можливо, прогнози вже закрито (зіграно 3 матчі)."))};return l.jsxs(ye,{children:[l.jsx(Ne,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(V0,{style:{marginBottom:12},children:[R0," очки за переможця дня, ",k0," за бомбардира."]}),l.jsx(BR,{played:m}),r?a?i?l.jsxs(l.Fragment,{children:[l.jsx(DE,{children:"Хто виграє день?"}),l.jsx(vz,{role:"radiogroup","aria-label":"Переможець дня",children:f.map(E=>{var v;const I=((v=h.find(_=>_.team.id===E.id))==null?void 0:v.players.length)??0;return l.jsxs(_z,{role:"radio","aria-checked":(s==null?void 0:s.winnerTeamId)===E.id,$color:E.color,$active:(s==null?void 0:s.winnerTeamId)===E.id,onClick:()=>w(E.id,s==null?void 0:s.topScorerId),children:[E.name,l.jsxs("small",{children:[I," гравців"]})]},E.id)})}),l.jsx(DE,{children:"Бомбардир дня"}),l.jsxs(ln,{"aria-label":"Бомбардир дня",value:(s==null?void 0:s.topScorerId)??"",disabled:!s,onChange:E=>s&&w(s.winnerTeamId,E.target.value||void 0),children:[l.jsx("option",{value:"",children:s?"— не вибрано —":"Спершу обери переможця"}),h.map(E=>l.jsx("optgroup",{label:E.team.name,children:E.players.map(I=>l.jsx("option",{value:I.id,children:I.name},I.id))},E.team.id))]}),l.jsx(rg,{role:"status",children:c??(s?l.jsxs(l.Fragment,{children:["Твій прогноз: ",l.jsx("strong",{children:(y=e.find(E=>E.id===s.winnerTeamId))==null?void 0:y.name}),s.topScorerId&&l.jsxs(l.Fragment,{children:[" ","· бомбардир ",l.jsx("strong",{children:(A=n.find(E=>E.id===s.topScorerId))==null?void 0:A.name})]}),". Чужі прогнози відкриються після ",Wr,"-го матчу."]}):"Ти ще не зробив прогноз.")})]}):null:l.jsx(rg,{children:"Прогнози роблять гравці ліги: попроси адміністратора привʼязати твій акаунт до гравця."}):l.jsx(rg,{children:"Увійди в акаунт (кнопка «Увійти» вгорі), щоб зробити прогноз."})]})},Sz=({day:t,teams:e,players:n})=>{const r=yz(t);if(r.length===0)return null;const s=kR(t),i=d=>{var h;return((h=n.find(f=>f.id===d))==null?void 0:h.name)??"?"},o=d=>e.find(h=>h.id===d),a=r.map(d=>({p:d,s:jR(d,t,e)})).sort((d,h)=>h.s.points-d.s.points||i(d.p.playerId).localeCompare(i(h.p.playerId),"uk")),c=e.map(d=>({t:d,n:r.filter(h=>h.winnerTeamId===d.id).length})).filter(d=>d.n>0).sort((d,h)=>h.n-d.n);return l.jsxs(ye,{children:[l.jsxs(Ne,{style:{marginBottom:6},children:["Прогнози (",r.length,")"]}),!s&&l.jsx(BR,{played:t.matches.length}),l.jsx(Iz,{"aria-hidden":"true",children:c.map(d=>l.jsx("span",{style:{flex:d.n,background:d.t.color}},d.t.id))}),l.jsx(V0,{children:c.map(d=>`${d.t.name} ${d.n}`).join(" · ")}),l.jsx("div",{style:{marginTop:8},children:a.map(({p:d,s:h})=>{var f,m;return l.jsxs(wz,{children:[l.jsx(sn,{to:`/players/${d.playerId}`,style:{color:"inherit",textDecoration:"none",fontWeight:600},children:l.jsx(al,{name:i(d.playerId)})}),l.jsxs("span",{className:"picks",children:[l.jsxs("span",{className:s&&!h.winnerHit?"miss":void 0,style:{color:(f=o(d.winnerTeamId))==null?void 0:f.color},children:["● ",((m=o(d.winnerTeamId))==null?void 0:m.name)??"?"]}),d.topScorerId&&l.jsxs("span",{className:s&&h.scorerHit===!1?"miss":void 0,children:["⚽ ",i(d.topScorerId)]})]}),l.jsx("span",{className:"points",children:s?`+${h.points}`:"—"})]},d.uid)})})]})},Az=()=>l.jsxs(ye,{children:[l.jsx(Ne,{style:{marginBottom:6},children:"Прогноз дня"}),l.jsxs(V0,{children:["Прогнози відкриються, щойно адміністратор сформує команди на цей день, і будуть відкриті до кінця"," ",Wr,"-го матчу."]})]});function bz(t,e){if(t.match(/^[a-z]+:\/\//i))return t;if(t.match(/^\/\//))return window.location.protocol+t;if(t.match(/^[a-z]+:/i))return t;const n=document.implementation.createHTMLDocument(),r=n.createElement("base"),s=n.createElement("a");return n.head.appendChild(r),n.body.appendChild(s),e&&(r.href=e),s.href=t,s.href}const Pz=(()=>{let t=0;const e=()=>`0000${(Math.random()*36**4<<0).toString(36)}`.slice(-4);return()=>(t+=1,`u${e()}${t}`)})();function ns(t){const e=[];for(let n=0,r=t.length;n<r;n++)e.push(t[n]);return e}function Of(t,e){const r=(t.ownerDocument.defaultView||window).getComputedStyle(t).getPropertyValue(e);return r?parseFloat(r.replace("px","")):0}function Cz(t){const e=Of(t,"border-left-width"),n=Of(t,"border-right-width");return t.clientWidth+e+n}function Rz(t){const e=Of(t,"border-top-width"),n=Of(t,"border-bottom-width");return t.clientHeight+e+n}function GR(t,e={}){const n=e.width||Cz(t),r=e.height||Rz(t);return{width:n,height:r}}function kz(){let t,e;try{e=process}catch{}const n=e&&e.env?e.env.devicePixelRatio:null;return n&&(t=parseInt(n,10),Number.isNaN(t)&&(t=1)),t||window.devicePixelRatio||1}const An=16384;function jz(t){(t.width>An||t.height>An)&&(t.width>An&&t.height>An?t.width>t.height?(t.height*=An/t.width,t.width=An):(t.width*=An/t.height,t.height=An):t.width>An?(t.height*=An/t.width,t.width=An):(t.width*=An/t.height,t.height=An))}function Dz(t,e={}){return t.toBlob?new Promise(n=>{t.toBlob(n,e.type?e.type:"image/png",e.quality?e.quality:1)}):new Promise(n=>{const r=window.atob(t.toDataURL(e.type?e.type:void 0,e.quality?e.quality:void 0).split(",")[1]),s=r.length,i=new Uint8Array(s);for(let o=0;o<s;o+=1)i[o]=r.charCodeAt(o);n(new Blob([i],{type:e.type?e.type:"image/png"}))})}function Lf(t){return new Promise((e,n)=>{const r=new Image;r.decode=()=>e(r),r.onload=()=>e(r),r.onerror=n,r.crossOrigin="anonymous",r.decoding="async",r.src=t})}async function Nz(t){return Promise.resolve().then(()=>new XMLSerializer().serializeToString(t)).then(encodeURIComponent).then(e=>`data:image/svg+xml;charset=utf-8,${e}`)}async function $z(t,e,n){const r="http://www.w3.org/2000/svg",s=document.createElementNS(r,"svg"),i=document.createElementNS(r,"foreignObject");return s.setAttribute("width",`${e}`),s.setAttribute("height",`${n}`),s.setAttribute("viewBox",`0 0 ${e} ${n}`),i.setAttribute("width","100%"),i.setAttribute("height","100%"),i.setAttribute("x","0"),i.setAttribute("y","0"),i.setAttribute("externalResourcesRequired","true"),s.appendChild(i),i.appendChild(t),Nz(s)}const In=(t,e)=>{if(t instanceof e)return!0;const n=Object.getPrototypeOf(t);return n===null?!1:n.constructor.name===e.name||In(n,e)};function Mz(t){const e=t.getPropertyValue("content");return`${t.cssText} content: '${e.replace(/'|"/g,"")}';`}function Vz(t){return ns(t).map(e=>{const n=t.getPropertyValue(e),r=t.getPropertyPriority(e);return`${e}: ${n}${r?" !important":""};`}).join(" ")}function Oz(t,e,n){const r=`.${t}:${e}`,s=n.cssText?Mz(n):Vz(n);return document.createTextNode(`${r}{${s}}`)}function NE(t,e,n){const r=window.getComputedStyle(t,n),s=r.getPropertyValue("content");if(s===""||s==="none")return;const i=Pz();try{e.className=`${e.className} ${i}`}catch{return}const o=document.createElement("style");o.appendChild(Oz(i,n,r)),e.appendChild(o)}function Lz(t,e){NE(t,e,":before"),NE(t,e,":after")}const $E="application/font-woff",ME="image/jpeg",Fz={woff:$E,woff2:$E,ttf:"application/font-truetype",eot:"application/vnd.ms-fontobject",png:"image/png",jpg:ME,jpeg:ME,gif:"image/gif",tiff:"image/tiff",svg:"image/svg+xml",webp:"image/webp"};function zz(t){const e=/\.([^./]*?)$/g.exec(t);return e?e[1]:""}function O0(t){const e=zz(t).toLowerCase();return Fz[e]||""}function Uz(t){return t.split(/,/)[1]}function Zy(t){return t.search(/^(data:)/)!==-1}function Bz(t,e){return`data:${e};base64,${t}`}async function WR(t,e,n){const r=await fetch(t,e);if(r.status===404)throw new Error(`Resource "${r.url}" not found`);const s=await r.blob();return new Promise((i,o)=>{const a=new FileReader;a.onerror=o,a.onloadend=()=>{try{i(n({res:r,result:a.result}))}catch(c){o(c)}},a.readAsDataURL(s)})}const sg={};function Gz(t,e,n){let r=t.replace(/\?.*/,"");return n&&(r=t),/ttf|otf|eot|woff2?/i.test(r)&&(r=r.replace(/.*\//,"")),e?`[${e}]${r}`:r}async function L0(t,e,n){const r=Gz(t,e,n.includeQueryParams);if(sg[r]!=null)return sg[r];n.cacheBust&&(t+=(/\?/.test(t)?"&":"?")+new Date().getTime());let s;try{const i=await WR(t,n.fetchRequestInit,({res:o,result:a})=>(e||(e=o.headers.get("Content-Type")||""),Uz(a)));s=Bz(i,e)}catch(i){s=n.imagePlaceholder||"";let o=`Failed to fetch resource: ${t}`;i&&(o=typeof i=="string"?i:i.message),o&&console.warn(o)}return sg[r]=s,s}async function Wz(t){const e=t.toDataURL();return e==="data:,"?t.cloneNode(!1):Lf(e)}async function Hz(t,e){if(t.currentSrc){const i=document.createElement("canvas"),o=i.getContext("2d");i.width=t.clientWidth,i.height=t.clientHeight,o==null||o.drawImage(t,0,0,i.width,i.height);const a=i.toDataURL();return Lf(a)}const n=t.poster,r=O0(n),s=await L0(n,r,e);return Lf(s)}async function qz(t){var e;try{if(!((e=t==null?void 0:t.contentDocument)===null||e===void 0)&&e.body)return await $p(t.contentDocument.body,{},!0)}catch{}return t.cloneNode(!1)}async function Kz(t,e){return In(t,HTMLCanvasElement)?Wz(t):In(t,HTMLVideoElement)?Hz(t,e):In(t,HTMLIFrameElement)?qz(t):t.cloneNode(!1)}const Qz=t=>t.tagName!=null&&t.tagName.toUpperCase()==="SLOT";async function Yz(t,e,n){var r,s;let i=[];return Qz(t)&&t.assignedNodes?i=ns(t.assignedNodes()):In(t,HTMLIFrameElement)&&(!((r=t.contentDocument)===null||r===void 0)&&r.body)?i=ns(t.contentDocument.body.childNodes):i=ns(((s=t.shadowRoot)!==null&&s!==void 0?s:t).childNodes),i.length===0||In(t,HTMLVideoElement)||await i.reduce((o,a)=>o.then(()=>$p(a,n)).then(c=>{c&&e.appendChild(c)}),Promise.resolve()),e}function Jz(t,e){const n=e.style;if(!n)return;const r=window.getComputedStyle(t);r.cssText?(n.cssText=r.cssText,n.transformOrigin=r.transformOrigin):ns(r).forEach(s=>{let i=r.getPropertyValue(s);s==="font-size"&&i.endsWith("px")&&(i=`${Math.floor(parseFloat(i.substring(0,i.length-2)))-.1}px`),In(t,HTMLIFrameElement)&&s==="display"&&i==="inline"&&(i="block"),s==="d"&&e.getAttribute("d")&&(i=`path(${e.getAttribute("d")})`),n.setProperty(s,i,r.getPropertyPriority(s))})}function Xz(t,e){In(t,HTMLTextAreaElement)&&(e.innerHTML=t.value),In(t,HTMLInputElement)&&e.setAttribute("value",t.value)}function Zz(t,e){if(In(t,HTMLSelectElement)){const n=e,r=Array.from(n.children).find(s=>t.value===s.getAttribute("value"));r&&r.setAttribute("selected","")}}function e9(t,e){return In(e,Element)&&(Jz(t,e),Lz(t,e),Xz(t,e),Zz(t,e)),e}async function t9(t,e){const n=t.querySelectorAll?t.querySelectorAll("use"):[];if(n.length===0)return t;const r={};for(let i=0;i<n.length;i++){const a=n[i].getAttribute("xlink:href");if(a){const c=t.querySelector(a),d=document.querySelector(a);!c&&d&&!r[a]&&(r[a]=await $p(d,e,!0))}}const s=Object.values(r);if(s.length){const i="http://www.w3.org/1999/xhtml",o=document.createElementNS(i,"svg");o.setAttribute("xmlns",i),o.style.position="absolute",o.style.width="0",o.style.height="0",o.style.overflow="hidden",o.style.display="none";const a=document.createElementNS(i,"defs");o.appendChild(a);for(let c=0;c<s.length;c++)a.appendChild(s[c]);t.appendChild(o)}return t}async function $p(t,e,n){return!n&&e.filter&&!e.filter(t)?null:Promise.resolve(t).then(r=>Kz(r,e)).then(r=>Yz(t,r,e)).then(r=>e9(t,r)).then(r=>t9(r,e))}const HR=/url\((['"]?)([^'"]+?)\1\)/g,n9=/url\([^)]+\)\s*format\((["']?)([^"']+)\1\)/g,r9=/src:\s*(?:url\([^)]+\)\s*format\([^)]+\)[,;]\s*)+/g;function s9(t){const e=t.replace(/([.*+?^${}()|\[\]\/\\])/g,"\\$1");return new RegExp(`(url\\(['"]?)(${e})(['"]?\\))`,"g")}function i9(t){const e=[];return t.replace(HR,(n,r,s)=>(e.push(s),n)),e.filter(n=>!Zy(n))}async function o9(t,e,n,r,s){try{const i=n?bz(e,n):e,o=O0(e);let a;return s||(a=await L0(i,o,r)),t.replace(s9(e),`$1${a}$3`)}catch{}return t}function a9(t,{preferredFontFormat:e}){return e?t.replace(r9,n=>{for(;;){const[r,,s]=n9.exec(n)||[];if(!s)return"";if(s===e)return`src: ${r};`}}):t}function qR(t){return t.search(HR)!==-1}async function KR(t,e,n){if(!qR(t))return t;const r=a9(t,n);return i9(r).reduce((i,o)=>i.then(a=>o9(a,o,e,n)),Promise.resolve(r))}async function Vd(t,e,n){var r;const s=(r=e.style)===null||r===void 0?void 0:r.getPropertyValue(t);if(s){const i=await KR(s,null,n);return e.style.setProperty(t,i,e.style.getPropertyPriority(t)),!0}return!1}async function l9(t,e){await Vd("background",t,e)||await Vd("background-image",t,e),await Vd("mask",t,e)||await Vd("mask-image",t,e)}async function c9(t,e){const n=In(t,HTMLImageElement);if(!(n&&!Zy(t.src))&&!(In(t,SVGImageElement)&&!Zy(t.href.baseVal)))return;const r=n?t.src:t.href.baseVal,s=await L0(r,O0(r),e);await new Promise((i,o)=>{t.onload=i,t.onerror=o;const a=t;a.decode&&(a.decode=i),a.loading==="lazy"&&(a.loading="eager"),n?(t.srcset="",t.src=s):t.href.baseVal=s})}async function u9(t,e){const r=ns(t.childNodes).map(s=>QR(s,e));await Promise.all(r).then(()=>t)}async function QR(t,e){In(t,Element)&&(await l9(t,e),await c9(t,e),await u9(t,e))}function d9(t,e){const{style:n}=t;e.backgroundColor&&(n.backgroundColor=e.backgroundColor),e.width&&(n.width=`${e.width}px`),e.height&&(n.height=`${e.height}px`);const r=e.style;return r!=null&&Object.keys(r).forEach(s=>{n[s]=r[s]}),t}const VE={};async function OE(t){let e=VE[t];if(e!=null)return e;const r=await(await fetch(t)).text();return e={url:t,cssText:r},VE[t]=e,e}async function LE(t,e){let n=t.cssText;const r=/url\(["']?([^"')]+)["']?\)/g,i=(n.match(/url\([^)]+\)/g)||[]).map(async o=>{let a=o.replace(r,"$1");return a.startsWith("https://")||(a=new URL(a,t.url).href),WR(a,e.fetchRequestInit,({result:c})=>(n=n.replace(o,`url(${c})`),[o,c]))});return Promise.all(i).then(()=>n)}function FE(t){if(t==null)return[];const e=[],n=/(\/\*[\s\S]*?\*\/)/gi;let r=t.replace(n,"");const s=new RegExp("((@.*?keyframes [\\s\\S]*?){([\\s\\S]*?}\\s*?)})","gi");for(;;){const c=s.exec(r);if(c===null)break;e.push(c[0])}r=r.replace(s,"");const i=/@import[\s\S]*?url\([^)]*\)[\s\S]*?;/gi,o="((\\s*?(?:\\/\\*[\\s\\S]*?\\*\\/)?\\s*?@media[\\s\\S]*?){([\\s\\S]*?)}\\s*?})|(([\\s\\S]*?){([\\s\\S]*?)})",a=new RegExp(o,"gi");for(;;){let c=i.exec(r);if(c===null){if(c=a.exec(r),c===null)break;i.lastIndex=a.lastIndex}else a.lastIndex=i.lastIndex;e.push(c[0])}return e}async function h9(t,e){const n=[],r=[];return t.forEach(s=>{if("cssRules"in s)try{ns(s.cssRules||[]).forEach((i,o)=>{if(i.type===CSSRule.IMPORT_RULE){let a=o+1;const c=i.href,d=OE(c).then(h=>LE(h,e)).then(h=>FE(h).forEach(f=>{try{s.insertRule(f,f.startsWith("@import")?a+=1:s.cssRules.length)}catch(m){console.error("Error inserting rule from remote css",{rule:f,error:m})}})).catch(h=>{console.error("Error loading remote css",h.toString())});r.push(d)}})}catch(i){const o=t.find(a=>a.href==null)||document.styleSheets[0];s.href!=null&&r.push(OE(s.href).then(a=>LE(a,e)).then(a=>FE(a).forEach(c=>{o.insertRule(c,s.cssRules.length)})).catch(a=>{console.error("Error loading remote stylesheet",a)})),console.error("Error inlining remote css file",i)}}),Promise.all(r).then(()=>(t.forEach(s=>{if("cssRules"in s)try{ns(s.cssRules||[]).forEach(i=>{n.push(i)})}catch(i){console.error(`Error while reading CSS rules from ${s.href}`,i)}}),n))}function f9(t){return t.filter(e=>e.type===CSSRule.FONT_FACE_RULE).filter(e=>qR(e.style.getPropertyValue("src")))}async function p9(t,e){if(t.ownerDocument==null)throw new Error("Provided element is not within a Document");const n=ns(t.ownerDocument.styleSheets),r=await h9(n,e);return f9(r)}async function m9(t,e){const n=await p9(t,e);return(await Promise.all(n.map(s=>{const i=s.parentStyleSheet?s.parentStyleSheet.href:null;return KR(s.cssText,i,e)}))).join(`
`)}async function g9(t,e){const n=e.fontEmbedCSS!=null?e.fontEmbedCSS:e.skipFonts?null:await m9(t,e);if(n){const r=document.createElement("style"),s=document.createTextNode(n);r.appendChild(s),t.firstChild?t.insertBefore(r,t.firstChild):t.appendChild(r)}}async function y9(t,e={}){const{width:n,height:r}=GR(t,e),s=await $p(t,e,!0);return await g9(s,e),await QR(s,e),d9(s,e),await $z(s,n,r)}async function x9(t,e={}){const{width:n,height:r}=GR(t,e),s=await y9(t,e),i=await Lf(s),o=document.createElement("canvas"),a=o.getContext("2d"),c=e.pixelRatio||kz(),d=e.canvasWidth||n,h=e.canvasHeight||r;return o.width=d*c,o.height=h*c,e.skipAutoScale||jz(o),o.style.width=`${d}`,o.style.height=`${h}`,e.backgroundColor&&(a.fillStyle=e.backgroundColor,a.fillRect(0,0,o.width,o.height)),a.drawImage(i,0,0,o.width,o.height),o}async function v9(t,e={}){const n=await x9(t,e);return await Dz(n)}let nc=null;const _9=t=>new Promise((e,n)=>{const r=new FileReader;r.onload=()=>e(r.result),r.onerror=n,r.readAsDataURL(t)}),w9=()=>nc||(nc=(async()=>{const t=document.querySelector('link[href*="fonts.googleapis.com/css"]');if(!t)return;const r=((await(await fetch(t.href)).text()).match(/@font-face\s*{[^}]*}/g)??[]).filter(i=>/U\+0000-00FF|U\+0400-045F|U\+0301/.test(i));return(await Promise.all(r.map(async i=>{var c;const o=(c=i.match(/url\((https:[^)]+)\)/))==null?void 0:c[1];if(!o)return i;const a=await _9(await(await fetch(o)).blob());return i.replace(o,a)}))).join(`
`)})().catch(t=>{console.warn("Could not embed web fonts",t),nc=null}),nc),I9=async(t,e,n)=>{var c;const r=await w9(),s=await v9(t,{pixelRatio:1,backgroundColor:"#0e100f",...r?{fontEmbedCSS:r}:{skipFonts:!0}});if(!s)throw new Error("Не вдалося створити зображення");const i=new File([s],e,{type:"image/png"});if((c=navigator.canShare)!=null&&c.call(navigator,{files:[i]}))try{return await navigator.share({files:[i],title:n}),"shared"}catch(d){if((d==null?void 0:d.name)==="AbortError")return"cancelled"}const o=URL.createObjectURL(s),a=document.createElement("a");return a.href=o,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(o),1e3),"downloaded"},F0=zn`
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
`,E9=k.div`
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
`,T9=k.span`
  display: inline;

  &::before {
    content: '⚽';
    font-size: 12px;
    margin-right: 4px;
  }
`,S9=k(ye)`
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.primary};
  animation: ${F0} 0.3s ease;
`,A9=k.div`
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
`,b9=k.span`
  font-size: 12px;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  white-space: nowrap;
`,zE=k.span`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-weight: 400;
`,P9=zn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,C9=k.span`
  display: inline-block;
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 6px;
  animation: ${P9} 1.2s ease-in-out infinite;
`,R9=k(sn)`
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
`,k9=k.section`
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 40px;
`,j9=k.div`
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
`,D9=k.div`
  display: flex;
  justify-content: center;
  gap: 8px;
`,N9=k.div`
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
`,$9=k.div`
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
`,M9=k.div`
  font-size: 22px;
  font-weight: 800;
  font-family: ${({theme:t})=>t.typography.heading};
  color: ${({theme:t})=>t.colors.text.primary};
`,UE=k.div`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,V9=k.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`,O9=k.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 12px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  border: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 13px;
  font-weight: 600;
`,BE=k.input`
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
`,GE=k.div`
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
`,L9=k.div`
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
`,F9=k.div`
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
`,z9=k.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 8px;
  margin-top: 16px;

  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`,U9=k.div`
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
`,B9=k(ye)`
  max-width: 500px;
  width: 100%;
  max-height: 90vh;
  overflow-y: auto;
  animation: ${F0} 0.3s ease;
`,G9=k.div`
  display: flex;
  gap: 8px;
  align-items: center;

  @media (max-width: 480px) {
    width: 100%;
    justify-content: space-between;
  }
`,W9=k(ye)`
  padding: ${({theme:t})=>t.spacing.md};

  @media (max-width: 480px) {
    padding: 10px 8px;
  }
`,H9=()=>{const{id:t}=rp(),e=Si(),{isAdmin:n}=xr(),{getGameDay:r,teams:s,players:i,addMatch:o,updateMatch:a,deleteMatch:c,getTeamDayStats:d,transferPlayer:h,updateGameDay:f,deleteGameDay:m,achievementEvents:w}=Ht(),[y,A]=M.useState(!1),[E,I]=M.useState(!1),[v,_]=M.useState(null),[j,N]=M.useState(""),[D,T]=M.useState(""),[x,S]=M.useState("0"),[P,R]=M.useState("0"),[$,C]=M.useState([]),[G,se]=M.useState(null),le=M.useRef(null),$e=M.useRef(null),[q,ee]=M.useState(!1),[ae,ve]=M.useState(""),[ue,He]=M.useState(""),[Ae,Be]=M.useState(""),V=r(t||"");if(M.useEffect(()=>{s.length>=2&&!j&&!D&&(N(s[0].id),T(s[1].id))},[s,j,D]),M.useEffect(()=>{var U;y&&((U=$e.current)==null||U.scrollIntoView({behavior:"smooth",block:"start"}))},[y,v]),M.useEffect(()=>{if(j&&j===D){const U=s.find(J=>J.id!==j);U&&T(U.id)}},[j,D,s]),M.useEffect(()=>{if(ae&&V){const U=V.playerTeamAssignments.find(J=>J.playerId===ae);U&&(He(U.teamId),Ae===U.teamId&&Be(""))}},[ae,V,Ae]),!V)return l.jsx(nn,{children:l.jsxs(ye,{$variant:"glow",children:[l.jsx(Gt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})}),l.jsx("div",{style:{textAlign:"center",marginTop:"16px"},children:l.jsx(oe,{onClick:()=>e("/"),children:"← Назад до списку"})})]})});const he=d(V.id),_e=U=>{var J;return((J=s.find(me=>me.id===U))==null?void 0:J.name)||"?"},ft=U=>{var J;return((J=s.find(me=>me.id===U))==null?void 0:J.color)||"#8a8a7c"},Q=U=>{var J;return((J=i.find(me=>me.id===U))==null?void 0:J.name)||"?"},z=U=>{const J=G??Number.MAX_SAFE_INTEGER;return V.playerTeamAssignments.filter(me=>E0(V,me.playerId,J)===U).map(me=>i.find(Pe=>Pe.id===me.playerId)).filter(me=>!!me)},W=()=>s.filter(U=>U.id!==j),ge=()=>s.filter(U=>U.id!==ue),Ge=U=>{const J=parseInt(U,10);return isNaN(J)?0:Math.max(0,J)},jt=U=>$.filter(J=>J.teamId===U).length,qt=Ge(x),Me=Ge(P),ze=jt(j),je=jt(D),xt=ze>qt,Ni=je>Me,qu=xt||Ni,bl=U=>{const J=z(U);if(J.length===0){alert("У цій команді немає гравців");return}C([...$,{playerId:J[0].id,teamId:U,assistPlayerId:""}])},Lp=U=>{C($.filter((J,me)=>me!==U))},ws=(U,J,me)=>{C($.map((Pe,Tn)=>{if(Tn!==U)return Pe;const Ts={...Pe,[J]:me};return Ts.assistPlayerId===Ts.playerId&&(Ts.assistPlayerId=""),Ts}))},Pl=()=>{S("0"),R("0"),C([]),A(!1),_(null),se(null),s.length>=2&&(N(s[0].id),T(s[1].id))},Ku=async()=>{if(j===D){alert("Виберіть різні команди");return}if(qu){alert("Кількість голів гравців перевищує загальний рахунок команди");return}const U=$.map(J=>({id:Ls(),playerId:J.playerId,teamId:J.teamId,...J.assistPlayerId?{assistPlayerId:J.assistPlayerId}:{},...J.minute?{minute:J.minute}:{}}));v?await a(V.id,v,{team1Id:j,team2Id:D,score1:qt,score2:Me,goals:U}):o(V.id,{team1Id:j,team2Id:D,score1:qt,score2:Me,goals:U,timestamp:Date.now()}).catch(()=>{}),Pl()},Cl=U=>{_(U.id),N(U.team1Id),T(U.team2Id),S(U.score1.toString()),R(U.score2.toString()),se(U.timestamp),C(U.goals.map(J=>({playerId:J.playerId,teamId:J.teamId,assistPlayerId:J.assistPlayerId||"",minute:J.minute}))),A(!0)},Fp=()=>{Pl()},zp=async()=>{if(!ae||!ue||!Ae){alert("Заповніть всі поля");return}if(ue===Ae){alert("Виберіть різні команди");return}await h(V.id,ae,ue,Ae),I(!1),ve(""),He(""),Be("")},Qu=U=>{const J=new Map;return U.forEach(me=>{const Pe=`${me.playerId}|${me.assistPlayerId||""}`,Tn=J.get(Pe)??{playerId:me.playerId,assistPlayerId:me.assistPlayerId,count:0,minutes:[]};Tn.count++,me.minute&&Tn.minutes.push(me.minute),J.set(Pe,Tn)}),Array.from(J.values())},Vo=b0(V),$i=new Map(Vo.map(U=>[U.playerId,U])),Is=J5(V),vr=V.mvpPlayerId?$i.get(V.mvpPlayerId):void 0,_r=U=>f(V.id,{mvpPlayerId:U}),Zn=OR(V),Es=w.filter(U=>U.gameDayId===V.id),Rl=U=>f(V.id,{finishedAt:U?Date.now():null}).catch(()=>{}),Mi=async()=>{if(le.current){ee(!0);try{await I9(le.current,`futsal-${V.date}.png`,V.name)}catch(U){console.error("Share failed:",U),alert("Не вдалося створити картинку")}finally{ee(!1)}}};return l.jsxs(nn,{children:[l.jsxs(k9,{children:[l.jsx(CR,{style:{margin:0},children:"Ігровий день"}),l.jsx(_s,{style:{margin:0},children:Pa(V.date)}),l.jsxs(j9,{children:[N0(V.date),V.name&&V.name!==Pa(V.date)&&l.jsx("span",{className:"tag",children:V.name})]})]}),V.finishedAt&&l.jsxs(L9,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"✓ Ігровий день завершено"}),l.jsxs("span",{children:[new Date(V.finishedAt).toLocaleString("uk-UA",{day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"})," · результати прогнозів опубліковано",n&&!V.mvpPlayerId&&l.jsxs(l.Fragment,{children:[" · ",l.jsx("a",{href:"#mvp",onClick:U=>{var J;U.preventDefault(),(J=document.getElementById("mvp"))==null||J.scrollIntoView({behavior:"smooth"})},children:"обери MVP дня"})]})]})]}),n&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Rl(!1),children:"Відновити день"})]}),V.liveMatch&&l.jsxs(R9,{to:`/game-day/${V.id}/live`,children:[l.jsxs("span",{children:[l.jsx(C9,{})," Наживо: ",_e(V.liveMatch.team1Id)," ",l.jsxs("strong",{children:[V.liveMatch.score1,":",V.liveMatch.score2]})," ",_e(V.liveMatch.team2Id)]}),l.jsx("span",{children:n?"Продовжити →":"Дивитись →"})]}),D0(V)&&l.jsx(Tz,{day:V,teams:s,players:i}),V.playerTeamAssignments.length===0&&V.matches.length===0&&V.date>=new Date().toISOString().slice(0,10)&&l.jsx(Az,{}),l.jsx(W9,{children:he.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Немає даних"}),l.jsx("p",{children:"Додайте матчі, щоб побачити таблицю"})]}):l.jsx(MR,{stats:he})}),l.jsxs(ye,{children:[l.jsx(Ne,{children:"Матчі"}),V.matches.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає матчів"}),l.jsx("p",{children:"Додайте перший матч, щоб почати"})]}):l.jsx(P3,{children:V.matches.map((U,J)=>l.jsxs(S3,{match:U,team1:s.find(me=>me.id===U.team1Id),team2:s.find(me=>me.id===U.team2Id),caption:`Матч ${J+1} · ${new Date(U.timestamp).toLocaleTimeString("uk-UA",{hour:"2-digit",minute:"2-digit"})}`,children:[U.goals.length>0&&l.jsx(E9,{children:Qu(U.goals).map((me,Pe,Tn)=>l.jsxs(T9,{children:[Q(me.playerId),me.count>1&&` ×${me.count}`,me.assistPlayerId&&l.jsxs(zE,{children:[" (пас: ",Q(me.assistPlayerId),")"]}),me.minutes.length>0&&l.jsxs(zE,{children:[" ",me.minutes.map(Ts=>`${Ts}'`).join(", ")]}),Pe<Tn.length-1&&", "]},Pe))}),n&&l.jsxs(D9,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>Cl(U),disabled:v===U.id,children:"Редагувати"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:async()=>{window.confirm("Видалити цей матч?")&&await c(V.id,U.id)},children:"Видалити"})]})]},U.id))}),n&&y&&l.jsxs(S9,{ref:$e,children:[l.jsx(Ne,{style:{fontSize:"16px",marginBottom:"20px"},children:v?"✏️ Редагування матчу":"🆕 Новий матч"}),l.jsxs(vu,{style:{marginBottom:"20px"},children:[l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsx(It,{children:"Команда 1"}),l.jsx(ln,{value:j,onChange:U=>N(U.target.value),children:s.map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]}),l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsx(It,{children:"Команда 2"}),l.jsx(ln,{value:D,onChange:U=>T(U.target.value),children:W().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))})]})]}),l.jsxs(vu,{style:{marginBottom:"20px"},children:[l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsxs(It,{children:["Рахунок ",_e(j)]}),l.jsx(BE,{type:"text",inputMode:"numeric",value:x,onChange:U=>{const J=U.target.value;(J===""||/^\d+$/.test(J))&&S(J)},onBlur:()=>{x===""&&S("0")}}),xt&&l.jsxs(GE,{children:["Голів (",ze,") більше ніж рахунок (",qt,")"]})]}),l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsxs(It,{children:["Рахунок ",_e(D)]}),l.jsx(BE,{type:"text",inputMode:"numeric",value:P,onChange:U=>{const J=U.target.value;(J===""||/^\d+$/.test(J))&&R(J)},onBlur:()=>{P===""&&R("0")}}),Ni&&l.jsxs(GE,{children:["Голів (",je,") більше ніж рахунок (",Me,")"]})]})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Голи та асисти (необов'язково)"}),l.jsxs(xn,{children:[l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>bl(j),children:["⚽ + ",_e(j)]}),l.jsxs(oe,{type:"button",$variant:"secondary",$size:"sm",onClick:()=>bl(D),children:["⚽ + ",_e(D)]})]})]}),$.map((U,J)=>{const me=z(U.teamId);return l.jsxs(A9,{children:[l.jsx(RR,{$color:ft(U.teamId),children:_e(U.teamId)}),l.jsx(ln,{"aria-label":"Автор голу",value:U.playerId,onChange:Pe=>ws(J,"playerId",Pe.target.value),style:{flex:1,minWidth:"140px"},children:me.map(Pe=>l.jsxs("option",{value:Pe.id,children:["⚽ ",Pe.name]},Pe.id))}),l.jsx(b9,{children:"пас"}),l.jsxs(ln,{"aria-label":"Асистент",value:U.assistPlayerId,onChange:Pe=>ws(J,"assistPlayerId",Pe.target.value),style:{flex:1,minWidth:"140px"},children:[l.jsx("option",{value:"",children:"— без асиста —"}),me.filter(Pe=>Pe.id!==U.playerId).map(Pe=>l.jsxs("option",{value:Pe.id,children:["🅰️ ",Pe.name]},Pe.id))]}),l.jsx(G9,{children:l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>Lp(J),children:"✕"})})]},J)}),l.jsxs(xn,{style:{marginTop:"20px"},children:[l.jsx(oe,{onClick:Ku,disabled:qu,children:v?"✓ Зберегти":"+ Додати"}),l.jsx(oe,{$variant:"ghost",onClick:Fp,children:"Скасувати"})]})]}),n&&!y&&l.jsxs(z9,{children:[l.jsx(oe,{onClick:()=>e(`/game-day/${V.id}/live`),children:V.liveMatch?"Повернутися до матчу наживо":"Почати матч з таймером"}),l.jsx(oe,{$variant:"secondary",onClick:()=>A(!0),children:"Внести зіграний матч"})]})]}),V.matches.length>0&&l.jsxs(ye,{id:"mvp",children:[l.jsx(Ne,{children:"MVP дня"}),l.jsxs($9,{children:[l.jsx("div",{style:{flex:1,minWidth:"200px"},children:V.mvpPlayerId?l.jsxs(l.Fragment,{children:[l.jsx(M9,{children:Q(V.mvpPlayerId)}),vr&&l.jsxs(UE,{children:["⚽ ",vr.goals," · 🅰️ ",vr.assists," · ",vr.wins,"В ",vr.draws,"Н ",vr.losses,"П"]})]}):l.jsxs(UE,{children:["Ще не обрано",Is&&l.jsxs(l.Fragment,{children:[" · за статистикою кандидат: ",l.jsx("strong",{children:Q(Is)})]})]})}),n&&l.jsxs(xn,{children:[l.jsxs(ln,{"aria-label":"MVP дня",value:V.mvpPlayerId||"",onChange:U=>_r(U.target.value),style:{minWidth:"200px"},children:[l.jsx("option",{value:"",children:"— не обрано —"}),Vo.map(U=>l.jsxs("option",{value:U.playerId,children:[Q(U.playerId)," (⚽",U.goals," 🅰️",U.assists," · ",U.points," оч.)"]},U.playerId))]}),!V.mvpPlayerId&&Is&&l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>_r(Is),children:"Обрати кандидата"})]})]})]}),Es.length>0&&l.jsxs(ye,{children:[l.jsx(Ne,{children:"Досягнення дня"}),l.jsx(V9,{children:Es.map((U,J)=>{const me=$f[U.achievementId];return l.jsxs(O9,{title:me.description,children:[me.icon," ",me.title," — ",Q(U.playerId)]},J)})})]}),l.jsx(Sz,{day:V,teams:s,players:i}),Zn.matches>0&&!LR(Zn)&&l.jsxs(N9,{role:"status",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"⚠️ Неповний склад."})," ",Zn.incompleteMatches>0&&l.jsxs(l.Fragment,{children:["У ",Zn.incompleteMatches," з ",Zn.matches," матчів не записано жодного гравця"," ",Zn.missingTeamIds.map(U=>`«${_e(U)}»`).join(", "),"."," "]}),Zn.thinTeams.length>0&&l.jsxs(l.Fragment,{children:["Мало гравців у"," ",Zn.thinTeams.map(U=>`«${_e(U.teamId)}» (${U.players})`).join(", "),"."," "]}),l.jsx("span",{children:"Рейтинг і статистика дуетів цього дня рахуються наближено."})]}),n&&l.jsx(oe,{$size:"sm",onClick:()=>e(`/game-day/${V.id}/edit`),children:"✏️ Доповнити склад"})]}),l.jsxs(F9,{children:[n&&!V.finishedAt&&V.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:()=>Rl(!0),disabled:!!V.liveMatch,title:V.liveMatch?"Спершу заверши матч, що йде наживо":"Опублікувати результати дня і прогнозів",children:V.liveMatch?"Спершу заверши матч наживо":"Завершити ігровий день"}),V.matches.length>0&&l.jsx(oe,{$variant:"secondary",onClick:Mi,disabled:q,children:q?"Готуємо картинку…":"Поділитися"}),n&&l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",onClick:()=>I(!0),children:"Трансфер"}),l.jsx(oe,{$variant:"secondary",onClick:()=>e(`/game-day/${V.id}/edit`),children:"Склад і назва"}),l.jsx(oe,{$variant:"danger",onClick:async()=>{window.confirm(`Видалити ігровий день «${V.name}» з усіма матчами? Це не можна скасувати.`)&&(await m(V.id),e("/"))},children:"Видалити день"})]})]}),V.matches.length>0&&l.jsx("div",{style:{position:"fixed",left:-2e4,top:0,pointerEvents:"none"},"aria-hidden":"true",children:l.jsx(FR,{ref:le,gameDay:V,standings:he,dayStats:Vo,achievements:Es,players:i,teams:s})}),n&&E&&l.jsx(U9,{onClick:()=>I(!1),children:l.jsxs(B9,{onClick:U=>U.stopPropagation(),children:[l.jsx(Ne,{children:"Трансфер гравця"}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Гравець"}),l.jsxs(ln,{value:ae,onChange:U=>ve(U.target.value),children:[l.jsx("option",{value:"",children:"Виберіть гравця"}),V.playerTeamAssignments.map(U=>{const J=i.find(Pe=>Pe.id===U.playerId),me=s.find(Pe=>Pe.id===U.teamId);return l.jsxs("option",{value:U.playerId,children:[J==null?void 0:J.name," (",me==null?void 0:me.name,")"]},U.playerId)})]})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"З команди"}),l.jsx(ln,{value:ue,disabled:!0,style:{opacity:.7},children:l.jsx("option",{value:"",children:ue?_e(ue):"Автоматично"})})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"До команди"}),l.jsxs(ln,{value:Ae,onChange:U=>Be(U.target.value),disabled:!ue,children:[l.jsx("option",{value:"",children:"Виберіть команду"}),ge().map(U=>l.jsx("option",{value:U.id,children:U.name},U.id))]})]}),l.jsxs(xn,{children:[l.jsx(oe,{onClick:zp,disabled:!Ae,children:"✓ Трансфер"}),l.jsx(oe,{$variant:"ghost",onClick:()=>I(!1),children:"Скасувати"})]})]})})]})},q9=zn`
  from { opacity: 0; transform: scale(0.95); }
  to { opacity: 1; transform: scale(1); }
`,K9=k(ye)`
  animation: ${q9} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  
  &::before {
    opacity: 1 !important;
  }
`,Q9=k.div`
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
`,Y9=k.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,J9=k.span`
  font-weight: 500;
  color: ${({theme:t})=>t.colors.text.primary};
`,X9=k.span`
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
`,Z9=k.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,e8=()=>{const{players:t,addPlayer:e,updatePlayer:n,deletePlayer:r}=Ht(),{isAdmin:s}=xr(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(null),[f,m]=M.useState(""),w=async()=>{if(!a.trim()){alert("Введіть імʼя гравця");return}await e({name:a.trim()}),c(""),o(!1)},y=(v,_)=>{h(v),m(_)},A=async v=>{if(!f.trim()){alert("Введіть імʼя гравця");return}await n(v,{name:f.trim()}),h(null),m("")},E=async v=>{window.confirm("Видалити цього гравця?")&&await r(v)},I=v=>v.split(" ").map(_=>_[0]).join("").slice(0,2);return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(_s,{style:{margin:0},children:"Гравці"}),l.jsx(X9,{children:t.length})]}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати гравця"})]}),i&&l.jsxs(K9,{children:[l.jsx(Ne,{children:"Новий гравець"}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Імʼя гравця"}),l.jsx(ts,{type:"text",value:a,onChange:v=>c(v.target.value),placeholder:"Введіть імʼя гравця...",onKeyPress:v=>v.key==="Enter"&&w(),autoFocus:!0})]}),l.jsxs(xn,{children:[l.jsx(oe,{onClick:w,children:"Додати"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(ye,{children:t.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає гравців"}),l.jsx("p",{children:"Додайте гравців, щоб почати формувати команди"})]}):l.jsx(ki,{children:l.jsxs(Al,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{style:{width:"50px"},children:"#"}),l.jsx(fe,{children:"Гравець"}),s&&l.jsx(fe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((v,_)=>l.jsxs(ji,{children:[l.jsx(de,{children:l.jsx(Z9,{children:_+1})}),l.jsx(de,{children:d===v.id?l.jsx(ts,{type:"text",value:f,onChange:j=>m(j.target.value),onKeyPress:j=>j.key==="Enter"&&A(v.id),autoFocus:!0,style:{maxWidth:"300px"}}):l.jsxs(Y9,{children:[l.jsx(Q9,{children:I(v.name)}),l.jsx(J9,{children:l.jsx(jr,{playerId:v.id,children:l.jsx(al,{name:v.name})})})]})}),s&&l.jsx(de,{style:{textAlign:"right"},children:l.jsx(xn,{style:{justifyContent:"flex-end"},children:d===v.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>A(v.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>h(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>y(v.id,v.name),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>E(v.id),children:"✕"})]})})})]},v.id))})]})})})]})},t8=zn`
  from { opacity: 0; transform: translateY(-10px); }
  to { opacity: 1; transform: translateY(0); }
`,n8=k(ye)`
  animation: ${t8} 0.3s ease;
  border: 1px solid ${({theme:t})=>t.colors.primary};
  background: ${({theme:t})=>t.colors.backgroundSecondary};
`,r8=k.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,WE=k.input`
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
`,s8=k.div`
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  border-radius: ${({theme:t})=>t.borderRadius.md};
  color: #0e100f;
  font-weight: 600;
  font-size: 14px;
`,i8=k.div`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 8px 16px;
  background: ${({$color:t})=>t};
  color: #0e100f;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-weight: 600;
  font-size: 14px;
`,o8=k.span`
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
`,a8=k.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 13px;
`,l8=k.div`
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: ${({theme:t})=>t.spacing.sm};
`,c8=k.button`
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
`,u8=iF.map(t=>t.hex),d8=()=>{const{teams:t,addTeam:e,updateTeam:n,deleteTeam:r}=Ht(),{isAdmin:s}=xr(),[i,o]=M.useState(!1),[a,c]=M.useState(""),[d,h]=M.useState(_t.blue),[f,m]=M.useState(null),[w,y]=M.useState(""),[A,E]=M.useState(""),I=async()=>{if(!a.trim()){alert("Введіть назву команди");return}await e({name:a.trim(),color:d}),c(""),h(_t.blue),o(!1)},v=(N,D,T)=>{m(N),y(D),E(T)},_=async N=>{if(!w.trim()){alert("Введіть назву команди");return}await n(N,{name:w.trim(),color:A}),m(null),y(""),E("")},j=async N=>{window.confirm("Видалити цю команду?")&&await r(N)};return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[l.jsx(_s,{style:{margin:0},children:"Команди"}),l.jsx(o8,{children:t.length})]}),s&&l.jsx(oe,{onClick:()=>o(!i),children:i?"Скасувати":"+ Додати команду"})]}),i&&l.jsxs(n8,{children:[l.jsx(Ne,{children:"Нова команда"}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Назва команди"}),l.jsx(ts,{type:"text",value:a,onChange:N=>c(N.target.value),placeholder:"Введіть назву команди...",autoFocus:!0})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Колір команди"}),l.jsxs(r8,{children:[l.jsx(WE,{type:"color",value:d,onChange:N=>h(N.target.value)}),l.jsx(s8,{$color:d,children:a||"Нова команда"})]}),l.jsx(l8,{children:u8.map(N=>l.jsx(c8,{$color:N,$isSelected:d===N,onClick:()=>h(N),type:"button"},N))})]}),l.jsxs(xn,{children:[l.jsx(oe,{onClick:I,children:"Створити команду"}),l.jsx(oe,{$variant:"ghost",onClick:()=>o(!1),children:"Скасувати"})]})]}),l.jsx(ye,{children:t.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає команд"}),l.jsx("p",{children:"Створіть команди для проведення матчів"})]}):l.jsx(ki,{children:l.jsxs(Al,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{style:{width:"50px"},children:"#"}),l.jsx(fe,{children:"Команда"}),s&&l.jsx(fe,{style:{width:"150px",textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map((N,D)=>l.jsxs(ji,{children:[l.jsx(de,{children:l.jsx(a8,{children:D+1})}),l.jsx(de,{children:f===N.id?l.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[l.jsx(ts,{type:"text",value:w,onChange:T=>y(T.target.value),style:{maxWidth:"200px"}}),l.jsx(WE,{type:"color",value:A,onChange:T=>E(T.target.value),style:{width:"48px",height:"40px"}})]}):l.jsx(i8,{$color:N.color,children:N.name})}),s&&l.jsx(de,{style:{textAlign:"right"},children:l.jsx(xn,{style:{justifyContent:"flex-end"},children:f===N.id?l.jsxs(l.Fragment,{children:[l.jsx(oe,{$size:"sm",onClick:()=>_(N.id),children:"✓ Зберегти"}),l.jsx(oe,{$variant:"ghost",$size:"sm",onClick:()=>m(null),children:"✕"})]}):l.jsxs(l.Fragment,{children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>v(N.id,N.name,N.color),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>j(N.id),children:"✕"})]})})})]},N.id))})]})})})]})},h8=k.label`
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
`,HE=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),Mp=()=>{const{seasons:t,selectedSeasonId:e,setSelectedSeasonId:n}=Ht();if(t.length===0)return null;const r=t.find(s=>s.id===e);return l.jsxs(h8,{title:r?`${HE(r.startDate)} — ${HE(r.endDate)}`:"Уся історія",children:["📅 Сезон",l.jsxs("select",{value:e,onChange:s=>n(s.target.value),"aria-label":"Сезон",children:[l.jsx("option",{value:"",children:"Весь час"}),t.map(s=>l.jsx("option",{value:s.id,children:s.name},s.id))]})]})},f8=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,p8=k.div`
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
`,m8=({awards:t,title:e,playerName:n})=>t.length===0?null:l.jsxs(ye,{children:[l.jsx(Ne,{children:e}),l.jsx(f8,{children:t.map(r=>l.jsxs(p8,{children:[l.jsxs("div",{className:"head",children:[l.jsx("span",{className:"icon",children:r.icon}),r.title]}),l.jsx("div",{className:"names",children:r.winners.map((s,i)=>l.jsxs(cn.Fragment,{children:[i>0&&", ",s.map((o,a)=>l.jsxs(cn.Fragment,{children:[a>0&&" + ",l.jsx(jr,{playerId:o,children:n(o)})]},o))]},s.join("+")))}),l.jsx("div",{className:"value",children:r.value})]},r.id))})]}),ex=(t,e)=>e?t.filter(n=>n.date>=e.startDate&&n.date<=e.endDate):t,Jo=(t,e)=>{const n=Math.max(0,...t.map(e));return n>0?t.filter(r=>e(r)===n):[]},qE=(t,e,n,r)=>{const s=t%10,i=t%100;return s===1&&i!==11?e:s>=2&&s<=4&&(i<12||i>14)?n:r},g8=(t,e,n,r)=>{const s=e.filter(_=>_.totalMatches>0);if(s.length===0)return[];const i=[],o=_=>_.map(j=>[j.playerId]),a=Jo(s,_=>_.totalGoals);a.length&&i.push({id:"top-scorer",icon:"👟",title:"Бомбардир",winners:o(a),value:`${a[0].totalGoals} ${qE(a[0].totalGoals,"гол","голи","голів")}`});const c=Jo(s,_=>_.totalAssists);c.length&&i.push({id:"top-assister",icon:"🅰️",title:"Асистент",winners:o(c),value:`${c[0].totalAssists} ${qE(c[0].totalAssists,"асист","асисти","асистів")}`});const d=Jo(s,_=>_.mvpCount);d.length&&i.push({id:"mvp-king",icon:"🏅",title:"Король MVP",winners:o(d),value:`${d[0].mvpCount}× MVP`});const h=Math.max(...s.map(_=>_.totalMatches)),f=s.filter(_=>_.totalMatches>=Math.max(5,Math.ceil(h*.3))),m=Jo(f,_=>_.winRate);m.length&&i.push({id:"win-rate",icon:"📈",title:"Найкращий % перемог",winners:o(m),value:`${m[0].winRate}% (${m[0].totalMatches} матчів)`});const w=Jo(s,_=>_.gameDaysPlayed);w.length&&i.push({id:"most-days",icon:"🦾",title:"Найвідданіший",winners:o(w),value:`${w[0].gameDaysPlayed} з ${t.filter(_=>_.matches.length>0).length} днів`});const y=Jo(s,_=>_.cleanSheets);y.length&&i.push({id:"clean-sheets",icon:"🧱",title:"Стіна",winners:o(y),value:`${y[0].cleanSheets} сухих матчів`});const[A]=ER(n,5);A&&i.push({id:"duo",icon:"🤝",title:"Дует сезону",winners:[[A.a,A.b]],value:`${Math.round(cr(A.record)*100)}% перемог разом (${A.record.matches} матчів)`});const E=new Set(t.map(_=>_.id));let I=0,v=[];return Object.entries(r.history).forEach(([_,j])=>{const N=j.findIndex(S=>E.has(S.gameDayId));if(N<0)return;let D=N;j.forEach((S,P)=>E.has(S.gameDayId)&&(D=P));const T=N>0?j[N-1].rating:Wn,x=j[D].rating-T;x>I?(I=x,v=[_]):x===I&&x>0&&v.push(_)}),v.length&&i.push({id:"progress",icon:"🚀",title:"Прогрес",winners:v.map(_=>[_]),value:`+${I} рейтингу`}),i},Vp=()=>{const{gameDays:t,players:e,seasons:n,selectedSeasonId:r,elo:s}=Ht(),i=n.find(h=>h.id===r)??null,o=M.useMemo(()=>ex(t,i),[t,i]),a=M.useMemo(()=>gR(e,o),[e,o]),c=M.useMemo(()=>i?vR(o):s,[i,o,s]),d=M.useMemo(()=>_R(o),[o]);return{season:i,gameDays:o,playerStats:a,elo:c,careerElo:s,chemistry:d}},y8=zn`
  0%, 100% { outline-color: rgba(255, 252, 225, 0.35); }
  50% { outline-color: rgba(255, 252, 225, 0); }
`,x8=k.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,Un=k.span`
  font-size: ${({$size:t})=>t==="sm"?"14px":"18px"};
  font-weight: 700;
  font-family: ${({theme:t})=>t.typography.heading};
  
  color: ${({$variant:t,theme:e})=>{switch(t){case"goals":return e.colors.primary;case"matches":return e.colors.info;case"wins":return e.colors.success;case"losses":return e.colors.error;default:return e.colors.text.primary}}};

  @media (max-width: 480px) {
    font-size: ${({$size:t})=>t==="sm"?"12px":"16px"};
  }
`,v8=k.span`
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
`,_8=k.div`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.md};
`,w8=k.div`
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
  
  ${({$rank:t})=>t===1&&mn`
    outline: 3px solid rgba(255, 252, 225, 0.35);
    outline-offset: 2px;
    animation: ${y8} 2s ease-in-out infinite;
  `}
`,I8=k(Al)`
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
`,E8=k.span`
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.primary};
`,T8=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.xl};
`,Xo=k.div`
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
`,KE=k.span`
  color: ${({theme:t})=>t.colors.text.disabled};
  font-size: 14px;
`,S8=k.div`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Od=k.button`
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
`,A8=k.div`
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
`,b8=k.div`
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
`,ig=k.span`
  color: ${({$type:t,theme:e})=>{switch(t){case"win":return e.colors.success;case"loss":return e.colors.error;default:return e.colors.text.secondary}}};
`,Ld=k.span`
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
`,P8=()=>{const{teams:t,players:e}=Ht(),{season:n,gameDays:r,playerStats:s,elo:i,careerElo:o,chemistry:a}=Vp(),c=M.useMemo(()=>g8(r,s,a,o),[r,s,a,o]),d=x=>{var S;return((S=e.find(P=>P.id===x))==null?void 0:S.name)??"?"},[h,f]=M.useState("rating"),m=x=>i.ratings[x],w=x=>{var S;return((S=t.find(P=>P.id===x))==null?void 0:S.name)||"?"},y=x=>{var S;return((S=t.find(P=>P.id===x))==null?void 0:S.color)||"#8a8a7c"},A=s.filter(x=>x.totalMatches>0||x.totalGoals>0),E=h==="rating"?[...A].sort((x,S)=>{var P,R;return(((P=m(S.playerId))==null?void 0:P.rating)??0)-(((R=m(x.playerId))==null?void 0:R.rating)??0)}):A,I=x=>x.split(" ").map(S=>S[0]).join("").slice(0,2),v=A.reduce((x,S)=>x+S.totalGoals,0),_=A.reduce((x,S)=>x+S.totalAssists,0),j=A.reduce((x,S)=>x+S.totalMatches,0),N=A.length,D=A.length>0?Math.round(A.reduce((x,S)=>x+S.winRate,0)/A.length):0,T=A.reduce((x,S)=>x+S.cleanSheets,0);return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsx(_s,{style:{margin:0},children:"Статистика гравців"}),l.jsx(Mp,{})]}),l.jsx(m8,{awards:c,title:n?`Нагороди сезону «${n.name}»`:"Нагороди за весь час",playerName:d}),A.length>0&&l.jsxs(T8,{children:[l.jsxs(Xo,{$variant:"primary",children:[l.jsx("div",{className:"stat-value",children:v}),l.jsx("div",{className:"stat-label",children:"Голів"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:_}),l.jsx("div",{className:"stat-label",children:"Асистів"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:j}),l.jsx("div",{className:"stat-label",children:"Ігор"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:N}),l.jsx("div",{className:"stat-label",children:"Гравців"})]}),l.jsxs(Xo,{children:[l.jsxs("div",{className:"stat-value",children:[D,"%"]}),l.jsx("div",{className:"stat-label",children:"Сер. вінрейт"})]}),l.jsxs(Xo,{children:[l.jsx("div",{className:"stat-value",children:T}),l.jsx("div",{className:"stat-label",children:"Сухих матчів"})]})]}),l.jsxs(ye,{children:[l.jsxs(S8,{children:[l.jsx(Od,{$active:h==="rating",onClick:()=>f("rating"),children:"Рейтинг"}),l.jsx(Od,{$active:h==="goals",onClick:()=>f("goals"),children:"Голи"}),l.jsxs(Od,{$active:h==="results",onClick:()=>f("results"),children:[l.jsx("span",{className:"full",children:"Результати"}),l.jsx("span",{className:"short",children:"В-Н-П"})]}),l.jsxs(Od,{$active:h==="coefficients",onClick:()=>f("coefficients"),children:[l.jsx("span",{className:"full",children:"Коефіцієнти"}),l.jsx("span",{className:"short",children:"Середні"})]})]}),A.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає статистики"}),l.jsx("p",{children:"Додайте матчі, щоб побачити статистику гравців"})]}):l.jsx(ki,{children:l.jsxs(I8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{className:"rank",style:{width:"50px"},children:"#"}),l.jsx(fe,{children:"Гравець"}),h==="rating"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},title:"Рейтинг Elo: росте за перемоги, падає за поразки. Перемога над сильнішими дає більше.",children:"Рейтинг"}),l.jsx(fe,{style:{textAlign:"center"},title:"Зміна за останній ігровий день гравця",children:"Зміна"}),l.jsx(fe,{style:{textAlign:"center"},children:"Пік"}),l.jsx(fe,{style:{textAlign:"center"},children:"Ігор"})]}),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:"Голи"}),l.jsx(fe,{style:{textAlign:"center"},children:"Пас"}),l.jsx(fe,{style:{textAlign:"center"},title:"Голи + асисти",children:"Г+П"}),l.jsx(fe,{style:{textAlign:"center"},children:"Ігор"}),l.jsx(fe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(fe,{className:"wide",children:"По командах"})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(fe,{style:{textAlign:"center"},title:"Відсоток перемог",children:"%В"}),l.jsx(fe,{style:{textAlign:"center"},children:"Очки"}),l.jsx(fe,{style:{textAlign:"center"},children:"Сухі"})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(fe,{style:{textAlign:"center"},children:"Г/гра"}),l.jsx(fe,{style:{textAlign:"center"},children:"Г/день"}),l.jsx(fe,{style:{textAlign:"center"},children:"Оч/гра"}),l.jsx(fe,{style:{textAlign:"center"},children:"+/- голи"})]})]})}),l.jsx("tbody",{children:E.map((x,S)=>l.jsxs(ji,{children:[l.jsx(de,{className:"rank",children:l.jsx(v8,{$rank:S+1,children:S+1})}),l.jsx(de,{children:l.jsxs(_8,{children:[l.jsx(w8,{className:"avatar",$rank:S+1,children:I(x.playerName)}),l.jsxs("div",{children:[l.jsx(E8,{className:"name",children:l.jsx(jr,{playerId:x.playerId,children:l.jsx(al,{name:x.playerName})})}),l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c"},children:[x.gameDaysPlayed," днів"]})]})]})}),h==="rating"&&(()=>{const P=m(x.playerId);return P?l.jsxs(l.Fragment,{children:[l.jsxs(de,{style:{textAlign:"center"},children:[l.jsx(Un,{$variant:"goals",children:P.rating}),P.provisional&&l.jsx("div",{style:{fontSize:"11px",color:"#8a8a7c"},title:"Мало матчів, рейтинг ще калібрується",children:"нов."})]}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$size:"sm",$variant:P.lastChange>0?"wins":P.lastChange<0?"losses":"default",children:P.lastChange>0?`▲ ${P.lastChange}`:P.lastChange<0?`▼ ${-P.lastChange}`:"—"})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$size:"sm",children:P.peak})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$variant:"matches",$size:"sm",children:x.totalMatches})})]}):l.jsxs(l.Fragment,{children:[l.jsx(de,{style:{textAlign:"center"},children:l.jsx(KE,{children:"—"})}),l.jsx(de,{}),l.jsx(de,{}),l.jsx(de,{style:{textAlign:"center"},children:x.totalMatches})]})})(),h==="goals"&&l.jsxs(l.Fragment,{children:[l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$variant:"goals",children:x.totalGoals})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{children:x.totalAssists})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$variant:"wins",children:x.goalContributions})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$variant:"matches",children:x.totalMatches})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerMatch,children:x.goalsPerMatch.toFixed(2)})}),l.jsx(de,{className:"wide",children:l.jsx(x8,{children:Object.entries(x.goalsByTeam).length>0?Object.entries(x.goalsByTeam).map(([P,R])=>l.jsxs(RR,{$color:y(P),children:[w(P),": ",R]},P)):l.jsx(KE,{children:"—"})})})]}),h==="results"&&l.jsxs(l.Fragment,{children:[l.jsx(de,{style:{textAlign:"center"},children:l.jsxs(b8,{title:`${x.wins} перемог, ${x.draws} нічиїх, ${x.losses} поразок`,children:[l.jsx(ig,{$type:"win",children:x.wins}),l.jsx(ig,{$type:"draw",children:x.draws}),l.jsx(ig,{$type:"loss",children:x.losses})]})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsxs("div",{children:[l.jsxs(Un,{$variant:x.winRate>=50?"wins":"default",$size:"sm",children:[x.winRate,"%"]}),l.jsx(A8,{$value:x.winRate,$color:x.winRate>=50?"#fffce1":"#8a8a7c"})]})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{$variant:"goals",children:x.points})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Un,{children:x.cleanSheets})})]}),h==="coefficients"&&l.jsxs(l.Fragment,{children:[l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerMatch,children:x.goalsPerMatch.toFixed(2)})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.goalsPerGameDay,children:x.goalsPerGameDay.toFixed(2)})}),l.jsx(de,{style:{textAlign:"center"},children:l.jsx(Ld,{$value:x.pointsPerMatch,children:x.pointsPerMatch.toFixed(2)})}),l.jsxs(de,{style:{textAlign:"center"},children:[l.jsxs(Un,{$variant:x.goalDifference>0?"wins":x.goalDifference<0?"losses":"default",children:[x.goalDifference>0?"+":"",x.goalDifference]}),l.jsxs("div",{style:{fontSize:"11px",color:"#8a8a7c"},children:[x.teamGoalsFor,":",x.teamGoalsAgainst]})]})]})]},x.playerId))})]})})]})]})},C8=[3,5,10],R8=k.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,k8=k.button`
  padding: 6px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.border};
  background: ${({theme:t,$active:e})=>e?t.colors.primaryLight:"transparent"};
  color: ${({theme:t,$active:e})=>e?t.colors.primary:t.colors.text.secondary};
  font-weight: 600;
  cursor: pointer;
`,j8=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,D8=k.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid ${({theme:t})=>t.colors.border};

  &:last-child {
    border-bottom: none;
  }
`,N8=k.div`
  flex: 1;
  min-width: 0;
  font-size: 15px;
`,$8=k.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,M8=k.div`
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 20px;
  font-weight: 800;
  color: ${({$value:t,theme:e})=>t>=.6?e.colors.success:t<=.4?e.colors.error:e.colors.text.primary};
`,V8=k.div`
  overflow-x: auto;
  -webkit-overflow-scrolling: touch;
`,O8=k.table`
  border-collapse: separate;
  border-spacing: 3px;
  font-size: 12px;
`,L8=k.th`
  text-align: right;
  padding-right: 8px;
  white-space: nowrap;
  font-weight: 600;
  color: ${({theme:t})=>t.colors.text.secondary};
  position: sticky;
  left: 0;
  background: ${({theme:t})=>t.colors.surface};
  z-index: 1;
`,F8=k.th`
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
`,YR=(t,e)=>Math.max(-1,Math.min(1,(t-e)/.3)),QE=(t,e)=>{const n=YR(t,e);return n>=0?`rgba(255, 252, 225, ${.08+.8*n})`:`rgba(255, 138, 122, ${.08+.55*-n})`},z8=(t,e)=>YR(t,e)>.45?"#0e100f":"#fffce1",og=k.td`
  width: 38px;
  min-width: 38px;
  height: 32px;
  text-align: center;
  border-radius: 6px;
  font-weight: 700;
  color: ${({$ink:t,theme:e})=>t??e.colors.text.primary};
  background: ${({$bg:t,theme:e})=>t??e.colors.backgroundSecondary};
`,U8=k.div`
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
`,B8=k.div`
  @media (min-width: 768px) {
    display: none;
  }
`,G8=k.div`
  @media (max-width: 767px) {
    display: none;
  }
`,YE=k.p`
  font-size: 14px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-top: 12px;
`,W8=k.div`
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
`,Fd=t=>`${Math.round(t*100)}%`,H8=()=>{const{players:t}=Ht(),{chemistry:e,playerStats:n}=Vp(),[r,s]=M.useState(3),i=E=>{var I;return((I=t.find(v=>v.id===E))==null?void 0:I.name)??"?"},o=M.useMemo(()=>ER(e,r),[e,r]),a=o.slice(0,5),c=o.slice(Math.max(a.length,o.length-5)).reverse(),d=[...n].filter(E=>E.totalMatches>0).sort((E,I)=>I.totalMatches-E.totalMatches).map(E=>E.playerId),[h,f]=M.useState(""),m=h||d[0]||"",w=m?IR(e,m,r):[],y=yR(n),A=E=>l.jsxs(D8,{children:[l.jsxs(N8,{children:[l.jsx(jr,{playerId:E.a,children:i(E.a)})," + ",l.jsx(jr,{playerId:E.b,children:i(E.b)}),l.jsxs($8,{children:[E.record.matches," матчів разом · ",E.record.wins,"В ",E.record.draws,"Н ",E.record.losses,"П"]})]}),l.jsx(M8,{$value:cr(E.record)-y+.5,title:"Відсоток перемог разом",children:Fd(cr(E.record))})]},`${E.a}-${E.b}`);return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsx(_s,{style:{margin:0},children:"Дуети"}),l.jsx(Mp,{})]}),l.jsx(ye,{children:l.jsxs(R8,{children:["Мінімум матчів разом:",C8.map(E=>l.jsxs(k8,{$active:r===E,onClick:()=>s(E),children:[E,"+"]},E))]})}),o.length===0?l.jsx(ye,{children:l.jsxs(Gt,{children:[l.jsx("p",{children:"Замало даних"}),l.jsxs("p",{children:["Жодна пара ще не зіграла разом ",r,"+ матчів"]})]})}):l.jsxs(j8,{children:[l.jsxs(ye,{children:[l.jsx(Ne,{children:"Найкращі зв'язки"}),a.map(A)]}),c.length>0&&l.jsxs(ye,{children:[l.jsx(Ne,{children:"Не складається"}),c.map(A)]})]}),d.length>1&&l.jsx(B8,{children:l.jsxs(ye,{children:[l.jsx(Ne,{children:"З ким виграє"}),l.jsx(ln,{"aria-label":"Гравець",value:m,onChange:E=>f(E.target.value),style:{marginBottom:12},children:d.map(E=>l.jsx("option",{value:E,children:i(E)},E))}),w.length===0?l.jsxs(YE,{children:["Немає партнерів з ",r,"+ матчами разом"]}):w.map(E=>{const I=cr(E.together);return l.jsxs(W8,{children:[l.jsxs("div",{className:"who",children:[l.jsx(jr,{playerId:E.otherId,children:l.jsx(al,{name:i(E.otherId)})}),l.jsxs("span",{className:"meta",children:[E.together.matches," матчів · ",E.together.wins,"В ",E.together.draws,"Н ",E.together.losses,"П"]})]}),l.jsx("span",{className:"bar","aria-hidden":"true",children:l.jsx("span",{style:{width:`${Math.round(I*100)}%`,background:QE(I,y)}})}),l.jsx("span",{className:"rate",children:Fd(I)})]},E.otherId)}),l.jsxs(YE,{children:["Середнє по лізі ",Fd(y),". Повна карта всіх пар — на комп'ютері."]})]})}),d.length>1&&l.jsx(G8,{children:l.jsxs(ye,{children:[l.jsx(Ne,{children:"Карта: % перемог разом"}),l.jsx(V8,{children:l.jsxs(O8,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx("th",{}),d.map(E=>l.jsx(F8,{children:l.jsx("span",{children:i(E)})},E))]})}),l.jsx("tbody",{children:d.map(E=>l.jsxs("tr",{children:[l.jsx(L8,{children:l.jsx(jr,{playerId:E,children:l.jsx(al,{name:i(E),align:"end"})})}),d.map(I=>{var _;if(E===I)return l.jsx(og,{},I);const v=(_=wR(e,E,I))==null?void 0:_.together;return!v||v.matches<r?l.jsx(og,{title:`${i(E)} + ${i(I)}: ${(v==null?void 0:v.matches)??0} матчів`,children:"·"},I):l.jsx(og,{$bg:QE(cr(v),y),$ink:z8(cr(v),y),title:`${i(E)} + ${i(I)}: ${v.wins}В ${v.draws}Н ${v.losses}П (${v.matches} матчів)`,children:Math.round(cr(v)*100)},I)})]},E))})]})}),l.jsxs(U8,{children:["гірше ",l.jsx("span",{className:"bar"})," краще · середнє по лізі ",Fd(y)," · «·» — менше ",r," ","матчів разом"]})]})})]})},wt={line:"#fffce1",goals:"#fffce1",assists:"#c9c7b4",grid:"#42433d",axisText:"#8a8a7c",surface:"#191919"},JR=(t=600)=>{const e=M.useRef(null),[n,r]=M.useState(t);return M.useEffect(()=>{if(!e.current)return;const s=e.current;r(s.clientWidth||t);const i=new ResizeObserver(o=>{var c;const a=(c=o[0])==null?void 0:c.contentRect.width;a&&r(a)});return i.observe(s),()=>i.disconnect()},[t]),{ref:e,width:n}},XR=(t,e,n=4)=>{t===e&&(t-=1,e+=1);const r=(e-t)/n,s=Math.pow(10,Math.floor(Math.log10(r))),i=[1,2,5,10].map(a=>a*s).find(a=>a>=r)??r,o=[];for(let a=Math.floor(t/i)*i;a<=e+1e-9;a+=i)o.push(Math.round(a));return o[o.length-1]<e&&o.push(o[o.length-1]+i),o},Ff=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short"}),ZR=k.div`
  position: relative;
  width: 100%;

  svg {
    display: block;
    overflow: visible;
  }
`,ek=k.div`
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
`,zd=k.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 3px;
  background: ${({$color:t})=>t};
  margin-right: 6px;
  vertical-align: -1px;
`,q8=k.div`
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: 8px;
`,ag=200,bn={top:16,right:44,bottom:26,left:40},K8=({points:t})=>{const{ref:e,width:n}=JR(),[r,s]=M.useState(null),i=[{gameDayId:"start",date:"",rating:Wn},...t],o=i.map(_=>_.rating),a=XR(Math.min(...o),Math.max(...o)),c=a[0],d=a[a.length-1],h=Math.max(n-bn.left-bn.right,10),f=ag-bn.top-bn.bottom,m=_=>bn.left+(i.length===1?h/2:_/(i.length-1)*h),w=_=>bn.top+f-(_-c)/(d-c||1)*f,y=i.map((_,j)=>`${j===0?"M":"L"}${m(j)},${w(_.rating)}`).join(" "),A=`${y} L${m(i.length-1)},${w(c)} L${m(0)},${w(c)} Z`,E=_=>{const j=_.currentTarget.getBoundingClientRect(),N=_.clientX-j.left,D=Math.round(N/j.width*(i.length-1));s(Math.max(0,Math.min(i.length-1,D)))},I=i[i.length-1],v=Math.max(1,Math.ceil(i.length/Math.max(2,Math.floor(h/70))));return l.jsxs(ZR,{ref:e,children:[l.jsxs("svg",{width:n,height:ag,role:"img","aria-label":`Графік рейтингу, зараз ${I.rating}`,children:[a.map(_=>l.jsxs("g",{children:[l.jsx("line",{x1:bn.left,x2:bn.left+h,y1:w(_),y2:w(_),stroke:wt.grid,strokeWidth:1}),l.jsx("text",{x:bn.left-8,y:w(_),dy:"0.32em",textAnchor:"end",fontSize:11,fill:wt.axisText,children:_})]},_)),i.map((_,j)=>j>0&&(j-1)%v===0?l.jsx("text",{x:m(j),y:ag-6,textAnchor:"middle",fontSize:11,fill:wt.axisText,children:Ff(_.date)},_.gameDayId):null),l.jsx("path",{d:A,fill:wt.line,opacity:.1}),l.jsx("path",{d:y,fill:"none",stroke:wt.line,strokeWidth:2,strokeLinejoin:"round",strokeLinecap:"round"}),l.jsx("circle",{cx:m(i.length-1),cy:w(I.rating),r:5,fill:wt.line,stroke:wt.surface,strokeWidth:2}),l.jsx("text",{x:m(i.length-1)+10,y:w(I.rating),dy:"0.32em",fontSize:12,fontWeight:700,fill:"#fffce1",children:I.rating}),r!==null&&l.jsxs("g",{pointerEvents:"none",children:[l.jsx("line",{x1:m(r),x2:m(r),y1:bn.top,y2:bn.top+f,stroke:wt.axisText,strokeWidth:1}),l.jsx("circle",{cx:m(r),cy:w(i[r].rating),r:5,fill:wt.line,stroke:wt.surface,strokeWidth:2})]}),l.jsx("rect",{x:bn.left,y:bn.top,width:h,height:f,fill:"transparent",onPointerMove:E,onPointerDown:E,onPointerLeave:()=>s(null)})]}),r!==null&&l.jsxs(ek,{$x:m(r),$y:w(i[r].rating),$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:r===0?"Старт":Ff(i[r].date)}),l.jsxs("div",{children:[l.jsx("strong",{children:i[r].rating}),r>0&&l.jsxs("span",{className:"muted",children:[" ","(",i[r].rating-i[r-1].rating>=0?"+":"",i[r].rating-i[r-1].rating,")"]})]})]})]})},lg=180,tr={top:16,right:8,bottom:26,left:32},Q8=2,JE=4,XE=(t,e,n,r,s)=>{const i=Math.min(s,r,n/2);return`M${t},${e+r} L${t},${e+i} Q${t},${e} ${t+i},${e} L${t+n-i},${e} Q${t+n},${e} ${t+n},${e+i} L${t+n},${e+r} Z`},Y8=({days:t})=>{const{ref:e,width:n}=JR(),[r,s]=M.useState(null),i=Math.max(1,...t.map(E=>E.goals+E.assists)),o=XR(0,i,3),a=o[o.length-1],c=Math.max(n-tr.left-tr.right,10),d=lg-tr.top-tr.bottom,h=c/Math.max(t.length,1),f=Math.max(4,Math.min(24,h*.6)),m=E=>tr.left+h*E+h/2,w=E=>E/a*d,y=tr.top+d,A=Math.max(1,Math.ceil(t.length/Math.max(2,Math.floor(c/60))));return l.jsxs(ZR,{ref:e,children:[l.jsxs(q8,{children:[l.jsxs("span",{children:[l.jsx(zd,{$color:wt.goals}),"Голи"]}),l.jsxs("span",{children:[l.jsx(zd,{$color:wt.assists}),"Асисти"]})]}),l.jsxs("svg",{width:n,height:lg,role:"img","aria-label":"Голи та асисти по ігрових днях",children:[o.map(E=>l.jsxs("g",{children:[l.jsx("line",{x1:tr.left,x2:tr.left+c,y1:y-w(E),y2:y-w(E),stroke:wt.grid,strokeWidth:1}),l.jsx("text",{x:tr.left-8,y:y-w(E),dy:"0.32em",textAnchor:"end",fontSize:11,fill:wt.axisText,children:E})]},E)),t.map((E,I)=>{const v=m(I)-f/2,_=w(E.goals),j=w(E.assists),N=E.assists===0;return l.jsxs("g",{opacity:r===null||r===I?1:.5,children:[_>0&&(N?l.jsx("path",{d:XE(v,y-_,f,_,JE),fill:wt.goals}):l.jsx("rect",{x:v,y:y-_,width:f,height:_,fill:wt.goals})),j>0&&l.jsx("path",{d:XE(v,y-_-j-(_>0?Q8:0),f,j,JE),fill:wt.assists}),I%A===0&&l.jsx("text",{x:m(I),y:lg-6,textAnchor:"middle",fontSize:11,fill:wt.axisText,children:Ff(E.date)}),l.jsx("rect",{x:tr.left+h*I,y:tr.top,width:h,height:d,fill:"transparent",onPointerEnter:()=>s(I),onPointerDown:()=>s(I),onPointerLeave:()=>s(null)})]},E.gameDayId)})]}),r!==null&&l.jsxs(ek,{$x:m(r),$y:y-w(t[r].goals+t[r].assists)+24,$flip:m(r)>n*.6,children:[l.jsx("div",{className:"muted",children:Ff(t[r].date)}),l.jsxs("div",{children:[l.jsx(zd,{$color:wt.goals}),"Голи: ",l.jsx("strong",{children:t[r].goals})]}),l.jsxs("div",{children:[l.jsx(zd,{$color:wt.assists}),"Асисти: ",l.jsx("strong",{children:t[r].assists})]})]})]})},Ud=3,J8=k(ye)`
  display: flex;
  align-items: center;
  gap: ${({theme:t})=>t.spacing.lg};
  flex-wrap: wrap;
  background: ${({theme:t})=>t.colors.gradients.hero}, ${({theme:t})=>t.colors.surface};
`,X8=k.div`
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
`,Z8=k.h1`
  font-size: 28px;
  margin-bottom: 4px;
`,eU=k.div`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
`,tU=k.div`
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
`,nU=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,Fr=k.div`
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
`,rU=k.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`,sU=k.span`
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
`,ZE=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,iU=k.div`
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
`,Bd=k.div`
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin: 12px 0 4px;
`,oU=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
  gap: ${({theme:t})=>t.spacing.md};
`,aU=k.div`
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
`,Gd=k.span`
  color: ${({theme:t})=>t.colors.text.secondary};
`,lU=t=>t.split(" ").map(e=>e[0]).join("").slice(0,2),Wd=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),cU=t=>`${t.wins}В ${t.draws}Н ${t.losses}П`,uU=()=>{const{id:t=""}=rp(),e=Si(),{players:n,teams:r,gameDays:s,elo:i,chemistry:o,achievementEvents:a,getPlayerStats:c}=Ht(),{byDay:d}=UR(s),h=M.useMemo(()=>DR(s,d,r).find(G=>G.playerId===t),[s,d,r,t]),f=n.find(G=>G.id===t),m=c().find(G=>G.playerId===t),w=i.ratings[t],y=i.history[t]??[],A=G=>{var se;return((se=n.find(le=>le.id===G))==null?void 0:se.name)??"?"},E=G=>r.find(se=>se.id===G),I=M.useMemo(()=>{const G=Object.values(i.ratings).sort((le,$e)=>$e.rating-le.rating),se=G.findIndex(le=>le.playerId===t);return se>=0?{place:se+1,of:G.length}:null},[i,t]),v=M.useMemo(()=>Sl(s).filter(G=>G.playerId===t),[s,t]),_=v.slice(-10),j=M.useMemo(()=>{const G=new Map(y.map((se,le)=>[se.gameDayId,{rating:se.rating,prev:le>0?y[le-1].rating:Wn}]));return Ri(s).map(se=>{const le=b0(se).find(ee=>ee.playerId===t);if(!le||le.matches===0)return null;const $e=Array.from(new Set(v.filter(ee=>ee.gameDay.id===se.id).map(ee=>ee.teamId))),q=G.get(se.id);return{day:se,s:le,teamIds:$e,rating:q==null?void 0:q.rating,change:q?q.rating-q.prev:void 0}}).filter(se=>se!==null)},[s,t,v,y]),N=j.map(G=>({gameDayId:G.day.id,date:G.day.date,goals:G.s.goals,assists:G.s.assists})),D=IR(o,t,Ud),T=fF(o,t,Ud),x=gF(a,t);if(!f)return l.jsx(nn,{children:l.jsxs(ye,{children:[l.jsx(Gt,{children:l.jsx("p",{children:"Гравця не знайдено"})}),l.jsx("div",{style:{textAlign:"center"},children:l.jsx(oe,{onClick:()=>e("/stats"),children:"← До статистики"})})]})});const S=(G,se)=>{const le=G[se],$e=cr(le);return l.jsxs(iU,{children:[l.jsxs("div",{children:[l.jsx(jr,{playerId:G.otherId,children:A(G.otherId)}),l.jsxs("div",{className:"meta",children:[le.matches," матчів · ",cU(le)]})]}),l.jsxs("span",{className:"rate",children:[Math.round($e*100),"%"]})]},`${se}-${G.otherId}`)},P=D.slice(0,3),R=D.slice(Math.max(P.length,D.length-3)).reverse(),$=T.slice(0,3),C=T.slice(Math.max($.length,T.length-3)).reverse();return l.jsxs(nn,{children:[l.jsxs(J8,{children:[l.jsx(X8,{children:lU(f.name)}),l.jsxs("div",{children:[l.jsx(Z8,{children:f.name}),l.jsxs(eU,{children:[m&&l.jsxs("span",{children:["📅 ",m.gameDaysPlayed," ігрових днів"]}),I&&l.jsxs("span",{children:["🏆 #",I.place," з ",I.of," у рейтингу"]}),m&&m.mvpCount>0&&l.jsxs("span",{children:["🏅 MVP ×",m.mvpCount]})]})]}),l.jsxs(tU,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.rating)??Wn}),l.jsxs("div",{className:"label",children:["⭐ Рейтинг",w!=null&&w.provisional?" · калібрування":"",w&&w.lastChange!==0&&l.jsxs(l.Fragment,{children:[" · ",w.lastChange>0?`▲${w.lastChange}`:`▼${-w.lastChange}`]})]})]})]}),m&&m.totalMatches>0?l.jsxs(l.Fragment,{children:[l.jsxs(nU,{children:[l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.totalMatches}),l.jsx("div",{className:"label",children:"Матчів"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.totalGoals}),l.jsx("div",{className:"label",children:"Голів"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.totalAssists}),l.jsx("div",{className:"label",children:"Асистів"})]}),h&&l.jsxs(Fr,{title:`${h.winnerHits} з ${h.predictions} переможців вгадано`,children:[l.jsx("div",{className:"value",children:h.points}),l.jsx("div",{className:"label",children:"Очок за прогнози"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.goalContributions}),l.jsx("div",{className:"label",children:"Гол+пас"})]}),l.jsxs(Fr,{children:[l.jsxs("div",{className:"value",children:[m.winRate,"%"]}),l.jsx("div",{className:"label",children:"Перемог"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.pointsPerMatch.toFixed(2)}),l.jsx("div",{className:"label",children:"Очок/матч"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:m.cleanSheets}),l.jsx("div",{className:"label",children:"Сухих"})]}),l.jsxs(Fr,{children:[l.jsx("div",{className:"value",children:(w==null?void 0:w.peak)??Wn}),l.jsx("div",{className:"label",children:"Пік рейтингу"})]})]}),l.jsxs(ye,{children:[l.jsxs(Ne,{children:["Форма (останні ",_.length,")"]}),l.jsx(rU,{children:_.map(G=>{var se,le;return l.jsx(sU,{$r:G.result,title:`${Wd(G.gameDay.date)}: ${((se=E(G.teamId))==null?void 0:se.name)??"?"} ${G.goalsFor}:${G.goalsAgainst} ${((le=E(G.opponentTeamId))==null?void 0:le.name)??"?"}`,children:G.result==="W"?"В":G.result==="L"?"П":"Н"},`${G.match.id}`)})})]}),l.jsxs(ZE,{children:[l.jsxs(ye,{children:[l.jsx(Ne,{children:"⭐ Рейтинг"}),y.length>0?l.jsx(K8,{points:y}):l.jsx(Gd,{children:"Ще немає даних"})]}),l.jsxs(ye,{children:[l.jsx(Ne,{children:"Голи та асисти по днях"}),l.jsx(Y8,{days:N})]})]}),l.jsxs(ZE,{children:[l.jsxs(ye,{children:[l.jsx(Ne,{children:"Партнери"}),D.length===0?l.jsxs(Gd,{children:["Потрібно хоча б ",Ud," матчі разом"]}):l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найкраще разом"}),P.map(G=>S(G,"together")),R.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Не складається"}),R.map(G=>S(G,"together"))]})]})]}),l.jsxs(ye,{children:[l.jsx(Ne,{children:"Суперники"}),T.length===0?l.jsxs(Gd,{children:["Потрібно хоча б ",Ud," матчі один проти одного"]}):l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найзручніші"}),$.map(G=>S(G,"against")),C.length>0&&l.jsxs(l.Fragment,{children:[l.jsx(Bd,{children:"Найнезручніші"}),C.map(G=>S(G,"against"))]})]})]})]}),x.length>0&&l.jsxs(ye,{children:[l.jsx(Ne,{children:"Досягнення"}),l.jsx(oU,{children:x.map(G=>l.jsxs(aU,{title:G.def.description,children:[l.jsx("div",{className:"icon",children:G.def.icon}),l.jsxs("div",{className:"title",children:[G.def.title,G.def.repeatable&&G.count>1&&l.jsxs(Gd,{children:[" ×",G.count]})]}),l.jsx("div",{className:"desc",children:G.def.description}),l.jsx("div",{className:"desc",children:G.count>1?`Останнє: ${Wd(G.lastDate)}`:Wd(G.firstDate)})]},G.def.id))})]}),l.jsxs(ye,{children:[l.jsx(Ne,{children:"Історія"}),l.jsx(ki,{children:l.jsxs(Al,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{children:"День"}),l.jsx(fe,{style:{textAlign:"center"},children:"В/Н/П"}),l.jsx(fe,{style:{textAlign:"center"},title:"Голи",children:"Г"}),l.jsx(fe,{style:{textAlign:"center"},title:"Асисти",children:"А"}),l.jsx(fe,{style:{textAlign:"center"},title:"Рейтинг після дня",children:"Рейт."})]})}),l.jsx("tbody",{children:[...j].reverse().map(G=>l.jsxs(ji,{children:[l.jsxs(de,{children:[l.jsx(sn,{to:`/game-day/${G.day.id}`,style:{color:"inherit",fontWeight:600},children:G.day.name}),G.day.mvpPlayerId===t&&" 🏅",l.jsxs("div",{style:{fontSize:"12px",color:"#8a8a7c",display:"flex",flexWrap:"wrap",gap:"4px 10px"},children:[l.jsx("span",{children:Wd(G.day.date)}),G.teamIds.map(se=>{var le,$e;return l.jsxs("span",{style:{color:(le=E(se))==null?void 0:le.color,whiteSpace:"nowrap"},children:["● ",(($e=E(se))==null?void 0:$e.name)??"?"]},se)})]})]}),l.jsxs(de,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[G.s.wins,"/",G.s.draws,"/",G.s.losses]}),l.jsx(de,{style:{textAlign:"center"},children:G.s.goals||"—"}),l.jsx(de,{style:{textAlign:"center"},children:G.s.assists||"—"}),l.jsxs(de,{style:{textAlign:"center",whiteSpace:"nowrap"},children:[G.rating??"—",G.change!==void 0&&G.change!==0&&l.jsx("div",{style:{fontSize:"12px",color:G.change>0?"#fffce1":"#ff8a7a"},children:G.change>0?`+${G.change}`:G.change})]})]},G.day.id))})]})})]})]}):l.jsx(ye,{children:l.jsx(Gt,{children:l.jsx("p",{children:"Ще не зіграв жодного матчу"})})}),l.jsx("div",{children:l.jsx(oe,{$variant:"ghost",onClick:()=>e(-1),children:"← Назад"})})]})},dU=k.div`
  display: flex;
  gap: 4px;
  background: ${({theme:t})=>t.colors.backgroundSecondary};
  padding: 4px;
  border-radius: ${({theme:t})=>t.borderRadius.md};
  margin-bottom: ${({theme:t})=>t.spacing.lg};
`,cg=k.button`
  padding: 10px 20px;
  border: none;
  border-radius: ${({theme:t})=>t.borderRadius.sm};
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  background: ${({$active:t,theme:e})=>t?e.colors.secondary:"transparent"};
  color: ${({$active:t,theme:e})=>t?e.colors.text.primary:e.colors.text.secondary};
`,Xs=k.p`
  font-size: 13px;
  color: ${({theme:t})=>t.colors.text.secondary};
  margin-bottom: ${({theme:t})=>t.spacing.md};
`,hU=k.span`
  display: inline-block;
  padding: 3px 10px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  font-size: 12px;
  font-weight: 700;
  background: ${({$admin:t,theme:e})=>t?e.colors.primaryLight:e.colors.backgroundSecondary};
  color: ${({$admin:t,theme:e})=>t?e.colors.primary:e.colors.text.secondary};
`,Ca=k.div`
  font-size: 12px;
  color: ${({theme:t})=>t.colors.text.secondary};
`,z0=k(Al)`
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
`,tx=t=>new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}),fU=()=>{const{user:t}=xr(),{players:e}=Ht(),[n,r]=M.useState(null),[s,i]=M.useState(new Set),[o,a]=M.useState(null);M.useEffect(()=>{const y=kr(Ys(Re,"users"),E=>r(E.docs.map(I=>({uid:I.id,...I.data()})).sort((I,v)=>I.displayName.localeCompare(v.displayName,"uk"))),E=>{console.error("Error loading users:",E),r([])}),A=kr(Ys(Re,"admins"),E=>i(new Set(E.docs.map(I=>I.id))));return()=>{y(),A()}},[]);const c=async(y,A)=>{a(y);try{await A()}catch(E){console.error(E),alert("Не вдалося зберегти зміни")}finally{a(null)}},d=(y,A)=>c(y.uid,()=>rr(et(Re,"users",y.uid),{playerId:A||IL()})),h=y=>{if(window.confirm(`Зробити ${y.displayName} адміністратором? Він зможе змінювати всі дані ліги.`))return c(y.uid,()=>ar(et(Re,"admins",y.uid),{email:y.email??"",grantedBy:t.uid,grantedAt:Date.now()}))},f=y=>{if(window.confirm(`Забрати права адміністратора в ${y.displayName}?`))return c(y.uid,()=>ya(et(Re,"admins",y.uid)))};if(n===null)return l.jsx(Xs,{children:"Завантаження..."});const m=new Map(n.filter(y=>y.playerId).map(y=>[y.playerId,y])),w=y=>{var A;return(A=e.find(E=>E.id===y))==null?void 0:A.name};return l.jsxs(ye,{children:[l.jsxs(Ne,{children:["Користувачі (",n.length,")"]}),l.jsx(Xs,{children:"Гравці реєструються самі через «Увійти → Реєстрація». Прив'яжіть акаунт до гравця, щоб у нього з'явився «Мій профіль». Права адміністратора дозволяють змінювати всі дані; свої права забрати не можна."}),n.length===0?l.jsx(Gt,{children:l.jsx("p",{children:"Ще ніхто не зареєструвався"})}):l.jsx(ki,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{children:"Користувач"}),l.jsx(fe,{children:"Гравець"}),l.jsx(fe,{children:"Роль"}),l.jsx(fe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:n.map(y=>{const A=s.has(y.uid),E=y.uid===(t==null?void 0:t.uid);return l.jsxs(ji,{children:[l.jsxs(de,{children:[l.jsx("strong",{children:y.displayName}),E&&l.jsx(Ca,{as:"span",children:" (ви)"}),l.jsx(Ca,{children:y.email??"—"})]}),l.jsxs(de,{children:[l.jsxs(ln,{"aria-label":`Гравець для ${y.displayName}`,value:y.playerId??"",disabled:o===y.uid,onChange:I=>d(y,I.target.value),style:{minWidth:"180px"},children:[l.jsx("option",{value:"",children:"— не прив'язано —"}),e.slice().sort((I,v)=>I.name.localeCompare(v.name,"uk")).map(I=>{const v=m.get(I.id);return l.jsxs("option",{value:I.id,children:[I.name,v&&v.uid!==y.uid?` (вже: ${v.displayName})`:""]},I.id)})]}),y.playerId&&!w(y.playerId)&&l.jsx(Ca,{children:"Гравця видалено"})]}),l.jsx(de,{children:l.jsx(hU,{$admin:A,children:A?"⚙️ Адмін":"Гравець"})}),l.jsx(de,{style:{textAlign:"right"},children:A?l.jsx(oe,{$variant:"ghost",$size:"sm",disabled:E||o===y.uid,title:E?"Свої права забрати не можна":void 0,onClick:()=>f(y),children:"Забрати адміна"}):l.jsx(oe,{$variant:"secondary",$size:"sm",disabled:o===y.uid,onClick:()=>h(y),children:"Зробити адміном"})})]},y.uid)})})]})})]})},pU=()=>{const{seasons:t,gameDays:e,addSeason:n,updateSeason:r,deleteSeason:s}=Ht(),[i,o]=M.useState(null),[a,c]=M.useState(""),[d,h]=M.useState(""),[f,m]=M.useState(""),w=e.map(D=>D.date).sort(),y=()=>{o(null),c(""),h(""),m("")},A=D=>{o(D.id),c(D.name),h(D.startDate),m(D.endDate)},E=D=>{c(String(D)),h(`${D}-01-01`),m(`${D}-12-31`)},I=()=>{w.length!==0&&(c(`${w[0].slice(0,4)}/${w[w.length-1].slice(2,4)}`),h(w[0]),m(w[w.length-1]))},v=t.filter(D=>D.id!==i&&d&&f&&D.startDate<=f&&d<=D.endDate),_=a.trim()&&d&&f&&d<=f,j=async()=>{if(!_)return;const D={name:a.trim(),startDate:d,endDate:f};i?await r(i,D):await n(D),y()},N=new Date().getFullYear();return l.jsxs(l.Fragment,{children:[l.jsxs(ye,{children:[l.jsx(Ne,{children:i?"✏️ Редагувати сезон":"🆕 Новий сезон"}),l.jsx(Xs,{children:"Сезон — це діапазон дат. Статистика, дуети, рекорди й нагороди фільтруються за вибраним сезоном."}),l.jsxs(xn,{style:{marginBottom:"16px"},children:[l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>E(N),children:[N," рік"]}),l.jsxs(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:()=>E(N+1),children:[N+1," рік"]}),w.length>0&&l.jsx(oe,{type:"button",$variant:"ghost",$size:"sm",onClick:I,children:"Від першого до останнього дня"})]}),l.jsxs(Pt,{children:[l.jsx(It,{children:"Назва"}),l.jsx(ts,{value:a,onChange:D=>c(D.target.value),placeholder:"Наприклад: Сезон 2026",maxLength:60})]}),l.jsxs(vu,{children:[l.jsxs(Pt,{style:{flex:1},children:[l.jsx(It,{children:"Початок"}),l.jsx(ts,{type:"date",value:d,onChange:D=>h(D.target.value)})]}),l.jsxs(Pt,{style:{flex:1},children:[l.jsx(It,{children:"Кінець"}),l.jsx(ts,{type:"date",value:f,onChange:D=>m(D.target.value)})]})]}),d&&f&&d>f&&l.jsx(Xs,{style:{color:"#ff8a7a"},children:"Кінець раніше за початок"}),v.length>0&&l.jsxs(Xs,{style:{color:"#ffc933"},children:["⚠️ Перетинається з: ",v.map(D=>D.name).join(", ")]}),_&&l.jsxs(Xs,{children:["Ігрових днів у цьому діапазоні: ",ex(e,{startDate:d,endDate:f}).length]}),l.jsxs(xn,{children:[l.jsx(oe,{onClick:j,disabled:!_,children:i?"✓ Зберегти":"+ Створити сезон"}),i&&l.jsx(oe,{$variant:"ghost",onClick:y,children:"Скасувати"})]})]}),l.jsxs(ye,{children:[l.jsxs(Ne,{children:["Сезони (",t.length,")"]}),t.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Сезонів ще немає"}),l.jsx("p",{children:"Поки їх немає, вся статистика рахується за весь час"})]}):l.jsx(ki,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{children:"Назва"}),l.jsx(fe,{children:"Дати"}),l.jsx(fe,{style:{textAlign:"center"},children:"Днів"}),l.jsx(fe,{style:{textAlign:"right"},children:"Дії"})]})}),l.jsx("tbody",{children:t.map(D=>l.jsxs(ji,{children:[l.jsx(de,{children:l.jsx("strong",{children:D.name})}),l.jsxs(de,{children:[tx(D.startDate)," — ",tx(D.endDate)]}),l.jsx(de,{style:{textAlign:"center"},children:ex(e,D).length}),l.jsx(de,{style:{textAlign:"right"},children:l.jsxs(xn,{style:{justifyContent:"flex-end"},children:[l.jsx(oe,{$variant:"secondary",$size:"sm",onClick:()=>A(D),children:"✎"}),l.jsx(oe,{$variant:"danger",$size:"sm",onClick:()=>window.confirm(`Видалити сезон «${D.name}»? Ігрові дні залишаться.`)&&s(D.id),children:"✕"})]})})]},D.id))})]})})]})]})},mU=()=>{const{gameDays:t,teams:e}=Ht(),n=Si(),r=H3(t),s=t.filter(c=>c.matches.length>0),i=s.reduce((c,d)=>c+d.matches.length,0),o=r.reduce((c,d)=>c+d.report.incompleteMatches,0),a=c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(ye,{children:[l.jsx(Ne,{children:"Неповні склади"}),l.jsxs(Xs,{children:["Рейтинг і статистика дуетів рахуються лише для записаних гравців. Зараз у ",o," з ",i," матчів (",i?Math.round(o/i*100):0,"%) невідомий склад однієї з команд. Доповніть склади днів нижче (почніть зверху — там найбільше пропусків): гравець, доданий у команду, вважається таким, що грав за неї весь день."]}),r.length===0?l.jsx(Gt,{children:l.jsx("p",{children:"🎉 Усі склади повні"})}):l.jsx(ki,{children:l.jsxs(z0,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{children:"День"}),l.jsx(fe,{style:{textAlign:"center"},children:"Матчів без складу"}),l.jsx(fe,{children:"Чого бракує"}),l.jsx(fe,{style:{textAlign:"right"}})]})}),l.jsx("tbody",{children:r.map(({day:c,report:d})=>l.jsxs(ji,{children:[l.jsxs(de,{children:[l.jsx("strong",{children:c.name}),l.jsx(Ca,{children:tx(c.date)})]}),l.jsxs(de,{style:{textAlign:"center"},children:[d.incompleteMatches," / ",d.matches]}),l.jsxs(de,{children:[d.missingTeamIds.length>0&&l.jsxs(Ca,{children:["Немає гравців: ",d.missingTeamIds.map(a).join(", ")]}),d.thinTeams.length>0&&l.jsxs(Ca,{children:["Мало: ",d.thinTeams.map(h=>`${a(h.teamId)} (${h.players})`).join(", ")]})]}),l.jsx(de,{style:{textAlign:"right"},children:l.jsx(oe,{$size:"sm",$variant:"secondary",onClick:()=>n(`/game-day/${c.id}/edit`),children:"✏️ Доповнити"})})]},c.id))})]})}),s.length>0&&l.jsxs(Xs,{style:{marginTop:16,marginBottom:0},children:["Повних днів: ",s.length-r.length," з ",s.length]})]})},gU=()=>{const{isAdmin:t,isLoading:e}=xr(),n=Si(),[r,s]=M.useState("users");return M.useEffect(()=>{!e&&!t&&n("/")},[t,e,n]),t?l.jsxs(nn,{children:[l.jsx(Di,{children:l.jsx(_s,{style:{margin:0},children:"Адміністрування"})}),l.jsxs(dU,{children:[l.jsx(cg,{$active:r==="users",onClick:()=>s("users"),children:"👥 Користувачі"}),l.jsx(cg,{$active:r==="seasons",onClick:()=>s("seasons"),children:"📅 Сезони"}),l.jsx(cg,{$active:r==="lineups",onClick:()=>s("lineups"),children:"📋 Склади"})]}),r==="users"?l.jsx(fU,{}):r==="seasons"?l.jsx(pU,{}):l.jsx(mU,{})]}):null},yU=3,Op=(t,e,n)=>r=>{const s=r%10,i=r%100,o=s===1&&i!==11?t:s>=2&&s<=4&&(i<12||i>14)?e:n;return`${r} ${o}`},Hd=Op("гол","голи","голів"),qd=Op("матч","матчі","матчів"),xU=Op("день","дні","днів"),vU=Op("асист","асисти","асистів"),_U=t=>String(t),nr=t=>t.filter(e=>e.value>0).sort((e,n)=>n.value-e.value||(e.date??"").localeCompare(n.date??"")).slice(0,yU),ug=(t,e)=>{const n=new Map,r=new Map;return t.forEach(s=>{var o;const i=e(s)?(n.get(s.playerId)??0)+1:0;n.set(s.playerId,i),i>(((o=r.get(s.playerId))==null?void 0:o.value)??0)&&r.set(s.playerId,{value:i,playerIds:[s.playerId],gameDayId:s.gameDay.id,date:s.gameDay.date})}),Array.from(r.values())},wU=(t,e,n)=>{const r=Ri(t),s=Sl(r),i=[],o=[],a=[],c=[],d=[],h=[];r.forEach(y=>{const A={gameDayId:y.id,date:y.date},E=new Map,I=new Map;let v=0;y.matches.forEach(_=>{const j=`${e(_.team1Id)} ${_.score1}:${_.score2} ${e(_.team2Id)}`;i.push({...A,value:Math.abs(_.score1-_.score2),playerIds:[],detail:j}),o.push({...A,value:_.score1+_.score2,playerIds:[],detail:j}),v+=_.score1+_.score2;const N=new Map;_.goals.forEach(D=>{N.set(D.playerId,(N.get(D.playerId)??0)+1),E.set(D.playerId,(E.get(D.playerId)??0)+1),D.assistPlayerId&&I.set(D.assistPlayerId,(I.get(D.assistPlayerId)??0)+1)}),N.forEach((D,T)=>c.push({...A,value:D,playerIds:[T],detail:j}))}),a.push({...A,value:v,playerIds:[],detail:qd(y.matches.length)}),E.forEach((_,j)=>d.push({...A,value:_,playerIds:[j]})),I.forEach((_,j)=>h.push({...A,value:_,playerIds:[j]}))});const f=new Map,m=new Map;r.filter(y=>y.matches.length>0).forEach(y=>{const A=new Set(s.filter(E=>E.gameDay.id===y.id).map(E=>E.playerId));new Set([...f.keys(),...A]).forEach(E=>{var v;const I=A.has(E)?(f.get(E)??0)+1:0;f.set(E,I),I>(((v=m.get(E))==null?void 0:v.value)??0)&&m.set(E,{value:I,playerIds:[E],gameDayId:y.id,date:y.date})})});const w=Object.values(n.ratings).map(y=>{var E;const A=(E=n.history[y.playerId])==null?void 0:E.find(I=>I.rating===y.peak);return{value:y.peak,playerIds:[y.playerId],gameDayId:A==null?void 0:A.gameDayId,date:A==null?void 0:A.date}});return[{id:"biggest-win",icon:"💥",title:"Найбільша перемога",unit:y=>`різниця ${y}`,entries:nr(i)},{id:"highest-scoring",icon:"🎆",title:"Найрезультативніший матч",unit:Hd,entries:nr(o)},{id:"day-goals",icon:"📅",title:"Найрезультативніший день",unit:Hd,entries:nr(a)},{id:"player-match-goals",icon:"🎯",title:"Голів за матч",unit:Hd,entries:nr(c)},{id:"player-day-goals",icon:"⚽",title:"Голів за день",unit:Hd,entries:nr(d)},{id:"player-day-assists",icon:"🅰️",title:"Асистів за день",unit:vU,entries:nr(h)},{id:"win-streak",icon:"🔥",title:"Серія перемог",unit:qd,entries:nr(ug(s,y=>y.result==="W"))},{id:"unbeaten-streak",icon:"🛡️",title:"Без поразок поспіль",unit:qd,entries:nr(ug(s,y=>y.result!=="L"))},{id:"scoring-streak",icon:"📈",title:"Матчів поспіль з голом",unit:qd,entries:nr(ug(s,y=>y.match.goals.some(A=>A.playerId===y.playerId)))},{id:"attendance",icon:"🦾",title:"Ігрових днів поспіль",unit:xU,entries:nr(Array.from(m.values()))},{id:"peak-rating",icon:"⭐",title:"Найвищий рейтинг",unit:_U,entries:nr(w)}].filter(y=>y.entries.length>0)},IU=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: ${({theme:t})=>t.spacing.lg};
`,EU=k(ye)`
  margin: 0;
`,TU=k.div`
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
`,SU=k.div`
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
`,eT=t=>t?new Date(t).toLocaleDateString("uk-UA",{day:"numeric",month:"short",year:"numeric"}):"",AU=["🥇","🥈","🥉"],bU=()=>{const{players:t,teams:e}=Ht(),{season:n,gameDays:r,elo:s}=Vp(),i=M.useMemo(()=>wU(r,c=>{var d;return((d=e.find(h=>h.id===c))==null?void 0:d.name)??"?"},s),[r,e,s]),o=a=>{var c;return((c=t.find(d=>d.id===a))==null?void 0:c.name)??"?"};return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsxs(_s,{style:{margin:0},children:["Рекорди",n?` · ${n.name}`:""]}),l.jsx(Mp,{})]}),i.length===0?l.jsx(ye,{children:l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає рекордів"}),l.jsx("p",{children:"Зіграйте кілька матчів"})]})}):l.jsx(IU,{children:i.map(a=>l.jsxs(EU,{children:[l.jsxs(TU,{children:[l.jsx("span",{className:"icon",children:a.icon}),a.title]}),a.entries.map((c,d)=>l.jsxs(SU,{$first:d===0,children:[l.jsx("span",{className:"place",children:AU[d]}),l.jsxs("div",{className:"who",children:[c.playerIds.length>0?c.playerIds.map(h=>l.jsx(jr,{playerId:h,children:o(h)},h)):c.detail,l.jsxs("div",{className:"meta",children:[c.playerIds.length>0&&c.detail&&`${c.detail} · `,c.gameDayId?l.jsx(sn,{to:`/game-day/${c.gameDayId}`,children:eT(c.date)}):eT(c.date)]})]}),l.jsx("span",{className:"value",children:a.unit(c.value)})]},d))]},a.id))})]})};let Kd=null;const U0=()=>{if(Kd)return Kd;const t=window.AudioContext??window.webkitAudioContext;return t?(Kd=new t,Kd):null},dg=()=>{const t=U0();t&&t.state==="suspended"&&t.resume().catch(()=>{})},Mc=(t,e,n,r,s={})=>{const i=t.createOscillator(),o=t.createGain();if(i.type=s.trill?"square":"sine",i.frequency.value=r,s.trill){const a=t.createOscillator(),c=t.createGain();a.frequency.value=28,c.gain.value=70,a.connect(c).connect(i.frequency),a.start(e),a.stop(e+n)}o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(s.trill?.25:.5,e+.02),o.gain.setValueAtTime(s.trill?.25:.5,e+n-.05),o.gain.exponentialRampToValueAtTime(1e-4,e+n),i.connect(o).connect(t.destination),i.start(e),i.stop(e+n)},tk=t=>{var e;try{(e=navigator.vibrate)==null||e.call(navigator,t)}catch{}},PU=()=>{tk([200,120,200]);const t=U0();if(!t)return;const e=t.currentTime+.05;Mc(t,e,.15,880),Mc(t,e+.28,.15,880)},CU=()=>{tk([500,150,500,150,1200]);const t=U0();if(!t)return;const e=t.currentTime+.05;Mc(t,e,.35,2100,{trill:!0}),Mc(t,e+.5,.35,2100,{trill:!0}),Mc(t,e+1,1.2,2100,{trill:!0})},RU=[5,6,7,8,10,12,15],tT="futsal-league:live-duration",nT="futsal-league:live-rotation",rT="futsal-league:live-signals",kU=(t,e=250)=>{const[n,r]=M.useState(()=>Date.now());return M.useEffect(()=>{if(!t)return;const s=setInterval(()=>r(Date.now()),e);return()=>clearInterval(s)},[t,e]),n},jU=t=>{M.useEffect(()=>{if(!t||!("wakeLock"in navigator))return;let e=null;const n=async()=>{try{e=await navigator.wakeLock.request("screen")}catch{}};n();const r=()=>document.visibilityState==="visible"&&n();return document.addEventListener("visibilitychange",r),()=>{document.removeEventListener("visibilitychange",r),e==null||e.release().catch(()=>{})}},[t])},nk=zn`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
`,DU=k.span`
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: ${({theme:t})=>t.colors.error};
  margin-right: 8px;
  animation: ${nk} 1.2s ease-in-out infinite;
`,sT=k.div`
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
`,NU=k(ye)`
  text-align: center;
  padding: 24px 16px;
`,$U=k.div`
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  gap: 12px;
`,iT=k.div`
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
`,MU=k.div`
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
`,VU=k.div`
  margin-top: 16px;
  font-family: ${({theme:t})=>t.typography.heading};
  font-size: 40px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
  color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.primary};
  ${({$paused:t})=>t&&mn`
      animation: ${nk} 1.5s ease-in-out infinite;
    `}

  small {
    display: block;
    font-size: 14px;
    font-weight: 600;
    color: ${({$over:t,theme:e})=>t?e.colors.error:e.colors.text.secondary};
    animation: none;
  }
`,OU=k.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
`,Qd=k.button`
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
`,hg=k.div`
  display: flex;
  gap: 8px;
  justify-content: center;
  flex-wrap: wrap;
  margin-top: 16px;
`,LU=k.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,FU=k.div`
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
`,zU=k.div`
  position: fixed;
  inset: 0;
  z-index: 2000;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  align-items: flex-end;
  justify-content: center;
`,UU=k.div`
  width: 100%;
  max-width: 560px;
  max-height: 85vh;
  overflow-y: auto;
  background: ${({theme:t})=>t.colors.surface};
  border-radius: ${({theme:t})=>t.borderRadius.xl} ${({theme:t})=>t.borderRadius.xl} 0 0;
  padding: 20px 16px calc(20px + env(safe-area-inset-bottom));
`,oT=k.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 8px;
  margin: 12px 0 16px;
`,Yd=k.button`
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
`,aT=k.button`
  padding: 8px 14px;
  border-radius: ${({theme:t})=>t.borderRadius.full};
  border: 1px solid ${({$active:t,theme:e})=>t?e.colors.primary:e.colors.border};
  background: ${({$active:t,theme:e})=>t?e.colors.primaryLight:"transparent"};
  color: ${({theme:t})=>t.colors.text.primary};
  font-weight: 600;
  cursor: pointer;
`,BU=k.p`
  color: ${({theme:t})=>t.colors.text.secondary};
  font-size: 14px;
  margin: 4px 0 16px;
`,GU=k.div`
  display: flex;
  justify-content: space-between;
  padding: 8px 0;
  border-top: 1px solid ${({theme:t})=>t.colors.border};
  font-size: 14px;

  &:first-of-type {
    border-top: none;
  }
`,WU=()=>{const{id:t=""}=rp(),{getGameDay:e,teams:n,players:r,live:s}=Ht(),{isAdmin:i}=xr(),o=e(t),a=(o==null?void 0:o.liveMatch)??null,c=kU(!!a&&a.runningSince!==null);jU(!!a&&i);const[d,h]=M.useState(()=>{try{return localStorage.getItem(rT)!=="off"}catch{return!0}}),f=V=>{h(V),V&&dg();try{localStorage.setItem(rT,V?"on":"off")}catch{}};M.useEffect(()=>{if(i)return document.addEventListener("pointerdown",dg),()=>document.removeEventListener("pointerdown",dg)},[i]);const m=a?a.durationMin*6e4-Rh(a,c):null,w=M.useRef(null);M.useEffect(()=>{if(!a||m===null){w.current=null;return}const V=w.current;w.current={startedAt:a.startedAt,ms:m},!(!V||V.startedAt!==a.startedAt||!i||!d)&&sF(V.ms,m,a.durationMin).forEach(he=>he==="one-minute"?PU():CU())},[a,m,i,d]);const[y,A]=M.useState(null),[E,I]=M.useState(()=>{try{return localStorage.getItem(nT)==="winner-stays"?"winner-stays":"round-robin"}catch{return"round-robin"}}),v=V=>{I(V);try{localStorage.setItem(nT,V)}catch{}},[_,j]=M.useState(()=>{try{return Number(localStorage.getItem(tT))||7}catch{return 7}}),N=V=>n.find(he=>he.id===V),D=V=>{var he;return((he=N(V))==null?void 0:he.name)??"?"},T=V=>{var he;return((he=N(V))==null?void 0:he.color)??"#8a8a7c"},x=V=>{var he;return((he=r.find(_e=>_e.id===V))==null?void 0:he.name)??"?"},S=M.useMemo(()=>{if(!o)return[];const V=n.filter(he=>o.playerTeamAssignments.some(_e=>_e.teamId===he.id)||o.matches.some(_e=>_e.team1Id===he.id||_e.team2Id===he.id)).map(he=>he.id);return V.length>=2?V:n.map(he=>he.id)},[o,n]),P=o?Z5(o,S,E,D):null,[R,$]=M.useState(""),[C,G]=M.useState(""),se=(o==null?void 0:o.matches.length)??0;if(M.useEffect(()=>{P&&($(P.team1Id),G(P.team2Id))},[se,E,P==null?void 0:P.team1Id,P==null?void 0:P.team2Id]),!o)return l.jsx(nn,{children:l.jsx(ye,{children:l.jsx(Gt,{children:l.jsx("p",{children:"Ігровий день не знайдено"})})})});const le=V=>{V.catch(()=>{})},$e=()=>{if(!a){try{localStorage.setItem(tT,String(_))}catch{}le(s.start(o.id,nF(R,C,_,Date.now())))}},q=(V,he,_e)=>{if(A(null),!a)return;const ft={id:Ls(),playerId:he,teamId:V,minute:tF(a,Date.now()),..._e?{assistPlayerId:_e}:{}};le(s.addGoal(o.id,ft,V===a.team1Id?1:2))},ee=()=>{const V=a==null?void 0:a.goals[a.goals.length-1];!a||!V||le(s.removeGoal(o.id,V,V.teamId===a.team1Id?1:2))},ae=(V,he)=>o.playerTeamAssignments.filter(_e=>E0(o,_e.playerId,V.startedAt)===he).map(_e=>r.find(ft=>ft.id===_e.playerId)).filter(_e=>!!_e).sort((_e,ft)=>_e.name.localeCompare(ft.name,"uk")),ve=Wu(o.matches).slice(-5).reverse();if(!a)return l.jsxs(nn,{children:[l.jsxs(sT,{children:[l.jsxs("h1",{children:["🔴 Live · ",o.name]}),l.jsx(sn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),i?l.jsxs(ye,{children:[l.jsxs(Ne,{children:["Наступний матч #",o.matches.length+1]}),l.jsx(hg,{style:{justifyContent:"flex-start",marginTop:0,marginBottom:8},role:"radiogroup","aria-label":"Система ротації",children:Object.keys(rE).map(V=>l.jsx(aT,{role:"radio","aria-checked":E===V,$active:E===V,onClick:()=>v(V),children:rE[V]},V))}),P&&l.jsxs(BU,{children:["💡 ",P.reason]}),l.jsxs(vu,{style:{marginBottom:16},children:[l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsx(It,{children:"Команда 1"}),l.jsx(ln,{value:R,onChange:V=>$(V.target.value),"aria-label":"Команда 1",children:n.map(V=>l.jsx("option",{value:V.id,children:V.name},V.id))})]}),l.jsxs(Pt,{style:{flex:1,margin:0},children:[l.jsx(It,{children:"Команда 2"}),l.jsx(ln,{value:C,onChange:V=>G(V.target.value),"aria-label":"Команда 2",children:n.filter(V=>V.id!==R).map(V=>l.jsx("option",{value:V.id,children:V.name},V.id))})]})]}),l.jsx(It,{children:"Тривалість, хв"}),l.jsx(hg,{style:{justifyContent:"flex-start",marginTop:8,marginBottom:20},children:RU.map(V=>l.jsx(aT,{$active:_===V,onClick:()=>j(V),children:V},V))}),l.jsx(Qd,{style:{width:"100%"},onClick:$e,disabled:!R||!C||R===C,children:"Почати матч"})]}):l.jsx(ye,{children:l.jsxs(Gt,{children:[l.jsx("p",{children:"Зараз матч не йде"}),l.jsx("p",{children:"Сторінка оновиться сама, щойно почнеться наступний"})]})}),ve.length>0&&l.jsxs(ye,{children:[l.jsx(Ne,{children:"Останні матчі"}),ve.map(V=>l.jsxs(GU,{children:[l.jsxs("span",{children:[D(V.team1Id)," — ",D(V.team2Id)]}),l.jsxs("strong",{children:[V.score1,":",V.score2]})]},V.id))]})]});const ue=Rh(a,c),He=a.durationMin*6e4-ue,Ae=He<0,Be=a.runningSince===null;return l.jsxs(nn,{children:[l.jsxs(sT,{children:[l.jsxs("h1",{children:[l.jsx(DU,{}),"Матч #",o.matches.length+1]}),l.jsx(sn,{to:`/game-day/${o.id}`,children:"← До дня"})]}),l.jsxs(NU,{children:[l.jsxs($U,{children:[l.jsx(iT,{$color:T(a.team1Id),children:D(a.team1Id)}),l.jsxs(MU,{"aria-live":"polite",children:[a.score1,l.jsx("span",{children:":"}),a.score2]}),l.jsx(iT,{$color:T(a.team2Id),children:D(a.team2Id)})]}),l.jsxs(VU,{$over:Ae,$paused:Be,"aria-label":"Час матчу",children:[Ym(ue),l.jsxs("small",{children:[Be?"⏸ пауза · ":"",Ae?`час вийшов · +${Ym(He)}`:`залишилось ${Ym(He)}`]})]}),i&&l.jsxs(l.Fragment,{children:[l.jsxs(OU,{children:[l.jsxs(Qd,{$color:T(a.team1Id),onClick:()=>A({teamId:a.team1Id,step:"scorer"}),children:["⚽ Гол ",D(a.team1Id)]}),l.jsxs(Qd,{$color:T(a.team2Id),onClick:()=>A({teamId:a.team2Id,step:"scorer"}),children:["⚽ Гол ",D(a.team2Id)]})]}),l.jsxs(hg,{children:[Be?l.jsx(oe,{$variant:"secondary",onClick:()=>le(s.resume(o.id,Date.now())),children:"▶️ Продовжити"}):l.jsx(oe,{$variant:"secondary",onClick:()=>le(s.pause(o.id,Rh(a,Date.now()))),children:"⏸ Пауза"}),l.jsx(oe,{$variant:"ghost",disabled:a.goals.length===0,onClick:ee,children:"↶ Скасувати гол"}),l.jsx(oe,{$variant:"ghost","aria-pressed":d,title:"Сигнал за 1 хвилину до кінця і фінальний свисток",onClick:()=>f(!d),children:d?"🔔 Сигнали":"🔕 Без сигналів"})]})]})]}),a.goals.length>0&&l.jsxs(ye,{children:[l.jsx(Ne,{children:"Голи"}),l.jsx(LU,{children:[...a.goals].reverse().map(V=>l.jsxs(FU,{$color:T(V.teamId),children:[l.jsxs("span",{className:"minute",children:[V.minute,"'"]}),l.jsxs("span",{children:["⚽ ",V.playerId?x(V.playerId):"Невідомий автор",V.assistPlayerId&&l.jsxs("span",{className:"assist",children:[" · 🅰️ ",x(V.assistPlayerId)]})]})]},V.id))})]}),i&&l.jsx(ye,{children:l.jsxs(HU,{children:[l.jsx(Qd,{onClick:()=>window.confirm(`Завершити матч з рахунком ${a.score1}:${a.score2}?`)&&le(s.finish(o.id,a)),children:"🏁 Завершити матч"}),l.jsx(oe,{$variant:"ghost",onClick:()=>window.confirm("Скасувати матч? Рахунок і голи не збережуться.")&&le(s.cancel(o.id)),children:"✕ Скасувати матч"})]})}),y&&l.jsx(zU,{onClick:()=>A(null),children:l.jsxs(UU,{onClick:V=>V.stopPropagation(),role:"dialog","aria-label":"Гол",children:[y.step==="scorer"?l.jsxs(l.Fragment,{children:[l.jsxs(Ne,{style:{marginBottom:0},children:["Хто забив за «",D(y.teamId),"»?"]}),l.jsxs(oT,{children:[ae(a,y.teamId).map(V=>l.jsx(Yd,{onClick:()=>A({teamId:y.teamId,step:"assist",scorerId:V.id}),children:V.name},V.id)),l.jsx(Yd,{$muted:!0,onClick:()=>q(y.teamId,""),children:"Невідомо"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs(Ne,{style:{marginBottom:0},children:["🅰️ Хто віддав пас на ",x(y.scorerId),"?"]}),l.jsxs(oT,{children:[ae(a,y.teamId).filter(V=>V.id!==y.scorerId).map(V=>l.jsx(Yd,{onClick:()=>q(y.teamId,y.scorerId,V.id),children:V.name},V.id)),l.jsx(Yd,{$muted:!0,onClick:()=>q(y.teamId,y.scorerId),children:"Без асиста"})]})]}),l.jsx(oe,{$variant:"ghost",onClick:()=>A(null),style:{width:"100%"},children:"Скасувати"})]})})]})},HU=k.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`,qU=k.p`
  font-size: 15px;
  line-height: 1.45;
  color: ${({theme:t})=>t.colors.text.muted};
  margin-bottom: 24px;
  max-width: 720px;
`,KU=k(Al)`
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
`,QU=()=>{const{players:t,teams:e}=Ht(),{gameDays:n,season:r}=Vp(),{byDay:s,loading:i}=UR(n),o=M.useMemo(()=>DR(n,s,e),[n,s,e]),a=c=>{var d;return((d=t.find(h=>h.id===c))==null?void 0:d.name)??"?"};return l.jsxs(nn,{children:[l.jsxs(Di,{children:[l.jsxs(_s,{children:["Прогнози",r?` · ${r.name}`:""]}),l.jsx(Mp,{})]}),l.jsxs(qU,{children:["Перед ігровим днем гравці ліги вгадують, яка команда виграє день (",R0," очки) і хто стане бомбардиром дня (",k0," очки). Прогноз можна змінювати до кінця ",Wr,"-го матчу. Очки нараховуються, коли день завершився."]}),l.jsx(ye,{children:i?l.jsx("p",{style:{color:"#8a8a7c"},children:"Завантаження…"}):o.length===0?l.jsxs(Gt,{children:[l.jsx("p",{children:"Ще немає результатів"}),l.jsx("span",{children:"Зроби прогноз на сторінці найближчого ігрового дня — таблиця зʼявиться після його завершення."})]}):l.jsx(ki,{children:l.jsxs(KU,{children:[l.jsx("thead",{children:l.jsxs("tr",{children:[l.jsx(fe,{children:"#"}),l.jsx(fe,{children:"Гравець"}),l.jsx(fe,{title:"Очки",children:"О"}),l.jsx(fe,{title:"Скільки разів вгадав переможця дня",children:"Перем."}),l.jsx(fe,{title:"Скільки разів вгадав бомбардира",children:"Бомб."}),l.jsx(fe,{title:"Прогнозів зроблено",children:"Прогн."}),l.jsx(fe,{title:"Найдовша серія вгаданих переможців",children:"Серія"})]})}),l.jsx("tbody",{children:o.map((c,d)=>l.jsxs(ji,{children:[l.jsx(de,{children:d+1}),l.jsx(de,{children:l.jsx(jr,{playerId:c.playerId,children:l.jsx(al,{name:a(c.playerId)})})}),l.jsx(de,{className:"points",children:c.points}),l.jsx(de,{children:c.winnerHits}),l.jsx(de,{children:c.scorerHits}),l.jsx(de,{children:c.predictions}),l.jsx(de,{children:c.bestStreak})]},c.playerId))})]})})})]})},YU=zn`
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.55; transform: scale(0.96); }
`,JU=k.div`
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
    animation: ${YU} 1.6s ease-in-out infinite;
  }
`,XU=k.footer`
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
`,ZU=k.main`
  @media (max-width: 767px) {
    padding-bottom: calc(${C0}px + env(safe-area-inset-bottom, 0px));
  }
`,eB=()=>{const{pathname:t}=Do(),e=PD();return M.useEffect(()=>{e!=="POP"&&window.scrollTo({top:0,left:0,behavior:"instant"})},[t,e]),null},tB=()=>{const{isLoading:t}=Ht();return t?l.jsxs(JU,{children:[l.jsx("img",{src:"/futsal-league/logo.png",alt:""}),"Завантаження..."]}):l.jsxs(ZD,{basename:"/futsal-league",children:[l.jsx(eB,{}),l.jsx(p3,{}),l.jsx(ZU,{children:l.jsxs(HD,{children:[l.jsx(on,{path:"/",element:l.jsx(B3,{})}),l.jsx(on,{path:"/game-day/new",element:l.jsx(kE,{})}),l.jsx(on,{path:"/game-day/:id",element:l.jsx(H9,{})}),l.jsx(on,{path:"/game-day/:id/edit",element:l.jsx(kE,{})}),l.jsx(on,{path:"/game-day/:id/live",element:l.jsx(WU,{})}),l.jsx(on,{path:"/players",element:l.jsx(e8,{})}),l.jsx(on,{path:"/players/:id",element:l.jsx(uU,{})}),l.jsx(on,{path:"/teams",element:l.jsx(d8,{})}),l.jsx(on,{path:"/stats",element:l.jsx(P8,{})}),l.jsx(on,{path:"/duos",element:l.jsx(H8,{})}),l.jsx(on,{path:"/chemistry",element:l.jsx(GD,{to:"/duos",replace:!0})}),l.jsx(on,{path:"/admin",element:l.jsx(gU,{})}),l.jsx(on,{path:"/records",element:l.jsx(bU,{})}),l.jsx(on,{path:"/predictions",element:l.jsx(QU,{})})]})}),l.jsx(XU,{children:l.jsxs("div",{children:[l.jsx("span",{children:"Futsal League"}),l.jsx("span",{children:"{ Ліга друзів }"})]})}),l.jsx(NF,{})]})};function nB(){return l.jsxs(e$,{theme:EF,children:[l.jsx(IF,{}),l.jsx(_F,{children:l.jsx(xF,{children:l.jsx(tB,{})})})]})}fg.createRoot(document.getElementById("root")).render(l.jsx(cn.StrictMode,{children:l.jsx(nB,{})}));
