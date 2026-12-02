(function(){const I=document.createElement("link").relList;if(I&&I.supports&&I.supports("modulepreload"))return;for(const P of document.querySelectorAll('link[rel="modulepreload"]'))y0(P);new MutationObserver(P=>{for(const D of P)if(D.type==="childList")for(const i0 of D.addedNodes)i0.tagName==="LINK"&&i0.rel==="modulepreload"&&y0(i0)}).observe(document,{childList:!0,subtree:!0});function f(P){const D={};return P.integrity&&(D.integrity=P.integrity),P.referrerPolicy&&(D.referrerPolicy=P.referrerPolicy),P.crossOrigin==="use-credentials"?D.credentials="include":P.crossOrigin==="anonymous"?D.credentials="omit":D.credentials="same-origin",D}function y0(P){if(P.ep)return;P.ep=!0;const D=f(P);fetch(P.href,D)}})();function wt(x){return x&&x.__esModule&&Object.prototype.hasOwnProperty.call(x,"default")?x.default:x}var v7={exports:{}},R={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y8;function Lt(){if(y8)return R;y8=1;var x=Symbol.for("react.element"),I=Symbol.for("react.portal"),f=Symbol.for("react.fragment"),y0=Symbol.for("react.strict_mode"),P=Symbol.for("react.profiler"),D=Symbol.for("react.provider"),i0=Symbol.for("react.context"),f0=Symbol.for("react.forward_ref"),r0=Symbol.for("react.suspense"),M0=Symbol.for("react.memo"),Y0=Symbol.for("react.lazy"),q=Symbol.iterator;function a0(s){return s===null||typeof s!="object"?null:(s=q&&s[q]||s["@@iterator"],typeof s=="function"?s:null)}var A0={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},S0=Object.assign,G={};function j(s,Z,T){this.props=s,this.context=Z,this.refs=G,this.updater=T||A0}j.prototype.isReactComponent={},j.prototype.setState=function(s,Z){if(typeof s!="object"&&typeof s!="function"&&s!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,s,Z,"setState")},j.prototype.forceUpdate=function(s){this.updater.enqueueForceUpdate(this,s,"forceUpdate")};function n1(){}n1.prototype=j.prototype;function z0(s,Z,T){this.props=s,this.context=Z,this.refs=G,this.updater=T||A0}var U=z0.prototype=new n1;U.constructor=z0,S0(U,j.prototype),U.isPureReactComponent=!0;var $=Array.isArray,p0=Object.prototype.hasOwnProperty,u0={current:null},Z0={key:!0,ref:!0,__self:!0,__source:!0};function R0(s,Z,T){var O,B={},A=null,K=null;if(Z!=null)for(O in Z.ref!==void 0&&(K=Z.ref),Z.key!==void 0&&(A=""+Z.key),Z)p0.call(Z,O)&&!Z0.hasOwnProperty(O)&&(B[O]=Z[O]);var W=arguments.length-2;if(W===1)B.children=T;else if(1<W){for(var b=Array(W),$0=0;$0<W;$0++)b[$0]=arguments[$0+2];B.children=b}if(s&&s.defaultProps)for(O in W=s.defaultProps,W)B[O]===void 0&&(B[O]=W[O]);return{$$typeof:x,type:s,key:A,ref:K,props:B,_owner:u0.current}}function p1(s,Z){return{$$typeof:x,type:s.type,key:Z,ref:s.ref,props:s.props,_owner:s._owner}}function X0(s){return typeof s=="object"&&s!==null&&s.$$typeof===x}function G1(s){var Z={"=":"=0",":":"=2"};return"$"+s.replace(/[=:]/g,function(T){return Z[T]})}var h1=/\/+/g;function V0(s,Z){return typeof s=="object"&&s!==null&&s.key!=null?G1(""+s.key):Z.toString(36)}function r1(s,Z,T,O,B){var A=typeof s;(A==="undefined"||A==="boolean")&&(s=null);var K=!1;if(s===null)K=!0;else switch(A){case"string":case"number":K=!0;break;case"object":switch(s.$$typeof){case x:case I:K=!0}}if(K)return K=s,B=B(K),s=O===""?"."+V0(K,0):O,$(B)?(T="",s!=null&&(T=s.replace(h1,"$&/")+"/"),r1(B,Z,T,"",function($0){return $0})):B!=null&&(X0(B)&&(B=p1(B,T+(!B.key||K&&K.key===B.key?"":(""+B.key).replace(h1,"$&/")+"/")+s)),Z.push(B)),1;if(K=0,O=O===""?".":O+":",$(s))for(var W=0;W<s.length;W++){A=s[W];var b=O+V0(A,W);K+=r1(A,Z,T,b,B)}else if(b=a0(s),typeof b=="function")for(s=b.call(s),W=0;!(A=s.next()).done;)A=A.value,b=O+V0(A,W++),K+=r1(A,Z,T,b,B);else if(A==="object")throw Z=String(s),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(s).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.");return K}function f1(s,Z,T){if(s==null)return s;var O=[],B=0;return r1(s,O,"","",function(A){return Z.call(T,A,B++)}),O}function O0(s){if(s._status===-1){var Z=s._result;Z=Z(),Z.then(function(T){(s._status===0||s._status===-1)&&(s._status=1,s._result=T)},function(T){(s._status===0||s._status===-1)&&(s._status=2,s._result=T)}),s._status===-1&&(s._status=0,s._result=Z)}if(s._status===1)return s._result.default;throw s._result}var c0={current:null},g={transition:null},z={ReactCurrentDispatcher:c0,ReactCurrentBatchConfig:g,ReactCurrentOwner:u0};function w(){throw Error("act(...) is not supported in production builds of React.")}return R.Children={map:f1,forEach:function(s,Z,T){f1(s,function(){Z.apply(this,arguments)},T)},count:function(s){var Z=0;return f1(s,function(){Z++}),Z},toArray:function(s){return f1(s,function(Z){return Z})||[]},only:function(s){if(!X0(s))throw Error("React.Children.only expected to receive a single React element child.");return s}},R.Component=j,R.Fragment=f,R.Profiler=P,R.PureComponent=z0,R.StrictMode=y0,R.Suspense=r0,R.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=z,R.act=w,R.cloneElement=function(s,Z,T){if(s==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+s+".");var O=S0({},s.props),B=s.key,A=s.ref,K=s._owner;if(Z!=null){if(Z.ref!==void 0&&(A=Z.ref,K=u0.current),Z.key!==void 0&&(B=""+Z.key),s.type&&s.type.defaultProps)var W=s.type.defaultProps;for(b in Z)p0.call(Z,b)&&!Z0.hasOwnProperty(b)&&(O[b]=Z[b]===void 0&&W!==void 0?W[b]:Z[b])}var b=arguments.length-2;if(b===1)O.children=T;else if(1<b){W=Array(b);for(var $0=0;$0<b;$0++)W[$0]=arguments[$0+2];O.children=W}return{$$typeof:x,type:s.type,key:B,ref:A,props:O,_owner:K}},R.createContext=function(s){return s={$$typeof:i0,_currentValue:s,_currentValue2:s,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},s.Provider={$$typeof:D,_context:s},s.Consumer=s},R.createElement=R0,R.createFactory=function(s){var Z=R0.bind(null,s);return Z.type=s,Z},R.createRef=function(){return{current:null}},R.forwardRef=function(s){return{$$typeof:f0,render:s}},R.isValidElement=X0,R.lazy=function(s){return{$$typeof:Y0,_payload:{_status:-1,_result:s},_init:O0}},R.memo=function(s,Z){return{$$typeof:M0,type:s,compare:Z===void 0?null:Z}},R.startTransition=function(s){var Z=g.transition;g.transition={};try{s()}finally{g.transition=Z}},R.unstable_act=w,R.useCallback=function(s,Z){return c0.current.useCallback(s,Z)},R.useContext=function(s){return c0.current.useContext(s)},R.useDebugValue=function(){},R.useDeferredValue=function(s){return c0.current.useDeferredValue(s)},R.useEffect=function(s,Z){return c0.current.useEffect(s,Z)},R.useId=function(){return c0.current.useId()},R.useImperativeHandle=function(s,Z,T){return c0.current.useImperativeHandle(s,Z,T)},R.useInsertionEffect=function(s,Z){return c0.current.useInsertionEffect(s,Z)},R.useLayoutEffect=function(s,Z){return c0.current.useLayoutEffect(s,Z)},R.useMemo=function(s,Z){return c0.current.useMemo(s,Z)},R.useReducer=function(s,Z,T){return c0.current.useReducer(s,Z,T)},R.useRef=function(s){return c0.current.useRef(s)},R.useState=function(s){return c0.current.useState(s)},R.useSyncExternalStore=function(s,Z,T){return c0.current.useSyncExternalStore(s,Z,T)},R.useTransition=function(){return c0.current.useTransition()},R.version="18.3.1",R}var g8;function k8(){return g8||(g8=1,v7.exports=Lt()),v7.exports}var T0=k8();const n0=wt(T0);var x4={},F7={exports:{}},B0={},w7={exports:{}},L7={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v8;function St(){return v8||(v8=1,(function(x){function I(g,z){var w=g.length;g.push(z);e:for(;0<w;){var s=w-1>>>1,Z=g[s];if(0<P(Z,z))g[s]=z,g[w]=Z,w=s;else break e}}function f(g){return g.length===0?null:g[0]}function y0(g){if(g.length===0)return null;var z=g[0],w=g.pop();if(w!==z){g[0]=w;e:for(var s=0,Z=g.length,T=Z>>>1;s<T;){var O=2*(s+1)-1,B=g[O],A=O+1,K=g[A];if(0>P(B,w))A<Z&&0>P(K,B)?(g[s]=K,g[A]=w,s=A):(g[s]=B,g[O]=w,s=O);else if(A<Z&&0>P(K,w))g[s]=K,g[A]=w,s=A;else break e}}return z}function P(g,z){var w=g.sortIndex-z.sortIndex;return w!==0?w:g.id-z.id}if(typeof performance=="object"&&typeof performance.now=="function"){var D=performance;x.unstable_now=function(){return D.now()}}else{var i0=Date,f0=i0.now();x.unstable_now=function(){return i0.now()-f0}}var r0=[],M0=[],Y0=1,q=null,a0=3,A0=!1,S0=!1,G=!1,j=typeof setTimeout=="function"?setTimeout:null,n1=typeof clearTimeout=="function"?clearTimeout:null,z0=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(g){for(var z=f(M0);z!==null;){if(z.callback===null)y0(M0);else if(z.startTime<=g)y0(M0),z.sortIndex=z.expirationTime,I(r0,z);else break;z=f(M0)}}function $(g){if(G=!1,U(g),!S0)if(f(r0)!==null)S0=!0,O0(p0);else{var z=f(M0);z!==null&&c0($,z.startTime-g)}}function p0(g,z){S0=!1,G&&(G=!1,n1(R0),R0=-1),A0=!0;var w=a0;try{for(U(z),q=f(r0);q!==null&&(!(q.expirationTime>z)||g&&!G1());){var s=q.callback;if(typeof s=="function"){q.callback=null,a0=q.priorityLevel;var Z=s(q.expirationTime<=z);z=x.unstable_now(),typeof Z=="function"?q.callback=Z:q===f(r0)&&y0(r0),U(z)}else y0(r0);q=f(r0)}if(q!==null)var T=!0;else{var O=f(M0);O!==null&&c0($,O.startTime-z),T=!1}return T}finally{q=null,a0=w,A0=!1}}var u0=!1,Z0=null,R0=-1,p1=5,X0=-1;function G1(){return!(x.unstable_now()-X0<p1)}function h1(){if(Z0!==null){var g=x.unstable_now();X0=g;var z=!0;try{z=Z0(!0,g)}finally{z?V0():(u0=!1,Z0=null)}}else u0=!1}var V0;if(typeof z0=="function")V0=function(){z0(h1)};else if(typeof MessageChannel<"u"){var r1=new MessageChannel,f1=r1.port2;r1.port1.onmessage=h1,V0=function(){f1.postMessage(null)}}else V0=function(){j(h1,0)};function O0(g){Z0=g,u0||(u0=!0,V0())}function c0(g,z){R0=j(function(){g(x.unstable_now())},z)}x.unstable_IdlePriority=5,x.unstable_ImmediatePriority=1,x.unstable_LowPriority=4,x.unstable_NormalPriority=3,x.unstable_Profiling=null,x.unstable_UserBlockingPriority=2,x.unstable_cancelCallback=function(g){g.callback=null},x.unstable_continueExecution=function(){S0||A0||(S0=!0,O0(p0))},x.unstable_forceFrameRate=function(g){0>g||125<g?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):p1=0<g?Math.floor(1e3/g):5},x.unstable_getCurrentPriorityLevel=function(){return a0},x.unstable_getFirstCallbackNode=function(){return f(r0)},x.unstable_next=function(g){switch(a0){case 1:case 2:case 3:var z=3;break;default:z=a0}var w=a0;a0=z;try{return g()}finally{a0=w}},x.unstable_pauseExecution=function(){},x.unstable_requestPaint=function(){},x.unstable_runWithPriority=function(g,z){switch(g){case 1:case 2:case 3:case 4:case 5:break;default:g=3}var w=a0;a0=g;try{return z()}finally{a0=w}},x.unstable_scheduleCallback=function(g,z,w){var s=x.unstable_now();switch(typeof w=="object"&&w!==null?(w=w.delay,w=typeof w=="number"&&0<w?s+w:s):w=s,g){case 1:var Z=-1;break;case 2:Z=250;break;case 5:Z=1073741823;break;case 4:Z=1e4;break;default:Z=5e3}return Z=w+Z,g={id:Y0++,callback:z,priorityLevel:g,startTime:w,expirationTime:Z,sortIndex:-1},w>s?(g.sortIndex=w,I(M0,g),f(r0)===null&&g===f(M0)&&(G?(n1(R0),R0=-1):G=!0,c0($,w-s))):(g.sortIndex=Z,I(r0,g),S0||A0||(S0=!0,O0(p0))),g},x.unstable_shouldYield=G1,x.unstable_wrapCallback=function(g){var z=a0;return function(){var w=a0;a0=z;try{return g.apply(this,arguments)}finally{a0=w}}}})(L7)),L7}var F8;function kt(){return F8||(F8=1,w7.exports=St()),w7.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var w8;function xt(){if(w8)return B0;w8=1;var x=k8(),I=kt();function f(e){for(var t="https://reactjs.org/docs/error-decoder.html?invariant="+e,l=1;l<arguments.length;l++)t+="&args[]="+encodeURIComponent(arguments[l]);return"Minified React error #"+e+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var y0=new Set,P={};function D(e,t){i0(e,t),i0(e+"Capture",t)}function i0(e,t){for(P[e]=t,e=0;e<t.length;e++)y0.add(t[e])}var f0=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),r0=Object.prototype.hasOwnProperty,M0=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Y0={},q={};function a0(e){return r0.call(q,e)?!0:r0.call(Y0,e)?!1:M0.test(e)?q[e]=!0:(Y0[e]=!0,!1)}function A0(e,t,l,n){if(l!==null&&l.type===0)return!1;switch(typeof t){case"function":case"symbol":return!0;case"boolean":return n?!1:l!==null?!l.acceptsBooleans:(e=e.toLowerCase().slice(0,5),e!=="data-"&&e!=="aria-");default:return!1}}function S0(e,t,l,n){if(t===null||typeof t>"u"||A0(e,t,l,n))return!0;if(n)return!1;if(l!==null)switch(l.type){case 3:return!t;case 4:return t===!1;case 5:return isNaN(t);case 6:return isNaN(t)||1>t}return!1}function G(e,t,l,n,r,a,c){this.acceptsBooleans=t===2||t===3||t===4,this.attributeName=n,this.attributeNamespace=r,this.mustUseProperty=l,this.propertyName=e,this.type=t,this.sanitizeURL=a,this.removeEmptyString=c}var j={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e){j[e]=new G(e,0,!1,e,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(e){var t=e[0];j[t]=new G(t,1,!1,e[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(e){j[e]=new G(e,2,!1,e.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(e){j[e]=new G(e,2,!1,e,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e){j[e]=new G(e,3,!1,e.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(e){j[e]=new G(e,3,!0,e,null,!1,!1)}),["capture","download"].forEach(function(e){j[e]=new G(e,4,!1,e,null,!1,!1)}),["cols","rows","size","span"].forEach(function(e){j[e]=new G(e,6,!1,e,null,!1,!1)}),["rowSpan","start"].forEach(function(e){j[e]=new G(e,5,!1,e.toLowerCase(),null,!1,!1)});var n1=/[\-:]([a-z])/g;function z0(e){return e[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e){var t=e.replace(n1,z0);j[t]=new G(t,1,!1,e,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e){var t=e.replace(n1,z0);j[t]=new G(t,1,!1,e,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(e){var t=e.replace(n1,z0);j[t]=new G(t,1,!1,e,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(e){j[e]=new G(e,1,!1,e.toLowerCase(),null,!1,!1)}),j.xlinkHref=new G("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(e){j[e]=new G(e,1,!1,e.toLowerCase(),null,!0,!0)});function U(e,t,l,n){var r=j.hasOwnProperty(t)?j[t]:null;(r!==null?r.type!==0:n||!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")&&(S0(t,l,r,n)&&(l=null),n||r===null?a0(t)&&(l===null?e.removeAttribute(t):e.setAttribute(t,""+l)):r.mustUseProperty?e[r.propertyName]=l===null?r.type===3?!1:"":l:(t=r.attributeName,n=r.attributeNamespace,l===null?e.removeAttribute(t):(r=r.type,l=r===3||r===4&&l===!0?"":""+l,n?e.setAttributeNS(n,t,l):e.setAttribute(t,l))))}var $=x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,p0=Symbol.for("react.element"),u0=Symbol.for("react.portal"),Z0=Symbol.for("react.fragment"),R0=Symbol.for("react.strict_mode"),p1=Symbol.for("react.profiler"),X0=Symbol.for("react.provider"),G1=Symbol.for("react.context"),h1=Symbol.for("react.forward_ref"),V0=Symbol.for("react.suspense"),r1=Symbol.for("react.suspense_list"),f1=Symbol.for("react.memo"),O0=Symbol.for("react.lazy"),c0=Symbol.for("react.offscreen"),g=Symbol.iterator;function z(e){return e===null||typeof e!="object"?null:(e=g&&e[g]||e["@@iterator"],typeof e=="function"?e:null)}var w=Object.assign,s;function Z(e){if(s===void 0)try{throw Error()}catch(l){var t=l.stack.trim().match(/\n( *(at )?)/);s=t&&t[1]||""}return`
`+s+e}var T=!1;function O(e,t){if(!e||T)return"";T=!0;var l=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(t)if(t=function(){throw Error()},Object.defineProperty(t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(t,[])}catch(h){var n=h}Reflect.construct(e,[],t)}else{try{t.call()}catch(h){n=h}e.call(t.prototype)}else{try{throw Error()}catch(h){n=h}e()}}catch(h){if(h&&n&&typeof h.stack=="string"){for(var r=h.stack.split(`
`),a=n.stack.split(`
`),c=r.length-1,o=a.length-1;1<=c&&0<=o&&r[c]!==a[o];)o--;for(;1<=c&&0<=o;c--,o--)if(r[c]!==a[o]){if(c!==1||o!==1)do if(c--,o--,0>o||r[c]!==a[o]){var i=`
`+r[c].replace(" at new "," at ");return e.displayName&&i.includes("<anonymous>")&&(i=i.replace("<anonymous>",e.displayName)),i}while(1<=c&&0<=o);break}}}finally{T=!1,Error.prepareStackTrace=l}return(e=e?e.displayName||e.name:"")?Z(e):""}function B(e){switch(e.tag){case 5:return Z(e.type);case 16:return Z("Lazy");case 13:return Z("Suspense");case 19:return Z("SuspenseList");case 0:case 2:case 15:return e=O(e.type,!1),e;case 11:return e=O(e.type.render,!1),e;case 1:return e=O(e.type,!0),e;default:return""}}function A(e){if(e==null)return null;if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case Z0:return"Fragment";case u0:return"Portal";case p1:return"Profiler";case R0:return"StrictMode";case V0:return"Suspense";case r1:return"SuspenseList"}if(typeof e=="object")switch(e.$$typeof){case G1:return(e.displayName||"Context")+".Consumer";case X0:return(e._context.displayName||"Context")+".Provider";case h1:var t=e.render;return e=e.displayName,e||(e=t.displayName||t.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case f1:return t=e.displayName||null,t!==null?t:A(e.type)||"Memo";case O0:t=e._payload,e=e._init;try{return A(e(t))}catch{}}return null}function K(e){var t=e.type;switch(e.tag){case 24:return"Cache";case 9:return(t.displayName||"Context")+".Consumer";case 10:return(t._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return e=t.render,e=e.displayName||e.name||"",t.displayName||(e!==""?"ForwardRef("+e+")":"ForwardRef");case 7:return"Fragment";case 5:return t;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return A(t);case 8:return t===R0?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t}return null}function W(e){switch(typeof e){case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function b(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function $0(e){var t=b(e)?"checked":"value",l=Object.getOwnPropertyDescriptor(e.constructor.prototype,t),n=""+e[t];if(!e.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var r=l.get,a=l.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return r.call(this)},set:function(c){n=""+c,a.call(this,c)}}),Object.defineProperty(e,t,{enumerable:l.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function C3(e){e._valueTracker||(e._valueTracker=$0(e))}function S7(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var l=t.getValue(),n="";return e&&(n=b(e)?e.checked?"true":"false":e.value),e=n,e!==l?(t.setValue(e),!0):!1}function m3(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function E4(e,t){var l=t.checked;return w({},t,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:l??e._wrapperState.initialChecked})}function k7(e,t){var l=t.defaultValue==null?"":t.defaultValue,n=t.checked!=null?t.checked:t.defaultChecked;l=W(t.value!=null?t.value:l),e._wrapperState={initialChecked:n,initialValue:l,controlled:t.type==="checkbox"||t.type==="radio"?t.checked!=null:t.value!=null}}function x7(e,t){t=t.checked,t!=null&&U(e,"checked",t,!1)}function _4(e,t){x7(e,t);var l=W(t.value),n=t.type;if(l!=null)n==="number"?(l===0&&e.value===""||e.value!=l)&&(e.value=""+l):e.value!==""+l&&(e.value=""+l);else if(n==="submit"||n==="reset"){e.removeAttribute("value");return}t.hasOwnProperty("value")?z4(e,t.type,l):t.hasOwnProperty("defaultValue")&&z4(e,t.type,W(t.defaultValue)),t.checked==null&&t.defaultChecked!=null&&(e.defaultChecked=!!t.defaultChecked)}function E7(e,t,l){if(t.hasOwnProperty("value")||t.hasOwnProperty("defaultValue")){var n=t.type;if(!(n!=="submit"&&n!=="reset"||t.value!==void 0&&t.value!==null))return;t=""+e._wrapperState.initialValue,l||t===e.value||(e.value=t),e.defaultValue=t}l=e.name,l!==""&&(e.name=""),e.defaultChecked=!!e._wrapperState.initialChecked,l!==""&&(e.name=l)}function z4(e,t,l){(t!=="number"||m3(e.ownerDocument)!==e)&&(l==null?e.defaultValue=""+e._wrapperState.initialValue:e.defaultValue!==""+l&&(e.defaultValue=""+l))}var P2=Array.isArray;function o2(e,t,l,n){if(e=e.options,t){t={};for(var r=0;r<l.length;r++)t["$"+l[r]]=!0;for(l=0;l<e.length;l++)r=t.hasOwnProperty("$"+e[l].value),e[l].selected!==r&&(e[l].selected=r),r&&n&&(e[l].defaultSelected=!0)}else{for(l=""+W(l),t=null,r=0;r<e.length;r++){if(e[r].value===l){e[r].selected=!0,n&&(e[r].defaultSelected=!0);return}t!==null||e[r].disabled||(t=e[r])}t!==null&&(t.selected=!0)}}function N4(e,t){if(t.dangerouslySetInnerHTML!=null)throw Error(f(91));return w({},t,{value:void 0,defaultValue:void 0,children:""+e._wrapperState.initialValue})}function _7(e,t){var l=t.value;if(l==null){if(l=t.children,t=t.defaultValue,l!=null){if(t!=null)throw Error(f(92));if(P2(l)){if(1<l.length)throw Error(f(93));l=l[0]}t=l}t==null&&(t=""),l=t}e._wrapperState={initialValue:W(l)}}function z7(e,t){var l=W(t.value),n=W(t.defaultValue);l!=null&&(l=""+l,l!==e.value&&(e.value=l),t.defaultValue==null&&e.defaultValue!==l&&(e.defaultValue=l)),n!=null&&(e.defaultValue=""+n)}function N7(e){var t=e.textContent;t===e._wrapperState.initialValue&&t!==""&&t!==null&&(e.value=t)}function P7(e){switch(e){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function P4(e,t){return e==null||e==="http://www.w3.org/1999/xhtml"?P7(t):e==="http://www.w3.org/2000/svg"&&t==="foreignObject"?"http://www.w3.org/1999/xhtml":e}var y3,T7=(function(e){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(t,l,n,r){MSApp.execUnsafeLocalFunction(function(){return e(t,l,n,r)})}:e})(function(e,t){if(e.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in e)e.innerHTML=t;else{for(y3=y3||document.createElement("div"),y3.innerHTML="<svg>"+t.valueOf().toString()+"</svg>",t=y3.firstChild;e.firstChild;)e.removeChild(e.firstChild);for(;t.firstChild;)e.appendChild(t.firstChild)}});function T2(e,t){if(t){var l=e.firstChild;if(l&&l===e.lastChild&&l.nodeType===3){l.nodeValue=t;return}}e.textContent=t}var R2={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},x8=["Webkit","ms","Moz","O"];Object.keys(R2).forEach(function(e){x8.forEach(function(t){t=t+e.charAt(0).toUpperCase()+e.substring(1),R2[t]=R2[e]})});function R7(e,t,l){return t==null||typeof t=="boolean"||t===""?"":l||typeof t!="number"||t===0||R2.hasOwnProperty(e)&&R2[e]?(""+t).trim():t+"px"}function O7(e,t){e=e.style;for(var l in t)if(t.hasOwnProperty(l)){var n=l.indexOf("--")===0,r=R7(l,t[l],n);l==="float"&&(l="cssFloat"),n?e.setProperty(l,r):e[l]=r}}var E8=w({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function T4(e,t){if(t){if(E8[e]&&(t.children!=null||t.dangerouslySetInnerHTML!=null))throw Error(f(137,e));if(t.dangerouslySetInnerHTML!=null){if(t.children!=null)throw Error(f(60));if(typeof t.dangerouslySetInnerHTML!="object"||!("__html"in t.dangerouslySetInnerHTML))throw Error(f(61))}if(t.style!=null&&typeof t.style!="object")throw Error(f(62))}}function R4(e,t){if(e.indexOf("-")===-1)return typeof t.is=="string";switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var O4=null;function U4(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var D4=null,i2=null,u2=null;function U7(e){if(e=l3(e)){if(typeof D4!="function")throw Error(f(280));var t=e.stateNode;t&&(t=A3(t),D4(e.stateNode,e.type,t))}}function D7(e){i2?u2?u2.push(e):u2=[e]:i2=e}function I7(){if(i2){var e=i2,t=u2;if(u2=i2=null,U7(e),t)for(e=0;e<t.length;e++)U7(t[e])}}function j7(e,t){return e(t)}function H7(){}var I4=!1;function B7(e,t,l){if(I4)return e(t,l);I4=!0;try{return j7(e,t,l)}finally{I4=!1,(i2!==null||u2!==null)&&(H7(),I7())}}function O2(e,t){var l=e.stateNode;if(l===null)return null;var n=A3(l);if(n===null)return null;l=n[t];e:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(n=!n.disabled)||(e=e.type,n=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!n;break e;default:e=!1}if(e)return null;if(l&&typeof l!="function")throw Error(f(231,t,typeof l));return l}var j4=!1;if(f0)try{var U2={};Object.defineProperty(U2,"passive",{get:function(){j4=!0}}),window.addEventListener("test",U2,U2),window.removeEventListener("test",U2,U2)}catch{j4=!1}function _8(e,t,l,n,r,a,c,o,i){var h=Array.prototype.slice.call(arguments,3);try{t.apply(l,h)}catch(C){this.onError(C)}}var D2=!1,g3=null,v3=!1,H4=null,z8={onError:function(e){D2=!0,g3=e}};function N8(e,t,l,n,r,a,c,o,i){D2=!1,g3=null,_8.apply(z8,arguments)}function P8(e,t,l,n,r,a,c,o,i){if(N8.apply(this,arguments),D2){if(D2){var h=g3;D2=!1,g3=null}else throw Error(f(198));v3||(v3=!0,H4=h)}}function K1(e){var t=e,l=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,(t.flags&4098)!==0&&(l=t.return),e=t.return;while(e)}return t.tag===3?l:null}function A7(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function V7(e){if(K1(e)!==e)throw Error(f(188))}function T8(e){var t=e.alternate;if(!t){if(t=K1(e),t===null)throw Error(f(188));return t!==e?null:e}for(var l=e,n=t;;){var r=l.return;if(r===null)break;var a=r.alternate;if(a===null){if(n=r.return,n!==null){l=n;continue}break}if(r.child===a.child){for(a=r.child;a;){if(a===l)return V7(r),e;if(a===n)return V7(r),t;a=a.sibling}throw Error(f(188))}if(l.return!==n.return)l=r,n=a;else{for(var c=!1,o=r.child;o;){if(o===l){c=!0,l=r,n=a;break}if(o===n){c=!0,n=r,l=a;break}o=o.sibling}if(!c){for(o=a.child;o;){if(o===l){c=!0,l=a,n=r;break}if(o===n){c=!0,n=a,l=r;break}o=o.sibling}if(!c)throw Error(f(189))}}if(l.alternate!==n)throw Error(f(190))}if(l.tag!==3)throw Error(f(188));return l.stateNode.current===l?e:t}function $7(e){return e=T8(e),e!==null?W7(e):null}function W7(e){if(e.tag===5||e.tag===6)return e;for(e=e.child;e!==null;){var t=W7(e);if(t!==null)return t;e=e.sibling}return null}var Q7=I.unstable_scheduleCallback,G7=I.unstable_cancelCallback,R8=I.unstable_shouldYield,O8=I.unstable_requestPaint,s0=I.unstable_now,U8=I.unstable_getCurrentPriorityLevel,B4=I.unstable_ImmediatePriority,K7=I.unstable_UserBlockingPriority,F3=I.unstable_NormalPriority,D8=I.unstable_LowPriority,Y7=I.unstable_IdlePriority,w3=null,M1=null;function I8(e){if(M1&&typeof M1.onCommitFiberRoot=="function")try{M1.onCommitFiberRoot(w3,e,void 0,(e.current.flags&128)===128)}catch{}}var a1=Math.clz32?Math.clz32:B8,j8=Math.log,H8=Math.LN2;function B8(e){return e>>>=0,e===0?32:31-(j8(e)/H8|0)|0}var L3=64,S3=4194304;function I2(e){switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return e&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return e}}function k3(e,t){var l=e.pendingLanes;if(l===0)return 0;var n=0,r=e.suspendedLanes,a=e.pingedLanes,c=l&268435455;if(c!==0){var o=c&~r;o!==0?n=I2(o):(a&=c,a!==0&&(n=I2(a)))}else c=l&~r,c!==0?n=I2(c):a!==0&&(n=I2(a));if(n===0)return 0;if(t!==0&&t!==n&&(t&r)===0&&(r=n&-n,a=t&-t,r>=a||r===16&&(a&4194240)!==0))return t;if((n&4)!==0&&(n|=l&16),t=e.entangledLanes,t!==0)for(e=e.entanglements,t&=n;0<t;)l=31-a1(t),r=1<<l,n|=e[l],t&=~r;return n}function A8(e,t){switch(e){case 1:case 2:case 4:return t+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function V8(e,t){for(var l=e.suspendedLanes,n=e.pingedLanes,r=e.expirationTimes,a=e.pendingLanes;0<a;){var c=31-a1(a),o=1<<c,i=r[c];i===-1?((o&l)===0||(o&n)!==0)&&(r[c]=A8(o,t)):i<=t&&(e.expiredLanes|=o),a&=~o}}function A4(e){return e=e.pendingLanes&-1073741825,e!==0?e:e&1073741824?1073741824:0}function X7(){var e=L3;return L3<<=1,(L3&4194240)===0&&(L3=64),e}function V4(e){for(var t=[],l=0;31>l;l++)t.push(e);return t}function j2(e,t,l){e.pendingLanes|=t,t!==536870912&&(e.suspendedLanes=0,e.pingedLanes=0),e=e.eventTimes,t=31-a1(t),e[t]=l}function $8(e,t){var l=e.pendingLanes&~t;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.expiredLanes&=t,e.mutableReadLanes&=t,e.entangledLanes&=t,t=e.entanglements;var n=e.eventTimes;for(e=e.expirationTimes;0<l;){var r=31-a1(l),a=1<<r;t[r]=0,n[r]=-1,e[r]=-1,l&=~a}}function $4(e,t){var l=e.entangledLanes|=t;for(e=e.entanglements;l;){var n=31-a1(l),r=1<<n;r&t|e[n]&t&&(e[n]|=t),l&=~r}}var Q=0;function J7(e){return e&=-e,1<e?4<e?(e&268435455)!==0?16:536870912:4:1}var q7,W4,b7,e5,t5,Q4=!1,x3=[],E1=null,_1=null,z1=null,H2=new Map,B2=new Map,N1=[],W8="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function l5(e,t){switch(e){case"focusin":case"focusout":E1=null;break;case"dragenter":case"dragleave":_1=null;break;case"mouseover":case"mouseout":z1=null;break;case"pointerover":case"pointerout":H2.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":B2.delete(t.pointerId)}}function A2(e,t,l,n,r,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:l,eventSystemFlags:n,nativeEvent:a,targetContainers:[r]},t!==null&&(t=l3(t),t!==null&&W4(t)),e):(e.eventSystemFlags|=n,t=e.targetContainers,r!==null&&t.indexOf(r)===-1&&t.push(r),e)}function Q8(e,t,l,n,r){switch(t){case"focusin":return E1=A2(E1,e,t,l,n,r),!0;case"dragenter":return _1=A2(_1,e,t,l,n,r),!0;case"mouseover":return z1=A2(z1,e,t,l,n,r),!0;case"pointerover":var a=r.pointerId;return H2.set(a,A2(H2.get(a)||null,e,t,l,n,r)),!0;case"gotpointercapture":return a=r.pointerId,B2.set(a,A2(B2.get(a)||null,e,t,l,n,r)),!0}return!1}function n5(e){var t=Y1(e.target);if(t!==null){var l=K1(t);if(l!==null){if(t=l.tag,t===13){if(t=A7(l),t!==null){e.blockedOn=t,t5(e.priority,function(){b7(l)});return}}else if(t===3&&l.stateNode.current.memoizedState.isDehydrated){e.blockedOn=l.tag===3?l.stateNode.containerInfo:null;return}}}e.blockedOn=null}function E3(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var l=K4(e.domEventName,e.eventSystemFlags,t[0],e.nativeEvent);if(l===null){l=e.nativeEvent;var n=new l.constructor(l.type,l);O4=n,l.target.dispatchEvent(n),O4=null}else return t=l3(l),t!==null&&W4(t),e.blockedOn=l,!1;t.shift()}return!0}function r5(e,t,l){E3(e)&&l.delete(t)}function G8(){Q4=!1,E1!==null&&E3(E1)&&(E1=null),_1!==null&&E3(_1)&&(_1=null),z1!==null&&E3(z1)&&(z1=null),H2.forEach(r5),B2.forEach(r5)}function V2(e,t){e.blockedOn===t&&(e.blockedOn=null,Q4||(Q4=!0,I.unstable_scheduleCallback(I.unstable_NormalPriority,G8)))}function $2(e){function t(r){return V2(r,e)}if(0<x3.length){V2(x3[0],e);for(var l=1;l<x3.length;l++){var n=x3[l];n.blockedOn===e&&(n.blockedOn=null)}}for(E1!==null&&V2(E1,e),_1!==null&&V2(_1,e),z1!==null&&V2(z1,e),H2.forEach(t),B2.forEach(t),l=0;l<N1.length;l++)n=N1[l],n.blockedOn===e&&(n.blockedOn=null);for(;0<N1.length&&(l=N1[0],l.blockedOn===null);)n5(l),l.blockedOn===null&&N1.shift()}var s2=$.ReactCurrentBatchConfig,_3=!0;function K8(e,t,l,n){var r=Q,a=s2.transition;s2.transition=null;try{Q=1,G4(e,t,l,n)}finally{Q=r,s2.transition=a}}function Y8(e,t,l,n){var r=Q,a=s2.transition;s2.transition=null;try{Q=4,G4(e,t,l,n)}finally{Q=r,s2.transition=a}}function G4(e,t,l,n){if(_3){var r=K4(e,t,l,n);if(r===null)d6(e,t,n,z3,l),l5(e,n);else if(Q8(r,e,t,l,n))n.stopPropagation();else if(l5(e,n),t&4&&-1<W8.indexOf(e)){for(;r!==null;){var a=l3(r);if(a!==null&&q7(a),a=K4(e,t,l,n),a===null&&d6(e,t,n,z3,l),a===r)break;r=a}r!==null&&n.stopPropagation()}else d6(e,t,n,null,l)}}var z3=null;function K4(e,t,l,n){if(z3=null,e=U4(n),e=Y1(e),e!==null)if(t=K1(e),t===null)e=null;else if(l=t.tag,l===13){if(e=A7(t),e!==null)return e;e=null}else if(l===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null);return z3=e,null}function a5(e){switch(e){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(U8()){case B4:return 1;case K7:return 4;case F3:case D8:return 16;case Y7:return 536870912;default:return 16}default:return 16}}var P1=null,Y4=null,N3=null;function c5(){if(N3)return N3;var e,t=Y4,l=t.length,n,r="value"in P1?P1.value:P1.textContent,a=r.length;for(e=0;e<l&&t[e]===r[e];e++);var c=l-e;for(n=1;n<=c&&t[l-n]===r[a-n];n++);return N3=r.slice(e,1<n?1-n:void 0)}function P3(e){var t=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function T3(){return!0}function o5(){return!1}function W0(e){function t(l,n,r,a,c){this._reactName=l,this._targetInst=r,this.type=n,this.nativeEvent=a,this.target=c,this.currentTarget=null;for(var o in e)e.hasOwnProperty(o)&&(l=e[o],this[o]=l?l(a):a[o]);return this.isDefaultPrevented=(a.defaultPrevented!=null?a.defaultPrevented:a.returnValue===!1)?T3:o5,this.isPropagationStopped=o5,this}return w(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var l=this.nativeEvent;l&&(l.preventDefault?l.preventDefault():typeof l.returnValue!="unknown"&&(l.returnValue=!1),this.isDefaultPrevented=T3)},stopPropagation:function(){var l=this.nativeEvent;l&&(l.stopPropagation?l.stopPropagation():typeof l.cancelBubble!="unknown"&&(l.cancelBubble=!0),this.isPropagationStopped=T3)},persist:function(){},isPersistent:T3}),t}var d2={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},X4=W0(d2),W2=w({},d2,{view:0,detail:0}),X8=W0(W2),J4,q4,Q2,R3=w({},W2,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:e6,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Q2&&(Q2&&e.type==="mousemove"?(J4=e.screenX-Q2.screenX,q4=e.screenY-Q2.screenY):q4=J4=0,Q2=e),J4)},movementY:function(e){return"movementY"in e?e.movementY:q4}}),i5=W0(R3),J8=w({},R3,{dataTransfer:0}),q8=W0(J8),b8=w({},W2,{relatedTarget:0}),b4=W0(b8),ee=w({},d2,{animationName:0,elapsedTime:0,pseudoElement:0}),te=W0(ee),le=w({},d2,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ne=W0(le),re=w({},d2,{data:0}),u5=W0(re),ae={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},ce={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oe={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ie(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=oe[e])?!!t[e]:!1}function e6(){return ie}var ue=w({},W2,{key:function(e){if(e.key){var t=ae[e.key]||e.key;if(t!=="Unidentified")return t}return e.type==="keypress"?(e=P3(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?ce[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:e6,charCode:function(e){return e.type==="keypress"?P3(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?P3(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),se=W0(ue),de=w({},R3,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),s5=W0(de),pe=w({},W2,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:e6}),he=W0(pe),fe=w({},d2,{propertyName:0,elapsedTime:0,pseudoElement:0}),Me=W0(fe),Ze=w({},R3,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),Ce=W0(Ze),me=[9,13,27,32],t6=f0&&"CompositionEvent"in window,G2=null;f0&&"documentMode"in document&&(G2=document.documentMode);var ye=f0&&"TextEvent"in window&&!G2,d5=f0&&(!t6||G2&&8<G2&&11>=G2),p5=" ",h5=!1;function f5(e,t){switch(e){case"keyup":return me.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function M5(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var p2=!1;function ge(e,t){switch(e){case"compositionend":return M5(t);case"keypress":return t.which!==32?null:(h5=!0,p5);case"textInput":return e=t.data,e===p5&&h5?null:e;default:return null}}function ve(e,t){if(p2)return e==="compositionend"||!t6&&f5(e,t)?(e=c5(),N3=Y4=P1=null,p2=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return d5&&t.locale!=="ko"?null:t.data;default:return null}}var Fe={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Z5(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t==="input"?!!Fe[e.type]:t==="textarea"}function C5(e,t,l,n){D7(n),t=j3(t,"onChange"),0<t.length&&(l=new X4("onChange","change",null,l,n),e.push({event:l,listeners:t}))}var K2=null,Y2=null;function we(e){O5(e,0)}function O3(e){var t=C2(e);if(S7(t))return e}function Le(e,t){if(e==="change")return t}var m5=!1;if(f0){var l6;if(f0){var n6="oninput"in document;if(!n6){var y5=document.createElement("div");y5.setAttribute("oninput","return;"),n6=typeof y5.oninput=="function"}l6=n6}else l6=!1;m5=l6&&(!document.documentMode||9<document.documentMode)}function g5(){K2&&(K2.detachEvent("onpropertychange",v5),Y2=K2=null)}function v5(e){if(e.propertyName==="value"&&O3(Y2)){var t=[];C5(t,Y2,e,U4(e)),B7(we,t)}}function Se(e,t,l){e==="focusin"?(g5(),K2=t,Y2=l,K2.attachEvent("onpropertychange",v5)):e==="focusout"&&g5()}function ke(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return O3(Y2)}function xe(e,t){if(e==="click")return O3(t)}function Ee(e,t){if(e==="input"||e==="change")return O3(t)}function _e(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var c1=typeof Object.is=="function"?Object.is:_e;function X2(e,t){if(c1(e,t))return!0;if(typeof e!="object"||e===null||typeof t!="object"||t===null)return!1;var l=Object.keys(e),n=Object.keys(t);if(l.length!==n.length)return!1;for(n=0;n<l.length;n++){var r=l[n];if(!r0.call(t,r)||!c1(e[r],t[r]))return!1}return!0}function F5(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function w5(e,t){var l=F5(e);e=0;for(var n;l;){if(l.nodeType===3){if(n=e+l.textContent.length,e<=t&&n>=t)return{node:l,offset:t-e};e=n}e:{for(;l;){if(l.nextSibling){l=l.nextSibling;break e}l=l.parentNode}l=void 0}l=F5(l)}}function L5(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?L5(e,t.parentNode):"contains"in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function S5(){for(var e=window,t=m3();t instanceof e.HTMLIFrameElement;){try{var l=typeof t.contentWindow.location.href=="string"}catch{l=!1}if(l)e=t.contentWindow;else break;t=m3(e.document)}return t}function r6(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||t==="textarea"||e.contentEditable==="true")}function ze(e){var t=S5(),l=e.focusedElem,n=e.selectionRange;if(t!==l&&l&&l.ownerDocument&&L5(l.ownerDocument.documentElement,l)){if(n!==null&&r6(l)){if(t=n.start,e=n.end,e===void 0&&(e=t),"selectionStart"in l)l.selectionStart=t,l.selectionEnd=Math.min(e,l.value.length);else if(e=(t=l.ownerDocument||document)&&t.defaultView||window,e.getSelection){e=e.getSelection();var r=l.textContent.length,a=Math.min(n.start,r);n=n.end===void 0?a:Math.min(n.end,r),!e.extend&&a>n&&(r=n,n=a,a=r),r=w5(l,a);var c=w5(l,n);r&&c&&(e.rangeCount!==1||e.anchorNode!==r.node||e.anchorOffset!==r.offset||e.focusNode!==c.node||e.focusOffset!==c.offset)&&(t=t.createRange(),t.setStart(r.node,r.offset),e.removeAllRanges(),a>n?(e.addRange(t),e.extend(c.node,c.offset)):(t.setEnd(c.node,c.offset),e.addRange(t)))}}for(t=[],e=l;e=e.parentNode;)e.nodeType===1&&t.push({element:e,left:e.scrollLeft,top:e.scrollTop});for(typeof l.focus=="function"&&l.focus(),l=0;l<t.length;l++)e=t[l],e.element.scrollLeft=e.left,e.element.scrollTop=e.top}}var Ne=f0&&"documentMode"in document&&11>=document.documentMode,h2=null,a6=null,J2=null,c6=!1;function k5(e,t,l){var n=l.window===l?l.document:l.nodeType===9?l:l.ownerDocument;c6||h2==null||h2!==m3(n)||(n=h2,"selectionStart"in n&&r6(n)?n={start:n.selectionStart,end:n.selectionEnd}:(n=(n.ownerDocument&&n.ownerDocument.defaultView||window).getSelection(),n={anchorNode:n.anchorNode,anchorOffset:n.anchorOffset,focusNode:n.focusNode,focusOffset:n.focusOffset}),J2&&X2(J2,n)||(J2=n,n=j3(a6,"onSelect"),0<n.length&&(t=new X4("onSelect","select",null,t,l),e.push({event:t,listeners:n}),t.target=h2)))}function U3(e,t){var l={};return l[e.toLowerCase()]=t.toLowerCase(),l["Webkit"+e]="webkit"+t,l["Moz"+e]="moz"+t,l}var f2={animationend:U3("Animation","AnimationEnd"),animationiteration:U3("Animation","AnimationIteration"),animationstart:U3("Animation","AnimationStart"),transitionend:U3("Transition","TransitionEnd")},o6={},x5={};f0&&(x5=document.createElement("div").style,"AnimationEvent"in window||(delete f2.animationend.animation,delete f2.animationiteration.animation,delete f2.animationstart.animation),"TransitionEvent"in window||delete f2.transitionend.transition);function D3(e){if(o6[e])return o6[e];if(!f2[e])return e;var t=f2[e],l;for(l in t)if(t.hasOwnProperty(l)&&l in x5)return o6[e]=t[l];return e}var E5=D3("animationend"),_5=D3("animationiteration"),z5=D3("animationstart"),N5=D3("transitionend"),P5=new Map,T5="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function T1(e,t){P5.set(e,t),D(t,[e])}for(var i6=0;i6<T5.length;i6++){var u6=T5[i6],Pe=u6.toLowerCase(),Te=u6[0].toUpperCase()+u6.slice(1);T1(Pe,"on"+Te)}T1(E5,"onAnimationEnd"),T1(_5,"onAnimationIteration"),T1(z5,"onAnimationStart"),T1("dblclick","onDoubleClick"),T1("focusin","onFocus"),T1("focusout","onBlur"),T1(N5,"onTransitionEnd"),i0("onMouseEnter",["mouseout","mouseover"]),i0("onMouseLeave",["mouseout","mouseover"]),i0("onPointerEnter",["pointerout","pointerover"]),i0("onPointerLeave",["pointerout","pointerover"]),D("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),D("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),D("onBeforeInput",["compositionend","keypress","textInput","paste"]),D("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),D("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var q2="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Re=new Set("cancel close invalid load scroll toggle".split(" ").concat(q2));function R5(e,t,l){var n=e.type||"unknown-event";e.currentTarget=l,P8(n,t,void 0,e),e.currentTarget=null}function O5(e,t){t=(t&4)!==0;for(var l=0;l<e.length;l++){var n=e[l],r=n.event;n=n.listeners;e:{var a=void 0;if(t)for(var c=n.length-1;0<=c;c--){var o=n[c],i=o.instance,h=o.currentTarget;if(o=o.listener,i!==a&&r.isPropagationStopped())break e;R5(r,o,h),a=i}else for(c=0;c<n.length;c++){if(o=n[c],i=o.instance,h=o.currentTarget,o=o.listener,i!==a&&r.isPropagationStopped())break e;R5(r,o,h),a=i}}}if(v3)throw e=H4,v3=!1,H4=null,e}function X(e,t){var l=t[C6];l===void 0&&(l=t[C6]=new Set);var n=e+"__bubble";l.has(n)||(U5(t,e,2,!1),l.add(n))}function s6(e,t,l){var n=0;t&&(n|=4),U5(l,e,n,t)}var I3="_reactListening"+Math.random().toString(36).slice(2);function b2(e){if(!e[I3]){e[I3]=!0,y0.forEach(function(l){l!=="selectionchange"&&(Re.has(l)||s6(l,!1,e),s6(l,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[I3]||(t[I3]=!0,s6("selectionchange",!1,t))}}function U5(e,t,l,n){switch(a5(t)){case 1:var r=K8;break;case 4:r=Y8;break;default:r=G4}l=r.bind(null,t,l,e),r=void 0,!j4||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(r=!0),n?r!==void 0?e.addEventListener(t,l,{capture:!0,passive:r}):e.addEventListener(t,l,!0):r!==void 0?e.addEventListener(t,l,{passive:r}):e.addEventListener(t,l,!1)}function d6(e,t,l,n,r){var a=n;if((t&1)===0&&(t&2)===0&&n!==null)e:for(;;){if(n===null)return;var c=n.tag;if(c===3||c===4){var o=n.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(c===4)for(c=n.return;c!==null;){var i=c.tag;if((i===3||i===4)&&(i=c.stateNode.containerInfo,i===r||i.nodeType===8&&i.parentNode===r))return;c=c.return}for(;o!==null;){if(c=Y1(o),c===null)return;if(i=c.tag,i===5||i===6){n=a=c;continue e}o=o.parentNode}}n=n.return}B7(function(){var h=a,C=U4(l),m=[];e:{var M=P5.get(e);if(M!==void 0){var v=X4,L=e;switch(e){case"keypress":if(P3(l)===0)break e;case"keydown":case"keyup":v=se;break;case"focusin":L="focus",v=b4;break;case"focusout":L="blur",v=b4;break;case"beforeblur":case"afterblur":v=b4;break;case"click":if(l.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":v=i5;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":v=q8;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":v=he;break;case E5:case _5:case z5:v=te;break;case N5:v=Me;break;case"scroll":v=X8;break;case"wheel":v=Ce;break;case"copy":case"cut":case"paste":v=ne;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":v=s5}var S=(t&4)!==0,d0=!S&&e==="scroll",d=S?M!==null?M+"Capture":null:M;S=[];for(var u=h,p;u!==null;){p=u;var y=p.stateNode;if(p.tag===5&&y!==null&&(p=y,d!==null&&(y=O2(u,d),y!=null&&S.push(e3(u,y,p)))),d0)break;u=u.return}0<S.length&&(M=new v(M,L,null,l,C),m.push({event:M,listeners:S}))}}if((t&7)===0){e:{if(M=e==="mouseover"||e==="pointerover",v=e==="mouseout"||e==="pointerout",M&&l!==O4&&(L=l.relatedTarget||l.fromElement)&&(Y1(L)||L[g1]))break e;if((v||M)&&(M=C.window===C?C:(M=C.ownerDocument)?M.defaultView||M.parentWindow:window,v?(L=l.relatedTarget||l.toElement,v=h,L=L?Y1(L):null,L!==null&&(d0=K1(L),L!==d0||L.tag!==5&&L.tag!==6)&&(L=null)):(v=null,L=h),v!==L)){if(S=i5,y="onMouseLeave",d="onMouseEnter",u="mouse",(e==="pointerout"||e==="pointerover")&&(S=s5,y="onPointerLeave",d="onPointerEnter",u="pointer"),d0=v==null?M:C2(v),p=L==null?M:C2(L),M=new S(y,u+"leave",v,l,C),M.target=d0,M.relatedTarget=p,y=null,Y1(C)===h&&(S=new S(d,u+"enter",L,l,C),S.target=p,S.relatedTarget=d0,y=S),d0=y,v&&L)t:{for(S=v,d=L,u=0,p=S;p;p=M2(p))u++;for(p=0,y=d;y;y=M2(y))p++;for(;0<u-p;)S=M2(S),u--;for(;0<p-u;)d=M2(d),p--;for(;u--;){if(S===d||d!==null&&S===d.alternate)break t;S=M2(S),d=M2(d)}S=null}else S=null;v!==null&&D5(m,M,v,S,!1),L!==null&&d0!==null&&D5(m,d0,L,S,!0)}}e:{if(M=h?C2(h):window,v=M.nodeName&&M.nodeName.toLowerCase(),v==="select"||v==="input"&&M.type==="file")var k=Le;else if(Z5(M))if(m5)k=Ee;else{k=ke;var E=Se}else(v=M.nodeName)&&v.toLowerCase()==="input"&&(M.type==="checkbox"||M.type==="radio")&&(k=xe);if(k&&(k=k(e,h))){C5(m,k,l,C);break e}E&&E(e,M,h),e==="focusout"&&(E=M._wrapperState)&&E.controlled&&M.type==="number"&&z4(M,"number",M.value)}switch(E=h?C2(h):window,e){case"focusin":(Z5(E)||E.contentEditable==="true")&&(h2=E,a6=h,J2=null);break;case"focusout":J2=a6=h2=null;break;case"mousedown":c6=!0;break;case"contextmenu":case"mouseup":case"dragend":c6=!1,k5(m,l,C);break;case"selectionchange":if(Ne)break;case"keydown":case"keyup":k5(m,l,C)}var _;if(t6)e:{switch(e){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else p2?f5(e,l)&&(N="onCompositionEnd"):e==="keydown"&&l.keyCode===229&&(N="onCompositionStart");N&&(d5&&l.locale!=="ko"&&(p2||N!=="onCompositionStart"?N==="onCompositionEnd"&&p2&&(_=c5()):(P1=C,Y4="value"in P1?P1.value:P1.textContent,p2=!0)),E=j3(h,N),0<E.length&&(N=new u5(N,e,null,l,C),m.push({event:N,listeners:E}),_?N.data=_:(_=M5(l),_!==null&&(N.data=_)))),(_=ye?ge(e,l):ve(e,l))&&(h=j3(h,"onBeforeInput"),0<h.length&&(C=new u5("onBeforeInput","beforeinput",null,l,C),m.push({event:C,listeners:h}),C.data=_))}O5(m,t)})}function e3(e,t,l){return{instance:e,listener:t,currentTarget:l}}function j3(e,t){for(var l=t+"Capture",n=[];e!==null;){var r=e,a=r.stateNode;r.tag===5&&a!==null&&(r=a,a=O2(e,l),a!=null&&n.unshift(e3(e,a,r)),a=O2(e,t),a!=null&&n.push(e3(e,a,r))),e=e.return}return n}function M2(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5);return e||null}function D5(e,t,l,n,r){for(var a=t._reactName,c=[];l!==null&&l!==n;){var o=l,i=o.alternate,h=o.stateNode;if(i!==null&&i===n)break;o.tag===5&&h!==null&&(o=h,r?(i=O2(l,a),i!=null&&c.unshift(e3(l,i,o))):r||(i=O2(l,a),i!=null&&c.push(e3(l,i,o)))),l=l.return}c.length!==0&&e.push({event:t,listeners:c})}var Oe=/\r\n?/g,Ue=/\u0000|\uFFFD/g;function I5(e){return(typeof e=="string"?e:""+e).replace(Oe,`
`).replace(Ue,"")}function H3(e,t,l){if(t=I5(t),I5(e)!==t&&l)throw Error(f(425))}function B3(){}var p6=null,h6=null;function f6(e,t){return e==="textarea"||e==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var M6=typeof setTimeout=="function"?setTimeout:void 0,De=typeof clearTimeout=="function"?clearTimeout:void 0,j5=typeof Promise=="function"?Promise:void 0,Ie=typeof queueMicrotask=="function"?queueMicrotask:typeof j5<"u"?function(e){return j5.resolve(null).then(e).catch(je)}:M6;function je(e){setTimeout(function(){throw e})}function Z6(e,t){var l=t,n=0;do{var r=l.nextSibling;if(e.removeChild(l),r&&r.nodeType===8)if(l=r.data,l==="/$"){if(n===0){e.removeChild(r),$2(t);return}n--}else l!=="$"&&l!=="$?"&&l!=="$!"||n++;l=r}while(l);$2(t)}function R1(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t==="$"||t==="$!"||t==="$?")break;if(t==="/$")return null}}return e}function H5(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="$"||l==="$!"||l==="$?"){if(t===0)return e;t--}else l==="/$"&&t++}e=e.previousSibling}return null}var Z2=Math.random().toString(36).slice(2),Z1="__reactFiber$"+Z2,t3="__reactProps$"+Z2,g1="__reactContainer$"+Z2,C6="__reactEvents$"+Z2,He="__reactListeners$"+Z2,Be="__reactHandles$"+Z2;function Y1(e){var t=e[Z1];if(t)return t;for(var l=e.parentNode;l;){if(t=l[g1]||l[Z1]){if(l=t.alternate,t.child!==null||l!==null&&l.child!==null)for(e=H5(e);e!==null;){if(l=e[Z1])return l;e=H5(e)}return t}e=l,l=e.parentNode}return null}function l3(e){return e=e[Z1]||e[g1],!e||e.tag!==5&&e.tag!==6&&e.tag!==13&&e.tag!==3?null:e}function C2(e){if(e.tag===5||e.tag===6)return e.stateNode;throw Error(f(33))}function A3(e){return e[t3]||null}var m6=[],m2=-1;function O1(e){return{current:e}}function J(e){0>m2||(e.current=m6[m2],m6[m2]=null,m2--)}function Y(e,t){m2++,m6[m2]=e.current,e.current=t}var U1={},k0=O1(U1),U0=O1(!1),X1=U1;function y2(e,t){var l=e.type.contextTypes;if(!l)return U1;var n=e.stateNode;if(n&&n.__reactInternalMemoizedUnmaskedChildContext===t)return n.__reactInternalMemoizedMaskedChildContext;var r={},a;for(a in l)r[a]=t[a];return n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=t,e.__reactInternalMemoizedMaskedChildContext=r),r}function D0(e){return e=e.childContextTypes,e!=null}function V3(){J(U0),J(k0)}function B5(e,t,l){if(k0.current!==U1)throw Error(f(168));Y(k0,t),Y(U0,l)}function A5(e,t,l){var n=e.stateNode;if(t=t.childContextTypes,typeof n.getChildContext!="function")return l;n=n.getChildContext();for(var r in n)if(!(r in t))throw Error(f(108,K(e)||"Unknown",r));return w({},l,n)}function $3(e){return e=(e=e.stateNode)&&e.__reactInternalMemoizedMergedChildContext||U1,X1=k0.current,Y(k0,e),Y(U0,U0.current),!0}function V5(e,t,l){var n=e.stateNode;if(!n)throw Error(f(169));l?(e=A5(e,t,X1),n.__reactInternalMemoizedMergedChildContext=e,J(U0),J(k0),Y(k0,e)):J(U0),Y(U0,l)}var v1=null,W3=!1,y6=!1;function $5(e){v1===null?v1=[e]:v1.push(e)}function Ae(e){W3=!0,$5(e)}function D1(){if(!y6&&v1!==null){y6=!0;var e=0,t=Q;try{var l=v1;for(Q=1;e<l.length;e++){var n=l[e];do n=n(!0);while(n!==null)}v1=null,W3=!1}catch(r){throw v1!==null&&(v1=v1.slice(e+1)),Q7(B4,D1),r}finally{Q=t,y6=!1}}return null}var g2=[],v2=0,Q3=null,G3=0,J0=[],q0=0,J1=null,F1=1,w1="";function q1(e,t){g2[v2++]=G3,g2[v2++]=Q3,Q3=e,G3=t}function W5(e,t,l){J0[q0++]=F1,J0[q0++]=w1,J0[q0++]=J1,J1=e;var n=F1;e=w1;var r=32-a1(n)-1;n&=~(1<<r),l+=1;var a=32-a1(t)+r;if(30<a){var c=r-r%5;a=(n&(1<<c)-1).toString(32),n>>=c,r-=c,F1=1<<32-a1(t)+r|l<<r|n,w1=a+e}else F1=1<<a|l<<r|n,w1=e}function g6(e){e.return!==null&&(q1(e,1),W5(e,1,0))}function v6(e){for(;e===Q3;)Q3=g2[--v2],g2[v2]=null,G3=g2[--v2],g2[v2]=null;for(;e===J1;)J1=J0[--q0],J0[q0]=null,w1=J0[--q0],J0[q0]=null,F1=J0[--q0],J0[q0]=null}var Q0=null,G0=null,e0=!1,o1=null;function Q5(e,t){var l=l1(5,null,null,0);l.elementType="DELETED",l.stateNode=t,l.return=e,t=e.deletions,t===null?(e.deletions=[l],e.flags|=16):t.push(l)}function G5(e,t){switch(e.tag){case 5:var l=e.type;return t=t.nodeType!==1||l.toLowerCase()!==t.nodeName.toLowerCase()?null:t,t!==null?(e.stateNode=t,Q0=e,G0=R1(t.firstChild),!0):!1;case 6:return t=e.pendingProps===""||t.nodeType!==3?null:t,t!==null?(e.stateNode=t,Q0=e,G0=null,!0):!1;case 13:return t=t.nodeType!==8?null:t,t!==null?(l=J1!==null?{id:F1,overflow:w1}:null,e.memoizedState={dehydrated:t,treeContext:l,retryLane:1073741824},l=l1(18,null,null,0),l.stateNode=t,l.return=e,e.child=l,Q0=e,G0=null,!0):!1;default:return!1}}function F6(e){return(e.mode&1)!==0&&(e.flags&128)===0}function w6(e){if(e0){var t=G0;if(t){var l=t;if(!G5(e,t)){if(F6(e))throw Error(f(418));t=R1(l.nextSibling);var n=Q0;t&&G5(e,t)?Q5(n,l):(e.flags=e.flags&-4097|2,e0=!1,Q0=e)}}else{if(F6(e))throw Error(f(418));e.flags=e.flags&-4097|2,e0=!1,Q0=e}}}function K5(e){for(e=e.return;e!==null&&e.tag!==5&&e.tag!==3&&e.tag!==13;)e=e.return;Q0=e}function K3(e){if(e!==Q0)return!1;if(!e0)return K5(e),e0=!0,!1;var t;if((t=e.tag!==3)&&!(t=e.tag!==5)&&(t=e.type,t=t!=="head"&&t!=="body"&&!f6(e.type,e.memoizedProps)),t&&(t=G0)){if(F6(e))throw Y5(),Error(f(418));for(;t;)Q5(e,t),t=R1(t.nextSibling)}if(K5(e),e.tag===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(f(317));e:{for(e=e.nextSibling,t=0;e;){if(e.nodeType===8){var l=e.data;if(l==="/$"){if(t===0){G0=R1(e.nextSibling);break e}t--}else l!=="$"&&l!=="$!"&&l!=="$?"||t++}e=e.nextSibling}G0=null}}else G0=Q0?R1(e.stateNode.nextSibling):null;return!0}function Y5(){for(var e=G0;e;)e=R1(e.nextSibling)}function F2(){G0=Q0=null,e0=!1}function L6(e){o1===null?o1=[e]:o1.push(e)}var Ve=$.ReactCurrentBatchConfig;function n3(e,t,l){if(e=l.ref,e!==null&&typeof e!="function"&&typeof e!="object"){if(l._owner){if(l=l._owner,l){if(l.tag!==1)throw Error(f(309));var n=l.stateNode}if(!n)throw Error(f(147,e));var r=n,a=""+e;return t!==null&&t.ref!==null&&typeof t.ref=="function"&&t.ref._stringRef===a?t.ref:(t=function(c){var o=r.refs;c===null?delete o[a]:o[a]=c},t._stringRef=a,t)}if(typeof e!="string")throw Error(f(284));if(!l._owner)throw Error(f(290,e))}return e}function Y3(e,t){throw e=Object.prototype.toString.call(t),Error(f(31,e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e))}function X5(e){var t=e._init;return t(e._payload)}function J5(e){function t(d,u){if(e){var p=d.deletions;p===null?(d.deletions=[u],d.flags|=16):p.push(u)}}function l(d,u){if(!e)return null;for(;u!==null;)t(d,u),u=u.sibling;return null}function n(d,u){for(d=new Map;u!==null;)u.key!==null?d.set(u.key,u):d.set(u.index,u),u=u.sibling;return d}function r(d,u){return d=W1(d,u),d.index=0,d.sibling=null,d}function a(d,u,p){return d.index=p,e?(p=d.alternate,p!==null?(p=p.index,p<u?(d.flags|=2,u):p):(d.flags|=2,u)):(d.flags|=1048576,u)}function c(d){return e&&d.alternate===null&&(d.flags|=2),d}function o(d,u,p,y){return u===null||u.tag!==6?(u=M7(p,d.mode,y),u.return=d,u):(u=r(u,p),u.return=d,u)}function i(d,u,p,y){var k=p.type;return k===Z0?C(d,u,p.props.children,y,p.key):u!==null&&(u.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===O0&&X5(k)===u.type)?(y=r(u,p.props),y.ref=n3(d,u,p),y.return=d,y):(y=y4(p.type,p.key,p.props,null,d.mode,y),y.ref=n3(d,u,p),y.return=d,y)}function h(d,u,p,y){return u===null||u.tag!==4||u.stateNode.containerInfo!==p.containerInfo||u.stateNode.implementation!==p.implementation?(u=Z7(p,d.mode,y),u.return=d,u):(u=r(u,p.children||[]),u.return=d,u)}function C(d,u,p,y,k){return u===null||u.tag!==7?(u=c2(p,d.mode,y,k),u.return=d,u):(u=r(u,p),u.return=d,u)}function m(d,u,p){if(typeof u=="string"&&u!==""||typeof u=="number")return u=M7(""+u,d.mode,p),u.return=d,u;if(typeof u=="object"&&u!==null){switch(u.$$typeof){case p0:return p=y4(u.type,u.key,u.props,null,d.mode,p),p.ref=n3(d,null,u),p.return=d,p;case u0:return u=Z7(u,d.mode,p),u.return=d,u;case O0:var y=u._init;return m(d,y(u._payload),p)}if(P2(u)||z(u))return u=c2(u,d.mode,p,null),u.return=d,u;Y3(d,u)}return null}function M(d,u,p,y){var k=u!==null?u.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return k!==null?null:o(d,u,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case p0:return p.key===k?i(d,u,p,y):null;case u0:return p.key===k?h(d,u,p,y):null;case O0:return k=p._init,M(d,u,k(p._payload),y)}if(P2(p)||z(p))return k!==null?null:C(d,u,p,y,null);Y3(d,p)}return null}function v(d,u,p,y,k){if(typeof y=="string"&&y!==""||typeof y=="number")return d=d.get(p)||null,o(u,d,""+y,k);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case p0:return d=d.get(y.key===null?p:y.key)||null,i(u,d,y,k);case u0:return d=d.get(y.key===null?p:y.key)||null,h(u,d,y,k);case O0:var E=y._init;return v(d,u,p,E(y._payload),k)}if(P2(y)||z(y))return d=d.get(p)||null,C(u,d,y,k,null);Y3(u,y)}return null}function L(d,u,p,y){for(var k=null,E=null,_=u,N=u=0,F0=null;_!==null&&N<p.length;N++){_.index>N?(F0=_,_=null):F0=_.sibling;var V=M(d,_,p[N],y);if(V===null){_===null&&(_=F0);break}e&&_&&V.alternate===null&&t(d,_),u=a(V,u,N),E===null?k=V:E.sibling=V,E=V,_=F0}if(N===p.length)return l(d,_),e0&&q1(d,N),k;if(_===null){for(;N<p.length;N++)_=m(d,p[N],y),_!==null&&(u=a(_,u,N),E===null?k=_:E.sibling=_,E=_);return e0&&q1(d,N),k}for(_=n(d,_);N<p.length;N++)F0=v(_,d,N,p[N],y),F0!==null&&(e&&F0.alternate!==null&&_.delete(F0.key===null?N:F0.key),u=a(F0,u,N),E===null?k=F0:E.sibling=F0,E=F0);return e&&_.forEach(function(Q1){return t(d,Q1)}),e0&&q1(d,N),k}function S(d,u,p,y){var k=z(p);if(typeof k!="function")throw Error(f(150));if(p=k.call(p),p==null)throw Error(f(151));for(var E=k=null,_=u,N=u=0,F0=null,V=p.next();_!==null&&!V.done;N++,V=p.next()){_.index>N?(F0=_,_=null):F0=_.sibling;var Q1=M(d,_,V.value,y);if(Q1===null){_===null&&(_=F0);break}e&&_&&Q1.alternate===null&&t(d,_),u=a(Q1,u,N),E===null?k=Q1:E.sibling=Q1,E=Q1,_=F0}if(V.done)return l(d,_),e0&&q1(d,N),k;if(_===null){for(;!V.done;N++,V=p.next())V=m(d,V.value,y),V!==null&&(u=a(V,u,N),E===null?k=V:E.sibling=V,E=V);return e0&&q1(d,N),k}for(_=n(d,_);!V.done;N++,V=p.next())V=v(_,d,N,V.value,y),V!==null&&(e&&V.alternate!==null&&_.delete(V.key===null?N:V.key),u=a(V,u,N),E===null?k=V:E.sibling=V,E=V);return e&&_.forEach(function(Ft){return t(d,Ft)}),e0&&q1(d,N),k}function d0(d,u,p,y){if(typeof p=="object"&&p!==null&&p.type===Z0&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case p0:e:{for(var k=p.key,E=u;E!==null;){if(E.key===k){if(k=p.type,k===Z0){if(E.tag===7){l(d,E.sibling),u=r(E,p.props.children),u.return=d,d=u;break e}}else if(E.elementType===k||typeof k=="object"&&k!==null&&k.$$typeof===O0&&X5(k)===E.type){l(d,E.sibling),u=r(E,p.props),u.ref=n3(d,E,p),u.return=d,d=u;break e}l(d,E);break}else t(d,E);E=E.sibling}p.type===Z0?(u=c2(p.props.children,d.mode,y,p.key),u.return=d,d=u):(y=y4(p.type,p.key,p.props,null,d.mode,y),y.ref=n3(d,u,p),y.return=d,d=y)}return c(d);case u0:e:{for(E=p.key;u!==null;){if(u.key===E)if(u.tag===4&&u.stateNode.containerInfo===p.containerInfo&&u.stateNode.implementation===p.implementation){l(d,u.sibling),u=r(u,p.children||[]),u.return=d,d=u;break e}else{l(d,u);break}else t(d,u);u=u.sibling}u=Z7(p,d.mode,y),u.return=d,d=u}return c(d);case O0:return E=p._init,d0(d,u,E(p._payload),y)}if(P2(p))return L(d,u,p,y);if(z(p))return S(d,u,p,y);Y3(d,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,u!==null&&u.tag===6?(l(d,u.sibling),u=r(u,p),u.return=d,d=u):(l(d,u),u=M7(p,d.mode,y),u.return=d,d=u),c(d)):l(d,u)}return d0}var w2=J5(!0),q5=J5(!1),X3=O1(null),J3=null,L2=null,S6=null;function k6(){S6=L2=J3=null}function x6(e){var t=X3.current;J(X3),e._currentValue=t}function E6(e,t,l){for(;e!==null;){var n=e.alternate;if((e.childLanes&t)!==t?(e.childLanes|=t,n!==null&&(n.childLanes|=t)):n!==null&&(n.childLanes&t)!==t&&(n.childLanes|=t),e===l)break;e=e.return}}function S2(e,t){J3=e,S6=L2=null,e=e.dependencies,e!==null&&e.firstContext!==null&&((e.lanes&t)!==0&&(I0=!0),e.firstContext=null)}function b0(e){var t=e._currentValue;if(S6!==e)if(e={context:e,memoizedValue:t,next:null},L2===null){if(J3===null)throw Error(f(308));L2=e,J3.dependencies={lanes:0,firstContext:e}}else L2=L2.next=e;return t}var b1=null;function _6(e){b1===null?b1=[e]:b1.push(e)}function b5(e,t,l,n){var r=t.interleaved;return r===null?(l.next=l,_6(t)):(l.next=r.next,r.next=l),t.interleaved=l,L1(e,n)}function L1(e,t){e.lanes|=t;var l=e.alternate;for(l!==null&&(l.lanes|=t),l=e,e=e.return;e!==null;)e.childLanes|=t,l=e.alternate,l!==null&&(l.childLanes|=t),l=e,e=e.return;return l.tag===3?l.stateNode:null}var I1=!1;function z6(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function e9(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,effects:e.effects})}function S1(e,t){return{eventTime:e,lane:t,tag:0,payload:null,callback:null,next:null}}function j1(e,t,l){var n=e.updateQueue;if(n===null)return null;if(n=n.shared,(H&2)!==0){var r=n.pending;return r===null?t.next=t:(t.next=r.next,r.next=t),n.pending=t,L1(e,l)}return r=n.interleaved,r===null?(t.next=t,_6(n)):(t.next=r.next,r.next=t),n.interleaved=t,L1(e,l)}function q3(e,t,l){if(t=t.updateQueue,t!==null&&(t=t.shared,(l&4194240)!==0)){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,$4(e,l)}}function t9(e,t){var l=e.updateQueue,n=e.alternate;if(n!==null&&(n=n.updateQueue,l===n)){var r=null,a=null;if(l=l.firstBaseUpdate,l!==null){do{var c={eventTime:l.eventTime,lane:l.lane,tag:l.tag,payload:l.payload,callback:l.callback,next:null};a===null?r=a=c:a=a.next=c,l=l.next}while(l!==null);a===null?r=a=t:a=a.next=t}else r=a=t;l={baseState:n.baseState,firstBaseUpdate:r,lastBaseUpdate:a,shared:n.shared,effects:n.effects},e.updateQueue=l;return}e=l.lastBaseUpdate,e===null?l.firstBaseUpdate=t:e.next=t,l.lastBaseUpdate=t}function b3(e,t,l,n){var r=e.updateQueue;I1=!1;var a=r.firstBaseUpdate,c=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var i=o,h=i.next;i.next=null,c===null?a=h:c.next=h,c=i;var C=e.alternate;C!==null&&(C=C.updateQueue,o=C.lastBaseUpdate,o!==c&&(o===null?C.firstBaseUpdate=h:o.next=h,C.lastBaseUpdate=i))}if(a!==null){var m=r.baseState;c=0,C=h=i=null,o=a;do{var M=o.lane,v=o.eventTime;if((n&M)===M){C!==null&&(C=C.next={eventTime:v,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var L=e,S=o;switch(M=t,v=l,S.tag){case 1:if(L=S.payload,typeof L=="function"){m=L.call(v,m,M);break e}m=L;break e;case 3:L.flags=L.flags&-65537|128;case 0:if(L=S.payload,M=typeof L=="function"?L.call(v,m,M):L,M==null)break e;m=w({},m,M);break e;case 2:I1=!0}}o.callback!==null&&o.lane!==0&&(e.flags|=64,M=r.effects,M===null?r.effects=[o]:M.push(o))}else v={eventTime:v,lane:M,tag:o.tag,payload:o.payload,callback:o.callback,next:null},C===null?(h=C=v,i=m):C=C.next=v,c|=M;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;M=o,o=M.next,M.next=null,r.lastBaseUpdate=M,r.shared.pending=null}}while(!0);if(C===null&&(i=m),r.baseState=i,r.firstBaseUpdate=h,r.lastBaseUpdate=C,t=r.shared.interleaved,t!==null){r=t;do c|=r.lane,r=r.next;while(r!==t)}else a===null&&(r.shared.lanes=0);l2|=c,e.lanes=c,e.memoizedState=m}}function l9(e,t,l){if(e=t.effects,t.effects=null,e!==null)for(t=0;t<e.length;t++){var n=e[t],r=n.callback;if(r!==null){if(n.callback=null,n=l,typeof r!="function")throw Error(f(191,r));r.call(n)}}}var r3={},C1=O1(r3),a3=O1(r3),c3=O1(r3);function e2(e){if(e===r3)throw Error(f(174));return e}function N6(e,t){switch(Y(c3,t),Y(a3,e),Y(C1,r3),e=t.nodeType,e){case 9:case 11:t=(t=t.documentElement)?t.namespaceURI:P4(null,"");break;default:e=e===8?t.parentNode:t,t=e.namespaceURI||null,e=e.tagName,t=P4(t,e)}J(C1),Y(C1,t)}function k2(){J(C1),J(a3),J(c3)}function n9(e){e2(c3.current);var t=e2(C1.current),l=P4(t,e.type);t!==l&&(Y(a3,e),Y(C1,l))}function P6(e){a3.current===e&&(J(C1),J(a3))}var t0=O1(0);function e4(e){for(var t=e;t!==null;){if(t.tag===13){var l=t.memoizedState;if(l!==null&&(l=l.dehydrated,l===null||l.data==="$?"||l.data==="$!"))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==void 0){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var T6=[];function R6(){for(var e=0;e<T6.length;e++)T6[e]._workInProgressVersionPrimary=null;T6.length=0}var t4=$.ReactCurrentDispatcher,O6=$.ReactCurrentBatchConfig,t2=0,l0=null,C0=null,g0=null,l4=!1,o3=!1,i3=0,$e=0;function x0(){throw Error(f(321))}function U6(e,t){if(t===null)return!1;for(var l=0;l<t.length&&l<e.length;l++)if(!c1(e[l],t[l]))return!1;return!0}function D6(e,t,l,n,r,a){if(t2=a,l0=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,t4.current=e===null||e.memoizedState===null?Ke:Ye,e=l(n,r),o3){a=0;do{if(o3=!1,i3=0,25<=a)throw Error(f(301));a+=1,g0=C0=null,t.updateQueue=null,t4.current=Xe,e=l(n,r)}while(o3)}if(t4.current=a4,t=C0!==null&&C0.next!==null,t2=0,g0=C0=l0=null,l4=!1,t)throw Error(f(300));return e}function I6(){var e=i3!==0;return i3=0,e}function m1(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return g0===null?l0.memoizedState=g0=e:g0=g0.next=e,g0}function e1(){if(C0===null){var e=l0.alternate;e=e!==null?e.memoizedState:null}else e=C0.next;var t=g0===null?l0.memoizedState:g0.next;if(t!==null)g0=t,C0=e;else{if(e===null)throw Error(f(310));C0=e,e={memoizedState:C0.memoizedState,baseState:C0.baseState,baseQueue:C0.baseQueue,queue:C0.queue,next:null},g0===null?l0.memoizedState=g0=e:g0=g0.next=e}return g0}function u3(e,t){return typeof t=="function"?t(e):t}function j6(e){var t=e1(),l=t.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=e;var n=C0,r=n.baseQueue,a=l.pending;if(a!==null){if(r!==null){var c=r.next;r.next=a.next,a.next=c}n.baseQueue=r=a,l.pending=null}if(r!==null){a=r.next,n=n.baseState;var o=c=null,i=null,h=a;do{var C=h.lane;if((t2&C)===C)i!==null&&(i=i.next={lane:0,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null}),n=h.hasEagerState?h.eagerState:e(n,h.action);else{var m={lane:C,action:h.action,hasEagerState:h.hasEagerState,eagerState:h.eagerState,next:null};i===null?(o=i=m,c=n):i=i.next=m,l0.lanes|=C,l2|=C}h=h.next}while(h!==null&&h!==a);i===null?c=n:i.next=o,c1(n,t.memoizedState)||(I0=!0),t.memoizedState=n,t.baseState=c,t.baseQueue=i,l.lastRenderedState=n}if(e=l.interleaved,e!==null){r=e;do a=r.lane,l0.lanes|=a,l2|=a,r=r.next;while(r!==e)}else r===null&&(l.lanes=0);return[t.memoizedState,l.dispatch]}function H6(e){var t=e1(),l=t.queue;if(l===null)throw Error(f(311));l.lastRenderedReducer=e;var n=l.dispatch,r=l.pending,a=t.memoizedState;if(r!==null){l.pending=null;var c=r=r.next;do a=e(a,c.action),c=c.next;while(c!==r);c1(a,t.memoizedState)||(I0=!0),t.memoizedState=a,t.baseQueue===null&&(t.baseState=a),l.lastRenderedState=a}return[a,n]}function r9(){}function a9(e,t){var l=l0,n=e1(),r=t(),a=!c1(n.memoizedState,r);if(a&&(n.memoizedState=r,I0=!0),n=n.queue,B6(i9.bind(null,l,n,e),[e]),n.getSnapshot!==t||a||g0!==null&&g0.memoizedState.tag&1){if(l.flags|=2048,s3(9,o9.bind(null,l,n,r,t),void 0,null),v0===null)throw Error(f(349));(t2&30)!==0||c9(l,t,r)}return r}function c9(e,t,l){e.flags|=16384,e={getSnapshot:t,value:l},t=l0.updateQueue,t===null?(t={lastEffect:null,stores:null},l0.updateQueue=t,t.stores=[e]):(l=t.stores,l===null?t.stores=[e]:l.push(e))}function o9(e,t,l,n){t.value=l,t.getSnapshot=n,u9(t)&&s9(e)}function i9(e,t,l){return l(function(){u9(t)&&s9(e)})}function u9(e){var t=e.getSnapshot;e=e.value;try{var l=t();return!c1(e,l)}catch{return!0}}function s9(e){var t=L1(e,1);t!==null&&d1(t,e,1,-1)}function d9(e){var t=m1();return typeof e=="function"&&(e=e()),t.memoizedState=t.baseState=e,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:u3,lastRenderedState:e},t.queue=e,e=e.dispatch=Ge.bind(null,l0,e),[t.memoizedState,e]}function s3(e,t,l,n){return e={tag:e,create:t,destroy:l,deps:n,next:null},t=l0.updateQueue,t===null?(t={lastEffect:null,stores:null},l0.updateQueue=t,t.lastEffect=e.next=e):(l=t.lastEffect,l===null?t.lastEffect=e.next=e:(n=l.next,l.next=e,e.next=n,t.lastEffect=e)),e}function p9(){return e1().memoizedState}function n4(e,t,l,n){var r=m1();l0.flags|=e,r.memoizedState=s3(1|t,l,void 0,n===void 0?null:n)}function r4(e,t,l,n){var r=e1();n=n===void 0?null:n;var a=void 0;if(C0!==null){var c=C0.memoizedState;if(a=c.destroy,n!==null&&U6(n,c.deps)){r.memoizedState=s3(t,l,a,n);return}}l0.flags|=e,r.memoizedState=s3(1|t,l,a,n)}function h9(e,t){return n4(8390656,8,e,t)}function B6(e,t){return r4(2048,8,e,t)}function f9(e,t){return r4(4,2,e,t)}function M9(e,t){return r4(4,4,e,t)}function Z9(e,t){if(typeof t=="function")return e=e(),t(e),function(){t(null)};if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function C9(e,t,l){return l=l!=null?l.concat([e]):null,r4(4,4,Z9.bind(null,t,e),l)}function A6(){}function m9(e,t){var l=e1();t=t===void 0?null:t;var n=l.memoizedState;return n!==null&&t!==null&&U6(t,n[1])?n[0]:(l.memoizedState=[e,t],e)}function y9(e,t){var l=e1();t=t===void 0?null:t;var n=l.memoizedState;return n!==null&&t!==null&&U6(t,n[1])?n[0]:(e=e(),l.memoizedState=[e,t],e)}function g9(e,t,l){return(t2&21)===0?(e.baseState&&(e.baseState=!1,I0=!0),e.memoizedState=l):(c1(l,t)||(l=X7(),l0.lanes|=l,l2|=l,e.baseState=!0),t)}function We(e,t){var l=Q;Q=l!==0&&4>l?l:4,e(!0);var n=O6.transition;O6.transition={};try{e(!1),t()}finally{Q=l,O6.transition=n}}function v9(){return e1().memoizedState}function Qe(e,t,l){var n=V1(e);if(l={lane:n,action:l,hasEagerState:!1,eagerState:null,next:null},F9(e))w9(t,l);else if(l=b5(e,t,l,n),l!==null){var r=P0();d1(l,e,n,r),L9(l,t,n)}}function Ge(e,t,l){var n=V1(e),r={lane:n,action:l,hasEagerState:!1,eagerState:null,next:null};if(F9(e))w9(t,r);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var c=t.lastRenderedState,o=a(c,l);if(r.hasEagerState=!0,r.eagerState=o,c1(o,c)){var i=t.interleaved;i===null?(r.next=r,_6(t)):(r.next=i.next,i.next=r),t.interleaved=r;return}}catch{}finally{}l=b5(e,t,r,n),l!==null&&(r=P0(),d1(l,e,n,r),L9(l,t,n))}}function F9(e){var t=e.alternate;return e===l0||t!==null&&t===l0}function w9(e,t){o3=l4=!0;var l=e.pending;l===null?t.next=t:(t.next=l.next,l.next=t),e.pending=t}function L9(e,t,l){if((l&4194240)!==0){var n=t.lanes;n&=e.pendingLanes,l|=n,t.lanes=l,$4(e,l)}}var a4={readContext:b0,useCallback:x0,useContext:x0,useEffect:x0,useImperativeHandle:x0,useInsertionEffect:x0,useLayoutEffect:x0,useMemo:x0,useReducer:x0,useRef:x0,useState:x0,useDebugValue:x0,useDeferredValue:x0,useTransition:x0,useMutableSource:x0,useSyncExternalStore:x0,useId:x0,unstable_isNewReconciler:!1},Ke={readContext:b0,useCallback:function(e,t){return m1().memoizedState=[e,t===void 0?null:t],e},useContext:b0,useEffect:h9,useImperativeHandle:function(e,t,l){return l=l!=null?l.concat([e]):null,n4(4194308,4,Z9.bind(null,t,e),l)},useLayoutEffect:function(e,t){return n4(4194308,4,e,t)},useInsertionEffect:function(e,t){return n4(4,2,e,t)},useMemo:function(e,t){var l=m1();return t=t===void 0?null:t,e=e(),l.memoizedState=[e,t],e},useReducer:function(e,t,l){var n=m1();return t=l!==void 0?l(t):t,n.memoizedState=n.baseState=t,e={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:t},n.queue=e,e=e.dispatch=Qe.bind(null,l0,e),[n.memoizedState,e]},useRef:function(e){var t=m1();return e={current:e},t.memoizedState=e},useState:d9,useDebugValue:A6,useDeferredValue:function(e){return m1().memoizedState=e},useTransition:function(){var e=d9(!1),t=e[0];return e=We.bind(null,e[1]),m1().memoizedState=e,[t,e]},useMutableSource:function(){},useSyncExternalStore:function(e,t,l){var n=l0,r=m1();if(e0){if(l===void 0)throw Error(f(407));l=l()}else{if(l=t(),v0===null)throw Error(f(349));(t2&30)!==0||c9(n,t,l)}r.memoizedState=l;var a={value:l,getSnapshot:t};return r.queue=a,h9(i9.bind(null,n,a,e),[e]),n.flags|=2048,s3(9,o9.bind(null,n,a,l,t),void 0,null),l},useId:function(){var e=m1(),t=v0.identifierPrefix;if(e0){var l=w1,n=F1;l=(n&~(1<<32-a1(n)-1)).toString(32)+l,t=":"+t+"R"+l,l=i3++,0<l&&(t+="H"+l.toString(32)),t+=":"}else l=$e++,t=":"+t+"r"+l.toString(32)+":";return e.memoizedState=t},unstable_isNewReconciler:!1},Ye={readContext:b0,useCallback:m9,useContext:b0,useEffect:B6,useImperativeHandle:C9,useInsertionEffect:f9,useLayoutEffect:M9,useMemo:y9,useReducer:j6,useRef:p9,useState:function(){return j6(u3)},useDebugValue:A6,useDeferredValue:function(e){var t=e1();return g9(t,C0.memoizedState,e)},useTransition:function(){var e=j6(u3)[0],t=e1().memoizedState;return[e,t]},useMutableSource:r9,useSyncExternalStore:a9,useId:v9,unstable_isNewReconciler:!1},Xe={readContext:b0,useCallback:m9,useContext:b0,useEffect:B6,useImperativeHandle:C9,useInsertionEffect:f9,useLayoutEffect:M9,useMemo:y9,useReducer:H6,useRef:p9,useState:function(){return H6(u3)},useDebugValue:A6,useDeferredValue:function(e){var t=e1();return C0===null?t.memoizedState=e:g9(t,C0.memoizedState,e)},useTransition:function(){var e=H6(u3)[0],t=e1().memoizedState;return[e,t]},useMutableSource:r9,useSyncExternalStore:a9,useId:v9,unstable_isNewReconciler:!1};function i1(e,t){if(e&&e.defaultProps){t=w({},t),e=e.defaultProps;for(var l in e)t[l]===void 0&&(t[l]=e[l]);return t}return t}function V6(e,t,l,n){t=e.memoizedState,l=l(n,t),l=l==null?t:w({},t,l),e.memoizedState=l,e.lanes===0&&(e.updateQueue.baseState=l)}var c4={isMounted:function(e){return(e=e._reactInternals)?K1(e)===e:!1},enqueueSetState:function(e,t,l){e=e._reactInternals;var n=P0(),r=V1(e),a=S1(n,r);a.payload=t,l!=null&&(a.callback=l),t=j1(e,a,r),t!==null&&(d1(t,e,r,n),q3(t,e,r))},enqueueReplaceState:function(e,t,l){e=e._reactInternals;var n=P0(),r=V1(e),a=S1(n,r);a.tag=1,a.payload=t,l!=null&&(a.callback=l),t=j1(e,a,r),t!==null&&(d1(t,e,r,n),q3(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var l=P0(),n=V1(e),r=S1(l,n);r.tag=2,t!=null&&(r.callback=t),t=j1(e,r,n),t!==null&&(d1(t,e,n,l),q3(t,e,n))}};function S9(e,t,l,n,r,a,c){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(n,a,c):t.prototype&&t.prototype.isPureReactComponent?!X2(l,n)||!X2(r,a):!0}function k9(e,t,l){var n=!1,r=U1,a=t.contextType;return typeof a=="object"&&a!==null?a=b0(a):(r=D0(t)?X1:k0.current,n=t.contextTypes,a=(n=n!=null)?y2(e,r):U1),t=new t(l,a),e.memoizedState=t.state!==null&&t.state!==void 0?t.state:null,t.updater=c4,e.stateNode=t,t._reactInternals=e,n&&(e=e.stateNode,e.__reactInternalMemoizedUnmaskedChildContext=r,e.__reactInternalMemoizedMaskedChildContext=a),t}function x9(e,t,l,n){e=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(l,n),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(l,n),t.state!==e&&c4.enqueueReplaceState(t,t.state,null)}function $6(e,t,l,n){var r=e.stateNode;r.props=l,r.state=e.memoizedState,r.refs={},z6(e);var a=t.contextType;typeof a=="object"&&a!==null?r.context=b0(a):(a=D0(t)?X1:k0.current,r.context=y2(e,a)),r.state=e.memoizedState,a=t.getDerivedStateFromProps,typeof a=="function"&&(V6(e,t,a,l),r.state=e.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(t=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),t!==r.state&&c4.enqueueReplaceState(r,r.state,null),b3(e,l,r,n),r.state=e.memoizedState),typeof r.componentDidMount=="function"&&(e.flags|=4194308)}function x2(e,t){try{var l="",n=t;do l+=B(n),n=n.return;while(n);var r=l}catch(a){r=`
Error generating stack: `+a.message+`
`+a.stack}return{value:e,source:t,stack:r,digest:null}}function W6(e,t,l){return{value:e,source:null,stack:l??null,digest:t??null}}function Q6(e,t){try{console.error(t.value)}catch(l){setTimeout(function(){throw l})}}var Je=typeof WeakMap=="function"?WeakMap:Map;function E9(e,t,l){l=S1(-1,l),l.tag=3,l.payload={element:null};var n=t.value;return l.callback=function(){h4||(h4=!0,o7=n),Q6(e,t)},l}function _9(e,t,l){l=S1(-1,l),l.tag=3;var n=e.type.getDerivedStateFromError;if(typeof n=="function"){var r=t.value;l.payload=function(){return n(r)},l.callback=function(){Q6(e,t)}}var a=e.stateNode;return a!==null&&typeof a.componentDidCatch=="function"&&(l.callback=function(){Q6(e,t),typeof n!="function"&&(B1===null?B1=new Set([this]):B1.add(this));var c=t.stack;this.componentDidCatch(t.value,{componentStack:c!==null?c:""})}),l}function z9(e,t,l){var n=e.pingCache;if(n===null){n=e.pingCache=new Je;var r=new Set;n.set(t,r)}else r=n.get(t),r===void 0&&(r=new Set,n.set(t,r));r.has(l)||(r.add(l),e=dt.bind(null,e,t,l),t.then(e,e))}function N9(e){do{var t;if((t=e.tag===13)&&(t=e.memoizedState,t=t!==null?t.dehydrated!==null:!0),t)return e;e=e.return}while(e!==null);return null}function P9(e,t,l,n,r){return(e.mode&1)===0?(e===t?e.flags|=65536:(e.flags|=128,l.flags|=131072,l.flags&=-52805,l.tag===1&&(l.alternate===null?l.tag=17:(t=S1(-1,1),t.tag=2,j1(l,t,1))),l.lanes|=1),e):(e.flags|=65536,e.lanes=r,e)}var qe=$.ReactCurrentOwner,I0=!1;function N0(e,t,l,n){t.child=e===null?q5(t,null,l,n):w2(t,e.child,l,n)}function T9(e,t,l,n,r){l=l.render;var a=t.ref;return S2(t,r),n=D6(e,t,l,n,a,r),l=I6(),e!==null&&!I0?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,k1(e,t,r)):(e0&&l&&g6(t),t.flags|=1,N0(e,t,n,r),t.child)}function R9(e,t,l,n,r){if(e===null){var a=l.type;return typeof a=="function"&&!f7(a)&&a.defaultProps===void 0&&l.compare===null&&l.defaultProps===void 0?(t.tag=15,t.type=a,O9(e,t,a,n,r)):(e=y4(l.type,null,n,t,t.mode,r),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,(e.lanes&r)===0){var c=a.memoizedProps;if(l=l.compare,l=l!==null?l:X2,l(c,n)&&e.ref===t.ref)return k1(e,t,r)}return t.flags|=1,e=W1(a,n),e.ref=t.ref,e.return=t,t.child=e}function O9(e,t,l,n,r){if(e!==null){var a=e.memoizedProps;if(X2(a,n)&&e.ref===t.ref)if(I0=!1,t.pendingProps=n=a,(e.lanes&r)!==0)(e.flags&131072)!==0&&(I0=!0);else return t.lanes=e.lanes,k1(e,t,r)}return G6(e,t,l,n,r)}function U9(e,t,l){var n=t.pendingProps,r=n.children,a=e!==null?e.memoizedState:null;if(n.mode==="hidden")if((t.mode&1)===0)t.memoizedState={baseLanes:0,cachePool:null,transitions:null},Y(_2,K0),K0|=l;else{if((l&1073741824)===0)return e=a!==null?a.baseLanes|l:l,t.lanes=t.childLanes=1073741824,t.memoizedState={baseLanes:e,cachePool:null,transitions:null},t.updateQueue=null,Y(_2,K0),K0|=e,null;t.memoizedState={baseLanes:0,cachePool:null,transitions:null},n=a!==null?a.baseLanes:l,Y(_2,K0),K0|=n}else a!==null?(n=a.baseLanes|l,t.memoizedState=null):n=l,Y(_2,K0),K0|=n;return N0(e,t,r,l),t.child}function D9(e,t){var l=t.ref;(e===null&&l!==null||e!==null&&e.ref!==l)&&(t.flags|=512,t.flags|=2097152)}function G6(e,t,l,n,r){var a=D0(l)?X1:k0.current;return a=y2(t,a),S2(t,r),l=D6(e,t,l,n,a,r),n=I6(),e!==null&&!I0?(t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~r,k1(e,t,r)):(e0&&n&&g6(t),t.flags|=1,N0(e,t,l,r),t.child)}function I9(e,t,l,n,r){if(D0(l)){var a=!0;$3(t)}else a=!1;if(S2(t,r),t.stateNode===null)i4(e,t),k9(t,l,n),$6(t,l,n,r),n=!0;else if(e===null){var c=t.stateNode,o=t.memoizedProps;c.props=o;var i=c.context,h=l.contextType;typeof h=="object"&&h!==null?h=b0(h):(h=D0(l)?X1:k0.current,h=y2(t,h));var C=l.getDerivedStateFromProps,m=typeof C=="function"||typeof c.getSnapshotBeforeUpdate=="function";m||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(o!==n||i!==h)&&x9(t,c,n,h),I1=!1;var M=t.memoizedState;c.state=M,b3(t,n,c,r),i=t.memoizedState,o!==n||M!==i||U0.current||I1?(typeof C=="function"&&(V6(t,l,C,n),i=t.memoizedState),(o=I1||S9(t,l,o,n,M,i,h))?(m||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(t.flags|=4194308)):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=n,t.memoizedState=i),c.props=n,c.state=i,c.context=h,n=o):(typeof c.componentDidMount=="function"&&(t.flags|=4194308),n=!1)}else{c=t.stateNode,e9(e,t),o=t.memoizedProps,h=t.type===t.elementType?o:i1(t.type,o),c.props=h,m=t.pendingProps,M=c.context,i=l.contextType,typeof i=="object"&&i!==null?i=b0(i):(i=D0(l)?X1:k0.current,i=y2(t,i));var v=l.getDerivedStateFromProps;(C=typeof v=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(o!==m||M!==i)&&x9(t,c,n,i),I1=!1,M=t.memoizedState,c.state=M,b3(t,n,c,r);var L=t.memoizedState;o!==m||M!==L||U0.current||I1?(typeof v=="function"&&(V6(t,l,v,n),L=t.memoizedState),(h=I1||S9(t,l,h,n,M,L,i)||!1)?(C||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(n,L,i),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(n,L,i)),typeof c.componentDidUpdate=="function"&&(t.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof c.componentDidUpdate!="function"||o===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),t.memoizedProps=n,t.memoizedState=L),c.props=n,c.state=L,c.context=i,n=h):(typeof c.componentDidUpdate!="function"||o===e.memoizedProps&&M===e.memoizedState||(t.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||o===e.memoizedProps&&M===e.memoizedState||(t.flags|=1024),n=!1)}return K6(e,t,l,n,a,r)}function K6(e,t,l,n,r,a){D9(e,t);var c=(t.flags&128)!==0;if(!n&&!c)return r&&V5(t,l,!1),k1(e,t,a);n=t.stateNode,qe.current=t;var o=c&&typeof l.getDerivedStateFromError!="function"?null:n.render();return t.flags|=1,e!==null&&c?(t.child=w2(t,e.child,null,a),t.child=w2(t,null,o,a)):N0(e,t,o,a),t.memoizedState=n.state,r&&V5(t,l,!0),t.child}function j9(e){var t=e.stateNode;t.pendingContext?B5(e,t.pendingContext,t.pendingContext!==t.context):t.context&&B5(e,t.context,!1),N6(e,t.containerInfo)}function H9(e,t,l,n,r){return F2(),L6(r),t.flags|=256,N0(e,t,l,n),t.child}var Y6={dehydrated:null,treeContext:null,retryLane:0};function X6(e){return{baseLanes:e,cachePool:null,transitions:null}}function B9(e,t,l){var n=t.pendingProps,r=t0.current,a=!1,c=(t.flags&128)!==0,o;if((o=c)||(o=e!==null&&e.memoizedState===null?!1:(r&2)!==0),o?(a=!0,t.flags&=-129):(e===null||e.memoizedState!==null)&&(r|=1),Y(t0,r&1),e===null)return w6(t),e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null)?((t.mode&1)===0?t.lanes=1:e.data==="$!"?t.lanes=8:t.lanes=1073741824,null):(c=n.children,e=n.fallback,a?(n=t.mode,a=t.child,c={mode:"hidden",children:c},(n&1)===0&&a!==null?(a.childLanes=0,a.pendingProps=c):a=g4(c,n,0,null),e=c2(e,n,l,null),a.return=t,e.return=t,a.sibling=e,t.child=a,t.child.memoizedState=X6(l),t.memoizedState=Y6,e):J6(t,c));if(r=e.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return be(e,t,c,n,o,r,l);if(a){a=n.fallback,c=t.mode,r=e.child,o=r.sibling;var i={mode:"hidden",children:n.children};return(c&1)===0&&t.child!==r?(n=t.child,n.childLanes=0,n.pendingProps=i,t.deletions=null):(n=W1(r,i),n.subtreeFlags=r.subtreeFlags&14680064),o!==null?a=W1(o,a):(a=c2(a,c,l,null),a.flags|=2),a.return=t,n.return=t,n.sibling=a,t.child=n,n=a,a=t.child,c=e.child.memoizedState,c=c===null?X6(l):{baseLanes:c.baseLanes|l,cachePool:null,transitions:c.transitions},a.memoizedState=c,a.childLanes=e.childLanes&~l,t.memoizedState=Y6,n}return a=e.child,e=a.sibling,n=W1(a,{mode:"visible",children:n.children}),(t.mode&1)===0&&(n.lanes=l),n.return=t,n.sibling=null,e!==null&&(l=t.deletions,l===null?(t.deletions=[e],t.flags|=16):l.push(e)),t.child=n,t.memoizedState=null,n}function J6(e,t){return t=g4({mode:"visible",children:t},e.mode,0,null),t.return=e,e.child=t}function o4(e,t,l,n){return n!==null&&L6(n),w2(t,e.child,null,l),e=J6(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function be(e,t,l,n,r,a,c){if(l)return t.flags&256?(t.flags&=-257,n=W6(Error(f(422))),o4(e,t,c,n)):t.memoizedState!==null?(t.child=e.child,t.flags|=128,null):(a=n.fallback,r=t.mode,n=g4({mode:"visible",children:n.children},r,0,null),a=c2(a,r,c,null),a.flags|=2,n.return=t,a.return=t,n.sibling=a,t.child=n,(t.mode&1)!==0&&w2(t,e.child,null,c),t.child.memoizedState=X6(c),t.memoizedState=Y6,a);if((t.mode&1)===0)return o4(e,t,c,null);if(r.data==="$!"){if(n=r.nextSibling&&r.nextSibling.dataset,n)var o=n.dgst;return n=o,a=Error(f(419)),n=W6(a,n,void 0),o4(e,t,c,n)}if(o=(c&e.childLanes)!==0,I0||o){if(n=v0,n!==null){switch(c&-c){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=(r&(n.suspendedLanes|c))!==0?0:r,r!==0&&r!==a.retryLane&&(a.retryLane=r,L1(e,r),d1(n,e,r,-1))}return h7(),n=W6(Error(f(421))),o4(e,t,c,n)}return r.data==="$?"?(t.flags|=128,t.child=e.child,t=pt.bind(null,e),r._reactRetry=t,null):(e=a.treeContext,G0=R1(r.nextSibling),Q0=t,e0=!0,o1=null,e!==null&&(J0[q0++]=F1,J0[q0++]=w1,J0[q0++]=J1,F1=e.id,w1=e.overflow,J1=t),t=J6(t,n.children),t.flags|=4096,t)}function A9(e,t,l){e.lanes|=t;var n=e.alternate;n!==null&&(n.lanes|=t),E6(e.return,t,l)}function q6(e,t,l,n,r){var a=e.memoizedState;a===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:n,tail:l,tailMode:r}:(a.isBackwards=t,a.rendering=null,a.renderingStartTime=0,a.last=n,a.tail=l,a.tailMode=r)}function V9(e,t,l){var n=t.pendingProps,r=n.revealOrder,a=n.tail;if(N0(e,t,n.children,l),n=t0.current,(n&2)!==0)n=n&1|2,t.flags|=128;else{if(e!==null&&(e.flags&128)!==0)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&A9(e,l,t);else if(e.tag===19)A9(e,l,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break e;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}n&=1}if(Y(t0,n),(t.mode&1)===0)t.memoizedState=null;else switch(r){case"forwards":for(l=t.child,r=null;l!==null;)e=l.alternate,e!==null&&e4(e)===null&&(r=l),l=l.sibling;l=r,l===null?(r=t.child,t.child=null):(r=l.sibling,l.sibling=null),q6(t,!1,r,l,a);break;case"backwards":for(l=null,r=t.child,t.child=null;r!==null;){if(e=r.alternate,e!==null&&e4(e)===null){t.child=r;break}e=r.sibling,r.sibling=l,l=r,r=e}q6(t,!0,l,null,a);break;case"together":q6(t,!1,null,null,void 0);break;default:t.memoizedState=null}return t.child}function i4(e,t){(t.mode&1)===0&&e!==null&&(e.alternate=null,t.alternate=null,t.flags|=2)}function k1(e,t,l){if(e!==null&&(t.dependencies=e.dependencies),l2|=t.lanes,(l&t.childLanes)===0)return null;if(e!==null&&t.child!==e.child)throw Error(f(153));if(t.child!==null){for(e=t.child,l=W1(e,e.pendingProps),t.child=l,l.return=t;e.sibling!==null;)e=e.sibling,l=l.sibling=W1(e,e.pendingProps),l.return=t;l.sibling=null}return t.child}function et(e,t,l){switch(t.tag){case 3:j9(t),F2();break;case 5:n9(t);break;case 1:D0(t.type)&&$3(t);break;case 4:N6(t,t.stateNode.containerInfo);break;case 10:var n=t.type._context,r=t.memoizedProps.value;Y(X3,n._currentValue),n._currentValue=r;break;case 13:if(n=t.memoizedState,n!==null)return n.dehydrated!==null?(Y(t0,t0.current&1),t.flags|=128,null):(l&t.child.childLanes)!==0?B9(e,t,l):(Y(t0,t0.current&1),e=k1(e,t,l),e!==null?e.sibling:null);Y(t0,t0.current&1);break;case 19:if(n=(l&t.childLanes)!==0,(e.flags&128)!==0){if(n)return V9(e,t,l);t.flags|=128}if(r=t.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),Y(t0,t0.current),n)break;return null;case 22:case 23:return t.lanes=0,U9(e,t,l)}return k1(e,t,l)}var $9,b6,W9,Q9;$9=function(e,t){for(var l=t.child;l!==null;){if(l.tag===5||l.tag===6)e.appendChild(l.stateNode);else if(l.tag!==4&&l.child!==null){l.child.return=l,l=l.child;continue}if(l===t)break;for(;l.sibling===null;){if(l.return===null||l.return===t)return;l=l.return}l.sibling.return=l.return,l=l.sibling}},b6=function(){},W9=function(e,t,l,n){var r=e.memoizedProps;if(r!==n){e=t.stateNode,e2(C1.current);var a=null;switch(l){case"input":r=E4(e,r),n=E4(e,n),a=[];break;case"select":r=w({},r,{value:void 0}),n=w({},n,{value:void 0}),a=[];break;case"textarea":r=N4(e,r),n=N4(e,n),a=[];break;default:typeof r.onClick!="function"&&typeof n.onClick=="function"&&(e.onclick=B3)}T4(l,n);var c;l=null;for(h in r)if(!n.hasOwnProperty(h)&&r.hasOwnProperty(h)&&r[h]!=null)if(h==="style"){var o=r[h];for(c in o)o.hasOwnProperty(c)&&(l||(l={}),l[c]="")}else h!=="dangerouslySetInnerHTML"&&h!=="children"&&h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&h!=="autoFocus"&&(P.hasOwnProperty(h)?a||(a=[]):(a=a||[]).push(h,null));for(h in n){var i=n[h];if(o=r!=null?r[h]:void 0,n.hasOwnProperty(h)&&i!==o&&(i!=null||o!=null))if(h==="style")if(o){for(c in o)!o.hasOwnProperty(c)||i&&i.hasOwnProperty(c)||(l||(l={}),l[c]="");for(c in i)i.hasOwnProperty(c)&&o[c]!==i[c]&&(l||(l={}),l[c]=i[c])}else l||(a||(a=[]),a.push(h,l)),l=i;else h==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,o=o?o.__html:void 0,i!=null&&o!==i&&(a=a||[]).push(h,i)):h==="children"?typeof i!="string"&&typeof i!="number"||(a=a||[]).push(h,""+i):h!=="suppressContentEditableWarning"&&h!=="suppressHydrationWarning"&&(P.hasOwnProperty(h)?(i!=null&&h==="onScroll"&&X("scroll",e),a||o===i||(a=[])):(a=a||[]).push(h,i))}l&&(a=a||[]).push("style",l);var h=a;(t.updateQueue=h)&&(t.flags|=4)}},Q9=function(e,t,l,n){l!==n&&(t.flags|=4)};function d3(e,t){if(!e0)switch(e.tailMode){case"hidden":t=e.tail;for(var l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?e.tail=null:l.sibling=null;break;case"collapsed":l=e.tail;for(var n=null;l!==null;)l.alternate!==null&&(n=l),l=l.sibling;n===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:n.sibling=null}}function E0(e){var t=e.alternate!==null&&e.alternate.child===e.child,l=0,n=0;if(t)for(var r=e.child;r!==null;)l|=r.lanes|r.childLanes,n|=r.subtreeFlags&14680064,n|=r.flags&14680064,r.return=e,r=r.sibling;else for(r=e.child;r!==null;)l|=r.lanes|r.childLanes,n|=r.subtreeFlags,n|=r.flags,r.return=e,r=r.sibling;return e.subtreeFlags|=n,e.childLanes=l,t}function tt(e,t,l){var n=t.pendingProps;switch(v6(t),t.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return E0(t),null;case 1:return D0(t.type)&&V3(),E0(t),null;case 3:return n=t.stateNode,k2(),J(U0),J(k0),R6(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(K3(t)?t.flags|=4:e===null||e.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,o1!==null&&(s7(o1),o1=null))),b6(e,t),E0(t),null;case 5:P6(t);var r=e2(c3.current);if(l=t.type,e!==null&&t.stateNode!=null)W9(e,t,l,n,r),e.ref!==t.ref&&(t.flags|=512,t.flags|=2097152);else{if(!n){if(t.stateNode===null)throw Error(f(166));return E0(t),null}if(e=e2(C1.current),K3(t)){n=t.stateNode,l=t.type;var a=t.memoizedProps;switch(n[Z1]=t,n[t3]=a,e=(t.mode&1)!==0,l){case"dialog":X("cancel",n),X("close",n);break;case"iframe":case"object":case"embed":X("load",n);break;case"video":case"audio":for(r=0;r<q2.length;r++)X(q2[r],n);break;case"source":X("error",n);break;case"img":case"image":case"link":X("error",n),X("load",n);break;case"details":X("toggle",n);break;case"input":k7(n,a),X("invalid",n);break;case"select":n._wrapperState={wasMultiple:!!a.multiple},X("invalid",n);break;case"textarea":_7(n,a),X("invalid",n)}T4(l,a),r=null;for(var c in a)if(a.hasOwnProperty(c)){var o=a[c];c==="children"?typeof o=="string"?n.textContent!==o&&(a.suppressHydrationWarning!==!0&&H3(n.textContent,o,e),r=["children",o]):typeof o=="number"&&n.textContent!==""+o&&(a.suppressHydrationWarning!==!0&&H3(n.textContent,o,e),r=["children",""+o]):P.hasOwnProperty(c)&&o!=null&&c==="onScroll"&&X("scroll",n)}switch(l){case"input":C3(n),E7(n,a,!0);break;case"textarea":C3(n),N7(n);break;case"select":case"option":break;default:typeof a.onClick=="function"&&(n.onclick=B3)}n=r,t.updateQueue=n,n!==null&&(t.flags|=4)}else{c=r.nodeType===9?r:r.ownerDocument,e==="http://www.w3.org/1999/xhtml"&&(e=P7(l)),e==="http://www.w3.org/1999/xhtml"?l==="script"?(e=c.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild)):typeof n.is=="string"?e=c.createElement(l,{is:n.is}):(e=c.createElement(l),l==="select"&&(c=e,n.multiple?c.multiple=!0:n.size&&(c.size=n.size))):e=c.createElementNS(e,l),e[Z1]=t,e[t3]=n,$9(e,t,!1,!1),t.stateNode=e;e:{switch(c=R4(l,n),l){case"dialog":X("cancel",e),X("close",e),r=n;break;case"iframe":case"object":case"embed":X("load",e),r=n;break;case"video":case"audio":for(r=0;r<q2.length;r++)X(q2[r],e);r=n;break;case"source":X("error",e),r=n;break;case"img":case"image":case"link":X("error",e),X("load",e),r=n;break;case"details":X("toggle",e),r=n;break;case"input":k7(e,n),r=E4(e,n),X("invalid",e);break;case"option":r=n;break;case"select":e._wrapperState={wasMultiple:!!n.multiple},r=w({},n,{value:void 0}),X("invalid",e);break;case"textarea":_7(e,n),r=N4(e,n),X("invalid",e);break;default:r=n}T4(l,r),o=r;for(a in o)if(o.hasOwnProperty(a)){var i=o[a];a==="style"?O7(e,i):a==="dangerouslySetInnerHTML"?(i=i?i.__html:void 0,i!=null&&T7(e,i)):a==="children"?typeof i=="string"?(l!=="textarea"||i!=="")&&T2(e,i):typeof i=="number"&&T2(e,""+i):a!=="suppressContentEditableWarning"&&a!=="suppressHydrationWarning"&&a!=="autoFocus"&&(P.hasOwnProperty(a)?i!=null&&a==="onScroll"&&X("scroll",e):i!=null&&U(e,a,i,c))}switch(l){case"input":C3(e),E7(e,n,!1);break;case"textarea":C3(e),N7(e);break;case"option":n.value!=null&&e.setAttribute("value",""+W(n.value));break;case"select":e.multiple=!!n.multiple,a=n.value,a!=null?o2(e,!!n.multiple,a,!1):n.defaultValue!=null&&o2(e,!!n.multiple,n.defaultValue,!0);break;default:typeof r.onClick=="function"&&(e.onclick=B3)}switch(l){case"button":case"input":case"select":case"textarea":n=!!n.autoFocus;break e;case"img":n=!0;break e;default:n=!1}}n&&(t.flags|=4)}t.ref!==null&&(t.flags|=512,t.flags|=2097152)}return E0(t),null;case 6:if(e&&t.stateNode!=null)Q9(e,t,e.memoizedProps,n);else{if(typeof n!="string"&&t.stateNode===null)throw Error(f(166));if(l=e2(c3.current),e2(C1.current),K3(t)){if(n=t.stateNode,l=t.memoizedProps,n[Z1]=t,(a=n.nodeValue!==l)&&(e=Q0,e!==null))switch(e.tag){case 3:H3(n.nodeValue,l,(e.mode&1)!==0);break;case 5:e.memoizedProps.suppressHydrationWarning!==!0&&H3(n.nodeValue,l,(e.mode&1)!==0)}a&&(t.flags|=4)}else n=(l.nodeType===9?l:l.ownerDocument).createTextNode(n),n[Z1]=t,t.stateNode=n}return E0(t),null;case 13:if(J(t0),n=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(e0&&G0!==null&&(t.mode&1)!==0&&(t.flags&128)===0)Y5(),F2(),t.flags|=98560,a=!1;else if(a=K3(t),n!==null&&n.dehydrated!==null){if(e===null){if(!a)throw Error(f(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(f(317));a[Z1]=t}else F2(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;E0(t),a=!1}else o1!==null&&(s7(o1),o1=null),a=!0;if(!a)return t.flags&65536?t:null}return(t.flags&128)!==0?(t.lanes=l,t):(n=n!==null,n!==(e!==null&&e.memoizedState!==null)&&n&&(t.child.flags|=8192,(t.mode&1)!==0&&(e===null||(t0.current&1)!==0?m0===0&&(m0=3):h7())),t.updateQueue!==null&&(t.flags|=4),E0(t),null);case 4:return k2(),b6(e,t),e===null&&b2(t.stateNode.containerInfo),E0(t),null;case 10:return x6(t.type._context),E0(t),null;case 17:return D0(t.type)&&V3(),E0(t),null;case 19:if(J(t0),a=t.memoizedState,a===null)return E0(t),null;if(n=(t.flags&128)!==0,c=a.rendering,c===null)if(n)d3(a,!1);else{if(m0!==0||e!==null&&(e.flags&128)!==0)for(e=t.child;e!==null;){if(c=e4(e),c!==null){for(t.flags|=128,d3(a,!1),n=c.updateQueue,n!==null&&(t.updateQueue=n,t.flags|=4),t.subtreeFlags=0,n=l,l=t.child;l!==null;)a=l,e=n,a.flags&=14680066,c=a.alternate,c===null?(a.childLanes=0,a.lanes=e,a.child=null,a.subtreeFlags=0,a.memoizedProps=null,a.memoizedState=null,a.updateQueue=null,a.dependencies=null,a.stateNode=null):(a.childLanes=c.childLanes,a.lanes=c.lanes,a.child=c.child,a.subtreeFlags=0,a.deletions=null,a.memoizedProps=c.memoizedProps,a.memoizedState=c.memoizedState,a.updateQueue=c.updateQueue,a.type=c.type,e=c.dependencies,a.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),l=l.sibling;return Y(t0,t0.current&1|2),t.child}e=e.sibling}a.tail!==null&&s0()>z2&&(t.flags|=128,n=!0,d3(a,!1),t.lanes=4194304)}else{if(!n)if(e=e4(c),e!==null){if(t.flags|=128,n=!0,l=e.updateQueue,l!==null&&(t.updateQueue=l,t.flags|=4),d3(a,!0),a.tail===null&&a.tailMode==="hidden"&&!c.alternate&&!e0)return E0(t),null}else 2*s0()-a.renderingStartTime>z2&&l!==1073741824&&(t.flags|=128,n=!0,d3(a,!1),t.lanes=4194304);a.isBackwards?(c.sibling=t.child,t.child=c):(l=a.last,l!==null?l.sibling=c:t.child=c,a.last=c)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=s0(),t.sibling=null,l=t0.current,Y(t0,n?l&1|2:l&1),t):(E0(t),null);case 22:case 23:return p7(),n=t.memoizedState!==null,e!==null&&e.memoizedState!==null!==n&&(t.flags|=8192),n&&(t.mode&1)!==0?(K0&1073741824)!==0&&(E0(t),t.subtreeFlags&6&&(t.flags|=8192)):E0(t),null;case 24:return null;case 25:return null}throw Error(f(156,t.tag))}function lt(e,t){switch(v6(t),t.tag){case 1:return D0(t.type)&&V3(),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return k2(),J(U0),J(k0),R6(),e=t.flags,(e&65536)!==0&&(e&128)===0?(t.flags=e&-65537|128,t):null;case 5:return P6(t),null;case 13:if(J(t0),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(f(340));F2()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return J(t0),null;case 4:return k2(),null;case 10:return x6(t.type._context),null;case 22:case 23:return p7(),null;case 24:return null;default:return null}}var u4=!1,_0=!1,nt=typeof WeakSet=="function"?WeakSet:Set,F=null;function E2(e,t){var l=e.ref;if(l!==null)if(typeof l=="function")try{l(null)}catch(n){o0(e,t,n)}else l.current=null}function e7(e,t,l){try{l()}catch(n){o0(e,t,n)}}var G9=!1;function rt(e,t){if(p6=_3,e=S5(),r6(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var n=l.getSelection&&l.getSelection();if(n&&n.rangeCount!==0){l=n.anchorNode;var r=n.anchorOffset,a=n.focusNode;n=n.focusOffset;try{l.nodeType,a.nodeType}catch{l=null;break e}var c=0,o=-1,i=-1,h=0,C=0,m=e,M=null;t:for(;;){for(var v;m!==l||r!==0&&m.nodeType!==3||(o=c+r),m!==a||n!==0&&m.nodeType!==3||(i=c+n),m.nodeType===3&&(c+=m.nodeValue.length),(v=m.firstChild)!==null;)M=m,m=v;for(;;){if(m===e)break t;if(M===l&&++h===r&&(o=c),M===a&&++C===n&&(i=c),(v=m.nextSibling)!==null)break;m=M,M=m.parentNode}m=v}l=o===-1||i===-1?null:{start:o,end:i}}else l=null}l=l||{start:0,end:0}}else l=null;for(h6={focusedElem:e,selectionRange:l},_3=!1,F=t;F!==null;)if(t=F,e=t.child,(t.subtreeFlags&1028)!==0&&e!==null)e.return=t,F=e;else for(;F!==null;){t=F;try{var L=t.alternate;if((t.flags&1024)!==0)switch(t.tag){case 0:case 11:case 15:break;case 1:if(L!==null){var S=L.memoizedProps,d0=L.memoizedState,d=t.stateNode,u=d.getSnapshotBeforeUpdate(t.elementType===t.type?S:i1(t.type,S),d0);d.__reactInternalSnapshotBeforeUpdate=u}break;case 3:var p=t.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(f(163))}}catch(y){o0(t,t.return,y)}if(e=t.sibling,e!==null){e.return=t.return,F=e;break}F=t.return}return L=G9,G9=!1,L}function p3(e,t,l){var n=t.updateQueue;if(n=n!==null?n.lastEffect:null,n!==null){var r=n=n.next;do{if((r.tag&e)===e){var a=r.destroy;r.destroy=void 0,a!==void 0&&e7(t,l,a)}r=r.next}while(r!==n)}}function s4(e,t){if(t=t.updateQueue,t=t!==null?t.lastEffect:null,t!==null){var l=t=t.next;do{if((l.tag&e)===e){var n=l.create;l.destroy=n()}l=l.next}while(l!==t)}}function t7(e){var t=e.ref;if(t!==null){var l=e.stateNode;switch(e.tag){case 5:e=l;break;default:e=l}typeof t=="function"?t(e):t.current=e}}function K9(e){var t=e.alternate;t!==null&&(e.alternate=null,K9(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&(delete t[Z1],delete t[t3],delete t[C6],delete t[He],delete t[Be])),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}function Y9(e){return e.tag===5||e.tag===3||e.tag===4}function X9(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Y9(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function l7(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?l.nodeType===8?l.parentNode.insertBefore(e,t):l.insertBefore(e,t):(l.nodeType===8?(t=l.parentNode,t.insertBefore(e,l)):(t=l,t.appendChild(e)),l=l._reactRootContainer,l!=null||t.onclick!==null||(t.onclick=B3));else if(n!==4&&(e=e.child,e!==null))for(l7(e,t,l),e=e.sibling;e!==null;)l7(e,t,l),e=e.sibling}function n7(e,t,l){var n=e.tag;if(n===5||n===6)e=e.stateNode,t?l.insertBefore(e,t):l.appendChild(e);else if(n!==4&&(e=e.child,e!==null))for(n7(e,t,l),e=e.sibling;e!==null;)n7(e,t,l),e=e.sibling}var w0=null,u1=!1;function H1(e,t,l){for(l=l.child;l!==null;)J9(e,t,l),l=l.sibling}function J9(e,t,l){if(M1&&typeof M1.onCommitFiberUnmount=="function")try{M1.onCommitFiberUnmount(w3,l)}catch{}switch(l.tag){case 5:_0||E2(l,t);case 6:var n=w0,r=u1;w0=null,H1(e,t,l),w0=n,u1=r,w0!==null&&(u1?(e=w0,l=l.stateNode,e.nodeType===8?e.parentNode.removeChild(l):e.removeChild(l)):w0.removeChild(l.stateNode));break;case 18:w0!==null&&(u1?(e=w0,l=l.stateNode,e.nodeType===8?Z6(e.parentNode,l):e.nodeType===1&&Z6(e,l),$2(e)):Z6(w0,l.stateNode));break;case 4:n=w0,r=u1,w0=l.stateNode.containerInfo,u1=!0,H1(e,t,l),w0=n,u1=r;break;case 0:case 11:case 14:case 15:if(!_0&&(n=l.updateQueue,n!==null&&(n=n.lastEffect,n!==null))){r=n=n.next;do{var a=r,c=a.destroy;a=a.tag,c!==void 0&&((a&2)!==0||(a&4)!==0)&&e7(l,t,c),r=r.next}while(r!==n)}H1(e,t,l);break;case 1:if(!_0&&(E2(l,t),n=l.stateNode,typeof n.componentWillUnmount=="function"))try{n.props=l.memoizedProps,n.state=l.memoizedState,n.componentWillUnmount()}catch(o){o0(l,t,o)}H1(e,t,l);break;case 21:H1(e,t,l);break;case 22:l.mode&1?(_0=(n=_0)||l.memoizedState!==null,H1(e,t,l),_0=n):H1(e,t,l);break;default:H1(e,t,l)}}function q9(e){var t=e.updateQueue;if(t!==null){e.updateQueue=null;var l=e.stateNode;l===null&&(l=e.stateNode=new nt),t.forEach(function(n){var r=ht.bind(null,e,n);l.has(n)||(l.add(n),n.then(r,r))})}}function s1(e,t){var l=t.deletions;if(l!==null)for(var n=0;n<l.length;n++){var r=l[n];try{var a=e,c=t,o=c;e:for(;o!==null;){switch(o.tag){case 5:w0=o.stateNode,u1=!1;break e;case 3:w0=o.stateNode.containerInfo,u1=!0;break e;case 4:w0=o.stateNode.containerInfo,u1=!0;break e}o=o.return}if(w0===null)throw Error(f(160));J9(a,c,r),w0=null,u1=!1;var i=r.alternate;i!==null&&(i.return=null),r.return=null}catch(h){o0(r,t,h)}}if(t.subtreeFlags&12854)for(t=t.child;t!==null;)b9(t,e),t=t.sibling}function b9(e,t){var l=e.alternate,n=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(s1(t,e),y1(e),n&4){try{p3(3,e,e.return),s4(3,e)}catch(S){o0(e,e.return,S)}try{p3(5,e,e.return)}catch(S){o0(e,e.return,S)}}break;case 1:s1(t,e),y1(e),n&512&&l!==null&&E2(l,l.return);break;case 5:if(s1(t,e),y1(e),n&512&&l!==null&&E2(l,l.return),e.flags&32){var r=e.stateNode;try{T2(r,"")}catch(S){o0(e,e.return,S)}}if(n&4&&(r=e.stateNode,r!=null)){var a=e.memoizedProps,c=l!==null?l.memoizedProps:a,o=e.type,i=e.updateQueue;if(e.updateQueue=null,i!==null)try{o==="input"&&a.type==="radio"&&a.name!=null&&x7(r,a),R4(o,c);var h=R4(o,a);for(c=0;c<i.length;c+=2){var C=i[c],m=i[c+1];C==="style"?O7(r,m):C==="dangerouslySetInnerHTML"?T7(r,m):C==="children"?T2(r,m):U(r,C,m,h)}switch(o){case"input":_4(r,a);break;case"textarea":z7(r,a);break;case"select":var M=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!a.multiple;var v=a.value;v!=null?o2(r,!!a.multiple,v,!1):M!==!!a.multiple&&(a.defaultValue!=null?o2(r,!!a.multiple,a.defaultValue,!0):o2(r,!!a.multiple,a.multiple?[]:"",!1))}r[t3]=a}catch(S){o0(e,e.return,S)}}break;case 6:if(s1(t,e),y1(e),n&4){if(e.stateNode===null)throw Error(f(162));r=e.stateNode,a=e.memoizedProps;try{r.nodeValue=a}catch(S){o0(e,e.return,S)}}break;case 3:if(s1(t,e),y1(e),n&4&&l!==null&&l.memoizedState.isDehydrated)try{$2(t.containerInfo)}catch(S){o0(e,e.return,S)}break;case 4:s1(t,e),y1(e);break;case 13:s1(t,e),y1(e),r=e.child,r.flags&8192&&(a=r.memoizedState!==null,r.stateNode.isHidden=a,!a||r.alternate!==null&&r.alternate.memoizedState!==null||(c7=s0())),n&4&&q9(e);break;case 22:if(C=l!==null&&l.memoizedState!==null,e.mode&1?(_0=(h=_0)||C,s1(t,e),_0=h):s1(t,e),y1(e),n&8192){if(h=e.memoizedState!==null,(e.stateNode.isHidden=h)&&!C&&(e.mode&1)!==0)for(F=e,C=e.child;C!==null;){for(m=F=C;F!==null;){switch(M=F,v=M.child,M.tag){case 0:case 11:case 14:case 15:p3(4,M,M.return);break;case 1:E2(M,M.return);var L=M.stateNode;if(typeof L.componentWillUnmount=="function"){n=M,l=M.return;try{t=n,L.props=t.memoizedProps,L.state=t.memoizedState,L.componentWillUnmount()}catch(S){o0(n,l,S)}}break;case 5:E2(M,M.return);break;case 22:if(M.memoizedState!==null){l8(m);continue}}v!==null?(v.return=M,F=v):l8(m)}C=C.sibling}e:for(C=null,m=e;;){if(m.tag===5){if(C===null){C=m;try{r=m.stateNode,h?(a=r.style,typeof a.setProperty=="function"?a.setProperty("display","none","important"):a.display="none"):(o=m.stateNode,i=m.memoizedProps.style,c=i!=null&&i.hasOwnProperty("display")?i.display:null,o.style.display=R7("display",c))}catch(S){o0(e,e.return,S)}}}else if(m.tag===6){if(C===null)try{m.stateNode.nodeValue=h?"":m.memoizedProps}catch(S){o0(e,e.return,S)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===e)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break e;for(;m.sibling===null;){if(m.return===null||m.return===e)break e;C===m&&(C=null),m=m.return}C===m&&(C=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:s1(t,e),y1(e),n&4&&q9(e);break;case 21:break;default:s1(t,e),y1(e)}}function y1(e){var t=e.flags;if(t&2){try{e:{for(var l=e.return;l!==null;){if(Y9(l)){var n=l;break e}l=l.return}throw Error(f(160))}switch(n.tag){case 5:var r=n.stateNode;n.flags&32&&(T2(r,""),n.flags&=-33);var a=X9(e);n7(e,a,r);break;case 3:case 4:var c=n.stateNode.containerInfo,o=X9(e);l7(e,o,c);break;default:throw Error(f(161))}}catch(i){o0(e,e.return,i)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function at(e,t,l){F=e,e8(e)}function e8(e,t,l){for(var n=(e.mode&1)!==0;F!==null;){var r=F,a=r.child;if(r.tag===22&&n){var c=r.memoizedState!==null||u4;if(!c){var o=r.alternate,i=o!==null&&o.memoizedState!==null||_0;o=u4;var h=_0;if(u4=c,(_0=i)&&!h)for(F=r;F!==null;)c=F,i=c.child,c.tag===22&&c.memoizedState!==null?n8(r):i!==null?(i.return=c,F=i):n8(r);for(;a!==null;)F=a,e8(a),a=a.sibling;F=r,u4=o,_0=h}t8(e)}else(r.subtreeFlags&8772)!==0&&a!==null?(a.return=r,F=a):t8(e)}}function t8(e){for(;F!==null;){var t=F;if((t.flags&8772)!==0){var l=t.alternate;try{if((t.flags&8772)!==0)switch(t.tag){case 0:case 11:case 15:_0||s4(5,t);break;case 1:var n=t.stateNode;if(t.flags&4&&!_0)if(l===null)n.componentDidMount();else{var r=t.elementType===t.type?l.memoizedProps:i1(t.type,l.memoizedProps);n.componentDidUpdate(r,l.memoizedState,n.__reactInternalSnapshotBeforeUpdate)}var a=t.updateQueue;a!==null&&l9(t,a,n);break;case 3:var c=t.updateQueue;if(c!==null){if(l=null,t.child!==null)switch(t.child.tag){case 5:l=t.child.stateNode;break;case 1:l=t.child.stateNode}l9(t,c,l)}break;case 5:var o=t.stateNode;if(l===null&&t.flags&4){l=o;var i=t.memoizedProps;switch(t.type){case"button":case"input":case"select":case"textarea":i.autoFocus&&l.focus();break;case"img":i.src&&(l.src=i.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(t.memoizedState===null){var h=t.alternate;if(h!==null){var C=h.memoizedState;if(C!==null){var m=C.dehydrated;m!==null&&$2(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(f(163))}_0||t.flags&512&&t7(t)}catch(M){o0(t,t.return,M)}}if(t===e){F=null;break}if(l=t.sibling,l!==null){l.return=t.return,F=l;break}F=t.return}}function l8(e){for(;F!==null;){var t=F;if(t===e){F=null;break}var l=t.sibling;if(l!==null){l.return=t.return,F=l;break}F=t.return}}function n8(e){for(;F!==null;){var t=F;try{switch(t.tag){case 0:case 11:case 15:var l=t.return;try{s4(4,t)}catch(i){o0(t,l,i)}break;case 1:var n=t.stateNode;if(typeof n.componentDidMount=="function"){var r=t.return;try{n.componentDidMount()}catch(i){o0(t,r,i)}}var a=t.return;try{t7(t)}catch(i){o0(t,a,i)}break;case 5:var c=t.return;try{t7(t)}catch(i){o0(t,c,i)}}}catch(i){o0(t,t.return,i)}if(t===e){F=null;break}var o=t.sibling;if(o!==null){o.return=t.return,F=o;break}F=t.return}}var ct=Math.ceil,d4=$.ReactCurrentDispatcher,r7=$.ReactCurrentOwner,t1=$.ReactCurrentBatchConfig,H=0,v0=null,h0=null,L0=0,K0=0,_2=O1(0),m0=0,h3=null,l2=0,p4=0,a7=0,f3=null,j0=null,c7=0,z2=1/0,x1=null,h4=!1,o7=null,B1=null,f4=!1,A1=null,M4=0,M3=0,i7=null,Z4=-1,C4=0;function P0(){return(H&6)!==0?s0():Z4!==-1?Z4:Z4=s0()}function V1(e){return(e.mode&1)===0?1:(H&2)!==0&&L0!==0?L0&-L0:Ve.transition!==null?(C4===0&&(C4=X7()),C4):(e=Q,e!==0||(e=window.event,e=e===void 0?16:a5(e.type)),e)}function d1(e,t,l,n){if(50<M3)throw M3=0,i7=null,Error(f(185));j2(e,l,n),((H&2)===0||e!==v0)&&(e===v0&&((H&2)===0&&(p4|=l),m0===4&&$1(e,L0)),H0(e,n),l===1&&H===0&&(t.mode&1)===0&&(z2=s0()+500,W3&&D1()))}function H0(e,t){var l=e.callbackNode;V8(e,t);var n=k3(e,e===v0?L0:0);if(n===0)l!==null&&G7(l),e.callbackNode=null,e.callbackPriority=0;else if(t=n&-n,e.callbackPriority!==t){if(l!=null&&G7(l),t===1)e.tag===0?Ae(a8.bind(null,e)):$5(a8.bind(null,e)),Ie(function(){(H&6)===0&&D1()}),l=null;else{switch(J7(n)){case 1:l=B4;break;case 4:l=K7;break;case 16:l=F3;break;case 536870912:l=Y7;break;default:l=F3}l=h8(l,r8.bind(null,e))}e.callbackPriority=t,e.callbackNode=l}}function r8(e,t){if(Z4=-1,C4=0,(H&6)!==0)throw Error(f(327));var l=e.callbackNode;if(N2()&&e.callbackNode!==l)return null;var n=k3(e,e===v0?L0:0);if(n===0)return null;if((n&30)!==0||(n&e.expiredLanes)!==0||t)t=m4(e,n);else{t=n;var r=H;H|=2;var a=o8();(v0!==e||L0!==t)&&(x1=null,z2=s0()+500,r2(e,t));do try{ut();break}catch(o){c8(e,o)}while(!0);k6(),d4.current=a,H=r,h0!==null?t=0:(v0=null,L0=0,t=m0)}if(t!==0){if(t===2&&(r=A4(e),r!==0&&(n=r,t=u7(e,r))),t===1)throw l=h3,r2(e,0),$1(e,n),H0(e,s0()),l;if(t===6)$1(e,n);else{if(r=e.current.alternate,(n&30)===0&&!ot(r)&&(t=m4(e,n),t===2&&(a=A4(e),a!==0&&(n=a,t=u7(e,a))),t===1))throw l=h3,r2(e,0),$1(e,n),H0(e,s0()),l;switch(e.finishedWork=r,e.finishedLanes=n,t){case 0:case 1:throw Error(f(345));case 2:a2(e,j0,x1);break;case 3:if($1(e,n),(n&130023424)===n&&(t=c7+500-s0(),10<t)){if(k3(e,0)!==0)break;if(r=e.suspendedLanes,(r&n)!==n){P0(),e.pingedLanes|=e.suspendedLanes&r;break}e.timeoutHandle=M6(a2.bind(null,e,j0,x1),t);break}a2(e,j0,x1);break;case 4:if($1(e,n),(n&4194240)===n)break;for(t=e.eventTimes,r=-1;0<n;){var c=31-a1(n);a=1<<c,c=t[c],c>r&&(r=c),n&=~a}if(n=r,n=s0()-n,n=(120>n?120:480>n?480:1080>n?1080:1920>n?1920:3e3>n?3e3:4320>n?4320:1960*ct(n/1960))-n,10<n){e.timeoutHandle=M6(a2.bind(null,e,j0,x1),n);break}a2(e,j0,x1);break;case 5:a2(e,j0,x1);break;default:throw Error(f(329))}}}return H0(e,s0()),e.callbackNode===l?r8.bind(null,e):null}function u7(e,t){var l=f3;return e.current.memoizedState.isDehydrated&&(r2(e,t).flags|=256),e=m4(e,t),e!==2&&(t=j0,j0=l,t!==null&&s7(t)),e}function s7(e){j0===null?j0=e:j0.push.apply(j0,e)}function ot(e){for(var t=e;;){if(t.flags&16384){var l=t.updateQueue;if(l!==null&&(l=l.stores,l!==null))for(var n=0;n<l.length;n++){var r=l[n],a=r.getSnapshot;r=r.value;try{if(!c1(a(),r))return!1}catch{return!1}}}if(l=t.child,t.subtreeFlags&16384&&l!==null)l.return=t,t=l;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function $1(e,t){for(t&=~a7,t&=~p4,e.suspendedLanes|=t,e.pingedLanes&=~t,e=e.expirationTimes;0<t;){var l=31-a1(t),n=1<<l;e[l]=-1,t&=~n}}function a8(e){if((H&6)!==0)throw Error(f(327));N2();var t=k3(e,0);if((t&1)===0)return H0(e,s0()),null;var l=m4(e,t);if(e.tag!==0&&l===2){var n=A4(e);n!==0&&(t=n,l=u7(e,n))}if(l===1)throw l=h3,r2(e,0),$1(e,t),H0(e,s0()),l;if(l===6)throw Error(f(345));return e.finishedWork=e.current.alternate,e.finishedLanes=t,a2(e,j0,x1),H0(e,s0()),null}function d7(e,t){var l=H;H|=1;try{return e(t)}finally{H=l,H===0&&(z2=s0()+500,W3&&D1())}}function n2(e){A1!==null&&A1.tag===0&&(H&6)===0&&N2();var t=H;H|=1;var l=t1.transition,n=Q;try{if(t1.transition=null,Q=1,e)return e()}finally{Q=n,t1.transition=l,H=t,(H&6)===0&&D1()}}function p7(){K0=_2.current,J(_2)}function r2(e,t){e.finishedWork=null,e.finishedLanes=0;var l=e.timeoutHandle;if(l!==-1&&(e.timeoutHandle=-1,De(l)),h0!==null)for(l=h0.return;l!==null;){var n=l;switch(v6(n),n.tag){case 1:n=n.type.childContextTypes,n!=null&&V3();break;case 3:k2(),J(U0),J(k0),R6();break;case 5:P6(n);break;case 4:k2();break;case 13:J(t0);break;case 19:J(t0);break;case 10:x6(n.type._context);break;case 22:case 23:p7()}l=l.return}if(v0=e,h0=e=W1(e.current,null),L0=K0=t,m0=0,h3=null,a7=p4=l2=0,j0=f3=null,b1!==null){for(t=0;t<b1.length;t++)if(l=b1[t],n=l.interleaved,n!==null){l.interleaved=null;var r=n.next,a=l.pending;if(a!==null){var c=a.next;a.next=r,n.next=c}l.pending=n}b1=null}return e}function c8(e,t){do{var l=h0;try{if(k6(),t4.current=a4,l4){for(var n=l0.memoizedState;n!==null;){var r=n.queue;r!==null&&(r.pending=null),n=n.next}l4=!1}if(t2=0,g0=C0=l0=null,o3=!1,i3=0,r7.current=null,l===null||l.return===null){m0=1,h3=t,h0=null;break}e:{var a=e,c=l.return,o=l,i=t;if(t=L0,o.flags|=32768,i!==null&&typeof i=="object"&&typeof i.then=="function"){var h=i,C=o,m=C.tag;if((C.mode&1)===0&&(m===0||m===11||m===15)){var M=C.alternate;M?(C.updateQueue=M.updateQueue,C.memoizedState=M.memoizedState,C.lanes=M.lanes):(C.updateQueue=null,C.memoizedState=null)}var v=N9(c);if(v!==null){v.flags&=-257,P9(v,c,o,a,t),v.mode&1&&z9(a,h,t),t=v,i=h;var L=t.updateQueue;if(L===null){var S=new Set;S.add(i),t.updateQueue=S}else L.add(i);break e}else{if((t&1)===0){z9(a,h,t),h7();break e}i=Error(f(426))}}else if(e0&&o.mode&1){var d0=N9(c);if(d0!==null){(d0.flags&65536)===0&&(d0.flags|=256),P9(d0,c,o,a,t),L6(x2(i,o));break e}}a=i=x2(i,o),m0!==4&&(m0=2),f3===null?f3=[a]:f3.push(a),a=c;do{switch(a.tag){case 3:a.flags|=65536,t&=-t,a.lanes|=t;var d=E9(a,i,t);t9(a,d);break e;case 1:o=i;var u=a.type,p=a.stateNode;if((a.flags&128)===0&&(typeof u.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(B1===null||!B1.has(p)))){a.flags|=65536,t&=-t,a.lanes|=t;var y=_9(a,o,t);t9(a,y);break e}}a=a.return}while(a!==null)}u8(l)}catch(k){t=k,h0===l&&l!==null&&(h0=l=l.return);continue}break}while(!0)}function o8(){var e=d4.current;return d4.current=a4,e===null?a4:e}function h7(){(m0===0||m0===3||m0===2)&&(m0=4),v0===null||(l2&268435455)===0&&(p4&268435455)===0||$1(v0,L0)}function m4(e,t){var l=H;H|=2;var n=o8();(v0!==e||L0!==t)&&(x1=null,r2(e,t));do try{it();break}catch(r){c8(e,r)}while(!0);if(k6(),H=l,d4.current=n,h0!==null)throw Error(f(261));return v0=null,L0=0,m0}function it(){for(;h0!==null;)i8(h0)}function ut(){for(;h0!==null&&!R8();)i8(h0)}function i8(e){var t=p8(e.alternate,e,K0);e.memoizedProps=e.pendingProps,t===null?u8(e):h0=t,r7.current=null}function u8(e){var t=e;do{var l=t.alternate;if(e=t.return,(t.flags&32768)===0){if(l=tt(l,t,K0),l!==null){h0=l;return}}else{if(l=lt(l,t),l!==null){l.flags&=32767,h0=l;return}if(e!==null)e.flags|=32768,e.subtreeFlags=0,e.deletions=null;else{m0=6,h0=null;return}}if(t=t.sibling,t!==null){h0=t;return}h0=t=e}while(t!==null);m0===0&&(m0=5)}function a2(e,t,l){var n=Q,r=t1.transition;try{t1.transition=null,Q=1,st(e,t,l,n)}finally{t1.transition=r,Q=n}return null}function st(e,t,l,n){do N2();while(A1!==null);if((H&6)!==0)throw Error(f(327));l=e.finishedWork;var r=e.finishedLanes;if(l===null)return null;if(e.finishedWork=null,e.finishedLanes=0,l===e.current)throw Error(f(177));e.callbackNode=null,e.callbackPriority=0;var a=l.lanes|l.childLanes;if($8(e,a),e===v0&&(h0=v0=null,L0=0),(l.subtreeFlags&2064)===0&&(l.flags&2064)===0||f4||(f4=!0,h8(F3,function(){return N2(),null})),a=(l.flags&15990)!==0,(l.subtreeFlags&15990)!==0||a){a=t1.transition,t1.transition=null;var c=Q;Q=1;var o=H;H|=4,r7.current=null,rt(e,l),b9(l,e),ze(h6),_3=!!p6,h6=p6=null,e.current=l,at(l),O8(),H=o,Q=c,t1.transition=a}else e.current=l;if(f4&&(f4=!1,A1=e,M4=r),a=e.pendingLanes,a===0&&(B1=null),I8(l.stateNode),H0(e,s0()),t!==null)for(n=e.onRecoverableError,l=0;l<t.length;l++)r=t[l],n(r.value,{componentStack:r.stack,digest:r.digest});if(h4)throw h4=!1,e=o7,o7=null,e;return(M4&1)!==0&&e.tag!==0&&N2(),a=e.pendingLanes,(a&1)!==0?e===i7?M3++:(M3=0,i7=e):M3=0,D1(),null}function N2(){if(A1!==null){var e=J7(M4),t=t1.transition,l=Q;try{if(t1.transition=null,Q=16>e?16:e,A1===null)var n=!1;else{if(e=A1,A1=null,M4=0,(H&6)!==0)throw Error(f(331));var r=H;for(H|=4,F=e.current;F!==null;){var a=F,c=a.child;if((F.flags&16)!==0){var o=a.deletions;if(o!==null){for(var i=0;i<o.length;i++){var h=o[i];for(F=h;F!==null;){var C=F;switch(C.tag){case 0:case 11:case 15:p3(8,C,a)}var m=C.child;if(m!==null)m.return=C,F=m;else for(;F!==null;){C=F;var M=C.sibling,v=C.return;if(K9(C),C===h){F=null;break}if(M!==null){M.return=v,F=M;break}F=v}}}var L=a.alternate;if(L!==null){var S=L.child;if(S!==null){L.child=null;do{var d0=S.sibling;S.sibling=null,S=d0}while(S!==null)}}F=a}}if((a.subtreeFlags&2064)!==0&&c!==null)c.return=a,F=c;else e:for(;F!==null;){if(a=F,(a.flags&2048)!==0)switch(a.tag){case 0:case 11:case 15:p3(9,a,a.return)}var d=a.sibling;if(d!==null){d.return=a.return,F=d;break e}F=a.return}}var u=e.current;for(F=u;F!==null;){c=F;var p=c.child;if((c.subtreeFlags&2064)!==0&&p!==null)p.return=c,F=p;else e:for(c=u;F!==null;){if(o=F,(o.flags&2048)!==0)try{switch(o.tag){case 0:case 11:case 15:s4(9,o)}}catch(k){o0(o,o.return,k)}if(o===c){F=null;break e}var y=o.sibling;if(y!==null){y.return=o.return,F=y;break e}F=o.return}}if(H=r,D1(),M1&&typeof M1.onPostCommitFiberRoot=="function")try{M1.onPostCommitFiberRoot(w3,e)}catch{}n=!0}return n}finally{Q=l,t1.transition=t}}return!1}function s8(e,t,l){t=x2(l,t),t=E9(e,t,1),e=j1(e,t,1),t=P0(),e!==null&&(j2(e,1,t),H0(e,t))}function o0(e,t,l){if(e.tag===3)s8(e,e,l);else for(;t!==null;){if(t.tag===3){s8(t,e,l);break}else if(t.tag===1){var n=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof n.componentDidCatch=="function"&&(B1===null||!B1.has(n))){e=x2(l,e),e=_9(t,e,1),t=j1(t,e,1),e=P0(),t!==null&&(j2(t,1,e),H0(t,e));break}}t=t.return}}function dt(e,t,l){var n=e.pingCache;n!==null&&n.delete(t),t=P0(),e.pingedLanes|=e.suspendedLanes&l,v0===e&&(L0&l)===l&&(m0===4||m0===3&&(L0&130023424)===L0&&500>s0()-c7?r2(e,0):a7|=l),H0(e,t)}function d8(e,t){t===0&&((e.mode&1)===0?t=1:(t=S3,S3<<=1,(S3&130023424)===0&&(S3=4194304)));var l=P0();e=L1(e,t),e!==null&&(j2(e,t,l),H0(e,l))}function pt(e){var t=e.memoizedState,l=0;t!==null&&(l=t.retryLane),d8(e,l)}function ht(e,t){var l=0;switch(e.tag){case 13:var n=e.stateNode,r=e.memoizedState;r!==null&&(l=r.retryLane);break;case 19:n=e.stateNode;break;default:throw Error(f(314))}n!==null&&n.delete(t),d8(e,l)}var p8;p8=function(e,t,l){if(e!==null)if(e.memoizedProps!==t.pendingProps||U0.current)I0=!0;else{if((e.lanes&l)===0&&(t.flags&128)===0)return I0=!1,et(e,t,l);I0=(e.flags&131072)!==0}else I0=!1,e0&&(t.flags&1048576)!==0&&W5(t,G3,t.index);switch(t.lanes=0,t.tag){case 2:var n=t.type;i4(e,t),e=t.pendingProps;var r=y2(t,k0.current);S2(t,l),r=D6(null,t,n,e,r,l);var a=I6();return t.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(t.tag=1,t.memoizedState=null,t.updateQueue=null,D0(n)?(a=!0,$3(t)):a=!1,t.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,z6(t),r.updater=c4,t.stateNode=r,r._reactInternals=t,$6(t,n,e,l),t=K6(null,t,n,!0,a,l)):(t.tag=0,e0&&a&&g6(t),N0(null,t,r,l),t=t.child),t;case 16:n=t.elementType;e:{switch(i4(e,t),e=t.pendingProps,r=n._init,n=r(n._payload),t.type=n,r=t.tag=Mt(n),e=i1(n,e),r){case 0:t=G6(null,t,n,e,l);break e;case 1:t=I9(null,t,n,e,l);break e;case 11:t=T9(null,t,n,e,l);break e;case 14:t=R9(null,t,n,i1(n.type,e),l);break e}throw Error(f(306,n,""))}return t;case 0:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:i1(n,r),G6(e,t,n,r,l);case 1:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:i1(n,r),I9(e,t,n,r,l);case 3:e:{if(j9(t),e===null)throw Error(f(387));n=t.pendingProps,a=t.memoizedState,r=a.element,e9(e,t),b3(t,n,null,l);var c=t.memoizedState;if(n=c.element,a.isDehydrated)if(a={element:n,isDehydrated:!1,cache:c.cache,pendingSuspenseBoundaries:c.pendingSuspenseBoundaries,transitions:c.transitions},t.updateQueue.baseState=a,t.memoizedState=a,t.flags&256){r=x2(Error(f(423)),t),t=H9(e,t,n,l,r);break e}else if(n!==r){r=x2(Error(f(424)),t),t=H9(e,t,n,l,r);break e}else for(G0=R1(t.stateNode.containerInfo.firstChild),Q0=t,e0=!0,o1=null,l=q5(t,null,n,l),t.child=l;l;)l.flags=l.flags&-3|4096,l=l.sibling;else{if(F2(),n===r){t=k1(e,t,l);break e}N0(e,t,n,l)}t=t.child}return t;case 5:return n9(t),e===null&&w6(t),n=t.type,r=t.pendingProps,a=e!==null?e.memoizedProps:null,c=r.children,f6(n,r)?c=null:a!==null&&f6(n,a)&&(t.flags|=32),D9(e,t),N0(e,t,c,l),t.child;case 6:return e===null&&w6(t),null;case 13:return B9(e,t,l);case 4:return N6(t,t.stateNode.containerInfo),n=t.pendingProps,e===null?t.child=w2(t,null,n,l):N0(e,t,n,l),t.child;case 11:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:i1(n,r),T9(e,t,n,r,l);case 7:return N0(e,t,t.pendingProps,l),t.child;case 8:return N0(e,t,t.pendingProps.children,l),t.child;case 12:return N0(e,t,t.pendingProps.children,l),t.child;case 10:e:{if(n=t.type._context,r=t.pendingProps,a=t.memoizedProps,c=r.value,Y(X3,n._currentValue),n._currentValue=c,a!==null)if(c1(a.value,c)){if(a.children===r.children&&!U0.current){t=k1(e,t,l);break e}}else for(a=t.child,a!==null&&(a.return=t);a!==null;){var o=a.dependencies;if(o!==null){c=a.child;for(var i=o.firstContext;i!==null;){if(i.context===n){if(a.tag===1){i=S1(-1,l&-l),i.tag=2;var h=a.updateQueue;if(h!==null){h=h.shared;var C=h.pending;C===null?i.next=i:(i.next=C.next,C.next=i),h.pending=i}}a.lanes|=l,i=a.alternate,i!==null&&(i.lanes|=l),E6(a.return,l,t),o.lanes|=l;break}i=i.next}}else if(a.tag===10)c=a.type===t.type?null:a.child;else if(a.tag===18){if(c=a.return,c===null)throw Error(f(341));c.lanes|=l,o=c.alternate,o!==null&&(o.lanes|=l),E6(c,l,t),c=a.sibling}else c=a.child;if(c!==null)c.return=a;else for(c=a;c!==null;){if(c===t){c=null;break}if(a=c.sibling,a!==null){a.return=c.return,c=a;break}c=c.return}a=c}N0(e,t,r.children,l),t=t.child}return t;case 9:return r=t.type,n=t.pendingProps.children,S2(t,l),r=b0(r),n=n(r),t.flags|=1,N0(e,t,n,l),t.child;case 14:return n=t.type,r=i1(n,t.pendingProps),r=i1(n.type,r),R9(e,t,n,r,l);case 15:return O9(e,t,t.type,t.pendingProps,l);case 17:return n=t.type,r=t.pendingProps,r=t.elementType===n?r:i1(n,r),i4(e,t),t.tag=1,D0(n)?(e=!0,$3(t)):e=!1,S2(t,l),k9(t,n,r),$6(t,n,r,l),K6(null,t,n,!0,e,l);case 19:return V9(e,t,l);case 22:return U9(e,t,l)}throw Error(f(156,t.tag))};function h8(e,t){return Q7(e,t)}function ft(e,t,l,n){this.tag=e,this.key=l,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=n,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function l1(e,t,l,n){return new ft(e,t,l,n)}function f7(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Mt(e){if(typeof e=="function")return f7(e)?1:0;if(e!=null){if(e=e.$$typeof,e===h1)return 11;if(e===f1)return 14}return 2}function W1(e,t){var l=e.alternate;return l===null?(l=l1(e.tag,t,e.key,e.mode),l.elementType=e.elementType,l.type=e.type,l.stateNode=e.stateNode,l.alternate=e,e.alternate=l):(l.pendingProps=t,l.type=e.type,l.flags=0,l.subtreeFlags=0,l.deletions=null),l.flags=e.flags&14680064,l.childLanes=e.childLanes,l.lanes=e.lanes,l.child=e.child,l.memoizedProps=e.memoizedProps,l.memoizedState=e.memoizedState,l.updateQueue=e.updateQueue,t=e.dependencies,l.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},l.sibling=e.sibling,l.index=e.index,l.ref=e.ref,l}function y4(e,t,l,n,r,a){var c=2;if(n=e,typeof e=="function")f7(e)&&(c=1);else if(typeof e=="string")c=5;else e:switch(e){case Z0:return c2(l.children,r,a,t);case R0:c=8,r|=8;break;case p1:return e=l1(12,l,t,r|2),e.elementType=p1,e.lanes=a,e;case V0:return e=l1(13,l,t,r),e.elementType=V0,e.lanes=a,e;case r1:return e=l1(19,l,t,r),e.elementType=r1,e.lanes=a,e;case c0:return g4(l,r,a,t);default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case X0:c=10;break e;case G1:c=9;break e;case h1:c=11;break e;case f1:c=14;break e;case O0:c=16,n=null;break e}throw Error(f(130,e==null?e:typeof e,""))}return t=l1(c,l,t,r),t.elementType=e,t.type=n,t.lanes=a,t}function c2(e,t,l,n){return e=l1(7,e,n,t),e.lanes=l,e}function g4(e,t,l,n){return e=l1(22,e,n,t),e.elementType=c0,e.lanes=l,e.stateNode={isHidden:!1},e}function M7(e,t,l){return e=l1(6,e,null,t),e.lanes=l,e}function Z7(e,t,l){return t=l1(4,e.children!==null?e.children:[],e.key,t),t.lanes=l,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}function Zt(e,t,l,n,r){this.tag=t,this.containerInfo=e,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=V4(0),this.expirationTimes=V4(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=V4(0),this.identifierPrefix=n,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function C7(e,t,l,n,r,a,c,o,i){return e=new Zt(e,t,l,o,i),t===1?(t=1,a===!0&&(t|=8)):t=0,a=l1(3,null,null,t),e.current=a,a.stateNode=e,a.memoizedState={element:n,isDehydrated:l,cache:null,transitions:null,pendingSuspenseBoundaries:null},z6(a),e}function Ct(e,t,l){var n=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u0,key:n==null?null:""+n,children:e,containerInfo:t,implementation:l}}function f8(e){if(!e)return U1;e=e._reactInternals;e:{if(K1(e)!==e||e.tag!==1)throw Error(f(170));var t=e;do{switch(t.tag){case 3:t=t.stateNode.context;break e;case 1:if(D0(t.type)){t=t.stateNode.__reactInternalMemoizedMergedChildContext;break e}}t=t.return}while(t!==null);throw Error(f(171))}if(e.tag===1){var l=e.type;if(D0(l))return A5(e,l,t)}return t}function M8(e,t,l,n,r,a,c,o,i){return e=C7(l,n,!0,e,r,a,c,o,i),e.context=f8(null),l=e.current,n=P0(),r=V1(l),a=S1(n,r),a.callback=t??null,j1(l,a,r),e.current.lanes=r,j2(e,r,n),H0(e,n),e}function v4(e,t,l,n){var r=t.current,a=P0(),c=V1(r);return l=f8(l),t.context===null?t.context=l:t.pendingContext=l,t=S1(a,c),t.payload={element:e},n=n===void 0?null:n,n!==null&&(t.callback=n),e=j1(r,t,c),e!==null&&(d1(e,r,c,a),q3(e,r,c)),c}function F4(e){if(e=e.current,!e.child)return null;switch(e.child.tag){case 5:return e.child.stateNode;default:return e.child.stateNode}}function Z8(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var l=e.retryLane;e.retryLane=l!==0&&l<t?l:t}}function m7(e,t){Z8(e,t),(e=e.alternate)&&Z8(e,t)}function mt(){return null}var C8=typeof reportError=="function"?reportError:function(e){console.error(e)};function y7(e){this._internalRoot=e}w4.prototype.render=y7.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(f(409));v4(e,t,null,null)},w4.prototype.unmount=y7.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;n2(function(){v4(null,e,null,null)}),t[g1]=null}};function w4(e){this._internalRoot=e}w4.prototype.unstable_scheduleHydration=function(e){if(e){var t=e5();e={blockedOn:null,target:e,priority:t};for(var l=0;l<N1.length&&t!==0&&t<N1[l].priority;l++);N1.splice(l,0,e),l===0&&n5(e)}};function g7(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function L4(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11&&(e.nodeType!==8||e.nodeValue!==" react-mount-point-unstable "))}function m8(){}function yt(e,t,l,n,r){if(r){if(typeof n=="function"){var a=n;n=function(){var h=F4(c);a.call(h)}}var c=M8(t,n,e,0,null,!1,!1,"",m8);return e._reactRootContainer=c,e[g1]=c.current,b2(e.nodeType===8?e.parentNode:e),n2(),c}for(;r=e.lastChild;)e.removeChild(r);if(typeof n=="function"){var o=n;n=function(){var h=F4(i);o.call(h)}}var i=C7(e,0,!1,null,null,!1,!1,"",m8);return e._reactRootContainer=i,e[g1]=i.current,b2(e.nodeType===8?e.parentNode:e),n2(function(){v4(t,i,l,n)}),i}function S4(e,t,l,n,r){var a=l._reactRootContainer;if(a){var c=a;if(typeof r=="function"){var o=r;r=function(){var i=F4(c);o.call(i)}}v4(t,c,e,r)}else c=yt(l,t,e,r,n);return F4(c)}q7=function(e){switch(e.tag){case 3:var t=e.stateNode;if(t.current.memoizedState.isDehydrated){var l=I2(t.pendingLanes);l!==0&&($4(t,l|1),H0(t,s0()),(H&6)===0&&(z2=s0()+500,D1()))}break;case 13:n2(function(){var n=L1(e,1);if(n!==null){var r=P0();d1(n,e,1,r)}}),m7(e,1)}},W4=function(e){if(e.tag===13){var t=L1(e,134217728);if(t!==null){var l=P0();d1(t,e,134217728,l)}m7(e,134217728)}},b7=function(e){if(e.tag===13){var t=V1(e),l=L1(e,t);if(l!==null){var n=P0();d1(l,e,t,n)}m7(e,t)}},e5=function(){return Q},t5=function(e,t){var l=Q;try{return Q=e,t()}finally{Q=l}},D4=function(e,t,l){switch(t){case"input":if(_4(e,l),t=l.name,l.type==="radio"&&t!=null){for(l=e;l.parentNode;)l=l.parentNode;for(l=l.querySelectorAll("input[name="+JSON.stringify(""+t)+'][type="radio"]'),t=0;t<l.length;t++){var n=l[t];if(n!==e&&n.form===e.form){var r=A3(n);if(!r)throw Error(f(90));S7(n),_4(n,r)}}}break;case"textarea":z7(e,l);break;case"select":t=l.value,t!=null&&o2(e,!!l.multiple,t,!1)}},j7=d7,H7=n2;var gt={usingClientEntryPoint:!1,Events:[l3,C2,A3,D7,I7,d7]},Z3={findFiberByHostInstance:Y1,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},vt={bundleType:Z3.bundleType,version:Z3.version,rendererPackageName:Z3.rendererPackageName,rendererConfig:Z3.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:$.ReactCurrentDispatcher,findHostInstanceByFiber:function(e){return e=$7(e),e===null?null:e.stateNode},findFiberByHostInstance:Z3.findFiberByHostInstance||mt,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var k4=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!k4.isDisabled&&k4.supportsFiber)try{w3=k4.inject(vt),M1=k4}catch{}}return B0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=gt,B0.createPortal=function(e,t){var l=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g7(t))throw Error(f(200));return Ct(e,t,null,l)},B0.createRoot=function(e,t){if(!g7(e))throw Error(f(299));var l=!1,n="",r=C8;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(n=t.identifierPrefix),t.onRecoverableError!==void 0&&(r=t.onRecoverableError)),t=C7(e,1,!1,null,null,l,!1,n,r),e[g1]=t.current,b2(e.nodeType===8?e.parentNode:e),new y7(t)},B0.findDOMNode=function(e){if(e==null)return null;if(e.nodeType===1)return e;var t=e._reactInternals;if(t===void 0)throw typeof e.render=="function"?Error(f(188)):(e=Object.keys(e).join(","),Error(f(268,e)));return e=$7(t),e=e===null?null:e.stateNode,e},B0.flushSync=function(e){return n2(e)},B0.hydrate=function(e,t,l){if(!L4(t))throw Error(f(200));return S4(null,e,t,!0,l)},B0.hydrateRoot=function(e,t,l){if(!g7(e))throw Error(f(405));var n=l!=null&&l.hydratedSources||null,r=!1,a="",c=C8;if(l!=null&&(l.unstable_strictMode===!0&&(r=!0),l.identifierPrefix!==void 0&&(a=l.identifierPrefix),l.onRecoverableError!==void 0&&(c=l.onRecoverableError)),t=M8(t,null,e,1,l??null,r,!1,a,c),e[g1]=t.current,b2(e),n)for(e=0;e<n.length;e++)l=n[e],r=l._getVersion,r=r(l._source),t.mutableSourceEagerHydrationData==null?t.mutableSourceEagerHydrationData=[l,r]:t.mutableSourceEagerHydrationData.push(l,r);return new w4(t)},B0.render=function(e,t,l){if(!L4(t))throw Error(f(200));return S4(null,e,t,!1,l)},B0.unmountComponentAtNode=function(e){if(!L4(e))throw Error(f(40));return e._reactRootContainer?(n2(function(){S4(null,null,e,!1,function(){e._reactRootContainer=null,e[g1]=null})}),!0):!1},B0.unstable_batchedUpdates=d7,B0.unstable_renderSubtreeIntoContainer=function(e,t,l,n){if(!L4(l))throw Error(f(200));if(e==null||e._reactInternals===void 0)throw Error(f(38));return S4(e,t,l,!1,n)},B0.version="18.3.1-next-f1338f8080-20240426",B0}var L8;function Et(){if(L8)return F7.exports;L8=1;function x(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x)}catch(I){console.error(I)}}return x(),F7.exports=xt(),F7.exports}var S8;function _t(){if(S8)return x4;S8=1;var x=Et();return x4.createRoot=x.createRoot,x4.hydrateRoot=x.hydrateRoot,x4}var zt=_t();const Nt=`<svg viewBox="0 0 282.94 172.94">
<defs>
</defs>
<g id="Layer_1-2">
<g>
<path style="fill:#ffc632;" d="M196.48,0c-47.68,0-86.47,38.79-86.47,86.47s38.79,86.47,86.47,86.47,86.47-38.79,86.47-86.47S244.15,0,196.48,0"/>
<g>
<path style="fill:#492667;" d="M246.18,122.99h.7c.24,0,.42,.04,.52,.13,.1,.09,.15,.24,.15,.45v.67h.57v-.73c0-.19-.03-.35-.11-.48-.07-.13-.19-.22-.35-.28,.18-.06,.31-.15,.39-.28,.08-.13,.13-.29,.13-.49,0-.31-.1-.54-.29-.69-.19-.15-.49-.22-.91-.22h-1.37v3.16h.57v-1.25Zm0-1.45h.69c.26,0,.45,.04,.56,.11,.11,.08,.17,.2,.17,.36s-.06,.3-.18,.38c-.12,.08-.31,.12-.56,.12h-.68v-.98Z"/>
<path style="fill:#492667;" d="M244.48,123.87c.19,.44,.49,.78,.9,1.02,.41,.24,.9,.36,1.47,.36s1.06-.12,1.46-.36,.71-.58,.91-1.02c.08-.18,.14-.36,.18-.55,.03-.19,.05-.42,.05-.67s-.02-.47-.05-.67c-.03-.19-.09-.38-.18-.55-.2-.44-.5-.79-.91-1.03-.4-.24-.89-.36-1.46-.36s-1.06,.12-1.47,.36c-.41,.24-.71,.58-.9,1.02-.08,.18-.15,.36-.18,.56-.04,.2-.06,.42-.06,.66s.02,.46,.06,.65c.04,.19,.1,.38,.18,.57Zm.26-1.81c.03-.16,.08-.32,.15-.47,.16-.37,.41-.65,.74-.84,.33-.19,.74-.28,1.23-.28s.88,.09,1.21,.28c.33,.19,.58,.47,.74,.84,.07,.15,.12,.31,.15,.48,.03,.17,.05,.36,.05,.58s-.02,.4-.05,.57c-.03,.17-.08,.33-.15,.48-.17,.37-.42,.65-.74,.84-.33,.19-.73,.29-1.21,.29s-.89-.1-1.22-.29c-.33-.19-.57-.47-.74-.84-.07-.15-.12-.31-.15-.47-.03-.16-.04-.35-.04-.57s.01-.42,.04-.59Z"/>
<path style="fill:#492667;" d="M250.62,28.27s0,0,0,0c-6.61-6.16-14.27-11.2-22.67-14.84-.08-.03-.15-.07-.23-.1-.45-.19-.91-.38-1.36-.57-.13-.05-.26-.11-.39-.16-.42-.17-.85-.33-1.27-.5-.17-.06-.33-.13-.5-.19-.4-.15-.81-.29-1.21-.44-.2-.07-.39-.14-.59-.21-.39-.13-.77-.26-1.16-.39-.22-.07-.44-.14-.66-.21-.37-.12-.75-.23-1.12-.35-.24-.07-.48-.14-.72-.21-.36-.11-.72-.21-1.09-.31-.26-.07-.51-.14-.77-.21-.35-.09-.71-.18-1.06-.27-.27-.07-.54-.13-.82-.2-.34-.08-.69-.16-1.03-.24-.29-.06-.57-.13-.86-.19-.34-.07-.68-.14-1.01-.21-.3-.06-.6-.12-.9-.17-.33-.06-.66-.12-.99-.18-.31-.05-.63-.11-.94-.16-.32-.05-.65-.11-.97-.15-.33-.05-.65-.09-.98-.14-.32-.04-.63-.09-.95-.13-.34-.04-.68-.08-1.02-.12-.31-.03-.61-.07-.92-.1-.36-.04-.72-.07-1.08-.1-.29-.03-.59-.05-.88-.07-.39-.03-.77-.05-1.16-.07-.27-.02-.54-.04-.82-.05-.44-.02-.87-.04-1.31-.05-.23,0-.45-.02-.68-.02-.67-.02-1.33-.03-2-.03-1.08,0-2.16,.02-3.23,.07-.36,.01-.72,.04-1.08,.06-.71,.04-1.42,.07-2.12,.13-.43,.03-.85,.08-1.28,.13-.63,.06-1.26,.12-1.89,.19-.45,.05-.9,.12-1.35,.19-.6,.08-1.19,.16-1.78,.26-.46,.07-.92,.16-1.38,.25-.57,.1-1.14,.2-1.71,.32-.47,.09-.93,.2-1.39,.3-.55,.12-1.11,.24-1.65,.38-.47,.11-.93,.24-1.39,.36-.54,.14-1.08,.28-1.61,.44-.47,.13-.93,.28-1.39,.42-.52,.16-1.05,.32-1.56,.49-.46,.15-.92,.31-1.38,.47-.51,.18-1.02,.36-1.53,.55-.46,.17-.91,.35-1.36,.53-.5,.2-1,.4-1.49,.6-.45,.19-.9,.38-1.35,.58-.49,.21-.97,.43-1.45,.65-.45,.21-.89,.42-1.33,.63-.47,.23-.94,.46-1.41,.7-.44,.22-.87,.45-1.31,.68-.46,.25-.92,.5-1.37,.75-.43,.24-.86,.48-1.28,.73-.45,.26-.89,.53-1.34,.8-.42,.26-.84,.52-1.25,.78-.44,.28-.87,.56-1.3,.85-.41,.27-.82,.55-1.23,.83-.42,.29-.84,.59-1.26,.9-.4,.29-.8,.58-1.2,.88-.41,.31-.81,.62-1.22,.94-.39,.3-.78,.61-1.17,.92-.4,.32-.79,.65-1.18,.98-.38,.32-.76,.64-1.13,.96-.38,.34-.76,.68-1.14,1.03-.37,.33-.74,.67-1.1,1.01-.37,.35-.73,.71-1.1,1.07-.35,.35-.71,.69-1.06,1.05-.36,.36-.7,.74-1.06,1.11-.34,.36-.69,.72-1.02,1.08-.34,.38-.68,.77-1.01,1.15-.33,.37-.66,.74-.98,1.12-.33,.4-.66,.8-.98,1.21-.31,.38-.62,.75-.92,1.14-.36,.46-.7,.93-1.05,1.4-.53,.71-1.05,1.44-1.56,2.17-.3,.43-.6,.86-.9,1.29-.28,.42-.54,.85-.81,1.27-.27,.43-.55,.85-.82,1.28-.26,.43-.52,.87-.77,1.31-.26,.44-.52,.87-.76,1.31-.25,.44-.49,.9-.73,1.34-.24,.44-.48,.89-.71,1.34-.23,.45-.45,.91-.68,1.37-.22,.45-.45,.91-.66,1.37-.22,.46-.42,.93-.62,1.4-.21,.47-.41,.93-.61,1.4-.2,.47-.38,.95-.57,1.42-.14,.34-.28,.68-.41,1.02h11.96c10.76-23.75,34.69-40.32,62.42-40.32,19.58,0,37.26,8.26,49.76,21.47,.89-2.25,1.76-4.46,2.62-6.65,13.97,13.64,22.66,32.66,22.66,53.67,0,39.19-30.21,71.46-68.56,74.75-1.39,.09-25.43,1.43-45.41-12.98-24.07-17.37-27.41-38.96-27.86-44h114.77v-.04c3.61-.37,6.85-10.29,8.52-14.58l10.21-26.23h-10.37c-1.3-.05-1.95,.46-2.52,1.97-1.71,4.57-6.06,15.26-7.82,19.8-.87,2.24-2.18,3.43-4.13,3.26-1.61-.14-2-1-1.25-2.93,.73-1.88,8.7-22.1,8.7-22.1h-16.78l3.88,2.45c-2.58,6.38-7.05,17.44-9.29,23.32-.69,1.83-.28,3.11,1.48,3.12h14.45c-1.44,4.36-1.1,7.85-4.26,7.93l-124.43-.05,8.67,6.36c8.9,34.19,40.03,59.51,76.97,59.51,.67,0,1.33,0,1.99-.03,.59-.01,1.18-.04,1.77-.07,.06,0,.12,0,.18,0,42.03-2.07,75.58-36.9,75.58-79.43,0-22.96-9.78-43.67-25.39-58.2Z"/>
<path style="fill:#492667;" d="M63.96,81.48c.85-1.04,1.6-2.37,2.25-3.96l2.53-6.28c.4-1,.66-1.85,.79-2.54,.2-1.07,.18-1.94-.05-2.62-.23-.68-.56-1.22-1-1.6-.44-.38-.96-.65-1.55-.81-.59-.15-1.15-.28-1.66-.29h-20.96l-12.77,31.89h10.32s3.88-9.63,3.88-9.63l9.99,.04c.84,0,1.74-.13,2.7-.39,.97-.26,1.92-.7,2.85-1.31,.93-.61,1.83-1.44,2.68-2.49Zm-5.05-11.63c-.08,.43-.24,.95-.49,1.55l-2.44,6.03c-.45,1.13-.92,1.87-1.4,2.22-.48,.35-1.07,.52-1.78,.52l-4.9-.02,4.62-11.52,5.18,.02c.51,0,.86,.09,1.05,.25,.19,.17,.23,.48,.15,.95Z"/>
<path style="fill:#492667;" d="M74.63,88.5c.05-.27,.15-.58,.3-.95l2.42-6.13h8.54s2.16-5.39,2.16-5.39h-8.54s1.93-4.79,1.93-4.79c.3-.76,.68-1.38,1.15-1.84s1-.7,1.63-.69l8.29,.03,2.11-5.37h-15.33c-1.94,0-3.61,.63-5,1.97-1.39,1.34-2.51,3.03-3.34,5.06l-7.1,17.75c-.4,1-.67,1.86-.8,2.6-.25,1.36-.12,2.45,.39,3.27,.51,.82,1.54,1.23,3.07,1.24h15.33s2.15-5.28,2.15-5.28l-7.85-.03c-1.19,0-1.69-.49-1.51-1.46Z"/>
<path style="fill:#492667;" d="M97.46,88.5c.05-.27,.15-.58,.3-.95l2.42-6.13h8.54s2.16-5.39,2.16-5.39h-8.54s1.93-4.79,1.93-4.79c.3-.76,.68-1.38,1.15-1.84,.46-.46,1-.7,1.63-.69l8.29,.03,2.11-5.37h-15.33c-1.94,0-3.61,.63-5,1.97-1.39,1.34-2.51,3.03-3.33,5.06l-7.1,17.75c-.4,1-.67,1.86-.8,2.6-.25,1.36-.12,2.45,.39,3.27,.51,.82,1.54,1.23,3.07,1.24h15.33s2.15-5.28,2.15-5.28l-7.85-.03c-1.19,0-1.69-.49-1.51-1.46Z"/>
<path style="fill:#492667;" d="M135.67,93.48c1.38-1.26,2.51-2.99,3.4-5.18l7.1-17.75c.39-.96,.66-1.81,.79-2.54,.26-1.4,.12-2.51-.42-3.32-.54-.82-1.55-1.29-3.03-1.3h-23.38s-12.77,31.88-12.77,31.88h23.38c1.92,0,3.56-.53,4.94-1.79Zm-8.06-3.98c-.49,.36-1.12,.54-1.9,.54l-5.74-.02,8.57-21.34,6.15,.02c.43,0,.73,.15,.91,.45,.17,.3,.22,.7,.12,1.2-.03,.17-.1,.42-.22,.75l-6.64,16.56c-.35,.86-.76,1.48-1.25,1.84Z"/>
<path style="fill:#492667;" d="M31.22,77.28c-3.77,0-7.55,0-11.32-.01-1.38,0-1.81-.89-1.22-2.49,.55-1.5,1.13-2.98,1.71-4.47,1.06-2.69,2.98-3.85,5.18-3.07,.63,.22,.86,.89,.72,1.71-.08,.46-.25,.92-.41,1.36-.33,.92-.67,1.95-1.04,2.93l11.61-.02c.26,0,.68-.37,.81-.68,.62-1.47,1.19-2.96,1.71-4.47,1-2.93,.14-4.69-2.36-4.7-3.02,0-32.33,0-32.33,0l5.45,2.94c-.9,2.2-2.39,5.95-3.09,7.82-.42,1.14-.88,2.3-1.12,3.48-.4,1.97,.49,3.35,2.09,3.51,.38,.04,.77,.05,1.15,.05,3.47,0,6.94,0,10.41,0,1.75,0,2.17,.84,1.43,2.83-.48,1.3-.98,2.6-1.48,3.9-1.08,2.76-2.38,3.69-4.74,3.4-1.26-.15-1.63-.97-1.1-2.47,.41-1.14,.84-2.38,1.29-3.59H3.02c-.5,0-.77,.4-.9,.71-.61,1.47-1.18,2.96-1.71,4.46-1.02,2.89-.07,4.83,2.43,4.83H24.32c2.41,0,4.43-1.52,5.64-4.1,1.43-3.04,2.59-6.26,3.69-9.47,.88-2.57-.24-4.41-2.43-4.42Z"/>
<path style="fill:#492667;" d="M139.87,95.26h38.97c2.74,0,4.95-1.89,6.28-5.27,3.16-8.05,9.86-25.7,10.14-26.61h-9.52c-1.31-.06-1.94,.6-2.51,2.09-2.8,7.29-5.68,14.55-8.55,21.81-1.52,3.86-2.35,4.4-5.81,3.73,3.55-9.1,7.16-18.36,10.78-27.64h-11.4c-.31,.75-6.68,16.94-9.55,24.2-1.37,3.47-2.74,4.25-5.64,3.18,3.53-9.04,7.06-18.12,10.68-27.38h-15.7s3.48,1.86,3.48,1.86c0,.02-6.05,15.56-9.08,23.3l-2.58,6.72Z"/>
<path style="fill:#492667;" d="M215.74,95.26c.52-.02,1.4-.63,1.65-1.25,3.32-8.25,6.77-16.81,9.98-25.11,1.45-3.77,.57-5.5-2.66-5.53h-19.54c-3.6-.01-5.68,1.53-7.3,5.69-2.6,6.64-9.44,24.02-10.28,26.2h10.94c.51-.02,1.33-.76,1.62-1.4,1-2.21,1.85-4.49,2.7-6.78,.44-1.18,.99-1.71,2.05-1.59h3.8l-3.82,9.77h10.86Zm-10.67-13.83c1.64-4.12,3.05-7.77,4.54-11.38,.88-2.12,2.38-2.66,4.03-2.45,1.22,.16,1.7,1.04,1.12,2.56-1.28,3.36-2.58,6.71-3.98,10.02-.24,.56-1.04,1.18-1.57,1.25h-4.15Z"/>
<path style="fill:#492667;" d="M166.73,114.6c0,.06-.04,.14-.09,.24l-3.98,10.17h5.58s3.32-8.45,3.32-8.45c.23-.57,.4-1.08,.52-1.52,.12-.44,.21-.84,.26-1.2,.09-.59,.09-1.06,0-1.42-.09-.36-.25-.62-.47-.81-.22-.19-.5-.32-.83-.39-.34-.07-.69-.1-1.07-.1l-19.57-.02h0s-4.79,0-4.79,0l3.53,1.88s0,0,0,0l-4.7,12.01h5.59s3.98-10.16,3.98-10.16c.28-.67,.66-1.01,1.14-1h2.02c.38,0,.54,.2,.48,.59l-.03,.18c0,.06-.04,.14-.09,.24l-3.98,10.17h5.59s3.98-10.16,3.98-10.16c.28-.67,.66-1.01,1.14-1.01h2.02c.38,0,.54,.2,.48,.59l-.03,.18Z"/>
<path style="fill:#492667;" d="M172.91,125.01h9.52c.69,0,1.29-.07,1.81-.24,.52-.17,.98-.42,1.38-.77,.4-.34,.76-.78,1.07-1.3,.32-.52,.62-1.15,.9-1.88l2.16-5.5c.32-.81,.51-1.46,.59-1.95,.12-.77,0-1.34-.38-1.7-.37-.37-1.07-.55-2.09-.55h-9.52c-.69-.01-1.29,.07-1.81,.24-.52,.17-.98,.42-1.38,.77-.4,.34-.76,.78-1.07,1.3-.31,.52-.62,1.15-.9,1.88l-2.16,5.5c-.32,.81-.51,1.46-.59,1.95-.12,.77,0,1.34,.38,1.7,.37,.37,1.07,.55,2.09,.55Zm4.1-3.84l2.42-6.21c.15-.39,.32-.68,.51-.86,.19-.18,.46-.27,.8-.27h2.54c.5,0,.72,.2,.66,.59-.02,.16-.08,.34-.16,.53l-2.42,6.21c-.15,.39-.32,.68-.52,.86-.2,.18-.48,.26-.84,.26h-2.53c-.46,0-.67-.2-.6-.59,.02-.14,.08-.31,.16-.53Z"/>
<path style="fill:#492667;" d="M194.98,121.19l2.86-7.33h3.83s1.08-2.72,1.08-2.72h-3.83s1.17-3.02,1.17-3.02h-6.1s-4.93,12.56-4.93,12.56c-.26,.65-.43,1.22-.5,1.71-.08,.51-.07,.94,.02,1.29,.09,.34,.25,.62,.48,.81,.23,.2,.51,.34,.84,.41,.33,.08,.7,.12,1.09,.12h6.65s1.07-2.71,1.07-2.71h-2.95c-.4,0-.67-.04-.81-.11-.14-.07-.2-.21-.17-.43,.01-.08,.04-.17,.07-.27,.03-.1,.07-.21,.13-.33Z"/>
<path style="fill:#492667;" d="M202.23,125.04h9.52c.69,.01,1.29-.07,1.81-.24,.52-.17,.98-.42,1.37-.77,.4-.34,.76-.78,1.07-1.3,.32-.52,.62-1.15,.9-1.88l2.16-5.5c.32-.81,.51-1.46,.59-1.95,.12-.77,0-1.34-.38-1.7-.37-.37-1.07-.55-2.09-.55h-9.52c-.69,0-1.29,.07-1.81,.24-.52,.17-.98,.42-1.38,.77-.4,.35-.76,.78-1.07,1.3-.31,.52-.62,1.15-.9,1.88l-2.16,5.5c-.32,.81-.51,1.46-.59,1.95-.12,.77,0,1.34,.38,1.7,.37,.37,1.07,.55,2.08,.55Zm4.1-3.84l2.42-6.21c.15-.39,.32-.68,.51-.86,.19-.18,.46-.27,.81-.27h2.54c.5,0,.72,.2,.66,.6-.02,.16-.08,.34-.16,.53l-2.42,6.21c-.15,.4-.32,.68-.52,.86-.2,.18-.48,.27-.84,.27h-2.54c-.46,0-.67-.2-.6-.6,.02-.14,.08-.31,.16-.53Z"/>
<path style="fill:#492667;" d="M227.24,115.04c.17-.43,.36-.73,.57-.9,.21-.17,.5-.25,.88-.25h3.18s1.07-2.72,1.07-2.72h-6.7c-1.45,0-2.67,.44-3.65,1.35-.99,.91-1.78,2.14-2.39,3.69l-3.46,8.84h6.57s3.93-10.02,3.93-10.02Z"/>
<path style="fill:#492667;" d="M239.83,114.2c.19-.2,.55-.29,1.07-.29h2.69s1.07-2.72,1.07-2.72h-8.22c-.55,0-1.07,.07-1.55,.23-.48,.16-.97,.52-1.48,1.09-.61,.69-.98,1.46-1.11,2.3-.08,.53-.07,1.01,.04,1.42l1.11,4.44c.04,.16,.06,.32,.03,.47-.04,.28-.18,.55-.42,.81-.24,.27-.58,.4-1.03,.4h-2.77s-1.07,2.72-1.07,2.72h8.66c.55,0,1.06-.09,1.53-.29,.47-.19,.93-.58,1.38-1.15,.3-.37,.52-.73,.64-1.06,.13-.33,.22-.66,.27-.98,.05-.32,.06-.61,.05-.87-.02-.27-.08-.59-.17-.96l-1.03-4.29c-.02-.06-.04-.14-.05-.25,0-.11,0-.21,.01-.31,.04-.28,.16-.51,.36-.71Z"/>
</g>
</g>
</g>
</svg>`,Pt=`<svg viewBox="0 0 684.5 346.75">
<defs>
</defs>
<g id="Layer_1-2">
<polygon style="fill-rule:evenodd;fill:#b3922f;" points="523.15 .86 531.55 1.94 539.83 3.42 547.96 5.31 555.95 7.58 563.76 10.24 571.41 13.26 578.86 16.63 586.11 20.36 593.16 24.42 600 28.81 606.59 33.51 612.95 38.51 619.06 43.8 624.92 49.39 630.49 55.23 635.78 61.34 640.78 67.7 645.49 74.3 649.87 81.13 653.93 88.18 657.66 95.43 661.04 102.89 664.05 110.53 666.71 118.35 668.99 126.33 670.88 134.47 672.36 142.74 673.44 151.15 674.09 159.68 674.31 168.32 674.09 176.96 673.44 185.49 672.36 193.89 670.88 202.17 668.99 210.31 666.71 218.29 664.05 226.1 661.04 233.75 657.66 241.2 653.93 248.46 649.87 255.5 645.49 262.33 640.78 268.93 635.78 275.29 630.49 281.4 624.92 287.25 619.05 292.83 612.95 298.12 606.59 303.12 599.99 307.82 593.16 312.2 586.12 316.27 578.86 320 571.41 323.37 563.76 326.4 555.95 329.05 547.97 331.32 539.83 333.22 531.55 334.7 523.15 335.78 514.62 336.43 506.05 336.65 505.2 336.64 504.42 336.64 503.64 336.62 502.88 336.61 502.1 336.59 501.34 336.57 500.61 336.54 500.03 336.52 174.28 336.52 173.69 336.54 172.97 336.57 172.2 336.59 171.43 336.61 170.66 336.62 169.89 336.64 169.11 336.64 168.26 336.65 159.68 336.43 151.15 335.78 142.75 334.7 134.47 333.22 126.33 331.32 118.35 329.05 110.53 326.4 102.9 323.37 95.44 320 88.18 316.27 81.14 312.2 74.31 307.82 67.71 303.12 61.35 298.12 55.25 292.83 49.39 287.25 43.82 281.4 38.52 275.29 33.52 268.93 28.82 262.33 24.44 255.5 20.38 248.46 16.65 241.2 13.27 233.75 10.25 226.1 7.6 218.29 5.33 210.31 3.43 202.17 1.95 193.89 .87 185.49 .22 176.96 0 168.32 .22 159.68 .87 151.15 1.95 142.74 3.43 134.47 5.33 126.33 7.6 118.35 10.25 110.53 13.27 102.89 16.65 95.43 20.38 88.18 24.44 81.13 28.82 74.3 33.52 67.7 38.52 61.34 43.82 55.23 49.39 49.39 55.25 43.8 61.35 38.51 67.71 33.51 74.31 28.81 81.14 24.42 88.18 20.36 95.44 16.63 102.9 13.26 110.53 10.24 118.35 7.58 126.33 5.31 134.47 3.42 142.75 1.94 151.16 .86 159.69 .21 168.23 0 169.08 0 169.88 0 170.68 0 171.47 .03 172.23 .04 173.03 .07 173.8 .09 174.41 .12 499.9 .12 500.5 .09 501.29 .07 502.07 .04 502.84 .03 503.61 0 504.43 0 505.22 0 506.08 0 514.62 .21 523.15 .86"/>
<polygon style="fill-rule:evenodd;fill:#b3922f;" points="533.34 10.97 541.75 12.04 550.02 13.53 558.16 15.41 566.14 17.69 573.96 20.34 581.6 23.36 589.05 26.74 596.31 30.46 603.36 34.52 610.19 38.91 616.79 43.61 623.15 48.61 629.25 53.91 635.11 59.49 640.68 65.33 645.98 71.44 650.98 77.8 655.68 84.41 660.06 91.23 664.13 98.28 667.85 105.54 671.23 113 674.25 120.63 676.91 128.45 679.18 136.43 681.07 144.57 682.55 152.85 683.63 161.25 684.29 169.78 684.5 178.43 684.29 187.06 683.63 195.59 682.55 203.99 681.07 212.28 679.18 220.41 676.91 228.39 674.25 236.21 671.23 243.85 667.85 251.3 664.13 258.56 660.06 265.6 655.68 272.44 650.98 279.04 645.98 285.39 640.69 291.5 635.11 297.35 629.25 302.93 623.15 308.22 616.79 313.22 610.19 317.93 603.36 322.31 596.31 326.37 589.06 330.1 581.6 333.48 573.96 336.5 566.14 339.15 558.16 341.43 550.03 343.32 541.75 344.8 533.34 345.88 524.81 346.53 516.25 346.75 515.4 346.74 514.61 346.74 513.84 346.72 513.08 346.72 512.29 346.69 511.53 346.67 510.8 346.65 510.23 346.62 184.47 346.62 183.89 346.65 183.16 346.67 182.4 346.69 181.62 346.72 180.85 346.72 180.09 346.74 179.3 346.74 178.46 346.75 169.88 346.53 161.35 345.88 152.94 344.8 144.66 343.32 136.53 341.43 128.55 339.15 120.73 336.5 113.09 333.48 105.63 330.1 98.38 326.37 91.33 322.31 84.5 317.92 77.9 313.22 71.55 308.22 65.44 302.93 59.58 297.35 54.01 291.5 48.72 285.39 43.72 279.04 39.02 272.44 34.63 265.6 30.58 258.56 26.85 251.3 23.47 243.85 20.45 236.21 17.79 228.39 15.52 220.41 13.63 212.28 12.15 203.99 11.07 195.59 10.41 187.06 10.19 178.43 10.41 169.78 11.07 161.25 12.15 152.85 13.63 144.57 15.52 136.43 17.79 128.45 20.45 120.63 23.47 113 26.85 105.54 30.58 98.28 34.64 91.23 39.02 84.41 43.72 77.8 48.72 71.44 54.02 65.33 59.58 59.49 65.44 53.91 71.55 48.61 77.9 43.61 84.5 38.91 91.33 34.52 98.38 30.46 105.64 26.74 113.09 23.36 120.72 20.34 128.55 17.69 136.53 15.41 144.67 13.53 152.94 12.04 161.35 10.97 169.88 10.31 178.43 10.1 179.28 10.1 180.07 10.11 180.88 10.11 181.66 10.13 182.43 10.15 183.22 10.17 183.99 10.2 184.6 10.22 510.1 10.22 510.7 10.2 511.48 10.17 512.26 10.15 513.04 10.13 513.81 10.11 514.62 10.11 515.42 10.1 516.28 10.1 524.81 10.31 533.34 10.97"/>
<polygon style="fill-rule:evenodd;fill:#231f20;" points="529.93 4.18 538.42 5.26 546.79 6.76 555 8.66 563.07 10.96 570.97 13.65 578.69 16.7 586.22 20.11 593.55 23.87 600.67 27.98 607.58 32.41 614.25 37.16 620.67 42.21 626.84 47.56 632.76 53.2 638.38 59.11 643.74 65.28 648.79 71.7 653.54 78.38 657.96 85.27 662.07 92.4 665.84 99.73 669.25 107.26 672.3 114.98 674.99 122.88 677.29 130.94 679.2 139.17 680.69 147.53 681.78 156.02 682.44 164.64 682.66 173.37 682.44 182.1 681.78 190.72 680.69 199.21 679.2 207.58 677.29 215.8 674.99 223.86 672.3 231.76 669.25 239.48 665.84 247.01 662.07 254.34 657.96 261.46 653.54 268.36 648.79 275.03 643.74 281.46 638.39 287.62 632.76 293.54 626.83 299.18 620.67 304.52 614.25 309.58 607.57 314.33 600.67 318.75 593.55 322.86 586.22 326.63 578.69 330.04 570.97 333.09 563.07 335.77 555.01 338.07 546.79 339.98 538.42 341.48 529.93 342.57 521.31 343.23 512.66 343.45 511.79 343.44 511 343.44 510.22 343.42 509.45 343.42 508.66 343.39 507.89 343.37 507.16 343.34 506.57 343.32 177.43 343.32 176.84 343.34 176.11 343.37 175.33 343.39 174.55 343.42 173.77 343.42 173 343.44 172.21 343.44 171.35 343.45 162.69 343.23 154.07 342.57 145.58 341.48 137.21 339.98 128.99 338.07 120.92 335.77 113.02 333.09 105.31 330.04 97.77 326.63 90.44 322.86 83.32 318.75 76.42 314.32 69.75 309.58 63.33 304.52 57.16 299.17 51.25 293.54 45.61 287.62 40.27 281.46 35.21 275.03 30.46 268.36 26.03 261.46 21.94 254.34 18.17 247.01 14.75 239.48 11.7 231.76 9.02 223.86 6.72 215.8 4.81 207.58 3.32 199.21 2.22 190.72 1.56 182.1 1.34 173.37 1.56 164.64 2.22 156.02 3.32 147.53 4.81 139.17 6.72 130.94 9.02 122.88 11.7 114.98 14.75 107.26 18.17 99.73 21.94 92.4 26.04 85.27 30.46 78.38 35.21 71.7 40.27 65.28 45.62 59.11 51.25 53.2 57.16 47.56 63.33 42.21 69.75 37.16 76.42 32.41 83.32 27.98 90.44 23.87 97.77 20.11 105.31 16.7 113.02 13.65 120.92 10.96 128.99 8.66 137.21 6.76 145.58 5.26 154.07 4.18 162.69 3.51 171.32 3.3 172.18 3.3 172.98 3.3 173.8 3.31 174.59 3.33 175.36 3.35 176.17 3.37 176.95 3.4 177.56 3.42 506.44 3.42 507.05 3.4 507.84 3.37 508.63 3.35 509.41 3.33 510.19 3.31 511.01 3.3 511.82 3.3 512.69 3.3 521.31 3.51 529.93 4.18"/>
<path style="fill:#fff;fill-rule:evenodd;" d="M512.59,11.26c89.29,0,162.11,72.83,162.11,162.12s-72.82,162.11-162.11,162.11c-1.98,0-3.95-.05-5.91-.12H177.33c-1.96.07-3.93.12-5.91.12-89.29,0-162.12-72.83-162.12-162.11S82.13,11.26,171.42,11.26c2.01,0,4,.05,5.99.12h329.18c1.99-.07,3.99-.12,6-.12"/>
<polygon style="fill-rule:evenodd;fill:#231f20;" points="520.5 19.78 528.31 20.38 536.01 21.35 543.58 22.72 551.02 24.44 558.33 26.52 565.48 28.95 572.47 31.72 579.29 34.81 585.94 38.23 592.39 41.94 598.65 45.96 604.7 50.27 610.53 54.85 616.13 59.71 621.49 64.82 626.6 70.18 631.45 75.78 636.04 81.61 640.35 87.66 644.36 93.91 648.09 100.37 651.5 107.01 654.59 113.84 657.36 120.83 659.79 127.99 661.86 135.29 663.59 142.73 664.95 150.3 665.94 158 666.54 165.81 666.74 173.73 666.54 181.64 665.94 189.45 664.95 197.15 663.59 204.73 661.86 212.16 659.79 219.47 657.36 226.62 654.59 233.62 651.5 240.44 648.09 247.08 644.36 253.54 640.35 259.8 636.04 265.85 631.45 271.67 626.6 277.27 621.49 282.64 616.13 287.74 610.53 292.6 604.7 297.19 598.65 301.49 592.39 305.51 585.94 309.23 579.29 312.64 572.47 315.74 565.48 318.5 558.33 320.93 551.02 323.01 543.58 324.74 536.01 326.1 528.31 327.08 520.5 327.68 512.52 327.89 511.9 327.88 511.2 327.88 510.49 327.86 509.79 327.85 509.1 327.83 508.4 327.81 507.66 327.79 506.78 327.77 177.23 327.77 176.33 327.79 175.6 327.81 174.89 327.83 174.21 327.85 173.5 327.86 172.79 327.88 172.11 327.88 171.49 327.89 163.5 327.68 155.69 327.08 147.99 326.1 140.42 324.74 132.97 323.01 125.67 320.93 118.51 318.5 111.53 315.74 104.7 312.64 98.05 309.23 91.6 305.51 85.35 301.49 79.3 297.19 73.47 292.6 67.87 287.74 62.51 282.64 57.4 277.27 52.55 271.67 47.96 265.85 43.65 259.8 39.64 253.54 35.92 247.08 32.51 240.44 29.41 233.62 26.65 226.62 24.22 219.47 22.14 212.16 20.41 204.73 19.05 197.15 18.07 189.45 17.47 181.64 17.27 173.73 17.47 165.81 18.07 158 19.05 150.3 20.41 142.73 22.14 135.29 24.22 127.99 26.65 120.83 29.41 113.84 32.51 107.01 35.92 100.37 39.64 93.91 43.65 87.66 47.96 81.61 52.55 75.78 57.4 70.18 62.51 64.82 67.87 59.71 73.47 54.85 79.3 50.27 85.35 45.96 91.6 41.94 98.05 38.23 104.69 34.81 111.53 31.72 118.52 28.95 125.67 26.52 132.97 24.44 140.41 22.72 147.99 21.35 155.69 20.38 163.5 19.78 171.52 19.58 172.15 19.58 172.85 19.58 173.54 19.59 174.96 19.62 175.67 19.64 176.38 19.66 177.26 19.7 506.75 19.7 507.62 19.66 508.34 19.64 509.03 19.62 509.75 19.6 510.46 19.59 511.15 19.58 511.85 19.58 512.49 19.58 520.5 19.78"/>
<path style="fill:#fff;" d="M338.59,147.92c-.4-.93-.6-2.25-.6-3.98l-.06-1.54v-11.75c0-3.3,1.15-4.96,3.46-4.96h17.03c2.13,0,4.1-.34,5.92-1.02,1.82-.68,3.39-1.77,4.72-3.26,1.33-1.49,2.4-3.44,3.19-5.86.8-2.42,1.2-5.43,1.2-9.03,0-6.57-1.46-11.41-4.39-14.51-2.93-3.1-6.48-4.65-10.65-4.65h-28.48v99.64c0,3.34-1.2,5-3.59,5h-45.64c-2.31,0-3.46-1.67-3.46-5v-116.49c0-3.21,1.15-4.81,3.46-4.81h113.78c4.34,0,8.43.93,12.24,2.78,3.81,1.85,7.12,4.54,9.91,8.05,2.8,3.52,4.99,7.87,6.59,13.06,1.6,5.19,2.4,11.05,2.4,17.6s-.89,12.5-2.67,17.5c-1.77,5-4.21,9.17-7.32,12.5-3.11,3.34-6.77,5.86-10.98,7.59-4.22,1.73-5.01,1.97-10.17,2.59l4.84,7.33,36.73,52.41c.62.74.93,1.73.93,2.96,0,.74-.2,1.42-.6,2.04-.4.62-1,.92-1.8.92h-45.51c-3.64,0-6.56-1.67-8.78-5l-40.06-57.22c-.71-.98-1.26-1.94-1.66-2.87"/>
<path style="fill:#fff;" d="M182.98,147.35c-2.31,0-3.46-1.65-3.46-4.96v-11.75c0-3.3,1.15-4.96,3.46-4.96h17.03c2.13,0,4.1-.34,5.92-1.02,1.82-.68,3.39-1.77,4.72-3.26,1.33-1.49,2.4-3.44,3.19-5.86.8-2.42,1.2-5.42,1.2-9.02,0-6.58-1.46-11.42-4.39-14.52-2.93-3.1-6.48-4.65-10.64-4.65h-28.48v99.63c0,3.34-1.2,5-3.59,5h-45.64c-2.31,0-3.46-1.66-3.46-5v-116.49c0-3.21,1.15-4.81,3.46-4.81h113.78c4.35,0,8.43.92,12.24,2.78,3.81,1.85,7.12,4.54,9.91,8.06,2.79,3.52,4.99,7.87,6.59,13.06,1.6,5.18,2.4,11.05,2.4,17.59s-.89,12.5-2.66,17.5c-1.77,5-4.21,9.17-7.32,12.5-3.11,3.34-6.77,5.87-10.98,7.59-4.21,1.73-8.76,2.59-13.64,2.59h-49.63Z"/>
<path style="fill:#fff;" d="M478.53,191.98c-6.48,0-12.4-1.6-17.76-4.82-5.37-3.2-9.98-7.65-13.84-13.33-3.86-5.68-6.85-12.37-8.98-20.09-2.13-7.72-3.19-16.02-3.19-24.91s1.04-17.56,3.13-25.28c2.08-7.71,5.03-14.38,8.85-20,3.81-5.62,8.43-10,13.84-13.15,5.41-3.15,11.39-4.72,17.96-4.72h65.21c6.65,0,12.66,1.6,18.03,4.81,5.37,3.21,9.98,7.63,13.84,13.24,3.86,5.62,6.83,12.28,8.91,20,2.08,7.72,3.13,16.08,3.13,25.1s-1.06,17.19-3.19,24.91c-2.13,7.72-5.12,14.38-8.98,20-3.86,5.62-8.49,10.06-13.9,13.33-5.41,3.27-11.36,4.91-17.83,4.91h-65.21ZM534.56,116.3c0-5.69-.27-10.39-.8-14.1-.53-3.71-1.43-6.68-2.66-8.91-1.24-2.22-2.86-3.77-4.86-4.64-1.99-.87-4.46-1.3-7.38-1.3h-18.1c-2.66,0-4.9.47-6.72,1.39-1.82.93-3.33,2.51-4.52,4.73-1.2,2.23-2.06,5.2-2.6,8.91-.53,3.71-.8,8.35-.8,13.92v20.23c0,12.5,1.17,21.25,3.53,26.26,2.35,5.01,6.06,7.52,11.11,7.52h18.1c2.75,0,5.1-.59,7.05-1.77,1.95-1.17,3.57-3.06,4.86-5.66,1.28-2.6,2.24-6.06,2.86-10.39.62-4.33.93-9.65.93-15.96v-20.23Z"/>
<path style="fill:#fff;" d="M205.95,251.55c-2.66-1.15-4.6-1.86-8.76-1.86h-20.09c-3.36,0-4.16.44-4.16,2.47v3.19c0,2.12.79,2.48,4.16,2.48h15.31c9.2,0,14.16,3.18,14.16,11.42v13.81c0,8.94-3.18,13.89-13.53,13.89h-38.94l-1.86-11.5c2.12,1.06,4.25,2.12,8.5,2.12h20.89c3.36,0,4.07-.36,4.07-2.48v-3.89c0-2.03-.71-2.48-4.07-2.48h-17.61c-8.58,0-11.95-2.83-11.95-12.3v-12.66c0-8.85,4.33-13.45,11.94-13.45h40.09l1.86,11.24Z"/>
<path style="fill:#fff;" d="M252.94,262.96v-12.92c0-5.4-.71-7.52-1.77-9.74h25.14c-1.06,2.22-1.77,4.34-1.77,9.74v37.17c0,5.4.71,7.53,1.78,9.74h-25.13c1.06-2.21,1.77-4.33,1.76-9.74v-14.87h-16.1v14.87c0,5.4.71,7.53,1.77,9.74h-25.13c1.06-2.21,1.77-4.33,1.77-9.74v-37.17c0-5.4-.71-7.52-1.77-9.74h25.13c-1.06,2.22-1.77,4.34-1.77,9.74v12.92h16.1Z"/>
<path style="fill:#fff;" d="M283.2,256.95c0-12.21,5.13-16.64,14.33-16.64h32.39c9.21,0,14.34,4.43,14.34,16.64v23.36c.01,12.21-5.12,16.64-14.33,16.64h-32.39c-9.2,0-14.34-4.42-14.34-16.64v-23.36ZM304.8,283.94c0,2.75,1.42,3.63,4.25,3.63h9.38c2.83,0,4.25-.88,4.25-3.63v-30.62c0-2.75-1.42-3.63-4.25-3.63h-9.38c-2.83,0-4.25.88-4.25,3.63v30.62Z"/>
<path style="fill:#fff;" d="M402.05,251.19c-2.39-.89-4.51-1.5-8.67-1.5h-15.49c-2.83,0-4.25.88-4.25,3.63v30.62c0,2.75,1.42,3.63,4.25,3.63h12.21c8.68,0,10.09-.62,13.01-2.12l-1.86,11.5h-34.87c-9.2,0-14.34-4.42-14.34-16.64v-23.36c0-12.21,5.13-16.64,14.33-16.64h33.98l1.68,10.89Z"/>
<path style="fill:#fff;" d="M466.38,285.35c1.95,3.28,5.05,8.23,8.24,11.59h-26.55l-12.66-23.98-5.13,5.75v8.49c0,5.4.71,7.53,1.77,9.74h-25.13c1.06-2.21,1.77-4.33,1.77-9.74v-37.17c0-5.4-.71-7.52-1.78-9.74h25.14c-1.07,2.21-1.77,4.34-1.77,9.74v15.66l14.78-17.17c2.48-2.83,3.01-4.25,3.01-6.11,0-.71-.09-1.42-.18-2.12h19.73c-2.56,1.42-4.42,2.39-7.43,5.58l-10.44,11.15,16.64,28.32Z"/>
<path style="fill:#fff;" d="M530.54,251.55c-2.66-1.15-4.6-1.86-8.76-1.86h-20.09c-3.36,0-4.16.44-4.16,2.47v3.19c0,2.12.8,2.48,4.16,2.48h15.31c9.21,0,14.16,3.18,14.16,11.42v13.81c0,8.94-3.18,13.89-13.54,13.89h-38.94l-1.86-11.5c2.12,1.06,4.25,2.12,8.49,2.12h20.89c3.36,0,4.07-.36,4.07-2.48v-3.89c0-2.03-.71-2.48-4.07-2.48h-17.61c-8.59,0-11.95-2.83-11.95-12.3v-12.66c0-8.85,4.33-13.45,11.95-13.45h40.09l1.86,11.24Z"/>
<path style="fill:#fff;" d="M576.99,183.3c-2.41,0-4.37,1.96-4.37,4.37s1.96,4.37,4.37,4.37,4.37-1.96,4.37-4.37-1.96-4.37-4.37-4.37M576.99,191.46c-2.09,0-3.79-1.69-3.79-3.79s1.7-3.79,3.79-3.79,3.79,1.7,3.79,3.79-1.7,3.79-3.79,3.79"/>
<path style="fill:#fff;" d="M575.26,184.72c.38-.08.93-.12,1.45-.12.81,0,1.33.15,1.69.48.29.26.46.66.46,1.11,0,.77-.49,1.29-1.1,1.49v.03c.45.16.72.57.86,1.18.19.82.33,1.38.45,1.61h-.78c-.1-.16-.23-.67-.39-1.4-.17-.81-.49-1.11-1.17-1.14h-.71v2.53h-.75v-5.77ZM576.02,187.38h.77c.81,0,1.32-.44,1.32-1.11,0-.75-.55-1.08-1.35-1.09-.36,0-.62.03-.75.07v2.14Z"/>
</g>
</svg>`,Tt=`<svg viewBox="0 0 494 176" style="fill-rule:evenodd;clip-rule:evenodd;stroke-linejoin:round;stroke-miterlimit:2;">
<g transform="matrix(2,0,0,2,493.882,87.638)">
<path d="M0,0C0,24.2 -55.012,43.819 -122.872,43.819C-158.656,43.819 -191.126,38.17 -213.97,29.657C-214.02,29.638 -214.121,29.6 -214.121,29.6L-235.88,29.563L-236.551,24.622C-236.551,24.622 -232.294,20.587 -232.309,20.577C-241.507,14.254 -246.941,7.437 -246.941,0C-246.941,-24.2 -190.732,-43.819 -122.872,-43.819C-91.674,-43.819 -63.192,-39.672 -41.523,-32.84L-17.617,-32.839L-20.259,-24.112C-7.454,-17.196 0,-8.908 0,0" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(139.587,-241.771,-241.771,-139.587,378.336,324.722)">
<path d="M0.069,1.58C-0.072,1.498 0.012,1.088 0.244,0.686C0.476,0.284 0.79,0.005 0.931,0.087C1.072,0.168 0.988,0.58 0.756,0.981C0.524,1.383 0.211,1.661 0.069,1.58ZM0.096,1.533C0.23,1.61 0.529,1.342 0.742,0.973C0.955,0.604 1.038,0.21 0.904,0.133C0.77,0.056 0.471,0.324 0.258,0.693C0.045,1.062 -0.038,1.456 0.096,1.533Z" style="fill:url(#_Linear1);fill-rule:nonzero;"/>
</g>
<g transform="matrix(0,-160.798,-160.798,0,474.209,167.978)">
<path d="M0.5,2.819C0.248,2.819 0,2.221 0,1.416C0,0.61 0.249,0.009 0.5,0.009C0.751,0.009 1,0.61 1,1.416C1,2.221 0.753,2.819 0.5,2.819ZM0.5,2.736C0.737,2.736 0.986,2.154 0.986,1.415C0.986,0.675 0.744,0.099 0.5,0.099C0.249,0.099 0.015,0.675 0.015,1.415C0.015,2.154 0.249,2.736 0.5,2.736Z" style="fill:url(#_Linear2);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,218.274,100.145)">
<path d="M0,-13.36L-3.158,-1.133L-9.881,-0.581L-9.084,-0.033L0.475,0L4.459,-13.36L0,-13.36Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,268.718,100.791)">
<path d="M0,-13.683L-3.158,-1.456L-9.25,-0.904L-9.55,-0.034L2.797,0L6.03,-13.683L0,-13.683Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,443.063,111.241)">
<path d="M0,-27.048L4.23,-40.69L3.76,-42.101L-98.007,-42.101C-98.007,-42.101 -107.643,-42.258 -109.758,-32.458L-113.127,-18.92L-117.357,-18.92L-112.108,-39.984L-112.108,-41.866L-133.731,-41.866C-133.731,-41.866 -145.482,-42.806 -154.648,-33.634L-207.765,13.406L-207.53,15.523L-179.796,15.523L-158.448,-3.488L-141.276,-3.488L-145.717,12.936L-145.717,15.523L-125.035,15.523L-120.491,-3.371L-117.435,-3.371L-121.509,12.701L-121.509,15.523L-100.592,15.523L-95.758,-3.45L-91.245,-3.45L-93.541,4.234C-93.541,4.234 -96.126,15.758 -86.02,15.758L-54.056,15.758L-49.091,-3.206L-49.53,-4.939L-70.038,-4.939L-66.925,-16.699L-45.36,-16.699L-43.058,-24.942L-43.497,-26.342L-75.679,-26.342C-75.679,-26.342 -84.767,-27.048 -87.587,-19.051L-91.872,-19.051L-89.781,-27.048L0,-27.048ZM-137.88,-18.825L-140.903,-18.825L-137.021,-21.874L-137.88,-18.825Z" style="fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,422.38,142.443)">
<path d="M0,-41.865L-21.936,-41.865C-21.936,-41.865 -29.927,-41.865 -33.374,-33.084L-39.485,-12.23C-39.485,-12.23 -41.991,-0.313 -33.374,-0.156L-9.088,-0.156C-9.088,-0.156 -1.253,0 1.724,-11.132L7.207,-32.143C7.207,-32.143 9.088,-41.238 0,-41.865M-6.65,-21.003L-17.154,-21.003L-13.945,-32.457L-3.264,-32.457L-6.65,-21.003Z" style="fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,422.232,136.174)">
<path d="M0,-38.006L-21.332,-37.96C-26.221,-37.943 -31.324,-34.207 -32.749,-29.019L-33.087,-27.819L-38.567,-9.361C-39.991,-4.173 -37.182,0.017 -32.293,0.002L-10.687,-0.063C-5.797,-0.081 -0.621,-4.309 0.803,-9.498L6.548,-29.151C7.973,-34.339 4.89,-38.023 0,-38.006M-6.007,-17.229L-18.514,-17.206L-15.651,-27.408L-14.548,-31.445L-1.777,-31.459L-6.007,-17.229Z" style="fill:rgb(0,130,202);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,278.679,123.7)">
<path d="M0,-25.178L-3.444,-11.496L-8.046,-11.491L-10.539,-3.009C-11.97,2.204 -9.238,6.394 -4.444,6.378L27.119,6.354L32.278,-10.522L10.608,-10.488L14.612,-24.932L36.062,-24.987L38.388,-31.572L6.017,-31.559C2.049,-31.544 -1.562,-30.624 -3.707,-26.643C-4.139,-25.842 -4.241,-25.569 -4.381,-25.178L0,-25.178Z" style="fill:rgb(0,130,202);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,169.273,93.2518)">
<path d="M0,-9.886L2.236,-17.881L-8.226,-9.156L27.988,-9.175L24.463,2.82L-22.002,2.841L-43.412,21.924L-69.433,21.93L-17.45,-24.011L-15.734,-25.363C-15.734,-25.363 -13.65,-27.081 -10.493,-28.74C-8.223,-29.932 -5.399,-31.094 -2.398,-31.564C-1.495,-31.705 -0.576,-31.784 0.349,-31.782L24.249,-31.816L17.883,-9.91L0,-9.886Z" style="fill:rgb(0,130,202);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,441.475,112.094)">
<path d="M0,-29.395L-89.846,-29.344L-92.761,-18.81L-82.184,-18.868L-85.32,-6.172L-96.014,-6.169L-101.669,12.172L-120.003,12.221L-115.04,-5.992L-111.13,-6.004L-107.287,-19.332L-111.593,-19.328L-107.961,-33.993C-107.961,-33.993 -105.752,-41.274 -97.233,-41.555L4.167,-41.616L4.393,-40.957L0,-29.395Z" style="fill:rgb(0,130,202);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,281.259,85.0318)">
<path d="M0,8.336L-1.947,15.449C-2.342,16.889 -1.589,18.072 -0.258,18.068L24.95,18.044L25.288,17.044L0.519,17.062C-0.545,17.066 -1.158,16.154 -0.842,15.003L0.993,8.34L4.547,-5.007L4.992,-6.602C5.308,-7.754 6.264,-8.691 7.329,-8.697L33.039,-8.711L33.388,-9.736L7.184,-9.659C5.854,-9.655 4.453,-8.484 4.057,-7.042L3.497,-5.004L0,8.336Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,247.608,127.5)">
<path d="M0,-42.265L-6.342,-20.942L11.727,-20.983L11.449,-19.974L-6.611,-19.95L-12.365,0.955L-13.406,0.945L-0.744,-43.22" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,-0.000186585,-0.000186585,-2,247.607,42.9782)">
<path d="M-0,0.004L96.471,0.004L96.919,0.9L-0.743,0.959L-0,0.004Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,188.107,99.0218)">
<path d="M0,-13.675L1.011,-13.68L5.197,-29.002L-5.691,-28.966C-9.744,-29.132 -14.425,-26.998 -16.703,-25.077L-63.386,15.457L-62.015,15.452L-37.518,-5.652L12.627,-5.709L12.946,-6.52L-36.549,-6.542L-16.364,-24.173C-14.008,-26.293 -9.565,-28.003 -5.71,-28.018C-5.542,-28.018 4.001,-28.046 4.001,-28.046L0,-13.675Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,373.678,111.701)">
<path d="M0,-18.757L0.493,-20.549L0.672,-21.163C1.26,-22.633 2.315,-23.18 3.673,-23.186L24.681,-23.245C25.997,-23.122 26.937,-21.711 26.566,-20.177L20.34,1.803C19.944,3.244 18.523,4.416 17.165,4.421L-3.986,4.483C-5.343,4.488 -6.153,3.324 -5.749,1.894L0,-18.757L0.997,-18.76L-4.586,1.331C-4.903,2.484 -4.293,3.415 -3.208,3.412L16.551,3.502C17.637,3.497 19.238,2.444 19.555,1.291L25.571,-20.33C25.888,-21.483 25.116,-22.343 24.028,-22.339L3.936,-22.313C2.849,-22.309 1.722,-21.4 1.406,-20.248L0.997,-18.76L0,-18.757Z" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(58.4301,-0.416862,-0.416862,-58.4301,73.5165,120.71)">
<path d="M0.122,-0.282L0.151,-0.282L0.879,0.344L0.873,0.366L0.122,-0.282Z" style="fill:url(#_Linear3);fill-rule:nonzero;"/>
</g>
<g transform="matrix(27.4662,1.24167e-12,1.24167e-12,-27.4662,149.747,68.7293)">
<path d="M0.112,-0.226L0.158,-0.226L0.858,0.352L0.874,0.409L0.112,-0.226Z" style="fill:url(#_Linear4);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-85.0123,0,0,85.0123,177.075,97.4804)">
<path d="M0.62,0.017L0.616,0.032L0.184,0.032L0.179,0.021L-0.297,0.019L-0.295,0.024L-0.299,0.017L0.62,0.017Z" style="fill:url(#_Linear5);fill-rule:nonzero;"/>
</g>
<g transform="matrix(8.88258,12.7223,12.7223,-8.88258,252.739,99.3)">
<path d="M-0.128,-0.233L-0.05,-0.233L0.438,0.468L0.399,0.52L-0.128,-0.233Z" style="fill:url(#_Linear6);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-0.520095,1.93119,1.93119,0.520095,187.951,145.886)">
<path d="M-23.651,-0.117L-4.816,-0.117L0.089,-18.124L-18.758,-18.107L-23.651,-0.117Z" style="fill:rgb(0,130,202);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,182.089,129.422)">
<path d="M0,-13.941L-3.789,0.029L-4.926,0.032L-1.02,-13.973" style="fill:white;fill-rule:nonzero;"/>
</g>
<g transform="matrix(-9.20271,39.9216,39.9216,9.20271,171.192,129.044)">
<path d="M0.249,-0.392L0.28,-0.392L0.073,0.503L0.043,0.492L0.249,-0.392Z" style="fill:url(#_Linear7);fill-rule:nonzero;"/>
</g>
<g transform="matrix(56.6383,0,0,-56.6383,47.3173,138.563)">
<path d="M-0.299,0.026L0.62,0.026L0.615,0.047L-0.274,0.047L-0.299,0.026Z" style="fill:url(#_Linear8);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-9.22386,37.8537,37.8537,9.22386,186.892,66.7909)">
<path d="M0.261,-0.398L0.278,-0.398L0.06,0.494L0.049,0.469L0.261,-0.398Z" style="fill:url(#_Linear9);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-2.78934,10.7118,10.7118,2.78934,176.333,111.669)">
<path d="M-1.527,1.721L1.759,1.721L1.855,1.814L-1.55,1.808L-1.527,1.721Z" style="fill:url(#_Linear10);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-4.14271,14.2322,14.2322,4.14271,189.136,42.7825)">
<path d="M-1.374,1.544L1.671,1.544L1.698,1.612L-1.393,1.608L-1.374,1.544Z" style="fill:url(#_Linear11);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-3.29299,11.1314,11.1314,3.29299,320.953,112.613)">
<path d="M-1.347,1.53L1.586,1.53L1.68,1.606L-1.372,1.613L-1.347,1.53Z" style="fill:url(#_Linear12);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-1.50436,5.03921,5.03921,1.50436,345.53,64.0695)">
<path d="M-1.117,1.404L1.316,1.404L1.465,1.584L-1.18,1.617L-1.117,1.404Z" style="fill:url(#_Linear13);fill-rule:nonzero;"/>
</g>
<g transform="matrix(6.24666,8.24768,8.24768,-6.24666,433.454,48.3195)">
<path d="M0.767,0.305L0.882,0.305L-0.417,2.353L-0.545,2.396L0.767,0.305Z" style="fill:url(#_Linear14);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-11.126,39.8468,39.8468,11.126,220.225,128.961)">
<path d="M0.267,-0.387L0.298,-0.387L0.053,0.498L0.023,0.486L0.267,-0.387Z" style="fill:url(#_Linear15);fill-rule:nonzero;"/>
</g>
<g transform="matrix(23.2936,40.7956,40.7956,-23.2936,324.152,67.6596)">
<path d="M-0.078,-0.347L-0.047,-0.347L0.401,0.437L0.37,0.44L-0.078,-0.347Z" style="fill:url(#_Linear16);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-80.2471,0,0,80.2471,308.749,129.745)">
<path d="M0.618,0.018C0.585,0.089 0.512,0.085 0.512,0.085L-0.306,0.085L-0.299,0.069L0.485,0.07C0.582,0.07 0.618,0.018 0.618,0.018Z" style="fill:url(#_Linear17);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-63.9085,0,0,63.9085,386.507,129.745)">
<path d="M0.618,0.023C0.576,0.112 0.485,0.107 0.485,0.107L-0.184,0.107C-0.184,0.107 -0.241,0.106 -0.306,0.086L0.451,0.088C0.573,0.088 0.618,0.023 0.618,0.023Z" style="fill:url(#_Linear18);fill-rule:nonzero;"/>
</g>
<g transform="matrix(7.07369,9.63935,9.63935,-7.07369,226.822,128.379)">
<path d="M1.042,0.446L1.18,0.446L-0.743,2.896L-0.852,2.888L1.042,0.446Z" style="fill:url(#_Linear19);fill-rule:nonzero;"/>
</g>
<g transform="matrix(114.279,158.739,158.739,-114.279,331.698,28.8166)">
<path d="M-0.11,-0.361L-0.104,-0.361L0.431,0.381L0.425,0.381L-0.11,-0.361Z" style="fill:url(#_Linear20);fill-rule:nonzero;"/>
</g>
<g transform="matrix(6.01935,-4.1666,-4.1666,-6.01935,265.316,74.326)">
<path d="M-1.059,0.723L-0.82,0.723L1.304,2.523L1.284,2.7L-1.059,0.723Z" style="fill:url(#_Linear21);fill-rule:nonzero;"/>
</g>
<g transform="matrix(9.99809,0,0,-9.99809,302.689,104.161)">
<path d="M-0.298,0.145L-0.189,0.145L0.62,3.033L0.547,3.162L-0.298,0.145Z" style="fill:url(#_Linear22);fill-rule:nonzero;"/>
</g>
<g transform="matrix(15.0995,23.4083,23.4083,-15.0995,401.922,70.4752)">
<path d="M-0.106,-0.301L-0.056,-0.301L0.421,0.438L0.392,0.47L-0.106,-0.301Z" style="fill:url(#_Linear23);fill-rule:nonzero;"/>
</g>
<g transform="matrix(-22.825,15.3611,15.3611,22.825,402.578,100.417)">
<path d="M0.491,-0.312L0.551,-0.312L-0.203,0.195L-0.23,0.173L0.491,-0.312Z" style="fill:url(#_Linear24);fill-rule:nonzero;"/>
</g>
<g transform="matrix(8.00852,-5.22712,-5.22712,-8.00852,397.106,101.394)">
<path d="M-1.057,0.65L-0.89,0.65L1.312,2.599L1.312,2.745L-1.057,0.65Z" style="fill:url(#_Linear25);fill-rule:nonzero;"/>
</g>
<g transform="matrix(16.6715,5.4163,5.4163,-16.6715,416.838,124.474)">
<path d="M0.181,0.013C0.251,0.227 0.254,0.412 0.254,0.412L0.181,2.848C0.181,2.848 0.177,3.047 0.11,3.197L0.181,0.013Z" style="fill:url(#_Linear26);fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,425.513,134.934)">
<path d="M0,-1.973L-0.937,-1.973L-0.937,-2.551L1.625,-2.551L1.625,-1.973L0.688,-1.973L0.688,0.578L0,0.578L0,-1.973Z" style="fill-rule:nonzero;"/>
</g>
<g transform="matrix(2,0,0,2,429.484,136.089)">
<path d="M0,-3.129L0.968,-3.129L1.7,-0.977L1.708,-0.977L2.4,-3.129L3.368,-3.129L3.368,0L2.724,0L2.724,-2.217L2.716,-2.217L1.949,0L1.419,0L0.653,-2.195L0.644,-2.195L0.644,0L0,0L0,-3.129Z" style="fill-rule:nonzero;"/>
</g>
<defs>
<linearGradient id="_Linear1" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1,0,0,-1,0,1.66647)">
<stop offset="0" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
<stop offset="0.4" style="stop-color:rgb(128,130,133);stop-opacity:1"/>
<stop offset="0.59" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
<stop offset="0.8" style="stop-color:rgb(128,130,133);stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear2" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1,0,0,-1,0,2.82765)">
<stop offset="0" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
<stop offset="0.2" style="stop-color:rgb(128,130,133);stop-opacity:1"/>
<stop offset="0.41" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
<stop offset="0.6" style="stop-color:rgb(128,130,133);stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(199,200,202);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear3" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.759371,0.650658,0.650658,-0.759371,0.0981872,-0.265497)">
<stop offset="0" style="stop-color:black;stop-opacity:1"/>
<stop offset="0.06" style="stop-color:rgb(48,47,48);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear4" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.75471,0.656059,0.656059,-0.75471,0.0715383,-0.191338)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(63,62,64);stop-opacity:1"/>
<stop offset="0.97" style="stop-color:rgb(29,29,30);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear5" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1,0,0,-1,0,0.0494901)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(92,93,96);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear6" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.572465,-0.819929,-0.819929,0.572465,0.355757,0.185502)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(121,122,125);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear7" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.224628,-0.974444,-0.974444,-0.224628,0.174882,0.219782)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(65,64,66);stop-opacity:1"/>
<stop offset="0.97" style="stop-color:rgb(31,31,32);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear8" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-1,0,-0,1,0.321511,0)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(65,64,66);stop-opacity:1"/>
<stop offset="0.97" style="stop-color:rgb(31,31,32);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear9" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.236744,-0.971572,-0.971572,-0.236744,0.167224,0.212865)">
<stop offset="0" style="stop-color:black;stop-opacity:1"/>
<stop offset="0.13" style="stop-color:rgb(57,56,58);stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(177,179,182);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear10" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.251994,-0.967729,-0.967729,-0.251994,1.84203,2.38311)">
<stop offset="0" style="stop-color:rgb(167,169,172);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear11" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.279481,-0.960151,-0.960151,-0.279481,1.63512,2.17893)">
<stop offset="0" style="stop-color:rgb(167,169,172);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear12" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.283676,-0.95892,-0.95892,-0.283676,1.6368,2.19113)">
<stop offset="0" style="stop-color:rgb(167,169,172);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear13" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.286057,-0.958213,-0.958213,-0.286057,1.58882,2.13242)">
<stop offset="0" style="stop-color:rgb(167,169,172);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear14" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.603761,-0.797166,-0.797166,0.603761,1.32591,0.659057)">
<stop offset="0" style="stop-color:rgb(167,169,172);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear15" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.268934,-0.963159,-0.963159,-0.268934,0.166723,0.219652)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(65,64,66);stop-opacity:1"/>
<stop offset="0.97" style="stop-color:rgb(31,31,32);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear16" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.495847,-0.86841,-0.86841,0.495847,0.279558,0.162297)">
<stop offset="0" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear17" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1,0,0,-1,0,0.107404)">
<stop offset="0" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="0.01" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(254,254,254);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear18" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(1,0,0,-1,0,0.134862)">
<stop offset="0" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="0.01" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="0.91" style="stop-color:rgb(254,254,254);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear19" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.591626,-0.806212,-0.806212,0.591626,1.59651,0.808685)">
<stop offset="0" style="stop-color:rgb(138,140,142);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear20" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.58426,-0.811566,-0.811566,0.58426,0.262697,0.134571)">
<stop offset="0" style="stop-color:white;stop-opacity:1"/>
<stop offset="1" style="stop-color:rgb(121,122,125);stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear21" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.822233,0.56915,0.56915,0.822233,-0.661936,0.206747)">
<stop offset="0" style="stop-color:rgb(138,140,142);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear22" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-1,0,-0,1,0.321598,0)">
<stop offset="0" style="stop-color:rgb(138,140,142);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear23" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.542062,-0.840339,-0.840339,0.542062,0.309316,0.16856)">
<stop offset="0" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear24" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(0.82962,-0.558328,-0.558328,-0.82962,-0.0114112,-0.037394)">
<stop offset="0" style="stop-color:rgb(88,89,91);stop-opacity:1"/>
<stop offset="1" style="stop-color:white;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear25" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.837411,0.546574,0.546574,0.837411,-0.620869,0.18469)">
<stop offset="0" style="stop-color:rgb(138,140,142);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
<linearGradient id="_Linear26" x1="0" y1="0" x2="1" y2="0" gradientUnits="userSpaceOnUse" gradientTransform="matrix(-0.951066,-0.308987,-0.308987,0.951066,0.796796,0.126187)">
<stop offset="0" style="stop-color:rgb(138,140,142);stop-opacity:1"/>
<stop offset="1" style="stop-color:black;stop-opacity:1"/>
</linearGradient>
</defs>
</svg>`,Rt=`<svg version="1.1" id="Speed" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px"
	 viewBox="0 0 1514.34131 240.60049" style="enable-background:new 0 0 1514.34131 240.60049;" xml:space="preserve">
<pattern  x="2591.23584" y="-2653.57129" width="69" height="69.00002" patternUnits="userSpaceOnUse" id="Unnamed_Pattern" viewBox="2.125 -70.8965 69 69.00002" style="overflow:visible;">
<g>
<rect x="2.125" y="-70.8965" style="fill:none;" width="69" height="69.00002"/>
<rect x="2.125" y="-70.8965" style="fill:#F5BB60;" width="69" height="69.00002"/>
<g>
<path style="fill:#FFFFFF;" d="M61.7725-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
				c-0.1689,0.0577-0.0097,0.2266-0.0151,0.3497c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2216-0.0791,0.1274-0.33691,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.33891-0.2627,0.376-0.4599c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.06451-0.1865
				c-0.0219-0.1143,0.00201-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1055-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0992,0.2764-0.0792,0.3623
				c-0.1689,0.0577-0.0097,0.2266-0.0151,0.3497c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.439-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
				C46-70.915,46.1592-70.7461,46.1538-70.623c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7725-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
				c-0.1689,0.0577-0.0097,0.2266-0.0151,0.3497c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2216-0.0791,0.1274-0.33691,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1055-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0992,0.2764-0.0792,0.3623
				c-0.1689,0.0577-0.0097,0.2266-0.0151,0.3497c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.439-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
				C23-70.915,23.1592-70.7461,23.1538-70.623c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.7725-71.6533c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
				c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
				c-0.1689,0.0577-0.0097,0.2266-0.0151,0.3497c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.2216-0.0791,0.1274-0.33691,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.06931,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207
				c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
				c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498
				c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207
				c-0.1704,0.08791-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
				c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.10547-71.6533c0.01758,0.0722,0.00732,0.1269-0.02588,0.1904
				c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
				C7.6665-70.915,7.82568-70.7461,7.82031-70.623c-0.00244,0.0498-0.04052,0.1054-0.04492,0.1611
				c-0.00976,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.41309,0.43506,0.5439
				c0.18994,0.1485,0.36475,0.5723,0.6084,0.6309c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
				c0.18017-0.0429,0.39746,0.0098,0.57131-0.0527c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502
				c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.06931,0.3389-0.2627,0.376-0.4599
				c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
				c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2237,0.0005-0.337
				c-0.0029-0.2001,0.0166-0.37891-0.0781-0.5498c-0.3799-0.6875-1.23632-0.9287-1.9746-0.789
				c-0.17969,0.0342-0.28662,0.12601-0.4419,0.207c-0.17041,0.08791-0.13867,0.166-0.31836,0.2236
				c-0.08105,0.0264-0.21582,0.1241-0.21484,0.2237c0.00146,0.1152,0.00488,0.0508,0.01172,0.1689
				c-0.02051,0.0108-0.02149-0.0049-0.03028-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.43896-71.6533c0.01758,0.0722,0.00781,0.1269-0.02588,0.1904
				c-0.05225,0.1006-0.11279,0.0625-0.16504,0.1279c-0.05078,0.0625-0.09912,0.2764-0.0791,0.3623
				C0-70.915,0.15869-70.7461,0.15381-70.623c-0.00244,0.0498-0.04053,0.1054-0.04492,0.1611
				c-0.01025,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.41309,0.43506,0.5439
				c0.18994,0.1485,0.36475,0.5723,0.60839,0.6309c0.17725,0.042,0.38379-0.1045,0.54297-0.1426
				c0.18018-0.0429,0.39746,0.0098,0.57129-0.0527c0.22168-0.0791,0.12744-0.33691,0.28809-0.4502
				c0.10449-0.0742,0.28711-0.0098,0.40625-0.0508c0.19971-0.0703,0.33935-0.2627,0.37598-0.4599
				c0.01562-0.0821,0.00976-0.1446,0.03857-0.2207c0.03809-0.1026,0.11133-0.1602,0.09033-0.293
				c-0.00976-0.0615-0.05127-0.1201-0.06445-0.1865c-0.02149-0.1143,0.00195-0.2237,0.00049-0.337
				c-0.00293-0.2001,0.0166-0.37891-0.07813-0.5498c-0.37988-0.6875-1.23633-0.9287-1.97461-0.789
				C1.2373-72.415,1.13037-72.3232,0.9751-72.2422c-0.17041,0.08791-0.13867,0.166-0.31836,0.2236
				c-0.08105,0.0264-0.21533,0.1241-0.21484,0.2237c0.00195,0.1152,0.00488,0.0508,0.01172,0.1689
				c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-71.6533c0.01749,0.0722,0.0078,0.1269-0.0259,0.1904
				c-0.0523,0.1006-0.1128,0.0625-0.1651,0.1279c-0.0507,0.0625-0.0991,0.2764-0.0791,0.3623
				C69-70.915,69.1587-70.7461,69.1538-70.623c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
				c-0.0103,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.41309,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
				c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
				c0.22169-0.0791,0.1274-0.33691,0.28809-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
				c0.1997-0.0703,0.3394-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207c0.038-0.1026,0.11131-0.1602,0.0903-0.293
				c-0.0098-0.0615-0.0513-0.1201-0.0645-0.1865c-0.0214-0.1143,0.002-0.2237,0.0005-0.337
				c-0.00291-0.2001,0.01659-0.37891-0.0781-0.5498c-0.3799-0.6875-1.23631-0.9287-1.9746-0.789
				c-0.1797,0.0342-0.2866,0.12601-0.4419,0.207c-0.17039,0.08791-0.13869,0.166-0.3184,0.2236
				c-0.081,0.0264-0.2153,0.1241-0.2148,0.2237c0.0019,0.1152,0.0049,0.0508,0.0117,0.1689
				c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
</g>
<path style="fill:#FFFFFF;" d="M0.49512-71.6533c0.01758,0.0722,0.00781,0.1269-0.02588,0.1904
			c-0.05225,0.1006-0.11279,0.0625-0.16504,0.1279c-0.05078,0.0625-0.09912,0.2764-0.0791,0.3623
			c-0.16895,0.0577-0.01025,0.2266-0.01514,0.3497c-0.00244,0.0498-0.04053,0.1054-0.04492,0.1611
			c-0.01025,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.41309,0.43506,0.5439
			c0.18994,0.1485,0.36474,0.5723,0.6084,0.6309c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
			c0.18017-0.0429,0.39746,0.0098,0.57129-0.0527c0.22167-0.0791,0.12744-0.33691,0.28808-0.4502
			c0.10449-0.0742,0.28711-0.0098,0.40625-0.0508c0.19971-0.0703,0.33936-0.2627,0.37598-0.4599
			c0.01562-0.0821,0.00976-0.1446,0.03857-0.2207c0.03809-0.1026,0.11133-0.1602,0.09033-0.293
			c-0.00976-0.0615-0.05127-0.1201-0.06445-0.1865c-0.02148-0.1143,0.00195-0.2237,0.00049-0.337
			c-0.00293-0.2001,0.0166-0.37891-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.789
			c-0.17968,0.0342-0.28662,0.12601-0.44189,0.207c-0.17041,0.08791-0.13867,0.166-0.31836,0.2236
			c-0.08105,0.0264-0.21533,0.1241-0.21484,0.2237C0.5-71.6797,0.50293-71.7441,0.50977-71.626
			c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
<g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-64.001c0.01749,0.0723,0.00729,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0097,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.0419,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0097,0.4062-0.0507
					c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.03851-0.1025,0.11131-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23631-0.9287-1.9746-0.7891
					c-0.1797,0.03419-0.2866,0.126-0.4419,0.2071c-0.17039,0.0878-0.13869,0.166-0.3184,0.22359
					c-0.081,0.02641-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-64.001c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.0419,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498
					c-0.37991-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.03419-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0878-0.1387,0.166-0.3184,0.22359c-0.0811,0.02641-0.2158,0.124-0.2148,0.2236
					c0.0014,0.1153,0.0048,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-64.001c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.0419,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1045-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.03419-0.2866,0.126-0.4419,0.2071c-0.1704,0.0878-0.1387,0.166-0.3184,0.22359
					c-0.081,0.02641-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-64.001c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.0419,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.03419-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0878-0.1387,0.166-0.3184,0.22359c-0.0811,0.02641-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-64.001c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.0419,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.03419-0.2866,0.126-0.4419,0.2071c-0.1704,0.0878-0.1387,0.166-0.3184,0.22359
					c-0.081,0.02641-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-64.001c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.0419,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.03419-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0878-0.1387,0.166-0.3184,0.22359c-0.0811,0.02641-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-64.001c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0528,0.1005-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.0419,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.03419-0.2866,0.126-0.4419,0.2071c-0.1704,0.0878-0.1387,0.166-0.3184,0.22359
					c-0.081,0.02641-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-64.001c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1005-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.0419,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.03419-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0878-0.1387,0.166-0.3184,0.22359c-0.0811,0.02641-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-64.001c0.01758,0.0723,0.00733,0.127-0.02588,0.1905
					c-0.05273,0.1005-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16894,0.0576-0.00928,0.2265-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1055-0.04493,0.1611
					c-0.00976,0.1192,0.01709,0.2657,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36475,0.5723,0.6084,0.6309c0.17725,0.0419,0.38379-0.1045,0.54297-0.1426
					c0.18018-0.043,0.39746,0.0097,0.57132-0.0528c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23633-0.9287-1.97461-0.7891c-0.17969,0.03419-0.28662,0.126-0.4419,0.2071
					c-0.17041,0.0878-0.13867,0.166-0.31835,0.22359c-0.08106,0.02641-0.21583,0.124-0.21485,0.2236
					c0.00147,0.1153,0.00488,0.0508,0.01172,0.169c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-64.001c0.01758,0.0723,0.00732,0.127-0.02588,0.1905
					C0.4165-63.71,0.35693-63.748,0.3042-63.6826c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16895,0.0576-0.00977,0.2265-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1055-0.04492,0.1611
					c-0.00977,0.1192,0.01709,0.2657,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36474,0.5723,0.6084,0.6309c0.17724,0.0419,0.38379-0.1045,0.54297-0.1426
					c0.18017-0.043,0.39746,0.0097,0.57129-0.0528c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0097,0.40625-0.0507c0.19971-0.0694,0.33887-0.2627,0.37598-0.46
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1025,0.11133-0.1602,0.09033-0.293
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1143,0.00195-0.2236,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.7891
					c-0.17968,0.03419-0.28662,0.126-0.44189,0.2071c-0.17041,0.0878-0.13867,0.166-0.31836,0.22359
					c-0.08105,0.02641-0.21582,0.124-0.21484,0.2236c0.00146,0.1153,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-56.3477c0.01749,0.0723,0.00729,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0097,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3702c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527
					c0.22169-0.0791,0.1274-0.337,0.28809-0.4502c0.1045-0.0743,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.03851-0.1025,0.11131-0.1601,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369
					c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23631-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071c-0.17039,0.0879-0.13869,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-56.3477c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3702c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.337,0.2881-0.4502
					c0.1045-0.0743,0.2871-0.0098,0.4063-0.0508c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498
					c-0.37991-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0014,0.1153,0.0048,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-56.3477c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3702c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.337,0.2881-0.4502
					c0.1045-0.0743,0.2871-0.0098,0.4062-0.0508c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-56.3477c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3702c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.337,0.2881-0.4502
					c0.1045-0.0743,0.2871-0.0098,0.4063-0.0508c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-56.3477c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3702c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.337,0.2881-0.4502
					c0.1044-0.0743,0.2871-0.0098,0.4062-0.0508c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-56.3477c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3702c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.337,0.2881-0.4502
					c0.1045-0.0743,0.2871-0.0098,0.4063-0.0508c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-56.3477c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2657,0.0679,0.3702c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1484,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.337,0.2881-0.4502
					c0.1044-0.0743,0.2871-0.0098,0.4062-0.0508c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-56.3477c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2657,0.0679,0.3702c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1484,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.337,0.2881-0.4502
					c0.1045-0.0743,0.2871-0.0098,0.4063-0.0508c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-56.3477c0.01758,0.0723,0.00733,0.127-0.02588,0.1905
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16894,0.0576-0.00928,0.2266-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1055-0.04493,0.1611
					c-0.00976,0.1192,0.01709,0.2657,0.06787,0.3702c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					c0.18994,0.1484,0.36475,0.5723,0.6084,0.6309c0.17725,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18018-0.043,0.39746,0.0098,0.57132-0.0527c0.2216-0.0791,0.1274-0.337,0.2881-0.4502
					c0.1044-0.0743,0.2871-0.0098,0.4062-0.0508c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23633-0.9287-1.97461-0.7891c-0.17969,0.0342-0.28662,0.126-0.4419,0.2071
					c-0.17041,0.0879-0.13867,0.166-0.31835,0.2236c-0.08106,0.0264-0.21583,0.124-0.21485,0.2236
					c0.00147,0.1153,0.00488,0.0508,0.01172,0.169c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-56.3477c0.01758,0.0723,0.00732,0.127-0.02588,0.1905
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16895,0.0576-0.00977,0.2266-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1055-0.04492,0.1611
					c-0.00977,0.1192,0.01709,0.2657,0.06787,0.3702c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					c0.18994,0.1484,0.36474,0.5723,0.6084,0.6309c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18017-0.043,0.39746,0.0098,0.57129-0.0527c0.22167-0.0791,0.12744-0.337,0.28808-0.4502
					c0.10449-0.0743,0.28711-0.0098,0.40625-0.0508c0.19971-0.0694,0.33887-0.2627,0.37598-0.46
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1025,0.11133-0.1601,0.09033-0.293
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1142,0.00195-0.2236,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.7891
					c-0.17968,0.0342-0.28662,0.126-0.44189,0.2071c-0.17041,0.0879-0.13867,0.166-0.31836,0.2236
					c-0.08105,0.0264-0.21582,0.124-0.21484,0.2236c0.00146,0.1153,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-48.6953c0.01749,0.0723,0.00729,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3624
					C69-47.957,69.1592-47.7881,69.1538-47.665c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
					c0.03851-0.1026,0.11131-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.3369c-0.00291-0.2002,0.01659-0.379-0.0781-0.5498
					c-0.3799-0.6875-1.23631-0.9288-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.17039,0.0879-0.13869,0.166-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-48.6953c0.0176,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.4599
					c0.0157-0.0821,0.0098-0.1446,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2237,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.379-0.07809-0.5498c-0.37991-0.6875-1.2364-0.9288-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.166-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2148,0.2236c0.0014,0.1152,0.0048,0.0508,0.0117,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-48.6953c0.0175,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0098-0.1446,0.0386-0.2207
					c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.3369c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9288-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-48.6953c0.0176,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.4599
					c0.0157-0.0821,0.0098-0.1446,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2237,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9288-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.166-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-48.6953c0.0175,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207
					c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.3369c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9288-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-48.6953c0.0176,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.4599
					c0.0157-0.0821,0.0098-0.1446,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2237,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9288-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.166-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-48.6953c0.0175,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.4599c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207
					c0.0385-0.1026,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.3369c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9288-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-48.6953c0.0176,0.0723,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3624
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.4599
					c0.0157-0.0821,0.0098-0.1446,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2237,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9288-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.166-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-48.6953c0.01758,0.0723,0.00733,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3624
					C7.7168-47.957,7.87646-47.7881,7.87061-47.665c-0.00245,0.0498-0.04053,0.1054-0.04493,0.1611
					c-0.00976,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36475,0.5722,0.6084,0.6308c0.17725,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18018-0.0429,0.39746,0.0098,0.57132-0.0527c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.4599
					c0.0156-0.0821,0.0097-0.1446,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2237,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.379-0.0781-0.5498c-0.3799-0.6875-1.23633-0.9288-1.97461-0.7891
					c-0.17969,0.0342-0.28662,0.126-0.4419,0.207c-0.17041,0.0879-0.13867,0.166-0.31835,0.2237
					c-0.08106,0.0263-0.21583,0.124-0.21485,0.2236c0.00147,0.1152,0.00488,0.0508,0.01172,0.1689
					c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-48.6953c0.01758,0.0723,0.00732,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3624
					c-0.16895,0.0576-0.00977,0.2265-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1054-0.04492,0.1611
					c-0.00977,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36474,0.5722,0.6084,0.6308c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18017-0.0429,0.39746,0.0098,0.57129-0.0527c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0098,0.40625-0.0508c0.19971-0.0693,0.33887-0.2627,0.37598-0.4599
					c0.01562-0.0821,0.00976-0.1446,0.03857-0.2207c0.03858-0.1026,0.11133-0.1602,0.09033-0.293
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1143,0.00195-0.2237,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.379-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9288-1.97461-0.7891
					c-0.17968,0.0342-0.28662,0.126-0.44189,0.207c-0.17041,0.0879-0.13867,0.166-0.31836,0.2237
					c-0.08105,0.0263-0.21582,0.124-0.21484,0.2236c0.00146,0.1152,0.00488,0.0508,0.01172,0.1689
					c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-41.042c0.01749,0.0723,0.00729,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0097,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0097,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2626,0.376-0.4599c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.03851-0.1026,0.11131-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23631-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.17039,0.0879-0.13869,0.1661-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-41.042c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0508c0.1997-0.0693,0.3388-0.2626,0.3759-0.4599
					c0.0157-0.082,0.0098-0.1445,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498c-0.37991-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2148,0.2236c0.0014,0.1152,0.0048,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-41.042c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4062-0.0508c0.1997-0.0693,0.3389-0.2626,0.376-0.4599
					c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.207c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.081,0.0263-0.2158,0.124-0.2148,0.2236c0.0015,0.1152,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-41.042c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0508c0.1997-0.0693,0.3388-0.2626,0.3759-0.4599
					c0.0157-0.082,0.0098-0.1445,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-41.042c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0508c0.1997-0.0693,0.3389-0.2626,0.376-0.4599
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.207c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.081,0.0263-0.2158,0.124-0.2148,0.2236c0.0015,0.1152,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-41.042c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0508c0.1997-0.0693,0.3388-0.2626,0.3759-0.4599
					c0.0157-0.082,0.0098-0.1445,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-41.042c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1054-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1045,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0508c0.1997-0.0693,0.3389-0.2626,0.376-0.4599
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.207c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.081,0.0263-0.2158,0.124-0.2148,0.2236c0.0015,0.1152,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-41.042c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1054-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1045,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0508c0.1997-0.0693,0.3388-0.2626,0.3759-0.4599
					c0.0157-0.082,0.0098-0.1445,0.0386-0.2207c0.0386-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.207c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237
					c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236c0.0015,0.1152,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-41.042c0.01758,0.0723,0.00733,0.127-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.128c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16894,0.0576-0.00928,0.2265-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1054-0.04493,0.1611
					c-0.00976,0.1192,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36475,0.5722,0.6084,0.6308c0.17725,0.042,0.38379-0.1045,0.54297-0.1425
					c0.18018-0.043,0.39746,0.0097,0.57132-0.0528c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0508c0.1997-0.0693,0.3389-0.2626,0.376-0.4599
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1026,0.1113-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23633-0.9287-1.97461-0.7891
					c-0.17969,0.0342-0.28662,0.126-0.4419,0.207c-0.17041,0.0879-0.13867,0.1661-0.31835,0.2237
					c-0.08106,0.0263-0.21583,0.124-0.21485,0.2236c0.00147,0.1152,0.00488,0.0508,0.01172,0.169
					C8.1499-41.0039,8.14893-41.0195,8.14014-41.04"/>
<path style="fill:#FFFFFF;" d="M0.49512-41.042c0.01758,0.0723,0.00732,0.127-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.128c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16895,0.0576-0.00977,0.2265-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1054-0.04492,0.1611
					c-0.00977,0.1192,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36474,0.5722,0.6084,0.6308c0.17724,0.042,0.38379-0.1045,0.54297-0.1425
					c0.18017-0.043,0.39746,0.0097,0.57129-0.0528c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0097,0.40625-0.0508c0.19971-0.0693,0.33887-0.2626,0.37598-0.4599
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1026,0.11133-0.1602,0.09033-0.293
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1143,0.00195-0.2236,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.7891
					c-0.17968,0.0342-0.28662,0.126-0.44189,0.207c-0.17041,0.0879-0.13867,0.1661-0.31836,0.2237
					c-0.08105,0.0263-0.21582,0.124-0.21484,0.2236c0.00146,0.1152,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-33.3896c0.01749,0.0722,0.00729,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0097,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.03851-0.1025,0.11131-0.1601,0.0903-0.2929c-0.0098-0.0616-0.0518-0.1202-0.0645-0.1866
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23631-0.9287-1.9746-0.789c-0.1797,0.0341-0.2866,0.1259-0.4419,0.207
					c-0.17039,0.0879-0.13869,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-33.3896c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0616-0.0517-0.1202-0.0644-0.1866
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498
					c-0.37991-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0341-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0014,0.1153,0.0048,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-33.3896c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0098-0.0616-0.0518-0.1202-0.0645-0.1866
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0341-0.2866,0.1259-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-33.3896c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0616-0.0517-0.1202-0.0644-0.1866
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0341-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-33.3896c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0098-0.0616-0.0518-0.1202-0.0645-0.1866
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0341-0.2866,0.1259-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-33.3896c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0616-0.0517-0.1202-0.0644-0.1866
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0341-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-33.3896c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.043,0.3974,0.0098,0.5713-0.0527c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0098-0.0616-0.0518-0.1202-0.0645-0.1866
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789c-0.1797,0.0341-0.2866,0.1259-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-33.3896c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.043,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0616-0.0517-0.1202-0.0644-0.1866
					c-0.022-0.1142,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0341-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1153,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-33.3896c0.01758,0.0722,0.00733,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16894,0.0576-0.00928,0.2266-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1055-0.04493,0.1612
					c-0.00976,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					c0.18994,0.1485,0.36475,0.5723,0.6084,0.6309c0.17725,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18018-0.043,0.39746,0.0098,0.57132-0.0527c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0098-0.0616-0.0518-0.1202-0.0645-0.1866
					c-0.0219-0.1142,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23633-0.9287-1.97461-0.789c-0.17969,0.0341-0.28662,0.1259-0.4419,0.207
					c-0.17041,0.0879-0.13867,0.166-0.31835,0.2236c-0.08106,0.0264-0.21583,0.124-0.21485,0.2236
					c0.00147,0.1153,0.00488,0.0508,0.01172,0.169c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-33.3896c0.01758,0.0722,0.00732,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16895,0.0576-0.00977,0.2266-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1055-0.04492,0.1612
					c-0.00977,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					c0.18994,0.1485,0.36474,0.5723,0.6084,0.6309c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18017-0.043,0.39746,0.0098,0.57129-0.0527c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0098,0.40625-0.0508c0.19971-0.0693,0.33887-0.2627,0.37598-0.46
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1025,0.11133-0.1601,0.09033-0.2929
					c-0.00976-0.0616-0.05175-0.1202-0.06445-0.1866c-0.02197-0.1142,0.00195-0.2236,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.789
					c-0.17968,0.0341-0.28662,0.1259-0.44189,0.207c-0.17041,0.0879-0.13867,0.166-0.31836,0.2236
					c-0.08105,0.0264-0.21582,0.124-0.21484,0.2236c0.00146,0.1153,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-25.7363c0.01749,0.0722,0.00729,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					C69-24.998,69.1592-24.8291,69.1538-24.7061c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508
					c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.03851-0.1025,0.11131-0.1601,0.0903-0.2929c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23631-0.9287-1.9746-0.789c-0.1797,0.0342-0.2866,0.1259-0.4419,0.207
					c-0.17039,0.0879-0.13869,0.166-0.3184,0.2236c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-25.7363c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2237,0.0005-0.337c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498
					c-0.37991-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0342-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.1241-0.2148,0.2237
					c0.0014,0.1152,0.0048,0.0508,0.0117,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-25.7363c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1045-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2237,0.0005-0.337
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789
					c-0.1797,0.0342-0.2866,0.1259-0.4419,0.207c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-25.7363c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2237,0.0005-0.337c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0342-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.1241-0.2149,0.2237
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-25.7363c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2237,0.0005-0.337
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789
					c-0.1797,0.0342-0.2866,0.1259-0.4419,0.207c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-25.7363c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2237,0.0005-0.337c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0342-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.1241-0.2149,0.2237
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-25.7363c0.0175,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0092,0.2266-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1612
					c-0.0098,0.1191,0.0171,0.2656,0.0679,0.3701c0.0971,0.1982,0.268,0.4131,0.435,0.5439c0.19,0.1485,0.3648,0.5723,0.6084,0.6309
					c0.1773,0.042,0.3838-0.1045,0.543-0.1426c0.1802-0.0429,0.3974,0.0098,0.5713-0.0527
					c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46
					c0.0156-0.082,0.0097-0.1445,0.0386-0.2207c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2237,0.0005-0.337
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.789
					c-0.1797,0.0342-0.2866,0.1259-0.4419,0.207c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.1241-0.2148,0.2237c0.0015,0.1152,0.0049,0.0508,0.0117,0.1689
					c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-25.7363c0.0176,0.0722,0.0073,0.1269-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.2764-0.0791,0.3623
					c-0.1689,0.0577-0.0093,0.2266-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1612
					c-0.0097,0.1191,0.0171,0.2656,0.0679,0.3701c0.0972,0.1982,0.2681,0.4131,0.4351,0.5439
					c0.1899,0.1485,0.3647,0.5723,0.6084,0.6309c0.1772,0.042,0.3838-0.1045,0.5429-0.1426
					c0.1802-0.0429,0.3975,0.0098,0.5713-0.0527c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0098,0.4063-0.0508c0.1997-0.0693,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2237,0.0005-0.337c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.789c-0.1796,0.0342-0.2866,0.1259-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236c-0.0811,0.0264-0.2158,0.1241-0.2149,0.2237
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.1689c-0.0205,0.0108-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-25.7363c0.01758,0.0722,0.00733,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16894,0.0577-0.00928,0.2266-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1055-0.04493,0.1612
					c-0.00976,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					C8.51855-23.4824,8.69336-23.0586,8.93701-23c0.17725,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18018-0.0429,0.39746,0.0098,0.57132-0.0527c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0098,0.4062-0.0508c0.1997-0.0693,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1601,0.0903-0.2929c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2237,0.0005-0.337c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23633-0.9287-1.97461-0.789c-0.17969,0.0342-0.28662,0.1259-0.4419,0.207
					c-0.17041,0.0879-0.13867,0.166-0.31835,0.2236c-0.08106,0.0264-0.21583,0.1241-0.21485,0.2237
					c0.00147,0.1152,0.00488,0.0508,0.01172,0.1689c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-25.7363c0.01758,0.0722,0.00732,0.1269-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279c-0.05029,0.0625-0.09912,0.2764-0.0791,0.3623
					c-0.16895,0.0577-0.00977,0.2266-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1055-0.04492,0.1612
					c-0.00977,0.1191,0.01709,0.2656,0.06787,0.3701c0.09717,0.1982,0.26807,0.4131,0.43506,0.5439
					C0.85791-23.4824,1.03271-23.0586,1.27637-23c0.17724,0.042,0.38379-0.1045,0.54297-0.1426
					c0.18017-0.0429,0.39746,0.0098,0.57129-0.0527c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0098,0.40625-0.0508c0.19971-0.0693,0.33887-0.2627,0.37598-0.46
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1025,0.11133-0.1601,0.09033-0.2929
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1143,0.00195-0.2237,0.00049-0.337
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.789
					c-0.17968,0.0342-0.28662,0.1259-0.44189,0.207c-0.17041,0.0879-0.13867,0.166-0.31836,0.2236
					c-0.08105,0.0264-0.21582,0.1241-0.21484,0.2237c0.00146,0.1152,0.00488,0.0508,0.01172,0.1689
					c-0.02051,0.0108-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-18.084c0.01749,0.0723,0.00729,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0097,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1044,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528
					c0.22169-0.0791,0.1274-0.3369,0.28809-0.4502c0.1045-0.0742,0.2871-0.0097,0.4062-0.0507
					c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207c0.03851-0.1025,0.11131-0.1602,0.0903-0.293
					c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369
					c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23631-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.207c-0.17039,0.0879-0.13869,0.1661-0.3184,0.2237
					c-0.081,0.0263-0.2158,0.124-0.2148,0.2236c0.0015,0.1152,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-18.084c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1044,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498
					c-0.37991-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237c-0.0811,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0014,0.1152,0.0048,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-18.084c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1044,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-18.084c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1044,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-18.084c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1044,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-18.084c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1044,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-18.084c0.0175,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.128c-0.0502,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0092,0.2265-0.0151,0.3496c-0.0024,0.0498-0.0405,0.1055-0.0449,0.1611
					c-0.0098,0.1192,0.0171,0.2656,0.0679,0.3701c0.0971,0.1983,0.268,0.4131,0.435,0.544c0.19,0.1484,0.3648,0.5722,0.6084,0.6308
					c0.1773,0.042,0.3838-0.1044,0.543-0.1425c0.1802-0.043,0.3974,0.0097,0.5713-0.0528c0.2217-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891c-0.1797,0.0342-0.2866,0.126-0.4419,0.207
					c-0.1704,0.0879-0.1387,0.1661-0.3184,0.2237c-0.081,0.0263-0.2158,0.124-0.2148,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0117,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-18.084c0.0176,0.0723,0.0073,0.127-0.0259,0.1904
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.128c-0.0503,0.0625-0.0991,0.2763-0.0791,0.3623
					c-0.1689,0.0576-0.0093,0.2265-0.0151,0.3496c-0.0025,0.0498-0.0406,0.1055-0.045,0.1611
					c-0.0097,0.1192,0.0171,0.2656,0.0679,0.3701c0.0972,0.1983,0.2681,0.4131,0.4351,0.544
					c0.1899,0.1484,0.3647,0.5722,0.6084,0.6308c0.1772,0.042,0.3838-0.1044,0.5429-0.1425
					c0.1802-0.043,0.3975,0.0097,0.5713-0.0528c0.2217-0.0791,0.1275-0.3369,0.2881-0.4502
					c0.1045-0.0742,0.2871-0.0097,0.4063-0.0507c0.1997-0.0694,0.3388-0.2627,0.3759-0.46c0.0157-0.082,0.0098-0.1445,0.0386-0.2207
					c0.0386-0.1025,0.1113-0.1602,0.0903-0.293c-0.0097-0.0615-0.0517-0.1201-0.0644-0.1865
					c-0.022-0.1143,0.0019-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891c-0.1796,0.0342-0.2866,0.126-0.4418,0.207
					c-0.1705,0.0879-0.1387,0.1661-0.3184,0.2237c-0.0811,0.0263-0.2158,0.124-0.2149,0.2236
					c0.0015,0.1152,0.0049,0.0508,0.0118,0.169c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-18.084c0.01758,0.0723,0.00733,0.127-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.128c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16894,0.0576-0.00928,0.2265-0.01513,0.3496c-0.00245,0.0498-0.04053,0.1055-0.04493,0.1611
					c-0.00976,0.1192,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36475,0.5722,0.6084,0.6308c0.17725,0.042,0.38379-0.1044,0.54297-0.1425
					c0.18018-0.043,0.39746,0.0097,0.57132-0.0528c0.2216-0.0791,0.1274-0.3369,0.2881-0.4502
					c0.1044-0.0742,0.2871-0.0097,0.4062-0.0507c0.1997-0.0694,0.3389-0.2627,0.376-0.46c0.0156-0.082,0.0097-0.1445,0.0386-0.2207
					c0.0385-0.1025,0.1113-0.1602,0.0903-0.293c-0.0098-0.0615-0.0518-0.1201-0.0645-0.1865
					c-0.0219-0.1143,0.002-0.2236,0.0005-0.3369c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498
					c-0.3799-0.6875-1.23633-0.9287-1.97461-0.7891c-0.17969,0.0342-0.28662,0.126-0.4419,0.207
					c-0.17041,0.0879-0.13867,0.1661-0.31835,0.2237c-0.08106,0.0263-0.21583,0.124-0.21485,0.2236
					c0.00147,0.1152,0.00488,0.0508,0.01172,0.169c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-18.084c0.01758,0.0723,0.00732,0.127-0.02588,0.1904
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.128c-0.05029,0.0625-0.09912,0.2763-0.0791,0.3623
					c-0.16895,0.0576-0.00977,0.2265-0.01514,0.3496c-0.00244,0.0498-0.04053,0.1055-0.04492,0.1611
					c-0.00977,0.1192,0.01709,0.2656,0.06787,0.3701c0.09717,0.1983,0.26807,0.4131,0.43506,0.544
					c0.18994,0.1484,0.36474,0.5722,0.6084,0.6308c0.17724,0.042,0.38379-0.1044,0.54297-0.1425
					c0.18017-0.043,0.39746,0.0097,0.57129-0.0528c0.22167-0.0791,0.12744-0.3369,0.28808-0.4502
					c0.10449-0.0742,0.28711-0.0097,0.40625-0.0507c0.19971-0.0694,0.33887-0.2627,0.37598-0.46
					c0.01562-0.082,0.00976-0.1445,0.03857-0.2207c0.03858-0.1025,0.11133-0.1602,0.09033-0.293
					c-0.00976-0.0615-0.05175-0.1201-0.06445-0.1865c-0.02197-0.1143,0.00195-0.2236,0.00049-0.3369
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.7891
					c-0.17968,0.0342-0.28662,0.126-0.44189,0.207c-0.17041,0.0879-0.13867,0.1661-0.31836,0.2237
					c-0.08105,0.0263-0.21582,0.124-0.21484,0.2236c0.00146,0.1152,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-10.4307c0.01749,0.0723,0.00729,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.27636-0.0791,0.3623
					C69-9.69238,69.1592-9.52344,69.1538-9.40039c-0.0024,0.0498-0.0405,0.10547-0.0449,0.16113
					c-0.0098,0.11914,0.0171,0.26563,0.0679,0.37012c0.0971,0.19824,0.268,0.41309,0.435,0.54394
					c0.19,0.14844,0.3648,0.57227,0.6084,0.63086c0.1773,0.042,0.3838-0.10449,0.543-0.14257
					c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.22169-0.0791,0.1274-0.33691,0.28809-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4062-0.05079c0.1997-0.06933,0.3389-0.26269,0.376-0.45996
					c0.0156-0.08203,0.0098-0.14453,0.0386-0.2207c0.03851-0.10254,0.11131-0.16016,0.0903-0.29297
					c-0.0098-0.06152-0.0518-0.12012-0.0645-0.18652c-0.0219-0.11426,0.002-0.22363,0.0005-0.33692
					c-0.00291-0.2002,0.01659-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23631-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071c-0.17039,0.0879-0.13869,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M61.7783-10.4307c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0093,0.22656-0.0151,0.34961c-0.0025,0.0498-0.0406,0.10547-0.045,0.16113
					c-0.0097,0.11914,0.0171,0.26563,0.0679,0.37012c0.0972,0.19824,0.2681,0.41309,0.4351,0.54394
					c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086c0.1772,0.042,0.3838-0.10449,0.5429-0.14257
					c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4063-0.05079c0.1997-0.06933,0.3388-0.26269,0.3759-0.45996
					c0.0157-0.08203,0.0098-0.14453,0.0386-0.2207c0.0386-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0097-0.06152-0.0517-0.12012-0.0644-0.18652c-0.022-0.11426,0.0019-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.07809-0.5498c-0.37991-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.0811,0.0264-0.2158,0.124-0.2148,0.2236c0.0014,0.1153,0.0048,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M54.1182-10.4307c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0092,0.22656-0.0151,0.34961c-0.0024,0.0498-0.0405,0.10547-0.0449,0.16113
					c-0.0098,0.11914,0.0171,0.26563,0.0679,0.37012c0.0971,0.19824,0.268,0.41309,0.435,0.54394
					c0.19,0.14844,0.3648,0.57227,0.6084,0.63086c0.1773,0.042,0.3838-0.10449,0.543-0.14257
					c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4062-0.05079c0.1997-0.06933,0.3389-0.26269,0.376-0.45996
					c0.0156-0.08203,0.0098-0.14453,0.0386-0.2207c0.0385-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0098-0.06152-0.0518-0.12012-0.0645-0.18652c-0.0219-0.11426,0.002-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M46.4575-10.4307c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0093,0.22656-0.0151,0.34961c-0.0025,0.0498-0.0406,0.10547-0.045,0.16113
					c-0.0097,0.11914,0.0171,0.26563,0.0679,0.37012c0.0972,0.19824,0.2681,0.41309,0.4351,0.54394
					c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086c0.1772,0.042,0.3838-0.10449,0.5429-0.14257
					c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4063-0.05079c0.1997-0.06933,0.3388-0.26269,0.3759-0.45996
					c0.0157-0.08203,0.0098-0.14453,0.0386-0.2207c0.0386-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0097-0.06152-0.0517-0.12012-0.0644-0.18652c-0.022-0.11426,0.0019-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236c0.0015,0.1153,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M38.7974-10.4307c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0092,0.22656-0.0151,0.34961c-0.0024,0.0498-0.0405,0.10547-0.0449,0.16113
					c-0.0098,0.11914,0.0171,0.26563,0.0679,0.37012c0.0971,0.19824,0.268,0.41309,0.435,0.54394
					c0.19,0.14844,0.3648,0.57227,0.6084,0.63086c0.1773,0.042,0.3838-0.10449,0.543-0.14257
					c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.45019
					c0.1044-0.07422,0.2871-0.00977,0.4062-0.05079c0.1997-0.06933,0.3389-0.26269,0.376-0.45996
					c0.0156-0.08203,0.0097-0.14453,0.0386-0.2207c0.0385-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0098-0.06152-0.0518-0.12012-0.0645-0.18652c-0.0219-0.11426,0.002-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M31.1367-10.4307c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0093,0.22656-0.0151,0.34961c-0.0025,0.0498-0.0406,0.10547-0.045,0.16113
					c-0.0097,0.11914,0.0171,0.26563,0.0679,0.37012c0.0972,0.19824,0.2681,0.41309,0.4351,0.54394
					c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086c0.1772,0.042,0.3838-0.10449,0.5429-0.14257
					c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4063-0.05079c0.1997-0.06933,0.3388-0.26269,0.3759-0.45996
					c0.0157-0.08203,0.0098-0.14453,0.0386-0.2207c0.0386-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0097-0.06152-0.0517-0.12012-0.0644-0.18652c-0.022-0.11426,0.0019-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236c0.0015,0.1153,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M23.4766-10.4307c0.0175,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0528,0.1006-0.1123,0.0625-0.1651,0.1279c-0.0502,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0092,0.22656-0.0151,0.34961c-0.0024,0.0498-0.0405,0.10547-0.0449,0.16113
					c-0.0098,0.11914,0.0171,0.26563,0.0679,0.37012c0.0971,0.19824,0.268,0.41309,0.435,0.54394
					c0.19,0.14844,0.3648,0.57227,0.6084,0.63086c0.1773,0.042,0.3838-0.10449,0.543-0.14257
					c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.45019
					c0.1044-0.07422,0.2871-0.00977,0.4062-0.05079c0.1997-0.06933,0.3389-0.26269,0.376-0.45996
					c0.0156-0.08203,0.0097-0.14453,0.0386-0.2207c0.0385-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0098-0.06152-0.0518-0.12012-0.0645-0.18652c-0.0219-0.11426,0.002-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2363-0.9287-1.9746-0.7891
					c-0.1797,0.0342-0.2866,0.126-0.4419,0.2071c-0.1704,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.081,0.0264-0.2158,0.124-0.2148,0.2236c0.0015,0.1153,0.0049,0.0508,0.0117,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M15.8159-10.4307c0.0176,0.0723,0.0073,0.127-0.0259,0.1905
					c-0.0527,0.1006-0.1123,0.0625-0.165,0.1279c-0.0503,0.0625-0.0991,0.27636-0.0791,0.3623
					c-0.1689,0.05762-0.0093,0.22656-0.0151,0.34961c-0.0025,0.0498-0.0406,0.10547-0.045,0.16113
					c-0.0097,0.11914,0.0171,0.26563,0.0679,0.37012c0.0972,0.19824,0.2681,0.41309,0.4351,0.54394
					c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086c0.1772,0.042,0.3838-0.10449,0.5429-0.14257
					c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.45019
					c0.1045-0.07422,0.2871-0.00977,0.4063-0.05079c0.1997-0.06933,0.3388-0.26269,0.3759-0.45996
					c0.0157-0.08203,0.0098-0.14453,0.0386-0.2207c0.0386-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0097-0.06152-0.0517-0.12012-0.0644-0.18652c-0.022-0.11426,0.0019-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.2364-0.9287-1.9747-0.7891
					c-0.1796,0.0342-0.2866,0.126-0.4418,0.2071c-0.1705,0.0879-0.1387,0.166-0.3184,0.2236
					c-0.0811,0.0264-0.2158,0.124-0.2149,0.2236c0.0015,0.1153,0.0049,0.0508,0.0118,0.169
					c-0.0205,0.0107-0.0215-0.0049-0.0303-0.0254"/>
<path style="fill:#FFFFFF;" d="M8.15576-10.4307c0.01758,0.0723,0.00733,0.127-0.02588,0.1905
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279C7.91455-10.0498,7.86572-9.83594,7.88574-9.75
					C7.7168-9.69238,7.87646-9.52344,7.87061-9.40039c-0.00245,0.0498-0.04053,0.10547-0.04493,0.16113
					C7.81592-9.12012,7.84277-8.97363,7.89355-8.86914C7.99072-8.6709,8.16162-8.45605,8.32861-8.3252
					c0.18994,0.14844,0.36475,0.57227,0.6084,0.63086c0.17725,0.042,0.38379-0.10449,0.54297-0.14257
					c0.18018-0.04297,0.39746,0.00976,0.57132-0.05274c0.2216-0.0791,0.1274-0.33691,0.2881-0.45019
					c0.1044-0.07422,0.2871-0.00977,0.4062-0.05079c0.1997-0.06933,0.3389-0.26269,0.376-0.45996
					c0.0156-0.08203,0.0097-0.14453,0.0386-0.2207c0.0385-0.10254,0.1113-0.16016,0.0903-0.29297
					c-0.0098-0.06152-0.0518-0.12012-0.0645-0.18652c-0.0219-0.11426,0.002-0.22363,0.0005-0.33692
					c-0.0029-0.2002,0.0166-0.3789-0.0781-0.5498c-0.3799-0.6875-1.23633-0.9287-1.97461-0.7891
					c-0.17969,0.0342-0.28662,0.126-0.4419,0.2071c-0.17041,0.0879-0.13867,0.166-0.31835,0.2236
					c-0.08106,0.0264-0.21583,0.124-0.21485,0.2236c0.00147,0.1153,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
<path style="fill:#FFFFFF;" d="M0.49512-10.4307c0.01758,0.0723,0.00732,0.127-0.02588,0.1905
					c-0.05273,0.1006-0.1123,0.0625-0.16504,0.1279C0.25391-10.0498,0.20508-9.83594,0.2251-9.75
					C0.05615-9.69238,0.21533-9.52344,0.20996-9.40039c-0.00244,0.0498-0.04053,0.10547-0.04492,0.16113
					C0.15527-9.12012,0.18213-8.97363,0.23291-8.86914C0.33008-8.6709,0.50098-8.45605,0.66797-8.3252
					c0.18994,0.14844,0.36474,0.57227,0.6084,0.63086c0.17724,0.042,0.38379-0.10449,0.54297-0.14257
					C1.99951-7.87988,2.2168-7.82715,2.39063-7.88965c0.22167-0.0791,0.12744-0.33691,0.28808-0.45019
					C2.7832-8.41406,2.96582-8.34961,3.08496-8.39063c0.19971-0.06933,0.33887-0.26269,0.37598-0.45996
					c0.01562-0.08203,0.00976-0.14453,0.03857-0.2207c0.03858-0.10254,0.11133-0.16016,0.09033-0.29297
					C3.58008-9.42578,3.53809-9.48438,3.52539-9.55078C3.50342-9.66504,3.52734-9.77441,3.52588-9.8877
					c-0.00293-0.2002,0.0166-0.3789-0.07813-0.5498c-0.37988-0.6875-1.23632-0.9287-1.97461-0.7891
					c-0.17968,0.0342-0.28662,0.126-0.44189,0.2071c-0.17041,0.0879-0.13867,0.166-0.31836,0.2236
					c-0.08105,0.0264-0.21582,0.124-0.21484,0.2236c0.00146,0.1153,0.00488,0.0508,0.01172,0.169
					c-0.02051,0.0107-0.02148-0.0049-0.03027-0.0254"/>
</g>
</g>
<g>
<path style="fill:#FFFFFF;" d="M69.439-2.77832c0.01749,0.07227,0.0078,0.12695-0.0259,0.19043
				c-0.0523,0.10059-0.1128,0.0625-0.1651,0.12793c-0.0507,0.0625-0.0991,0.27637-0.0791,0.3623
				C69-2.04004,69.1587-1.87109,69.1538-1.74805c-0.0024,0.04981-0.0405,0.10547-0.0449,0.16114
				c-0.0103,0.11914,0.0171,0.26562,0.0679,0.37011c0.0971,0.19825,0.268,0.41309,0.435,0.54395
				c0.19,0.14844,0.3648,0.57227,0.6084,0.63086C70.3975,0,70.604-0.14648,70.7632-0.18457
				c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.22169-0.0791,0.1274-0.33691,0.28809-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4062-0.05078c0.1997-0.07031,0.3394-0.2627,0.376-0.45996
				c0.0156-0.08203,0.0098-0.14453,0.0386-0.22071c0.038-0.10253,0.11131-0.16015,0.0903-0.29296
				c-0.0098-0.06153-0.0513-0.12012-0.0645-0.18653c-0.0214-0.11426,0.002-0.22363,0.0005-0.33691
				c-0.00291-0.2002,0.01659-0.37891-0.0781-0.54981c-0.3799-0.6875-1.23631-0.92871-1.9746-0.78906
				c-0.1797,0.03418-0.2866,0.12598-0.4419,0.20703C69.8047-3.2793,69.8364-3.20117,69.6567-3.14355
				c-0.081,0.02636-0.2153,0.12402-0.2148,0.22363c0.0019,0.11523,0.0049,0.05078,0.0117,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M61.7783-2.77832c0.0176,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.165,0.12793c-0.0503,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0098,0.22657-0.0151,0.34961c-0.0025,0.04981-0.0406,0.10547-0.045,0.16114
				c-0.0097,0.11914,0.0171,0.26562,0.0679,0.37011c0.0972,0.19825,0.2681,0.41309,0.4351,0.54395
				c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086C62.7368,0,62.9434-0.14648,63.1025-0.18457
				c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4063-0.05078c0.1997-0.06934,0.3388-0.2627,0.3759-0.45996
				c0.0157-0.08203,0.0098-0.14453,0.0386-0.22071c0.0386-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0097-0.06153-0.0517-0.12012-0.0644-0.18653c-0.022-0.11426,0.0019-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.07809-0.54981c-0.37991-0.6875-1.2364-0.92871-1.9747-0.78906
				c-0.1796,0.03418-0.2866,0.12598-0.4418,0.20703c-0.1705,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.0811,0.02636-0.2158,0.12402-0.2148,0.22363c0.0014,0.11523,0.0048,0.05078,0.0117,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M54.1182-2.77832c0.0175,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.1651,0.12793c-0.0502,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0097,0.22657-0.0151,0.34961c-0.0024,0.04981-0.0405,0.10547-0.0449,0.16114
				c-0.0098,0.11914,0.0171,0.26562,0.0679,0.37011c0.0971,0.19825,0.268,0.41309,0.435,0.54395
				c0.19,0.14844,0.3648,0.57227,0.6084,0.63086C55.0767,0,55.2832-0.14648,55.4424-0.18457
				c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4062-0.05078c0.1997-0.06934,0.3389-0.2627,0.376-0.45996
				c0.0156-0.08203,0.0098-0.14453,0.0386-0.22071c0.0385-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0098-0.06153-0.0518-0.12012-0.0645-0.18653c-0.0219-0.11426,0.002-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2363-0.92871-1.9746-0.78906
				c-0.1797,0.03418-0.2866,0.12598-0.4419,0.20703c-0.1704,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.081,0.02636-0.2158,0.12402-0.2148,0.22363c0.0015,0.11523,0.0049,0.05078,0.0117,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M46.4575-2.77832c0.0176,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.165,0.12793c-0.0503,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0098,0.22657-0.0151,0.34961c-0.0025,0.04981-0.0406,0.10547-0.045,0.16114
				c-0.0097,0.11914,0.0171,0.26562,0.0679,0.37011c0.0972,0.19825,0.2681,0.41309,0.4351,0.54395
				c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086C47.416,0,47.6226-0.14648,47.7817-0.18457
				c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4063-0.05078c0.1997-0.06934,0.3388-0.2627,0.3759-0.45996
				c0.0157-0.08203,0.0098-0.14453,0.0386-0.22071c0.0386-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0097-0.06153-0.0517-0.12012-0.0644-0.18653c-0.022-0.11426,0.0019-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2364-0.92871-1.9747-0.78906
				c-0.1796,0.03418-0.2866,0.12598-0.4418,0.20703c-0.1705,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.0811,0.02636-0.2158,0.12402-0.2149,0.22363c0.0015,0.11523,0.0049,0.05078,0.0118,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M38.7974-2.77832c0.0175,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.1651,0.12793c-0.0502,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0097,0.22657-0.0151,0.34961c-0.0024,0.04981-0.0405,0.10547-0.0449,0.16114
				c-0.0098,0.11914,0.0171,0.26562,0.0679,0.37011c0.0971,0.19825,0.268,0.41309,0.435,0.54395
				c0.19,0.14844,0.3648,0.57227,0.6084,0.63086C39.7559,0,39.9624-0.14648,40.1216-0.18457
				c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502
				c0.1044-0.07422,0.2871-0.00977,0.4062-0.05078c0.1997-0.06934,0.3389-0.2627,0.376-0.45996
				c0.0156-0.08203,0.0097-0.14453,0.0386-0.22071c0.0385-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0098-0.06153-0.0518-0.12012-0.0645-0.18653c-0.0219-0.11426,0.002-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2363-0.92871-1.9746-0.78906
				c-0.1797,0.03418-0.2866,0.12598-0.4419,0.20703c-0.1704,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.081,0.02636-0.2158,0.12402-0.2148,0.22363c0.0015,0.11523,0.0049,0.05078,0.0117,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M31.1367-2.77832c0.0176,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.165,0.12793c-0.0503,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0098,0.22657-0.0151,0.34961c-0.0025,0.04981-0.0406,0.10547-0.045,0.16114
				c-0.0097,0.11914,0.0171,0.26562,0.0679,0.37011c0.0972,0.19825,0.2681,0.41309,0.4351,0.54395
				c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086C32.0952,0,32.3018-0.14648,32.4609-0.18457
				c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4063-0.05078c0.1997-0.06934,0.3388-0.2627,0.3759-0.45996
				c0.0157-0.08203,0.0098-0.14453,0.0386-0.22071c0.0386-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0097-0.06153-0.0517-0.12012-0.0644-0.18653c-0.022-0.11426,0.0019-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2364-0.92871-1.9747-0.78906
				c-0.1796,0.03418-0.2866,0.12598-0.4418,0.20703c-0.1705,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.0811,0.02636-0.2158,0.12402-0.2149,0.22363c0.0015,0.11523,0.0049,0.05078,0.0118,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M23.4766-2.77832c0.0175,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0528,0.10059-0.1123,0.0625-0.1651,0.12793c-0.0502,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0097,0.22657-0.0151,0.34961c-0.0024,0.04981-0.0405,0.10547-0.0449,0.16114
				c-0.0098,0.11914,0.0171,0.26562,0.0679,0.37011c0.0971,0.19825,0.268,0.41309,0.435,0.54395
				c0.19,0.14844,0.3648,0.57227,0.6084,0.63086C24.4351,0,24.6416-0.14648,24.8008-0.18457
				c0.1802-0.04297,0.3974,0.00976,0.5713-0.05274c0.2217-0.0791,0.1274-0.33691,0.2881-0.4502
				c0.1044-0.07422,0.2871-0.00977,0.4062-0.05078c0.1997-0.06934,0.3389-0.2627,0.376-0.45996
				c0.0156-0.08203,0.0097-0.14453,0.0386-0.22071c0.0385-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0098-0.06153-0.0518-0.12012-0.0645-0.18653c-0.0219-0.11426,0.002-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2363-0.92871-1.9746-0.78906
				c-0.1797,0.03418-0.2866,0.12598-0.4419,0.20703c-0.1704,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.081,0.02636-0.2158,0.12402-0.2148,0.22363c0.0015,0.11523,0.0049,0.05078,0.0117,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M15.8159-2.77832c0.0176,0.07227,0.0073,0.12695-0.0259,0.19043
				c-0.0527,0.10059-0.1123,0.0625-0.165,0.12793c-0.0503,0.0625-0.0991,0.27637-0.0791,0.3623
				c-0.1689,0.05762-0.0098,0.22657-0.0151,0.34961c-0.0025,0.04981-0.0406,0.10547-0.045,0.16114
				c-0.0097,0.11914,0.0171,0.26562,0.0679,0.37011c0.0972,0.19825,0.2681,0.41309,0.4351,0.54395
				c0.1899,0.14844,0.3647,0.57227,0.6084,0.63086C16.7744,0,16.981-0.14648,17.1401-0.18457
				c0.1802-0.04297,0.3975,0.00976,0.5713-0.05274c0.2217-0.0791,0.1275-0.33691,0.2881-0.4502
				c0.1045-0.07422,0.2871-0.00977,0.4063-0.05078c0.1997-0.06934,0.3388-0.2627,0.3759-0.45996
				c0.0157-0.08203,0.0098-0.14453,0.0386-0.22071c0.0386-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0097-0.06153-0.0517-0.12012-0.0644-0.18653c-0.022-0.11426,0.0019-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.2364-0.92871-1.9747-0.78906
				c-0.1796,0.03418-0.2866,0.12598-0.4418,0.20703c-0.1705,0.08789-0.1387,0.16602-0.3184,0.22364
				c-0.0811,0.02636-0.2158,0.12402-0.2149,0.22363c0.0015,0.11523,0.0049,0.05078,0.0118,0.16894
				c-0.0205,0.01075-0.0215-0.00488-0.0303-0.02539"/>
<path style="fill:#FFFFFF;" d="M8.15576-2.77832c0.01758,0.07227,0.00733,0.12695-0.02588,0.19043
				c-0.05273,0.10059-0.1123,0.0625-0.16504,0.12793c-0.05029,0.0625-0.09912,0.27637-0.0791,0.3623
				C7.7168-2.04004,7.87598-1.87109,7.87061-1.74805C7.86816-1.69824,7.83008-1.64258,7.82568-1.58691
				C7.81592-1.46777,7.84277-1.32129,7.89355-1.2168c0.09717,0.19825,0.26807,0.41309,0.43506,0.54395
				c0.18994,0.14844,0.36475,0.57227,0.6084,0.63086C9.11426,0,9.3208-0.14648,9.47998-0.18457
				c0.18018-0.04297,0.39746,0.00976,0.57132-0.05274c0.2216-0.0791,0.1274-0.33691,0.2881-0.4502
				c0.1044-0.07422,0.2871-0.00977,0.4062-0.05078c0.1997-0.06934,0.3389-0.2627,0.376-0.45996
				c0.0156-0.08203,0.0097-0.14453,0.0386-0.22071c0.0385-0.10253,0.1113-0.16015,0.0903-0.29296
				c-0.0098-0.06153-0.0518-0.12012-0.0645-0.18653c-0.0219-0.11426,0.002-0.22363,0.0005-0.33691
				c-0.0029-0.2002,0.0166-0.37891-0.0781-0.54981c-0.3799-0.6875-1.23633-0.92871-1.97461-0.78906
				C8.9541-3.54004,8.84717-3.44824,8.69189-3.36719C8.52148-3.2793,8.55322-3.20117,8.37354-3.14355
				C8.29248-3.11719,8.15771-3.01953,8.15869-2.91992c0.00147,0.11523,0.00488,0.05078,0.01172,0.16894
				C8.1499-2.74023,8.14893-2.75586,8.14014-2.77637"/>
<path style="fill:#FFFFFF;" d="M0.49512-2.77832C0.5127-2.70605,0.50293-2.65137,0.46924-2.58789
				C0.41699-2.4873,0.35645-2.52539,0.3042-2.45996c-0.05078,0.0625-0.09912,0.27637-0.0791,0.3623
				C0.05615-2.04004,0.21484-1.87109,0.20996-1.74805C0.20752-1.69824,0.16943-1.64258,0.16504-1.58691
				C0.15479-1.46777,0.18213-1.32129,0.23291-1.2168c0.09717,0.19825,0.26807,0.41309,0.43506,0.54395
				c0.18994,0.14844,0.36474,0.57227,0.6084,0.63086C1.45361,0,1.66016-0.14648,1.81934-0.18457
				C1.99951-0.22754,2.2168-0.17481,2.39063-0.23731c0.22167-0.0791,0.12744-0.33691,0.28808-0.4502
				C2.7832-0.76172,2.96582-0.69727,3.08496-0.73828c0.19971-0.07031,0.33936-0.2627,0.37598-0.45996
				C3.47656-1.28027,3.4707-1.34277,3.49951-1.41895C3.5376-1.52148,3.61084-1.5791,3.58984-1.71191
				C3.58008-1.77344,3.53857-1.83203,3.52539-1.89844C3.50391-2.0127,3.52734-2.12207,3.52588-2.23535
				c-0.00293-0.2002,0.0166-0.37891-0.07813-0.54981c-0.37988-0.6875-1.23632-0.92871-1.97461-0.78906
				C1.29346-3.54004,1.18652-3.44824,1.03125-3.36719C0.86084-3.2793,0.89258-3.20117,0.71289-3.14355
				C0.63184-3.11719,0.49756-3.01953,0.49805-2.91992C0.5-2.80469,0.50293-2.86914,0.50977-2.75098
				C0.48926-2.74023,0.48828-2.75586,0.47949-2.77637"/>
</g>
</g>
</pattern>
<g>
<g>
<g>
<path d="M1410.9342,16.89268c-57.12671,0-103.4071,46.28043-103.4071,103.40713s46.2804,103.40714,103.4071,103.40714
				s103.4071-46.28044,103.4071-103.40714S1468.06091,16.89268,1410.9342,16.89268z M1415.62207,212.95259h-0.27576
				c-0.78137,0.13788-1.4707,0.13788-2.11414,0.13788h-2.38989c-44.39612,0-81.66858-31.34386-90.90637-73.12033h13.6958
				c7.26147,37.91594,39.11084,66.50227,77.44043,66.50227h1.9762c1.70044,0,3.53882-0.13786,5.28528-0.27576h0.13782
				c44.12036-3.81456,78.91113-40.94922,78.91113-86.03473c0-24.12833-10.01892-46.0966-26.10449-61.76852
				c-1.05713,2.48177-1.97632,5.0095-3.03333,7.62915c-12.13306-12.77653-28.31055-21.46272-46.64807-23.99046h-0.27576
				c-0.4137,0-0.78137-0.13787-1.19495-0.13787s-0.64343-0.13788-1.05701-0.13788h-0.4137
				c-2.38977-0.27575-5.00952-0.41362-7.49121-0.41362h-0.27576c-43.47693,0-78.91113,35.43417-78.91113,78.91113v3.81458
				c0,1.19492,0.13782,2.25198,0.13782,3.44691h-14.10925c-0.13794-2.38986-0.27576-4.73375-0.27576-7.26148
				c0-11.3518,1.9762-22.01422,5.79077-31.89536c1.19495-3.53882,2.75757-7.1236,4.45801-10.38667
				c0.64343-1.3328,1.33276-2.61964,2.11414-3.95245c1.5625-2.48177,3.17114-5.14738,4.87158-7.49127
				c0.41357-0.64342,0.91919-1.3328,1.33276-1.83835c0.91919-1.19493,1.83838-2.38985,2.75757-3.53882
				c2.38989-2.8954,4.87158-5.65293,7.62915-8.18065c16.729-15.94768,39.24878-25.69093,64.15833-25.69093h5.51514
				c0.41357,0.13788,0.91907,0.13788,1.33276,0.13788c0.41357,0.13787,0.64343,0.13787,1.05701,0.13787
				c0.4137,0,0.78137,0.13788,1.19495,0.13788c0.27576,0,0.64343,0.13788,1.05701,0.13788c0.4137,0,0.78137,0.13788,1.19495,0.13788
				c0.4137,0,0.78137,0.13788,1.19495,0.13788s0.78125,0.13788,1.19495,0.13788c0.41357,0,0.78125,0.13787,1.19495,0.13787
				c0.41357,0.13788,0.78125,0.13788,1.05701,0c0.4137,0.13788,0.78125,0.13788,1.19495,0.27575
				c0.41357,0.13788,0.64343,0.27575,1.05701,0.27575c0.4137,0.13788,0.78137,0.13788,1.19495,0.27575
				c0.4137,0.13788,0.78137,0.13788,1.05713,0.27575c0.41357,0,0.78125,0.13788,1.19482,0.27575
				c0.4137,0.13788,0.64343,0.13788,1.19495,0.27575c0.4137,0,0.78137,0.13788,1.19495,0.27575s0.64343,0.13788,0.91919,0.27575
				c0.50549,0.13787,0.91919,0.27575,1.33276,0.41363c0.27576,0.13788,0.50562,0.13788,0.78137,0.27575
				c0.41357,0.13788,0.91919,0.27575,1.33276,0.41363c0.27576,0.13788,0.50549,0.13788,0.78125,0.27575
				c0.4137,0.13788,0.91919,0.27575,1.33289,0.41363c0.27576,0.13788,0.41357,0.13788,0.64343,0.27576
				c0.50549,0.13787,0.91907,0.41363,1.47058,0.50554c0.13794,0.13788,0.4137,0.13788,0.50562,0.27575
				c0.41357,0.13788,0.91919,0.27575,1.4707,0.50555c0.13782,0,0.27576,0.13787,0.41357,0.13787
				c0.50549,0.27575,1.05701,0.41363,1.56262,0.64342c0.13782,0,0.13782,0.13787,0.27576,0.13787
				c33.04431,14.33912,56.25342,47.29152,56.39136,85.20747c0,49.77329-39.3866,90.63059-88.51648,93.02045V212.95259z
				 M1399.5365,157.38849c6.57202,0.78131,10.29468-1.83835,13.28198-9.60536c1.4707-3.53883,2.89551-7.26149,4.22827-10.93817
				c1.9762-5.65292,0.78125-8.04279-4.09033-8.04279h-29.22974c-1.19495,0-2.25195,0-3.30908-0.13788
				c-4.45801-0.41364-6.98572-4.36607-5.79077-9.88113c0.64343-3.30902,1.9762-6.5721,3.17114-9.74325
				c1.9762-5.28526,6.20447-15.8098,8.68628-22.01423l-15.2583-8.31853h91.04419c7.12354,0.13787,9.46753,5.0095,6.70996,13.28207
				c-1.33276,4.2282-3.03333,8.41045-4.73376,12.50077c-0.27576,0.7813-1.4707,1.83834-2.25195,1.83834h-32.67664
				c1.05701-2.75751,1.9762-5.65292,2.89539-8.31853c0.50549-1.19492,0.91919-2.48177,1.19495-3.81457
				c0.41357-2.25198-0.13794-4.09032-1.97632-4.73375c-6.20435-2.11411-11.58154,1.05705-14.61487,8.6862
				c-1.5625,4.2282-3.17114,8.41045-4.73364,12.63865c-1.70056,4.45799-0.4137,6.98573,3.4469,6.98573h31.89526
				c6.20447,0,9.37561,5.14737,6.8479,12.36288c-3.17114,8.96196-6.34229,18.06178-10.38672,26.61011
				c-3.4469,7.39937-9.23767,11.5816-15.94763,11.5816h-60.48169c-6.98572,0-9.74329-5.42313-6.8479-13.55783
				c1.56262-4.2282,3.17126-8.41045,4.8717-12.50076c0.41357-0.7813,1.05701-1.97623,2.48169-1.97623h32.401
				c-1.33289,3.4469-2.48181,6.84784-3.95251,10.019c-1.4707,4.22821-0.41357,6.5721,3.17114,6.98572L1399.5365,157.38849z"/>
</g>
</g>
<path d="M148.642,55.31395c-3.75189,8.84879-5.27977,14.84237-15.15503,21.37868c0.48373-0.31855,2.9496,5.34467,3.09119,5.8756
		c1.49249,5.39186-0.93797,9.73367-5.52756,20.5292c-5.55114,13.07261-22.81808,23.66756-38.56303,23.66756H0l32.947-77.59801
		l0.08849-19.0426h95.96809C145.75729,30.12439,154.55299,41.40365,148.642,55.31395z M96.6878,89.47028H51.60615
		c-0.7079,0-1.4925,0.48373-1.74026,1.07365l-4.28872,10.08762c-0.25367,0.58992,0.11798,1.07365,0.83768,1.07365h50.84516
		l3.15607-7.44479C101.54283,91.61759,99.87336,89.47028,96.6878,89.47028z M108.72215,54.29929h-58.6026l12.4709,6.28854
		l-2.08242,4.87273c-0.24777,0.58992,0.12388,1.07365,0.83768,1.07365h47.94275l3.16787-7.44478
		C113.57719,56.44659,111.90182,54.29929,108.72215,54.29929z"/>
<path d="M885.68738,101.4256l-8.4599,19.94044c-1.26251,2.96157-5.17389,5.35678-8.73724,5.35678h-90.89417l32.91943-77.51993
		l0.08844-19.04371h42.47668l-27.40332,64.51735l-15.49811,6.74907H885.68738z"/>
<path d="M1025.88013,126.86441l-34.39429-0.23598c-1.80524,0-3.08545-0.95573-3.32733-2.466l-1.22119-7.99978h-71.87994
		l10.40088,6.17092c-2.23596,2.12383-4.17688,4.29486-7.81689,4.29486l-36.65973,0.23598l7.13843-6.94966l75.6026-76.22203
		l0.06488-13.47454l44.96039-0.0472L1025.88013,126.86441z M983.39758,93.15444l-4.10608-25.16743l-24.84296,25.16743H983.39758z"/>
<path d="M1175.7179,49.39121c-1.25659,2.96157-5.16797,5.3686-8.73718,5.3686h-91.4137l10.30652,5.60458l-17.36829,40.87212
		h49.72742c0.70789,0,1.49255-0.48376,1.74622-1.07372l3.97632-9.36849c0.25366-0.58996-0.1239-1.07372-0.83777-1.07372h-24.63647
		c-2.1416,0-3.26245-1.43949-2.50732-3.22116l8.44812-19.8933h54.19336c5.40991,0,8.21802,3.71672,6.28296,8.27118
		l-19.71631,46.4413c-2.53088,5.97035-9.81677,5.3568-12.05273,5.3568l-0.0354,0.0118l-79.7915-0.15339
		c-16.76648,0-25.55688-11.30354-19.59827-25.2383l19.48035-45.87494c5.9231-13.94655,24.34741-25.26189,41.14343-25.26189h89.56116
		L1175.7179,49.39121z"/>
<path d="M241.16013,101.50864l-8.44029,19.90822c-1.25957,2.95679-5.16187,5.34813-8.7169,5.34813h-90.68298l32.84293-77.39468
		l0.08829-19.01294h42.37798l-27.33968,64.4131l-15.46208,6.73817H241.16013z"/>
<path d="M382.48053,126.76019l-34.31439-0.2356c-1.80106,0-3.07828-0.95418-3.31961-2.46202l-1.21835-7.98685h-71.71295
		l10.37671,6.16094c-2.23074,2.12041-4.16718,4.28793-7.79874,4.28793l-36.57454,0.2356l7.12186-6.93843l75.42693-76.09888
		l0.06473-13.45277l44.85593-0.04712L382.48053,126.76019z M340.09668,93.10469l-4.09656-25.12677L311.2149,93.10469H340.09668z"/>
<path d="M517.80164,49.59413c-1.25366,2.95678-5.15594,5.34813-8.711,5.34813h-76.62762l10.40024,5.64263l-16.01532,37.7196
		c-0.75339,1.76701,0.3649,3.20416,2.50735,3.20416H495.771l-8.44617,19.90822c-1.25369,2.95679-5.15601,5.34813-8.71692,5.34813
		h-68.29916c-16.73343,0-25.49155-11.28525-19.55273-25.18567l19.87057-46.4957
		c5.91525-13.85329,24.20251-25.06787,40.87708-25.06787h74.60876L517.80164,49.59413z"/>
<path d="M589.63232,79.2562l27.9989,47.50879h-39.09369c-1.90112,0-3.4079-0.7068-4.12006-1.90836l-12.36615-20.99198
		l12.43677-15.32579l-33.30206,22.9828c-0.83575,0.57722-1.47729,1.31936-1.80103,2.07328
		c-2.7193,6.40833-4.26727,13.06403-11.98358,13.06403h-27.96356l32.87823-77.48892l0.09418-19.01294l42.33679,0.09424
		L558.4433,68.68953c0,0-0.91815,2.26176,1.60687,0.89529l53.9848-37.53112c1.73633-1.20156,3.83167-1.89658,5.73279-1.89658
		l39.07166,0.00714l-68.62439,47.7137C589.63818,78.26669,589.39691,78.85568,589.63232,79.2562z"/>
<g>
<path d="M734.34924,143.42393l-5.65894,13.33333c-0.87384,2.05779-3.57996,3.72092-6.05353,3.72092h-33.17126l8.57648,4.327
			L680.276,206.63742c-0.86682,2.04369-3.58002,3.70683-6.04651,3.70683h-19.4292l20.86682-49.11906
			c0.16913-0.42284-0.08459-0.74701-0.58496-0.74701h-26.91022l0.0141-0.02818h-0.09863c-1.95917,0-3.15717-0.74701-3.4884-2.31149
			c-0.08453-0.40874,6.09985-14.71457,6.09985-14.71457H734.34924z"/>
<path d="M832.3537,160.91512l-13.67865,32.20575c-4.09442,9.65468-16.82874,17.463-28.44257,17.463h-45.72937
			c-11.61377,0-17.70959-7.80832-13.60815-17.463l13.67163-32.20575c4.09442-9.64059,16.82874-17.463,28.44958-17.463h45.72229
			C830.35931,143.45212,836.44812,151.27452,832.3537,160.91512z M805.74341,160.73189h-45.50385l6.80762,3.7914l-11.17688,26.30019
			c-0.52148,1.24031,0.25372,2.24101,1.73358,2.24101h34.41858c1.47992,0,3.10785-1.0007,3.62933-2.24101l11.83228-27.86467
			C808.00555,161.73259,807.22333,160.73189,805.74341,160.73189z"/>
<path d="M941.32361,160.91512l-13.67865,32.20575c-4.09442,9.65468-16.82874,17.463-28.44257,17.463h-45.72931
			c-11.61383,0-17.70966-7.80832-13.60822-17.463l13.67163-32.20575c4.09442-9.64059,16.82874-17.463,28.44958-17.463h45.72229
			C939.32922,143.45212,945.41803,151.27452,941.32361,160.91512z M914.71332,160.73189h-45.50385l6.80762,3.7914
			l-11.17688,26.30019c-0.52148,1.24031,0.25372,2.24101,1.73364,2.24101h34.41858c1.47992,0,3.10779-1.0007,3.62927-2.24101
			l11.83228-27.86467C916.97546,161.73259,916.19324,160.73189,914.71332,160.73189z"/>
<path d="M1017.82703,192.81079l-5.86328,13.81253c-0.87384,2.05779-3.58002,3.72093-6.05359,3.72093h-62.98798l22.81183-53.72794
			l0.0564-13.19238h29.44324l-18.99225,44.7075l-10.73993,4.67935H1017.82703z"/>
<path d="M1128.21338,156.74316c-0.87378,2.05779-3.58704,3.72093-6.05347,3.72093h-59.57715l6.90625,3.81958l-1.12756,2.62157
			c-0.52148,1.22621,0.26074,2.22691,1.74072,2.22691h35.75745c11.61389,0,17.70972,7.8224,13.61523,17.463l-2.65674,6.25792
			c-4.09448,9.65468-16.82874,17.463-28.44263,17.463h-58.68909l5.86328-13.81255c0.87378-2.04369,3.57996-3.70683,6.05347-3.70683
			h49.71106c1.48694,0,3.10779-1.0007,3.63635-2.22691l1.33899-3.17125c0.52856-1.22621-0.25366-2.22691-1.7406-2.22691h-35.75757
			c-11.61389,0-17.70972-7.8224-13.61523-17.463l2.89636-6.8217c4.10144-9.64058,16.83582-17.46298,28.44958-17.46298h57.35022
			L1128.21338,156.74316z"/>
</g>
<path d="M1194.86584,240.60049c-0.26074,0-0.52539-0.05176-0.78076-0.16016c-1.0166-0.43164-1.49072-1.60547-1.05908-2.62207
		L1293.48792,1.21866c0.43164-1.0166,1.60498-1.49023,2.62256-1.05957c1.0166,0.43164,1.49072,1.60547,1.05908,2.62207
		l-100.46191,236.59961C1196.3844,240.14249,1195.64417,240.60049,1194.86584,240.60049z"/>
<path d="M694.1745,121.36151l38.86414-91.19727h-42.61597l-0.09448,19.05347l-32.91162,77.5l24.68823,0.01172
		C684.36407,126.72943,691.68512,127.23676,694.1745,121.36151z"/>
<path d="M727.18237,66.78737l-9.68005,23.13452h43.03589c1.03516,0,2.02307-0.4332,2.72437-1.19463l20.20685-21.9399H727.18237z"/>
<path d="M742.68231,30.14227l-10.2749,24.5562h48.21942c1.03516,0,2.02307-0.4332,2.72437-1.19463l21.51624-23.36158H742.68231z"/>
<g>
<path d="M1199.13074,32.54692h-3.76489l-1.82031,10.52239h-3.04578l1.82922-10.52239h-3.70288l0.42627-2.40639h10.49573
			L1199.13074,32.54692z"/>
<path d="M1204.83154,30.14054l1.23425,8.96845l4.33325-8.96845h4.04919l-2.23767,12.92878h-3.05469l0.55054-3.17004
			l1.31421-5.84282l-4.52856,9.01285h-2.01575l-1.46509-9.35028l-0.81702,6.48215l-0.5061,2.86813h-3.03687l2.23767-12.92878
			H1204.83154z"/>
</g>
</g>
<g>
</g>
<g>
</g>
<g>
</g>
<g>
</g>
<g>
</g>
<g>
</g>
</svg>`,Ot=`<svg viewBox="0 0 2367 1312">
<title id="noonan-title">Noonan Industries LLC</title>
<path fill="#fff" d="M1144 855H2353V950H1144Z"/>
<g fill="#00aeee">
<path d="M0 0 C0.77 0.29 1.55 0.58 2.35 0.88 C11.51 4.33 20.46 8.03 29.3 12.26 C32.46 13.76 35.65 15.15 38.88 16.52 C46.79 19.89 54.36 23.74 61.93 27.82 C65.49 29.75 69.11 31.54 72.75 33.31 C94.62 44.18 115.91 57.14 136 71 C137.22 71.84 138.45 72.67 139.67 73.5 C143.79 76.32 147.9 79.16 152 82 C152.69 82.47 153.38 82.95 154.08 83.44 C164.64 90.73 174.84 98.4 184.91 106.35 C186.85 107.88 188.8 109.4 190.75 110.91 C198.45 116.88 205.89 123.1 213.25 129.48 C215 131 216.77 132.5 218.54 134 C225.37 139.81 232.06 145.73 238.62 151.85 C241.18 154.24 243.76 156.61 246.35 158.97 C254.21 166.14 261.76 173.61 269.27 181.14 C271.39 183.26 273.52 185.39 275.64 187.51 C277.02 188.89 278.4 190.26 279.77 191.64 C280.4 192.26 281.02 192.88 281.66 193.52 C285.4 197.28 288.95 201.15 292.41 205.17 C294.98 208.13 297.69 210.96 300.38 213.81 C305.1 218.85 309.57 224.02 313.89 229.42 C316.04 232.04 318.27 234.56 320.56 237.06 C324.13 240.99 327.5 245.02 330.79 249.19 C332.43 251.27 334.08 253.34 335.75 255.4 C343.05 264.44 350.08 273.66 357 283 C356.67 283.66 356.34 284.32 356 285 C350.51 279.04 345.03 273.07 339.71 266.96 C327.8 253.31 315.29 240.2 302.5 227.38 C301.68 226.55 300.85 225.72 300 224.86 C295.75 220.62 291.42 216.54 286.87 212.63 C283.9 210.04 281.05 207.33 278.19 204.62 C273.24 199.99 268.18 195.6 262.89 191.36 C260.12 189.1 257.44 186.77 254.76 184.41 C246.85 177.45 238.66 170.96 230.22 164.66 C227.99 162.99 225.77 161.31 223.54 159.63 C211.03 150.24 198.08 141.57 185 133 C183.71 132.15 182.42 131.3 181.14 130.45 C170.65 123.59 159.82 117.3 149 111 C148.26 110.57 147.52 110.13 146.76 109.69 C137.58 104.33 128.21 99.6 118.57 95.14 C115.38 93.67 112.24 92.12 109.11 90.54 C103.86 87.9 98.52 85.52 93.12 83.19 C92.12 82.76 91.12 82.32 90.09 81.88 C47.38 63.53 3.07 50.54 -43 44 C-43.78 43.89 -44.56 43.77 -45.36 43.66 C-67.07 40.56 -89.13 40.7 -111 41 C-111.48 41.01 -111.48 41.01 -113.92 41.04 C-166.82 41.96 -219.33 57.62 -265 84 C-265.87 84.49 -266.73 84.99 -267.63 85.49 C-279.17 92.07 -289.87 99.28 -300.23 107.59 C-301.76 108.81 -303.31 110.01 -304.86 111.21 C-322.42 124.89 -339.58 141.24 -353 159 C-353.98 160.25 -354.97 161.49 -355.96 162.73 C-367.64 177.57 -378.05 193.36 -387 210 C-387.45 210.83 -387.89 211.66 -388.35 212.51 C-398.17 230.79 -407.25 249.35 -414 269 C-414.18 269.52 -414.18 269.52 -415.1 272.16 C-423.91 297.83 -431.03 324.03 -434.7 350.96 C-435.11 353.78 -435.64 356.57 -436.17 359.37 C-441.35 387.09 -442.38 415.62 -442.25 443.75 C-442.25 444.97 -442.24 446.19 -442.24 447.45 C-442.19 466.04 -441.85 484.49 -440 503 C-439.93 503.69 -439.86 504.37 -439.79 505.08 C-437.86 524.48 -435.42 543.79 -432 563 C-431.91 563.48 -431.91 563.48 -431.48 565.9 C-430.98 568.7 -430.46 571.51 -429.94 574.31 C-429.79 575.12 -429.64 575.92 -429.48 576.75 C-428.44 582.15 -427.16 587.46 -425.8 592.78 C-424.96 596.15 -424.18 599.53 -423.42 602.93 C-420.3 616.74 -416.89 630.33 -412.61 643.84 C-411.36 647.77 -410.24 651.73 -409.19 655.72 C-406.21 667.05 -402.15 677.95 -398.11 688.94 C-396.44 693.55 -394.85 698.18 -393.25 702.81 C-391.16 708.84 -388.96 714.77 -386.44 720.63 C-385.24 723.44 -384.08 726.26 -382.94 729.09 C-378.92 739.06 -374.83 748.94 -370.15 758.62 C-368.73 761.57 -367.32 764.53 -365.91 767.49 C-343.94 813.53 -319.24 858.8 -289 900 C-287.83 901.66 -286.66 903.33 -285.5 905 C-284.33 906.67 -283.17 908.33 -282 910 C-281.29 911.02 -280.57 912.04 -279.84 913.09 C-263.73 936.01 -245.88 958.02 -227.04 978.75 C-225.23 980.75 -223.45 982.77 -221.69 984.81 C-211.49 996.47 -200.68 1007.47 -189.73 1018.4 C-187.24 1020.89 -184.75 1023.38 -182.27 1025.87 C-180.66 1027.47 -179.06 1029.08 -177.45 1030.68 C-176.72 1031.41 -175.99 1032.14 -175.24 1032.9 C-171.19 1036.93 -167.06 1040.79 -162.73 1044.51 C-160.33 1046.58 -158.01 1048.73 -155.69 1050.88 C-151.2 1054.96 -146.6 1058.84 -141.88 1062.65 C-139.29 1064.76 -136.75 1066.91 -134.21 1069.09 C-128.27 1074.18 -122.18 1078.98 -115.87 1083.61 C-113.62 1085.28 -111.39 1086.96 -109.15 1088.65 C-108.28 1089.3 -107.41 1089.96 -106.52 1090.63 C-104.81 1091.92 -103.09 1093.22 -101.38 1094.51 C-93.14 1100.7 -84.74 1106.62 -76.06 1112.19 C-75.7 1112.42 -75.7 1112.42 -73.88 1113.59 C-72.35 1114.57 -70.83 1115.55 -69.3 1116.53 C-67.79 1117.5 -66.27 1118.47 -64.76 1119.44 C-47.12 1130.8 -29.2 1141.9 -10.24 1150.92 C-7.64 1152.17 -5.04 1153.45 -2.45 1154.73 C18.71 1165.08 40.18 1174.83 62.59 1182.2 C65.12 1183.04 67.64 1183.9 70.16 1184.77 C78.96 1187.77 87.81 1190.61 96.75 1193.19 C97.14 1193.3 97.14 1193.3 99.11 1193.87 C112.49 1197.65 126.01 1200.53 139.73 1202.76 C142 1203.13 144.27 1203.51 146.54 1203.89 C160.23 1206.16 173.99 1208.12 187.88 1208.62 C188.35 1208.64 188.35 1208.64 190.75 1208.74 C202.83 1209.16 214.91 1209.17 227 1209 C227.95 1208.99 228.89 1208.97 229.87 1208.96 C261.07 1208.41 291.86 1202.45 321.5 1192.94 C322.15 1192.73 322.8 1192.52 323.47 1192.31 C331.58 1189.69 339.3 1186.64 347 1183 C348.3 1182.44 349.6 1181.88 350.91 1181.33 C382 1168.19 409.97 1149.58 435 1127 C436.1 1126.03 437.19 1125.05 438.29 1124.08 C450.92 1112.76 462.43 1100.37 472.63 1086.82 C474.09 1084.88 475.58 1082.95 477.06 1081.03 C483.76 1072.3 489.72 1063.36 495.26 1053.83 C496.16 1052.28 497.06 1050.74 497.97 1049.19 C498.85 1047.68 499.72 1046.16 500.59 1044.65 C500.99 1043.96 501.39 1043.27 501.8 1042.55 C502.15 1041.94 502.51 1041.33 502.87 1040.69 C504.07 1038.89 505.42 1037.48 507 1036 C504.83 1051.87 494.12 1067.9 486.37 1081.58 C485.17 1083.7 483.98 1085.83 482.81 1087.97 C472.06 1107.25 459.06 1125.61 444.52 1142.21 C443.35 1143.59 442.2 1145 441.07 1146.42 C435.77 1153.05 430.12 1159.19 424.1 1165.16 C422.63 1166.62 421.16 1168.1 419.7 1169.57 C414.21 1175.07 408.52 1180.21 402.42 1185.05 C400.09 1186.93 397.88 1188.9 395.69 1190.94 C385.46 1200.11 373.5 1207.52 362 1215 C361.68 1215.21 361.68 1215.21 360.04 1216.28 C350.34 1222.59 340.47 1228.09 330 1233 C329.15 1233.4 328.29 1233.81 327.41 1234.22 C315.79 1239.67 304.14 1244.81 292 1249 C291.54 1249.16 291.54 1249.16 289.23 1249.96 C286.13 1251.03 283.04 1252.08 279.94 1253.12 C278.98 1253.45 278.02 1253.78 277.04 1254.11 C264.3 1258.35 251.37 1261.56 238.19 1264.06 C237.52 1264.19 236.85 1264.32 236.16 1264.45 C221.08 1267.29 205.92 1268.64 190.62 1269.73 C187.29 1269.98 183.95 1270.26 180.62 1270.56 C175.51 1270.99 170.44 1271.19 165.31 1271.19 C164.86 1271.19 164.86 1271.19 162.56 1271.19 C122.93 1270.85 82.57 1266.31 44.45 1255.27 C41.55 1254.43 38.64 1253.64 35.71 1252.92 C-4.32 1243.02 -44.34 1227.11 -80.88 1208.1 C-83.33 1206.83 -85.78 1205.58 -88.23 1204.34 C-128.78 1183.59 -166.77 1158.54 -203 1131 C-203.52 1130.61 -203.52 1130.61 -206.16 1128.61 C-212.91 1123.5 -219.44 1118.17 -225.87 1112.66 C-228.77 1110.18 -231.72 1107.77 -234.69 1105.38 C-239.14 1101.75 -243.43 1097.97 -247.68 1094.11 C-249.7 1092.27 -251.75 1090.47 -253.81 1088.69 C-262.42 1081.18 -270.71 1073.37 -278.73 1065.24 C-281.41 1062.6 -284.22 1060.16 -287.07 1057.71 C-291.81 1053.52 -296.19 1048.99 -300.31 1044.19 C-303.22 1040.8 -306.32 1037.64 -309.5 1034.5 C-313.23 1030.82 -316.8 1027.07 -320.2 1023.08 C-322.37 1020.57 -324.62 1018.13 -326.88 1015.69 C-331.04 1011.12 -334.98 1006.42 -338.86 1001.61 C-340.81 999.24 -342.81 996.96 -344.88 994.69 C-348.75 990.38 -352.31 985.86 -355.87 981.28 C-358.61 977.76 -361.39 974.3 -364.25 970.88 C-389.17 940.57 -410.7 907.48 -431.55 874.3 C-432.95 872.07 -434.36 869.85 -435.77 867.63 C-436.64 866.25 -437.51 864.88 -438.38 863.5 C-438.76 862.9 -439.14 862.3 -439.53 861.69 C-442.94 856.26 -445.97 850.64 -449 845 C-450.01 843.13 -451.03 841.25 -452.04 839.38 C-453.66 836.39 -455.28 833.4 -456.89 830.4 C-459.53 825.52 -462.19 820.65 -464.9 815.8 C-471.83 803.45 -478.03 790.84 -484 778 C-484.44 777.07 -484.88 776.14 -485.33 775.17 C-491.26 762.54 -496.86 749.78 -502.31 736.94 C-502.6 736.25 -502.89 735.57 -503.19 734.86 C-509.18 720.74 -514.94 706.6 -519.88 692.06 C-520.31 690.8 -520.74 689.53 -521.17 688.27 C-522.04 685.72 -522.91 683.17 -523.77 680.62 C-524.89 677.33 -526.01 674.03 -527.14 670.74 C-532.17 655.94 -536.7 641.02 -541 626 C-541.28 625.04 -541.55 624.08 -541.84 623.09 C-548.2 600.74 -553.18 578.1 -557.39 555.25 C-557.82 552.98 -558.26 550.71 -558.7 548.44 C-560.92 537.07 -562.55 525.66 -564.06 514.19 C-564.19 513.19 -564.33 512.2 -564.46 511.17 C-566.53 495.46 -568.18 479.83 -569 464 C-569.09 462.43 -569.18 460.87 -569.26 459.3 C-569.56 454.03 -569.85 448.77 -570.12 443.5 C-570.17 442.67 -570.21 441.84 -570.26 440.98 C-571.26 422.13 -571.12 403.41 -570.25 384.56 C-570.21 383.64 -570.17 382.72 -570.12 381.77 C-569.24 363.07 -567.44 344.56 -565 326 C-564.85 324.85 -564.71 323.7 -564.56 322.51 C-559.7 285.13 -549.88 248.37 -537 213 C-536.47 211.52 -535.94 210.03 -535.41 208.55 C-532.4 200.21 -528.89 192.15 -525.04 184.17 C-523.86 181.7 -522.7 179.22 -521.54 176.74 C-513.78 160.14 -513.78 160.14 -509.33 153.14 C-507.91 150.85 -506.68 148.51 -505.44 146.12 C-498.44 133.16 -489.95 120.68 -481 109 C-480.6 108.47 -480.19 107.95 -479.78 107.4 C-461.54 83.69 -441.53 61.59 -418 43 C-416.99 42.17 -415.99 41.35 -414.95 40.5 C-404.8 32.25 -393.95 25.13 -383 18 C-381.87 17.26 -380.73 16.51 -379.6 15.77 C-338.57 -10.84 -289.93 -25.48 -242 -33 C-241.39 -33.1 -241.39 -33.1 -238.29 -33.62 C-157.89 -45.81 -75.11 -28.35 0 0 Z " transform="translate(573,39)"/>
<path d="M0 0 C400.62 0 801.24 0 1214 0 C1214 33 1214 66 1214 100 C813.71 100.33 413.42 100.66 1 101 C-17.68 72.99 -0.34 33.67 0 0 Z M1093.31 16.5 C1087.45 23.99 1088.72 35.92 1088.81 44.88 C1088.81 46.05 1088.81 47.23 1088.81 48.44 C1088.94 74 1088.94 74 1094 81 C1099.97 86.5 1107.82 87.95 1115.73 88.33 C1117.41 88.38 1119.08 88.42 1120.76 88.45 C1121.66 88.47 1122.57 88.49 1123.5 88.52 C1125.41 88.56 1127.32 88.6 1129.23 88.63 C1132.1 88.69 1134.97 88.76 1137.84 88.83 C1173.57 89.64 1173.57 89.64 1183 82.12 C1185.76 79.7 1187 77.55 1188 74 C1188.23 70.72 1188.19 67.47 1188.12 64.19 C1188.08 61.16 1188.04 58.12 1188 55 C1179.42 55 1170.84 55 1162 55 C1161.67 57.97 1161.34 60.94 1161 64 C1157.29 65.24 1153.84 65.16 1149.97 65.17 C1149.19 65.17 1148.4 65.17 1147.59 65.18 C1145.93 65.18 1144.27 65.19 1142.61 65.19 C1140.08 65.19 1137.54 65.21 1135 65.22 C1133.39 65.23 1131.77 65.23 1130.16 65.23 C1129.4 65.24 1128.65 65.24 1127.87 65.25 C1120.94 65.22 1120.94 65.22 1118 63 C1116.33 57.98 1116.82 52.75 1116.81 47.5 C1116.8 46.35 1116.79 45.19 1116.78 44 C1116.77 42.9 1116.77 41.79 1116.77 40.66 C1116.77 39.64 1116.76 38.63 1116.76 37.59 C1117 35 1117 35 1119 32 C1122.52 30.83 1125.71 30.86 1129.37 30.87 C1130.09 30.87 1130.81 30.87 1131.55 30.86 C1133.07 30.86 1134.59 30.87 1136.11 30.87 C1138.43 30.87 1140.74 30.87 1143.06 30.86 C1144.54 30.86 1146.02 30.87 1147.5 30.87 C1148.19 30.87 1148.88 30.86 1149.59 30.86 C1152.87 30.88 1155.86 30.99 1159 32 C1159.33 33.15 1159.33 33.15 1161 39 C1169.58 39 1178.16 39 1187 39 C1187 21.12 1187 21.12 1182.88 14.69 C1179.45 11.49 1176.45 10.23 1172 9 C1171.7 8.91 1171.7 8.91 1170.21 8.48 C1167.65 7.93 1165.3 7.86 1162.69 7.84 C1161.63 7.83 1160.56 7.82 1159.47 7.81 C1158.32 7.81 1157.18 7.8 1156 7.8 C1154.81 7.79 1153.63 7.79 1152.4 7.78 C1149.89 7.77 1147.37 7.76 1144.86 7.76 C1141.04 7.75 1137.23 7.72 1133.41 7.69 C1130.96 7.68 1128.51 7.68 1126.06 7.67 C1124.93 7.66 1123.81 7.65 1122.64 7.63 C1111.86 7.66 1101.47 8.91 1093.31 16.5 Z M45 9 C45 34.74 45 60.48 45 87 C47.66 88.33 49.69 88.11 52.66 88.1 C53.79 88.09 54.91 88.09 56.06 88.09 C56.65 88.08 56.65 88.08 59.62 88.06 C60.81 88.06 61.99 88.05 63.21 88.05 C66.14 88.04 69.07 88.02 72 88 C73.17 84.48 73.13 81.72 73.13 78.01 C73.13 77.3 73.13 76.59 73.13 75.86 C73.14 73.52 73.14 71.18 73.13 68.84 C73.13 67.22 73.13 65.59 73.14 63.97 C73.14 60.56 73.14 57.16 73.13 53.75 C73.12 49.38 73.13 45.01 73.13 40.65 C73.14 37.29 73.14 33.93 73.13 30.58 C73.13 28.97 73.13 27.36 73.14 25.74 C73.14 23.49 73.13 21.24 73.13 18.99 C73.13 17.71 73.13 16.43 73.13 15.11 C73 12 73 12 72 9 C63.09 9 54.18 9 45 9 Z M240 9 C239.67 16.92 239.34 24.84 239 33 C237.02 32.01 235.04 31.02 233 30 C226.2 28.54 218.92 28.79 212 29 C210.98 29.03 209.97 29.06 208.92 29.09 C202.55 29.42 197.25 30.19 192 34 C187.64 38.59 185.73 42.74 185.16 49.05 C183.92 71.44 183.92 71.44 188 80 C191.37 84.49 196.66 86.72 202 88 C206.33 88.37 210.63 88.43 214.98 88.39 C217 88.38 219.01 88.39 221.02 88.41 C228.05 88.39 233.64 88.07 240 85 C240.33 85.5 240.33 85.5 242 88 C248.93 88 255.86 88 263 88 C264.16 84.52 264.14 81.41 264.13 77.79 C264.13 77.06 264.13 76.33 264.13 75.58 C264.14 73.16 264.14 70.75 264.13 68.34 C264.13 66.66 264.13 64.99 264.14 63.31 C264.14 59.8 264.14 56.29 264.13 52.79 C264.12 48.28 264.13 43.77 264.13 39.26 C264.14 35.81 264.14 32.35 264.13 28.89 C264.13 27.23 264.13 25.57 264.14 23.9 C264.14 21.59 264.13 19.27 264.13 16.95 C264.13 16.6 264.13 16.6 264.14 14.85 C264.13 13.23 264.07 11.62 264 10 C263.84 9.84 263.84 9.84 263 9 C261.29 8.91 259.58 8.89 257.87 8.9 C257.41 8.9 257.41 8.9 255.05 8.91 C253.86 8.92 252.67 8.93 251.44 8.94 C247.66 8.96 243.89 8.98 240 9 Z M629 9 C628.67 9.33 628.34 9.66 628 10 C627.93 12.86 627.91 15.7 627.94 18.56 C627.94 19.37 627.95 20.18 627.95 21.01 C627.96 23 627.98 25 628 27 C630.44 28.22 632.03 28.13 634.75 28.13 C635.69 28.13 636.63 28.14 637.59 28.14 C638.57 28.13 639.55 28.13 640.56 28.12 C641.05 28.13 641.05 28.13 643.54 28.14 C644.01 28.14 644.01 28.14 646.38 28.13 C647.24 28.13 648.1 28.13 648.99 28.13 C649.32 28.11 649.32 28.11 651 28 C651.33 27.67 651.66 27.34 652 27 C652.09 25.66 652.11 24.31 652.1 22.96 C652.1 22.56 652.1 22.56 652.09 20.51 C652.08 19.66 652.07 18.81 652.06 17.94 C652.06 17.08 652.05 16.23 652.05 15.35 C652.04 13.23 652.02 11.12 652 9 C648.19 8.97 644.38 8.95 640.56 8.94 C639.47 8.93 638.39 8.92 637.26 8.91 C636.75 8.91 636.75 8.91 634.13 8.9 C633.17 8.9 632.21 8.89 631.22 8.89 C630.49 8.92 629.76 8.96 629 9 Z M897 9 C897 34.74 897 60.48 897 87 C900 88.5 903.08 88.14 906.37 88.13 C906.75 88.13 906.75 88.13 908.67 88.13 C911.19 88.14 913.71 88.14 916.22 88.13 C917.97 88.13 919.71 88.13 921.45 88.14 C925.11 88.14 928.77 88.14 932.42 88.13 C937.12 88.12 941.81 88.13 946.51 88.13 C950.11 88.14 953.71 88.14 957.31 88.13 C959.05 88.13 960.78 88.13 962.51 88.14 C964.93 88.14 967.34 88.13 969.76 88.13 C970.12 88.13 970.12 88.13 971.95 88.14 C973.63 88.13 975.32 88.07 977 88 C977.33 87.67 977.66 87.34 978 87 C978.1 85.38 978.13 83.75 978.13 82.12 C978.13 81.14 978.14 80.16 978.14 79.14 C978.13 78.1 978.13 77.07 978.12 76 C978.13 74.96 978.13 73.93 978.14 72.86 C978.14 71.87 978.13 70.89 978.13 69.88 C978.13 69.42 978.13 69.42 978.13 67.12 C978.09 66.42 978.04 65.72 978 65 C977.67 64.67 977.34 64.34 977 64 C975.37 63.88 973.74 63.82 972.11 63.79 C971.59 63.78 971.59 63.78 968.91 63.73 C967.8 63.72 966.68 63.7 965.53 63.68 C965.02 63.67 965.02 63.67 962.43 63.63 C958.6 63.56 954.77 63.5 950.94 63.44 C946.66 63.37 946.66 63.37 925 63 C924.67 45.18 924.34 27.36 924 9 C915.09 9 906.18 9 897 9 Z M993 9 C993 34.74 993 60.48 993 87 C996 88.5 999.08 88.14 1002.37 88.13 C1002.75 88.13 1002.75 88.13 1004.67 88.13 C1007.19 88.14 1009.71 88.14 1012.22 88.13 C1013.97 88.13 1015.71 88.13 1017.45 88.14 C1021.11 88.14 1024.77 88.14 1028.42 88.13 C1033.12 88.12 1037.81 88.13 1042.51 88.13 C1046.11 88.14 1049.71 88.14 1053.31 88.13 C1055.05 88.13 1056.78 88.13 1058.51 88.14 C1060.93 88.14 1063.34 88.13 1065.76 88.13 C1066.12 88.13 1066.12 88.13 1067.95 88.14 C1069.63 88.13 1071.32 88.07 1073 88 C1073.33 87.67 1073.66 87.34 1074 87 C1074.1 85.38 1074.13 83.75 1074.13 82.12 C1074.13 81.14 1074.14 80.16 1074.14 79.14 C1074.13 78.1 1074.13 77.07 1074.12 76 C1074.13 74.96 1074.13 73.93 1074.14 72.86 C1074.14 71.87 1074.13 70.89 1074.13 69.88 C1074.13 69.42 1074.13 69.42 1074.13 67.12 C1074.09 66.42 1074.04 65.72 1074 65 C1073.67 64.67 1073.34 64.34 1073 64 C1071.37 63.88 1069.74 63.82 1068.11 63.79 C1067.59 63.78 1067.59 63.78 1064.91 63.73 C1063.8 63.72 1062.68 63.7 1061.53 63.68 C1061.02 63.67 1061.02 63.67 1058.43 63.63 C1054.6 63.56 1050.77 63.5 1046.94 63.44 C1042.66 63.37 1042.66 63.37 1021 63 C1020.67 45.18 1020.34 27.36 1020 9 C1011.09 9 1002.18 9 993 9 Z M475 19 C475 22.63 475 26.26 475 30 C473.56 29.96 472.11 29.92 470.62 29.88 C468.16 29.8 468.16 29.8 466 30 C465.34 30.66 464.68 31.32 464 32 C463.86 34.58 463.81 37.05 463.88 39.62 C463.88 40.33 463.89 41.04 463.9 41.77 C463.93 43.51 463.96 45.26 464 47 C467.64 49.43 469.71 49.16 474 49 C474.01 49.72 474.03 50.43 474.04 51.17 C474.12 54.45 474.22 57.72 474.31 61 C474.34 62.13 474.36 63.25 474.38 64.41 C474.59 70.92 475.16 76.1 478 82 C482.69 86.57 487.07 88.27 493.44 88.86 C498 89.11 502.51 89 507.06 88.81 C508 88.79 508.95 88.78 509.92 88.76 C516.03 88.51 520.91 87.53 526 84 C528.83 81.31 530.75 78.75 532 75 C532.07 72.61 532.08 70.21 532.06 67.81 C532.04 65.56 532.02 63.32 532 61 C525.07 61 518.14 61 511 61 C510.67 63.97 510.34 66.94 510 70 C504.04 70.29 504.04 70.29 502 70 C500.39 68.75 500.39 68.75 499 67 C498.66 65.01 498.66 65.01 498.71 62.77 C498.71 62.37 498.71 62.37 498.74 60.34 C498.76 59.5 498.79 58.67 498.81 57.81 C498.82 57.39 498.82 57.39 498.85 55.25 C498.89 53.17 498.94 51.08 499 49 C499.76 49.01 500.52 49.01 501.31 49.02 C504.77 49.04 508.23 49.05 511.69 49.06 C512.89 49.07 514.08 49.08 515.32 49.09 C516.48 49.09 517.63 49.09 518.82 49.1 C519.36 49.1 519.36 49.1 522.05 49.11 C524.81 49.01 527.31 48.63 530 48 C530.03 45.19 530.05 42.38 530.06 39.56 C530.07 39.16 530.07 39.16 530.09 37.13 C530.1 35.09 530.05 33.04 530 31 C529.84 30.84 529.84 30.84 529 30 C526.78 29.91 524.56 29.89 522.34 29.9 C521.68 29.9 521.01 29.91 520.33 29.91 C518.2 29.91 516.07 29.92 513.94 29.94 C512.5 29.94 511.06 29.95 509.62 29.95 C506.08 29.96 502.54 29.98 499 30 C499 26.37 499 22.74 499 19 C496.21 18.07 494.5 17.87 491.62 17.87 C490.78 17.87 489.94 17.86 489.08 17.86 C488.21 17.87 487.34 17.87 486.44 17.88 C485.56 17.87 484.69 17.87 483.78 17.86 C482.95 17.86 482.11 17.87 481.25 17.87 C480.48 17.87 479.71 17.87 478.92 17.87 C477 18 477 18 475 19 Z M114 34 C113.67 32.68 113.34 31.36 113 30 C110.06 29.95 107.13 29.91 104.19 29.88 C103.35 29.86 102.52 29.84 101.66 29.82 C101.26 29.82 101.26 29.82 99.23 29.8 C98.49 29.79 97.75 29.78 96.99 29.77 C95 30 95 30 92 32 C91.95 39.49 91.91 46.99 91.89 54.48 C91.88 57.03 91.87 59.58 91.85 62.13 C91.82 65.79 91.81 69.45 91.8 73.11 C91.79 74.26 91.78 75.4 91.77 76.58 C91.77 77.64 91.77 78.7 91.77 79.79 C91.77 80.73 91.76 81.66 91.76 82.63 C92 85 92 85 94 88 C97.48 88.03 100.96 88.05 104.44 88.06 C105.43 88.07 106.42 88.08 107.45 88.09 C108.39 88.09 109.34 88.09 110.31 88.1 C110.75 88.1 110.75 88.1 112.96 88.11 C113.63 88.08 114.31 88.04 115 88 C115.33 87.67 115.66 87.34 116 87 C116.15 84.52 116.23 82.06 116.28 79.57 C116.3 78.82 116.32 78.08 116.34 77.31 C116.4 74.91 116.45 72.52 116.5 70.12 C116.57 66.98 116.64 63.84 116.72 60.7 C116.73 59.97 116.75 59.25 116.76 58.5 C116.84 55.41 117.02 52.95 118 50 C120.81 49.2 123.31 48.87 126.22 48.87 C126.62 48.87 126.62 48.87 128.6 48.86 C129.41 48.87 130.23 48.87 131.06 48.88 C131.88 48.87 132.69 48.87 133.53 48.86 C134.32 48.86 135.1 48.87 135.91 48.87 C136.62 48.87 137.34 48.87 138.07 48.87 C140 49 140 49 143 50 C144.09 59.06 144.07 68.05 143.96 77.16 C143.96 77.65 143.96 77.65 143.94 80.1 C143.93 80.97 143.91 81.84 143.9 82.74 C144 85 144 85 145 88 C148.65 88.03 152.29 88.05 155.94 88.06 C156.98 88.07 158.02 88.08 159.09 88.09 C160.08 88.09 161.07 88.09 162.09 88.1 C163.01 88.1 163.92 88.11 164.87 88.11 C165.57 88.08 166.27 88.04 167 88 C167.33 87.67 167.66 87.34 168 87 C168.14 84.23 168.21 81.49 168.24 78.72 C168.24 78.3 168.24 78.3 168.26 76.18 C168.28 74.39 168.29 72.6 168.3 70.81 C168.31 68.1 168.36 65.4 168.4 62.69 C168.56 44.94 168.56 44.94 164 38 C160.48 34.15 157.03 31.54 152 30 C148.61 29.57 145.23 29.4 141.81 29.25 C141.36 29.22 141.36 29.22 139.1 29.08 C130.07 28.65 122.16 30.1 114 34 Z M570 34 C569.67 32.68 569.34 31.36 569 30 C565.69 29.97 562.38 29.95 559.06 29.94 C558.12 29.93 557.17 29.92 556.2 29.91 C555.3 29.91 554.4 29.91 553.47 29.9 C552.64 29.9 551.81 29.89 550.95 29.89 C550.63 29.91 550.63 29.91 549 30 C548.67 30.33 548.34 30.66 548 31 C547.9 32.74 547.87 34.49 547.87 36.24 C547.87 37.36 547.86 38.47 547.86 39.63 C547.86 40.84 547.87 42.06 547.87 43.31 C547.87 44.55 547.87 45.79 547.86 47.07 C547.86 49.69 547.86 52.32 547.87 54.95 C547.88 58.32 547.87 61.69 547.87 65.07 C547.86 68.27 547.86 71.48 547.87 74.69 C547.87 75.9 547.86 77.12 547.86 78.37 C547.86 79.49 547.87 80.61 547.87 81.76 C547.87 82.75 547.87 83.74 547.87 84.76 C547.91 85.5 547.96 86.24 548 87 C548.33 87.33 548.66 87.66 549 88 C550.46 88.1 551.93 88.13 553.4 88.13 C554.29 88.13 555.18 88.14 556.1 88.14 C557.04 88.13 557.97 88.13 558.94 88.12 C559.87 88.13 560.8 88.13 561.76 88.14 C562.21 88.14 562.21 88.14 564.46 88.13 C564.88 88.13 564.88 88.13 566.95 88.13 C569 88 569 88 571 87 C571.01 86.13 571.03 85.26 571.04 84.36 C571.11 81.09 571.18 77.83 571.26 74.57 C571.3 73.16 571.32 71.75 571.35 70.35 C571.38 68.31 571.43 66.28 571.49 64.25 C571.51 63.03 571.54 61.81 571.57 60.55 C572.06 56.54 573.03 51.97 576 49 C578.02 48.93 580.04 48.92 582.06 48.94 C582.61 48.94 582.61 48.94 585.41 48.96 C586.26 48.98 587.12 48.99 588 49 C589.32 51.97 590.64 54.94 592 58 C595.13 58.03 598.25 58.05 601.38 58.06 C602.26 58.07 603.15 58.08 604.07 58.09 C604.5 58.09 604.5 58.09 606.65 58.1 C607.04 58.1 607.04 58.1 609.03 58.11 C611 58 611 58 613 57 C613.27 48.78 613.36 41.91 609 34.69 C605.48 30.9 600.95 29.86 596 29 C586.99 28.12 577.89 29.43 570 34 Z M283 30 C282.67 30.33 282.34 30.66 282 31 C281.87 33.71 281.81 36.39 281.8 39.09 C281.79 39.91 281.79 40.74 281.78 41.58 C281.77 43.33 281.76 45.07 281.76 46.82 C281.75 49.46 281.72 52.11 281.69 54.75 C281.68 56.45 281.68 58.15 281.67 59.84 C281.66 60.63 281.65 61.41 281.63 62.21 C281.66 68.96 283.22 74.87 286.56 80.75 C292.06 85.83 298.06 88.27 305.53 88.63 C307.85 88.63 310.18 88.61 312.5 88.56 C313.66 88.57 314.82 88.58 316.01 88.6 C323.47 88.53 329.32 87.34 336 84 C336.16 84.66 336.16 84.66 337 88 C340.12 88.06 343.25 88.09 346.38 88.12 C347.26 88.14 348.15 88.16 349.07 88.18 C349.92 88.18 350.77 88.19 351.65 88.2 C352.43 88.21 353.22 88.22 354.03 88.23 C356 88 356 88 358 86 C358.26 83.77 358.26 83.77 358.27 80.96 C358.28 79.9 358.29 78.85 358.3 77.77 C358.3 76.63 358.3 75.49 358.3 74.32 C358.3 73.73 358.3 73.73 358.31 70.78 C358.32 68.31 358.32 65.84 358.32 63.37 C358.31 59.58 358.34 55.79 358.36 52.01 C358.36 49.61 358.36 47.21 358.36 44.82 C358.37 43.68 358.38 42.54 358.39 41.37 C358.39 40.84 358.39 40.84 358.37 38.17 C358.37 37.25 358.37 36.32 358.37 35.36 C358 33 358 33 356.72 31.2 C353.7 29.1 350.1 29.65 346.56 29.75 C345.8 29.76 345.03 29.76 344.25 29.77 C340.65 29.82 337.48 30.03 334 31 C333.99 31.98 333.98 32.96 333.97 33.97 C333.93 37.6 333.87 41.24 333.79 44.88 C333.76 46.45 333.74 48.03 333.73 49.6 C333.71 51.86 333.66 54.13 333.61 56.39 C333.61 56.74 333.61 56.74 333.61 58.52 C333.51 61.88 333.22 63.71 331.15 66.41 C327.19 69.34 323.29 69.21 318.56 69.25 C317.24 69.28 315.93 69.3 314.57 69.33 C311 69 311 69 308.81 67.94 C307 66 307 66 306.5 62.68 C306.48 61.32 306.48 59.95 306.5 58.59 C306.49 57.87 306.48 57.15 306.47 56.41 C306.44 54.11 306.44 51.8 306.44 49.5 C306.43 47.2 306.42 44.89 306.4 42.59 C306.38 41.16 306.38 39.73 306.39 38.29 C306.36 35.48 306.29 33.46 304.77 31.06 C302.49 29.7 301.01 29.64 298.37 29.67 C297.48 29.68 296.59 29.68 295.68 29.69 C295.21 29.7 295.21 29.7 292.88 29.75 C291.94 29.76 291.01 29.76 290.05 29.77 C285.08 29.82 285.08 29.82 283 30 Z M381 34 C376.34 38.57 376.34 38.57 375.53 41.99 C375.36 44.18 375.37 46.3 375.44 48.5 C375.43 49.23 375.42 49.97 375.4 50.72 C375.47 55.87 376.57 58.96 380 63 C383.25 64.38 383.25 64.38 386 65 C386 65.66 386 66.32 386 67 C382.37 67 378.74 67 375 67 C374.66 72.49 375.32 76.17 378 81 C381.93 85.01 385.55 86.97 391 88 C394.31 88.29 397.6 88.33 400.92 88.34 C401.86 88.34 402.8 88.35 403.77 88.36 C405.76 88.37 407.74 88.37 409.72 88.37 C412.73 88.37 415.73 88.41 418.73 88.45 C438.18 88.56 438.18 88.56 446 84 C449.48 80.78 450.96 77.6 452 73 C452.66 67.02 452.34 62 449.35 56.7 C447 53.74 444.43 52.52 441 51 C440.34 51 439.68 51 439 51 C439 50.34 439 49.68 439 49 C442.3 49 445.6 49 449 49 C448.6 39.09 448.6 39.09 445.88 35.56 C439.49 29.87 432.96 29.47 424.73 29.12 C423.16 29.08 421.58 29.04 420 29 C419.11 28.98 418.21 28.96 417.29 28.93 C389.46 28.36 389.46 28.36 381 34 Z M629 30 C627.73 32.54 627.87 34.31 627.87 37.15 C627.87 38.23 627.86 39.3 627.86 40.41 C627.86 41.57 627.87 42.74 627.87 43.94 C627.87 45.13 627.87 46.32 627.86 47.55 C627.86 50.07 627.87 52.59 627.87 55.11 C627.87 58.98 627.87 62.86 627.86 66.73 C627.86 69.17 627.87 71.62 627.87 74.06 C627.87 75.23 627.86 76.39 627.86 77.59 C627.86 78.67 627.87 79.74 627.87 80.85 C627.87 81.8 627.87 82.75 627.87 83.72 C628 86 628 86 629 88 C632.65 88.03 636.29 88.05 639.94 88.06 C640.98 88.07 642.02 88.08 643.09 88.09 C643.59 88.09 643.59 88.09 646.09 88.1 C647.01 88.1 647.92 88.11 648.87 88.11 C649.57 88.08 650.27 88.04 651 88 C651.33 87.67 651.66 87.34 652 87 C652.1 85.26 652.13 83.51 652.13 81.76 C652.13 80.64 652.14 79.53 652.14 78.37 C652.14 77.16 652.13 75.94 652.13 74.69 C652.13 73.45 652.13 72.21 652.14 70.93 C652.14 68.31 652.14 65.68 652.13 63.05 C652.12 59.68 652.13 56.31 652.13 52.93 C652.14 49.73 652.14 46.52 652.13 43.31 C652.13 42.1 652.14 40.88 652.14 39.63 C652.14 38.51 652.13 37.39 652.13 36.24 C652.13 35.25 652.13 34.26 652.13 33.24 C652.09 32.5 652.04 31.76 652 31 C651.67 30.67 651.34 30.34 651 30 C649.37 29.91 647.73 29.89 646.09 29.9 C645.6 29.9 645.6 29.9 643.09 29.91 C642.57 29.92 642.57 29.92 639.94 29.94 C639.42 29.94 639.42 29.94 636.77 29.95 C634.18 29.96 631.59 29.98 629 30 Z M675.19 35.31 C670.55 41.01 669.06 46.42 668.97 53.62 C669.02 56.61 669.12 59.58 669.25 62.56 C669.28 63.58 669.3 64.59 669.33 65.64 C669.59 72.06 670.24 76.8 674.58 81.83 C675.13 82.3 675.68 82.77 676.25 83.25 C676.52 83.49 676.52 83.49 677.89 84.7 C683.5 88.15 689.51 88.31 695.9 88.3 C696.73 88.31 697.57 88.31 698.43 88.31 C700.18 88.32 701.94 88.32 703.7 88.32 C706.36 88.31 709.02 88.34 711.69 88.36 C713.4 88.36 715.12 88.36 716.84 88.36 C717.62 88.37 718.41 88.38 719.21 88.39 C725.73 88.34 731.74 86.99 737.34 83.57 C743.08 78.37 743.08 78.37 744 74 C744.07 71.72 744.06 69.46 743.97 67.18 C744 64.94 744.46 63.16 745 61 C745.65 51.25 744.48 43.22 739 35 C734.11 30.27 727.52 29.59 721 29 C718 28.87 715 28.86 712 28.88 C711.59 28.88 711.59 28.88 709.51 28.89 C682.71 29.13 682.71 29.13 675.19 35.31 Z M790.92 29.05 C772.2 29.62 772.2 29.62 765.12 35.31 C761.12 40.38 760.59 45.24 760.75 51.54 C761.14 55.38 762 57.66 764 61 C767.12 63.31 767.12 63.31 770 65 C770.33 65.66 770.66 66.32 771 67 C767.7 67 764.4 67 761 67 C759.86 71.57 760.31 73.46 761.86 77.75 C764.24 82.44 768.05 85.05 772.69 87.31 C782.46 89.34 792.47 89.14 802.4 88.87 C804.56 88.81 806.73 88.78 808.89 88.76 C817.09 88.58 824.57 87.81 832 84 C835.46 80.96 836.79 77.77 837.75 73.25 C838.34 67.98 837.89 62.96 835.69 58.12 C832.47 54.08 829.97 51.66 825 50 C828.3 49.67 831.6 49.34 835 49 C834.02 38.46 834.02 38.46 831.71 35.16 C822.97 27.77 810.37 28.98 799.56 28.88 C796.68 28.91 793.8 28.98 790.92 29.05 Z " transform="translate(1142,852)"/>
<path d="M0 0 C0.47 -0.01 0.47 -0.01 2.85 -0.07 C7.07 -0.09 9.89 0.03 13.69 1.96 C16.23 5.23 16.17 7.33 16.06 11.44 C16.05 12.67 16.04 13.89 16.03 15.16 C15.56 18.38 15.56 18.38 14.22 20.25 C9.82 23.25 4.72 22.56 -0.38 22.56 C-1.28 22.57 -2.19 22.59 -3.12 22.6 C-4 22.6 -4.87 22.6 -5.78 22.61 C-6.18 22.61 -6.18 22.61 -8.2 22.62 C-10.73 22.34 -12.3 21.75 -14.44 20.38 C-16.87 15.15 -17.17 10.12 -15.69 4.56 C-12.45 -1.11 -5.73 0.01 0 0 Z " transform="translate(1366.4375,899.625)"/>
<path d="M0 0 C9.24 0 18.48 0 28 0 C27.34 1.98 26.68 3.96 26 6 C22.12 7.94 17.33 7.23 13.06 7.25 C12.05 7.27 11.03 7.29 9.99 7.31 C9.01 7.32 8.04 7.32 7.04 7.33 C6.14 7.34 5.25 7.35 4.33 7.36 C2 7 2 7 0.19 5.48 C-0.01 5.24 -0.01 5.24 -1 4 C-0.67 2.68 -0.34 1.36 0 0 Z " transform="translate(1836,917)"/>
<path d="M0 0 C3.52 -0.03 7.04 -0.05 10.56 -0.06 C11.55 -0.07 12.54 -0.08 13.56 -0.09 C18.83 -0.11 23.82 0.08 29 1 C28.67 2.32 28.34 3.64 28 5 C5.38 6.69 5.38 6.69 0 4 C0 2.68 0 1.36 0 0 Z " transform="translate(1927,919)"/>
<path d="M0 0 C1.39 -0.1 2.79 -0.13 4.19 -0.13 C4.62 -0.13 4.62 -0.13 6.81 -0.14 C7.72 -0.13 8.63 -0.13 9.56 -0.12 C10.44 -0.13 11.33 -0.13 12.24 -0.14 C17.58 -0.13 22.71 0.22 28 1 C27.67 2.32 27.34 3.64 27 5 C18.23 5.71 9.75 6.37 1 5 C0.34 3.68 -0.32 2.36 -1 1 C-0.67 0.67 -0.34 0.34 0 0 Z " transform="translate(1542,919)"/>
<path d="M0 0 C0.33 0.99 0.66 1.98 1 3 C-7.91 3 -16.82 3 -26 3 C-26 2.01 -26 1.02 -26 0 C-18.28 -2.94 -7.44 -4.09 0 0 Z " transform="translate(1862,899)"/>
<path d="M0 0 C0.59 -0 0.59 -0 3.56 -0.02 C7.07 0.26 9.79 0.82 13 2.25 C13.33 3.24 13.66 4.23 14 5.25 C10.06 5.34 6.13 5.39 2.19 5.44 C1.63 5.45 1.63 5.45 -1.21 5.51 C-2.28 5.52 -3.35 5.53 -4.46 5.54 C-4.95 5.55 -4.95 5.55 -7.46 5.59 C-10 5.25 -10 5.25 -11.85 3.73 C-12.23 3.24 -12.61 2.75 -13 2.25 C-8.52 0.53 -4.79 -0.02 0 0 Z " transform="translate(1554,896.75)"/>
<path d="M0 0 C0.59 -0.01 0.59 -0.01 3.56 -0.04 C7.09 0.19 9.78 0.74 13 2.19 C13.33 3.18 13.66 4.17 14 5.19 C9.88 5.22 5.75 5.23 1.62 5.25 C1.04 5.25 1.04 5.25 -1.94 5.28 C-2.5 5.28 -2.5 5.28 -5.34 5.29 C-5.85 5.29 -5.85 5.29 -8.48 5.3 C-11 5.19 -11 5.19 -13 4.19 C-13 3.2 -13 2.21 -13 1.19 C-8.62 0.35 -4.45 0.02 0 0 Z " transform="translate(1940,896.8125)"/>
<path d="M0 0 C0.66 0.66 1.32 1.32 2 2 C1.34 2 0.68 2 0 2 C0 1.34 0 0.68 0 0 Z " transform="translate(930,324)"/>
</g>
<g fill="#000">
<path d="M0 0 C0.52 -0 0.52 -0 3.17 -0 C20.14 0.02 36.75 0.68 53.56 3.25 C54.72 3.43 55.88 3.6 57.07 3.79 C139.93 16.85 217.69 52.06 286.56 99.25 C287.3 99.75 288.03 100.25 288.79 100.77 C306.08 112.66 322.68 125.51 338.86 138.85 C340.42 140.14 342 141.4 343.57 142.67 C349.53 147.47 355.2 152.51 360.8 157.71 C362.97 159.7 365.15 161.65 367.38 163.56 C378.71 173.46 389.42 184 400.06 194.62 C400.63 195.19 401.19 195.75 401.78 196.33 C407.37 201.91 412.92 207.48 418.05 213.49 C420.58 216.43 423.27 219.24 425.94 222.06 C430.59 227.03 435.01 232.11 439.26 237.42 C441.92 240.69 444.68 243.87 447.44 247.06 C453.38 253.95 459.01 261.04 464.56 268.25 C465.16 269.02 465.76 269.79 466.38 270.59 C492.72 304.63 516.62 340.64 537.56 378.25 C538.07 379.15 538.57 380.06 539.09 380.99 C546.16 393.72 552.85 406.62 559.38 419.62 C559.74 420.34 560.1 421.06 560.47 421.8 C561.49 423.83 562.51 425.86 563.52 427.9 C564.11 429.08 564.69 430.25 565.3 431.47 C566.56 434.25 566.56 434.25 566.56 436.25 C565.52 436.29 564.47 436.34 563.4 436.39 C506.13 438.89 506.13 438.89 486.56 445.25 C486.25 444.63 485.94 444.02 485.62 443.38 C476.95 426.22 467.55 409.69 457.56 393.25 C457.28 392.78 457.28 392.78 455.83 390.37 C434.91 355.74 410.86 322.87 384.64 292.08 C381.82 288.76 379.08 285.4 376.38 282 C370.51 274.8 364.05 268.17 357.65 261.45 C354.97 258.62 352.31 255.77 349.65 252.91 C341.23 243.88 332.8 234.89 323.39 226.86 C321.53 225.22 319.8 223.52 318.06 221.75 C314.4 218.04 310.52 214.64 306.56 211.25 C305.56 210.39 304.57 209.52 303.54 208.63 C288 195.21 272.11 182.42 255.56 170.25 C254.78 169.67 254 169.1 253.2 168.5 C242.57 160.67 231.75 153.25 220.56 146.25 C219.85 145.8 219.14 145.36 218.41 144.9 C206.32 137.35 194.01 130.19 181.56 123.25 C180.81 122.83 180.06 122.41 179.28 121.97 C128.5 93.79 71.25 74.31 13.56 67.25 C12.66 67.13 11.75 67.02 10.82 66.9 C-53.21 59.01 -119.76 70.77 -175.12 104.44 C-177.97 106.29 -180.71 108.23 -183.44 110.25 C-184.05 110.7 -184.67 111.14 -185.31 111.6 C-193.77 117.74 -201.78 124.12 -209.44 131.25 C-210.81 132.44 -212.18 133.63 -213.56 134.81 C-221.37 141.65 -227.99 149.13 -234.44 157.25 C-235.33 158.35 -236.21 159.44 -237.1 160.54 C-256.51 184.64 -272.42 212.95 -282.44 242.25 C-282.77 242.25 -283.1 242.25 -283.44 242.25 C-282.98 233.83 -281.03 225.99 -278.81 217.88 C-278.63 217.21 -278.46 216.55 -278.27 215.87 C-266.98 174.26 -248.44 135.01 -221.44 101.25 C-220.99 100.68 -220.54 100.12 -220.08 99.54 C-207.58 84 -193.25 69.2 -177.09 57.47 C-175.4 56.22 -173.74 54.94 -172.09 53.64 C-123.15 15.8 -60.98 0.04 0 0 Z " transform="translate(489.4375,121.75)"/>
<path d="M0 0 C2.06 -0 4.13 -0 6.19 -0.01 C13.46 -0.01 20.73 -0.02 28 -0.02 C33.93 -0.02 39.86 -0.02 45.79 -0.04 C157.16 -0.3 157.16 -0.3 179.74 17.17 C192.51 28.67 196.06 44.21 198.39 60.54 C198.94 64.74 199.39 68.94 199.74 73.17 C199.78 73.66 199.78 73.66 200 76.13 C201.04 89.64 200.93 103.18 200.92 116.72 C200.92 119.58 200.93 122.45 200.95 125.31 C201.29 198.85 201.29 198.85 186.11 219.42 C176.08 231.13 163.03 236.85 148.1 239.55 C122.45 243.44 96.16 243.33 70.29 243.34 C67.7 243.34 65.1 243.34 62.51 243.35 C57.1 243.35 51.69 243.35 46.29 243.35 C40.82 243.35 35.35 243.36 29.89 243.37 C-22.71 243.5 -22.71 243.5 -44.09 242.28 C-44.78 242.24 -45.47 242.2 -46.18 242.16 C-67.4 240.91 -90.82 239.25 -107.07 223.92 C-121.5 208.43 -123.81 186.32 -125.08 165.96 C-125.14 164.71 -125.2 163.46 -125.26 162.17 C-125.28 161.74 -125.28 161.74 -125.39 159.6 C-130.86 50.92 -130.86 50.92 -111.72 24.95 C-109.69 22.47 -107.66 20.29 -105.26 18.17 C-104.64 17.61 -104.01 17.06 -103.37 16.49 C-77.71 -5.02 -31.28 0.01 0 0 Z M-46.07 67.66 C-54.61 76.53 -55.43 89.49 -56.26 101.17 C-56.57 108.14 -56.59 115.1 -56.58 122.08 C-56.57 125.23 -56.6 128.38 -56.62 131.53 C-56.72 161.17 -56.72 161.17 -49.26 171.17 C-42.58 178.55 -35.93 181.47 -26.26 183.17 C85.09 195.97 85.09 195.97 118.74 177.17 C123.84 173.55 126.93 169.11 128.96 163.21 C135.19 138.81 136.7 97.15 125.74 74.17 C121.4 67.48 116.12 63.94 108.8 60.98 C88.32 55.55 64.58 58.01 43.51 58.04 C39.54 58.04 35.57 58.04 31.6 58.03 C-34.35 57.95 -34.35 57.95 -46.07 67.66 Z " transform="translate(715.2603814601898,572.8327429294586)"/>
<path d="M0 0 C41.58 0 83.16 0 126 0 C130.29 6.27 134.58 12.54 139 19 C145.63 28.19 145.63 28.19 148.88 32.66 C152.31 37.4 155.62 42.21 158.91 47.04 C162.66 52.52 166.47 57.95 170.31 63.36 C174.22 68.9 178.12 74.44 182 80 C186.32 86.18 190.65 92.35 195 98.5 C199.95 105.5 204.87 112.53 209.79 119.56 C213.99 125.57 218.22 131.57 222.46 137.56 C226.36 143.09 230.25 148.64 234.12 154.19 C238.33 160.2 242.55 166.21 246.81 172.19 C247.23 172.77 247.64 173.35 248.07 173.95 C250.88 177.88 250.88 177.88 252 179 C253.52 179.07 255.04 179.08 256.56 179.06 C257.39 179.05 258.22 179.04 259.07 179.04 C259.7 179.02 260.34 179.01 261 179 C261.07 146.32 260.9 113.66 260.54 80.98 C260.44 72.15 260.34 63.31 260.25 54.47 C260.22 51.47 260.19 48.47 260.15 45.47 C259.99 30.31 260 15.16 260 0 C283.43 0 306.86 0 331 0 C331 78.21 331 156.42 331 237 C310.64 237.37 290.29 237.74 269.31 238.12 C262.9 238.29 256.5 238.45 249.9 238.62 C242.02 238.7 242.02 238.7 238.32 238.72 C235.09 238.75 231.87 238.86 228.64 238.97 C209.52 239.57 209.52 239.57 203.58 235.23 C199.5 231.03 196.64 226.31 194.05 221.09 C192.72 218.45 191.09 216.1 189.34 213.72 C188.39 212.31 187.45 210.91 186.5 209.5 C181.77 202.52 176.91 195.66 171.95 188.84 C166.09 180.77 160.39 172.58 154.68 164.4 C152.09 160.7 149.48 157 146.88 153.31 C146.39 152.62 145.9 151.93 145.4 151.22 C144.42 149.84 143.44 148.46 142.47 147.08 C139.98 143.55 137.49 140.03 135 136.5 C134 135.08 133 133.67 132 132.25 C122 118.08 112 103.92 102 89.75 C101.5 89.05 101.01 88.35 100.5 87.62 C99.51 86.22 98.51 84.81 97.52 83.41 C94.9 79.68 92.26 75.96 89.61 72.26 C89.06 71.48 88.51 70.71 87.94 69.91 C86.88 68.42 85.81 66.93 84.74 65.44 C84.27 64.77 83.79 64.1 83.3 63.41 C82.88 62.83 82.46 62.24 82.02 61.63 C81 60 81 60 80 57 C76.37 57 72.74 57 69 57 C69.01 57.85 69.03 58.71 69.04 59.59 C69.2 70.91 69.36 82.24 69.5 93.56 C69.51 94.49 69.52 95.42 69.54 96.38 C69.95 129.19 70.09 162 70.06 194.81 C70.06 195.88 70.06 196.94 70.06 198.03 C70.05 211.02 70.03 224.01 70 237 C46.9 237 23.8 237 0 237 C0 158.79 0 80.58 0 0 Z " transform="translate(226,576)"/>
<path d="M0 0 C41.58 0 83.16 0 126 0 C129.5 5 129.5 5 147 30 C148.15 31.65 149.3 33.29 150.49 34.99 C152.85 38.36 155.21 41.73 157.57 45.11 C163.52 53.61 169.47 62.1 175.46 70.57 C179.92 76.88 184.36 83.22 188.79 89.56 C192.51 94.88 196.25 100.2 200 105.5 C204.95 112.5 209.87 119.53 214.79 126.56 C218.99 132.57 223.21 138.56 227.45 144.55 C230.19 148.43 232.93 152.32 235.65 156.22 C236.27 157.11 236.89 158 237.53 158.91 C238.72 160.63 239.91 162.34 241.11 164.05 C242.2 165.62 243.31 167.19 244.42 168.74 C245.47 170.24 246.46 171.77 247.4 173.33 C248.81 175.56 250.03 177.24 252 179 C254.5 179.56 254.5 179.56 257.2 179.72 C258.1 179.78 259 179.84 259.93 179.9 C260.61 179.94 261.29 179.97 262 180 C261.99 179.42 261.98 178.83 261.97 178.23 C261.23 139.98 260.76 101.74 260.48 63.49 C260.43 55.84 260.37 48.19 260.31 40.54 C260.2 27.02 260.1 13.51 260 0 C283.43 0 306.86 0 331 0 C331 78.21 331 156.42 331 237 C320.81 237.18 320.81 237.18 269.25 238.06 C262.83 238.22 256.42 238.37 249.81 238.53 C241.93 238.61 241.93 238.61 238.23 238.62 C234.99 238.66 231.76 238.75 228.53 238.86 C209.43 239.43 209.43 239.43 203.72 235.39 C199.93 231.5 197.46 227.13 195.15 222.25 C193.18 218.39 190.57 214.98 188 211.5 C187 210.09 186 208.67 185 207.25 C184.51 206.55 184.01 205.85 183.5 205.12 C174.75 192.73 174.75 192.73 131 130.75 C130.51 130.05 130.01 129.35 129.5 128.63 C128.5 127.21 127.5 125.79 126.5 124.37 C124.02 120.86 121.55 117.36 119.07 113.86 C113.1 105.41 107.16 96.95 101.23 88.47 C96.81 82.15 92.37 75.85 87.91 69.55 C87.68 69.23 87.68 69.23 86.52 67.6 C86.08 66.99 85.64 66.39 85.19 65.76 C84 64 84 64 82.35 60.59 C80 58 80 58 77.36 57.53 C76.87 57.5 76.87 57.5 74.35 57.34 C73.35 57.27 72.35 57.2 71.32 57.13 C70.56 57.09 69.79 57.04 69 57 C69.01 57.72 69.03 58.44 69.04 59.19 C69.21 68.96 69.36 78.73 69.5 88.5 C69.51 89.31 69.52 90.13 69.54 90.97 C70.01 123.89 70.09 156.82 70.06 189.75 C70.06 190.93 70.06 192.11 70.06 193.32 C70.05 207.88 70.03 222.44 70 237 C46.9 237 23.8 237 0 237 C0 158.79 0 80.58 0 0 Z " transform="translate(1304,576)"/>
<path d="M0 0 C20.54 -0.35 41.09 -0.7 62.25 -1.06 C68.72 -1.22 75.19 -1.37 81.85 -1.53 C89.8 -1.61 89.8 -1.61 93.52 -1.62 C96.11 -1.65 98.69 -1.7 101.28 -1.79 C122.42 -2.52 122.42 -2.52 128.29 1.62 C132.09 5.5 134.56 9.87 136.86 14.76 C138.79 18.55 141.34 21.9 143.88 25.31 C148.87 32.38 153.83 39.47 158.79 46.56 C162.51 51.88 166.25 57.2 170 62.5 C177.3 72.83 184.54 83.2 191.79 93.56 C198.33 102.91 204.88 112.25 211.46 121.57 C215.32 127.03 219.16 132.51 223 138 C226.4 142.86 229.79 147.71 233.2 152.55 C233.71 153.28 234.22 154 234.74 154.74 C235.74 156.15 236.74 157.55 237.74 158.95 C240.13 162.29 242.44 165.65 244.62 169.13 C245.04 169.79 245.46 170.44 245.9 171.11 C246.69 172.32 247.45 173.55 248.18 174.8 C249.26 176.44 249.26 176.44 252 179 C255.3 179.33 258.6 179.66 262 180 C261.34 120.6 260.68 61.2 260 0 C283.43 0 306.86 0 331 0 C331 78.21 331 156.42 331 237 C289.75 237 248.5 237 206 237 C201.38 230.4 196.76 223.8 192 217 C186 208.5 186 208.5 183.06 204.34 C179.69 199.57 176.35 194.79 173 190 C167.18 181.68 161.33 173.37 155.47 165.08 C152.98 161.55 150.49 158.03 148 154.5 C147 153.08 146 151.67 145 150.25 C131 130.42 117 110.58 103 90.75 C102.5 90.05 102.01 89.35 101.5 88.62 C100.51 87.22 99.51 85.81 98.52 84.41 C95.9 80.69 93.27 76.97 90.65 73.26 C90.1 72.48 89.55 71.71 88.99 70.91 C87.94 69.42 86.88 67.93 85.83 66.44 C85.36 65.77 84.89 65.1 84.4 64.41 C83.98 63.83 83.57 63.24 83.14 62.63 C82.07 61.1 81.03 59.55 80 58 C76.7 58 73.4 58 70 58 C69.94 87.17 69.98 116.33 70.22 145.5 C70.22 146.17 70.23 146.85 70.24 147.54 C70.3 155.76 70.37 163.97 70.45 172.19 C70.51 180 70.58 187.8 70.64 195.61 C70.76 209.4 70.88 223.2 71 237 C47.57 237 24.14 237 0 237 C0 158.79 0 80.58 0 0 Z " transform="translate(2034,576)"/>
<path d="M0 0 C2.08 -0 4.17 -0 6.25 -0.01 C13.58 -0.01 20.91 -0.02 28.25 -0.02 C34.97 -0.02 41.7 -0.03 48.42 -0.04 C54.29 -0.06 60.15 -0.06 66.01 -0.06 C69.47 -0.06 72.93 -0.06 76.4 -0.07 C91.39 -0.11 106.29 0.19 121.25 1.1 C121.59 1.12 121.59 1.12 123.34 1.23 C144.59 2.54 166.3 4.12 182.79 19.26 C198.48 35.9 199.58 60.82 200.94 82.52 C201.67 95.33 201.7 108.15 201.69 120.98 C201.69 121.56 201.69 121.56 201.69 124.51 C201.61 200.83 201.61 200.83 184.38 222.29 C174 233.52 159.21 238.09 144.48 240.21 C119.02 243.38 93.12 243.53 67.5 243.17 C66.95 237 66.4 230.83 65.85 224.66 C65.66 222.56 65.48 220.47 65.29 218.37 C63.29 196.07 63.29 196.07 62.5 185.17 C65.81 184.19 68.87 184 72.31 183.92 C73.44 183.89 74.58 183.86 75.75 183.83 C76.35 183.81 76.35 183.81 79.38 183.73 C110.74 182.7 110.74 182.7 121.38 174.42 C126.94 169.17 128.97 162.89 130.13 155.47 C131.49 143.43 131.78 131.27 131.5 119.17 C131.49 118.3 131.47 117.44 131.45 116.55 C130.6 80.39 130.6 80.39 122.5 70.17 C117.05 64.32 109.77 61.78 101.93 60.65 C82.83 58.39 63.33 59.01 44.13 59.04 C40.28 59.04 36.43 59.04 32.58 59.03 C-31.69 58.95 -31.69 58.95 -43.5 67.17 C-50.4 73.62 -52.62 82.11 -53.85 91.21 C-55.04 101.36 -54.79 111.62 -54.76 121.82 C-54.75 125.49 -54.76 129.16 -54.77 132.83 C-54.77 135.19 -54.76 137.55 -54.76 139.91 C-54.76 140.99 -54.77 142.07 -54.77 143.19 C-54.72 151.68 -54.08 159.97 -50.06 167.6 C-49.65 168.41 -49.24 169.21 -48.81 170.04 C-47.5 172.17 -47.5 172.17 -46.01 173.37 C-43.75 176.06 -43.58 178.69 -43 182.13 C-42.87 182.83 -42.75 183.53 -42.63 184.25 C-42.24 186.53 -41.87 188.82 -41.5 191.1 C-41.23 192.68 -40.97 194.26 -40.71 195.84 C-35.5 227.57 -35.5 227.57 -35.5 242.17 C-87.64 240.87 -87.64 240.87 -106.48 224.43 C-118.43 212.03 -121.05 195.49 -123.12 179.17 C-123.18 178.68 -123.18 178.68 -123.49 176.24 C-125.63 158.02 -125.7 139.62 -125.68 121.29 C-125.68 120.23 -125.68 119.16 -125.68 118.07 C-125.59 42.52 -125.59 42.52 -108.06 20.6 C-97.9 9.7 -83.72 5.23 -69.35 3.3 C-46.26 0.47 -23.25 0 0 0 Z " transform="translate(1069.4952421188354,572.8327429294586)"/>
<path d="M0 0 C36.96 0 73.92 0 112 0 C125.71 25.13 125.71 25.13 131.17 35.82 C132.86 39.12 134.55 42.41 136.25 45.71 C136.58 46.35 136.9 46.99 137.24 47.65 C139.86 52.74 142.51 57.81 145.19 62.88 C148.99 70.07 152.75 77.28 156.5 84.5 C160.34 91.89 164.18 99.26 168.06 106.62 C174.26 118.38 180.4 130.17 186.54 141.96 C191.68 151.81 196.82 161.67 202 171.5 C207.18 181.32 212.31 191.16 217.44 201 C219.04 204.08 220.65 207.15 222.25 210.22 C222.79 211.24 223.32 212.26 223.87 213.31 C224.88 215.25 225.89 217.18 226.9 219.11 C227.37 220 227.83 220.89 228.31 221.8 C228.71 222.57 229.11 223.33 229.52 224.12 C231.72 228.39 233.85 232.7 236 237 C209.93 237 183.86 237 157 237 C145.61 215.37 145.61 215.37 141.44 206.88 C140.6 205.18 139.77 203.49 138.93 201.8 C138.58 201.09 138.23 200.38 137.87 199.65 C137 198 137 198 136 197 C133.92 196.9 131.85 196.88 129.77 196.88 C129.11 196.88 128.45 196.88 127.77 196.88 C125.55 196.88 123.33 196.88 121.11 196.89 C119.52 196.89 117.93 196.89 116.35 196.89 C112.03 196.89 107.71 196.89 103.39 196.9 C98.88 196.9 94.37 196.91 89.86 196.91 C81.31 196.91 72.77 196.92 64.22 196.93 C54.49 196.94 44.77 196.94 35.04 196.95 C15.03 196.96 -4.99 196.98 -25 197 C-25.25 197.49 -25.5 197.97 -25.75 198.47 C-28.33 203.52 -30.91 208.56 -33.49 213.61 C-34.45 215.49 -35.42 217.38 -36.38 219.26 C-37.76 221.97 -39.14 224.67 -40.53 227.37 C-40.96 228.22 -41.39 229.07 -41.84 229.94 C-42.24 230.72 -42.64 231.5 -43.05 232.31 C-43.4 233 -43.76 233.69 -44.12 234.4 C-45 236 -45 236 -46 237 C-48.46 237.1 -50.9 237.13 -53.37 237.11 C-54.14 237.11 -54.91 237.11 -55.7 237.11 C-58.26 237.11 -60.82 237.11 -63.38 237.1 C-65.15 237.1 -66.92 237.09 -68.69 237.09 C-73.36 237.09 -78.02 237.08 -82.69 237.07 C-87.45 237.06 -92.21 237.05 -96.97 237.05 C-106.31 237.04 -115.66 237.02 -125 237 C-119.64 226.26 -114.24 215.55 -108.75 204.88 C-108.57 204.52 -108.57 204.52 -107.64 202.71 C-102.68 193.08 -97.62 183.52 -92.39 174.04 C-88.47 166.93 -84.72 159.72 -81 152.5 C-76.3 143.38 -71.49 134.33 -66.54 125.35 C-62.58 118.12 -58.77 110.82 -55 103.5 C-50.3 94.38 -45.49 85.33 -40.54 76.35 C-36.58 69.12 -32.77 61.82 -29 54.5 C-24.26 45.31 -19.44 36.17 -14.43 27.12 C-9.48 18.15 -4.78 9.08 0 0 Z M47 52 C43.48 58.87 39.96 65.75 36.44 72.62 C35.91 73.65 35.39 74.67 34.85 75.73 C28.1 88.93 21.39 102.15 14.79 115.44 C10.57 123.92 6.26 132.34 1.79 140.69 C-1 145.91 -1 145.91 -1 147 C36.29 147 73.58 147 112 147 C110.6 142.79 109.27 139.29 107.31 135.39 C106.78 134.34 106.26 133.28 105.71 132.2 C105.43 131.64 105.43 131.64 104 128.81 C103.41 127.64 102.82 126.47 102.21 125.26 C98.64 118.17 94.99 111.14 91.25 104.14 C88.17 98.33 85.22 92.47 82.3 86.59 C81.87 85.74 81.45 84.89 81.02 84.02 C78.87 79.71 76.73 75.39 74.6 71.07 C73.8 69.46 73 67.84 72.2 66.23 C71.83 65.49 71.47 64.75 71.09 63.99 C70.92 63.64 70.92 63.64 70.04 61.87 C69.74 61.26 69.44 60.66 69.14 60.04 C67.59 57.26 65.76 54.65 64 52 C58.39 52 52.78 52 47 52 Z " transform="translate(1782,576)"/>
<path d="M0 0 C1.71 0.01 3.43 0.02 5.14 0.03 C9.28 0.05 13.42 0.08 17.56 0.12 C34.26 47.47 44.26 98.71 47.42 148.8 C47.56 151.03 47.72 153.26 47.89 155.49 C52.91 226.51 42.68 300.72 11.56 365.12 C11.13 366.02 10.7 366.92 10.25 367.85 C-2.58 394.16 -19.13 418.07 -39.44 439.12 C-40.05 439.77 -40.67 440.41 -41.3 441.07 C-50.13 450.25 -59.15 458.63 -69.44 466.12 C-70.09 466.61 -70.75 467.09 -71.42 467.59 C-105.91 492.97 -144.47 508.95 -186.44 517.12 C-187.28 517.29 -188.13 517.46 -189 517.63 C-214.63 522.46 -241.37 522.95 -267.31 521.25 C-268.01 521.21 -268.71 521.16 -269.42 521.12 C-279.48 520.48 -289.47 519.67 -299.44 518.12 C-299.44 517.8 -299.44 517.47 -299.44 517.12 C-298.54 517.09 -297.65 517.05 -296.73 517 C-253.95 515.02 -213.24 508.01 -174.44 489.12 C-173.7 488.77 -172.96 488.41 -172.2 488.04 C-150.44 477.31 -130.89 462.92 -113.44 446.12 C-112.81 445.53 -112.18 444.93 -111.54 444.31 C-102.35 435.47 -93.97 426.42 -86.44 416.12 C-86.01 415.55 -85.58 414.97 -85.13 414.37 C-79.11 406.23 -73.55 397.87 -68.44 389.12 C-68.06 388.48 -67.68 387.84 -67.28 387.17 C-23.17 312.29 -16.64 218.56 -31.36 114.84 C-32.98 105.25 -34.9 95.74 -37.06 86.25 C-37.21 85.6 -37.36 84.95 -37.51 84.28 C-38.8 78.69 -40.09 73.12 -41.77 67.64 C-47.04 50.02 -47.12 25.97 -41.18 8.39 C-39.21 4.69 -38.13 3.93 -34.44 2.12 C-23.19 -0.52 -11.47 -0.12 0 0 Z " transform="translate(1073.4375,646.875)"/>
</g>
</svg>`,Ut=`<svg xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice" viewBox="0 0 960 288">
<rect width="960" height="288" fill="white"/>
<g fill="black">
<path d="M689.09,103.40 l0.75,-0.26 0.52,0.20 -0.30,0.38 -0.97,-0.08Z"/>
<path d="M280.52,213.13 l1.04,-0.65 0.73,0.52 -0.42,0.98 -1.36,-0.20Z"/>
<path d="M333.37,51.99 l0.45,-0.29 0.31,0.23 -0.18,0.44 -0.58,-0.09Z"/>
<path d="M343.01,26.35 l0.45,-0.39 0.31,0.31 -0.18,0.58 -0.58,-0.12Z"/>
<path d="M346.76,203.54 l0.61,-0.57 0.42,0.45 -0.24,0.85 -0.79,-0.17Z"/>
<path d="M279.01,151.05 l0.60,-0.47 0.42,0.37 -0.24,0.70 -0.78,-0.14Z"/>
<path d="M549.88,7.89 l0.89,-0.37 0.62,0.30 -0.35,0.56 -1.15,-0.11Z"/>
<path d="M484.23,91.16 l0.94,-0.35 0.66,0.28 -0.38,0.53 -1.23,-0.11Z"/>
<path d="M879.33,248.11 l0.99,-0.53 0.69,0.42 -0.40,0.79 -1.29,-0.16Z"/>
<path d="M138.38,185.74 l0.74,-0.53 0.52,0.42 -0.29,0.79 -0.96,-0.16Z"/>
<path d="M503.35,217.72 l0.84,-0.78 0.59,0.62 -0.33,1.17 -1.09,-0.23Z"/>
<path d="M61.94,221.94 l0.72,-0.39 0.51,0.31 -0.29,0.58 -0.94,-0.12Z"/>
<path d="M536.14,36.51 l0.41,-0.27 0.29,0.22 -0.16,0.41 -0.53,-0.08Z"/>
<path d="M242.96,230.34 l1.07,-0.35 0.75,0.28 -0.43,0.52 -1.39,-0.10Z"/>
<path d="M19.35,230.84 l1.00,-0.52 0.70,0.42 -0.40,0.78 -1.29,-0.16Z"/>
<path d="M27.46,212.44 l0.75,-0.54 0.52,0.43 -0.30,0.81 -0.97,-0.16Z"/>
<path d="M28.49,208.16 l0.58,-0.71 0.40,0.57 -0.23,1.06 -0.75,-0.21Z"/>
<path d="M263.58,34.17 l0.88,-0.71 0.61,0.57 -0.35,1.07 -1.14,-0.21Z"/>
<path d="M139.39,263.83 l0.39,-0.64 0.28,0.51 -0.16,0.96 -0.51,-0.19Z"/>
<path d="M153.44,174.90 l0.46,-0.58 0.32,0.46 -0.18,0.86 -0.60,-0.17Z"/>
<path d="M401.40,166.43 l0.83,-0.49 0.58,0.39 -0.33,0.74 -1.08,-0.15Z"/>
<path d="M522.77,87.63 l0.57,-0.41 0.40,0.33 -0.23,0.61 -0.73,-0.12Z"/>
<path d="M752.88,193.76 l0.84,-0.76 0.59,0.61 -0.34,1.14 -1.10,-0.23Z"/>
<path d="M172.83,157.45 l0.72,-0.34 0.50,0.27 -0.29,0.51 -0.93,-0.10Z"/>
<path d="M825.55,62.20 l0.93,-0.42 0.65,0.34 -0.37,0.64 -1.20,-0.13Z"/>
<path d="M359.09,21.96 l0.74,-0.72 0.52,0.57 -0.30,1.08 -0.96,-0.22Z"/>
<path d="M436.36,282.01 l0.82,-0.48 0.57,0.38 -0.33,0.72 -1.06,-0.14Z"/>
<path d="M915.71,228.13 l0.49,-0.72 0.35,0.57 -0.20,1.08 -0.64,-0.22Z"/>
<path d="M185.62,186.24 l0.80,-0.79 0.56,0.63 -0.32,1.18 -1.04,-0.24Z"/>
<path d="M398.89,0.27 l0.50,-0.44 0.35,0.35 -0.20,0.66 -0.65,-0.13Z"/>
<path d="M271.10,6.62 l0.91,-0.47 0.64,0.37 -0.36,0.70 -1.18,-0.14Z"/>
<path d="M945.53,17.97 l1.00,-0.27 0.70,0.22 -0.40,0.41 -1.31,-0.08Z"/>
<path d="M697.54,279.23 l0.72,-0.66 0.50,0.53 -0.29,0.99 -0.93,-0.20Z"/>
<path d="M568.28,144.59 l0.75,-0.47 0.53,0.38 -0.30,0.71 -0.98,-0.14Z"/>
<path d="M54.66,195.38 l0.50,-0.55 0.35,0.44 -0.20,0.83 -0.65,-0.17Z"/>
<path d="M667.50,5.29 l1.04,-0.55 0.73,0.44 -0.42,0.82 -1.35,-0.16Z"/>
<path d="M451.20,275.02 l0.87,-0.27 0.61,0.21 -0.35,0.40 -1.14,-0.08Z"/>
<path d="M944.79,156.89 l0.43,-0.33 0.30,0.26 -0.17,0.50 -0.56,-0.10Z"/>
<path d="M737.13,176.18 l1.10,-0.56 0.77,0.44 -0.44,0.83 -1.43,-0.17Z"/>
<path d="M247.30,56.04 l0.63,-0.65 0.44,0.52 -0.25,0.98 -0.82,-0.20Z"/>
<path d="M350.31,202.48 l0.73,-0.54 0.51,0.43 -0.29,0.81 -0.95,-0.16Z"/>
<path d="M930.96,178.17 l0.50,-0.31 0.35,0.25 -0.20,0.47 -0.65,-0.09Z"/>
<path d="M902.87,20.24 l1.08,-0.60 0.76,0.48 -0.43,0.90 -1.41,-0.18Z"/>
<path d="M265.91,243.07 l0.91,-0.35 0.64,0.28 -0.36,0.52 -1.18,-0.10Z"/>
<path d="M488.67,217.36 l0.37,-0.68 0.26,0.55 -0.15,1.02 -0.48,-0.20Z"/>
<path d="M503.53,234.42 l0.89,-0.55 0.62,0.44 -0.36,0.83 -1.16,-0.17Z"/>
<path d="M203.16,89.09 l0.64,-0.65 0.45,0.52 -0.26,0.98 -0.84,-0.20Z"/>
<path d="M473.82,39.99 l1.04,-0.38 0.73,0.30 -0.42,0.56 -1.35,-0.11Z"/>
<path d="M659.80,27.83 l0.90,-0.28 0.63,0.23 -0.36,0.43 -1.17,-0.09Z"/>
<path d="M724.18,113.50 l0.45,-0.77 0.31,0.62 -0.18,1.16 -0.58,-0.23Z"/>
<path d="M860.48,142.92 l0.65,-0.75 0.45,0.60 -0.26,1.13 -0.84,-0.23Z"/>
<path d="M152.79,94.30 l0.67,-0.50 0.47,0.40 -0.27,0.75 -0.87,-0.15Z"/>
<path d="M603.19,92.96 l0.56,-0.27 0.39,0.21 -0.23,0.40 -0.73,-0.08Z"/>
<path d="M55.08,12.09 l1.04,-0.46 0.73,0.37 -0.42,0.69 -1.35,-0.14Z"/>
<path d="M956.77,272.09 l0.37,-0.56 0.26,0.45 -0.15,0.84 -0.48,-0.17Z"/>
<path d="M695.18,48.12 l0.46,-0.80 0.32,0.64 -0.18,1.20 -0.59,-0.24Z"/>
<path d="M661.16,158.56 l0.83,-0.30 0.58,0.24 -0.33,0.45 -1.08,-0.09Z"/>
<path d="M410.06,254.70 l0.58,-0.28 0.41,0.22 -0.23,0.42 -0.76,-0.08Z"/>
<path d="M574.23,172.22 l0.57,-0.27 0.40,0.21 -0.23,0.40 -0.75,-0.08Z"/>
<path d="M883.48,209.34 l0.35,-0.77 0.25,0.61 -0.14,1.15 -0.46,-0.23Z"/>
<path d="M642.89,238.68 l0.58,-0.68 0.41,0.54 -0.23,1.02 -0.75,-0.20Z"/>
<path d="M15.69,195.66 l0.99,-0.61 0.69,0.49 -0.40,0.91 -1.29,-0.18Z"/>
<path d="M34.25,286.14 l0.82,-0.53 0.58,0.43 -0.33,0.80 -1.07,-0.16Z"/>
<path d="M47.28,281.68 l0.40,-0.73 0.28,0.58 -0.16,1.09 -0.52,-0.22Z"/>
<path d="M552.29,237.61 l0.37,-0.72 0.26,0.57 -0.15,1.08 -0.48,-0.22Z"/>
<path d="M605.96,87.22 l0.39,-0.29 0.27,0.23 -0.16,0.43 -0.51,-0.09Z"/>
<path d="M323.61,80.21 l0.53,-0.60 0.37,0.48 -0.21,0.89 -0.69,-0.18Z"/>
<path d="M91.73,73.56 l1.07,-0.77 0.75,0.62 -0.43,1.15 -1.39,-0.23Z"/>
<path d="M378.38,176.43 l0.48,-0.68 0.33,0.55 -0.19,1.03 -0.62,-0.21Z"/>
<path d="M828.59,43.09 l1.10,-0.48 0.77,0.39 -0.44,0.73 -1.43,-0.15Z"/>
<path d="M416.98,251.83 l0.70,-0.67 0.49,0.53 -0.28,1.00 -0.91,-0.20Z"/>
<path d="M420.34,68.90 l0.39,-0.69 0.28,0.55 -0.16,1.03 -0.51,-0.21Z"/>
<path d="M794.37,173.03 l0.67,-0.32 0.47,0.25 -0.27,0.48 -0.88,-0.10Z"/>
<path d="M722.20,230.54 l0.65,-0.26 0.46,0.21 -0.26,0.39 -0.85,-0.08Z"/>
<path d="M763.38,158.34 l0.78,-0.74 0.55,0.59 -0.31,1.11 -1.01,-0.22Z"/>
<path d="M384.44,116.17 l0.96,-0.66 0.67,0.53 -0.38,1.00 -1.24,-0.20Z"/>
<path d="M313.69,3.39 l0.90,-0.52 0.63,0.42 -0.36,0.78 -1.16,-0.16Z"/>
<path d="M923.78,173.65 l0.46,-0.61 0.32,0.49 -0.19,0.91 -0.60,-0.18Z"/>
<path d="M587.02,224.05 l0.59,-0.40 0.42,0.32 -0.24,0.60 -0.77,-0.12Z"/>
<path d="M186.27,104.28 l0.48,-0.78 0.34,0.62 -0.19,1.17 -0.63,-0.23Z"/>
<path d="M793.07,25.56 l0.55,-0.77 0.38,0.62 -0.22,1.16 -0.71,-0.23Z"/>
<path d="M249.24,6.59 l0.67,-0.69 0.47,0.55 -0.27,1.04 -0.87,-0.21Z"/>
<path d="M638.47,63.28 l0.70,-0.33 0.49,0.27 -0.28,0.50 -0.91,-0.10Z"/>
<path d="M377.51,53.65 l0.37,-0.51 0.26,0.40 -0.15,0.76 -0.48,-0.15Z"/>
<path d="M882.59,176.85 l0.42,-0.32 0.30,0.25 -0.17,0.47 -0.55,-0.09Z"/>
<path d="M80.19,190.90 l0.69,-0.50 0.48,0.40 -0.28,0.74 -0.90,-0.15Z"/>
<path d="M884.26,166.82 l0.38,-0.63 0.27,0.50 -0.15,0.95 -0.50,-0.19Z"/>
<path d="M697.10,83.01 l0.47,-0.46 0.33,0.37 -0.19,0.69 -0.62,-0.14Z"/>
<path d="M422.15,138.98 l0.62,-0.76 0.43,0.61 -0.25,1.14 -0.81,-0.23Z"/>
<path d="M632.97,57.25 l0.90,-0.46 0.63,0.37 -0.36,0.69 -1.17,-0.14Z"/>
<path d="M913.55,140.61 l0.74,-0.44 0.52,0.35 -0.30,0.66 -0.97,-0.13Z"/>
<path d="M589.83,281.97 l1.03,-0.56 0.72,0.45 -0.41,0.84 -1.34,-0.17Z"/>
<path d="M325.40,51.44 l0.73,-0.57 0.51,0.45 -0.29,0.85 -0.95,-0.17Z"/>
<path d="M13.88,199.93 l1.02,-0.43 0.71,0.34 -0.41,0.64 -1.33,-0.13Z"/>
<path d="M694.11,206.66 l0.62,-0.35 0.44,0.28 -0.25,0.52 -0.81,-0.10Z"/>
<path d="M8.80,154.25 l0.41,-0.52 0.29,0.42 -0.17,0.79 -0.54,-0.16Z"/>
<path d="M734.02,181.72 l0.46,-0.37 0.32,0.30 -0.18,0.56 -0.60,-0.11Z"/>
<path d="M822.94,269.82 l0.47,-0.37 0.33,0.29 -0.19,0.55 -0.61,-0.11Z"/>
<path d="M598.23,1.72 l0.87,-0.65 0.61,0.52 -0.35,0.97 -1.13,-0.19Z"/>
<path d="M680.12,245.23 l0.97,-0.76 0.68,0.61 -0.39,1.14 -1.26,-0.23Z"/>
<path d="M935.62,27.87 l1.03,-0.60 0.72,0.48 -0.41,0.90 -1.34,-0.18Z"/>
<path d="M896.45,164.97 l0.82,-0.77 0.57,0.61 -0.33,1.15 -1.07,-0.23Z"/>
<path d="M414.27,146.80 l0.73,-0.45 0.51,0.36 -0.29,0.67 -0.95,-0.13Z"/>
<path d="M672.99,193.11 l0.86,-0.38 0.60,0.30 -0.34,0.57 -1.11,-0.11Z"/>
<path d="M364.57,210.16 l0.72,-0.52 0.50,0.42 -0.29,0.78 -0.93,-0.16Z"/>
<path d="M525.04,279.17 l0.72,-0.35 0.50,0.28 -0.29,0.52 -0.94,-0.10Z"/>
<path d="M295.40,65.85 l0.79,-0.44 0.55,0.35 -0.32,0.67 -1.03,-0.13Z"/>
<path d="M749.19,210.65 l0.45,-0.78 0.31,0.62 -0.18,1.17 -0.58,-0.23Z"/>
<path d="M273.98,273.55 l0.98,-0.69 0.69,0.55 -0.39,1.03 -1.28,-0.21Z"/>
<path d="M788.91,110.48 l0.76,-0.62 0.53,0.50 -0.30,0.93 -0.98,-0.19Z"/>
<path d="M52.15,196.28 l0.87,-0.38 0.61,0.30 -0.35,0.57 -1.13,-0.11Z"/>
<path d="M516.46,68.48 l0.41,-0.31 0.29,0.25 -0.17,0.47 -0.54,-0.09Z"/>
<path d="M182.55,140.55 l0.66,-0.63 0.47,0.51 -0.27,0.95 -0.86,-0.19Z"/>
<path d="M641.21,210.48 l0.80,-0.72 0.56,0.58 -0.32,1.08 -1.04,-0.22Z"/>
<path d="M598.39,123.98 l0.62,-0.66 0.44,0.53 -0.25,0.99 -0.81,-0.20Z"/>
<path d="M314.75,56.80 l0.61,-0.75 0.42,0.60 -0.24,1.12 -0.79,-0.22Z"/>
<path d="M959.90,260.77 l0.40,-0.44 0.28,0.35 -0.16,0.66 -0.52,-0.13Z"/>
<path d="M298.32,70.21 l0.77,-0.32 0.54,0.26 -0.31,0.48 -1.00,-0.10Z"/>
<path d="M738.30,270.87 l0.86,-0.60 0.60,0.48 -0.34,0.91 -1.12,-0.18Z"/>
<path d="M957.34,29.46 l0.39,-0.63 0.27,0.50 -0.16,0.94 -0.51,-0.19Z"/>
<path d="M561.43,251.07 l0.75,-0.49 0.53,0.39 -0.30,0.73 -0.98,-0.15Z"/>
<path d="M646.39,230.06 l0.88,-0.26 0.61,0.21 -0.35,0.39 -1.14,-0.08Z"/>
<path d="M20.44,73.02 l0.80,-0.40 0.56,0.32 -0.32,0.60 -1.04,-0.12Z"/>
<path d="M114.35,116.44 l0.36,-0.39 0.25,0.31 -0.15,0.58 -0.47,-0.12Z"/>
<path d="M198.22,102.99 l1.03,-0.48 0.72,0.38 -0.41,0.72 -1.34,-0.14Z"/>
<path d="M936.95,16.64 l0.39,-0.71 0.27,0.57 -0.15,1.07 -0.50,-0.21Z"/>
<path d="M794.01,73.31 l0.45,-0.65 0.31,0.52 -0.18,0.98 -0.58,-0.20Z"/>
<path d="M368.91,91.53 l0.94,-0.44 0.66,0.35 -0.38,0.65 -1.22,-0.13Z"/>
<path d="M831.72,78.72 l0.68,-0.56 0.48,0.44 -0.27,0.83 -0.89,-0.17Z"/>
<path d="M489.72,229.56 l0.40,-0.50 0.28,0.40 -0.16,0.75 -0.52,-0.15Z"/>
<path d="M683.11,80.12 l0.77,-0.79 0.54,0.63 -0.31,1.18 -1.00,-0.24Z"/>
<path d="M454.58,148.86 l0.48,-0.58 0.34,0.47 -0.19,0.88 -0.63,-0.18Z"/>
<path d="M755.67,205.12 l0.36,-0.51 0.25,0.41 -0.14,0.77 -0.46,-0.15Z"/>
<path d="M465.87,225.78 l0.71,-0.40 0.50,0.32 -0.29,0.61 -0.93,-0.12Z"/>
<path d="M230.86,192.27 l0.55,-0.26 0.39,0.21 -0.22,0.40 -0.72,-0.08Z"/>
<path d="M808.09,272.64 l1.07,-0.50 0.75,0.40 -0.43,0.76 -1.39,-0.15Z"/>
<path d="M239.23,27.00 l1.05,-0.28 0.73,0.22 -0.42,0.41 -1.36,-0.08Z"/>
<path d="M377.63,213.36 l0.46,-0.68 0.32,0.55 -0.18,1.02 -0.60,-0.20Z"/>
<path d="M383.44,265.67 l0.41,-0.61 0.28,0.48 -0.16,0.91 -0.53,-0.18Z"/>
<path d="M869.08,31.88 l1.09,-0.58 0.76,0.46 -0.43,0.87 -1.41,-0.17Z"/>
<path d="M29.92,275.61 l0.81,-0.51 0.56,0.41 -0.32,0.77 -1.05,-0.15Z"/>
<path d="M176.44,12.51 l0.99,-0.63 0.69,0.50 -0.40,0.95 -1.29,-0.19Z"/>
<path d="M938.18,172.75 l0.73,-0.35 0.51,0.28 -0.29,0.53 -0.95,-0.11Z"/>
<path d="M435.39,152.62 l0.86,-0.77 0.60,0.62 -0.35,1.16 -1.12,-0.23Z"/>
<path d="M771.13,5.40 l1.04,-0.57 0.73,0.46 -0.41,0.86 -1.35,-0.17Z"/>
<path d="M128.20,65.44 l1.06,-0.26 0.74,0.21 -0.42,0.39 -1.37,-0.08Z"/>
<path d="M893.65,25.13 l1.10,-0.30 0.77,0.24 -0.44,0.45 -1.42,-0.09Z"/>
<path d="M536.86,249.06 l0.58,-0.69 0.41,0.55 -0.23,1.03 -0.76,-0.21Z"/>
<path d="M739.80,123.00 l1.08,-0.67 0.76,0.54 -0.43,1.01 -1.40,-0.20Z"/>
<path d="M904.24,194.55 l1.00,-0.61 0.70,0.49 -0.40,0.91 -1.30,-0.18Z"/>
<path d="M272.04,215.48 l1.00,-0.33 0.70,0.27 -0.40,0.50 -1.30,-0.10Z"/>
<path d="M311.45,235.96 l0.44,-0.54 0.31,0.43 -0.18,0.81 -0.57,-0.16Z"/>
<path d="M955.46,241.83 l1.05,-0.59 0.73,0.47 -0.42,0.89 -1.36,-0.18Z"/>
<path d="M584.84,204.11 l0.47,-0.35 0.33,0.28 -0.19,0.53 -0.61,-0.11Z"/>
<path d="M824.91,95.86 l0.90,-0.53 0.63,0.43 -0.36,0.80 -1.17,-0.16Z"/>
<path d="M451.41,5.46 l0.65,-0.31 0.46,0.24 -0.26,0.46 -0.85,-0.09Z"/>
<path d="M310.45,182.15 l0.36,-0.31 0.25,0.25 -0.14,0.47 -0.47,-0.09Z"/>
<path d="M466.37,97.59 l0.79,-0.74 0.55,0.59 -0.32,1.11 -1.03,-0.22Z"/>
<path d="M417.37,160.98 l0.97,-0.42 0.68,0.33 -0.39,0.63 -1.26,-0.13Z"/>
<path d="M604.64,222.44 l0.60,-0.79 0.42,0.64 -0.24,1.19 -0.78,-0.24Z"/>
<path d="M492.75,153.05 l0.83,-0.29 0.58,0.24 -0.33,0.44 -1.08,-0.09Z"/>
<path d="M758.48,98.14 l0.91,-0.47 0.64,0.37 -0.36,0.70 -1.19,-0.14Z"/>
<path d="M631.96,66.93 l0.69,-0.64 0.49,0.51 -0.28,0.96 -0.90,-0.19Z"/>
<path d="M79.63,140.51 l1.02,-0.31 0.72,0.25 -0.41,0.47 -1.33,-0.09Z"/>
<path d="M607.60,136.88 l0.55,-0.52 0.38,0.42 -0.22,0.79 -0.71,-0.16Z"/>
<path d="M187.87,277.53 l0.98,-0.32 0.68,0.26 -0.39,0.48 -1.27,-0.10Z"/>
<path d="M242.67,224.15 l0.94,-0.50 0.66,0.40 -0.37,0.75 -1.22,-0.15Z"/>
<path d="M131.90,58.86 l0.37,-0.78 0.26,0.63 -0.15,1.17 -0.48,-0.23Z"/>
<path d="M721.67,123.66 l0.71,-0.52 0.50,0.41 -0.29,0.78 -0.93,-0.16Z"/>
<path d="M222.66,128.89 l0.37,-0.62 0.26,0.49 -0.15,0.92 -0.49,-0.18Z"/>
<path d="M140.75,88.25 l0.54,-0.77 0.38,0.62 -0.22,1.16 -0.71,-0.23Z"/>
<path d="M463.69,177.74 l0.72,-0.42 0.50,0.33 -0.29,0.63 -0.93,-0.13Z"/>
<path d="M371.85,25.55 l0.94,-0.37 0.66,0.30 -0.38,0.56 -1.23,-0.11Z"/>
<path d="M902.86,88.03 l1.02,-0.47 0.72,0.38 -0.41,0.71 -1.33,-0.14Z"/>
<path d="M699.14,87.64 l0.64,-0.58 0.45,0.47 -0.26,0.87 -0.84,-0.17Z"/>
<path d="M758.20,211.30 l1.04,-0.48 0.73,0.38 -0.42,0.71 -1.35,-0.14Z"/>
<path d="M260.07,283.57 l0.51,-0.37 0.35,0.30 -0.20,0.56 -0.66,-0.11Z"/>
<path d="M471.63,228.99 l0.84,-0.54 0.59,0.43 -0.34,0.81 -1.10,-0.16Z"/>
<path d="M887.82,227.61 l0.88,-0.62 0.62,0.50 -0.35,0.94 -1.14,-0.19Z"/>
<path d="M937.90,179.92 l0.38,-0.28 0.27,0.22 -0.15,0.42 -0.50,-0.08Z"/>
<path d="M208.86,52.59 l0.84,-0.55 0.59,0.44 -0.34,0.82 -1.10,-0.16Z"/>
<path d="M264.72,213.42 l1.09,-0.33 0.76,0.26 -0.43,0.49 -1.41,-0.10Z"/>
<path d="M7.98,151.94 l0.62,-0.69 0.43,0.56 -0.25,1.04 -0.80,-0.21Z"/>
<path d="M435.57,89.52 l1.01,-0.45 0.70,0.36 -0.40,0.67 -1.31,-0.13Z"/>
<path d="M206.89,28.05 l0.69,-0.53 0.49,0.42 -0.28,0.79 -0.90,-0.16Z"/>
<path d="M335.72,162.25 l0.79,-0.72 0.55,0.58 -0.32,1.08 -1.03,-0.22Z"/>
<path d="M243.13,0.40 l0.43,-0.69 0.30,0.55 -0.17,1.03 -0.55,-0.21Z"/>
<path d="M947.82,261.21 l1.01,-0.57 0.71,0.46 -0.40,0.86 -1.31,-0.17Z"/>
<path d="M809.68,18.45 l0.75,-0.58 0.53,0.46 -0.30,0.86 -0.98,-0.17Z"/>
<path d="M617.22,164.54 l0.67,-0.58 0.47,0.46 -0.27,0.87 -0.87,-0.17Z"/>
<path d="M921.04,4.25 l0.47,-0.54 0.33,0.43 -0.19,0.80 -0.61,-0.16Z"/>
<path d="M445.71,190.81 l0.97,-0.34 0.68,0.27 -0.39,0.51 -1.26,-0.10Z"/>
<path d="M260.36,53.01 l1.06,-0.50 0.74,0.40 -0.42,0.76 -1.38,-0.15Z"/>
<path d="M455.20,227.99 l0.94,-0.72 0.66,0.57 -0.38,1.07 -1.22,-0.21Z"/>
<path d="M549.37,68.91 l0.64,-0.76 0.45,0.61 -0.26,1.14 -0.84,-0.23Z"/>
<path d="M533.24,29.01 l0.85,-0.64 0.59,0.52 -0.34,0.97 -1.10,-0.19Z"/>
<path d="M128.40,261.39 l0.85,-0.40 0.60,0.32 -0.34,0.61 -1.11,-0.12Z"/>
<path d="M921.94,259.22 l0.97,-0.38 0.68,0.30 -0.39,0.57 -1.26,-0.11Z"/>
<path d="M536.24,18.50 l0.50,-0.69 0.35,0.55 -0.20,1.04 -0.65,-0.21Z"/>
<path d="M193.99,150.38 l0.73,-0.34 0.51,0.27 -0.29,0.51 -0.94,-0.10Z"/>
<path d="M86.80,141.56 l0.74,-0.57 0.52,0.46 -0.30,0.86 -0.96,-0.17Z"/>
<path d="M0.22,138.68 l0.84,-0.31 0.59,0.24 -0.34,0.46 -1.10,-0.09Z"/>
<path d="M777.31,273.24 l0.61,-0.47 0.43,0.37 -0.24,0.70 -0.79,-0.14Z"/>
<path d="M149.73,164.21 l1.05,-0.79 0.73,0.63 -0.42,1.18 -1.36,-0.24Z"/>
<path d="M450.03,10.46 l1.03,-0.60 0.72,0.48 -0.41,0.91 -1.34,-0.18Z"/>
<path d="M275.71,150.11 l0.69,-0.27 0.48,0.21 -0.27,0.40 -0.89,-0.08Z"/>
<path d="M790.92,125.31 l1.06,-0.78 0.75,0.63 -0.43,1.18 -1.38,-0.24Z"/>
<path d="M255.82,136.57 l0.67,-0.42 0.47,0.33 -0.27,0.63 -0.87,-0.13Z"/>
<path d="M292.21,209.74 l0.40,-0.79 0.28,0.63 -0.16,1.19 -0.52,-0.24Z"/>
<path d="M4.48,281.54 l0.42,-0.71 0.29,0.57 -0.17,1.07 -0.55,-0.21Z"/>
<path d="M535.43,48.79 l0.41,-0.60 0.29,0.48 -0.16,0.91 -0.53,-0.18Z"/>
<path d="M492.28,11.58 l1.06,-0.73 0.75,0.58 -0.43,1.09 -1.38,-0.22Z"/>
<path d="M98.07,250.94 l0.52,-0.41 0.36,0.32 -0.21,0.61 -0.67,-0.12Z"/>
<path d="M243.17,56.15 l1.10,-0.29 0.77,0.23 -0.44,0.44 -1.43,-0.09Z"/>
<path d="M694.22,178.94 l0.67,-0.38 0.47,0.31 -0.27,0.57 -0.88,-0.11Z"/>
<path d="M189.69,97.14 l0.88,-0.79 0.61,0.63 -0.35,1.18 -1.14,-0.24Z"/>
<path d="M622.29,97.98 l0.38,-0.43 0.27,0.35 -0.15,0.65 -0.50,-0.13Z"/>
<path d="M571.38,93.32 l0.71,-0.64 0.50,0.51 -0.28,0.96 -0.92,-0.19Z"/>
<path d="M876.44,176.53 l0.57,-0.27 0.40,0.21 -0.23,0.40 -0.74,-0.08Z"/>
<path d="M937.68,27.00 l0.60,-0.75 0.42,0.60 -0.24,1.12 -0.79,-0.22Z"/>
<path d="M134.89,196.92 l1.04,-0.37 0.73,0.29 -0.41,0.55 -1.35,-0.11Z"/>
<path d="M59.10,145.83 l0.89,-0.29 0.63,0.23 -0.36,0.44 -1.16,-0.09Z"/>
<path d="M468.44,246.54 l0.78,-0.60 0.55,0.48 -0.31,0.89 -1.02,-0.18Z"/>
<path d="M629.42,12.63 l0.62,-0.54 0.43,0.43 -0.25,0.81 -0.80,-0.16Z"/>
<path d="M25.16,165.01 l0.74,-0.28 0.52,0.22 -0.30,0.42 -0.97,-0.08Z"/>
<path d="M770.55,226.58 l0.80,-0.57 0.56,0.46 -0.32,0.86 -1.04,-0.17Z"/>
<path d="M510.22,96.80 l1.09,-0.69 0.76,0.55 -0.43,1.03 -1.41,-0.21Z"/>
<path d="M687.58,138.95 l0.45,-0.53 0.32,0.42 -0.18,0.80 -0.59,-0.16Z"/>
<path d="M70.02,66.27 l0.52,-0.28 0.36,0.22 -0.21,0.41 -0.68,-0.08Z"/>
<path d="M752.46,283.46 l0.51,-0.48 0.36,0.39 -0.20,0.72 -0.66,-0.14Z"/>
<path d="M63.47,234.34 l0.77,-0.78 0.54,0.62 -0.31,1.17 -1.01,-0.23Z"/>
<path d="M119.52,246.17 l0.48,-0.79 0.33,0.63 -0.19,1.19 -0.62,-0.24Z"/>
<path d="M184.40,86.15 l0.85,-0.29 0.59,0.23 -0.34,0.44 -1.10,-0.09Z"/>
<path d="M550.56,171.64 l0.72,-0.71 0.50,0.56 -0.29,1.06 -0.93,-0.21Z"/>
<path d="M608.24,278.98 l0.98,-0.42 0.69,0.34 -0.39,0.63 -1.28,-0.13Z"/>
<path d="M338.31,214.93 l0.61,-0.57 0.43,0.46 -0.24,0.86 -0.79,-0.17Z"/>
<path d="M398.94,85.71 l0.77,-0.63 0.54,0.50 -0.31,0.94 -1.00,-0.19Z"/>
<path d="M704.40,265.52 l0.94,-0.70 0.66,0.56 -0.38,1.06 -1.22,-0.21Z"/>
<path d="M767.36,100.14 l0.54,-0.59 0.38,0.47 -0.22,0.89 -0.70,-0.18Z"/>
<path d="M484.63,83.61 l0.58,-0.74 0.41,0.59 -0.23,1.11 -0.76,-0.22Z"/>
<path d="M424.78,110.69 l0.73,-0.30 0.51,0.24 -0.29,0.44 -0.95,-0.09Z"/>
<path d="M56.63,31.17 l1.00,-0.44 0.70,0.36 -0.40,0.67 -1.30,-0.13Z"/>
<path d="M290.72,209.18 l0.41,-0.35 0.29,0.28 -0.16,0.52 -0.53,-0.10Z"/>
<path d="M156.74,48.77 l0.72,-0.45 0.50,0.36 -0.29,0.68 -0.93,-0.14Z"/>
<path d="M375.96,19.93 l1.05,-0.53 0.73,0.42 -0.42,0.79 -1.36,-0.16Z"/>
<path d="M868.85,113.13 l0.67,-0.76 0.47,0.61 -0.27,1.14 -0.87,-0.23Z"/>
<path d="M788.78,158.57 l0.57,-0.32 0.40,0.26 -0.23,0.49 -0.74,-0.10Z"/>
<path d="M474.87,15.36 l0.89,-0.57 0.62,0.46 -0.36,0.86 -1.16,-0.17Z"/>
<path d="M807.51,262.78 l1.00,-0.50 0.70,0.40 -0.40,0.75 -1.30,-0.15Z"/>
<path d="M52.07,223.17 l1.02,-0.77 0.71,0.62 -0.41,1.16 -1.32,-0.23Z"/>
<path d="M215.48,39.57 l1.06,-0.57 0.74,0.45 -0.42,0.85 -1.37,-0.17Z"/>
<path d="M220.39,64.48 l0.90,-0.29 0.63,0.23 -0.36,0.43 -1.17,-0.09Z"/>
<path d="M915.01,130.70 l0.51,-0.68 0.36,0.54 -0.21,1.02 -0.67,-0.20Z"/>
<path d="M459.48,216.15 l0.89,-0.66 0.63,0.53 -0.36,1.00 -1.16,-0.20Z"/>
<path d="M133.68,232.85 l0.79,-0.63 0.55,0.50 -0.32,0.94 -1.03,-0.19Z"/>
<path d="M2.80,277.36 l0.83,-0.72 0.58,0.58 -0.33,1.08 -1.08,-0.22Z"/>
<path d="M320.26,66.74 l0.56,-0.34 0.40,0.27 -0.23,0.51 -0.73,-0.10Z"/>
<path d="M853.35,92.98 l0.49,-0.68 0.34,0.55 -0.19,1.02 -0.63,-0.20Z"/>
<path d="M234.89,280.41 l0.56,-0.48 0.40,0.38 -0.23,0.72 -0.73,-0.14Z"/>
<path d="M664.47,23.77 l1.07,-0.45 0.75,0.36 -0.43,0.68 -1.39,-0.14Z"/>
<path d="M366.62,254.78 l0.63,-0.73 0.44,0.58 -0.25,1.09 -0.82,-0.22Z"/>
<path d="M899.51,277.20 l0.47,-0.43 0.33,0.34 -0.19,0.64 -0.61,-0.13Z"/>
<path d="M616.19,28.55 l0.93,-0.75 0.65,0.60 -0.37,1.13 -1.20,-0.23Z"/>
<path d="M509.75,224.63 l0.46,-0.28 0.33,0.23 -0.19,0.42 -0.60,-0.08Z"/>
<path d="M251.36,66.73 l0.44,-0.27 0.31,0.21 -0.18,0.40 -0.57,-0.08Z"/>
<path d="M272.14,227.36 l0.43,-0.54 0.30,0.43 -0.17,0.81 -0.55,-0.16Z"/>
<path d="M377.47,5.65 l0.74,-0.41 0.52,0.33 -0.30,0.61 -0.97,-0.12Z"/>
<path d="M625.12,175.96 l0.56,-0.54 0.39,0.43 -0.22,0.81 -0.73,-0.16Z"/>
<path d="M701.18,179.34 l1.07,-0.51 0.75,0.41 -0.43,0.77 -1.39,-0.15Z"/>
<path d="M649.45,151.47 l0.71,-0.58 0.49,0.46 -0.28,0.86 -0.92,-0.17Z"/>
<path d="M404.62,168.68 l0.75,-0.35 0.52,0.28 -0.30,0.52 -0.97,-0.10Z"/>
<path d="M541.92,205.29 l0.96,-0.31 0.67,0.25 -0.38,0.46 -1.25,-0.09Z"/>
<path d="M906.21,5.56 l0.82,-0.43 0.58,0.34 -0.33,0.64 -1.07,-0.13Z"/>
<path d="M281.16,274.15 l0.70,-0.78 0.49,0.63 -0.28,1.17 -0.91,-0.23Z"/>
<path d="M602.83,64.47 l0.80,-0.57 0.56,0.45 -0.32,0.85 -1.05,-0.17Z"/>
<path d="M221.39,274.48 l0.52,-0.32 0.36,0.26 -0.21,0.48 -0.68,-0.10Z"/>
<path d="M87.50,208.45 l0.81,-0.36 0.57,0.28 -0.33,0.53 -1.06,-0.11Z"/>
<path d="M615.42,183.95 l0.64,-0.67 0.45,0.54 -0.26,1.01 -0.83,-0.20Z"/>
<path d="M866.91,160.76 l0.56,-0.39 0.39,0.32 -0.23,0.59 -0.73,-0.12Z"/>
<path d="M200.20,190.46 l0.77,-0.78 0.54,0.63 -0.31,1.17 -1.00,-0.23Z"/>
<path d="M283.39,33.47 l0.73,-0.43 0.51,0.34 -0.29,0.64 -0.94,-0.13Z"/>
<path d="M857.96,180.20 l0.37,-0.31 0.26,0.25 -0.15,0.47 -0.48,-0.09Z"/>
<path d="M643.76,45.94 l1.07,-0.33 0.75,0.26 -0.43,0.49 -1.39,-0.10Z"/>
<path d="M600.98,93.40 l0.93,-0.57 0.65,0.46 -0.37,0.85 -1.21,-0.17Z"/>
<path d="M382.88,25.40 l0.72,-0.76 0.50,0.61 -0.29,1.14 -0.93,-0.23Z"/>
<path d="M790.26,89.43 l0.53,-0.37 0.37,0.29 -0.21,0.55 -0.69,-0.11Z"/>
<path d="M646.85,189.66 l0.53,-0.25 0.37,0.20 -0.21,0.38 -0.69,-0.08Z"/>
<path d="M534.21,139.35 l0.46,-0.76 0.32,0.61 -0.18,1.15 -0.60,-0.23Z"/>
<path d="M243.59,206.40 l0.53,-0.36 0.37,0.28 -0.21,0.53 -0.70,-0.11Z"/>
<path d="M294.61,188.60 l1.01,-0.58 0.71,0.47 -0.41,0.87 -1.32,-0.17Z"/>
<path d="M686.62,127.86 l1.09,-0.50 0.76,0.40 -0.43,0.74 -1.41,-0.15Z"/>
<path d="M682.04,125.35 l0.77,-0.68 0.54,0.54 -0.31,1.02 -1.00,-0.20Z"/>
<path d="M785.59,146.86 l0.55,-0.56 0.38,0.45 -0.22,0.84 -0.71,-0.17Z"/>
<path d="M683.62,162.01 l0.97,-0.79 0.68,0.63 -0.39,1.19 -1.26,-0.24Z"/>
<path d="M407.18,21.37 l0.43,-0.75 0.30,0.60 -0.17,1.12 -0.57,-0.22Z"/>
<path d="M107.82,18.64 l0.48,-0.36 0.34,0.29 -0.19,0.54 -0.63,-0.11Z"/>
<path d="M102.80,249.81 l0.55,-0.41 0.39,0.32 -0.22,0.61 -0.72,-0.12Z"/>
<path d="M140.71,29.72 l0.86,-0.77 0.60,0.62 -0.34,1.16 -1.12,-0.23Z"/>
<path d="M751.79,98.13 l0.85,-0.77 0.59,0.62 -0.34,1.16 -1.10,-0.23Z"/>
<path d="M907.83,222.56 l0.43,-0.50 0.30,0.40 -0.17,0.75 -0.56,-0.15Z"/>
<path d="M223.85,26.54 l0.44,-0.43 0.31,0.34 -0.17,0.64 -0.57,-0.13Z"/>
<path d="M550.81,57.22 l1.00,-0.42 0.70,0.34 -0.40,0.63 -1.30,-0.13Z"/>
<path d="M38.22,108.64 l0.37,-0.61 0.26,0.49 -0.15,0.92 -0.48,-0.18Z"/>
<path d="M65.70,39.97 l0.55,-0.50 0.39,0.40 -0.22,0.75 -0.72,-0.15Z"/>
<path d="M504.93,11.48 l0.61,-0.65 0.43,0.52 -0.24,0.98 -0.79,-0.20Z"/>
<path d="M204.72,111.43 l0.50,-0.30 0.35,0.24 -0.20,0.45 -0.65,-0.09Z"/>
<path d="M218.09,37.56 l0.63,-0.30 0.44,0.24 -0.25,0.46 -0.82,-0.09Z"/>
<path d="M439.22,41.50 l0.80,-0.77 0.56,0.62 -0.32,1.16 -1.04,-0.23Z"/>
<path d="M873.66,255.92 l0.92,-0.43 0.65,0.35 -0.37,0.65 -1.20,-0.13Z"/>
<path d="M80.08,264.35 l0.47,-0.39 0.33,0.31 -0.19,0.58 -0.61,-0.12Z"/>
<path d="M266.82,150.12 l0.56,-0.63 0.39,0.51 -0.22,0.95 -0.73,-0.19Z"/>
<path d="M114.28,55.48 l0.65,-0.27 0.46,0.22 -0.26,0.41 -0.85,-0.08Z"/>
<path d="M47.92,266.31 l0.42,-0.56 0.29,0.45 -0.17,0.84 -0.54,-0.17Z"/>
<path d="M39.80,38.16 l0.37,-0.42 0.26,0.34 -0.15,0.63 -0.48,-0.13Z"/>
<path d="M523.08,270.30 l0.35,-0.60 0.25,0.48 -0.14,0.91 -0.46,-0.18Z"/>
<path d="M174.93,273.20 l0.42,-0.27 0.30,0.21 -0.17,0.40 -0.55,-0.08Z"/>
<path d="M732.70,203.79 l0.77,-0.46 0.54,0.37 -0.31,0.69 -1.00,-0.14Z"/>
<path d="M306.43,109.01 l0.54,-0.70 0.38,0.56 -0.22,1.05 -0.71,-0.21Z"/>
<path d="M903.20,89.43 l1.07,-0.61 0.75,0.49 -0.43,0.92 -1.39,-0.18Z"/>
<path d="M492.79,191.47 l0.65,-0.62 0.45,0.49 -0.26,0.93 -0.84,-0.19Z"/>
<path d="M733.43,161.20 l0.74,-0.71 0.52,0.57 -0.30,1.07 -0.96,-0.21Z"/>
<path d="M30.06,128.10 l0.98,-0.25 0.68,0.20 -0.39,0.38 -1.27,-0.08Z"/>
<path d="M880.14,131.27 l0.78,-0.73 0.54,0.59 -0.31,1.10 -1.01,-0.22Z"/>
<path d="M860.11,120.47 l0.93,-0.54 0.65,0.43 -0.37,0.80 -1.21,-0.16Z"/>
<path d="M42.57,55.30 l0.58,-0.70 0.41,0.56 -0.23,1.05 -0.76,-0.21Z"/>
<path d="M937.77,193.25 l0.72,-0.72 0.50,0.58 -0.29,1.08 -0.93,-0.22Z"/>
<path d="M436.51,73.94 l0.64,-0.51 0.45,0.41 -0.26,0.77 -0.83,-0.15Z"/>
<path d="M362.02,123.44 l0.98,-0.60 0.69,0.48 -0.39,0.89 -1.27,-0.18Z"/>
<path d="M622.75,274.19 l0.60,-0.28 0.42,0.22 -0.24,0.41 -0.78,-0.08Z"/>
<path d="M893.61,209.46 l0.91,-0.37 0.64,0.30 -0.36,0.56 -1.18,-0.11Z"/>
<path d="M542.70,17.28 l0.62,-0.37 0.43,0.29 -0.25,0.55 -0.81,-0.11Z"/>
<path d="M747.67,93.79 l0.44,-0.34 0.31,0.28 -0.17,0.52 -0.57,-0.10Z"/>
<path d="M312.75,30.14 l1.02,-0.38 0.72,0.30 -0.41,0.57 -1.33,-0.11Z"/>
<path d="M524.06,179.35 l0.52,-0.76 0.37,0.61 -0.21,1.15 -0.68,-0.23Z"/>
<path d="M658.84,236.12 l0.93,-0.29 0.65,0.23 -0.37,0.43 -1.21,-0.09Z"/>
<path d="M857.18,153.88 l0.61,-0.79 0.42,0.63 -0.24,1.18 -0.79,-0.24Z"/>
<path d="M607.98,227.86 l0.91,-0.79 0.64,0.63 -0.36,1.19 -1.18,-0.24Z"/>
<path d="M868.29,122.94 l0.88,-0.56 0.61,0.45 -0.35,0.85 -1.14,-0.17Z"/>
<path d="M883.01,52.89 l0.75,-0.53 0.53,0.42 -0.30,0.79 -0.98,-0.16Z"/>
<path d="M129.98,79.66 l0.80,-0.49 0.56,0.39 -0.32,0.74 -1.04,-0.15Z"/>
<path d="M889.95,87.55 l0.61,-0.37 0.43,0.30 -0.25,0.56 -0.80,-0.11Z"/>
<path d="M573.33,155.85 l0.64,-0.45 0.45,0.36 -0.26,0.68 -0.83,-0.14Z"/>
<path d="M781.55,172.60 l0.52,-0.66 0.36,0.53 -0.21,0.99 -0.67,-0.20Z"/>
<path d="M259.58,17.01 l1.06,-0.33 0.74,0.26 -0.42,0.49 -1.38,-0.10Z"/>
<path d="M502.05,96.29 l0.94,-0.48 0.66,0.39 -0.38,0.72 -1.22,-0.14Z"/>
<path d="M279.42,71.25 l0.91,-0.77 0.64,0.61 -0.37,1.15 -1.19,-0.23Z"/>
<path d="M315.20,18.96 l0.98,-0.62 0.69,0.50 -0.39,0.93 -1.28,-0.19Z"/>
<path d="M225.47,52.66 l0.69,-0.53 0.48,0.42 -0.28,0.79 -0.90,-0.16Z"/>
<path d="M19.75,220.36 l0.99,-0.34 0.69,0.27 -0.40,0.51 -1.29,-0.10Z"/>
<path d="M357.01,79.23 l0.90,-0.26 0.63,0.21 -0.36,0.40 -1.17,-0.08Z"/>
<path d="M114.49,182.82 l0.85,-0.65 0.60,0.52 -0.34,0.98 -1.11,-0.20Z"/>
<path d="M672.02,22.36 l0.39,-0.73 0.27,0.58 -0.15,1.09 -0.50,-0.22Z"/>
<path d="M112.91,278.04 l0.86,-0.60 0.60,0.48 -0.35,0.91 -1.12,-0.18Z"/>
<path d="M891.04,169.64 l0.42,-0.26 0.29,0.21 -0.17,0.39 -0.54,-0.08Z"/>
<path d="M956.43,276.92 l0.41,-0.62 0.29,0.49 -0.17,0.93 -0.54,-0.19Z"/>
<path d="M403.27,13.71 l0.39,-0.32 0.27,0.26 -0.15,0.48 -0.50,-0.10Z"/>
<path d="M559.34,34.74 l1.03,-0.28 0.72,0.22 -0.41,0.42 -1.34,-0.08Z"/>
<path d="M224.44,193.23 l0.69,-0.30 0.49,0.24 -0.28,0.45 -0.90,-0.09Z"/>
<path d="M593.42,207.88 l0.49,-0.48 0.35,0.38 -0.20,0.71 -0.64,-0.14Z"/>
<path d="M703.30,204.97 l0.74,-0.75 0.52,0.60 -0.30,1.13 -0.96,-0.23Z"/>
<path d="M684.49,44.45 l0.97,-0.72 0.68,0.58 -0.39,1.08 -1.26,-0.22Z"/>
<path d="M678.89,117.07 l0.49,-0.26 0.34,0.21 -0.19,0.39 -0.63,-0.08Z"/>
<path d="M338.03,174.74 l0.73,-0.31 0.51,0.25 -0.29,0.46 -0.95,-0.09Z"/>
<path d="M834.11,115.48 l0.53,-0.77 0.37,0.61 -0.21,1.15 -0.69,-0.23Z"/>
<path d="M456.72,77.33 l0.98,-0.45 0.69,0.36 -0.39,0.68 -1.27,-0.14Z"/>
<path d="M189.14,37.57 l0.79,-0.75 0.55,0.60 -0.31,1.12 -1.02,-0.22Z"/>
<path d="M296.93,181.17 l0.84,-0.73 0.59,0.58 -0.34,1.09 -1.09,-0.22Z"/>
<path d="M613.23,195.70 l0.87,-0.66 0.61,0.53 -0.35,0.99 -1.13,-0.20Z"/>
<path d="M783.98,138.46 l0.82,-0.35 0.58,0.28 -0.33,0.53 -1.07,-0.11Z"/>
<path d="M586.09,60.88 l0.60,-0.78 0.42,0.62 -0.24,1.17 -0.78,-0.23Z"/>
<path d="M481.92,74.20 l0.54,-0.26 0.38,0.21 -0.21,0.38 -0.70,-0.08Z"/>
<path d="M783.42,119.04 l0.64,-0.59 0.45,0.47 -0.26,0.88 -0.83,-0.18Z"/>
<path d="M879.57,123.20 l1.08,-0.41 0.76,0.33 -0.43,0.61 -1.40,-0.12Z"/>
<path d="M505.34,183.29 l0.67,-0.29 0.47,0.23 -0.27,0.43 -0.87,-0.09Z"/>
<path d="M670.37,68.98 l0.50,-0.32 0.35,0.26 -0.20,0.48 -0.64,-0.10Z"/>
<path d="M162.61,139.15 l0.98,-0.33 0.69,0.26 -0.39,0.49 -1.28,-0.10Z"/>
<path d="M921.35,76.91 l1.00,-0.47 0.70,0.38 -0.40,0.70 -1.30,-0.14Z"/>
<path d="M792.19,63.85 l0.41,-0.66 0.29,0.53 -0.16,0.98 -0.54,-0.20Z"/>
<path d="M196.83,249.04 l0.50,-0.58 0.35,0.46 -0.20,0.86 -0.65,-0.17Z"/>
<path d="M653.36,263.63 l0.92,-0.31 0.65,0.25 -0.37,0.47 -1.20,-0.09Z"/>
<path d="M903.40,215.82 l0.38,-0.38 0.27,0.30 -0.15,0.57 -0.50,-0.11Z"/>
<path d="M263.04,141.56 l0.65,-0.71 0.45,0.57 -0.26,1.06 -0.84,-0.21Z"/>
<path d="M413.97,158.02 l0.69,-0.47 0.48,0.37 -0.28,0.70 -0.89,-0.14Z"/>
<path d="M475.78,264.69 l0.62,-0.70 0.43,0.56 -0.25,1.05 -0.81,-0.21Z"/>
<path d="M523.36,142.82 l0.54,-0.37 0.38,0.29 -0.22,0.55 -0.70,-0.11Z"/>
<path d="M418.51,244.68 l0.45,-0.70 0.32,0.56 -0.18,1.05 -0.59,-0.21Z"/>
<path d="M262.28,174.51 l0.37,-0.25 0.26,0.20 -0.15,0.38 -0.48,-0.08Z"/>
<path d="M701.19,38.64 l0.62,-0.62 0.44,0.50 -0.25,0.94 -0.81,-0.19Z"/>
<path d="M401.79,186.26 l0.89,-0.46 0.63,0.37 -0.36,0.69 -1.16,-0.14Z"/>
<path d="M14.42,273.21 l0.64,-0.30 0.45,0.24 -0.26,0.45 -0.83,-0.09Z"/>
<path d="M715.64,161.65 l0.66,-0.52 0.46,0.42 -0.26,0.78 -0.86,-0.16Z"/>
<path d="M593.52,189.98 l0.73,-0.26 0.51,0.21 -0.29,0.40 -0.95,-0.08Z"/>
<path d="M536.40,207.47 l0.43,-0.42 0.30,0.34 -0.17,0.64 -0.56,-0.13Z"/>
<path d="M380.80,36.71 l0.82,-0.28 0.57,0.22 -0.33,0.41 -1.07,-0.08Z"/>
<path d="M479.63,102.53 l0.56,-0.27 0.39,0.22 -0.23,0.40 -0.73,-0.08Z"/>
<path d="M217.54,198.71 l1.01,-0.38 0.71,0.30 -0.40,0.57 -1.32,-0.11Z"/>
<path d="M240.77,207.51 l0.40,-0.55 0.28,0.44 -0.16,0.82 -0.52,-0.16Z"/>
<path d="M884.51,164.09 l0.53,-0.75 0.37,0.60 -0.21,1.12 -0.69,-0.22Z"/>
<path d="M250.37,44.20 l0.36,-0.60 0.25,0.48 -0.14,0.90 -0.47,-0.18Z"/>
<path d="M565.46,14.64 l0.78,-0.40 0.55,0.32 -0.31,0.60 -1.01,-0.12Z"/>
<path d="M101.53,113.94 l0.65,-0.34 0.46,0.28 -0.26,0.52 -0.85,-0.10Z"/>
<path d="M719.90,126.98 l0.86,-0.28 0.60,0.22 -0.34,0.41 -1.12,-0.08Z"/>
<path d="M373.35,148.73 l0.81,-0.41 0.57,0.33 -0.32,0.62 -1.05,-0.12Z"/>
<path d="M775.08,30.02 l0.52,-0.59 0.36,0.47 -0.21,0.89 -0.67,-0.18Z"/>
<path d="M286.71,209.22 l0.63,-0.60 0.44,0.48 -0.25,0.90 -0.81,-0.18Z"/>
<path d="M639.74,99.16 l0.49,-0.53 0.34,0.42 -0.20,0.80 -0.64,-0.16Z"/>
<path d="M194.41,97.03 l1.07,-0.35 0.75,0.28 -0.43,0.53 -1.40,-0.11Z"/>
<path d="M43.25,173.28 l0.68,-0.43 0.48,0.34 -0.27,0.64 -0.88,-0.13Z"/>
<path d="M816.72,176.44 l0.90,-0.42 0.63,0.34 -0.36,0.63 -1.17,-0.13Z"/>
<path d="M452.16,7.60 l0.60,-0.77 0.42,0.61 -0.24,1.15 -0.78,-0.23Z"/>
<path d="M474.72,282.36 l0.86,-0.30 0.60,0.24 -0.34,0.46 -1.12,-0.09Z"/>
<path d="M93.45,123.58 l0.50,-0.49 0.35,0.39 -0.20,0.73 -0.65,-0.15Z"/>
<path d="M246.29,169.53 l0.75,-0.74 0.53,0.59 -0.30,1.11 -0.98,-0.22Z"/>
<path d="M169.74,198.46 l0.98,-0.30 0.68,0.24 -0.39,0.45 -1.27,-0.09Z"/>
<path d="M907.99,145.96 l0.57,-0.48 0.40,0.39 -0.23,0.72 -0.74,-0.14Z"/>
<path d="M295.91,4.70 l0.95,-0.51 0.67,0.41 -0.38,0.77 -1.24,-0.15Z"/>
<path d="M594.71,108.14 l0.72,-0.46 0.51,0.37 -0.29,0.69 -0.94,-0.14Z"/>
<path d="M534.59,192.94 l0.80,-0.79 0.56,0.63 -0.32,1.19 -1.04,-0.24Z"/>
<path d="M953.31,98.59 l1.07,-0.42 0.75,0.34 -0.43,0.64 -1.39,-0.13Z"/>
<path d="M708.25,223.26 l0.91,-0.37 0.64,0.29 -0.36,0.55 -1.18,-0.11Z"/>
<path d="M533.00,74.45 l0.60,-0.33 0.42,0.26 -0.24,0.49 -0.78,-0.10Z"/>
<path d="M502.93,216.39 l0.76,-0.64 0.53,0.51 -0.31,0.95 -0.99,-0.19Z"/>
<path d="M193.31,182.69 l0.38,-0.48 0.26,0.38 -0.15,0.72 -0.49,-0.14Z"/>
<path d="M376.58,78.33 l0.77,-0.59 0.54,0.47 -0.31,0.88 -1.00,-0.18Z"/>
<path d="M48.69,141.00 l0.66,-0.39 0.46,0.31 -0.26,0.59 -0.85,-0.12Z"/>
<path d="M943.56,56.69 l1.02,-0.41 0.71,0.32 -0.41,0.61 -1.32,-0.12Z"/>
<path d="M723.13,198.98 l0.39,-0.30 0.27,0.24 -0.16,0.45 -0.50,-0.09Z"/>
<path d="M548.09,210.63 l0.82,-0.70 0.57,0.56 -0.33,1.06 -1.06,-0.21Z"/>
<path d="M599.06,179.96 l0.48,-0.71 0.34,0.57 -0.19,1.07 -0.63,-0.21Z"/>
<path d="M258.28,190.80 l0.70,-0.26 0.49,0.21 -0.28,0.39 -0.91,-0.08Z"/>
<path d="M222.35,274.85 l0.64,-0.32 0.45,0.26 -0.26,0.49 -0.83,-0.10Z"/>
<path d="M686.69,140.42 l0.68,-0.52 0.48,0.41 -0.27,0.78 -0.89,-0.16Z"/>
<path d="M401.80,256.66 l0.37,-0.78 0.26,0.63 -0.15,1.18 -0.48,-0.24Z"/>
<path d="M140.34,97.16 l0.84,-0.32 0.58,0.25 -0.33,0.47 -1.09,-0.09Z"/>
<path d="M577.04,233.05 l0.51,-0.59 0.36,0.47 -0.20,0.89 -0.67,-0.18Z"/>
<path d="M755.64,286.20 l0.41,-0.64 0.29,0.51 -0.16,0.96 -0.53,-0.19Z"/>
<path d="M394.48,11.68 l0.83,-0.58 0.58,0.47 -0.33,0.87 -1.08,-0.17Z"/>
<path d="M45.65,98.96 l0.97,-0.42 0.68,0.34 -0.39,0.63 -1.26,-0.13Z"/>
<path d="M902.28,104.84 l1.01,-0.71 0.71,0.57 -0.41,1.07 -1.32,-0.21Z"/>
<path d="M98.70,32.37 l0.61,-0.42 0.43,0.34 -0.25,0.63 -0.80,-0.13Z"/>
<path d="M736.81,195.90 l0.52,-0.41 0.36,0.33 -0.21,0.62 -0.67,-0.12Z"/>
<path d="M694.98,43.91 l0.60,-0.69 0.42,0.55 -0.24,1.03 -0.79,-0.21Z"/>
<path d="M434.88,129.75 l0.35,-0.79 0.25,0.63 -0.14,1.18 -0.46,-0.24Z"/>
<path d="M791.66,84.98 l0.99,-0.71 0.69,0.57 -0.40,1.06 -1.29,-0.21Z"/>
<path d="M472.27,46.25 l0.44,-0.77 0.31,0.62 -0.18,1.15 -0.57,-0.23Z"/>
<path d="M885.91,42.51 l0.58,-0.70 0.41,0.56 -0.23,1.05 -0.75,-0.21Z"/>
<path d="M336.07,232.34 l0.65,-0.62 0.46,0.50 -0.26,0.93 -0.85,-0.19Z"/>
<path d="M424.68,283.35 l0.40,-0.59 0.28,0.47 -0.16,0.89 -0.51,-0.18Z"/>
<path d="M288.55,175.69 l0.93,-0.28 0.65,0.22 -0.37,0.42 -1.21,-0.08Z"/>
<path d="M179.59,40.00 l0.45,-0.40 0.31,0.32 -0.18,0.60 -0.58,-0.12Z"/>
<path d="M521.12,273.56 l0.40,-0.63 0.28,0.51 -0.16,0.95 -0.52,-0.19Z"/>
<path d="M954.52,192.43 l0.72,-0.79 0.50,0.63 -0.29,1.18 -0.93,-0.24Z"/>
<path d="M818.42,123.65 l0.61,-0.51 0.42,0.41 -0.24,0.77 -0.79,-0.15Z"/>
<path d="M19.40,56.56 l0.41,-0.74 0.28,0.59 -0.16,1.11 -0.53,-0.22Z"/>
<path d="M259.03,190.49 l0.77,-0.48 0.54,0.38 -0.31,0.72 -1.00,-0.14Z"/>
<path d="M523.11,239.83 l0.58,-0.68 0.41,0.54 -0.23,1.02 -0.75,-0.20Z"/>
<path d="M150.04,115.56 l0.47,-0.80 0.33,0.64 -0.19,1.19 -0.62,-0.24Z"/>
<path d="M754.32,261.25 l0.90,-0.57 0.63,0.46 -0.36,0.86 -1.17,-0.17Z"/>
<path d="M283.10,26.81 l0.84,-0.44 0.58,0.35 -0.33,0.65 -1.09,-0.13Z"/>
<path d="M510.40,175.15 l1.02,-0.67 0.72,0.53 -0.41,1.00 -1.33,-0.20Z"/>
<path d="M651.56,240.80 l0.95,-0.50 0.67,0.40 -0.38,0.76 -1.24,-0.15Z"/>
<path d="M712.56,26.30 l0.89,-0.77 0.62,0.62 -0.36,1.16 -1.16,-0.23Z"/>
<path d="M788.45,83.19 l0.80,-0.59 0.56,0.47 -0.32,0.89 -1.03,-0.18Z"/>
<path d="M614.56,171.64 l0.43,-0.50 0.30,0.40 -0.17,0.76 -0.56,-0.15Z"/>
<path d="M503.54,127.14 l1.07,-0.30 0.75,0.24 -0.43,0.45 -1.39,-0.09Z"/>
<path d="M498.20,19.90 l0.90,-0.64 0.63,0.51 -0.36,0.95 -1.17,-0.19Z"/>
<path d="M870.94,199.46 l0.56,-0.39 0.39,0.31 -0.22,0.58 -0.72,-0.12Z"/>
<path d="M201.86,30.75 l0.54,-0.74 0.38,0.59 -0.22,1.11 -0.70,-0.22Z"/>
<path d="M37.72,262.69 l0.53,-0.48 0.37,0.38 -0.21,0.71 -0.69,-0.14Z"/>
<path d="M144.92,235.43 l0.84,-0.54 0.59,0.44 -0.34,0.82 -1.09,-0.16Z"/>
<path d="M97.64,177.56 l0.80,-0.78 0.56,0.63 -0.32,1.17 -1.04,-0.23Z"/>
<path d="M172.03,117.61 l0.93,-0.66 0.65,0.53 -0.37,0.99 -1.20,-0.20Z"/>
<path d="M874.27,206.25 l0.73,-0.30 0.51,0.24 -0.29,0.45 -0.95,-0.09Z"/>
<path d="M163.40,2.75 l0.89,-0.37 0.62,0.30 -0.35,0.56 -1.15,-0.11Z"/>
<path d="M258.27,141.52 l1.06,-0.60 0.74,0.48 -0.42,0.90 -1.38,-0.18Z"/>
<path d="M634.39,282.24 l0.76,-0.44 0.53,0.36 -0.30,0.67 -0.99,-0.13Z"/>
<path d="M852.99,170.42 l1.04,-0.49 0.73,0.39 -0.42,0.73 -1.35,-0.15Z"/>
<path d="M227.05,224.76 l0.52,-0.53 0.36,0.43 -0.21,0.80 -0.67,-0.16Z"/>
<path d="M902.45,59.78 l0.83,-0.66 0.58,0.53 -0.33,0.99 -1.08,-0.20Z"/>
<path d="M945.58,161.06 l0.39,-0.33 0.27,0.26 -0.16,0.49 -0.51,-0.10Z"/>
<path d="M381.92,135.78 l1.02,-0.42 0.72,0.33 -0.41,0.63 -1.33,-0.13Z"/>
<path d="M115.82,21.82 l0.92,-0.49 0.64,0.39 -0.37,0.73 -1.20,-0.15Z"/>
<path d="M703.83,275.80 l0.48,-0.49 0.34,0.39 -0.19,0.74 -0.63,-0.15Z"/>
<path d="M581.04,45.37 l0.39,-0.56 0.27,0.45 -0.16,0.84 -0.51,-0.17Z"/>
<path d="M542.70,153.58 l0.91,-0.65 0.63,0.52 -0.36,0.97 -1.18,-0.19Z"/>
<path d="M389.52,127.80 l0.45,-0.40 0.31,0.32 -0.18,0.59 -0.58,-0.12Z"/>
<path d="M219.23,107.73 l0.41,-0.43 0.29,0.34 -0.16,0.65 -0.54,-0.13Z"/>
<path d="M180.26,197.12 l1.05,-0.73 0.74,0.59 -0.42,1.10 -1.37,-0.22Z"/>
<path d="M444.61,110.88 l1.07,-0.40 0.75,0.32 -0.43,0.60 -1.40,-0.12Z"/>
<path d="M59.41,31.99 l0.57,-0.29 0.40,0.24 -0.23,0.44 -0.75,-0.09Z"/>
<path d="M460.45,53.35 l0.36,-0.32 0.25,0.26 -0.14,0.48 -0.46,-0.10Z"/>
<path d="M78.59,169.60 l0.93,-0.29 0.65,0.24 -0.37,0.44 -1.21,-0.09Z"/>
<path d="M431.58,266.08 l0.59,-0.50 0.41,0.40 -0.23,0.75 -0.76,-0.15Z"/>
<path d="M99.84,189.12 l0.66,-0.53 0.46,0.42 -0.26,0.79 -0.86,-0.16Z"/>
<path d="M75.60,41.40 l1.09,-0.42 0.76,0.34 -0.43,0.63 -1.41,-0.13Z"/>
<path d="M246.71,60.99 l0.53,-0.50 0.37,0.40 -0.21,0.76 -0.68,-0.15Z"/>
<path d="M229.25,68.06 l0.39,-0.45 0.27,0.36 -0.15,0.68 -0.50,-0.14Z"/>
<path d="M457.13,146.56 l0.59,-0.51 0.41,0.41 -0.24,0.76 -0.76,-0.15Z"/>
<path d="M866.46,114.87 l0.71,-0.69 0.50,0.55 -0.28,1.04 -0.92,-0.21Z"/>
<path d="M717.71,244.07 l0.60,-0.27 0.42,0.22 -0.24,0.41 -0.77,-0.08Z"/>
<path d="M566.20,213.03 l0.70,-0.61 0.49,0.49 -0.28,0.92 -0.91,-0.18Z"/>
<path d="M370.17,275.66 l0.64,-0.37 0.45,0.29 -0.25,0.55 -0.83,-0.11Z"/>
<path d="M936.41,43.19 l0.68,-0.34 0.48,0.27 -0.27,0.51 -0.89,-0.10Z"/>
<path d="M133.62,163.18 l0.38,-0.66 0.27,0.53 -0.15,0.99 -0.50,-0.20Z"/>
<path d="M936.54,172.82 l0.83,-0.36 0.58,0.29 -0.33,0.54 -1.08,-0.11Z"/>
<path d="M234.51,279.35 l0.60,-0.58 0.42,0.46 -0.24,0.87 -0.77,-0.17Z"/>
<path d="M141.98,123.94 l0.56,-0.27 0.39,0.21 -0.22,0.40 -0.72,-0.08Z"/>
<path d="M492.84,228.40 l0.39,-0.28 0.28,0.22 -0.16,0.41 -0.51,-0.08Z"/>
<path d="M8.97,90.29 l0.77,-0.67 0.54,0.53 -0.31,1.00 -1.00,-0.20Z"/>
<path d="M481.72,233.08 l0.91,-0.55 0.64,0.44 -0.36,0.83 -1.18,-0.17Z"/>
<path d="M695.24,169.86 l0.80,-0.74 0.56,0.59 -0.32,1.11 -1.03,-0.22Z"/>
<path d="M391.32,18.76 l0.54,-0.70 0.38,0.56 -0.22,1.05 -0.70,-0.21Z"/>
<path d="M758.84,86.79 l0.44,-0.47 0.31,0.37 -0.17,0.70 -0.57,-0.14Z"/>
<path d="M818.31,109.68 l0.38,-0.78 0.26,0.63 -0.15,1.18 -0.49,-0.24Z"/>
<path d="M866.07,199.46 l0.61,-0.44 0.43,0.35 -0.25,0.65 -0.80,-0.13Z"/>
<path d="M516.40,195.82 l0.67,-0.54 0.47,0.43 -0.27,0.81 -0.87,-0.16Z"/>
<path d="M915.36,153.26 l0.55,-0.52 0.39,0.41 -0.22,0.77 -0.72,-0.15Z"/>
<path d="M707.53,132.18 l0.64,-0.41 0.45,0.33 -0.25,0.61 -0.83,-0.12Z"/>
<path d="M538.08,206.92 l0.52,-0.48 0.36,0.38 -0.21,0.72 -0.67,-0.14Z"/>
<path d="M24.69,162.29 l0.86,-0.49 0.60,0.39 -0.34,0.73 -1.12,-0.15Z"/>
<path d="M131.88,248.27 l1.10,-0.30 0.77,0.24 -0.44,0.46 -1.43,-0.09Z"/>
<path d="M159.91,46.53 l0.70,-0.31 0.49,0.25 -0.28,0.46 -0.90,-0.09Z"/>
<path d="M28.23,180.62 l0.61,-0.57 0.43,0.46 -0.25,0.86 -0.80,-0.17Z"/>
<path d="M866.58,242.80 l0.62,-0.70 0.44,0.56 -0.25,1.05 -0.81,-0.21Z"/>
<path d="M768.44,211.62 l0.53,-0.43 0.37,0.34 -0.21,0.64 -0.68,-0.13Z"/>
<path d="M341.14,56.21 l0.35,-0.43 0.25,0.35 -0.14,0.65 -0.46,-0.13Z"/>
<path d="M442.66,117.25 l1.00,-0.41 0.70,0.33 -0.40,0.61 -1.30,-0.12Z"/>
<path d="M270.99,207.99 l0.82,-0.40 0.57,0.32 -0.33,0.60 -1.06,-0.12Z"/>
<path d="M249.95,72.02 l0.99,-0.55 0.69,0.44 -0.39,0.83 -1.28,-0.17Z"/>
<path d="M662.48,228.31 l0.84,-0.32 0.59,0.25 -0.33,0.47 -1.09,-0.09Z"/>
<path d="M687.36,192.37 l0.59,-0.30 0.42,0.24 -0.24,0.45 -0.77,-0.09Z"/>
<path d="M98.21,54.05 l1.08,-0.76 0.76,0.61 -0.43,1.14 -1.41,-0.23Z"/>
<path d="M678.21,186.48 l0.90,-0.74 0.63,0.59 -0.36,1.12 -1.17,-0.22Z"/>
<path d="M488.09,144.79 l0.41,-0.42 0.28,0.33 -0.16,0.63 -0.53,-0.13Z"/>
<path d="M335.52,178.56 l1.01,-0.60 0.70,0.48 -0.40,0.90 -1.31,-0.18Z"/>
<path d="M958.62,170.44 l0.82,-0.54 0.57,0.43 -0.33,0.81 -1.07,-0.16Z"/>
<path d="M888.28,122.32 l0.55,-0.75 0.38,0.60 -0.22,1.13 -0.71,-0.23Z"/>
<path d="M204.81,10.93 l0.71,-0.63 0.50,0.50 -0.29,0.94 -0.93,-0.19Z"/>
<path d="M521.14,9.93 l0.78,-0.61 0.54,0.49 -0.31,0.91 -1.01,-0.18Z"/>
<path d="M87.58,277.44 l0.96,-0.48 0.67,0.38 -0.38,0.72 -1.25,-0.14Z"/>
<path d="M102.22,253.37 l0.51,-0.37 0.36,0.30 -0.20,0.56 -0.66,-0.11Z"/>
<path d="M313.05,248.17 l0.76,-0.40 0.53,0.32 -0.30,0.60 -0.99,-0.12Z"/>
<path d="M760.81,142.30 l0.55,-0.55 0.38,0.44 -0.22,0.82 -0.71,-0.16Z"/>
<path d="M433.66,61.90 l0.65,-0.77 0.46,0.61 -0.26,1.15 -0.85,-0.23Z"/>
<path d="M656.79,38.75 l0.56,-0.64 0.39,0.51 -0.22,0.96 -0.72,-0.19Z"/>
<path d="M514.31,42.82 l0.95,-0.34 0.66,0.27 -0.38,0.51 -1.23,-0.10Z"/>
<path d="M659.13,85.32 l0.51,-0.54 0.36,0.43 -0.20,0.81 -0.66,-0.16Z"/>
<path d="M9.41,280.08 l0.48,-0.68 0.34,0.54 -0.19,1.02 -0.63,-0.20Z"/>
<path d="M470.21,248.13 l0.40,-0.34 0.28,0.28 -0.16,0.52 -0.52,-0.10Z"/>
<path d="M303.94,88.26 l1.04,-0.57 0.73,0.45 -0.42,0.85 -1.35,-0.17Z"/>
<path d="M840.23,15.33 l0.51,-0.72 0.36,0.57 -0.20,1.08 -0.66,-0.22Z"/>
<path d="M651.23,185.77 l0.88,-0.58 0.62,0.46 -0.35,0.86 -1.14,-0.17Z"/>
<path d="M270.86,145.08 l0.65,-0.70 0.45,0.56 -0.26,1.05 -0.84,-0.21Z"/>
<path d="M780.91,178.66 l0.71,-0.29 0.49,0.24 -0.28,0.44 -0.92,-0.09Z"/>
<path d="M135.46,73.80 l0.86,-0.43 0.60,0.34 -0.34,0.64 -1.11,-0.13Z"/>
<path d="M937.21,251.97 l1.08,-0.56 0.75,0.44 -0.43,0.83 -1.40,-0.17Z"/>
<path d="M465.11,26.11 l1.08,-0.51 0.75,0.41 -0.43,0.77 -1.40,-0.15Z"/>
<path d="M416.44,243.80 l0.73,-0.71 0.51,0.57 -0.29,1.07 -0.94,-0.21Z"/>
<path d="M794.69,259.48 l0.50,-0.71 0.35,0.56 -0.20,1.06 -0.66,-0.21Z"/>
<path d="M457.31,177.42 l0.84,-0.37 0.59,0.29 -0.34,0.55 -1.09,-0.11Z"/>
<path d="M736.86,58.49 l0.87,-0.36 0.61,0.29 -0.35,0.55 -1.13,-0.11Z"/>
<path d="M916.11,14.67 l0.82,-0.78 0.57,0.63 -0.33,1.17 -1.07,-0.23Z"/>
<path d="M514.79,109.51 l0.63,-0.30 0.44,0.24 -0.25,0.44 -0.82,-0.09Z"/>
<path d="M53.44,104.25 l0.79,-0.47 0.55,0.37 -0.32,0.70 -1.03,-0.14Z"/>
<path d="M667.88,152.93 l0.51,-0.47 0.36,0.38 -0.21,0.71 -0.67,-0.14Z"/>
<path d="M688.78,12.76 l0.65,-0.36 0.46,0.29 -0.26,0.54 -0.85,-0.11Z"/>
<path d="M530.61,170.01 l1.05,-0.51 0.74,0.41 -0.42,0.76 -1.37,-0.15Z"/>
<path d="M503.91,282.33 l0.54,-0.51 0.38,0.41 -0.22,0.77 -0.71,-0.15Z"/>
<path d="M300.48,138.21 l0.86,-0.60 0.60,0.48 -0.34,0.91 -1.12,-0.18Z"/>
<path d="M491.43,76.32 l1.03,-0.68 0.72,0.54 -0.41,1.02 -1.34,-0.20Z"/>
<path d="M467.48,224.20 l0.81,-0.34 0.57,0.28 -0.32,0.52 -1.06,-0.10Z"/>
<path d="M91.65,244.43 l0.70,-0.41 0.49,0.33 -0.28,0.61 -0.91,-0.12Z"/>
<path d="M113.13,247.77 l0.92,-0.47 0.64,0.37 -0.37,0.70 -1.19,-0.14Z"/>
<path d="M931.09,240.17 l0.99,-0.31 0.69,0.25 -0.40,0.46 -1.29,-0.09Z"/>
<path d="M703.62,103.34 l1.04,-0.46 0.73,0.37 -0.41,0.69 -1.35,-0.14Z"/>
<path d="M572.76,30.35 l1.09,-0.74 0.76,0.59 -0.44,1.11 -1.42,-0.22Z"/>
<path d="M536.08,52.80 l1.09,-0.33 0.76,0.26 -0.43,0.49 -1.41,-0.10Z"/>
<path d="M939.98,75.25 l0.51,-0.50 0.36,0.40 -0.20,0.75 -0.66,-0.15Z"/>
<path d="M58.64,29.08 l0.64,-0.60 0.45,0.48 -0.26,0.90 -0.83,-0.18Z"/>
<path d="M233.89,218.16 l0.53,-0.41 0.37,0.33 -0.21,0.61 -0.69,-0.12Z"/>
<path d="M728.08,53.67 l0.65,-0.73 0.46,0.58 -0.26,1.09 -0.85,-0.22Z"/>
<path d="M337.55,67.39 l0.52,-0.54 0.37,0.43 -0.21,0.81 -0.68,-0.16Z"/>
<path d="M439.70,155.41 l0.58,-0.60 0.41,0.48 -0.23,0.90 -0.75,-0.18Z"/>
<path d="M321.84,66.01 l1.07,-0.55 0.75,0.44 -0.43,0.82 -1.39,-0.16Z"/>
<path d="M435.73,98.87 l0.86,-0.53 0.60,0.42 -0.35,0.79 -1.12,-0.16Z"/>
<path d="M645.53,94.54 l0.92,-0.44 0.65,0.35 -0.37,0.66 -1.20,-0.13Z"/>
<path d="M623.41,111.23 l0.98,-0.68 0.68,0.55 -0.39,1.03 -1.27,-0.21Z"/>
<path d="M395.64,287.38 l0.59,-0.72 0.41,0.58 -0.24,1.08 -0.77,-0.22Z"/>
<path d="M79.03,1.63 l0.37,-0.32 0.26,0.25 -0.15,0.48 -0.48,-0.10Z"/>
<path d="M372.42,258.51 l0.43,-0.70 0.30,0.56 -0.17,1.06 -0.57,-0.21Z"/>
<path d="M650.24,129.79 l0.46,-0.41 0.33,0.33 -0.19,0.62 -0.60,-0.12Z"/>
<path d="M871.44,277.60 l0.84,-0.61 0.59,0.49 -0.34,0.92 -1.10,-0.18Z"/>
<path d="M950.90,40.67 l0.56,-0.71 0.39,0.56 -0.22,1.06 -0.73,-0.21Z"/>
<path d="M234.34,148.43 l0.54,-0.46 0.38,0.37 -0.21,0.69 -0.70,-0.14Z"/>
<path d="M795.12,162.02 l0.86,-0.64 0.60,0.51 -0.34,0.96 -1.12,-0.19Z"/>
<path d="M556.98,256.40 l0.67,-0.43 0.47,0.35 -0.27,0.65 -0.88,-0.13Z"/>
<path d="M457.88,95.77 l0.56,-0.44 0.39,0.36 -0.22,0.67 -0.73,-0.13Z"/>
<path d="M690.27,14.03 l0.37,-0.33 0.26,0.27 -0.15,0.50 -0.48,-0.10Z"/>
<path d="M5.89,260.27 l0.41,-0.75 0.29,0.60 -0.17,1.12 -0.54,-0.22Z"/>
<path d="M408.12,37.29 l1.09,-0.26 0.77,0.20 -0.44,0.38 -1.42,-0.08Z"/>
<path d="M707.99,268.44 l0.54,-0.58 0.38,0.46 -0.22,0.87 -0.70,-0.17Z"/>
<path d="M884.35,221.41 l0.92,-0.73 0.65,0.59 -0.37,1.10 -1.20,-0.22Z"/>
<path d="M957.95,112.00 l0.90,-0.53 0.63,0.42 -0.36,0.80 -1.16,-0.16Z"/>
<path d="M362.27,159.33 l0.61,-0.47 0.43,0.38 -0.24,0.71 -0.80,-0.14Z"/>
<path d="M676.06,285.04 l0.63,-0.55 0.44,0.44 -0.25,0.82 -0.82,-0.16Z"/>
<path d="M623.03,80.23 l0.62,-0.28 0.44,0.23 -0.25,0.42 -0.81,-0.08Z"/>
<path d="M247.01,104.27 l0.57,-0.63 0.40,0.50 -0.23,0.94 -0.74,-0.19Z"/>
<path d="M654.24,113.56 l1.08,-0.53 0.76,0.42 -0.43,0.79 -1.41,-0.16Z"/>
<path d="M222.89,268.06 l0.36,-0.69 0.25,0.55 -0.15,1.03 -0.47,-0.21Z"/>
<path d="M82.56,160.08 l0.56,-0.39 0.39,0.31 -0.22,0.58 -0.73,-0.12Z"/>
<path d="M717.13,167.64 l0.40,-0.53 0.28,0.42 -0.16,0.79 -0.52,-0.16Z"/>
<path d="M605.12,286.74 l0.99,-0.69 0.69,0.55 -0.40,1.04 -1.28,-0.21Z"/>
<path d="M555.35,282.03 l0.74,-0.64 0.52,0.51 -0.30,0.97 -0.96,-0.19Z"/>
<path d="M224.06,103.39 l0.48,-0.55 0.33,0.44 -0.19,0.82 -0.62,-0.16Z"/>
<path d="M251.42,144.40 l0.78,-0.34 0.55,0.27 -0.31,0.51 -1.02,-0.10Z"/>
<path d="M705.30,23.71 l0.80,-0.76 0.56,0.61 -0.32,1.14 -1.04,-0.23Z"/>
<path d="M190.89,30.16 l0.90,-0.61 0.63,0.49 -0.36,0.92 -1.17,-0.18Z"/>
<path d="M675.46,224.09 l0.63,-0.38 0.44,0.30 -0.25,0.57 -0.82,-0.11Z"/>
<path d="M823.26,31.07 l0.81,-0.54 0.57,0.43 -0.32,0.80 -1.05,-0.16Z"/>
<path d="M890.69,231.84 l1.09,-0.80 0.76,0.64 -0.43,1.19 -1.41,-0.24Z"/>
<path d="M310.86,109.18 l0.93,-0.60 0.65,0.48 -0.37,0.90 -1.21,-0.18Z"/>
<path d="M953.23,161.51 l0.49,-0.74 0.35,0.59 -0.20,1.11 -0.64,-0.22Z"/>
<path d="M440.15,257.23 l0.36,-0.43 0.25,0.34 -0.14,0.64 -0.46,-0.13Z"/>
<path d="M331.53,113.18 l0.96,-0.67 0.67,0.54 -0.39,1.00 -1.25,-0.20Z"/>
<path d="M75.94,42.48 l0.36,-0.37 0.26,0.30 -0.15,0.56 -0.47,-0.11Z"/>
<path d="M936.96,69.46 l0.66,-0.52 0.46,0.42 -0.26,0.78 -0.85,-0.16Z"/>
<path d="M105.11,284.46 l1.01,-0.32 0.71,0.25 -0.41,0.48 -1.32,-0.10Z"/>
<path d="M98.62,163.70 l0.35,-0.49 0.25,0.39 -0.14,0.74 -0.46,-0.15Z"/>
<path d="M846.29,75.27 l0.88,-0.61 0.62,0.49 -0.35,0.91 -1.15,-0.18Z"/>
<path d="M728.59,95.99 l1.06,-0.54 0.74,0.43 -0.42,0.81 -1.38,-0.16Z"/>
<path d="M822.46,47.77 l0.58,-0.40 0.40,0.32 -0.23,0.59 -0.75,-0.12Z"/>
<path d="M247.84,94.32 l1.07,-0.46 0.75,0.37 -0.43,0.69 -1.39,-0.14Z"/>
<path d="M917.01,223.10 l0.96,-0.68 0.67,0.55 -0.38,1.02 -1.25,-0.20Z"/>
<path d="M248.90,12.39 l0.65,-0.59 0.45,0.47 -0.26,0.88 -0.84,-0.18Z"/>
<path d="M154.77,168.98 l0.66,-0.28 0.46,0.23 -0.26,0.43 -0.85,-0.09Z"/>
<path d="M284.06,34.03 l0.53,-0.78 0.37,0.62 -0.21,1.17 -0.70,-0.23Z"/>
<path d="M674.05,10.79 l1.09,-0.48 0.76,0.38 -0.44,0.72 -1.41,-0.14Z"/>
<path d="M96.89,256.16 l0.36,-0.38 0.25,0.30 -0.14,0.57 -0.47,-0.11Z"/>
<path d="M611.91,281.33 l0.44,-0.58 0.31,0.46 -0.18,0.86 -0.58,-0.17Z"/>
<path d="M836.09,219.11 l0.84,-0.59 0.59,0.47 -0.34,0.88 -1.10,-0.18Z"/>
<path d="M806.02,9.67 l0.87,-0.33 0.61,0.26 -0.35,0.49 -1.13,-0.10Z"/>
<path d="M629.44,72.90 l0.96,-0.71 0.67,0.56 -0.38,1.06 -1.25,-0.21Z"/>
<path d="M705.34,147.47 l1.00,-0.80 0.70,0.64 -0.40,1.20 -1.30,-0.24Z"/>
<path d="M690.25,241.28 l0.96,-0.37 0.67,0.29 -0.38,0.55 -1.24,-0.11Z"/>
<path d="M193.86,37.71 l0.95,-0.47 0.67,0.38 -0.38,0.71 -1.24,-0.14Z"/>
<path d="M56.34,281.32 l0.80,-0.75 0.56,0.60 -0.32,1.12 -1.04,-0.22Z"/>
<path d="M573.00,29.45 l0.53,-0.69 0.37,0.55 -0.21,1.04 -0.69,-0.21Z"/>
<path d="M65.08,154.09 l0.72,-0.71 0.50,0.57 -0.29,1.07 -0.93,-0.21Z"/>
<path d="M488.69,275.50 l0.86,-0.25 0.60,0.20 -0.34,0.38 -1.11,-0.08Z"/>
<path d="M816.22,259.16 l0.58,-0.74 0.40,0.59 -0.23,1.11 -0.75,-0.22Z"/>
<path d="M628.29,197.15 l0.95,-0.34 0.66,0.28 -0.38,0.52 -1.23,-0.10Z"/>
<path d="M108.00,52.76 l0.90,-0.66 0.63,0.53 -0.36,0.98 -1.17,-0.20Z"/>
<path d="M307.86,201.07 l0.58,-0.34 0.41,0.27 -0.23,0.51 -0.75,-0.10Z"/>
<path d="M255.89,141.61 l0.40,-0.70 0.28,0.56 -0.16,1.05 -0.52,-0.21Z"/>
<path d="M512.08,9.73 l1.00,-0.55 0.70,0.44 -0.40,0.83 -1.29,-0.17Z"/>
<path d="M6.85,116.62 l0.61,-0.55 0.43,0.44 -0.24,0.83 -0.79,-0.17Z"/>
<path d="M806.07,21.13 l0.71,-0.33 0.50,0.27 -0.28,0.50 -0.93,-0.10Z"/>
<path d="M52.68,287.98 l0.96,-0.71 0.67,0.57 -0.39,1.07 -1.25,-0.21Z"/>
<path d="M92.46,172.70 l0.47,-0.63 0.33,0.51 -0.19,0.95 -0.61,-0.19Z"/>
<path d="M787.57,131.65 l0.99,-0.29 0.69,0.23 -0.40,0.43 -1.29,-0.09Z"/>
<path d="M297.59,228.09 l0.79,-0.50 0.56,0.40 -0.32,0.75 -1.03,-0.15Z"/>
<path d="M723.57,72.77 l0.89,-0.51 0.62,0.41 -0.36,0.77 -1.15,-0.15Z"/>
<path d="M798.78,197.97 l0.87,-0.60 0.61,0.48 -0.35,0.90 -1.13,-0.18Z"/>
<path d="M925.11,121.46 l0.52,-0.62 0.36,0.49 -0.21,0.92 -0.68,-0.18Z"/>
<path d="M949.37,132.38 l0.91,-0.39 0.64,0.31 -0.37,0.58 -1.19,-0.12Z"/>
<path d="M78.23,167.66 l0.49,-0.34 0.34,0.27 -0.20,0.51 -0.64,-0.10Z"/>
<path d="M949.31,137.12 l0.99,-0.42 0.70,0.34 -0.40,0.64 -1.29,-0.13Z"/>
<path d="M545.79,94.65 l1.01,-0.30 0.71,0.24 -0.41,0.45 -1.32,-0.09Z"/>
<path d="M496.77,52.41 l0.72,-0.52 0.50,0.42 -0.29,0.78 -0.93,-0.16Z"/>
<path d="M107.47,276.65 l1.09,-0.62 0.77,0.50 -0.44,0.94 -1.42,-0.19Z"/>
<path d="M862.99,205.23 l1.04,-0.70 0.73,0.56 -0.42,1.05 -1.36,-0.21Z"/>
<path d="M78.41,128.63 l0.96,-0.42 0.67,0.33 -0.38,0.63 -1.24,-0.13Z"/>
<path d="M816.20,149.92 l0.72,-0.69 0.50,0.55 -0.29,1.04 -0.94,-0.21Z"/>
<path d="M293.22,18.58 l0.89,-0.39 0.62,0.31 -0.36,0.58 -1.16,-0.12Z"/>
<path d="M936.00,230.66 l0.56,-0.70 0.39,0.56 -0.22,1.05 -0.73,-0.21Z"/>
<path d="M495.08,125.61 l0.88,-0.71 0.61,0.57 -0.35,1.06 -1.14,-0.21Z"/>
<path d="M622.71,14.52 l0.70,-0.32 0.49,0.26 -0.28,0.49 -0.91,-0.10Z"/>
<path d="M761.41,188.96 l0.96,-0.46 0.67,0.37 -0.38,0.69 -1.24,-0.14Z"/>
<path d="M607.85,62.78 l0.72,-0.29 0.50,0.23 -0.29,0.44 -0.93,-0.09Z"/>
<path d="M291.42,19.58 l0.52,-0.49 0.37,0.39 -0.21,0.73 -0.68,-0.15Z"/>
<path d="M36.98,251.86 l0.52,-0.44 0.36,0.35 -0.21,0.66 -0.68,-0.13Z"/>
<path d="M158.50,178.93 l0.84,-0.41 0.58,0.33 -0.33,0.61 -1.09,-0.12Z"/>
<path d="M368.27,173.68 l0.95,-0.68 0.67,0.55 -0.38,1.02 -1.24,-0.20Z"/>
<path d="M821.88,89.41 l0.81,-0.49 0.57,0.39 -0.33,0.73 -1.06,-0.15Z"/>
<path d="M52.38,72.72 l0.69,-0.66 0.48,0.53 -0.28,0.99 -0.90,-0.20Z"/>
<path d="M893.37,48.42 l0.64,-0.57 0.45,0.45 -0.26,0.85 -0.83,-0.17Z"/>
<path d="M805.84,174.31 l0.77,-0.26 0.54,0.21 -0.31,0.39 -1.00,-0.08Z"/>
<path d="M110.37,173.65 l0.50,-0.44 0.35,0.35 -0.20,0.65 -0.65,-0.13Z"/>
<path d="M189.02,186.90 l0.89,-0.53 0.62,0.42 -0.36,0.80 -1.15,-0.16Z"/>
<path d="M490.88,14.29 l0.72,-0.69 0.50,0.55 -0.29,1.03 -0.94,-0.21Z"/>
<path d="M695.36,277.78 l0.63,-0.64 0.44,0.51 -0.25,0.96 -0.82,-0.19Z"/>
<path d="M166.09,203.41 l0.59,-0.61 0.41,0.49 -0.24,0.92 -0.77,-0.18Z"/>
<path d="M832.70,266.46 l0.80,-0.29 0.56,0.23 -0.32,0.43 -1.04,-0.09Z"/>
<path d="M403.11,194.59 l0.82,-0.58 0.57,0.46 -0.33,0.87 -1.07,-0.17Z"/>
<path d="M858.07,144.98 l0.61,-0.80 0.43,0.64 -0.24,1.20 -0.79,-0.24Z"/>
<path d="M147.63,12.58 l0.77,-0.60 0.54,0.48 -0.31,0.91 -1.00,-0.18Z"/>
<path d="M265.76,176.52 l0.83,-0.29 0.58,0.24 -0.33,0.44 -1.07,-0.09Z"/>
<path d="M59.42,128.53 l0.49,-0.72 0.35,0.57 -0.20,1.07 -0.64,-0.21Z"/>
<path d="M578.54,277.33 l0.44,-0.39 0.31,0.31 -0.18,0.58 -0.57,-0.12Z"/>
<path d="M44.39,200.56 l1.04,-0.71 0.73,0.56 -0.42,1.06 -1.35,-0.21Z"/>
<path d="M821.18,80.33 l0.60,-0.41 0.42,0.33 -0.24,0.62 -0.78,-0.12Z"/>
<path d="M654.54,75.07 l0.57,-0.65 0.40,0.52 -0.23,0.98 -0.75,-0.20Z"/>
<path d="M450.15,284.67 l1.00,-0.59 0.70,0.47 -0.40,0.88 -1.31,-0.18Z"/>
<path d="M830.96,216.19 l0.87,-0.61 0.61,0.49 -0.35,0.92 -1.13,-0.18Z"/>
<path d="M532.46,154.50 l0.76,-0.27 0.53,0.21 -0.30,0.40 -0.99,-0.08Z"/>
<path d="M259.91,245.35 l0.41,-0.62 0.29,0.50 -0.17,0.93 -0.54,-0.19Z"/>
<path d="M482.34,137.12 l0.51,-0.70 0.36,0.56 -0.20,1.06 -0.66,-0.21Z"/>
<path d="M226.97,37.63 l0.83,-0.65 0.58,0.52 -0.33,0.97 -1.08,-0.19Z"/>
<path d="M116.46,145.74 l0.38,-0.40 0.26,0.32 -0.15,0.60 -0.49,-0.12Z"/>
<path d="M6.90,139.05 l0.38,-0.48 0.27,0.39 -0.15,0.73 -0.49,-0.15Z"/>
<path d="M421.98,147.71 l0.76,-0.78 0.53,0.62 -0.30,1.17 -0.99,-0.23Z"/>
<path d="M595.32,131.74 l0.51,-0.72 0.36,0.57 -0.20,1.08 -0.67,-0.22Z"/>
<path d="M425.86,227.08 l0.76,-0.46 0.53,0.37 -0.30,0.69 -0.99,-0.14Z"/>
<path d="M517.46,249.60 l0.50,-0.46 0.35,0.36 -0.20,0.68 -0.65,-0.14Z"/>
<path d="M350.72,19.72 l0.61,-0.57 0.42,0.46 -0.24,0.86 -0.79,-0.17Z"/>
<path d="M371.22,280.03 l0.60,-0.65 0.42,0.52 -0.24,0.98 -0.78,-0.20Z"/>
<path d="M115.81,122.16 l0.76,-0.28 0.53,0.23 -0.30,0.43 -0.98,-0.09Z"/>
<path d="M528.56,160.17 l0.46,-0.32 0.32,0.26 -0.18,0.49 -0.60,-0.10Z"/>
<path d="M917.35,222.44 l0.39,-0.32 0.27,0.25 -0.15,0.47 -0.50,-0.09Z"/>
<path d="M728.97,78.33 l0.74,-0.71 0.51,0.57 -0.29,1.06 -0.96,-0.21Z"/>
<path d="M373.76,114.61 l0.41,-0.78 0.29,0.63 -0.16,1.18 -0.53,-0.24Z"/>
<path d="M636.50,147.86 l0.49,-0.59 0.34,0.48 -0.19,0.89 -0.63,-0.18Z"/>
<path d="M216.93,89.93 l0.79,-0.36 0.55,0.28 -0.32,0.53 -1.03,-0.11Z"/>
<path d="M780.00,203.10 l1.10,-0.29 0.77,0.23 -0.44,0.44 -1.43,-0.09Z"/>
<path d="M440.06,151.78 l0.42,-0.27 0.29,0.22 -0.17,0.41 -0.54,-0.08Z"/>
<path d="M762.90,159.02 l0.38,-0.60 0.27,0.48 -0.15,0.90 -0.50,-0.18Z"/>
<path d="M936.03,280.34 l1.05,-0.64 0.74,0.51 -0.42,0.96 -1.37,-0.19Z"/>
<path d="M240.47,251.28 l0.48,-0.30 0.34,0.24 -0.19,0.45 -0.63,-0.09Z"/>
<path d="M917.75,254.68 l0.78,-0.59 0.55,0.48 -0.31,0.89 -1.02,-0.18Z"/>
<path d="M603.40,68.48 l0.88,-0.48 0.62,0.38 -0.35,0.72 -1.15,-0.14Z"/>
<path d="M647.27,140.53 l0.88,-0.26 0.62,0.21 -0.35,0.39 -1.14,-0.08Z"/>
<path d="M930.15,138.64 l0.56,-0.61 0.39,0.49 -0.22,0.91 -0.73,-0.18Z"/>
<path d="M701.16,31.58 l1.06,-0.26 0.74,0.21 -0.42,0.39 -1.38,-0.08Z"/>
<path d="M416.86,224.89 l0.54,-0.78 0.38,0.63 -0.21,1.17 -0.70,-0.23Z"/>
<path d="M865.26,42.76 l0.38,-0.50 0.27,0.40 -0.15,0.75 -0.50,-0.15Z"/>
<path d="M674.72,105.18 l0.94,-0.65 0.66,0.52 -0.38,0.97 -1.22,-0.19Z"/>
<path d="M413.20,63.54 l0.71,-0.48 0.50,0.39 -0.29,0.73 -0.93,-0.15Z"/>
<path d="M593.43,233.31 l0.55,-0.80 0.38,0.64 -0.22,1.20 -0.71,-0.24Z"/>
<path d="M623.39,237.50 l0.44,-0.55 0.31,0.44 -0.18,0.83 -0.58,-0.17Z"/>
<path d="M649.05,31.94 l0.68,-0.47 0.48,0.38 -0.27,0.71 -0.89,-0.14Z"/>
<path d="M769.98,140.10 l0.87,-0.70 0.61,0.56 -0.35,1.04 -1.13,-0.21Z"/>
<path d="M766.37,105.96 l0.94,-0.78 0.66,0.62 -0.38,1.17 -1.23,-0.23Z"/>
<path d="M822.45,10.63 l0.59,-0.63 0.41,0.50 -0.24,0.94 -0.77,-0.19Z"/>
<path d="M832.53,206.56 l0.40,-0.71 0.28,0.57 -0.16,1.06 -0.52,-0.21Z"/>
<path d="M864.05,171.86 l0.91,-0.73 0.64,0.59 -0.36,1.10 -1.18,-0.22Z"/>
<path d="M879.86,143.94 l0.44,-0.35 0.31,0.28 -0.18,0.52 -0.57,-0.10Z"/>
<path d="M533.09,67.99 l0.94,-0.55 0.66,0.44 -0.38,0.82 -1.23,-0.16Z"/>
<path d="M502.95,2.83 l0.85,-0.43 0.59,0.34 -0.34,0.64 -1.10,-0.13Z"/>
<path d="M725.51,170.62 l0.88,-0.47 0.62,0.37 -0.35,0.70 -1.15,-0.14Z"/>
<path d="M778.87,187.86 l1.09,-0.32 0.76,0.26 -0.44,0.49 -1.42,-0.10Z"/>
<path d="M257.43,24.80 l0.37,-0.66 0.26,0.53 -0.15,0.99 -0.48,-0.20Z"/>
<path d="M133.32,256.36 l0.59,-0.76 0.41,0.61 -0.24,1.15 -0.77,-0.23Z"/>
<path d="M463.61,205.66 l0.57,-0.64 0.40,0.51 -0.23,0.96 -0.73,-0.19Z"/>
<path d="M295.04,6.67 l0.39,-0.77 0.27,0.62 -0.16,1.16 -0.51,-0.23Z"/>
<path d="M11.17,200.41 l0.63,-0.71 0.44,0.57 -0.25,1.07 -0.82,-0.21Z"/>
<path d="M15.26,101.44 l0.85,-0.32 0.60,0.26 -0.34,0.48 -1.11,-0.10Z"/>
<path d="M731.16,150.28 l0.61,-0.74 0.43,0.59 -0.25,1.11 -0.80,-0.22Z"/>
<path d="M387.81,41.42 l0.64,-0.28 0.45,0.22 -0.26,0.42 -0.84,-0.08Z"/>
<path d="M578.32,200.76 l1.03,-0.63 0.72,0.51 -0.41,0.95 -1.34,-0.19Z"/>
<path d="M32.55,200.39 l0.83,-0.58 0.58,0.46 -0.33,0.86 -1.08,-0.17Z"/>
<path d="M353.17,115.07 l1.08,-0.52 0.76,0.42 -0.43,0.78 -1.40,-0.16Z"/>
<path d="M784.87,29.13 l0.59,-0.61 0.41,0.49 -0.24,0.91 -0.77,-0.18Z"/>
<path d="M752.33,278.73 l0.58,-0.32 0.41,0.26 -0.23,0.49 -0.75,-0.10Z"/>
<path d="M558.00,43.55 l0.99,-0.53 0.69,0.42 -0.40,0.79 -1.29,-0.16Z"/>
<path d="M327.87,218.27 l0.72,-0.57 0.50,0.45 -0.29,0.85 -0.93,-0.17Z"/>
<path d="M188.17,246.96 l0.52,-0.70 0.36,0.56 -0.21,1.05 -0.67,-0.21Z"/>
<path d="M355.70,171.89 l0.79,-0.67 0.55,0.54 -0.32,1.01 -1.03,-0.20Z"/>
<path d="M534.92,205.29 l0.86,-0.27 0.60,0.21 -0.34,0.40 -1.11,-0.08Z"/>
<path d="M385.89,146.27 l0.46,-0.67 0.32,0.53 -0.18,1.00 -0.60,-0.20Z"/>
<path d="M653.42,51.01 l0.39,-0.66 0.27,0.52 -0.16,0.98 -0.50,-0.20Z"/>
<path d="M317.92,250.58 l0.77,-0.78 0.54,0.62 -0.31,1.17 -1.00,-0.23Z"/>
<path d="M454.95,26.80 l0.85,-0.27 0.59,0.22 -0.34,0.41 -1.10,-0.08Z"/>
<path d="M399.93,28.72 l0.82,-0.25 0.57,0.20 -0.33,0.38 -1.06,-0.08Z"/>
<path d="M51.41,218.42 l0.94,-0.40 0.66,0.32 -0.38,0.60 -1.23,-0.12Z"/>
<path d="M124.82,121.32 l0.75,-0.52 0.52,0.42 -0.30,0.78 -0.97,-0.16Z"/>
<path d="M381.51,203.82 l0.93,-0.26 0.65,0.20 -0.37,0.38 -1.20,-0.08Z"/>
<path d="M505.65,230.45 l0.37,-0.58 0.26,0.47 -0.15,0.87 -0.48,-0.17Z"/>
<path d="M748.29,261.42 l0.45,-0.30 0.32,0.24 -0.18,0.46 -0.59,-0.09Z"/>
<path d="M88.55,3.26 l0.40,-0.70 0.28,0.56 -0.16,1.05 -0.52,-0.21Z"/>
<path d="M297.93,221.37 l0.59,-0.54 0.41,0.43 -0.23,0.81 -0.76,-0.16Z"/>
<path d="M595.96,177.86 l0.40,-0.39 0.28,0.31 -0.16,0.58 -0.52,-0.12Z"/>
<path d="M749.37,94.59 l1.06,-0.64 0.74,0.51 -0.42,0.96 -1.38,-0.19Z"/>
<path d="M389.88,88.14 l0.44,-0.28 0.31,0.22 -0.17,0.42 -0.57,-0.08Z"/>
<path d="M297.03,26.04 l0.84,-0.66 0.59,0.53 -0.33,0.99 -1.09,-0.20Z"/>
<path d="M459.81,99.49 l0.83,-0.44 0.58,0.35 -0.33,0.66 -1.07,-0.13Z"/>
<path d="M583.38,133.01 l0.95,-0.58 0.66,0.46 -0.38,0.86 -1.23,-0.17Z"/>
<path d="M537.35,236.49 l0.55,-0.35 0.39,0.28 -0.22,0.53 -0.72,-0.11Z"/>
<path d="M528.91,113.45 l0.95,-0.53 0.67,0.42 -0.38,0.79 -1.24,-0.16Z"/>
<path d="M556.44,140.59 l0.93,-0.34 0.65,0.27 -0.37,0.51 -1.21,-0.10Z"/>
<path d="M731.29,148.25 l0.81,-0.63 0.57,0.50 -0.32,0.94 -1.06,-0.19Z"/>
<path d="M899.84,166.47 l0.92,-0.71 0.64,0.57 -0.37,1.06 -1.19,-0.21Z"/>
<path d="M578.41,173.04 l1.09,-0.54 0.77,0.43 -0.44,0.81 -1.42,-0.16Z"/>
<path d="M884.53,254.51 l0.47,-0.79 0.33,0.63 -0.19,1.19 -0.61,-0.24Z"/>
<path d="M341.88,129.07 l0.74,-0.70 0.52,0.56 -0.29,1.05 -0.96,-0.21Z"/>
<path d="M532.29,245.84 l0.79,-0.41 0.55,0.33 -0.32,0.61 -1.02,-0.12Z"/>
<path d="M132.04,89.22 l0.99,-0.44 0.69,0.35 -0.39,0.65 -1.28,-0.13Z"/>
<path d="M793.00,11.67 l0.99,-0.77 0.69,0.61 -0.40,1.15 -1.28,-0.23Z"/>
<path d="M837.82,270.38 l1.01,-0.31 0.70,0.25 -0.40,0.46 -1.31,-0.09Z"/>
<path d="M83.87,275.90 l0.45,-0.44 0.31,0.35 -0.18,0.66 -0.58,-0.13Z"/>
<path d="M437.98,56.33 l0.73,-0.80 0.51,0.64 -0.29,1.20 -0.95,-0.24Z"/>
<path d="M640.71,216.34 l1.07,-0.79 0.75,0.63 -0.43,1.18 -1.39,-0.24Z"/>
<path d="M558.04,49.59 l0.64,-0.59 0.45,0.47 -0.26,0.88 -0.84,-0.18Z"/>
<path d="M703.91,54.23 l1.03,-0.51 0.72,0.41 -0.41,0.76 -1.34,-0.15Z"/>
<path d="M603.49,145.41 l1.01,-0.60 0.70,0.48 -0.40,0.90 -1.31,-0.18Z"/>
<path d="M824.23,259.92 l0.53,-0.35 0.37,0.28 -0.21,0.53 -0.69,-0.11Z"/>
<path d="M842.67,285.64 l0.40,-0.37 0.28,0.30 -0.16,0.56 -0.53,-0.11Z"/>
<path d="M795.09,44.52 l0.42,-0.54 0.29,0.43 -0.17,0.81 -0.54,-0.16Z"/>
<path d="M249.26,285.31 l0.47,-0.36 0.33,0.29 -0.19,0.54 -0.60,-0.11Z"/>
<path d="M358.33,113.65 l0.66,-0.34 0.46,0.27 -0.26,0.51 -0.86,-0.10Z"/>
<path d="M225.90,265.91 l0.38,-0.66 0.27,0.53 -0.15,0.99 -0.50,-0.20Z"/>
<path d="M384.03,280.22 l0.57,-0.62 0.40,0.49 -0.23,0.93 -0.74,-0.19Z"/>
<path d="M14.90,17.09 l0.56,-0.30 0.39,0.24 -0.23,0.44 -0.73,-0.09Z"/>
<path d="M250.63,85.34 l0.92,-0.76 0.65,0.61 -0.37,1.14 -1.20,-0.23Z"/>
<path d="M832.76,76.31 l0.95,-0.65 0.66,0.52 -0.38,0.97 -1.23,-0.19Z"/>
<path d="M866.04,168.69 l0.44,-0.67 0.31,0.53 -0.18,1.00 -0.57,-0.20Z"/>
<path d="M583.86,46.52 l0.48,-0.70 0.34,0.56 -0.19,1.05 -0.63,-0.21Z"/>
<path d="M267.47,3.72 l0.86,-0.52 0.60,0.41 -0.34,0.77 -1.12,-0.15Z"/>
<path d="M137.97,74.63 l0.38,-0.73 0.26,0.58 -0.15,1.09 -0.49,-0.22Z"/>
<path d="M163.37,213.28 l0.72,-0.44 0.50,0.35 -0.29,0.66 -0.93,-0.13Z"/>
<path d="M185.98,224.87 l0.38,-0.65 0.27,0.52 -0.15,0.98 -0.50,-0.20Z"/>
<path d="M77.51,276.55 l0.68,-0.27 0.48,0.22 -0.27,0.41 -0.89,-0.08Z"/>
<path d="M97.75,157.20 l0.89,-0.54 0.63,0.43 -0.36,0.81 -1.16,-0.16Z"/>
<path d="M854.17,202.39 l0.77,-0.28 0.54,0.22 -0.31,0.42 -1.00,-0.08Z"/>
<path d="M954.56,207.06 l0.92,-0.77 0.64,0.62 -0.37,1.16 -1.19,-0.23Z"/>
<path d="M183.36,9.15 l0.47,-0.47 0.33,0.37 -0.19,0.70 -0.61,-0.14Z"/>
<path d="M855.81,55.74 l0.70,-0.41 0.49,0.33 -0.28,0.62 -0.91,-0.12Z"/>
<path d="M774.43,4.47 l0.91,-0.33 0.64,0.27 -0.36,0.50 -1.18,-0.10Z"/>
<path d="M607.91,84.64 l0.38,-0.67 0.27,0.53 -0.15,1.00 -0.50,-0.20Z"/>
<path d="M413.45,11.90 l0.52,-0.55 0.37,0.44 -0.21,0.82 -0.68,-0.16Z"/>
<path d="M256.27,217.98 l0.60,-0.62 0.42,0.49 -0.24,0.92 -0.78,-0.18Z"/>
<path d="M178.56,129.56 l0.90,-0.59 0.63,0.47 -0.36,0.88 -1.17,-0.18Z"/>
<path d="M137.62,90.35 l1.08,-0.45 0.76,0.36 -0.43,0.67 -1.41,-0.13Z"/>
<path d="M703.41,172.37 l0.95,-0.59 0.67,0.47 -0.38,0.88 -1.24,-0.18Z"/>
<path d="M859.60,131.88 l0.41,-0.27 0.29,0.21 -0.16,0.40 -0.53,-0.08Z"/>
<path d="M381.47,184.54 l0.71,-0.59 0.50,0.47 -0.28,0.88 -0.93,-0.18Z"/>
<path d="M410.46,204.08 l0.49,-0.36 0.34,0.29 -0.20,0.55 -0.63,-0.11Z"/>
<path d="M945.72,194.03 l0.43,-0.48 0.30,0.38 -0.17,0.72 -0.55,-0.14Z"/>
<path d="M680.67,153.83 l0.51,-0.73 0.36,0.58 -0.21,1.09 -0.67,-0.22Z"/>
<path d="M244.09,157.62 l0.47,-0.61 0.33,0.49 -0.19,0.91 -0.62,-0.18Z"/>
<path d="M939.27,125.82 l0.63,-0.49 0.44,0.39 -0.25,0.74 -0.82,-0.15Z"/>
<path d="M781.02,252.72 l0.68,-0.66 0.48,0.52 -0.27,0.98 -0.88,-0.20Z"/>
<path d="M337.01,106.41 l0.48,-0.62 0.33,0.49 -0.19,0.93 -0.62,-0.19Z"/>
<path d="M227.41,102.50 l0.47,-0.58 0.33,0.46 -0.19,0.86 -0.61,-0.17Z"/>
<path d="M230.71,200.99 l1.05,-0.27 0.73,0.22 -0.42,0.41 -1.36,-0.08Z"/>
<path d="M628.65,10.48 l0.62,-0.47 0.44,0.38 -0.25,0.71 -0.81,-0.14Z"/>
<path d="M326.94,63.19 l0.42,-0.46 0.30,0.37 -0.17,0.69 -0.55,-0.14Z"/>
<path d="M536.28,175.69 l0.63,-0.40 0.44,0.32 -0.25,0.61 -0.82,-0.12Z"/>
<path d="M764.40,65.85 l0.89,-0.40 0.62,0.32 -0.36,0.59 -1.15,-0.12Z"/>
<path d="M487.33,249.80 l0.95,-0.31 0.67,0.25 -0.38,0.47 -1.24,-0.09Z"/>
<path d="M491.46,9.11 l0.80,-0.78 0.56,0.62 -0.32,1.17 -1.03,-0.23Z"/>
<path d="M564.75,15.65 l0.84,-0.71 0.59,0.57 -0.34,1.07 -1.09,-0.21Z"/>
<path d="M70.71,284.43 l0.65,-0.75 0.45,0.60 -0.26,1.13 -0.84,-0.23Z"/>
<path d="M147.51,109.86 l0.48,-0.76 0.34,0.61 -0.19,1.14 -0.63,-0.23Z"/>
<path d="M309.21,262.20 l0.76,-0.65 0.54,0.52 -0.31,0.98 -0.99,-0.20Z"/>
<path d="M530.54,105.11 l0.95,-0.28 0.67,0.22 -0.38,0.41 -1.24,-0.08Z"/>
<path d="M711.35,134.26 l1.00,-0.26 0.70,0.20 -0.40,0.38 -1.30,-0.08Z"/>
<path d="M608.22,181.74 l1.01,-0.51 0.70,0.41 -0.40,0.76 -1.31,-0.15Z"/>
<path d="M133.13,51.98 l1.10,-0.30 0.77,0.24 -0.44,0.46 -1.43,-0.09Z"/>
<path d="M850.18,46.79 l0.64,-0.70 0.45,0.56 -0.26,1.06 -0.84,-0.21Z"/>
<path d="M946.91,86.75 l0.71,-0.33 0.50,0.27 -0.28,0.50 -0.92,-0.10Z"/>
<path d="M818.31,29.94 l0.99,-0.27 0.69,0.21 -0.39,0.40 -1.28,-0.08Z"/>
<path d="M493.70,236.68 l1.00,-0.34 0.70,0.27 -0.40,0.51 -1.31,-0.10Z"/>
<path d="M261.14,227.50 l0.50,-0.30 0.35,0.24 -0.20,0.45 -0.65,-0.09Z"/>
<path d="M156.95,13.31 l0.81,-0.75 0.57,0.60 -0.33,1.12 -1.06,-0.22Z"/>
<path d="M226.68,90.16 l0.37,-0.53 0.26,0.42 -0.15,0.79 -0.48,-0.16Z"/>
<path d="M947.84,132.60 l0.66,-0.40 0.46,0.32 -0.26,0.60 -0.86,-0.12Z"/>
<path d="M579.16,243.42 l0.84,-0.74 0.59,0.59 -0.34,1.11 -1.09,-0.22Z"/>
<path d="M864.16,25.13 l0.49,-0.67 0.34,0.54 -0.20,1.01 -0.64,-0.20Z"/>
<path d="M304.79,10.90 l0.55,-0.72 0.39,0.57 -0.22,1.08 -0.72,-0.22Z"/>
<path d="M506.82,94.31 l0.47,-0.58 0.33,0.46 -0.19,0.86 -0.62,-0.17Z"/>
<path d="M291.29,13.25 l0.36,-0.58 0.25,0.47 -0.14,0.88 -0.47,-0.18Z"/>
<path d="M278.39,146.38 l0.81,-0.33 0.57,0.26 -0.32,0.49 -1.05,-0.10Z"/>
<path d="M212.98,5.80 l0.53,-0.30 0.37,0.24 -0.21,0.45 -0.69,-0.09Z"/>
<path d="M549.44,220.32 l0.62,-0.60 0.44,0.48 -0.25,0.90 -0.81,-0.18Z"/>
<path d="M388.02,207.39 l0.73,-0.52 0.51,0.42 -0.29,0.79 -0.94,-0.16Z"/>
<path d="M654.16,239.17 l0.78,-0.66 0.55,0.53 -0.31,0.99 -1.02,-0.20Z"/>
<path d="M149.48,110.50 l1.00,-0.37 0.70,0.30 -0.40,0.56 -1.30,-0.11Z"/>
<path d="M434.47,233.08 l0.62,-0.78 0.43,0.62 -0.25,1.17 -0.80,-0.23Z"/>
<path d="M387.20,151.90 l0.47,-0.59 0.33,0.47 -0.19,0.88 -0.62,-0.18Z"/>
<path d="M204.28,169.31 l0.37,-0.56 0.26,0.45 -0.15,0.83 -0.48,-0.17Z"/>
<path d="M132.92,158.39 l0.39,-0.62 0.27,0.49 -0.16,0.93 -0.50,-0.19Z"/>
<path d="M904.53,7.09 l0.65,-0.45 0.45,0.36 -0.26,0.67 -0.84,-0.13Z"/>
<path d="M852.14,182.06 l0.38,-0.57 0.26,0.46 -0.15,0.86 -0.49,-0.17Z"/>
<path d="M887.09,142.18 l0.70,-0.78 0.49,0.63 -0.28,1.17 -0.91,-0.23Z"/>
<path d="M550.56,169.80 l0.50,-0.72 0.35,0.57 -0.20,1.08 -0.66,-0.22Z"/>
<path d="M485.39,200.65 l0.79,-0.74 0.55,0.59 -0.32,1.11 -1.02,-0.22Z"/>
<path d="M239.11,19.61 l0.88,-0.78 0.62,0.62 -0.35,1.17 -1.15,-0.23Z"/>
<path d="M225.19,265.17 l1.06,-0.31 0.74,0.25 -0.42,0.46 -1.38,-0.09Z"/>
<path d="M619.80,163.47 l0.69,-0.61 0.49,0.49 -0.28,0.91 -0.90,-0.18Z"/>
<path d="M13.69,38.53 l0.85,-0.49 0.60,0.39 -0.34,0.73 -1.11,-0.15Z"/>
<path d="M640.59,241.62 l0.59,-0.30 0.42,0.24 -0.24,0.44 -0.77,-0.09Z"/>
<path d="M470.62,107.90 l0.70,-0.77 0.49,0.62 -0.28,1.16 -0.91,-0.23Z"/>
<path d="M13.56,55.04 l0.99,-0.80 0.69,0.64 -0.40,1.20 -1.29,-0.24Z"/>
<path d="M909.58,106.67 l0.48,-0.80 0.33,0.64 -0.19,1.20 -0.62,-0.24Z"/>
<path d="M173.28,212.62 l0.60,-0.31 0.42,0.25 -0.24,0.46 -0.78,-0.09Z"/>
<path d="M770.51,102.27 l0.86,-0.40 0.60,0.32 -0.34,0.60 -1.11,-0.12Z"/>
<path d="M237.23,115.05 l0.62,-0.54 0.43,0.43 -0.25,0.81 -0.80,-0.16Z"/>
<path d="M337.38,141.01 l0.91,-0.29 0.63,0.23 -0.36,0.44 -1.18,-0.09Z"/>
<path d="M191.47,45.63 l0.48,-0.73 0.33,0.58 -0.19,1.09 -0.62,-0.22Z"/>
<path d="M99.07,155.37 l0.47,-0.68 0.33,0.54 -0.19,1.02 -0.60,-0.20Z"/>
<path d="M337.28,84.29 l0.90,-0.37 0.63,0.30 -0.36,0.56 -1.18,-0.11Z"/>
<path d="M796.38,170.73 l0.80,-0.69 0.56,0.55 -0.32,1.04 -1.05,-0.21Z"/>
<path d="M44.30,180.89 l0.42,-0.31 0.30,0.25 -0.17,0.47 -0.55,-0.09Z"/>
<path d="M431.06,265.47 l0.80,-0.58 0.56,0.46 -0.32,0.87 -1.04,-0.17Z"/>
<path d="M18.25,223.86 l0.69,-0.72 0.48,0.58 -0.28,1.08 -0.90,-0.22Z"/>
<path d="M825.78,157.99 l0.56,-0.55 0.39,0.44 -0.22,0.82 -0.72,-0.16Z"/>
<path d="M673.63,89.74 l0.98,-0.79 0.69,0.63 -0.39,1.19 -1.28,-0.24Z"/>
<path d="M898.03,237.68 l0.55,-0.62 0.39,0.50 -0.22,0.93 -0.72,-0.19Z"/>
<path d="M22.32,258.40 l0.49,-0.54 0.34,0.43 -0.20,0.81 -0.64,-0.16Z"/>
<path d="M153.61,109.88 l1.02,-0.75 0.71,0.60 -0.41,1.12 -1.32,-0.22Z"/>
<path d="M638.44,267.05 l0.89,-0.44 0.62,0.35 -0.35,0.66 -1.15,-0.13Z"/>
<path d="M95.26,80.28 l0.75,-0.30 0.52,0.24 -0.30,0.45 -0.97,-0.09Z"/>
<path d="M763.76,19.90 l0.52,-0.56 0.37,0.45 -0.21,0.84 -0.68,-0.17Z"/>
<path d="M759.04,91.95 l0.35,-0.49 0.25,0.39 -0.14,0.74 -0.46,-0.15Z"/>
<path d="M432.95,13.62 l0.96,-0.30 0.67,0.24 -0.38,0.45 -1.24,-0.09Z"/>
<path d="M506.25,196.44 l0.78,-0.28 0.54,0.22 -0.31,0.41 -1.01,-0.08Z"/>
<path d="M378.07,210.66 l0.59,-0.67 0.41,0.54 -0.23,1.01 -0.76,-0.20Z"/>
<path d="M514.99,152.55 l0.79,-0.49 0.55,0.40 -0.31,0.74 -1.02,-0.15Z"/>
<path d="M671.62,248.99 l0.69,-0.38 0.48,0.30 -0.27,0.57 -0.89,-0.11Z"/>
<path d="M348.77,201.48 l0.45,-0.53 0.32,0.42 -0.18,0.79 -0.59,-0.16Z"/>
<path d="M354.72,156.34 l0.71,-0.78 0.50,0.63 -0.28,1.18 -0.92,-0.24Z"/>
<path d="M206.31,51.25 l0.41,-0.56 0.29,0.45 -0.16,0.83 -0.53,-0.17Z"/>
<path d="M94.87,35.97 l0.77,-0.50 0.54,0.40 -0.31,0.76 -0.99,-0.15Z"/>
<path d="M406.54,65.43 l0.91,-0.77 0.64,0.62 -0.36,1.16 -1.18,-0.23Z"/>
<path d="M4.00,182.32 l0.92,-0.73 0.65,0.58 -0.37,1.10 -1.20,-0.22Z"/>
<path d="M809.88,140.61 l0.86,-0.53 0.60,0.42 -0.34,0.79 -1.11,-0.16Z"/>
<path d="M10.66,203.33 l0.90,-0.74 0.63,0.60 -0.36,1.12 -1.17,-0.22Z"/>
<path d="M930.23,156.41 l0.91,-0.34 0.64,0.27 -0.36,0.51 -1.18,-0.10Z"/>
<path d="M955.91,134.91 l0.98,-0.75 0.69,0.60 -0.39,1.12 -1.28,-0.22Z"/>
<path d="M564.09,91.81 l0.71,-0.61 0.49,0.49 -0.28,0.91 -0.92,-0.18Z"/>
<path d="M223.00,187.93 l0.58,-0.33 0.40,0.26 -0.23,0.50 -0.75,-0.10Z"/>
<path d="M218.18,138.35 l0.42,-0.26 0.29,0.21 -0.17,0.39 -0.54,-0.08Z"/>
<path d="M411.59,86.95 l0.49,-0.62 0.34,0.49 -0.20,0.92 -0.64,-0.18Z"/>
<path d="M229.13,119.40 l0.70,-0.53 0.49,0.43 -0.28,0.80 -0.91,-0.16Z"/>
<path d="M706.64,63.16 l0.44,-0.33 0.31,0.27 -0.18,0.50 -0.58,-0.10Z"/>
<path d="M627.40,6.47 l0.49,-0.32 0.34,0.26 -0.20,0.48 -0.64,-0.10Z"/>
<path d="M897.70,240.91 l0.71,-0.68 0.50,0.54 -0.29,1.02 -0.93,-0.20Z"/>
<path d="M218.57,232.83 l0.81,-0.55 0.57,0.44 -0.33,0.82 -1.06,-0.16Z"/>
<path d="M313.28,90.26 l0.74,-0.29 0.52,0.23 -0.29,0.44 -0.96,-0.09Z"/>
<path d="M794.39,252.10 l0.50,-0.77 0.35,0.62 -0.20,1.16 -0.66,-0.23Z"/>
<path d="M12.58,129.48 l0.92,-0.40 0.65,0.32 -0.37,0.59 -1.20,-0.12Z"/>
<path d="M545.47,120.13 l0.90,-0.35 0.63,0.28 -0.36,0.52 -1.17,-0.10Z"/>
<path d="M232.60,275.09 l1.06,-0.27 0.75,0.21 -0.43,0.40 -1.38,-0.08Z"/>
<path d="M436.30,30.58 l0.86,-0.78 0.60,0.63 -0.34,1.17 -1.11,-0.23Z"/>
<path d="M458.92,252.08 l0.44,-0.60 0.31,0.48 -0.17,0.90 -0.57,-0.18Z"/>
<path d="M44.48,238.97 l0.95,-0.46 0.66,0.37 -0.38,0.69 -1.23,-0.14Z"/>
<path d="M206.34,254.84 l0.49,-0.65 0.35,0.52 -0.20,0.97 -0.64,-0.19Z"/>
<path d="M879.61,37.94 l0.73,-0.58 0.51,0.46 -0.29,0.86 -0.95,-0.17Z"/>
<path d="M631.77,273.51 l0.40,-0.37 0.28,0.30 -0.16,0.56 -0.52,-0.11Z"/>
<path d="M809.97,28.42 l0.77,-0.33 0.54,0.26 -0.31,0.49 -1.00,-0.10Z"/>
<path d="M717.93,220.03 l0.55,-0.68 0.38,0.54 -0.22,1.02 -0.71,-0.20Z"/>
<path d="M811.73,184.80 l0.65,-0.29 0.45,0.24 -0.26,0.44 -0.84,-0.09Z"/>
<path d="M648.77,223.79 l0.80,-0.69 0.56,0.55 -0.32,1.03 -1.04,-0.21Z"/>
<path d="M621.39,262.12 l0.46,-0.42 0.33,0.34 -0.19,0.63 -0.60,-0.13Z"/>
<path d="M761.27,29.14 l1.06,-0.53 0.74,0.42 -0.43,0.80 -1.38,-0.16Z"/>
<path d="M101.02,56.92 l0.44,-0.26 0.31,0.21 -0.18,0.39 -0.57,-0.08Z"/>
<path d="M261.59,56.84 l0.74,-0.76 0.52,0.61 -0.29,1.14 -0.96,-0.23Z"/>
<path d="M470.39,80.17 l0.91,-0.64 0.64,0.51 -0.37,0.95 -1.19,-0.19Z"/>
<path d="M67.01,100.78 l0.78,-0.74 0.55,0.59 -0.31,1.11 -1.02,-0.22Z"/>
<path d="M785.64,215.85 l0.83,-0.60 0.58,0.48 -0.33,0.90 -1.08,-0.18Z"/>
<path d="M295.84,280.38 l0.82,-0.57 0.57,0.45 -0.33,0.85 -1.06,-0.17Z"/>
<path d="M862.23,217.34 l0.47,-0.79 0.33,0.64 -0.19,1.19 -0.61,-0.24Z"/>
<path d="M539.28,139.92 l0.71,-0.28 0.50,0.22 -0.28,0.42 -0.92,-0.08Z"/>
<path d="M541.98,215.79 l0.82,-0.59 0.57,0.47 -0.33,0.88 -1.07,-0.18Z"/>
<path d="M119.60,96.46 l1.06,-0.25 0.74,0.20 -0.42,0.38 -1.38,-0.08Z"/>
<path d="M75.33,143.13 l0.91,-0.77 0.64,0.62 -0.36,1.16 -1.19,-0.23Z"/>
<path d="M448.97,46.53 l0.58,-0.40 0.41,0.32 -0.23,0.60 -0.75,-0.12Z"/>
<path d="M239.54,80.09 l1.03,-0.32 0.72,0.25 -0.41,0.47 -1.33,-0.09Z"/>
<path d="M385.55,117.83 l0.66,-0.26 0.46,0.20 -0.26,0.38 -0.86,-0.08Z"/>
<path d="M684.25,235.53 l0.74,-0.28 0.52,0.23 -0.29,0.42 -0.96,-0.08Z"/>
<path d="M245.91,213.77 l0.50,-0.58 0.35,0.47 -0.20,0.87 -0.64,-0.17Z"/>
<path d="M910.15,81.19 l1.01,-0.31 0.71,0.24 -0.40,0.46 -1.31,-0.09Z"/>
<path d="M416.06,29.54 l0.53,-0.26 0.37,0.20 -0.21,0.38 -0.69,-0.08Z"/>
<path d="M240.30,132.58 l0.99,-0.64 0.69,0.52 -0.40,0.97 -1.29,-0.19Z"/>
<path d="M211.17,212.12 l1.05,-0.79 0.74,0.64 -0.42,1.19 -1.37,-0.24Z"/>
<path d="M5.70,285.99 l0.44,-0.30 0.31,0.24 -0.17,0.45 -0.57,-0.09Z"/>
<path d="M488.92,270.30 l0.97,-0.37 0.68,0.29 -0.39,0.55 -1.26,-0.11Z"/>
<path d="M808.64,145.99 l0.71,-0.54 0.49,0.43 -0.28,0.80 -0.92,-0.16Z"/>
<path d="M144.14,130.03 l0.54,-0.55 0.38,0.44 -0.22,0.82 -0.70,-0.16Z"/>
<path d="M957.77,252.23 l0.84,-0.57 0.59,0.46 -0.34,0.86 -1.09,-0.17Z"/>
<path d="M336.23,164.06 l1.02,-0.46 0.71,0.37 -0.41,0.68 -1.32,-0.14Z"/>
<path d="M765.54,275.04 l0.57,-0.47 0.40,0.37 -0.23,0.70 -0.74,-0.14Z"/>
<path d="M540.07,4.29 l0.48,-0.53 0.33,0.43 -0.19,0.80 -0.62,-0.16Z"/>
<path d="M346.60,4.77 l0.90,-0.71 0.63,0.57 -0.36,1.06 -1.17,-0.21Z"/>
<path d="M94.26,130.44 l0.50,-0.66 0.35,0.52 -0.20,0.98 -0.65,-0.20Z"/>
<path d="M301.52,229.35 l0.79,-0.62 0.55,0.49 -0.32,0.92 -1.03,-0.18Z"/>
<path d="M714.83,221.64 l1.02,-0.48 0.71,0.38 -0.41,0.72 -1.32,-0.14Z"/>
<path d="M844.71,206.38 l0.74,-0.56 0.52,0.45 -0.29,0.85 -0.96,-0.17Z"/>
<path d="M300.19,60.75 l0.55,-0.66 0.38,0.53 -0.22,1.00 -0.71,-0.20Z"/>
<path d="M38.37,224.21 l0.56,-0.67 0.39,0.53 -0.22,1.00 -0.73,-0.20Z"/>
<path d="M591.41,40.41 l1.04,-0.80 0.73,0.64 -0.42,1.20 -1.36,-0.24Z"/>
<path d="M604.90,284.44 l0.47,-0.36 0.33,0.29 -0.19,0.54 -0.61,-0.11Z"/>
<path d="M732.06,278.64 l0.50,-0.47 0.35,0.38 -0.20,0.70 -0.64,-0.14Z"/>
<path d="M928.31,240.30 l0.56,-0.45 0.39,0.36 -0.22,0.68 -0.73,-0.14Z"/>
<path d="M876.36,2.01 l0.52,-0.62 0.36,0.50 -0.21,0.94 -0.68,-0.19Z"/>
<path d="M642.03,32.40 l0.46,-0.57 0.32,0.46 -0.19,0.86 -0.60,-0.17Z"/>
<path d="M485.38,77.42 l0.65,-0.38 0.46,0.30 -0.26,0.57 -0.85,-0.11Z"/>
<path d="M922.29,28.47 l0.78,-0.60 0.55,0.48 -0.31,0.90 -1.02,-0.18Z"/>
<path d="M277.73,94.34 l1.01,-0.43 0.71,0.34 -0.40,0.64 -1.31,-0.13Z"/>
<path d="M667.41,109.32 l0.57,-0.52 0.40,0.42 -0.23,0.78 -0.74,-0.16Z"/>
<path d="M752.40,43.87 l0.69,-0.74 0.48,0.60 -0.28,1.12 -0.90,-0.22Z"/>
<path d="M330.30,53.88 l0.55,-0.76 0.38,0.61 -0.22,1.14 -0.71,-0.23Z"/>
<path d="M618.30,153.40 l1.08,-0.36 0.76,0.28 -0.43,0.53 -1.40,-0.11Z"/>
<path d="M340.06,156.54 l0.90,-0.74 0.63,0.59 -0.36,1.11 -1.17,-0.22Z"/>
<path d="M207.53,178.98 l0.73,-0.44 0.51,0.35 -0.29,0.66 -0.95,-0.13Z"/>
<path d="M51.27,44.49 l0.68,-0.44 0.48,0.35 -0.27,0.66 -0.89,-0.13Z"/>
<path d="M431.53,265.93 l0.99,-0.61 0.69,0.49 -0.40,0.91 -1.29,-0.18Z"/>
<path d="M558.48,38.68 l0.39,-0.34 0.27,0.27 -0.15,0.51 -0.50,-0.10Z"/>
<path d="M425.53,158.79 l0.37,-0.62 0.26,0.50 -0.15,0.93 -0.48,-0.19Z"/>
<path d="M271.95,284.38 l0.70,-0.53 0.49,0.43 -0.28,0.80 -0.91,-0.16Z"/>
<path d="M41.65,26.75 l1.01,-0.26 0.70,0.21 -0.40,0.39 -1.31,-0.08Z"/>
<path d="M247.16,182.70 l0.94,-0.32 0.65,0.26 -0.37,0.49 -1.22,-0.10Z"/>
<path d="M453.64,75.46 l1.08,-0.25 0.76,0.20 -0.43,0.38 -1.41,-0.08Z"/>
<path d="M366.49,124.14 l1.07,-0.61 0.75,0.49 -0.43,0.91 -1.39,-0.18Z"/>
<path d="M769.72,223.50 l0.36,-0.53 0.26,0.42 -0.15,0.79 -0.47,-0.16Z"/>
<path d="M427.56,184.37 l0.71,-0.78 0.50,0.62 -0.28,1.16 -0.93,-0.23Z"/>
<path d="M783.79,183.29 l0.50,-0.46 0.35,0.37 -0.20,0.70 -0.65,-0.14Z"/>
<path d="M889.51,24.28 l0.46,-0.66 0.32,0.53 -0.18,0.99 -0.59,-0.20Z"/>
<path d="M525.07,68.24 l1.00,-0.46 0.70,0.37 -0.40,0.69 -1.30,-0.14Z"/>
<path d="M258.88,64.20 l1.08,-0.28 0.76,0.23 -0.43,0.42 -1.41,-0.08Z"/>
<path d="M908.15,81.29 l0.93,-0.69 0.65,0.55 -0.37,1.04 -1.21,-0.21Z"/>
<path d="M836.25,7.80 l0.40,-0.28 0.28,0.22 -0.16,0.42 -0.52,-0.08Z"/>
<path d="M169.19,247.26 l0.79,-0.68 0.56,0.54 -0.32,1.02 -1.03,-0.20Z"/>
<path d="M438.83,131.90 l0.51,-0.58 0.36,0.46 -0.20,0.87 -0.66,-0.17Z"/>
<path d="M646.96,15.56 l0.43,-0.64 0.30,0.51 -0.17,0.95 -0.56,-0.19Z"/>
<path d="M6.09,9.26 l0.41,-0.45 0.29,0.36 -0.16,0.68 -0.53,-0.14Z"/>
<path d="M277.18,175.67 l0.54,-0.60 0.38,0.48 -0.22,0.90 -0.70,-0.18Z"/>
<path d="M325.18,54.99 l0.82,-0.35 0.57,0.28 -0.33,0.53 -1.06,-0.11Z"/>
<path d="M163.82,221.20 l0.61,-0.44 0.43,0.36 -0.25,0.67 -0.80,-0.13Z"/>
<path d="M157.27,80.61 l0.36,-0.46 0.25,0.37 -0.14,0.69 -0.46,-0.14Z"/>
<path d="M552.86,67.45 l0.92,-0.75 0.65,0.60 -0.37,1.12 -1.20,-0.22Z"/>
<path d="M798.15,229.90 l0.40,-0.54 0.28,0.43 -0.16,0.81 -0.52,-0.16Z"/>
<path d="M559.56,190.31 l0.73,-0.63 0.51,0.51 -0.29,0.95 -0.95,-0.19Z"/>
<path d="M375.09,29.93 l0.90,-0.37 0.63,0.29 -0.36,0.55 -1.17,-0.11Z"/>
<path d="M25.07,1.46 l0.70,-0.33 0.49,0.26 -0.28,0.49 -0.91,-0.10Z"/>
<path d="M276.29,70.90 l0.91,-0.33 0.63,0.27 -0.36,0.50 -1.18,-0.10Z"/>
<path d="M805.12,161.77 l1.03,-0.76 0.72,0.61 -0.41,1.14 -1.34,-0.23Z"/>
<path d="M682.74,230.85 l1.01,-0.32 0.71,0.26 -0.40,0.48 -1.32,-0.10Z"/>
<path d="M638.81,189.03 l0.95,-0.71 0.67,0.57 -0.38,1.06 -1.24,-0.21Z"/>
<path d="M193.24,189.08 l0.48,-0.45 0.33,0.36 -0.19,0.67 -0.62,-0.13Z"/>
<path d="M306.51,94.48 l0.61,-0.34 0.43,0.27 -0.24,0.51 -0.80,-0.10Z"/>
<path d="M202.72,176.97 l0.56,-0.73 0.39,0.59 -0.22,1.10 -0.72,-0.22Z"/>
<path d="M17.99,133.44 l0.55,-0.69 0.38,0.55 -0.22,1.03 -0.71,-0.21Z"/>
<path d="M690.95,195.19 l0.78,-0.40 0.54,0.32 -0.31,0.60 -1.01,-0.12Z"/>
<path d="M383.34,242.99 l0.75,-0.52 0.52,0.42 -0.30,0.78 -0.97,-0.16Z"/>
<path d="M475.87,139.84 l0.88,-0.45 0.62,0.36 -0.35,0.68 -1.14,-0.14Z"/>
<path d="M543.03,167.98 l0.86,-0.30 0.60,0.24 -0.34,0.44 -1.12,-0.09Z"/>
<path d="M551.38,256.28 l0.77,-0.79 0.54,0.63 -0.31,1.18 -1.01,-0.24Z"/>
<path d="M178.14,11.57 l0.68,-0.65 0.48,0.52 -0.27,0.97 -0.88,-0.19Z"/>
<path d="M69.39,207.45 l0.66,-0.56 0.46,0.45 -0.26,0.84 -0.85,-0.17Z"/>
<path d="M173.30,262.70 l0.87,-0.59 0.61,0.47 -0.35,0.88 -1.13,-0.18Z"/>
<path d="M454.20,99.65 l0.57,-0.48 0.40,0.39 -0.23,0.73 -0.74,-0.15Z"/>
<path d="M441.27,60.79 l0.43,-0.45 0.30,0.36 -0.17,0.67 -0.56,-0.13Z"/>
<path d="M379.25,196.58 l0.44,-0.42 0.31,0.34 -0.18,0.64 -0.57,-0.13Z"/>
<path d="M390.80,14.83 l0.80,-0.60 0.56,0.48 -0.32,0.89 -1.04,-0.18Z"/>
<path d="M12.16,178.69 l0.50,-0.78 0.35,0.62 -0.20,1.17 -0.65,-0.23Z"/>
<path d="M715.62,220.55 l0.68,-0.64 0.48,0.51 -0.27,0.96 -0.89,-0.19Z"/>
<path d="M647.45,87.31 l0.96,-0.67 0.67,0.53 -0.39,1.00 -1.25,-0.20Z"/>
<path d="M72.23,239.42 l0.47,-0.44 0.33,0.35 -0.19,0.66 -0.62,-0.13Z"/>
<path d="M527.44,250.75 l0.90,-0.33 0.63,0.27 -0.36,0.50 -1.17,-0.10Z"/>
<path d="M276.19,99.76 l0.77,-0.38 0.54,0.30 -0.31,0.56 -1.00,-0.11Z"/>
<path d="M674.59,265.55 l1.00,-0.80 0.70,0.64 -0.40,1.20 -1.30,-0.24Z"/>
<path d="M759.36,10.11 l0.79,-0.26 0.55,0.21 -0.32,0.39 -1.03,-0.08Z"/>
<path d="M137.79,254.41 l0.56,-0.76 0.39,0.61 -0.23,1.14 -0.73,-0.23Z"/>
<path d="M663.74,216.38 l0.40,-0.48 0.28,0.38 -0.16,0.72 -0.52,-0.14Z"/>
<path d="M140.36,278.47 l1.00,-0.45 0.70,0.36 -0.40,0.68 -1.30,-0.14Z"/>
<path d="M958.01,205.82 l1.10,-0.35 0.77,0.28 -0.44,0.53 -1.43,-0.11Z"/>
<path d="M140.35,177.45 l0.83,-0.61 0.58,0.49 -0.33,0.92 -1.08,-0.18Z"/>
<path d="M709.21,53.39 l0.45,-0.45 0.31,0.36 -0.18,0.67 -0.58,-0.13Z"/>
<path d="M110.79,72.10 l0.95,-0.50 0.67,0.40 -0.38,0.74 -1.24,-0.15Z"/>
<path d="M563.12,139.78 l1.03,-0.55 0.72,0.44 -0.41,0.82 -1.34,-0.16Z"/>
<path d="M507.58,119.76 l0.55,-0.69 0.38,0.55 -0.22,1.04 -0.71,-0.21Z"/>
<path d="M943.66,160.38 l0.79,-0.51 0.55,0.41 -0.31,0.76 -1.02,-0.15Z"/>
<path d="M585.41,19.68 l0.60,-0.72 0.42,0.57 -0.24,1.08 -0.78,-0.22Z"/>
<path d="M587.06,11.33 l0.92,-0.77 0.65,0.62 -0.37,1.16 -1.20,-0.23Z"/>
<path d="M422.35,268.10 l0.93,-0.41 0.65,0.33 -0.37,0.62 -1.20,-0.12Z"/>
<path d="M175.70,158.44 l0.73,-0.47 0.51,0.38 -0.29,0.71 -0.95,-0.14Z"/>
<path d="M43.95,27.38 l0.45,-0.30 0.31,0.24 -0.18,0.44 -0.58,-0.09Z"/>
<path d="M453.27,107.23 l0.52,-0.75 0.36,0.60 -0.21,1.13 -0.67,-0.23Z"/>
<path d="M408.16,84.97 l0.63,-0.68 0.44,0.55 -0.25,1.03 -0.83,-0.21Z"/>
<path d="M797.08,58.04 l0.96,-0.56 0.68,0.45 -0.39,0.84 -1.25,-0.17Z"/>
<path d="M185.62,121.58 l0.64,-0.64 0.45,0.51 -0.26,0.96 -0.83,-0.19Z"/>
<path d="M584.70,183.95 l0.69,-0.75 0.48,0.60 -0.27,1.12 -0.89,-0.22Z"/>
<path d="M663.64,210.57 l0.68,-0.59 0.47,0.47 -0.27,0.88 -0.88,-0.18Z"/>
<path d="M591.61,132.48 l0.82,-0.44 0.58,0.35 -0.33,0.66 -1.07,-0.13Z"/>
<path d="M853.29,47.48 l0.39,-0.50 0.28,0.40 -0.16,0.75 -0.51,-0.15Z"/>
<path d="M179.70,266.81 l0.86,-0.38 0.60,0.31 -0.34,0.57 -1.11,-0.11Z"/>
<path d="M284.18,183.41 l0.98,-0.48 0.69,0.38 -0.39,0.72 -1.28,-0.14Z"/>
<path d="M646.18,16.02 l1.10,-0.80 0.77,0.64 -0.44,1.19 -1.43,-0.24Z"/>
<path d="M381.12,144.22 l0.99,-0.69 0.69,0.55 -0.40,1.03 -1.29,-0.21Z"/>
<path d="M844.16,283.21 l0.77,-0.77 0.54,0.62 -0.31,1.16 -1.00,-0.23Z"/>
<path d="M391.34,7.88 l1.05,-0.52 0.74,0.41 -0.42,0.77 -1.37,-0.15Z"/>
<path d="M941.34,155.54 l0.43,-0.26 0.30,0.21 -0.17,0.39 -0.56,-0.08Z"/>
<path d="M446.49,281.39 l0.93,-0.64 0.65,0.51 -0.37,0.96 -1.21,-0.19Z"/>
<path d="M95.98,27.07 l0.78,-0.66 0.55,0.53 -0.31,0.98 -1.01,-0.20Z"/>
<path d="M228.55,269.37 l0.83,-0.28 0.58,0.22 -0.33,0.42 -1.08,-0.08Z"/>
<path d="M506.12,80.41 l0.40,-0.61 0.28,0.49 -0.16,0.92 -0.52,-0.18Z"/>
<path d="M512.25,262.42 l0.44,-0.67 0.31,0.54 -0.18,1.01 -0.58,-0.20Z"/>
<path d="M395.44,96.70 l0.85,-0.34 0.59,0.27 -0.34,0.51 -1.10,-0.10Z"/>
<path d="M859.65,114.15 l1.01,-0.42 0.71,0.33 -0.41,0.62 -1.32,-0.12Z"/>
<path d="M561.08,198.38 l0.65,-0.69 0.46,0.55 -0.26,1.04 -0.85,-0.21Z"/>
<path d="M713.06,231.78 l0.46,-0.77 0.32,0.62 -0.18,1.16 -0.60,-0.23Z"/>
<path d="M818.34,93.83 l1.09,-0.58 0.77,0.46 -0.44,0.87 -1.42,-0.17Z"/>
<path d="M820.69,91.35 l0.36,-0.33 0.25,0.27 -0.14,0.50 -0.46,-0.10Z"/>
<path d="M376.71,23.04 l1.01,-0.76 0.71,0.61 -0.40,1.13 -1.32,-0.23Z"/>
<path d="M73.04,241.90 l0.73,-0.78 0.51,0.62 -0.29,1.17 -0.95,-0.23Z"/>
<path d="M107.00,275.48 l0.68,-0.74 0.48,0.59 -0.27,1.11 -0.89,-0.22Z"/>
<path d="M803.15,31.48 l0.35,-0.59 0.25,0.47 -0.14,0.88 -0.46,-0.18Z"/>
<path d="M89.53,116.99 l0.87,-0.42 0.61,0.34 -0.35,0.63 -1.13,-0.13Z"/>
<path d="M698.57,13.20 l1.06,-0.79 0.74,0.63 -0.43,1.19 -1.38,-0.24Z"/>
<path d="M333.19,193.74 l1.01,-0.40 0.71,0.32 -0.41,0.61 -1.32,-0.12Z"/>
<path d="M220.20,27.10 l0.76,-0.47 0.53,0.38 -0.30,0.71 -0.99,-0.14Z"/>
<path d="M470.86,152.75 l0.47,-0.40 0.33,0.32 -0.19,0.60 -0.61,-0.12Z"/>
<path d="M241.57,187.83 l0.37,-0.66 0.26,0.52 -0.15,0.98 -0.48,-0.20Z"/>
<path d="M874.46,115.15 l0.48,-0.71 0.33,0.57 -0.19,1.07 -0.62,-0.21Z"/>
<path d="M358.51,178.63 l0.57,-0.60 0.40,0.48 -0.23,0.91 -0.74,-0.18Z"/>
<path d="M319.26,229.62 l0.48,-0.56 0.34,0.45 -0.19,0.84 -0.62,-0.17Z"/>
<path d="M563.23,12.00 l0.65,-0.54 0.46,0.43 -0.26,0.80 -0.85,-0.16Z"/>
<path d="M695.09,97.73 l0.71,-0.37 0.50,0.29 -0.29,0.55 -0.93,-0.11Z"/>
<path d="M622.31,96.15 l1.04,-0.70 0.73,0.56 -0.42,1.05 -1.36,-0.21Z"/>
<path d="M212.75,132.07 l0.88,-0.34 0.62,0.28 -0.35,0.52 -1.15,-0.10Z"/>
<path d="M678.76,141.69 l0.62,-0.31 0.44,0.25 -0.25,0.47 -0.81,-0.09Z"/>
<path d="M223.67,150.96 l0.79,-0.47 0.55,0.38 -0.31,0.70 -1.02,-0.14Z"/>
<path d="M626.57,99.41 l0.88,-0.77 0.62,0.62 -0.35,1.16 -1.14,-0.23Z"/>
<path d="M681.94,237.07 l0.48,-0.32 0.33,0.25 -0.19,0.47 -0.62,-0.09Z"/>
<path d="M930.87,266.67 l0.83,-0.50 0.58,0.40 -0.33,0.75 -1.08,-0.15Z"/>
<path d="M695.10,89.62 l0.81,-0.53 0.57,0.42 -0.33,0.79 -1.06,-0.16Z"/>
<path d="M818.82,22.08 l0.50,-0.47 0.35,0.37 -0.20,0.70 -0.65,-0.14Z"/>
<path d="M500.33,194.38 l0.76,-0.34 0.53,0.27 -0.30,0.51 -0.99,-0.10Z"/>
<path d="M323.77,208.91 l0.94,-0.44 0.66,0.35 -0.38,0.65 -1.22,-0.13Z"/>
<path d="M355.31,41.19 l0.79,-0.37 0.55,0.30 -0.32,0.56 -1.02,-0.11Z"/>
<path d="M249.68,222.00 l0.57,-0.46 0.40,0.37 -0.23,0.69 -0.74,-0.14Z"/>
<path d="M333.59,161.57 l0.98,-0.64 0.69,0.51 -0.39,0.96 -1.28,-0.19Z"/>
<path d="M751.71,200.78 l0.96,-0.65 0.67,0.52 -0.38,0.98 -1.24,-0.20Z"/>
<path d="M940.33,173.08 l0.89,-0.55 0.63,0.44 -0.36,0.82 -1.16,-0.16Z"/>
<path d="M804.22,103.68 l0.95,-0.61 0.66,0.48 -0.38,0.91 -1.23,-0.18Z"/>
<path d="M880.06,188.93 l0.97,-0.68 0.68,0.55 -0.39,1.03 -1.26,-0.21Z"/>
<path d="M710.99,46.03 l0.87,-0.65 0.61,0.52 -0.35,0.97 -1.13,-0.19Z"/>
<path d="M130.47,180.63 l0.49,-0.52 0.35,0.42 -0.20,0.78 -0.64,-0.16Z"/>
<path d="M598.04,218.78 l1.01,-0.64 0.70,0.51 -0.40,0.96 -1.31,-0.19Z"/>
<path d="M531.52,165.05 l0.92,-0.41 0.65,0.32 -0.37,0.61 -1.20,-0.12Z"/>
<path d="M85.52,75.23 l1.08,-0.56 0.76,0.45 -0.43,0.84 -1.41,-0.17Z"/>
<path d="M139.28,170.33 l0.76,-0.33 0.53,0.26 -0.30,0.49 -0.98,-0.10Z"/>
<path d="M315.06,47.13 l1.01,-0.41 0.71,0.33 -0.40,0.61 -1.31,-0.12Z"/>
<path d="M517.11,72.55 l0.98,-0.61 0.69,0.49 -0.39,0.91 -1.28,-0.18Z"/>
<path d="M255.06,70.95 l0.87,-0.54 0.61,0.44 -0.35,0.82 -1.14,-0.16Z"/>
<path d="M530.54,31.88 l0.39,-0.28 0.27,0.22 -0.15,0.42 -0.50,-0.08Z"/>
<path d="M48.95,29.55 l0.95,-0.53 0.67,0.42 -0.38,0.80 -1.24,-0.16Z"/>
<path d="M604.95,6.59 l0.41,-0.26 0.29,0.21 -0.16,0.39 -0.53,-0.08Z"/>
<path d="M741.87,44.06 l0.98,-0.36 0.69,0.29 -0.39,0.55 -1.27,-0.11Z"/>
<path d="M913.50,187.01 l0.57,-0.61 0.40,0.49 -0.23,0.91 -0.73,-0.18Z"/>
<path d="M377.41,148.73 l0.83,-0.35 0.58,0.28 -0.33,0.53 -1.08,-0.11Z"/>
<path d="M554.61,94.19 l0.53,-0.27 0.37,0.22 -0.21,0.41 -0.69,-0.08Z"/>
<path d="M442.29,226.15 l0.55,-0.50 0.38,0.40 -0.22,0.75 -0.71,-0.15Z"/>
<path d="M246.91,99.45 l0.42,-0.62 0.29,0.50 -0.17,0.94 -0.55,-0.19Z"/>
<path d="M86.89,119.83 l0.94,-0.39 0.66,0.31 -0.38,0.59 -1.23,-0.12Z"/>
<path d="M833.39,29.16 l0.62,-0.74 0.44,0.59 -0.25,1.11 -0.81,-0.22Z"/>
<path d="M760.67,47.52 l0.70,-0.53 0.49,0.42 -0.28,0.79 -0.91,-0.16Z"/>
<path d="M593.53,175.46 l0.58,-0.48 0.41,0.39 -0.23,0.72 -0.76,-0.14Z"/>
<path d="M874.94,202.87 l0.87,-0.41 0.61,0.33 -0.35,0.61 -1.13,-0.12Z"/>
<path d="M924.72,236.76 l0.90,-0.48 0.63,0.38 -0.36,0.72 -1.17,-0.14Z"/>
<path d="M290.54,38.84 l0.70,-0.60 0.49,0.48 -0.28,0.91 -0.91,-0.18Z"/>
<path d="M517.68,120.44 l0.82,-0.35 0.57,0.28 -0.33,0.53 -1.07,-0.11Z"/>
<path d="M108.26,254.36 l1.10,-0.62 0.77,0.49 -0.44,0.92 -1.43,-0.18Z"/>
<path d="M525.72,19.16 l0.66,-0.47 0.47,0.38 -0.27,0.71 -0.86,-0.14Z"/>
<path d="M939.17,228.61 l0.68,-0.47 0.47,0.38 -0.27,0.71 -0.88,-0.14Z"/>
<path d="M154.22,70.25 l0.43,-0.75 0.30,0.60 -0.17,1.12 -0.57,-0.22Z"/>
<path d="M447.44,122.04 l0.74,-0.56 0.52,0.45 -0.30,0.84 -0.96,-0.17Z"/>
<path d="M283.85,94.82 l1.05,-0.37 0.73,0.29 -0.42,0.55 -1.36,-0.11Z"/>
<path d="M347.04,268.38 l0.93,-0.54 0.65,0.43 -0.37,0.81 -1.21,-0.16Z"/>
<path d="M560.49,31.35 l0.48,-0.71 0.34,0.57 -0.19,1.06 -0.62,-0.21Z"/>
<path d="M55.29,3.00 l0.52,-0.78 0.37,0.63 -0.21,1.18 -0.68,-0.24Z"/>
<path d="M180.50,208.84 l0.71,-0.65 0.50,0.52 -0.29,0.98 -0.93,-0.20Z"/>
<path d="M424.39,17.99 l0.46,-0.36 0.32,0.29 -0.18,0.54 -0.60,-0.11Z"/>
<path d="M913.15,144.49 l0.67,-0.61 0.47,0.49 -0.27,0.91 -0.87,-0.18Z"/>
<path d="M827.20,146.51 l0.95,-0.73 0.67,0.58 -0.38,1.09 -1.24,-0.22Z"/>
<path d="M541.64,165.41 l0.51,-0.27 0.35,0.22 -0.20,0.41 -0.66,-0.08Z"/>
<path d="M815.62,234.32 l0.39,-0.56 0.27,0.45 -0.15,0.85 -0.50,-0.17Z"/>
<path d="M571.36,16.66 l0.67,-0.49 0.47,0.39 -0.27,0.74 -0.86,-0.15Z"/>
<path d="M935.32,5.90 l0.81,-0.77 0.57,0.62 -0.33,1.16 -1.06,-0.23Z"/>
<path d="M159.78,78.09 l0.67,-0.40 0.47,0.32 -0.27,0.60 -0.87,-0.12Z"/>
<path d="M838.20,216.04 l0.93,-0.64 0.65,0.51 -0.37,0.96 -1.21,-0.19Z"/>
<path d="M826.51,259.24 l0.48,-0.73 0.33,0.58 -0.19,1.10 -0.62,-0.22Z"/>
<path d="M195.11,125.27 l0.99,-0.46 0.69,0.37 -0.40,0.70 -1.29,-0.14Z"/>
<path d="M656.63,233.06 l0.59,-0.44 0.42,0.36 -0.24,0.67 -0.77,-0.13Z"/>
<path d="M560.42,226.17 l0.85,-0.60 0.59,0.48 -0.34,0.90 -1.10,-0.18Z"/>
<path d="M699.54,227.98 l1.08,-0.55 0.76,0.44 -0.43,0.82 -1.40,-0.16Z"/>
<path d="M450.08,20.87 l0.98,-0.79 0.69,0.63 -0.39,1.19 -1.28,-0.24Z"/>
<path d="M153.12,92.22 l0.90,-0.77 0.63,0.61 -0.36,1.15 -1.17,-0.23Z"/>
<path d="M501.69,193.43 l0.77,-0.41 0.54,0.33 -0.31,0.62 -1.00,-0.12Z"/>
<path d="M547.32,270.60 l0.61,-0.60 0.43,0.48 -0.25,0.90 -0.80,-0.18Z"/>
<path d="M803.21,39.31 l0.39,-0.65 0.27,0.52 -0.16,0.98 -0.51,-0.20Z"/>
<path d="M146.05,64.26 l1.06,-0.48 0.74,0.39 -0.42,0.72 -1.38,-0.14Z"/>
<path d="M919.85,66.21 l1.01,-0.71 0.71,0.57 -0.41,1.07 -1.32,-0.21Z"/>
<path d="M164.97,224.59 l0.96,-0.56 0.67,0.45 -0.39,0.83 -1.25,-0.17Z"/>
<path d="M674.45,53.21 l0.62,-0.31 0.44,0.25 -0.25,0.46 -0.81,-0.09Z"/>
<path d="M405.07,68.47 l0.74,-0.65 0.52,0.52 -0.30,0.98 -0.96,-0.20Z"/>
<path d="M625.16,47.56 l0.95,-0.57 0.67,0.46 -0.38,0.86 -1.24,-0.17Z"/>
<path d="M316.98,164.43 l1.09,-0.71 0.76,0.57 -0.44,1.06 -1.41,-0.21Z"/>
<path d="M868.55,280.74 l0.70,-0.34 0.49,0.27 -0.28,0.51 -0.92,-0.10Z"/>
<path d="M265.16,21.60 l0.72,-0.67 0.50,0.54 -0.29,1.01 -0.93,-0.20Z"/>
<path d="M646.81,102.40 l0.97,-0.68 0.68,0.55 -0.39,1.03 -1.26,-0.21Z"/>
<path d="M173.81,219.76 l0.68,-0.33 0.48,0.27 -0.27,0.50 -0.88,-0.10Z"/>
<path d="M146.11,37.56 l0.91,-0.40 0.64,0.32 -0.36,0.61 -1.18,-0.12Z"/>
<path d="M271.53,69.93 l0.93,-0.36 0.65,0.28 -0.37,0.53 -1.21,-0.11Z"/>
<path d="M309.11,104.31 l0.38,-0.49 0.27,0.39 -0.15,0.73 -0.50,-0.15Z"/>
<path d="M346.42,63.34 l0.85,-0.40 0.59,0.32 -0.34,0.61 -1.10,-0.12Z"/>
<path d="M582.22,282.48 l0.92,-0.77 0.64,0.62 -0.37,1.16 -1.20,-0.23Z"/>
<path d="M196.07,154.77 l0.98,-0.75 0.69,0.60 -0.39,1.13 -1.27,-0.23Z"/>
<path d="M945.89,6.74 l0.81,-0.49 0.57,0.39 -0.32,0.73 -1.06,-0.15Z"/>
<path d="M389.93,72.73 l0.83,-0.65 0.58,0.52 -0.33,0.98 -1.07,-0.20Z"/>
<path d="M732.61,211.45 l0.91,-0.40 0.63,0.32 -0.36,0.60 -1.18,-0.12Z"/>
<path d="M440.47,55.36 l0.54,-0.67 0.38,0.53 -0.22,1.00 -0.71,-0.20Z"/>
<path d="M292.24,223.16 l0.40,-0.57 0.28,0.45 -0.16,0.85 -0.53,-0.17Z"/>
<path d="M957.95,194.95 l0.73,-0.26 0.51,0.21 -0.29,0.40 -0.95,-0.08Z"/>
<path d="M67.18,56.28 l0.92,-0.33 0.65,0.27 -0.37,0.50 -1.20,-0.10Z"/>
<path d="M820.85,107.11 l0.38,-0.65 0.27,0.52 -0.15,0.97 -0.50,-0.19Z"/>
<path d="M416.21,151.87 l0.50,-0.74 0.35,0.59 -0.20,1.11 -0.65,-0.22Z"/>
<path d="M898.42,229.42 l0.62,-0.77 0.44,0.62 -0.25,1.16 -0.81,-0.23Z"/>
<path d="M959.51,172.80 l0.75,-0.30 0.53,0.24 -0.30,0.44 -0.98,-0.09Z"/>
<path d="M158.47,63.71 l0.62,-0.32 0.43,0.25 -0.25,0.48 -0.80,-0.10Z"/>
<path d="M203.89,284.02 l0.92,-0.55 0.65,0.44 -0.37,0.83 -1.20,-0.17Z"/>
<path d="M226.09,135.79 l0.48,-0.28 0.34,0.23 -0.19,0.42 -0.63,-0.08Z"/>
<path d="M475.70,48.41 l0.68,-0.48 0.48,0.39 -0.27,0.73 -0.89,-0.15Z"/>
<path d="M440.10,280.91 l0.64,-0.72 0.45,0.58 -0.26,1.09 -0.83,-0.22Z"/>
<path d="M396.81,4.76 l0.62,-0.59 0.43,0.47 -0.25,0.89 -0.80,-0.18Z"/>
<path d="M902.57,64.47 l0.71,-0.25 0.50,0.20 -0.29,0.38 -0.93,-0.08Z"/>
<path d="M533.99,65.14 l0.66,-0.72 0.46,0.58 -0.26,1.08 -0.86,-0.22Z"/>
<path d="M775.67,88.18 l1.02,-0.77 0.72,0.62 -0.41,1.16 -1.33,-0.23Z"/>
<path d="M249.76,117.79 l0.86,-0.42 0.60,0.34 -0.34,0.63 -1.11,-0.13Z"/>
<path d="M806.91,154.86 l0.67,-0.77 0.47,0.62 -0.27,1.16 -0.88,-0.23Z"/>
<path d="M365.96,61.81 l0.93,-0.75 0.65,0.60 -0.37,1.13 -1.21,-0.23Z"/>
<path d="M382.33,47.10 l1.07,-0.77 0.75,0.62 -0.43,1.16 -1.39,-0.23Z"/>
<path d="M139.34,63.27 l0.39,-0.38 0.27,0.30 -0.15,0.56 -0.50,-0.11Z"/>
<path d="M927.74,107.42 l1.08,-0.68 0.75,0.55 -0.43,1.02 -1.40,-0.20Z"/>
<path d="M409.83,122.74 l0.48,-0.33 0.34,0.26 -0.19,0.50 -0.63,-0.10Z"/>
<path d="M674.25,174.12 l0.57,-0.36 0.40,0.29 -0.23,0.54 -0.73,-0.11Z"/>
<path d="M910.25,125.59 l0.52,-0.27 0.37,0.21 -0.21,0.40 -0.68,-0.08Z"/>
<path d="M537.82,61.49 l0.44,-0.69 0.31,0.55 -0.18,1.03 -0.57,-0.21Z"/>
<path d="M568.92,116.41 l0.63,-0.55 0.44,0.44 -0.25,0.82 -0.82,-0.16Z"/>
<path d="M504.35,33.77 l0.98,-0.57 0.69,0.45 -0.39,0.85 -1.28,-0.17Z"/>
<path d="M213.99,186.09 l0.45,-0.61 0.31,0.49 -0.18,0.92 -0.58,-0.18Z"/>
<path d="M731.38,145.54 l0.99,-0.69 0.69,0.55 -0.40,1.03 -1.29,-0.21Z"/>
<path d="M247.73,56.31 l0.43,-0.53 0.30,0.43 -0.17,0.80 -0.56,-0.16Z"/>
<path d="M673.14,256.27 l0.37,-0.75 0.26,0.60 -0.15,1.12 -0.48,-0.22Z"/>
<path d="M844.57,56.04 l0.54,-0.64 0.38,0.51 -0.22,0.95 -0.70,-0.19Z"/>
<path d="M737.29,33.91 l1.08,-0.38 0.75,0.30 -0.43,0.57 -1.40,-0.11Z"/>
<path d="M529.21,29.85 l0.60,-0.45 0.42,0.36 -0.24,0.67 -0.78,-0.13Z"/>
<path d="M342.72,261.21 l0.43,-0.50 0.30,0.40 -0.17,0.75 -0.56,-0.15Z"/>
<path d="M89.45,237.23 l0.41,-0.61 0.29,0.49 -0.16,0.91 -0.53,-0.18Z"/>
<path d="M38.22,226.85 l0.73,-0.77 0.51,0.62 -0.29,1.16 -0.95,-0.23Z"/>
<path d="M857.30,44.88 l0.66,-0.29 0.46,0.23 -0.26,0.44 -0.85,-0.09Z"/>
<path d="M431.16,11.97 l0.57,-0.63 0.40,0.50 -0.23,0.95 -0.75,-0.19Z"/>
<path d="M362.32,218.77 l0.68,-0.28 0.47,0.22 -0.27,0.42 -0.88,-0.08Z"/>
<path d="M702.32,117.87 l0.97,-0.62 0.68,0.49 -0.39,0.93 -1.27,-0.19Z"/>
<path d="M566.57,182.53 l0.85,-0.54 0.59,0.44 -0.34,0.82 -1.10,-0.16Z"/>
<path d="M477.12,260.27 l0.74,-0.46 0.52,0.37 -0.30,0.68 -0.97,-0.14Z"/>
<path d="M53.94,97.98 l0.50,-0.52 0.35,0.41 -0.20,0.78 -0.65,-0.16Z"/>
<path d="M757.10,235.90 l0.43,-0.64 0.30,0.52 -0.17,0.97 -0.56,-0.19Z"/>
<path d="M425.46,87.72 l0.43,-0.45 0.30,0.36 -0.17,0.67 -0.56,-0.13Z"/>
<path d="M393.23,248.99 l0.69,-0.51 0.48,0.41 -0.27,0.77 -0.89,-0.15Z"/>
<path d="M900.24,217.93 l0.83,-0.58 0.58,0.47 -0.33,0.87 -1.08,-0.17Z"/>
<path d="M303.62,283.57 l0.99,-0.80 0.69,0.64 -0.40,1.19 -1.29,-0.24Z"/>
<path d="M568.50,66.46 l0.44,-0.63 0.31,0.51 -0.18,0.95 -0.58,-0.19Z"/>
<path d="M55.03,131.42 l0.78,-0.74 0.54,0.60 -0.31,1.12 -1.01,-0.22Z"/>
<path d="M720.16,279.31 l0.53,-0.67 0.37,0.54 -0.21,1.01 -0.68,-0.20Z"/>
<path d="M1.51,256.07 l1.09,-0.49 0.76,0.39 -0.44,0.73 -1.42,-0.15Z"/>
<path d="M140.84,77.14 l0.85,-0.35 0.60,0.28 -0.34,0.53 -1.11,-0.11Z"/>
<path d="M388.82,155.73 l0.55,-0.27 0.38,0.22 -0.22,0.41 -0.71,-0.08Z"/>
<path d="M880.18,154.90 l1.08,-0.55 0.76,0.44 -0.43,0.83 -1.41,-0.17Z"/>
<path d="M731.48,277.75 l0.70,-0.65 0.49,0.52 -0.28,0.98 -0.90,-0.20Z"/>
<path d="M244.00,0.89 l0.78,-0.29 0.55,0.23 -0.31,0.43 -1.02,-0.09Z"/>
<path d="M730.88,254.39 l0.57,-0.37 0.40,0.30 -0.23,0.56 -0.74,-0.11Z"/>
<path d="M664.28,91.09 l0.45,-0.65 0.31,0.52 -0.18,0.97 -0.58,-0.19Z"/>
<path d="M810.95,115.42 l0.69,-0.67 0.48,0.53 -0.28,1.00 -0.89,-0.20Z"/>
<path d="M670.76,280.84 l0.81,-0.30 0.56,0.24 -0.32,0.44 -1.05,-0.09Z"/>
<path d="M563.29,144.55 l0.38,-0.50 0.27,0.40 -0.15,0.74 -0.50,-0.15Z"/>
<path d="M471.53,122.44 l0.50,-0.43 0.35,0.34 -0.20,0.64 -0.65,-0.13Z"/>
<path d="M507.38,106.45 l0.88,-0.40 0.62,0.32 -0.35,0.59 -1.15,-0.12Z"/>
<path d="M606.28,248.83 l1.07,-0.73 0.75,0.58 -0.43,1.09 -1.39,-0.22Z"/>
<path d="M208.05,136.91 l1.07,-0.42 0.75,0.34 -0.43,0.64 -1.38,-0.13Z"/>
<path d="M72.59,178.55 l0.95,-0.44 0.67,0.36 -0.38,0.67 -1.24,-0.13Z"/>
<path d="M36.71,32.09 l0.37,-0.31 0.26,0.25 -0.15,0.46 -0.48,-0.09Z"/>
<path d="M899.27,165.07 l1.01,-0.27 0.71,0.21 -0.40,0.40 -1.31,-0.08Z"/>
<path d="M812.34,262.13 l0.48,-0.63 0.33,0.50 -0.19,0.94 -0.62,-0.19Z"/>
<path d="M655.67,143.04 l0.54,-0.31 0.38,0.25 -0.22,0.47 -0.70,-0.09Z"/>
<path d="M824.74,271.11 l0.51,-0.76 0.36,0.61 -0.21,1.15 -0.67,-0.23Z"/>
<path d="M153.45,212.57 l0.97,-0.59 0.68,0.47 -0.39,0.89 -1.26,-0.18Z"/>
<path d="M262.91,129.42 l0.83,-0.49 0.58,0.39 -0.33,0.73 -1.08,-0.15Z"/>
<path d="M1.38,149.32 l0.92,-0.52 0.64,0.41 -0.37,0.77 -1.19,-0.15Z"/>
<path d="M266.30,205.67 l0.90,-0.34 0.63,0.27 -0.36,0.50 -1.17,-0.10Z"/>
<path d="M804.86,190.08 l0.63,-0.37 0.44,0.30 -0.25,0.56 -0.81,-0.11Z"/>
<path d="M247.34,45.40 l0.60,-0.70 0.42,0.56 -0.24,1.04 -0.78,-0.21Z"/>
<path d="M322.10,247.43 l0.71,-0.38 0.50,0.30 -0.29,0.57 -0.93,-0.11Z"/>
<path d="M532.39,132.60 l0.43,-0.35 0.30,0.28 -0.17,0.52 -0.56,-0.10Z"/>
<path d="M858.94,53.08 l0.74,-0.34 0.52,0.27 -0.30,0.51 -0.96,-0.10Z"/>
<path d="M389.47,252.28 l0.41,-0.62 0.29,0.49 -0.16,0.93 -0.53,-0.19Z"/>
<path d="M382.29,211.31 l0.41,-0.71 0.28,0.57 -0.16,1.06 -0.53,-0.21Z"/>
<path d="M661.56,169.49 l0.91,-0.28 0.64,0.22 -0.36,0.42 -1.18,-0.08Z"/>
<path d="M629.18,95.61 l1.01,-0.44 0.70,0.36 -0.40,0.67 -1.31,-0.13Z"/>
<path d="M898.02,83.55 l0.95,-0.69 0.67,0.55 -0.38,1.03 -1.24,-0.21Z"/>
<path d="M421.34,229.96 l0.88,-0.40 0.62,0.32 -0.35,0.60 -1.15,-0.12Z"/>
<path d="M926.08,186.30 l0.78,-0.52 0.55,0.42 -0.31,0.78 -1.02,-0.16Z"/>
<path d="M27.13,127.82 l0.43,-0.62 0.30,0.50 -0.17,0.93 -0.55,-0.19Z"/>
<path d="M260.00,160.83 l0.84,-0.75 0.59,0.60 -0.33,1.12 -1.09,-0.22Z"/>
<path d="M110.76,165.89 l0.79,-0.65 0.55,0.52 -0.32,0.97 -1.03,-0.19Z"/>
<path d="M430.45,129.31 l0.66,-0.68 0.46,0.54 -0.27,1.02 -0.86,-0.20Z"/>
<path d="M674.52,143.61 l0.43,-0.32 0.30,0.26 -0.17,0.48 -0.56,-0.10Z"/>
<path d="M456.93,200.42 l0.90,-0.67 0.63,0.53 -0.36,1.00 -1.17,-0.20Z"/>
<path d="M604.62,254.94 l0.44,-0.40 0.30,0.32 -0.17,0.59 -0.57,-0.12Z"/>
<path d="M756.12,137.72 l0.96,-0.46 0.68,0.37 -0.39,0.69 -1.25,-0.14Z"/>
<path d="M286.30,171.44 l0.51,-0.51 0.36,0.41 -0.20,0.76 -0.66,-0.15Z"/>
<path d="M205.94,0.10 l0.80,-0.76 0.56,0.61 -0.32,1.14 -1.04,-0.23Z"/>
<path d="M867.20,249.04 l0.43,-0.44 0.30,0.35 -0.17,0.66 -0.56,-0.13Z"/>
<path d="M893.65,66.38 l0.46,-0.30 0.32,0.24 -0.18,0.45 -0.60,-0.09Z"/>
<path d="M871.66,17.62 l0.82,-0.71 0.58,0.56 -0.33,1.06 -1.07,-0.21Z"/>
<path d="M62.11,286.70 l0.67,-0.56 0.47,0.45 -0.27,0.84 -0.87,-0.17Z"/>
<path d="M583.29,202.54 l1.03,-0.43 0.72,0.35 -0.41,0.65 -1.33,-0.13Z"/>
<path d="M555.67,180.92 l0.48,-0.78 0.34,0.62 -0.19,1.17 -0.62,-0.23Z"/>
<path d="M282.49,145.31 l1.02,-0.63 0.71,0.51 -0.41,0.95 -1.32,-0.19Z"/>
<path d="M492.24,183.36 l0.81,-0.28 0.56,0.22 -0.32,0.42 -1.05,-0.08Z"/>
<path d="M519.59,183.26 l0.60,-0.57 0.42,0.46 -0.24,0.86 -0.78,-0.17Z"/>
<path d="M897.13,109.33 l0.92,-0.43 0.65,0.35 -0.37,0.65 -1.20,-0.13Z"/>
<path d="M777.01,199.15 l0.81,-0.26 0.56,0.21 -0.32,0.38 -1.05,-0.08Z"/>
<path d="M288.83,69.10 l1.05,-0.25 0.74,0.20 -0.42,0.38 -1.37,-0.08Z"/>
<path d="M723.36,163.96 l0.92,-0.38 0.65,0.30 -0.37,0.57 -1.20,-0.11Z"/>
<path d="M412.02,92.46 l0.48,-0.32 0.34,0.26 -0.19,0.49 -0.62,-0.10Z"/>
<path d="M831.81,2.93 l0.83,-0.35 0.58,0.28 -0.33,0.53 -1.08,-0.11Z"/>
<path d="M553.94,126.98 l0.71,-0.59 0.50,0.47 -0.28,0.88 -0.93,-0.18Z"/>
<path d="M908.63,167.75 l0.63,-0.53 0.44,0.42 -0.25,0.79 -0.82,-0.16Z"/>
<path d="M871.98,8.80 l0.75,-0.79 0.52,0.63 -0.30,1.19 -0.97,-0.24Z"/>
<path d="M52.60,255.87 l0.66,-0.38 0.46,0.31 -0.26,0.57 -0.86,-0.11Z"/>
<path d="M860.02,36.84 l1.09,-0.36 0.76,0.28 -0.44,0.53 -1.41,-0.11Z"/>
<path d="M96.15,159.45 l0.79,-0.54 0.55,0.43 -0.32,0.82 -1.03,-0.16Z"/>
<path d="M32.73,172.80 l0.74,-0.68 0.52,0.54 -0.30,1.02 -0.96,-0.20Z"/>
<path d="M108.24,198.03 l0.51,-0.76 0.36,0.61 -0.20,1.14 -0.67,-0.23Z"/>
<path d="M113.17,64.32 l0.50,-0.72 0.35,0.58 -0.20,1.08 -0.65,-0.22Z"/>
<path d="M495.18,245.61 l1.03,-0.66 0.72,0.53 -0.41,0.99 -1.34,-0.20Z"/>
<path d="M485.56,273.27 l0.85,-0.62 0.60,0.50 -0.34,0.94 -1.11,-0.19Z"/>
<path d="M349.00,116.15 l1.09,-0.74 0.76,0.60 -0.44,1.12 -1.42,-0.22Z"/>
<path d="M143.90,178.72 l1.07,-0.68 0.75,0.54 -0.43,1.02 -1.40,-0.20Z"/>
<path d="M4.68,20.77 l0.61,-0.39 0.43,0.31 -0.25,0.58 -0.80,-0.12Z"/>
<path d="M854.98,155.02 l1.05,-0.61 0.73,0.49 -0.42,0.91 -1.36,-0.18Z"/>
<path d="M514.75,188.83 l0.96,-0.49 0.67,0.39 -0.38,0.74 -1.25,-0.15Z"/>
<path d="M117.08,248.35 l0.50,-0.76 0.35,0.61 -0.20,1.15 -0.65,-0.23Z"/>
<path d="M914.31,182.41 l0.74,-0.56 0.52,0.45 -0.30,0.84 -0.97,-0.17Z"/>
<path d="M500.21,135.23 l0.55,-0.50 0.38,0.40 -0.22,0.75 -0.71,-0.15Z"/>
<path d="M441.67,93.48 l0.55,-0.48 0.39,0.39 -0.22,0.72 -0.72,-0.14Z"/>
<path d="M127.42,156.56 l1.03,-0.36 0.72,0.29 -0.41,0.55 -1.34,-0.11Z"/>
<path d="M588.41,209.92 l1.06,-0.26 0.74,0.21 -0.42,0.39 -1.38,-0.08Z"/>
<path d="M853.06,193.44 l0.84,-0.33 0.59,0.26 -0.34,0.49 -1.09,-0.10Z"/>
<path d="M361.06,278.34 l0.77,-0.75 0.54,0.60 -0.31,1.12 -1.00,-0.22Z"/>
<path d="M517.47,260.09 l0.75,-0.75 0.53,0.60 -0.30,1.13 -0.98,-0.23Z"/>
<path d="M859.06,275.07 l0.66,-0.65 0.46,0.52 -0.26,0.97 -0.86,-0.19Z"/>
<path d="M702.01,274.36 l1.02,-0.71 0.71,0.56 -0.41,1.06 -1.33,-0.21Z"/>
<path d="M36.13,91.28 l0.89,-0.36 0.62,0.29 -0.36,0.54 -1.16,-0.11Z"/>
<path d="M298.20,197.23 l0.61,-0.48 0.42,0.38 -0.24,0.72 -0.79,-0.14Z"/>
<path d="M285.11,4.18 l0.43,-0.55 0.30,0.44 -0.17,0.83 -0.55,-0.17Z"/>
<path d="M667.30,137.51 l0.43,-0.44 0.30,0.36 -0.17,0.67 -0.56,-0.13Z"/>
<path d="M696.56,88.73 l0.46,-0.54 0.32,0.43 -0.18,0.80 -0.60,-0.16Z"/>
<path d="M403.47,138.76 l0.92,-0.27 0.64,0.22 -0.37,0.41 -1.20,-0.08Z"/>
<path d="M236.95,94.69 l0.82,-0.38 0.57,0.30 -0.33,0.57 -1.06,-0.11Z"/>
<path d="M143.58,64.36 l1.04,-0.51 0.73,0.41 -0.42,0.77 -1.35,-0.15Z"/>
<path d="M155.92,17.02 l0.74,-0.39 0.52,0.31 -0.29,0.59 -0.96,-0.12Z"/>
<path d="M623.29,199.34 l0.82,-0.69 0.57,0.55 -0.33,1.04 -1.06,-0.21Z"/>
<path d="M309.40,90.66 l0.79,-0.37 0.56,0.30 -0.32,0.56 -1.03,-0.11Z"/>
<path d="M99.02,24.03 l0.69,-0.61 0.49,0.49 -0.28,0.92 -0.90,-0.18Z"/>
<path d="M648.99,162.01 l0.67,-0.78 0.47,0.62 -0.27,1.17 -0.87,-0.23Z"/>
<path d="M732.81,43.02 l0.44,-0.28 0.31,0.22 -0.18,0.42 -0.57,-0.08Z"/>
<path d="M181.26,174.91 l0.55,-0.71 0.38,0.56 -0.22,1.06 -0.71,-0.21Z"/>
<path d="M517.10,103.48 l0.67,-0.66 0.47,0.53 -0.27,0.99 -0.87,-0.20Z"/>
<path d="M820.60,53.35 l0.83,-0.28 0.58,0.23 -0.33,0.42 -1.08,-0.08Z"/>
<path d="M640.87,34.87 l0.76,-0.78 0.54,0.62 -0.31,1.17 -0.99,-0.23Z"/>
<path d="M671.87,77.11 l0.73,-0.80 0.51,0.64 -0.29,1.20 -0.95,-0.24Z"/>
<path d="M381.59,174.18 l1.00,-0.51 0.70,0.41 -0.40,0.77 -1.30,-0.15Z"/>
<path d="M802.32,162.08 l0.70,-0.60 0.49,0.48 -0.28,0.90 -0.90,-0.18Z"/>
<path d="M558.16,150.49 l0.38,-0.48 0.27,0.38 -0.15,0.72 -0.50,-0.14Z"/>
<path d="M721.05,220.15 l0.80,-0.34 0.56,0.27 -0.32,0.51 -1.04,-0.10Z"/>
<path d="M546.50,213.38 l0.82,-0.63 0.57,0.51 -0.33,0.95 -1.06,-0.19Z"/>
<path d="M248.27,8.78 l0.60,-0.27 0.42,0.22 -0.24,0.41 -0.78,-0.08Z"/>
<path d="M599.09,14.54 l0.73,-0.66 0.51,0.52 -0.29,0.98 -0.94,-0.20Z"/>
<path d="M445.67,189.15 l0.98,-0.75 0.69,0.60 -0.39,1.12 -1.28,-0.22Z"/>
<path d="M468.26,147.70 l1.08,-0.51 0.75,0.41 -0.43,0.77 -1.40,-0.15Z"/>
<path d="M417.93,209.29 l0.41,-0.29 0.29,0.23 -0.17,0.43 -0.54,-0.09Z"/>
<path d="M655.79,53.83 l0.81,-0.71 0.56,0.57 -0.32,1.06 -1.05,-0.21Z"/>
<path d="M530.92,139.64 l0.59,-0.49 0.41,0.39 -0.23,0.73 -0.76,-0.15Z"/>
<path d="M243.63,110.08 l0.95,-0.29 0.67,0.23 -0.38,0.44 -1.24,-0.09Z"/>
<path d="M171.93,206.62 l0.87,-0.76 0.61,0.61 -0.35,1.14 -1.13,-0.23Z"/>
<path d="M600.10,215.13 l0.43,-0.48 0.30,0.39 -0.17,0.72 -0.56,-0.14Z"/>
<path d="M137.36,78.71 l0.43,-0.80 0.30,0.64 -0.17,1.20 -0.56,-0.24Z"/>
<path d="M913.30,57.92 l0.78,-0.55 0.55,0.44 -0.31,0.82 -1.01,-0.16Z"/>
<path d="M29.31,6.39 l0.57,-0.30 0.40,0.24 -0.23,0.45 -0.75,-0.09Z"/>
<path d="M588.14,235.39 l0.72,-0.47 0.51,0.37 -0.29,0.70 -0.94,-0.14Z"/>
<path d="M954.35,83.37 l1.05,-0.71 0.73,0.57 -0.42,1.06 -1.36,-0.21Z"/>
<path d="M341.36,76.61 l0.48,-0.28 0.33,0.23 -0.19,0.43 -0.62,-0.09Z"/>
<path d="M295.83,81.39 l0.64,-0.45 0.45,0.36 -0.25,0.67 -0.83,-0.13Z"/>
<path d="M665.57,14.26 l0.96,-0.80 0.67,0.64 -0.38,1.20 -1.24,-0.24Z"/>
<path d="M525.65,176.57 l0.94,-0.45 0.66,0.36 -0.37,0.68 -1.22,-0.14Z"/>
<path d="M472.57,106.91 l0.63,-0.49 0.44,0.39 -0.25,0.73 -0.81,-0.15Z"/>
<path d="M237.49,155.70 l0.35,-0.30 0.25,0.24 -0.14,0.45 -0.46,-0.09Z"/>
<path d="M152.18,7.29 l0.97,-0.70 0.68,0.56 -0.39,1.05 -1.26,-0.21Z"/>
<path d="M123.83,151.20 l0.70,-0.47 0.49,0.38 -0.28,0.71 -0.91,-0.14Z"/>
<path d="M531.81,140.03 l0.60,-0.64 0.42,0.51 -0.24,0.96 -0.78,-0.19Z"/>
<path d="M388.70,72.44 l0.65,-0.41 0.46,0.33 -0.26,0.62 -0.85,-0.12Z"/>
<path d="M271.24,255.07 l0.90,-0.74 0.63,0.60 -0.36,1.12 -1.17,-0.22Z"/>
<path d="M671.57,208.46 l0.47,-0.63 0.33,0.51 -0.19,0.95 -0.60,-0.19Z"/>
<path d="M479.31,105.23 l0.77,-0.28 0.54,0.22 -0.31,0.41 -1.01,-0.08Z"/>
<path d="M449.93,149.72 l0.42,-0.65 0.30,0.52 -0.17,0.98 -0.55,-0.20Z"/>
<path d="M865.49,119.28 l1.04,-0.37 0.72,0.29 -0.41,0.55 -1.35,-0.11Z"/>
<path d="M35.32,200.35 l0.65,-0.67 0.46,0.54 -0.26,1.00 -0.85,-0.20Z"/>
<path d="M269.48,187.55 l0.36,-0.40 0.25,0.32 -0.14,0.60 -0.47,-0.12Z"/>
<path d="M260.51,67.33 l1.09,-0.38 0.76,0.31 -0.44,0.58 -1.42,-0.12Z"/>
<path d="M387.50,192.55 l0.93,-0.26 0.65,0.21 -0.37,0.39 -1.21,-0.08Z"/>
<path d="M925.47,140.27 l0.69,-0.65 0.48,0.52 -0.28,0.97 -0.89,-0.19Z"/>
<path d="M363.54,188.90 l0.44,-0.57 0.31,0.46 -0.17,0.86 -0.57,-0.17Z"/>
<path d="M693.59,241.64 l0.83,-0.72 0.58,0.57 -0.33,1.08 -1.08,-0.22Z"/>
<path d="M888.74,166.67 l0.92,-0.31 0.64,0.25 -0.37,0.47 -1.19,-0.09Z"/>
<path d="M442.17,46.04 l0.72,-0.62 0.50,0.50 -0.29,0.94 -0.93,-0.19Z"/>
<path d="M583.61,86.72 l0.52,-0.57 0.37,0.46 -0.21,0.86 -0.68,-0.17Z"/>
<path d="M102.84,43.33 l0.61,-0.65 0.43,0.52 -0.24,0.98 -0.79,-0.20Z"/>
<path d="M904.37,205.91 l0.49,-0.63 0.34,0.51 -0.20,0.95 -0.64,-0.19Z"/>
<path d="M954.87,80.57 l0.94,-0.32 0.66,0.26 -0.38,0.49 -1.22,-0.10Z"/>
<path d="M183.37,253.03 l0.62,-0.52 0.43,0.42 -0.25,0.79 -0.81,-0.16Z"/>
<path d="M32.49,153.04 l1.04,-0.70 0.73,0.56 -0.42,1.05 -1.36,-0.21Z"/>
<path d="M482.38,194.38 l0.64,-0.68 0.45,0.54 -0.25,1.02 -0.83,-0.20Z"/>
<path d="M822.39,54.35 l0.46,-0.41 0.32,0.33 -0.18,0.62 -0.60,-0.12Z"/>
<path d="M711.71,14.40 l0.76,-0.33 0.53,0.27 -0.30,0.50 -0.99,-0.10Z"/>
<path d="M629.64,229.83 l0.63,-0.38 0.44,0.30 -0.25,0.57 -0.82,-0.11Z"/>
<path d="M134.15,23.47 l0.40,-0.59 0.28,0.47 -0.16,0.89 -0.53,-0.18Z"/>
<path d="M226.23,184.94 l0.81,-0.73 0.57,0.58 -0.33,1.10 -1.06,-0.22Z"/>
<path d="M479.58,218.73 l0.63,-0.26 0.44,0.20 -0.25,0.38 -0.82,-0.08Z"/>
<path d="M933.78,177.60 l0.81,-0.56 0.57,0.44 -0.32,0.83 -1.05,-0.17Z"/>
<path d="M341.79,161.17 l0.52,-0.53 0.37,0.43 -0.21,0.80 -0.68,-0.16Z"/>
<path d="M190.67,286.81 l0.48,-0.72 0.34,0.58 -0.19,1.08 -0.63,-0.22Z"/>
<path d="M332.67,80.09 l0.53,-0.73 0.37,0.58 -0.21,1.09 -0.68,-0.22Z"/>
<path d="M394.45,119.35 l0.57,-0.65 0.40,0.52 -0.23,0.98 -0.74,-0.20Z"/>
<path d="M912.93,9.20 l0.73,-0.62 0.51,0.50 -0.29,0.93 -0.95,-0.19Z"/>
<path d="M193.42,200.86 l0.40,-0.53 0.28,0.42 -0.16,0.79 -0.52,-0.16Z"/>
<path d="M510.23,191.95 l0.85,-0.78 0.59,0.62 -0.34,1.17 -1.10,-0.23Z"/>
<path d="M805.03,51.52 l0.43,-0.37 0.30,0.29 -0.17,0.55 -0.56,-0.11Z"/>
<path d="M212.18,265.56 l0.94,-0.36 0.65,0.29 -0.37,0.54 -1.22,-0.11Z"/>
<path d="M367.82,7.57 l0.59,-0.42 0.41,0.34 -0.24,0.63 -0.76,-0.13Z"/>
<path d="M65.04,163.57 l0.50,-0.63 0.35,0.51 -0.20,0.95 -0.65,-0.19Z"/>
<path d="M256.02,163.61 l0.87,-0.74 0.61,0.59 -0.35,1.11 -1.13,-0.22Z"/>
<path d="M307.93,276.14 l0.41,-0.66 0.28,0.53 -0.16,0.99 -0.53,-0.20Z"/>
<path d="M716.02,198.21 l0.52,-0.31 0.36,0.25 -0.21,0.47 -0.68,-0.09Z"/>
<path d="M209.24,267.06 l0.75,-0.25 0.53,0.20 -0.30,0.38 -0.98,-0.08Z"/>
<path d="M550.89,33.85 l0.98,-0.65 0.68,0.52 -0.39,0.98 -1.27,-0.20Z"/>
<path d="M809.41,119.91 l0.44,-0.30 0.31,0.24 -0.17,0.46 -0.57,-0.09Z"/>
<path d="M816.71,117.91 l0.45,-0.52 0.31,0.42 -0.18,0.78 -0.58,-0.16Z"/>
<path d="M79.15,144.78 l0.74,-0.74 0.52,0.59 -0.30,1.11 -0.97,-0.22Z"/>
<path d="M554.77,216.92 l0.66,-0.55 0.46,0.44 -0.26,0.82 -0.86,-0.16Z"/>
<path d="M137.13,145.33 l0.78,-0.48 0.54,0.38 -0.31,0.72 -1.01,-0.14Z"/>
<path d="M910.93,215.94 l0.85,-0.66 0.59,0.53 -0.34,0.99 -1.10,-0.20Z"/>
<path d="M594.20,143.14 l0.83,-0.78 0.58,0.62 -0.33,1.17 -1.08,-0.23Z"/>
<path d="M105.18,10.43 l0.95,-0.56 0.67,0.45 -0.38,0.84 -1.24,-0.17Z"/>
<path d="M878.18,111.58 l0.99,-0.57 0.69,0.46 -0.40,0.86 -1.29,-0.17Z"/>
<path d="M183.58,275.55 l0.69,-0.71 0.48,0.57 -0.27,1.07 -0.89,-0.21Z"/>
<path d="M726.51,205.66 l1.01,-0.33 0.71,0.26 -0.40,0.49 -1.31,-0.10Z"/>
<path d="M80.49,44.06 l0.90,-0.68 0.63,0.54 -0.36,1.02 -1.16,-0.20Z"/>
<path d="M804.01,143.88 l0.69,-0.39 0.49,0.32 -0.28,0.59 -0.90,-0.12Z"/>
<path d="M356.75,284.01 l0.76,-0.73 0.53,0.59 -0.31,1.10 -0.99,-0.22Z"/>
<path d="M471.86,169.05 l0.65,-0.68 0.45,0.54 -0.26,1.01 -0.84,-0.20Z"/>
<path d="M603.93,238.38 l0.81,-0.43 0.57,0.34 -0.32,0.65 -1.05,-0.13Z"/>
<path d="M754.06,165.85 l0.82,-0.48 0.57,0.39 -0.33,0.72 -1.06,-0.14Z"/>
<path d="M527.26,63.69 l0.36,-0.28 0.25,0.22 -0.15,0.42 -0.47,-0.08Z"/>
<path d="M161.23,187.09 l1.02,-0.56 0.71,0.45 -0.41,0.84 -1.33,-0.17Z"/>
<path d="M323.42,69.76 l0.45,-0.76 0.31,0.61 -0.18,1.14 -0.58,-0.23Z"/>
<path d="M427.08,2.75 l0.76,-0.38 0.53,0.31 -0.30,0.58 -0.99,-0.12Z"/>
<path d="M875.82,241.54 l0.39,-0.62 0.27,0.49 -0.15,0.92 -0.50,-0.18Z"/>
<path d="M172.41,241.01 l0.89,-0.26 0.63,0.21 -0.36,0.40 -1.16,-0.08Z"/>
<path d="M84.00,208.08 l0.48,-0.43 0.34,0.34 -0.19,0.65 -0.62,-0.13Z"/>
<path d="M140.87,160.90 l0.71,-0.41 0.50,0.33 -0.28,0.62 -0.92,-0.12Z"/>
<path d="M55.37,215.58 l1.09,-0.32 0.76,0.26 -0.43,0.48 -1.41,-0.10Z"/>
<path d="M743.55,9.25 l0.60,-0.74 0.42,0.59 -0.24,1.11 -0.78,-0.22Z"/>
<path d="M516.09,258.44 l0.61,-0.54 0.42,0.43 -0.24,0.81 -0.79,-0.16Z"/>
<path d="M863.79,20.52 l0.74,-0.56 0.52,0.45 -0.30,0.85 -0.97,-0.17Z"/>
<path d="M384.32,48.56 l1.09,-0.41 0.76,0.33 -0.44,0.62 -1.42,-0.12Z"/>
<path d="M696.53,241.43 l1.02,-0.57 0.71,0.46 -0.41,0.86 -1.32,-0.17Z"/>
<path d="M155.37,220.86 l0.82,-0.30 0.57,0.24 -0.33,0.45 -1.06,-0.09Z"/>
<path d="M649.56,116.37 l0.84,-0.71 0.59,0.56 -0.34,1.06 -1.10,-0.21Z"/>
<path d="M320.88,255.47 l0.99,-0.62 0.69,0.50 -0.40,0.93 -1.29,-0.19Z"/>
<path d="M621.74,257.00 l0.90,-0.60 0.63,0.48 -0.36,0.90 -1.17,-0.18Z"/>
<path d="M850.29,72.83 l0.40,-0.70 0.28,0.56 -0.16,1.06 -0.52,-0.21Z"/>
<path d="M224.39,157.18 l0.51,-0.66 0.36,0.53 -0.20,1.00 -0.66,-0.20Z"/>
<path d="M513.03,90.58 l0.95,-0.71 0.67,0.57 -0.38,1.07 -1.24,-0.21Z"/>
<path d="M647.71,42.34 l0.49,-0.47 0.35,0.38 -0.20,0.71 -0.64,-0.14Z"/>
<path d="M465.47,186.00 l0.67,-0.69 0.47,0.55 -0.27,1.03 -0.88,-0.21Z"/>
<path d="M610.30,255.16 l0.56,-0.64 0.39,0.51 -0.22,0.95 -0.73,-0.19Z"/>
<path d="M247.30,70.83 l0.86,-0.48 0.61,0.38 -0.35,0.72 -1.12,-0.14Z"/>
<path d="M623.96,37.10 l0.79,-0.56 0.55,0.45 -0.32,0.84 -1.03,-0.17Z"/>
<path d="M863.01,233.77 l0.90,-0.33 0.63,0.26 -0.36,0.49 -1.17,-0.10Z"/>
<path d="M436.77,44.20 l0.67,-0.42 0.47,0.33 -0.27,0.62 -0.87,-0.12Z"/>
<path d="M129.28,125.51 l0.39,-0.75 0.27,0.60 -0.16,1.13 -0.51,-0.23Z"/>
<path d="M917.61,215.19 l0.69,-0.27 0.48,0.21 -0.27,0.40 -0.89,-0.08Z"/>
<path d="M704.71,198.20 l0.98,-0.30 0.68,0.24 -0.39,0.44 -1.27,-0.09Z"/>
<path d="M137.66,78.83 l0.80,-0.53 0.56,0.42 -0.32,0.80 -1.04,-0.16Z"/>
<path d="M824.18,285.35 l0.79,-0.48 0.55,0.38 -0.31,0.72 -1.02,-0.14Z"/>
<path d="M346.48,287.54 l0.45,-0.48 0.31,0.38 -0.18,0.71 -0.58,-0.14Z"/>
<path d="M382.93,13.66 l0.65,-0.55 0.46,0.44 -0.26,0.83 -0.85,-0.17Z"/>
<path d="M507.35,95.18 l1.03,-0.42 0.72,0.34 -0.41,0.64 -1.34,-0.13Z"/>
<path d="M261.18,83.16 l0.65,-0.29 0.46,0.23 -0.26,0.44 -0.85,-0.09Z"/>
<path d="M882.37,209.73 l1.08,-0.57 0.76,0.45 -0.43,0.85 -1.41,-0.17Z"/>
<path d="M911.24,263.00 l0.54,-0.40 0.38,0.32 -0.22,0.60 -0.71,-0.12Z"/>
<path d="M780.97,4.75 l0.79,-0.42 0.55,0.33 -0.31,0.62 -1.02,-0.12Z"/>
<path d="M192.92,103.62 l0.58,-0.79 0.41,0.63 -0.23,1.19 -0.76,-0.24Z"/>
<path d="M392.66,78.93 l0.48,-0.31 0.34,0.25 -0.19,0.47 -0.63,-0.09Z"/>
<path d="M450.84,272.21 l0.84,-0.42 0.58,0.34 -0.33,0.63 -1.09,-0.13Z"/>
<path d="M770.89,105.59 l0.64,-0.50 0.45,0.40 -0.26,0.76 -0.84,-0.15Z"/>
<path d="M696.30,188.90 l0.59,-0.66 0.41,0.53 -0.23,0.99 -0.76,-0.20Z"/>
<path d="M502.93,121.43 l0.91,-0.53 0.63,0.42 -0.36,0.79 -1.18,-0.16Z"/>
<path d="M27.88,56.44 l0.51,-0.26 0.35,0.21 -0.20,0.40 -0.66,-0.08Z"/>
<path d="M348.57,42.04 l0.79,-0.71 0.56,0.57 -0.32,1.07 -1.03,-0.21Z"/>
<path d="M543.03,198.88 l0.84,-0.66 0.59,0.53 -0.34,0.99 -1.10,-0.20Z"/>
<path d="M34.28,223.00 l0.39,-0.69 0.27,0.55 -0.16,1.04 -0.51,-0.21Z"/>
<path d="M359.41,26.12 l0.93,-0.73 0.65,0.59 -0.37,1.10 -1.21,-0.22Z"/>
<path d="M773.47,24.15 l0.49,-0.65 0.34,0.52 -0.20,0.98 -0.64,-0.20Z"/>
<path d="M41.91,145.21 l0.91,-0.76 0.63,0.61 -0.36,1.13 -1.18,-0.23Z"/>
<path d="M48.51,250.18 l1.09,-0.33 0.76,0.27 -0.44,0.50 -1.42,-0.10Z"/>
<path d="M273.64,28.16 l0.95,-0.30 0.66,0.24 -0.38,0.45 -1.23,-0.09Z"/>
<path d="M620.49,263.45 l0.87,-0.41 0.61,0.33 -0.35,0.62 -1.13,-0.12Z"/>
<path d="M776.58,64.04 l1.01,-0.73 0.71,0.59 -0.40,1.10 -1.31,-0.22Z"/>
<path d="M176.98,0.00 l0.91,-0.62 0.64,0.50 -0.36,0.93 -1.18,-0.19Z"/>
<path d="M644.89,97.07 l1.09,-0.48 0.77,0.38 -0.44,0.72 -1.42,-0.14Z"/>
<path d="M658.84,248.95 l1.09,-0.30 0.76,0.24 -0.44,0.45 -1.42,-0.09Z"/>
<path d="M562.48,63.90 l0.47,-0.80 0.33,0.64 -0.19,1.20 -0.61,-0.24Z"/>
<path d="M279.14,31.18 l0.99,-0.46 0.70,0.37 -0.40,0.70 -1.29,-0.14Z"/>
<path d="M935.46,4.70 l0.59,-0.66 0.41,0.53 -0.23,1.00 -0.76,-0.20Z"/>
<path d="M280.73,20.54 l0.76,-0.68 0.53,0.54 -0.30,1.01 -0.98,-0.20Z"/>
<path d="M134.49,286.38 l0.42,-0.53 0.29,0.42 -0.17,0.79 -0.55,-0.16Z"/>
<path d="M239.18,216.70 l0.59,-0.76 0.42,0.61 -0.24,1.14 -0.77,-0.23Z"/>
<path d="M308.53,177.00 l0.96,-0.40 0.67,0.32 -0.38,0.61 -1.24,-0.12Z"/>
<path d="M650.20,43.11 l0.69,-0.25 0.49,0.20 -0.28,0.38 -0.90,-0.08Z"/>
<path d="M2.65,194.33 l0.94,-0.39 0.66,0.31 -0.38,0.58 -1.23,-0.12Z"/>
<path d="M352.96,222.28 l0.38,-0.30 0.26,0.24 -0.15,0.44 -0.49,-0.09Z"/>
<path d="M166.97,224.05 l1.07,-0.42 0.75,0.34 -0.43,0.63 -1.39,-0.13Z"/>
<path d="M68.43,268.03 l0.84,-0.34 0.59,0.27 -0.33,0.51 -1.09,-0.10Z"/>
<path d="M735.06,218.60 l0.42,-0.63 0.29,0.51 -0.17,0.95 -0.54,-0.19Z"/>
<path d="M880.89,225.72 l0.51,-0.48 0.36,0.38 -0.21,0.71 -0.67,-0.14Z"/>
<path d="M866.41,136.91 l0.92,-0.62 0.65,0.50 -0.37,0.94 -1.20,-0.19Z"/>
<path d="M555.23,112.27 l0.84,-0.65 0.59,0.52 -0.33,0.97 -1.09,-0.19Z"/>
<path d="M817.26,115.07 l0.52,-0.29 0.36,0.23 -0.21,0.43 -0.67,-0.09Z"/>
<path d="M429.25,265.59 l0.76,-0.45 0.53,0.36 -0.30,0.67 -0.99,-0.13Z"/>
<path d="M244.20,170.64 l0.66,-0.47 0.46,0.37 -0.26,0.70 -0.86,-0.14Z"/>
<path d="M28.14,280.08 l0.61,-0.76 0.43,0.61 -0.24,1.14 -0.79,-0.23Z"/>
<path d="M591.85,165.55 l0.88,-0.65 0.62,0.52 -0.35,0.97 -1.14,-0.19Z"/>
<path d="M71.21,17.14 l0.45,-0.49 0.31,0.40 -0.18,0.74 -0.58,-0.15Z"/>
<path d="M172.72,254.46 l0.78,-0.47 0.55,0.38 -0.31,0.71 -1.01,-0.14Z"/>
<path d="M112.08,207.07 l0.69,-0.76 0.49,0.61 -0.28,1.15 -0.90,-0.23Z"/>
<path d="M550.92,16.52 l0.77,-0.44 0.54,0.36 -0.31,0.67 -0.99,-0.13Z"/>
<path d="M716.99,251.20 l0.38,-0.68 0.27,0.54 -0.15,1.01 -0.49,-0.20Z"/>
<path d="M78.57,139.66 l0.36,-0.44 0.25,0.35 -0.14,0.66 -0.47,-0.13Z"/>
<path d="M94.93,118.06 l0.39,-0.71 0.27,0.57 -0.16,1.07 -0.51,-0.21Z"/>
<path d="M288.49,266.00 l0.69,-0.73 0.48,0.58 -0.28,1.09 -0.90,-0.22Z"/>
<path d="M619.21,164.10 l0.80,-0.47 0.56,0.37 -0.32,0.70 -1.04,-0.14Z"/>
<path d="M666.77,284.83 l0.54,-0.68 0.38,0.55 -0.22,1.02 -0.71,-0.20Z"/>
<path d="M574.28,209.30 l0.88,-0.78 0.61,0.62 -0.35,1.16 -1.14,-0.23Z"/>
<path d="M845.95,210.48 l0.78,-0.63 0.55,0.50 -0.31,0.94 -1.02,-0.19Z"/>
<path d="M264.47,272.83 l0.63,-0.65 0.44,0.52 -0.25,0.97 -0.82,-0.19Z"/>
<path d="M141.34,202.12 l0.88,-0.25 0.62,0.20 -0.35,0.38 -1.15,-0.08Z"/>
<path d="M20.69,221.82 l0.46,-0.33 0.32,0.26 -0.18,0.49 -0.59,-0.10Z"/>
<path d="M862.64,209.88 l0.60,-0.54 0.42,0.43 -0.24,0.82 -0.78,-0.16Z"/>
<path d="M203.48,62.05 l0.93,-0.58 0.65,0.46 -0.37,0.87 -1.22,-0.17Z"/>
<path d="M558.90,263.32 l0.74,-0.72 0.52,0.58 -0.30,1.08 -0.96,-0.22Z"/>
<path d="M590.02,251.29 l0.54,-0.76 0.38,0.61 -0.22,1.15 -0.70,-0.23Z"/>
<path d="M568.95,193.62 l0.36,-0.63 0.26,0.51 -0.15,0.95 -0.47,-0.19Z"/>
<path d="M868.53,137.59 l0.69,-0.79 0.49,0.63 -0.28,1.19 -0.90,-0.24Z"/>
<path d="M827.15,245.70 l0.98,-0.79 0.68,0.63 -0.39,1.19 -1.27,-0.24Z"/>
<path d="M267.99,1.93 l0.98,-0.57 0.68,0.46 -0.39,0.86 -1.27,-0.17Z"/>
<path d="M331.24,156.02 l0.73,-0.63 0.51,0.50 -0.29,0.94 -0.95,-0.19Z"/>
<path d="M630.98,120.55 l1.06,-0.46 0.75,0.37 -0.43,0.69 -1.38,-0.14Z"/>
<path d="M696.63,205.52 l0.57,-0.47 0.40,0.37 -0.23,0.70 -0.74,-0.14Z"/>
<path d="M606.53,238.66 l0.99,-0.38 0.70,0.31 -0.40,0.58 -1.29,-0.12Z"/>
<path d="M101.25,60.72 l0.92,-0.63 0.64,0.50 -0.37,0.94 -1.19,-0.19Z"/>
<path d="M432.91,119.77 l0.83,-0.58 0.58,0.47 -0.33,0.88 -1.08,-0.18Z"/>
<path d="M233.82,80.52 l0.96,-0.30 0.67,0.24 -0.38,0.44 -1.25,-0.09Z"/>
<path d="M222.92,165.53 l0.52,-0.45 0.37,0.36 -0.21,0.67 -0.68,-0.13Z"/>
<path d="M85.67,28.09 l0.94,-0.41 0.66,0.33 -0.38,0.61 -1.22,-0.12Z"/>
<path d="M885.29,72.99 l1.08,-0.66 0.76,0.53 -0.43,0.99 -1.41,-0.20Z"/>
<path d="M891.35,205.42 l0.47,-0.39 0.33,0.31 -0.19,0.59 -0.61,-0.12Z"/>
<path d="M123.61,199.65 l0.51,-0.49 0.36,0.39 -0.21,0.74 -0.67,-0.15Z"/>
<path d="M832.46,183.91 l0.59,-0.72 0.41,0.58 -0.24,1.09 -0.77,-0.22Z"/>
<path d="M955.80,159.57 l0.64,-0.59 0.45,0.47 -0.26,0.88 -0.83,-0.18Z"/>
<path d="M642.90,157.60 l0.92,-0.44 0.64,0.35 -0.37,0.66 -1.20,-0.13Z"/>
<path d="M843.37,134.58 l0.56,-0.68 0.39,0.54 -0.22,1.02 -0.73,-0.20Z"/>
<path d="M278.46,196.50 l1.08,-0.57 0.76,0.46 -0.43,0.86 -1.40,-0.17Z"/>
<path d="M269.47,66.25 l0.40,-0.57 0.28,0.46 -0.16,0.86 -0.52,-0.17Z"/>
<path d="M700.47,80.82 l0.98,-0.48 0.68,0.39 -0.39,0.72 -1.27,-0.14Z"/>
<path d="M558.95,284.80 l0.55,-0.26 0.39,0.21 -0.22,0.39 -0.72,-0.08Z"/>
<path d="M5.19,4.46 l0.47,-0.55 0.33,0.44 -0.19,0.83 -0.61,-0.17Z"/>
<path d="M898.36,3.43 l0.81,-0.47 0.57,0.38 -0.32,0.71 -1.05,-0.14Z"/>
<path d="M859.31,122.35 l0.48,-0.49 0.33,0.39 -0.19,0.73 -0.62,-0.15Z"/>
<path d="M949.17,150.90 l0.60,-0.60 0.42,0.48 -0.24,0.90 -0.78,-0.18Z"/>
<path d="M203.90,44.76 l0.95,-0.48 0.67,0.38 -0.38,0.72 -1.24,-0.14Z"/>
<path d="M732.24,15.01 l0.74,-0.36 0.52,0.29 -0.29,0.54 -0.96,-0.11Z"/>
<path d="M805.84,41.15 l0.40,-0.50 0.28,0.40 -0.16,0.74 -0.51,-0.15Z"/>
<path d="M340.49,286.51 l1.01,-0.44 0.71,0.35 -0.40,0.66 -1.32,-0.13Z"/>
<path d="M488.95,258.65 l0.68,-0.74 0.48,0.59 -0.27,1.10 -0.89,-0.22Z"/>
<path d="M945.88,164.37 l0.42,-0.34 0.29,0.27 -0.17,0.51 -0.55,-0.10Z"/>
<path d="M709.98,268.87 l0.91,-0.53 0.63,0.43 -0.36,0.80 -1.18,-0.16Z"/>
<path d="M606.08,80.19 l3.59,-0.35 -1.08,0.71 -2.51,0Z"/>
<path d="M204.65,123.89 l2.90,-0.48 -0.87,0.96 -2.03,0Z"/>
<path d="M271.57,56.41 l3.15,-0.51 -0.94,1.02 -2.20,0Z"/>
<path d="M564.50,185.31 l4.78,-0.62 -1.44,1.23 -3.35,0Z"/>
<path d="M906.99,201.58 l4.98,-0.46 -1.49,0.93 -3.48,0Z"/>
<path d="M141.50,278.66 l2.90,-0.56 -0.87,1.11 -2.03,0Z"/>
<path d="M39.52,153.43 l3.33,-0.62 -1.00,1.24 -2.33,0Z"/>
<path d="M784.49,256.70 l2.03,-0.65 -0.61,1.30 -1.42,0Z"/>
<path d="M421.81,57.46 l3.42,-0.57 -1.03,1.14 -2.39,0Z"/>
<path d="M644.55,62.01 l4.89,-0.48 -1.47,0.95 -3.42,0Z"/>
<path d="M319.97,280.15 l2.63,-0.55 -0.79,1.11 -1.84,0Z"/>
<path d="M593.18,54.56 l2.34,-0.50 -0.70,1.00 -1.64,0Z"/>
<path d="M399.66,161.20 l2.50,-0.69 -0.75,1.39 -1.75,0Z"/>
<path d="M109.66,96.26 l4.07,-0.65 -1.22,1.29 -2.85,0Z"/>
<path d="M595.39,272.43 l4.37,-0.56 -1.31,1.12 -3.06,0Z"/>
<path d="M932.53,158.30 l3.03,-0.57 -0.91,1.15 -2.12,0Z"/>
<path d="M445.30,87.88 l3.95,-0.43 -1.18,0.87 -2.76,0Z"/>
<path d="M631.49,137.32 l3.71,-0.49 -1.11,0.98 -2.60,0Z"/>
<path d="M619.09,34.23 l2.55,-0.57 -0.77,1.15 -1.79,0Z"/>
<path d="M0.68,214.85 l2.21,-0.56 -0.66,1.13 -1.55,0Z"/>
<path d="M78.14,281.98 l2.42,-0.69 -0.73,1.38 -1.70,0Z"/>
<path d="M123.99,132.86 l3.53,-0.36 -1.06,0.71 -2.47,0Z"/>
<path d="M879.52,237.36 l2.50,-0.37 -0.75,0.73 -1.75,0Z"/>
<path d="M462.50,208.95 l2.96,-0.47 -0.89,0.94 -2.07,0Z"/>
<path d="M890.30,159.94 l4.67,-0.65 -1.40,1.31 -3.27,0Z"/>
<path d="M85.23,262.19 l4.19,-0.36 -1.26,0.73 -2.93,0Z"/>
<path d="M270.14,35.46 l4.11,-0.37 -1.23,0.75 -2.88,0Z"/>
<path d="M138.37,250.21 l3.37,-0.37 -1.01,0.74 -2.36,0Z"/>
<path d="M54.22,8.83 l2.40,-0.70 -0.72,1.40 -1.68,0Z"/>
<path d="M928.03,256.33 l2.63,-0.67 -0.79,1.35 -1.84,0Z"/>
<path d="M924.19,137.89 l2.50,-0.64 -0.75,1.29 -1.75,0Z"/>
<path d="M369.35,73.58 l4.97,-0.53 -1.49,1.07 -3.48,0Z"/>
<path d="M46.89,124.85 l4.14,-0.56 -1.24,1.13 -2.90,0Z"/>
<path d="M776.00,253.36 l4.14,-0.51 -1.24,1.01 -2.90,0Z"/>
<path d="M608.46,115.07 l2.84,-0.61 -0.85,1.22 -1.99,0Z"/>
<path d="M89.28,49.14 l2.59,-0.58 -0.78,1.17 -1.81,0Z"/>
<path d="M378.75,92.73 l2.19,-0.54 -0.66,1.09 -1.53,0Z"/>
<path d="M282.44,278.27 l2.32,-0.68 -0.69,1.36 -1.62,0Z"/>
<path d="M634.12,189.78 l4.71,-0.55 -1.41,1.10 -3.30,0Z"/>
<path d="M464.40,273.97 l3.06,-0.38 -0.92,0.75 -2.14,0Z"/>
<path d="M602.94,284.60 l2.61,-0.36 -0.78,0.73 -1.83,0Z"/>
<path d="M554.54,113.58 l2.36,-0.50 -0.71,0.99 -1.65,0Z"/>
<path d="M62.97,21.19 l4.07,-0.35 -1.22,0.70 -2.85,0Z"/>
<path d="M381.59,148.49 l2.92,-0.65 -0.88,1.30 -2.04,0Z"/>
<path d="M116.55,46.92 l4.94,-0.65 -1.48,1.30 -3.46,0Z"/>
<path d="M119.02,2.93 l3.25,-0.61 -0.97,1.23 -2.27,0Z"/>
<path d="M736.41,138.97 l3.35,-0.65 -1.01,1.29 -2.35,0Z"/>
<path d="M222.18,122.57 l4.17,-0.53 -1.25,1.06 -2.92,0Z"/>
<path d="M845.36,129.70 l3.66,-0.47 -1.10,0.94 -2.56,0Z"/>
<path d="M653.99,168.20 l2.07,-0.57 -0.62,1.13 -1.45,0Z"/>
<path d="M286.55,67.88 l2.67,-0.57 -0.80,1.14 -1.87,0Z"/>
<path d="M540.71,60.84 l3.67,-0.50 -1.10,1.01 -2.57,0Z"/>
<path d="M89.99,173.04 l2.46,-0.46 -0.74,0.91 -1.72,0Z"/>
<path d="M824.98,179.34 l3.93,-0.46 -1.18,0.93 -2.75,0Z"/>
<path d="M604.09,154.71 l2.86,-0.47 -0.86,0.93 -2.00,0Z"/>
<path d="M797.26,186.17 l3.90,-0.52 -1.17,1.03 -2.73,0Z"/>
<path d="M591.81,101.70 l2.84,-0.64 -0.85,1.29 -1.99,0Z"/>
<path d="M943.42,82.09 l4.75,-0.40 -1.43,0.80 -3.33,0Z"/>
<path d="M692.86,153.71 l4.02,-0.47 -1.21,0.94 -2.81,0Z"/>
<path d="M289.87,59.25 l2.06,-0.40 -0.62,0.79 -1.44,0Z"/>
<path d="M253.96,225.20 l2.13,-0.51 -0.64,1.02 -1.49,0Z"/>
<path d="M820.71,177.04 l3.25,-0.68 -0.98,1.35 -2.28,0Z"/>
<path d="M466.92,281.63 l4.70,-0.50 -1.41,1.01 -3.29,0Z"/>
<path d="M670.03,64.44 l4.66,-0.69 -1.40,1.39 -3.26,0Z"/>
<path d="M193.68,113.97 l3.29,-0.59 -0.99,1.17 -2.31,0Z"/>
<path d="M729.51,24.44 l2.44,-0.44 -0.73,0.88 -1.71,0Z"/>
<path d="M3.32,176.55 l3.06,-0.45 -0.92,0.89 -2.14,0Z"/>
<path d="M565.06,256.09 l2.22,-0.45 -0.67,0.90 -1.56,0Z"/>
<path d="M682.66,112.81 l4.89,-0.54 -1.47,1.08 -3.42,0Z"/>
<path d="M611.76,277.52 l3.63,-0.44 -1.09,0.87 -2.54,0Z"/>
<path d="M374.34,13.13 l2.93,-0.70 -0.88,1.39 -2.05,0Z"/>
<path d="M747.87,136.13 l3.35,-0.43 -1.00,0.86 -2.34,0Z"/>
<path d="M506.34,23.05 l3.88,-0.63 -1.16,1.26 -2.72,0Z"/>
<path d="M780.50,146.55 l4.35,-0.66 -1.30,1.31 -3.04,0Z"/>
<path d="M179.31,36.50 l3.19,-0.67 -0.96,1.33 -2.23,0Z"/>
<path d="M783.67,275.52 l3.61,-0.69 -1.08,1.37 -2.53,0Z"/>
<path d="M614.94,100.66 l2.31,-0.36 -0.69,0.72 -1.62,0Z"/>
<path d="M562.20,130.34 l2.21,-0.53 -0.66,1.06 -1.55,0Z"/>
<path d="M500.04,245.04 l4.16,-0.40 -1.25,0.80 -2.91,0Z"/>
<path d="M152.45,240.89 l3.41,-0.42 -1.02,0.85 -2.38,0Z"/>
<path d="M205.49,12.13 l4.61,-0.45 -1.38,0.90 -3.23,0Z"/>
<path d="M648.16,224.09 l2.38,-0.64 -0.72,1.27 -1.67,0Z"/>
<path d="M276.27,279.23 l3.80,-0.63 -1.14,1.26 -2.66,0Z"/>
<path d="M576.19,41.03 l3.10,-0.36 -0.93,0.73 -2.17,0Z"/>
<path d="M447.58,50.05 l3.61,-0.36 -1.08,0.73 -2.52,0Z"/>
</g>
</svg>`,Dt={speedway:Nt,shocks:Pt,afco:Tt,blackFlag:Rt,noonan:Ot};function It({name:x,label:I}){const f="mfpri-art-"+T0.useId().replace(/[^a-z0-9_-]/gi,""),y0=Dt[x].replace(/\bid="([^"]+)"/g,(P,D)=>'id="'+f+"-"+D+'"').replace(/url\(#([^)]+)\)/g,(P,D)=>"url(#"+f+"-"+D+")").replace(/(href=")#([^"]+)"/g,(P,D,i0)=>D+"#"+f+"-"+i0+'"');return n0.createElement("span",{className:"mfpri-logo",role:"img","aria-label":I,dangerouslySetInnerHTML:{__html:y0}})}function jt(){return n0.createElement("span",{className:"mfpri-ink","aria-hidden":"true",dangerouslySetInnerHTML:{__html:Ut}})}function Ht(x){const[I,f]=T0.useState(!1),[y0,P]=T0.useState(!1),[D,i0]=T0.useState(!1);return T0.useEffect(()=>{const f0=new IntersectionObserver(([q])=>f(q.isIntersecting&&q.intersectionRatio>=.25),{threshold:[0,.25]});x.current&&f0.observe(x.current);const r0=matchMedia("(prefers-reduced-motion: reduce)"),M0=()=>i0(r0.matches),Y0=()=>P(document.hidden);return M0(),Y0(),r0.addEventListener("change",M0),document.addEventListener("visibilitychange",Y0),()=>{f0.disconnect(),r0.removeEventListener("change",M0),document.removeEventListener("visibilitychange",Y0)}},[x]),{active:I&&!y0&&!D,reduced:D}}const Bt="Maker Foundation Pilot — Brand Carousel",At=[{logo:"speedway",name:"Speedway Motors",href:"https://www.speedwaymotors.com/"},{logo:"shocks",name:"Pro Shocks",href:"https://www.speedwaymotors.com/shop/pro-shocks~1-10022"},{logo:"afco",name:"AFCO",href:"https://www.speedwaymotors.com/shop/afco~1-10038"},{logo:"blackFlag",name:"Black Flag",href:"https://www.speedwaymotors.com/shop/black-flag-tools~8195-10191-13553-18"},{logo:"noonan",name:"Noonan",href:"https://noonanrace.com/"}];function Vt(){const x=T0.useRef(null),I=T0.useRef(null),[f,y0]=T0.useState(0),[P,D]=T0.useState([0]),{active:i0,reduced:f0}=Ht(x),[r0,M0]=T0.useState(!1),[Y0,q]=T0.useState(!1),[a0,A0]=T0.useState(!1),[S0,G]=T0.useState(!1);T0.useEffect(()=>{const U=I.current,$=()=>{const u0=U.scrollWidth-U.clientWidth,Z0=U.firstElementChild;if(!Z0||u0<=1){D([0]);return}const R0=Array.from(U.children,p1=>{const X0=p1.offsetLeft-Z0.offsetLeft;return X0>=u0-1?u0:Math.max(0,X0)});D([...new Set(R0)])},p0=new ResizeObserver($);return p0.observe(U),$(),()=>p0.disconnect()},[]);const j=Math.min(f,P.length-1),n1=i0&&!S0&&!r0&&!Y0&&!a0&&P.length>1;function z0(U){var p0;const $=(U+P.length)%P.length;(p0=I.current)==null||p0.scrollTo({left:P[$],behavior:f0?"instant":"smooth"})}return n0.createElement("main",{className:"mfpri-page"},n0.createElement("section",{className:"mfpri-section",ref:x,onPointerEnter:U=>{U.pointerType==="mouse"&&M0(!0)},onPointerLeave:()=>M0(!1),onFocusCapture:U=>q(U.target.matches(":focus-visible")),onBlurCapture:U=>{U.currentTarget.contains(U.relatedTarget)||q(!1)},onTouchStart:()=>A0(!0),onTouchEnd:()=>A0(!1),onTouchCancel:()=>A0(!1)},n0.createElement("header",{className:"mfpri-header"},n0.createElement(jt,null),n0.createElement("div",{className:"mfpri-title"},n0.createElement("p",{className:"mfpri-eyebrow"},"Speedway Motors"),n0.createElement("h1",null,Bt))),n0.createElement("nav",{className:"mfpri-controls","aria-label":"Featured brands"},!f0&&P.length>1&&n0.createElement("button",{onClick:()=>G(!S0),"data-tracking-id":"btn-dd0a6d3a28c6b5d5"},S0?"Play":"Pause"),n0.createElement("button",{"aria-label":"Previous brands",disabled:P.length<2,onClick:()=>z0(j-1),"data-tracking-id":"btn-5352e73bc3e57b0b"},"←"),n0.createElement("button",{"aria-label":"Next brands",disabled:P.length<2,onClick:()=>z0(j+1),"data-tracking-id":"btn-9486bd3cb807708e"},"→")),n0.createElement("div",{className:"mfpri-timer","aria-hidden":"true"},n0.createElement("span",{key:j,className:"mfpri-fill",style:{animationPlayState:n1?"running":"paused"},onAnimationEnd:()=>z0(j+1)})),n0.createElement("div",{className:"mfpri-rail",ref:I,onScroll:()=>{var $;const U=(($=I.current)==null?void 0:$.scrollLeft)??0;y0(P.reduce((p0,u0,Z0)=>Math.abs(u0-U)<Math.abs(P[p0]-U)?Z0:p0,0))}},At.map(U=>n0.createElement("a",{key:U.logo,className:"mfpri-card",href:U.href,"data-tracking-id":`link-f5f7cac1a13ef59e_${U.logo}`},n0.createElement(It,{name:U.logo,label:U.name})))),n0.createElement("div",{className:"mfpri-dots","aria-label":"Brand pages"},P.map((U,$)=>n0.createElement("button",{key:$,"aria-label":`Go to brand page ${$+1}`,"aria-current":j===$?"true":void 0,onClick:()=>z0($),"data-tracking-id":`btn-e2afecc512b69d05_${$}`})))))}zt.createRoot(document.getElementById("root")).render(n0.createElement(n0.StrictMode,null,n0.createElement(Vt,null)));
